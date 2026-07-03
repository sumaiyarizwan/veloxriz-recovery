import React, { useContext, useState } from 'react';
import { Card, Table, Form } from 'react-bootstrap';
import { DataContext } from '../../context/DataContext';

const WorkerPerformance = () => {
  const { workers, recoveryHistory, customers, getCurrentMonth } = useContext(DataContext);
  const [selectedMonth, setSelectedMonth] = useState(getCurrentMonth());

  const performanceData = workers.map(worker => {
    const workerRecoveries = recoveryHistory.filter(
      r => r.workerId === worker.id && r.date.startsWith(selectedMonth) && r.status === 'paid'
    );
    const totalCollected = workerRecoveries.reduce((sum, r) => sum + Number(r.amount || 0), 0);
    const totalCustomers = customers.filter(c => 
      worker.assignedAreas?.includes(c.areaId)
    ).length;

    return {
      id: worker.id,
      name: worker.name,
      phone: worker.phone,
      totalCustomers,
      totalRecoveries: workerRecoveries.length,
      totalCollected
    };
  });

  return (
    <div>
      <div className="d-flex flex-wrap justify-content-between align-items-center mb-4 gap-2">
        <h3>Worker Performance Report</h3>
        <Form.Control
          type="month"
          value={selectedMonth}
          onChange={(e) => setSelectedMonth(e.target.value)}
          style={{ maxWidth: '220px' }}
        />
      </div>

      <Card className="p-4 shadow-sm">
        <Table responsive bordered hover>
          <thead>
            <tr>
              <th>Worker Name</th>
              <th>Phone</th>
              <th>Assigned Customers</th>
              <th>Payments Collected</th>
              <th>Total Amount (Rs)</th>
            </tr>
          </thead>
          <tbody>
            {performanceData.length === 0 ? (
              <tr><td colSpan={5} className="text-center">No worker data found</td></tr>
            ) : performanceData.map(w => (
              <tr key={w.id}>
                <td>{w.name}</td>
                <td>{w.phone}</td>
                <td>{w.totalCustomers}</td>
                <td>{w.totalRecoveries}</td>
                <td className="fw-bold text-primary">Rs {w.totalCollected}</td>
              </tr>
            ))}
          </tbody>
        </Table>
      </Card>
    </div>
  );
};

export default WorkerPerformance;