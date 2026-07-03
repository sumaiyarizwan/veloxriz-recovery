import React, { useContext, useState } from 'react';
import { Card, Button, Form, Alert } from 'react-bootstrap';
import { DataContext } from '../../context/DataContext';
import { FaDownload, FaUpload } from 'react-icons/fa';

const Settings = () => {
  const { customers, areas, workers, recoveryHistory, setCustomers, setAreas, setWorkers, setRecoveryHistory, addAuditLog, systemStatus, setSystemStatus } = useContext(DataContext);
  const [msg, setMsg] = useState(null);

  const handleBackup = () => {
    const data = { customers, areas, workers, recoveryHistory, backupDate: new Date().toISOString() };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `veloxriz-backup-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
    
    const lastBackup = new Date().toLocaleString();
    setSystemStatus(prev => ({...prev, lastBackup}));
    localStorage.setItem('veloxriz_last_backup', lastBackup);
    addAuditLog('Backup Created', 'Full data backup downloaded');
    setMsg({type: 'success', text: 'Backup downloaded successfully!'});
  };

  const handleRestore = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const data = JSON.parse(ev.target.result);
        setCustomers(data.customers || []);
        setAreas(data.areas || []);
        setWorkers(data.workers || []);
        setRecoveryHistory(data.recoveryHistory || []);
        addAuditLog('Data Restored', 'Backup file imported successfully');
        setMsg({type: 'success', text: 'Data restored successfully!'});
      } catch {
        setMsg({type: 'danger', text: 'Invalid backup file!'});
      }
    };
    reader.readAsText(file);
  };

  return (
    <div>
      <h3 className="mb-4">System Settings</h3>
      {msg && <Alert variant={msg.type}>{msg.text}</Alert>}

      <Card className="p-4 mb-4">
        <h5 className="mb-3">System Status</h5>
        <p><strong>Last Backup:</strong> {systemStatus?.lastBackup || 'Never'}</p>
        <p><strong>Sync Status:</strong> {systemStatus?.syncStatus || 'Local'}</p>
        <p><strong>Server Status:</strong> {systemStatus?.serverStatus || 'Ready'}</p>
        <p><strong>WhatsApp API:</strong> {systemStatus?.whatsappStatus || 'Not Configured'}</p>
      </Card>

      <Card className="p-4">
        <h5 className="mb-3">Backup & Restore</h5>
        <div className="d-flex gap-3 flex-wrap">
          <Button onClick={handleBackup} className="d-flex align-items-center gap-2">
            <FaDownload /> Download Backup
          </Button>
          <Form.Group>
            <Form.Label className="btn btn-primary mb-0 d-flex align-items-center gap-2">
              <FaUpload /> Restore Backup
              <Form.Control type="file" accept=".json" onChange={handleRestore} hidden />
            </Form.Label>
          </Form.Group>
        </div>
      </Card>
    </div>
  );
};

export default Settings;