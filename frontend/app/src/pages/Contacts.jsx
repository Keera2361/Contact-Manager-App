
import { useEffect, useState } from "react";
import { Row, Col, Form, Button, Alert, Spinner } from "react-bootstrap";
import { Link } from "react-router-dom";

import ContactCard from "../components/ContactCard";
import {
  getContacts,
  deleteContact
} from "../services/contactService";

function Contacts() {
  const [contacts, setContacts] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadContacts = async () => {
    try {
      const data = await getContacts();
      setContacts(Array.isArray(data) ? data : []);
      setError("");
    } catch (err) {
      setError("Failed to fetch contacts.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadContacts();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this contact?")) {
      return;
    }

    try {
      await deleteContact(id);
      setContacts(prev => prev.filter(c => c._id !== id));
    } catch (err) {
      setError("Unable to delete contact.");
    }
  };

  const filteredContacts = contacts.filter(contact =>
    [contact.name, contact.email, contact.phone]
      .some(value => value?.toLowerCase().includes(search.toLowerCase()))
  );

  if (loading) return <Spinner animation="border" />;

  return (
    <>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h3>All Contacts</h3>
          <p className="text-muted">{contacts.length} saved contacts</p>
        </div>

        <Button as={Link} to="/contacts/add">
          <i className="bi bi-plus-lg me-2"></i>
          Add Contact
        </Button>
      </div>

      {error && <Alert variant="danger">{error}</Alert>}

      <Form.Control
        className="mb-4"
        placeholder="Search by name, email or phone..."
        value={search}
        onChange={e => setSearch(e.target.value)}
      />

      <Row className="g-3">
        {filteredContacts.map(contact => (
          <Col md={6} xl={4} key={contact._id}>
            <ContactCard
              contact={contact}
              onDelete={handleDelete}
            />
          </Col>
        ))}
      </Row>

      {filteredContacts.length === 0 && (
        <Alert variant="info">
          No matching contacts found.
        </Alert>
      )}
    </>
  );
}

export default Contacts;
