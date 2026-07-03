import React, { useContext } from 'react';
import { Card, Table, Alert } from 'react-bootstrap';
import { DataContext } from '../../context/DataContext';

// ❌ YE SAARI GALAT LINES HATA DI HAIN:
// import MonthlyPending from './pages/MonthlyPending';
// import Reports from './pages/reports/Reports';
// import Settings from './pages/settings/Settings';
// Koi bhi dusra page yahan import nahi karna chahiye!

const AuditLogs = () => {
  const { auditLogs } = useContext(DataContext);

  return (
    <div>
      <h3 className="fw-bold mb-4" style={{ color: '#1e3a8a' }}>Audit Logs</h3>
      
      <Card className="border-0 shadow-sm">
        <Card.Body>
          {auditLogs.length === 0 ? (
            <Alert variant="light" className="text-center">No audit logs available</Alert>
          ) : (
            <Table responsive hover borderless>
              <thead className="bg-light">
                <tr>
                  <th>Date & Time</th>
                  <th>User</th>
                  <th>Role</th>
                  <th>Action</th>
                  <th>Details</th>
                </tr>
              </thead>
              <tbody>
                {auditLogs.map((log, index) => (
                  <tr key={log.id || index}>
                    <td>{new Date(log.timestamp).toLocaleString()}</td>
                    <td>{log.userName}</td>
                    <td>{log.role}</td>
                    <td>{log.action}</td>
                    <td>{log.details || '-'}</td>
                  </tr>
                ))}
              </tbody>
            </Table>
          )}
        </Card.Body>
      </Card>
    </div>
  );
};

export default AuditLogs;