import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

import DataProvider, { DataContext } from './context/DataContext';
import AuthProvider from './context/AuthContext';

import Login from './pages/auth/Login';
import WelcomeScreen from './pages/welcome/WelcomeScreen';
import AuditLogs from './pages/audit/AuditLogs';
import WhatsApp from './pages/whatsapp/WhatsApp';

import MainLayout from './components/layout/MainLayout';
import Dashboard from './pages/dashboard/Dashboard';
import Areas from './pages/areas/Areas';
import Customers from './pages/customers/Customers';
import Workers from './pages/workers/Workers';
import WorkerPerformance from './pages/workers/WorkerPerformance';
import DailyRecovery from './pages/recovery/Recovery';
import Pending from './pages/pending/Pending';
import MonthlyPending from './pages/MonthlyPending';
import Reports from './pages/reports/Reports';
import Settings from './pages/settings/Settings';

const ProtectedRoute = ({ children }) => {
  const { currentUser } = React.useContext(DataContext);
  return currentUser ? children : <Navigate to="/login" replace />;
};

function App() {
  return (
    <Router>
      <AuthProvider>
        <DataProvider>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/welcome" element={<WelcomeScreen />} />

            <Route path="/" element={<ProtectedRoute><MainLayout /></ProtectedRoute>}>
              <Route index element={<Navigate to="/dashboard" replace />} />
              <Route path="dashboard" element={<Dashboard />} />
              <Route path="areas" element={<Areas />} />
              <Route path="customers" element={<Customers />} />
              <Route path="workers" element={<Workers />} />
              <Route path="worker-performance" element={<WorkerPerformance />} />
              <Route path="daily-recovery" element={<DailyRecovery />} />
              <Route path="pending" element={<Pending />} />
              <Route path="monthly-pending" element={<MonthlyPending />} />
              <Route path="reports" element={<Reports />} />
              <Route path="audit-logs" element={<AuditLogs />} />
              <Route path="whatsapp" element={<WhatsApp />} />
              <Route path="settings" element={<Settings />} />
            </Route>

            <Route path="*" element={<Navigate to="/login" replace />} />
          </Routes>
        </DataProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;