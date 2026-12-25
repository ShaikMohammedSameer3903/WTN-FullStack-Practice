import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const [username, setUsername] = useState('aarav.sharma');
  const [role, setRole] = useState('Student');
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = location.state?.from?.pathname || '/dashboard';

  const handleSubmit = (e) => {
    e.preventDefault();
    login(username, role);
    navigate(redirectTo, { replace: true });
  };

  return (
    <form className="panel form-card" onSubmit={handleSubmit}>
      <h2>Sign In to Access Student Dashboard</h2>
      <p className="muted">
        Attempting to visit <code>{redirectTo}</code> while logged out redirects here.
      </p>
      <label className="field">
        <span>Username</span>
        <input value={username} onChange={(e) => setUsername(e.target.value)} required />
      </label>
      <label className="field">
        <span>Role</span>
        <select value={role} onChange={(e) => setRole(e.target.value)}>
          <option value="Student">Student</option>
          <option value="Admin">Admin</option>
        </select>
      </label>
      <button type="submit" className="primary">Sign In</button>
    </form>
  );
}
