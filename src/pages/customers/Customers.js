import React, { useState, useContext } from 'react';
import { Card, Table, Button, Form, Row, Col, Modal } from 'react-bootstrap';
import { DataContext } from '../../context/DataContext';

const Customers = () => {
  const { customers, setCustomers, areas, generateId, addAuditLog } = useContext(DataContext);

  const [searchName, setSearchName] = useState('');
  const [searchId, setSearchId] = useState('');
  const [searchPhone, setSearchPhone] = useState('');
  const [searchArea, setSearchArea] = useState('');
  const [searchStatus, setSearchStatus] = useState('');
  const [searchDate, setSearchDate] = useState('');

  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    name: '', phone: '', areaId: '', workerId: '', rechargeAmount: '', rechargeDate: '', status: 'active'
  });

  const filteredCustomers = customers.filter(c => {
    return (
      (searchName === '' || c.name.toLowerCase().includes(searchName.toLowerCase())) &&
      (searchId === '' || c.id.toLowerCase().includes(searchId.toLowerCase())) &&
      (searchPhone === '' || (c.phone || '').includes(searchPhone)) &&
      (searchArea === '' || c.areaId === searchArea) &&
      (searchStatus === '' || c.status === searchStatus) &&
      (searchDate === '' || c.rechargeDate === searchDate)
    );
  });

  const handleSubmit = () => {
    if (!formData.name || !formData.areaId || !formData.rechargeAmount) {
      alert('Please fill all required fields');
      return;
    }

    if (editingId) {
      setCustomers(prev => prev.map(c => c.id === editingId ? { ...formData, id: editingId } : c));
      addAuditLog('Customer Updated', `Updated customer: ${formData.name}`);
    } else {
      const newCustomer = { ...formData, id: generateId('CUST') };
      setCustomers(prev => [...prev, newCustomer]);
      addAuditLog('Customer Added', `Added new customer: ${formData.name}`);
    }

    resetForm();
    setShowModal(false);
  };

  const handleEdit = (customer) => {
    setFormData(customer);
    setEditingId(customer.id);
    setShowModal(true);
  };

  const handleDelete = (id, name) => {
    if (window.confirm(`Delete customer "${name}"? This cannot be undone.`)) {
      setCustomers(prev => prev.filter(c => c.id !== id));
      addAuditLog('Customer Deleted', `Deleted customer: ${name}`);
    }
  };

  const resetForm = () => {
    setFormData({ name: '', phone: '', areaId: '', workerId: '', rechargeAmount: '', rechargeDate: '', status: 'active' });
    setEditingId(null);
  };

  return (
    <div>
      <div className="mb-4 d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-2">
        <div>
          <h3 className="fw-bold text-primary mb-1">Customers</h3>
          <p className="text-muted small mb-0">Rizwan Internet Provider - VeloxRiz System</p>
        </div>
        <Button variant="primary" onClick={() => setShowModal(true)}>➕ Add New Customer</Button>
      </div>

      {/* 🔍 Advanced Search Filters */}
      <Card className="mb-4 shadow-sm border-0">
        <Card.Body>
          <h6 className="fw-medium mb-3">🔍 Search & Filter</h6>
          <Row className="g-2">
            <Col md={2} sm={4} xs={6}>
              <Form.Control placeholder="Customer Name" value={searchName} onChange={(e) => setSearchName(e.target.value)} />
            </Col>
            <Col md={2} sm={4} xs={6}>
              <Form.Control placeholder="Customer ID" value={searchId} onChange={(e) => setSearchId(e.target.value)} />
            </Col>
            <Col md={2} sm={4} xs={6}>
              <Form.Control placeholder="Phone Number" value={searchPhone} onChange={(e) => setSearchPhone(e.target.value)} />
            </Col>
            <Col md={2} sm={4} xs={6}>
              <Form.Select value={searchArea} onChange={(e) => setSearchArea(e.target.value)}>
                <option value="">All Areas</option>
                {areas.map(a => <option key={a.id} value={a.id}>{a.name}</option>)}
              </Form.Select>
            </Col>
            <Col md={2} sm={4} xs={6}>
              <Form.Select value={searchStatus} onChange={(e) => setSearchStatus(e.target.value)}>
                <option value="">All Status</option>
                <option value="active">Active</option>
                <option value="pending">Pending</option>
                <option value="expired">Expired</option>
                <option value="inactive">Inactive</option>
              </Form.Select>
            </Col>
            <Col md={2} sm={4} xs={6}>
              <Form.Control type="date" value={searchDate} onChange={(e) => setSearchDate(e.target.value)} />
            </Col>
          </Row>
        </Card.Body>
      </Card>

      {/* 📋 Customers Table */}
      <Card className="shadow-sm border-0">
        <Card.Body>
          <div className="table-responsive">
            <Table hover borderless className="mb-0">
              <thead className="bg-light">
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Phone</th>
                  <th>Area</th>
                  <th>Amount</th>
                  <th>Recharge Date</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredCustomers.length === 0 ? (
                  <tr><td colSpan="8" className="text-center text-muted">No customers found matching your filters</td></tr>
                ) : (
                  filteredCustomers.map(c => (
                    <tr key={c.id}>
                      <td className="font-monospace small">{c.id.slice(-6)}</td>
                      <td>{c.name}</td>
                      <td>{c.phone || '-'}</td>
                      <td>{areas.find(a => a.id === c.areaId)?.name || '-'}</td>
                      <td>Rs {c.rechargeAmount || 0}</td>
                      <td>{c.rechargeDate || '-'}</td>
                      <td>
                        <span className={`badge ${
                          c.status === 'active' ? 'bg-success' :
                          c.status === 'pending' ? 'bg-warning text-dark' :
                          c.status === 'expired' ? 'bg-danger' : 'bg-secondary'
                        }`}>
                          {c.status}
                        </span>
                      </td>
                      <td>
                        <Button size="sm" variant="outline-primary" className="me-1" onClick={() => handleEdit(c)}>Edit</Button>
                        <Button size="sm" variant="outline-danger" onClick={() => handleDelete(c.id, c.name)}>Delete</Button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </Table>
          </div>
        </Card.Body>
      </Card>

      {/* Add/Edit Modal */}
      <Modal show={showModal} onHide={() => { setShowModal(false); resetForm(); }} centered>
        <Modal.Header closeButton>
          <Modal.Title>{editingId ? 'Edit Customer' : 'Add New Customer'}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Customer Name *</Form.Label>
              <Form.Control value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} placeholder="Full name" />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Phone Number</Form.Label>
              <Form.Control value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} placeholder="03001234567" />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Area *</Form.Label>
              <Form.Select value={formData.areaId} onChange={(e) => setFormData({...formData, areaId: e.target.value})}>
                <option value="">Select Area</option>
                {areas.map(a => <option key={a.id} value={a.id}>{a.name}</option>)}
              </Form.Select>
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Recharge Amount (Rs) *</Form.Label>
              <Form.Control type="number" value={formData.rechargeAmount} onChange={(e) => setFormData({...formData, rechargeAmount: e.target.value})} placeholder="1000" />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Next Recharge Date</Form.Label>
              <Form.Control type="date" value={formData.rechargeDate} onChange={(e) => setFormData({...formData, rechargeDate: e.target.value})} />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Status</Form.Label>
              <Form.Select value={formData.status} onChange={(e) => setFormData({...formData, status: e.target.value})}>
                <option value="active">Active</option>
                <option value="pending">Pending</option>
                <option value="expired">Expired</option>
                <option value="inactive">Inactive</option>
              </Form.Select>
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => { setShowModal(false); resetForm(); }}>Cancel</Button>
          <Button variant="primary" onClick={handleSubmit}>Save Customer</Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default Customers;