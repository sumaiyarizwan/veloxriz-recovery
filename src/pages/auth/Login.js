import React, { useContext, useState } from 'react';
import { Form, Button, Alert } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { DataContext } from '../../context/DataContext';
import { FaUser, FaLock, FaShieldAlt } from 'react-icons/fa';

const Login = () => {
  const navigate = useNavigate();
  const { users, setCurrentUser } = useContext(DataContext);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    setTimeout(() => {
      const foundUser = users.find(u => 
        (u.id === username || u.name.toLowerCase() === username.toLowerCase()) && 
        u.password === password && u.active
      );

      if (foundUser) {
        setCurrentUser(foundUser);
        localStorage.setItem('veloxriz_current_user', JSON.stringify(foundUser));
        navigate('/welcome');
      } else {
        setError('Invalid username or password');
      }
      setLoading(false);
    }, 800);
  };

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      margin: 0,
      padding: 0,
      width: '100vw',
      height: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      overflow: 'hidden',
      background: 'linear-gradient(135deg, #1e3a8a 0%, #3b82f6 50%, #60a5fa 100%)'
    }}>
      
      {/* Glassmorphism Card — BILKUL CENTER, KOI EXTRA BOX NAHI */}
      <div className="p-5 rounded-4 shadow-lg"
        style={{
          width: '100%',
          maxWidth: '420px',
          background: 'rgba(255, 255, 255, 0.15)',
          backdropFilter: 'blur(16px)',
          border: '1px solid rgba(255, 255, 255, 0.2)',
          boxSizing: 'border-box'
        }}>
        
        {/* Branding */}
        <div className="text-center mb-5">
          <div className="mb-3 d-inline-flex align-items-center justify-content-center rounded-circle bg-white bg-opacity-20 p-3">
            <FaShieldAlt size={36} className="text-white" />
          </div>
          <h2 className="text-white fw-bold mb-1">VeloxRiz</h2>
          <p className="text-white opacity-80 mb-0">Recovery Management System</p>
        </div>

        {error && <Alert variant="danger" className="text-center">{error}</Alert>}

        <Form onSubmit={handleLogin}>
          <Form.Group className="mb-4">
            <Form.Label className="text-white fw-medium">Username</Form.Label>
            <div className="input-group">
              <span className="input-group-text border-0 bg-white bg-opacity-20 text-white">
                <FaUser />
              </span>
              <Form.Control 
                value={username} 
                onChange={(e) => setUsername(e.target.value)} 
                required
                className="border-0 bg-white bg-opacity-20 text-white"
                style={{ borderRadius: '0 12px 12px 0' }}
                placeholder="Enter your username"
              />
            </div>
          </Form.Group>

          <Form.Group className="mb-5">
            <Form.Label className="text-white fw-medium">Password</Form.Label>
            <div className="input-group">
              <span className="input-group-text border-0 bg-white bg-opacity-20 text-white">
                <FaLock />
              </span>
              <Form.Control 
                type="password" 
                value={password} 
                onChange={(e) => setPassword(e.target.value)} 
                required
                className="border-0 bg-white bg-opacity-20 text-white"
                style={{ borderRadius: '0 12px 12px 0' }}
                placeholder="Enter your password"
              />
            </div>
          </Form.Group>

          <Button 
            type="submit" 
            className="w-100 py-3 fw-semibold text-white border-0"
            style={{
              borderRadius: '12px',
              background: 'linear-gradient(90deg, #f97316 0%, #ea580c 100%)',
              fontSize: '16px',
              transition: 'all 0.3s ease'
            }}
            disabled={loading}
            onMouseEnter={(e) => e.target.style.transform = 'translateY(-2px)'}
            onMouseLeave={(e) => e.target.style.transform = 'translateY(0)'}
          >
            {loading ? 'Verifying...' : 'Secure Login'}
          </Button>
        </Form>

        <p className="text-center text-white opacity-70 small mt-4 mb-0">
          Powered by Rizwan Internet Provider © {new Date().getFullYear()}
        </p>
      </div>
    </div>
  );
};

export default Login;