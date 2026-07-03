import React, { useContext, useState } from 'react';
import { Card, Form, Button, Table, Alert } from 'react-bootstrap';
import { DataContext } from '../../context/DataContext';

const DailyRecovery = () => {
  // ✅ 'workers' add kar liya context se
  const { customers, setCustomers, workers, recoveryHistory, setRecoveryHistory, generateId, getToday, addAuditLog } = useContext(DataContext);
  const [workerId, setWorkerId] = useState('');
  const [recoveryList, setRecoveryList] = useState('');
  const [message, setMessage] = useState(null);

  const handleBulkRecovery = () => {
    if (!workerId || !recoveryList) return setMessage({type: 'danger', text: 'Worker select karein aur list paste karein'});
    
    const today = getToday();
    const lines = recoveryList.trim().split('\n').filter(l => l);
    const recoveredPhones = lines.map(l => l.trim());
    
    const dueCustomers = customers.filter(c => 
      c.status === 'pending' || c.status === 'expired' || c.expiryDate <= today
    );
    const totalDue = dueCustomers.length;
    
    const updatedCustomers = customers.map(c => {
      if (recoveredPhones.includes(c.phone)) {
        const newRechargeDate = today;
        const newExpiryDate = new Date();
        newExpiryDate.setDate(newExpiryDate.getDate() + 30);
        const newExpiryStr = newExpiryDate.toISOString().split('T')[0];

        setRecoveryHistory(prev => [...prev, {
          id: generateId('REC'),
          customerId: c.id,
          workerId,
          date: today,
          amount: c.rechargeAmount || 0,
          status: 'paid'
        }]);

        return {
          ...c,
          status: 'active',
          rechargeDate: newRechargeDate,
          expiryDate: newExpiryStr,
          lastPaymentDate: today
        };
      }
      if (dueCustomers.find(d => d.id === c.id) && !recoveredPhones.includes(c.phone)) {
        return { ...c, status: 'pending' };
      }
      return c;
    });

    setCustomers(updatedCustomers);
    addAuditLog('Bulk Recovery Processed', `${recoveredPhones.length} recovered, ${totalDue - recoveredPhones.length} pending`);
    setMessage({type: 'success', text: `Success! ${recoveredPhones.length} Paid, ${totalDue - recoveredPhones.length} Pending`});
    setRecoveryList('');
  };

  return (
    <div>
      <h3 className="mb-4">Daily Recovery</h3>
      {message && <Alert variant={message.type}>{message.text}</Alert>}
      
      <Card className="p-4 mb-4">
        <Form.Group className="mb-3">
          <Form.Label>Select Worker</Form.Label>
          <Form.Select value={workerId} onChange={(e) => setWorkerId(e.target.value)}>
            <option value="">-- Select Worker --</option>
            {workers.map(w => <option key={w.id} value={w.id}>{w.name}</option>)}
          </Form.Select>
        </Form.Group>
        <Form.Group className="mb-3">
          <Form.Label>Recovery List (One Phone per line)</Form.Label>
          <Form.Control as="textarea" rows={5} value={recoveryList} onChange={(e) => setRecoveryList(e.target.value)} placeholder="03001234567&#10;03219876543" />
        </Form.Group>
        <Button onClick={handleBulkRecovery}>Process Recovery</Button>
      </Card>

      <Card className="p-4">
        <h5>Recent Recovery</h5>
        <Table responsive bordered>
          <thead>
            <tr><th>Date</th><th>Customer</th><th>Amount</th><th>Status</th></tr>
          </thead>
          <tbody>
            {recoveryHistory.slice(-10).reverse().map(r => (
              <tr key={r.id}>
                <td>{r.date}</td>
                <td>{customers.find(c => c.id === r.customerId)?.name || 'Unknown'}</td>
                <td>Rs {r.amount || 0}</td>
                <td className="text-success">{r.status}</td>
              </tr>
            ))}
          </tbody>
        </Table>
      </Card>
    </div>
  );
};

export default DailyRecovery;