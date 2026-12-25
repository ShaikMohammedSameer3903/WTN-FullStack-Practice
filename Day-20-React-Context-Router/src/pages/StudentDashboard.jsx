import { useAuth } from '../context/AuthContext';

export default function StudentDashboard() {
  const { user, logout } = useAuth();

  return (
    <section className="panel">
      <div className="row-between">
        <h2>Protected Student Dashboard</h2>
        <span className="pill">Authenticated Session</span>
      </div>
      <p>
        Welcome back, <strong>{user?.username}</strong> ({user?.role}) · Signed in at {user?.loggedInAt}.
      </p>
      <div className="stats-grid">
        <div className="stat-box"><span>Enrolled Courses</span><strong>4</strong></div>
        <div className="stat-box"><span>Current CGPA</span><strong>9.12</strong></div>
        <div className="stat-box"><span>Attendance</span><strong>96%</strong></div>
      </div>
      <button type="button" onClick={logout} style={{ width: 'fit-content' }}>
        Sign Out
      </button>
    </section>
  );
}
