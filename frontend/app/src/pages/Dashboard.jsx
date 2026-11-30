
import { useEffect, useState } from "react";
import { Row, Col, Card, Button, Spinner, Alert } from "react-bootstrap";
import { Link } from "react-router-dom";
import { getContacts } from "../services/contactService";

function Dashboard() {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadData = async () => {
      try {
        const data = await getContacts();
        setContacts(Array.isArray(data) ? data : []);
      } catch (err) {
        setError("Unable to load contacts. Check your backend server.");
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  if (loading) return <Spinner animation="border" />;
  
  return (
    <>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h3>Dashboard</h3>
          <p className="text-muted">Welcome to your Contact Manager</p>
        </div>

        <Button as={Link} to="/contacts/add">
          <i className="bi bi-plus-lg me-2"></i>
          Add Contact
        </Button>
      </div>

      {error && <Alert variant="danger">{error}</Alert>}

      <Row className="g-3 mb-4">
        <Col md={4}>
          <Card className="border-0 shadow-sm">
            <Card.Body>
              <h6 className="text-muted">Total Contacts</h6>
              <h2>{contacts.length}</h2>
              <i className="bi bi-people text-primary fs-3"></i>
            </Card.Body>
          </Card>
        </Col>

        <Col md={4}>
          <Card className="border-0 shadow-sm">
            <Card.Body>
              <h6 className="text-muted">With Email</h6>
              <h2>
                {contacts.filter(c => c.email).length}
              </h2>
              <i className="bi bi-envelope text-success fs-3"></i>
            </Card.Body>
          </Card>
        </Col>

        <Col md={4}>
          <Card className="border-0 shadow-sm">
            <Card.Body>
              <h6 className="text-muted">With Phone</h6>
              <h2>
                {contacts.filter(c => c.phone).length}
              </h2>
              <i className="bi bi-telephone text-warning fs-3"></i>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Card className="border-0 shadow-sm">
        <Card.Body>
          <h5 className="mb-3">Recent Contacts</h5>

          {contacts.slice(0, 5).map(contact => (
            <div
              key={contact._id}
              className="d-flex justify-content-between border-bottom py-3"
            >
              <div>
                <strong>{contact.name}</strong>
                <div className="text-muted small">{contact.email}</div>
              </div>

              <Button
                as={Link}
                to={`/contacts/${contact._id}`}
                size="sm"
                variant="outline-primary"
              >
                View
              </Button>
            </div>
          ))}

          {contacts.length === 0 && (
            <p className="text-muted">No contacts available.</p>
          )}
        </Card.Body>
      </Card>
    </>
  );
}

export default Dashboard;
