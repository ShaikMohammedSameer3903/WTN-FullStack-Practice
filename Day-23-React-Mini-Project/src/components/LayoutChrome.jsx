import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export function Header() {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <header className="navbar">
      <div className="brand">StudentMS · Day 23 Mini-Project</div>
      <nav className="row">
        <NavLink to="/" end className="tab">Dashboard</NavLink>
        <NavLink to="/students" className="tab">Students</NavLink>
        <NavLink to="/register" className="tab">Register</NavLink>
      </nav>
      <div className="row">
        {isAuthenticated ? (
          <>
            <span className="pill">{user.username}</span>
            <button
              type="button"
              onClick={() => {
                logout();
                navigate('/login', { replace: true });
              }}
            >
              Logout
            </button>
          </>
        ) : (
          <NavLink to="/login" className="btn-link">Sign In</NavLink>
        )}
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <span>Wipro TalentNext · React Mini-Project (Days 14–23 Consolidation)</span>
      <span className="muted">Components · Hooks · Forms · Router · Context · REST Ready</span>
    </footer>
  );
}
