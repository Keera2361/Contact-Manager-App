import React from 'react';
import { Card, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';

function ContactCard({contact , onDelete}) {
  return (
    <Card className="contact-card h-100 border-0 shadow-sm">
      <Card.Body>
        <div className="d-flex align-items-center gap-3 mb-3">
          {contact.profileImage ? (
            <img
              className="avatar avatar-image"
              src={contact.profileImage}
              alt={`${contact.name}'s profile`}
            />
          ) : (
            <div className="avatar">
              {contact.name?.charAt(0).toUpperCase()}
            </div>
          )}

          <div>
            <h6 className="mb-1">{contact.name}</h6>
            <small className="text-muted">{contact.email}</small>
          </div>
        </div>

        <p className="mb-2">
          <i className="bi bi-telephone me-2"></i>
          {contact.phone}
        </p>

        <p className="text-muted small">
          <i className="bi bi-geo-alt me-2"></i>
          {contact.address || "No address"}
        </p>

        <div className="d-flex gap-2">
          <Button
            as={Link}
            to={`/contacts/${contact._id}`}
            size="sm"
            variant="outline-primary"
          >
            View
          </Button>

          <Button
            as={Link}
            to={`/contacts/edit/${contact._id}`}
            size="sm"
            variant="outline-warning"
          >
            Edit
          </Button>

          <Button
            size="sm"
            variant="outline-danger"
            onClick={() => onDelete(contact._id)}
          >
            Delete
          </Button>
        </div>
      </Card.Body>
    </Card>
  )
}

export default ContactCard
