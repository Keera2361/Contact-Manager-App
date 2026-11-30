
import { useState } from "react";
import { Card, Alert, Button } from "react-bootstrap";
import { useNavigate, Link } from "react-router-dom";

import ContactForm from "../components/ContactForm";
import { addContact } from "../services/contactService";

function AddContact() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (data) => {
    setLoading(true);
    setError("");

    try {
      await addContact(data);
      navigate("/contacts");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to add contact.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <h3 className="mb-3">Add New Contact</h3>

      <Card className="border-0 shadow-sm">
        <Card.Body className="p-4">
          {error && <Alert variant="danger">{error}</Alert>}

          <ContactForm
            onSubmit={handleSubmit}
            loading={loading}
          />

          <Button
            as={Link}
            to="/contacts"
            variant="light"
            className="mt-3"
          >
            Cancel
          </Button>
        </Card.Body>
      </Card>
    </>
  );
}

export default AddContact;
