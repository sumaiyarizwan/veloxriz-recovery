import React, { useContext, useState } from 'react';
import { Navigate, Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { Button } from 'react-bootstrap';
import { DataContext } from '../../context/DataContext';
import { FaTachometerAlt, FaUsers, FaClipboardList, FaMoneyBillWave, FaFileAlt, FaSignOutAlt, FaMapMarkerAlt, FaCog } from 'react-icons/fa';

const MainLayout = () => {
  const { currentUser, setCurrentUser, addAuditLog } = useContext(DataContext);
  const location = useLocation();
  const navigate = useNavigate();
  const [showPopup, setShowPopup] = useState(false);

  if (!currentUser) return <Navigate to="/login" />;

  const doLogout = () => {
    addAuditLog('Logout', 'User confirmed logout');
    setCurrentUser(null);
    localStorage.removeItem('veloxriz_current_user');
    navigate('/login', { replace: true });
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', margin: 0, padding: 0 }}>
      {/* Sidebar */}
      <div style={{
        width: '260px',
        background: 'linear-gradient(180deg, #1e3a8a 0%, #3b82f6 100%)',
        color: 'white',
        padding: '1.5rem 0',
        position: 'fixed',
        top: 0,
        left: 0,
        height: '100vh',
        overflowY: 'auto'
      }}>
        <div style={{ fontSize: '1.6rem', fontWeight: 'bold', textAlign: 'center', padding: '1rem', borderBottom: '1px solid rgba(255,255,255,0.15)' }}>
          VeloxRiz
        </div>

        <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem', padding: '0 0.75rem', marginTop: '1rem' }}>
          <Link to="/dashboard" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.75rem 1rem', borderRadius: '10px', color: location.pathname === '/dashboard' ? 'white' : 'rgba(255,255,255,0.85)', textDecoration: 'none', background: location.pathname === '/dashboard' ? 'rgba(255,255,255,0.15)' : 'transparent' }}>
            <FaTachometerAlt /> Dashboard
          </Link>
          <Link to="/areas" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.75rem 1rem', borderRadius: '10px', color: location.pathname.startsWith('/areas') ? 'white' : 'rgba(255,255,255,0.85)', textDecoration: 'none', background: location.pathname.startsWith('/areas') ? 'rgba(255,255,255,0.15)' : 'transparent' }}>
            <FaMapMarkerAlt /> Areas
          </Link>
          <Link to="/customers" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.75rem 1rem', borderRadius: '10px', color: location.pathname.startsWith('/customers') ? 'white' : 'rgba(255,255,255,0.85)', textDecoration: 'none', background: location.pathname.startsWith('/customers') ? 'rgba(255,255,255,0.15)' : 'transparent' }}>
            <FaUsers /> Customers
          </Link>
          <Link to="/workers" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.75rem 1rem', borderRadius: '10px', color: location.pathname.startsWith('/workers') ? 'white' : 'rgba(255,255,255,0.85)', textDecoration: 'none', background: location.pathname.startsWith('/workers') ? 'rgba(255,255,255,0.15)' : 'transparent' }}>
            <FaUsers /> Workers
          </Link>
          <Link to="/daily-recovery" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.75rem 1rem', borderRadius: '10px', color: location.pathname === '/daily-recovery' ? 'white' : 'rgba(255,255,255,0.85)', textDecoration: 'none', background: location.pathname === '/daily-recovery' ? 'rgba(255,255,255,0.15)' : 'transparent' }}>
            <FaClipboardList /> Daily Recovery
          </Link>
          <Link to="/pending" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.75rem 1rem', borderRadius: '10px', color: location.pathname === '/pending' ? 'white' : 'rgba(255,255,255,0.85)', textDecoration: 'none', background: location.pathname === '/pending' ? 'rgba(255,255,255,0.15)' : 'transparent' }}>
            <FaMoneyBillWave /> Pending Recovery
          </Link>
          <Link to="/reports" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.75rem 1rem', borderRadius: '10px', color: location.pathname === '/reports' ? 'white' : 'rgba(255,255,255,0.85)', textDecoration: 'none', background: location.pathname === '/reports' ? 'rgba(255,255,255,0.15)' : 'transparent' }}>
            <FaFileAlt /> Reports
          </Link>
          <Link to="/audit-logs" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.75rem 1rem', borderRadius: '10px', color: location.pathname.startsWith('/audit-logs') ? 'white' : 'rgba(255,255,255,0.85)', textDecoration: 'none', background: location.pathname.startsWith('/audit-logs') ? 'rgba(255,255,255,0.15)' : 'transparent' }}>
            <FaFileAlt /> Audit Logs
          </Link>
          <Link to="/settings" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.75rem 1rem', borderRadius: '10px', color: location.pathname.startsWith('/settings') ? 'white' : 'rgba(255,255,255,0.85)', textDecoration: 'none', background: location.pathname.startsWith('/settings') ? 'rgba(255,255,255,0.15)' : 'transparent' }}>
            <FaCog /> Settings
          </Link>

          <hr style={{ borderColor: 'rgba(255,255,255,0.15)', margin: '1rem 0.5rem' }} />

          <button 
            onClick={() => setShowPopup(true)}
            style={{
              display: 'flex', alignItems: 'center', gap: '0.75rem', width: '100%', border: 'none',
              padding: '0.75rem 1rem', borderRadius: '10px', marginTop: 'auto',
              background: 'rgba(239, 68, 68, 0.25)', color: '#fecaca', fontWeight: '600',
              cursor: 'pointer', fontSize: '1rem'
            }}
          >
            <FaSignOutAlt /> Logout
          </button>
        </nav>
      </div>

      {/* Main Content */}
      <div style={{ flex: 1, marginLeft: '260px', display: 'flex', flexDirection: 'column' }}>
        <div style={{ padding: '1rem 2rem', background: 'white', borderBottom: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h4 className="m-0 fw-bold" style={{ color: '#1e3a8a' }}>Recovery Management System</h4>
          <span style={{ color: '#475569', fontWeight: '500' }}>Welcome, {currentUser?.name || 'Admin'}</span>
        </div>
        <div style={{ padding: '2rem', background: '#f8fafc', flex: 1 }}>
          <Outlet />
        </div>
      </div>

      {/* Logout Confirmation Popup */}
      {showPopup && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          background: 'rgba(0,0,0,0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 999999
        }}>
          <div style={{
            background: 'white',
            padding: '2rem',
            borderRadius: '12px',
            width: '90%',
            maxWidth: '400px',
            boxShadow: '0 10px 30px rgba(0,0,0,0.2)'
          }}>
            <h3 style={{ margin: '0 0 1rem', color: '#1e3a8a' }}>Confirm Logout</h3>
            <p style={{ margin: '0 0 1.5rem', color: '#475569' }}>Are you sure you want to sign out from VeloxRiz?</p>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
              <Button variant="secondary" onClick={() => setShowPopup(false)}>Cancel</Button>
              <Button variant="danger" onClick={doLogout}>Yes, Logout</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MainLayout;