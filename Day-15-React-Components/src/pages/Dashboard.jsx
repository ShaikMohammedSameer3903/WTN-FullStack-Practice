import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  deleteStudent,
  getDashboardStats,
  getStudents,
} from '../services/studentService';
import StudentCard from '../components/StudentCard';
import StudentTable from '../components/StudentTable';
import Loading from '../components/Loading';
import ErrorMessage from '../components/ErrorMessage';

export default function Dashboard() {
  const [stats, setStats] = useState({
    totalStudents: 0,
    averageMarks: 0,
    departmentCounts: {},
  });
  const [recentStudents, setRecentStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadDashboard = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const [statsData, recentPage] = await Promise.all([
        getDashboardStats(),
        getStudents(0, 5, 'studentId', 'desc'),
      ]);
      setStats({
        totalStudents: statsData?.totalStudents ?? 0,
        averageMarks: statsData?.averageMarks ?? 0,
        departmentCounts: statsData?.departmentCounts ?? {},
      });
      setRecentStudents(recentPage?.content || []);
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to connect to the backend server.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadDashboard();
  }, [loadDashboard]);

  if (loading) return <Loading message="Loading dashboard..." />;

  const totalStudents = stats.totalStudents;
  const averageMarks = Number(stats.averageMarks || 0).toFixed(1);
  const departments = stats.departmentCounts || {};

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Delete student "${name}"?`)) return;
    setError('');
    try {
      await deleteStudent(id);
      await loadDashboard();
    } catch (err) {
      setError(err.response?.data?.message || `Failed to delete student "${name}".`);
    }
  };

  return (
    <div>
      <div className="page-hero">
        <div>
          <h2 className="page-title">
            <em>Academic</em> overview.
          </h2>
          <p className="page-subtitle">
            Live student metrics, department distribution, and latest registrations from MySQL.
          </p>
        </div>
        <Link to="/students" className="btn btn-secondary">
          View All Students →
        </Link>
      </div>

      <ErrorMessage message={error} />

      <div className="cards-grid">
        <StudentCard label="Total Students" value={totalStudents} />
        <StudentCard label="Average Marks" value={`${averageMarks}%`} />
        <StudentCard label="Active Departments" value={Object.keys(departments).length} />
      </div>

      <div className="card" style={{ marginBottom: '24px' }}>
        <div className="card-label">Department Distribution</div>
        <div className="dept-pills">
          {Object.keys(departments).length === 0 ? (
            <span>No records</span>
          ) : (
            Object.entries(departments).map(([dept, count]) => (
              <span key={dept} className="dept-pill">
                <span>{dept}</span>
                <strong>{count}</strong>
              </span>
            ))
          )}
        </div>
      </div>

      <h3 style={{ marginBottom: '12px', fontSize: '18px', fontWeight: 500, letterSpacing: '-0.02em' }}>
        Recent Student Registrations
      </h3>
      <StudentTable students={recentStudents} onDelete={handleDelete} />
    </div>
  );
}
