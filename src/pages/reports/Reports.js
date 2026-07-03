import React, { useContext, useState, useMemo } from 'react';
import { Card, Table, Form, Button, Tabs, Tab, Alert } from 'react-bootstrap';
import * as XLSX from 'xlsx';
import { saveAs } from 'file-saver';
import { DataContext } from '../../context/DataContext';

const Reports = () => {
  const { customers, recoveryHistory, workers, areas, monthlyPendingHistory, getToday, getCurrentMonth, getCurrentYear } = useContext(DataContext);
  const [period, setPeriod] = useState(getCurrentMonth());
  const [activeTab, setActiveTab] = useState('daily');

  // Export functions
  const exportToExcel = (data, filename) => {
    const ws = XLSX.utils.json_to_sheet(data);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, filename);
    XLSX.writeFile(wb, `${filename}_${new Date().toISOString().split('T')[0]}.xlsx`);
  };

  const exportToCSV = (data, filename) => {
    const ws = XLSX.utils.json_to_sheet(data);
    const csv = XLSX.utils.sheet_to_csv(ws);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
    saveAs(blob, `${filename}_${new Date().toISOString().split('T')[0]}.csv`);
  };

  const exportToPDF = () => {
    alert('💡 For PDF export: Export as Excel first, then open file → Save As → Select PDF format.');
  };

  // Prepare all report data
  const reportData = useMemo(() => {
    const today = getToday();
    const currMonth = getCurrentMonth();
    const currYear = getCurrentYear();
    const weekAgo = new Date(); weekAgo.setDate(weekAgo.getDate() -7);

    return {
      daily: recoveryHistory.filter(r => r.date === today).map(r => ({
        Date: r.date,
        Customer: customers.find(c => c.id === r.customerId)?.name || 'N/A',
        Worker: workers.find(w => w.id === r.workerId)?.name || 'N/A',
        Amount: r.amount,
        Status: r.status
      })),
      weekly: recoveryHistory.filter(r => new Date(r.date) >= weekAgo).map(r => ({
        Date: r.date,
        Customer: customers.find(c => c.id === r.customerId)?.name || 'N/A',
        Worker: workers.find(w => w.id === r.workerId)?.name || 'N/A',
        Amount: r.amount,
        Status: r.status
      })),
      monthly: recoveryHistory.filter(r => r.date.startsWith(currMonth)).map(r => ({
        Date: r.date,
        Customer: customers.find(c => c.id === r.customerId)?.name || 'N/A',
        Worker: workers.find(w => w.id === r.workerId)?.name || 'N/A',
        Amount: r.amount,
        Status: r.status
      })),
      yearly: recoveryHistory.filter(r => r.date.startsWith(currYear.toString())).map(r => ({
        Date: r.date,
        Customer: customers.find(c => c.id === r.customerId)?.name || 'N/A',
        Worker: workers.find(w => w.id === r.workerId)?.name || 'N/A',
        Amount: r.amount,
        Status: r.status
      })),
      workers: workers.map(w => ({
        'Worker Name': w.name,
        'Total Collections': recoveryHistory.filter(r => r.workerId === w.id).length,
        'Total Paid Amount': recoveryHistory.filter(r => r.workerId === w.id && r.status === 'paid').reduce((s,r) => s+Number(r.amount),0)
      })),
      areas: areas.map(a => ({
        'Area Name': a.name,
        'Total Customers': customers.filter(c => c.areaId === a.id).length,
        'Total Collection': recoveryHistory.filter(r => {
          const c = customers.find(x => x.id === r.customerId);
          return c?.areaId === a.id && r.status === 'paid';
        }).reduce((s,r) => s+Number(r.amount),0)
      })),
      pending: (monthlyPendingHistory.find(m => m.month === period)?.records || []).map(r => ({
        Date: r.date,
        Customer: customers.find(c => c.id === r.customerId)?.name || 'N/A',
        Amount: r.amount,
        Status: 'Pending'
      })),
      revenue: [
        { Period: 'Today', Revenue: recoveryHistory.filter(r => r.date === today && r.status === 'paid').reduce((s,r) => s+Number(r.amount),0) },
        { Period: 'This Week', Revenue: recoveryHistory.filter(r => new Date(r.date) >= weekAgo && r.status === 'paid').reduce((s,r) => s+Number(r.amount),0) },
        { Period: 'This Month', Revenue: recoveryHistory.filter(r => r.date.startsWith(currMonth) && r.status === 'paid').reduce((s,r) => s+Number(r.amount),0) },
        { Period: 'This Year', Revenue: recoveryHistory.filter(r => r.date.startsWith(currYear.toString()) && r.status === 'paid').reduce((s,r) => s+Number(r.amount),0) }
      ]
    };
  }, [recoveryHistory, workers, areas, customers, monthlyPendingHistory, period, getToday, getCurrentMonth, getCurrentYear]);

  const currentReport = reportData[activeTab] || [];

  return (
    <div>
      <div className="d-flex flex-wrap justify-content-between align-items-center mb-4 gap-2">
        <h3 className="fw-bold" style={{ color: '#1e3a8a' }}>Reports & Exports</h3>
        <div className="d-flex gap-2">
          <Form.Control type="month" value={period} onChange={e => setPeriod(e.target.value)} style={{ maxWidth: '180px' }} />
          <Button variant="success" onClick={() => exportToExcel(currentReport, `${activeTab}-report`)}>Excel</Button>
          <Button variant="secondary" onClick={() => exportToCSV(currentReport, `${activeTab}-report`)}>CSV</Button>
          <Button variant="danger" onClick={exportToPDF}>PDF</Button>
        </div>
      </div>

      <Card className="border-0 shadow-sm">
        <Card.Body>
          <Tabs activeKey={activeTab} onSelect={setActiveTab} className="mb-4">
            <Tab eventKey="daily" title="Daily Report" />
            <Tab eventKey="weekly" title="Weekly Report" />
            <Tab eventKey="monthly" title="Monthly Report" />
            <Tab eventKey="yearly" title="Yearly Report" />
            <Tab eventKey="workers" title="Worker Report" />
            <Tab eventKey="areas" title="Area Report" />
            <Tab eventKey="pending" title="Pending Report" />
            <Tab eventKey="revenue" title="Revenue Report" />
          </Tabs>

          {currentReport.length === 0 ? (
            <Alert variant="light" className="text-center">No data available for this report</Alert>
          ) : (
            <Table responsive hover borderless>
              <thead className="bg-light">
                <tr>
                  {Object.keys(currentReport[0]).map(key => <th key={key}>{key}</th>)}
                </tr>
              </thead>
              <tbody>
                {currentReport.map((row, i) => (
                  <tr key={i}>
                    {Object.values(row).map((val, j) => <td key={j}>{val}</td>)}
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

export default Reports;