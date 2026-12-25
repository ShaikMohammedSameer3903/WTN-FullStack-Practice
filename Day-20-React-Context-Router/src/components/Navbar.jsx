import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  return (
    <header className="navbar">
      <div className="brand">Student Portal · Day 20</div>
      <nav className="nav-links" aria-label="Main Navigation">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/student">Student</NavLink>
        <NavLink to="/courses">Courses</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/dashboard">Dashboard (Protected)</NavLink>
      </nav>
      <div className="nav-auth">
        {isAuthenticated ? (
          <>
            <span className="pill">{user.username} ({user.role})</span>
            <button type="button" onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <NavLink to="/login" className="btn-link">Sign In</NavLink>
        )}
      </div>
    </header>
  );
}
