import React, { useState, useContext } from 'react';
import { Card, Row, Col, Form, Button, Table, Alert, Modal } from 'react-bootstrap';
import { DataContext } from '../../context/DataContext';

const WhatsApp = () => {
  const { customers, sendSingleMessage, sendBulkMessages, whatsappConfig, setWhatsappConfig, whatsappTemplates } = useContext(DataContext);
  
  const [selectedCustomer, setSelectedCustomer] = useState('');
  const [selectedTemplate, setSelectedTemplate] = useState('rechargeReminder');
  const [customMessage, setCustomMessage] = useState('');
  const [preview, setPreview] = useState('Select a customer and template to see preview');
  const [bulkSelected, setBulkSelected] = useState([]);
  const [showSettings, setShowSettings] = useState(false);

  const templates = [
    { id: 'rechargeReminder', name: 'Recharge Reminder' },
    { id: 'paymentReceived', name: 'Payment Received' },
    { id: 'pendingAlert', name: 'Pending Payment Reminder' },
    { id: 'expiryReminder', name: 'Service Expiry Reminder' },
    { id: 'custom', name: 'Custom Message' }
  ];

  const updatePreview = () => {
    if (!selectedCustomer) {
      setPreview('Select a customer first');
      return;
    }
    const customer = customers.find(c => c.id === selectedCustomer);
    if (!customer) return;
    
    if (selectedTemplate === 'custom') {
      setPreview(customMessage || 'Type your custom message here');
    } else {
      setPreview(whatsappTemplates[selectedTemplate](
        customer.name, 
        customer.rechargeAmount || 0, 
        customer.rechargeDate || 'N/A'
      ));
    }
  };

  const handleSingleSend = () => {
    if (!selectedCustomer) {
      alert('Please select a customer first');
      return;
    }
    sendSingleMessage(selectedCustomer, selectedTemplate, customMessage);
    alert('✅ Message queued successfully! Will send automatically once API is connected.');
  };

  const handleBulkSend = () => {
    if (bulkSelected.length === 0) {
      alert('Please select at least one customer');
      return;
    }
    sendBulkMessages(bulkSelected, selectedTemplate);
    alert(`✅ Bulk messages queued for ${bulkSelected.length} customers!`);
  };

  const toggleAllCustomers = (e) => {
    if (e.target.checked) {
      setBulkSelected(customers.map(c => c.id));
    } else {
      setBulkSelected([]);
    }
  };

  return (
    <div>
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-4 gap-2">
        <div>
          <h3 className="fw-bold text-primary mb-1">📱 WhatsApp Messages</h3>
          <p className="text-muted small mb-0">Rizwan Internet Provider - VeloxRiz System</p>
        </div>
        <Button variant="outline-primary" onClick={() => setShowSettings(true)}>
          ⚙️ API Settings
        </Button>
      </div>

      <Row className="mb-4 g-3">
        <Col lg={6}>
          <Card className="shadow-sm h-100 border-0">
            <Card.Body>
              <h5 className="mb-3">Send Message to Single Customer</h5>
              
              <Form.Group className="mb-3">
                <Form.Label>Select Customer</Form.Label>
                <Form.Select 
                  value={selectedCustomer} 
                  onChange={(e) => { setSelectedCustomer(e.target.value); updatePreview(); }}
                >
                  <option value="">Choose a customer...</option>
                  {customers.map(customer => (
                    <option key={customer.id} value={customer.id}>
                      {customer.name} - {customer.phone || 'No Phone'}
                    </option>
                  ))}
                </Form.Select>
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Message Template</Form.Label>
                <Form.Select 
                  value={selectedTemplate} 
                  onChange={(e) => { setSelectedTemplate(e.target.value); updatePreview(); }}
                >
                  {templates.map(t => (
                    <option key={t.id} value={t.id}>{t.name}</option>
                  ))}
                </Form.Select>
              </Form.Group>

              {selectedTemplate === 'custom' && (
                <Form.Group className="mb-3">
                  <Form.Label>Custom Message</Form.Label>
                  <Form.Control 
                    as="textarea" 
                    rows={3} 
                    value={customMessage} 
                    onChange={(e) => { setCustomMessage(e.target.value); updatePreview(); }}
                    placeholder="Write your message here..."
                  />
                </Form.Group>
              )}

              <Button variant="primary" onClick={handleSingleSend} className="w-100 mt-2">
                📤 Send Message
              </Button>
            </Card.Body>
          </Card>
        </Col>

        <Col lg={6}>
          <Card className="shadow-sm h-100 border-0">
            <Card.Body>
              <h5 className="mb-3">Message Preview</h5>
              <div className="p-3 bg-light rounded border small" style={{ whiteSpace: 'pre-line' }}>
                {preview}
              </div>
              <hr className="my-3" />
              <h5 className="mb-2">Bulk Send Info</h5>
              <p className="text-muted small">Select customers below to send the same message to multiple people at once.</p>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Card className="shadow-sm mb-4 border-0">
        <Card.Body>
          <h5 className="mb-3">Select Customers for Bulk Message</h5>
          <div className="table-responsive">
            <Table hover size="sm" className="mb-0">
              <thead className="bg-light">
                <tr>
                  <th style={{ width: '50px' }}>
                    <Form.Check type="checkbox" onChange={toggleAllCustomers} />
                  </th>
                  <th>Name</th>
                  <th>Phone</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {customers.length === 0 ? (
                  <tr><td colSpan="4" className="text-center text-muted">No customers found</td></tr>
                ) : (
                  customers.map(customer => (
                    <tr key={customer.id}>
                      <td>
                        <Form.Check 
                          type="checkbox" 
                          checked={bulkSelected.includes(customer.id)}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setBulkSelected(prev => [...prev, customer.id]);
                            } else {
                              setBulkSelected(prev => prev.filter(id => id !== customer.id));
                            }
                          }}
                        />
                      </td>
                      <td>{customer.name}</td>
                      <td>{customer.phone || '-'}</td>
                      <td>
                        <span className={`badge ${
                          customer.status === 'active' ? 'bg-success' :
                          customer.status === 'pending' ? 'bg-warning text-dark' : 'bg-danger'
                        }`}>
                          {customer.status || 'Unknown'}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </Table>
          </div>
          <Button 
            variant="success" 
            onClick={handleBulkSend} 
            disabled={bulkSelected.length === 0}
            className="mt-3 w-100 w-md-auto"
          >
            📤 Send Bulk Message to {bulkSelected.length} Selected
          </Button>
        </Card.Body>
      </Card>

      {/* WhatsApp API Settings Modal */}
      <Modal show={showSettings} onHide={() => setShowSettings(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>⚙️ WhatsApp API Settings</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Alert variant="info" className="small mb-3">
            These settings will connect your system to WhatsApp API. You can configure this later.
          </Alert>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>API Key</Form.Label>
              <Form.Control 
                type="text" 
                value={whatsappConfig.apiKey} 
                onChange={(e) => setWhatsappConfig({...whatsappConfig, apiKey: e.target.value})}
                placeholder="Enter your API key"
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>API URL</Form.Label>
              <Form.Control 
                type="text" 
                value={whatsappConfig.apiUrl} 
                onChange={(e) => setWhatsappConfig({...whatsappConfig, apiUrl: e.target.value})}
                placeholder="https://api.example.com/send"
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Sender WhatsApp Number</Form.Label>
              <Form.Control 
                type="text" 
                value={whatsappConfig.senderNumber} 
                onChange={(e) => setWhatsappConfig({...whatsappConfig, senderNumber: e.target.value})}
                placeholder="+923001234567"
              />
            </Form.Group>
            <Form.Check 
              type="switch" 
              label="Enable WhatsApp Messages" 
              checked={whatsappConfig.enabled}
              onChange={(e) => setWhatsappConfig({...whatsappConfig, enabled: e.target.checked})}
            />
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowSettings(false)}>Close</Button>
          <Button variant="primary" onClick={() => { setShowSettings(false); alert('✅ Settings saved successfully!'); }}>
            Save Settings
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default WhatsApp;