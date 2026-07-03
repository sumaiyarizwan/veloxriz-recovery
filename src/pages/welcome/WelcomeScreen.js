import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const WelcomeScreen = () => {
  const navigate = useNavigate();

  useEffect(() => {
    setTimeout(() => {
      navigate('/dashboard');
    }, 3000);
  }, [navigate]);

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      background: '#1e3a8a',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexDirection: 'column'
    }}>
      <h1 style={{ color: 'white', fontSize: '50px', margin: 0 }}>VeloxRiz</h1>
      <p style={{ color: 'white', fontSize: '20px', marginTop: '15px' }}>Powered by Rizwan Internet Provider</p>
      <p style={{ color: 'white', fontSize: '18px', marginTop: '5px' }}>Recovery Management System</p>
    </div>
  );
};

export default WelcomeScreen;