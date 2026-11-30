
import { useEffect, useState } from "react";
import { Card, Alert, Spinner } from "react-bootstrap";
import { useNavigate, useParams } from "react-router-dom";

import ContactForm from "../components/ContactForm";
import {
  getContact,
  updateContact
} from "../services/contactService";

function EditContact() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [contact, setContact] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadContact = async () => {
      try {
        const data = await getContact(id);
        setContact(data);
      } catch (err) {
        setError("Contact not found.");
      } finally {
        setLoading(false);
      }
    };

    loadContact();
  }, [id]);

  const handleSubmit = async (data) => {
    try {
      setSaving(true);
      setError("");

      await updateContact(id, data);
      navigate(`/contacts/${id}`);
    } catch (err) {
      setError(err.response?.data?.message || "Update failed.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <Spinner animation="border" />;

  if (!contact) {
    return <Alert variant="danger">{error || "Contact not found."}</Alert>;
  }

  return (
    <>
      <h3 className="mb-3">Edit Contact</h3>

      <Card className="border-0 shadow-sm">
        <Card.Body className="p-4">
          {error && <Alert variant="danger">{error}</Alert>}

          <ContactForm
            initialData={contact}
            onSubmit={handleSubmit}
            loading={saving}
          />
        </Card.Body>
      </Card>
    </>
  );
}

export default EditContact;
