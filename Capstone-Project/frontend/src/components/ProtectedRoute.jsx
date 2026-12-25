import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function ProtectedRoute({ allowedRoles }) {
  const { isAuthenticated, user } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user?.role)) {
    return (
      <div className="page-container">
        <div className="card alert-error">
          <h2>403 — Access Restricted</h2>
          <p>
            Signed in as <strong>{user?.username}</strong> ({user?.role}). This page requires one of:{' '}
            {allowedRoles.join(', ')}.
          </p>
        </div>
      </div>
    );
  }

  return <Outlet />;
}
