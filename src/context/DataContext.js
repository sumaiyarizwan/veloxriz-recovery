import React, { createContext, useState, useEffect, useMemo, useCallback } from 'react';

export const DataContext = createContext();

export const DataProvider = ({ children }) => {
  const [panels] = useState([{ id: 'national', name: 'National Panel' }, { id: 'royal', name: 'Royal Panel' }]);
  const [areas, setAreas] = useState([]);
  const [workers, setWorkers] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [recoveryHistory, setRecoveryHistory] = useState([]);
  const [pendingHistory, setPendingHistory] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [backups, setBackups] = useState([]);
  const [monthlyPendingHistory, setMonthlyPendingHistory] = useState([]);
  const [customerNotes, setCustomerNotes] = useState([]);
  const [workerAssignHistory, setWorkerAssignHistory] = useState([]);
  const [whatsappDeliveryLogs, setWhatsappDeliveryLogs] = useState([]);

  const [systemStatus, setSystemStatus] = useState(() => ({
    lastBackup: localStorage.getItem('veloxriz_last_backup') || 'Never',
    syncStatus: 'Local',
    serverStatus: 'Ready',
    whatsappStatus: 'Not Configured'
  }));

  const [whatsappConfig, setWhatsappConfig] = useState(() => {
    const saved = localStorage.getItem('veloxriz_whatsapp_config');
    return saved ? JSON.parse(saved) : {
      apiKey: '', apiUrl: '', senderNumber: '', enabled: false
    };
  });

  // ✅ Fixed: Wrapped in useMemo to prevent re-render warning
  const whatsappTemplates = useMemo(() => ({
    rechargeReminder: (name, amount, date) => `Assalam-o-Alaikum ${name},\nYour service charges of Rs ${amount} are due on ${date}. Please pay to keep your service active.\n- Rizwan Internet Provider`,
    paymentReceived: (name, amount) => `Assalam-o-Alaikum ${name},\nWe have received your payment of Rs ${amount}. Thank you!\n- Rizwan Internet Provider`,
    pendingAlert: (name, amount) => `Dear ${name},\nYour pending amount of Rs ${amount} is overdue. Please clear it at your earliest.\n- Rizwan Internet Provider`,
    expiryReminder: (name, date) => `Assalam-o-Alaikum ${name},\nYour service will expire on ${date}. Please pay before due date to avoid disconnection.\n- Rizwan Internet Provider`
  }), []);

  const [users, setUsers] = useState(() => {
    const saved = localStorage.getItem('veloxriz_users');
    return saved ? JSON.parse(saved) : [{ id: 'admin', name: 'Admin', role: 'admin', password: 'veloxriz123', active: true }];
  });

  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem('veloxriz_current_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [auditLogs, setAuditLogs] = useState([]);

  const generateId = useCallback((prefix) => `${prefix}-${Date.now()}-${Math.floor(Math.random() * 10000)}`, []);
  const getToday = useCallback(() => new Date().toISOString().split('T')[0], []);
  const getTomorrow = useCallback(() => new Date(Date.now() + 86400000).toISOString().split('T')[0], []);
  const getCurrentMonth = useCallback(() => new Date().toISOString().slice(0,7), []);
  const getCurrentYear = useCallback(() => new Date().getFullYear(), []);

  useEffect(() => {
    const load = (key, setter) => {
      const saved = localStorage.getItem(`veloxriz_${key}`);
      if (saved) setter(JSON.parse(saved));
    };
    load('areas', setAreas);
    load('workers', setWorkers);
    load('customers', setCustomers);
    load('recovery_history', setRecoveryHistory);
    load('pending_history', setPendingHistory);
    load('notifications', setNotifications);
    load('backups', setBackups);
    load('users', setUsers);
    load('audit_logs', setAuditLogs);
    load('monthly_pending_history', setMonthlyPendingHistory);
    load('customer_notes', setCustomerNotes);
    load('worker_assign_history', setWorkerAssignHistory);
  }, []);

  useEffect(() => { localStorage.setItem('veloxriz_areas', JSON.stringify(areas)); }, [areas]);
  useEffect(() => { localStorage.setItem('veloxriz_workers', JSON.stringify(workers)); }, [workers]);
  useEffect(() => { localStorage.setItem('veloxriz_customers', JSON.stringify(customers)); }, [customers]);
  useEffect(() => { localStorage.setItem('veloxriz_recovery_history', JSON.stringify(recoveryHistory)); }, [recoveryHistory]);
  useEffect(() => { localStorage.setItem('veloxriz_pending_history', JSON.stringify(pendingHistory)); }, [pendingHistory]);
  useEffect(() => { localStorage.setItem('veloxriz_notifications', JSON.stringify(notifications)); }, [notifications]);
  useEffect(() => { localStorage.setItem('veloxriz_backups', JSON.stringify(backups)); }, [backups]);
  useEffect(() => { localStorage.setItem('veloxriz_users', JSON.stringify(users)); }, [users]);
  useEffect(() => { localStorage.setItem('veloxriz_audit_logs', JSON.stringify(auditLogs)); }, [auditLogs]);
  useEffect(() => { localStorage.setItem('veloxriz_monthly_pending_history', JSON.stringify(monthlyPendingHistory)); }, [monthlyPendingHistory]);
  useEffect(() => { localStorage.setItem('veloxriz_customer_notes', JSON.stringify(customerNotes)); }, [customerNotes]);
  useEffect(() => { localStorage.setItem('veloxriz_worker_assign_history', JSON.stringify(workerAssignHistory)); }, [workerAssignHistory]);
  useEffect(() => { localStorage.setItem('veloxriz_whatsapp_config', JSON.stringify(whatsappConfig)); }, [whatsappConfig]);

  const addAuditLog = useCallback((action, details = '') => {
    if (!currentUser) return;
    setAuditLogs(prev => [...prev, {
      id: generateId('LOG'), timestamp: new Date().toISOString(),
      userId: currentUser.id, userName: currentUser.name, role: currentUser.role, action, details
    }]);
  }, [currentUser, generateId]);

  const addNotification = useCallback((type, message) => {
    setNotifications(prev => [...prev, { id: generateId('NOTIF'), type, message, date: new Date().toISOString(), read: false }]);
  }, [generateId]);

  const generateMissingRecoveryReport = useCallback((date) => {
    const dueCustomers = customers.filter(c => c.rechargeDate === date);
    const recoveredIds = recoveryHistory.filter(r => r.date === date && r.status === 'paid').map(r => r.customerId);
    const missing = dueCustomers.filter(c => !recoveredIds.includes(c.id));
    addNotification('warning', `Missing Recovery Report generated for ${date}: ${missing.length} customers not recovered`);
  }, [customers, recoveryHistory, addNotification]);

  const processDailyRecovery = useCallback((date = getToday()) => {
    const dueCustomers = customers.filter(c => c.rechargeDate === date);
    const recoveredToday = recoveryHistory.filter(r => r.date === date && r.status === 'paid').map(r => r.customerId);
    
    setCustomers(prev => prev.map(c => {
      if (dueCustomers.find(d => d.id === c.id)) {
        return { ...c, status: recoveredToday.includes(c.id) ? 'active' : 'pending' };
      }
      return c;
    }));

    generateMissingRecoveryReport(date);

    const pendingNow = dueCustomers.filter(c => !recoveredToday.includes(c.id));
    setMonthlyPendingHistory(prev => {
      const currentMonth = getCurrentMonth();
      const monthExists = prev.find(m => m.month === currentMonth);
      
      if (monthExists) {
        const newRecords = pendingNow.filter(p => 
          !monthExists.records.some(r => r.customerId === p.id && r.date === date)
        );
        return prev.map(m => 
          m.month === currentMonth 
            ? { ...m, records: [...m.records, ...newRecords.map(p => ({ customerId: p.id, date, amount: p.rechargeAmount }))] }
            : m
        );
      }
      return [...prev, { 
        month: currentMonth, 
        records: pendingNow.map(p => ({ customerId: p.id, date, amount: p.rechargeAmount })) 
      }];
    });

    addAuditLog('Daily Recovery Processed', `${dueCustomers.length} due, ${recoveredToday.length} recovered, ${pendingNow.length} pending`);
  }, [customers, recoveryHistory, getToday, getCurrentMonth, generateMissingRecoveryReport, addAuditLog]);

  const sendSingleMessage = useCallback(async (customerId, template = 'custom', customText = '') => {
    const customer = customers.find(c => c.id === customerId);
    if (!customer) return { success: false, message: 'Customer not found' };
    
    let message = customText;
    if (template !== 'custom') {
      switch(template) {
        case 'rechargeReminder':
          message = whatsappTemplates.rechargeReminder(customer.name, customer.rechargeAmount || 0, customer.rechargeDate || 'N/A');
          break;
        case 'paymentReceived':
          message = whatsappTemplates.paymentReceived(customer.name, customer.rechargeAmount || 0);
          break;
        case 'pendingAlert':
          message = whatsappTemplates.pendingAlert(customer.name, customer.rechargeAmount || 0);
          break;
        case 'expiryReminder':
          message = whatsappTemplates.expiryReminder(customer.name, customer.rechargeDate || 'N/A');
          break;
        // ✅ Fixed: Added default case
        default:
          message = customText || 'No message selected';
      }
    }

    const log = {
      id: generateId('WA'),
      customerId,
      customerName: customer.name,
      phone: customer.phone || 'N/A',
      message,
      template,
      status: 'Queued',
      timestamp: new Date().toISOString()
    };
    
    setWhatsappDeliveryLogs(prev => [...prev, log]);
    addNotification('info', `WhatsApp message queued for ${customer.name}`);
    addAuditLog('WhatsApp Message', `Sent ${template} to ${customer.name}`);
    return { success: true, log };
  }, [customers, whatsappTemplates, generateId, addNotification, addAuditLog]);

  const sendBulkMessages = useCallback(async (customerIds, template) => {
    const results = [];
    for (const id of customerIds) {
      const res = await sendSingleMessage(id, template);
      results.push(res);
    }
    addAuditLog('Bulk WhatsApp', `Sent ${template} to ${customerIds.length} customers`);
    return results;
  }, [sendSingleMessage, addAuditLog]);

  const getCustomerFullHistory = useCallback((customerId) => {
    return {
      rechargeHistory: customers.filter(c => c.id === customerId),
      paymentHistory: recoveryHistory.filter(r => r.customerId === customerId),
      pendingHistory: pendingHistory.filter(p => p.customerId === customerId),
      notes: customerNotes.filter(n => n.customerId === customerId),
      assignmentHistory: workerAssignHistory.filter(a => a.customerId === customerId)
    };
  }, [customers, recoveryHistory, pendingHistory, customerNotes, workerAssignHistory]);

  const stats = useMemo(() => {
    const today = getToday();
    const tomorrow = getTomorrow();
    const currMonth = getCurrentMonth();
    const currYear = getCurrentYear();
    return {
      totalCustomers: customers.length,
      activeCustomers: customers.filter(c => c.status === 'active').length,
      inactiveCustomers: customers.filter(c => c.status === 'inactive').length,
      pendingCustomers: customers.filter(c => c.status === 'pending' || c.status === 'expired').length,
      expiredCustomers: customers.filter(c => c.status === 'expired').length,
      expiringToday: customers.filter(c => c.rechargeDate === today && c.status === 'active').length,
      expiringTomorrow: customers.filter(c => c.rechargeDate === tomorrow && c.status === 'active').length,
      todayRecharge: customers.filter(c => c.rechargeDate === today).reduce((s,c) => s + Number(c.rechargeAmount || 0), 0),
      todayRecovery: recoveryHistory.filter(r => r.date === today).reduce((s,r) => s + Number(r.amount || 0), 0),
      todayCollection: recoveryHistory.filter(r => r.date === today && r.status === 'paid').reduce((s,r) => s + Number(r.amount || 0), 0),
      pendingAmount: customers.filter(c => c.status === 'pending' || c.status === 'expired').reduce((s,c) => s + Number(c.rechargeAmount || 0), 0),
      monthlyCollection: recoveryHistory.filter(r => r.date.startsWith(currMonth) && r.status === 'paid').reduce((s,r) => s + Number(r.amount || 0), 0),
      monthlyRevenue: recoveryHistory.filter(r => r.date.startsWith(currMonth) && r.status === 'paid').reduce((s,r) => s + Number(r.amount || 0), 0),
      yearlyCollection: recoveryHistory.filter(r => r.date.startsWith(currYear.toString()) && r.status === 'paid').reduce((s,r) => s + Number(r.amount || 0), 0),
    };
  }, [customers, recoveryHistory, getToday, getTomorrow, getCurrentMonth, getCurrentYear]);

  const areaStats = useMemo(() => areas.map(area => ({
    id: area.id, name: area.name,
    totalCustomers: customers.filter(c => c.areaId === area.id).length,
    pendingCustomers: customers.filter(c => c.areaId === area.id && (c.status === 'pending' || c.status === 'expired')).length,
    collection: recoveryHistory.filter(r => { const c = customers.find(x => x.id === r.customerId); return c?.areaId === area.id && r.status === 'paid'; }).reduce((s,r) => s + Number(r.amount || 0), 0),
    assignedWorker: workers.find(w => w.assignedAreas?.includes(area.id))?.name || 'Unassigned'
  })), [areas, customers, recoveryHistory, workers]);

  const logout = useCallback(() => { 
    addAuditLog('Logout', 'User initiated logout');
    setCurrentUser(null);
    localStorage.removeItem('veloxriz_current_user');
  }, [addAuditLog]);

  return (
    <DataContext.Provider value={{
      panels, areas, setAreas, workers, setWorkers, customers, setCustomers,
      recoveryHistory, setRecoveryHistory, pendingHistory, setPendingHistory,
      notifications, setNotifications, addNotification, backups, setBackups, generateId,
      stats, areaStats, getToday, getTomorrow, getCurrentMonth, getCurrentYear,
      systemStatus, setSystemStatus, whatsappConfig, setWhatsappConfig, whatsappTemplates,
      sendSingleMessage, sendBulkMessages, whatsappDeliveryLogs,
      users, setUsers, currentUser, setCurrentUser, logout, auditLogs, setAuditLogs, addAuditLog,
      monthlyPendingHistory, processDailyRecovery, getCustomerFullHistory,
      customerNotes, setCustomerNotes, workerAssignHistory, setWorkerAssignHistory
    }}>
      {children}
    </DataContext.Provider>
  );
};

export default DataProvider;