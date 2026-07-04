import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

/**
 * Wraps a route and enforces authentication.
 * - If not logged in → redirect to /auth
 * - If logged in but wrong role → redirect to their correct dashboard
 * - If correct role → render children
 */
export default function ProtectedRoute({ children, role }) {
  const { currentUser } = useAuth();
  const location = useLocation();

  if (!currentUser) {
    // Save where they were trying to go so we can send them back after login
    return <Navigate to="/auth" state={{ from: location.pathname }} replace />;
  }

  if (role && currentUser.role !== role) {
    // They're logged in but as the wrong type — send to their actual dashboard
    const dashboardMap = { customer: '/customer', rider: '/rider', vendor: '/vendor' };
    return <Navigate to={dashboardMap[currentUser.role] || '/'} replace />;
  }

  return children;
}
