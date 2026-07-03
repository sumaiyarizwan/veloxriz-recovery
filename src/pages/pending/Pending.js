import React, { useContext } from 'react';
import { Card, Table, Badge } from 'react-bootstrap';
import { DataContext } from '../../context/DataContext';

const Pending = () => {
  const { customers, getToday } = useContext(DataContext);
  const today = getToday();
  
  const pendingList = customers.filter(c => 
    c.status === 'pending' || c.status === 'expired' || (c.expiryDate && c.expiryDate < today)
  );

  return (
    <div>
      <h3 className="mb-4">Pending Recovery</h3>
      <Card className="p-4">
        <Table responsive bordered>
          <thead>
            <tr>
              <th>Customer ID</th>
              <th>Name</th>
              <th>Phone</th>
              <th>Amount</th>
              <th>Expiry Date</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {pendingList.length === 0 ? (
              <tr><td colSpan={6} className="text-center text-success">No Pending Customers ✅</td></tr>
            ) : pendingList.map(c => (
              <tr key={c.id} className="table-danger">
                <td>{c.customerId || '-'}</td>
                <td>{c.name || '-'}</td>
                <td>{c.phone || '-'}</td>
                <td>Rs {c.rechargeAmount || 0}</td>
                <td>{c.expiryDate || '-'}</td>
                <td><Badge bg="danger">{c.status?.toUpperCase() || 'PENDING'}</Badge></td>
              </tr>
            ))}
          </tbody>
        </Table>
      </Card>
    </div>
  );
};

export default Pending;