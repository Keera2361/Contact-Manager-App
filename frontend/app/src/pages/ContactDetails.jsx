
import { useEffect, useState } from "react";
import { Card, Button, Spinner, Alert } from "react-bootstrap";
import { useParams, Link, useNavigate } from "react-router-dom";

import {
  getContact,
  deleteContact
} from "../services/contactService";

function ContactDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [contact, setContact] = useState(null);
  const [loading, setLoading] = useState(true);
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

  const handleDelete = async () => {
    if (!window.confirm("Delete this contact permanently?")) return;

    try {
      await deleteContact(id);
      navigate("/contacts");
    } catch (err) {
      setError("Unable to delete contact.");
    }
  };

  if (loading) return <Spinner animation="border" />;

  if (!contact) {
    return <Alert variant="danger">{error}</Alert>;
  }

  return (
    <Card className="border-0 shadow-sm">
      <Card.Body className="p-4">
        {error && <Alert variant="danger">{error}</Alert>}

        {contact.profileImage ? (
          <img
            className="avatar avatar-image mb-3"
            src={contact.profileImage}
            alt={`${contact.name}'s profile`}
          />
        ) : (
          <div className="avatar mb-3">
            {contact.name?.charAt(0).toUpperCase()}
          </div>
        )}

        <h3>{contact.name}</h3>
        <p className="text-muted">Contact Information</p>

        <hr />

        <p><strong>Email:</strong> {contact.email}</p>
        <p><strong>Phone:</strong> {contact.phone}</p>
        <p><strong>Address:</strong> {contact.address || "Not provided"}</p>
        <p><strong>Notes:</strong> {contact.notes || "No notes"}</p>

        <div className="d-flex gap-2 mt-4">
          <Button
            as={Link}
            to={`/contacts/edit/${id}`}
            variant="warning"
          >
            Edit
          </Button>

          <Button variant="danger" onClick={handleDelete}>
            Delete
          </Button>

          <Button as={Link} to="/contacts" variant="secondary">
            Back
          </Button>
        </div>
      </Card.Body>
    </Card>
  );
}

export default ContactDetails;
