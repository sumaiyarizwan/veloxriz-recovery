import React from 'react';
import { Spinner } from 'react-bootstrap';

const LoadingScreen = () => {
  return (
    <div className="min-vh-100 d-flex flex-column align-items-center justify-content-center bg-white">
      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes pulse {
          0% { transform: scale(1); }
          50% { transform: scale(1.05); }
          100% { transform: scale(1); }
        }
        .load-fade-1 { animation: fadeInUp 0.8s ease forwards; opacity: 0; }
        .load-fade-2 { animation: fadeInUp 0.8s ease 0.4s forwards; opacity: 0; }
        .load-fade-3 { animation: fadeInUp 0.8s ease 0.8s forwards; opacity: 0; }
        .load-pulse { animation: pulse 2s ease infinite; }
      `}</style>

      <div className="text-center">
        <h1 className="display-3 fw-bold text-primary load-fade-1 load-pulse mb-2">
          VeloxRiz
        </h1>
        <h4 className="text-dark load-fade-2 mb-3">
          Recovery Management System
        </h4>
        <p className="text-muted small load-fade-3 mb-5">
          Powered by Rizwan Internet Provider
        </p>

        <Spinner animation="border" variant="primary" className="load-fade-3" />
      </div>
    </div>
  );
};

export default LoadingScreen;