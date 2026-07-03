import React, { useContext, useState } from 'react';
import { Card, Table, Button, Form, Modal } from 'react-bootstrap';
import { DataContext } from '../../context/DataContext';
import { FaEdit, FaTrash } from 'react-icons/fa';

const Areas = () => {
  const { areas, setAreas, generateId, addAuditLog } = useContext(DataContext);
  const [showModal, setShowModal] = useState(false);
  const [editId, setEditId] = useState(null);
  const [name, setName] = useState('');

  const handleSave = () => {
    if (!name.trim()) return;
    if (editId) {
      setAreas(prev => prev.map(a => a.id === editId ? { ...a, name } : a));
      addAuditLog('Area Updated', `Area name changed to ${name}`);
    } else {
      setAreas(prev => [...prev, { id: generateId('AREA'), name }]);
      addAuditLog('Area Added', `New area ${name} created`);
    }
    setShowModal(false);
    setEditId(null);
    setName('');
  };

  const handleDelete = (id) => {
    setAreas(prev => prev.filter(a => a.id !== id));
    addAuditLog('Area Deleted', `Area ID ${id} removed`);
  };

  const handleEdit = (area) => {
    setEditId(area.id);
    setName(area.name);
    setShowModal(true);
  };

  return (
    <div>
      <div className="d-flex flex-wrap justify-content-between align-items-center mb-4 gap-2">
        <h3 className="fw-bold" style={{ color: '#1e3a8a' }}>Areas Management</h3>
        <Button variant="primary" onClick={() => setShowModal(true)}>Add New Area</Button>
      </div>

      <Card className="p-4 border-0 shadow-sm" style={{ borderRadius: '12px' }}>
        <Table responsive hover borderless>
          <thead className="bg-light">
            <tr>
              <th>#</th>
              <th>Area Name</th>
              <th style={{ width: '120px' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {areas.length === 0 ? (
              <tr><td colSpan={3} className="text-center text-muted py-4">No areas added yet</td></tr>
            ) : areas.map((a, i) => (
              <tr key={a.id}>
                <td>{i+1}</td>
                <td className="fw-medium">{a.name}</td>
                <td className="d-flex gap-2">
                  <Button size="sm" variant="outline-primary" onClick={() => handleEdit(a)}><FaEdit /></Button>
                  <Button size="sm" variant="outline-danger" onClick={() => handleDelete(a.id)}><FaTrash /></Button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      </Card>

      <Modal show={showModal} onHide={() => setShowModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title className="fw-bold" style={{ color: '#1e3a8a' }}>{editId ? 'Edit Area' : 'Add New Area'}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form.Group>
            <Form.Label>Area Name</Form.Label>
            <Form.Control 
              value={name} 
              onChange={(e) => setName(e.target.value)} 
              placeholder="e.g. Defence, Clifton, Saddar" 
              required 
              style={{ borderRadius: '8px' }}
            />
          </Form.Group>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>Cancel</Button>
          <Button variant="primary" onClick={handleSave}>Save</Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default Areas;