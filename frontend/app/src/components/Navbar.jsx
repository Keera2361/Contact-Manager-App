import React from 'react'
import { Navbar as BootstrapNavbar, Container, Button } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <>
    <BootstrapNavbar bg='white' className='shadow-sm'>
      <Container fluid>
        <BootstrapNavbar.Brand as={Link} to="/" className='fw-bold'>
          <span className='text-primary'>Contact</span>Manager
        </BootstrapNavbar.Brand>
        <div className='d-flex align-items-center gap-3'>
          <span className='text-secondary'>
            <i className='bi bi-person-circle me-2'></i>
            {user?.name || "My Account"}
          </span>
          <Button variant="outline-secondary" size="sm" onClick={handleLogout}>
            Logout
          </Button>
        </div>
      </Container>
    </BootstrapNavbar>
    </>
  )
}

export default Navbar
