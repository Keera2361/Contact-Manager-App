import React from 'react'
import { Container,Row,Col } from 'react-bootstrap';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Sidebar from './Sidebar';

function Layout() {
  return (
    <>
    <Navbar/>
    <Container fluid>
        <Row className='min-vh-100'>
            <Col md={3} lg={2} className='p-0'>
                <Sidebar />
            </Col>
            <Col md={9} lg={10} className='p-4'>
                <Outlet />
            </Col>
        </Row> 
    </Container>
    </>
  );
}

export default Layout;
