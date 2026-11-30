import API from "./api";

const prepareContactPayload = (contact) => {
    const { profileImageFile, ...fields } = contact;

    if (!profileImageFile) {
        return { data: fields, config: undefined };
    }

    const data = new FormData();
    Object.entries(fields).forEach(([key, value]) => {
        if (value !== undefined && value !== null && key !== "profileImage") {
            data.append(key, value);
        }
    });
    data.append("profileImage", profileImageFile);

    return {
        data,
        config: { headers: { "Content-Type": "multipart/form-data" } }
    };
};

//Get all contacts
export const getContacts = async () =>{
    const response = await API.get("/contacts");
    return response.data.contacts;
}

//Get single contact
export const getContact = async (id)=>{
    const response = await API.get(`/contacts/${id}`);
    return response.data.contact;
}
//Add contact
export const addContact = async (contact)=>{
    const { data, config } = prepareContactPayload(contact);
    const response = await API.post("/contacts", data, config);
    return response.data.contact;
}

//Update contact
export const updateContact = async (id , contact) =>{
    const { data, config } = prepareContactPayload(contact);
    const response = await API.put(`/contacts/${id}`, data, config);
    return response.data.contact;
}

//Delete contact
export const deleteContact = async (id) =>{
    const response = await API.delete(`/contacts/${id}`);
    return response.data;
}
