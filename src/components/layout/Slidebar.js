import React from 'react';
import { Nav, Navbar } from 'react-bootstrap';
import { Link, useLocation } from 'react-router-dom';
import { useContext } from 'react';
import { DataContext } from '../../context/DataContext';

const Sidebar = ({ isOpen, toggleSidebar }) => {
  const location = useLocation();
  const { currentUser } = useContext(DataContext);

  const isActive = (path) => location.pathname === path || location.pathname.startsWith(`${path}/`);

  return (
    <>
      {/* Mobile Toggle Button */}
      <Navbar expand="lg" className="sidebar d-lg-none position-fixed w-100 top-0 z-3 shadow">
        <div className="container-fluid px-3">
          <Navbar.Brand className="text-white fw-bold">
            Rizwan Internet Provider
          </Navbar.Brand>
          <button 
            className="btn btn-outline-light border-0" 
            onClick={toggleSidebar}
          >
            <i className="bi bi-list fs-4"></i>
          </button>
        </div>
      </Navbar>

      {/* Sidebar */}
      <div 
        className={`sidebar position-fixed top-0 start-0 h-100 shadow-lg transition-all duration-300 z-2 
          ${isOpen ? 'translate-x-0' : 'translate-x-[-100%]'} d-lg-block`}
        style={{ width: '250px', maxWidth: '85vw' }}
      >
        <div className="p-4 border-bottom border-white border-opacity-20">
          <h5 className="text-white fw-bold mb-1">Rizwan Internet Provider</h5>
          <p className="text-white text-opacity-75 small mb-0">VeloxRiz Recovery System</p>
        </div>

        <Nav className="flex-column p-2 gap-1">
          <Nav.Link 
            as={Link} 
            to="/dashboard" 
            className={`rounded px-3 py-2 text-white d-flex align-items-center gap-2 ${isActive('/dashboard') ? 'bg-white bg-opacity-20 fw-medium' : ''}`}
          >
            <i className="bi bi-speedometer2"></i> Dashboard
          </Nav.Link>

          <Nav.Link 
            as={Link} 
            to="/areas" 
            className={`rounded px-3 py-2 text-white d-flex align-items-center gap-2 ${isActive('/areas') ? 'bg-white bg-opacity-20 fw-medium' : ''}`}
          >
            <i className="bi bi-geo-alt"></i> Areas
          </Nav.Link>

          <Nav.Link 
            as={Link} 
            to="/customers" 
            className={`rounded px-3 py-2 text-white d-flex align-items-center gap-2 ${isActive('/customers') ? 'bg-white bg-opacity-20 fw-medium' : ''}`}
          >
            <i className="bi bi-people"></i> Customers
          </Nav.Link>

          <Nav.Link 
            as={Link} 
            to="/workers" 
            className={`rounded px-3 py-2 text-white d-flex align-items-center gap-2 ${isActive('/workers') ? 'bg-white bg-opacity-20 fw-medium' : ''}`}
          >
            <i className="bi bi-person-badge"></i> Workers
          </Nav.Link>

          <Nav.Link 
            as={Link} 
            to="/worker-performance" 
            className={`rounded px-3 py-2 text-white d-flex align-items-center gap-2 ${isActive('/worker-performance') ? 'bg-white bg-opacity-20 fw-medium' : ''}`}
          >
            <i className="bi bi-graph-up-arrow"></i> Worker Performance
          </Nav.Link>

          <Nav.Link 
            as={Link} 
            to="/daily-recovery" 
            className={`rounded px-3 py-2 text-white d-flex align-items-center gap-2 ${isActive('/daily-recovery') ? 'bg-white bg-opacity-20 fw-medium' : ''}`}
          >
            <i className="bi bi-cash-coin"></i> Daily Recovery
          </Nav.Link>

          <Nav.Link 
            as={Link} 
            to="/pending" 
            className={`rounded px-3 py-2 text-white d-flex align-items-center gap-2 ${isActive('/pending') ? 'bg-white bg-opacity-20 fw-medium' : ''}`}
          >
            <i className="bi bi-clock-history"></i> Pending Payments
          </Nav.Link>

          <Nav.Link 
            as={Link} 
            to="/monthly-pending" 
            className={`rounded px-3 py-2 text-white d-flex align-items-center gap-2 ${isActive('/monthly-pending') ? 'bg-white bg-opacity-20 fw-medium' : ''}`}
          >
            <i className="bi bi-calendar-month"></i> Monthly Pending
          </Nav.Link>

          <Nav.Link 
            as={Link} 
            to="/whatsapp" 
            className={`rounded px-3 py-2 text-white d-flex align-items-center gap-2 ${isActive('/whatsapp') ? 'bg-white bg-opacity-20 fw-medium' : ''}`}
          >
            <i className="bi bi-whatsapp"></i> WhatsApp Messages
          </Nav.Link>

          <Nav.Link 
            as={Link} 
            to="/reports" 
            className={`rounded px-3 py-2 text-white d-flex align-items-center gap-2 ${isActive('/reports') ? 'bg-white bg-opacity-20 fw-medium' : ''}`}
          >
            <i className="bi bi-file-earmark-bar-graph"></i> Reports
          </Nav.Link>

          <Nav.Link 
            as={Link} 
            to="/audit-logs" 
            className={`rounded px-3 py-2 text-white d-flex align-items-center gap-2 ${isActive('/audit-logs') ? 'bg-white bg-opacity-20 fw-medium' : ''}`}
          >
            <i className="bi bi-journal-text"></i> Audit Logs
          </Nav.Link>

          <Nav.Link 
            as={Link} 
            to="/settings" 
            className={`rounded px-3 py-2 text-white d-flex align-items-center gap-2 ${isActive('/settings') ? 'bg-white bg-opacity-20 fw-medium' : ''}`}
          >
            <i className="bi bi-gear"></i> Settings
          </Nav.Link>
        </Nav>

        {currentUser && (
          <div className="position-absolute bottom-0 start-0 w-100 p-3 border-top border-white border-opacity-20">
            <div className="text-white small">
              Logged in as: <strong>{currentUser.name}</strong>
            </div>
          </div>
        )}
      </div>

      {/* Overlay for mobile */}
      {isOpen && (
        <div 
          className="position-fixed top-0 start-0 w-100 h-100 bg-black bg-opacity-50 z-1 d-lg-none"
          onClick={toggleSidebar}
        ></div>
      )}
    </>
  );
};

export default Sidebar;