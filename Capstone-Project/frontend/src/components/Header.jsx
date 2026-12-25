import { Link, useNavigate } from 'react-router-dom';
import { appConfig } from '../config/env';
import { useAuth } from '../context/AuthContext';
import { hasRole } from '../utils/validators';

export default function Header() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const canRegister = hasRole(user, ['ROLE_ADMIN', 'ROLE_FACULTY']);

  const handleLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  return (
    <header className="header">
      <h1>{appConfig.appTitle}</h1>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
        {user?.username && (
          <span className="header-user">
            Signed in as <strong>{user.fullName || user.username}</strong>
            <span className="role-pill">{user.role}</span>
          </span>
        )}
        {canRegister && (
          <Link to="/register-student" className="btn btn-primary">
            + Register Student
          </Link>
        )}
        <button type="button" className="btn btn-secondary" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </header>
  );
}
