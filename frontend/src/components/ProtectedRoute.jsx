import React, { useContext } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useUser } from '../context/UserContext';

export function ProtectedRoute({children, redirectTo = '/login' }) {
  const { user } = useUser();
  return user ? <>{children}</> : <Navigate to={redirectTo} />;
}

// role-based route
export function RoleRoute({children, allowedRoles = [], redirectTo = '/' }) {
  const { user } = useUser();
  if (!user) return <Navigate to="/login" />;
  console.log("User role:", user.role);
  if (!allowedRoles.includes(user.role)) return <Navigate to={redirectTo} />;
  return <>{children}</>;
}

export default { ProtectedRoute, RoleRoute }; // Export ProtectedRoute;