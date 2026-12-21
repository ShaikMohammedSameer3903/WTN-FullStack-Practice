import { Link, useNavigate } from 'react-router-dom';
import { appConfig } from '../config/env';
import { useAuth } from '../context/AuthContext';

export default function Header() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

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
            Signed in as <strong>{user.username}</strong>
          </span>
        )}
        <Link to="/add" className="btn btn-primary">
          + Add Student
        </Link>
        <button type="button" className="btn btn-secondary" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </header>
  );
}
