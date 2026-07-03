import React, { useContext } from 'react';
import { Card, Alert } from 'react-bootstrap';
import { DataContext } from '../../context/DataContext';

const ExpiryAlerts = () => {
  const { customers, getToday } = useContext(DataContext);
  const today = getToday();

  const expiringSoon = customers.filter(c => {
    if (!c.expiryDate) return false;
    const expiry = new Date(c.expiryDate);
    const now = new Date(today);
    const diffDays = Math.ceil((expiry - now) / (1000 * 60 * 60 * 24));
    return diffDays >= 0 && diffDays <= 3;
  });

  const expired = customers.filter(c => c.expiryDate && c.expiryDate < today);

  if (expiringSoon.length === 0 && expired.length === 0) return null;

  return (
    <Card className="mb-4 border-0 shadow-sm">
      <Card.Body>
        <h5 className="mb-3">⚠️ Service Alerts</h5>
        {expired.length > 0 && (
          <Alert variant="danger" className="py-2 mb-2">
            <strong>{expired.length} customers</strong> have EXPIRED service!
          </Alert>
        )}
        {expiringSoon.length > 0 && (
          <Alert variant="warning" className="py-2 mb-0">
            <strong>{expiringSoon.length} customers</strong> will expire in next 3 days!
          </Alert>
        )}
      </Card.Body>
    </Card>
  );
};

export default ExpiryAlerts; 