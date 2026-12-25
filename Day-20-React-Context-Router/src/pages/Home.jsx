import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Home() {
  const { isAuthenticated } = useAuth();
  return (
    <section className="panel">
      <h1>Welcome to the Student Academic Portal</h1>
      <p className="muted">
        Explore React Router navigation across Home, Student, Courses, About, and a Protected Student Dashboard powered by Context API (`AuthContext`).
      </p>
      <div className="row">
        <Link to="/student" className="btn-link">Browse Students</Link>
        <Link to="/dashboard" className="btn-link secondary">
          {isAuthenticated ? 'Open Student Dashboard' : 'Try Protected Dashboard'}
        </Link>
      </div>
    </section>
  );
}
