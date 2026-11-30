import React from 'react'
import {Nav} from "react-bootstrap";
import {NavLink} from "react-router-dom";

function Sidebar() {
  const links = [
    {path: "/" , label:"Dashboard" , icon:"bi-grid"},
    {path:"/contacts", label:"All Contacts" , icon:"bi-people"},
    {path:"/contacts/add" , label:"Add Contact", icon:"bi-person-plus"}
  ];

  return (
    <div className='sidebar bg-white p-3 h-100'>
      <h6 className='text-secondary mb-3'>MENU</h6>

      <Nav className='flex-column gap-2'>
        {links.map((item)=>(
          <Nav.Link 
          as={NavLink}
          to={item.path}
          end={item.path === "/"}
          key={item.path}
          className="sidebar-link"
          >
            <i className={`${item.icon} me-2`}></i>
            {item.label}
          </Nav.Link>
        ))}
      </Nav>
    </div>
  )
}

export default Sidebar
