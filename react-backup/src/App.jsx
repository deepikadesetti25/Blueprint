import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { NotificationProvider } from './context/NotificationContext';
import ToastContainer from './components/common/Toast';

// Pages Import
import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import UploadBlueprint from './pages/UploadBlueprint';
import ComplianceReport from './pages/ComplianceReport';
import Violations from './pages/Violations';
import Analytics from './pages/Analytics';
import Reports from './pages/Reports';
import Settings from './pages/Settings';
import Profile from './pages/Profile';
import Help from './pages/Help';
import NotFound from './pages/NotFound';

import './styles/global.css';

// Guarded Route wrapper for portal pages
const GuardedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();
  
  if (loading) return null; // Avoid redirect flash during state loading
  return isAuthenticated ? children : <Navigate to="/login" replace />;
};

export const App = () => {
  return (
    <Router>
      <ThemeProvider>
        <NotificationProvider>
          <AuthProvider>
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<Landing />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              
              {/* Guarded Portal Routes */}
              <Route
                path="/dashboard"
                element={
                  <GuardedRoute>
                    <Dashboard />
                  </GuardedRoute>
                }
              />
              <Route
                path="/upload"
                element={
                  <GuardedRoute>
                    <UploadBlueprint />
                  </GuardedRoute>
                }
              />
              <Route
                path="/report/:id"
                element={
                  <GuardedRoute>
                    <ComplianceReport />
                  </GuardedRoute>
                }
              />
              <Route
                path="/violations"
                element={
                  <GuardedRoute>
                    <Violations />
                  </GuardedRoute>
                }
              />
              <Route
                path="/analytics"
                element={
                  <GuardedRoute>
                    <Analytics />
                  </GuardedRoute>
                }
              />
              <Route
                path="/reports"
                element={
                  <GuardedRoute>
                    <Reports />
                  </GuardedRoute>
                }
              />
              <Route
                path="/settings"
                element={
                  <GuardedRoute>
                    <Settings />
                  </GuardedRoute>
                }
              />
              <Route
                path="/profile"
                element={
                  <GuardedRoute>
                    <Profile />
                  </GuardedRoute>
                }
              />
              <Route
                path="/help"
                element={
                  <GuardedRoute>
                    <Help />
                  </GuardedRoute>
                }
              />
              
              {/* Fallback route */}
              <Route path="*" element={<NotFound />} />
            </Routes>
            
            {/* Toast System Portal Alert Overlay */}
            <ToastContainer />
          </AuthProvider>
        </NotificationProvider>
      </ThemeProvider>
    </Router>
  );
};

export default App;
