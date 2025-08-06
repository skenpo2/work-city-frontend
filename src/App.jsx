// App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Layout from './components/Layout';

// Import pages
import Home from './pages/Home';
import LoginSignup from './pages/LoginSignup';
import ClientDashboard from './pages/ClientDashboard';
import AddEditClient from './pages/AddEditClient';
import ClientProfile from './pages/ClientProfile';
import ProjectDashboard from './pages/ProjectDashboard';
import AddEditProject from './pages/AddEditProject';
import NotFound from './pages/NotFound';

import './styles/globals.css';

const App = () => {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-gray-50">
          <Routes>
            {/* Public routes */}
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<LoginSignup />} />
            <Route path="/signup" element={<LoginSignup />} />

            {/* Protected routes with layout */}
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <Layout>
                    <ClientDashboard />
                  </Layout>
                </ProtectedRoute>
              }
            />

            <Route
              path="/clients/add"
              element={
                <ProtectedRoute>
                  <Layout>
                    <AddEditClient />
                  </Layout>
                </ProtectedRoute>
              }
            />

            <Route
              path="/clients/:id/edit"
              element={
                <ProtectedRoute>
                  <Layout>
                    <AddEditClient />
                  </Layout>
                </ProtectedRoute>
              }
            />

            <Route
              path="/clients/:id"
              element={
                <ProtectedRoute>
                  <Layout>
                    <ClientProfile />
                  </Layout>
                </ProtectedRoute>
              }
            />

            <Route
              path="/projects"
              element={
                <ProtectedRoute>
                  <Layout>
                    <ProjectDashboard />
                  </Layout>
                </ProtectedRoute>
              }
            />

            <Route
              path="/projects/add"
              element={
                <ProtectedRoute>
                  <Layout>
                    <AddEditProject />
                  </Layout>
                </ProtectedRoute>
              }
            />

            <Route
              path="/projects/:id/edit"
              element={
                <ProtectedRoute>
                  <Layout>
                    <AddEditProject />
                  </Layout>
                </ProtectedRoute>
              }
            />

            <Route
              path="/clients/:clientId/projects/add"
              element={
                <ProtectedRoute>
                  <Layout>
                    <AddEditProject />
                  </Layout>
                </ProtectedRoute>
              }
            />

            {/* 404 page */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
};

export default App;
