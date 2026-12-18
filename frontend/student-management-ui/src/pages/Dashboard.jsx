import { Link } from 'react-router-dom';
import { useStudents } from '../hooks/useStudents';
import StudentCard from '../components/StudentCard';
import StudentTable from '../components/StudentTable';
import Loading from '../components/Loading';
import ErrorMessage from '../components/ErrorMessage';

export default function Dashboard() {
  const { students, loading, error, removeStudent } = useStudents();

  if (loading) return <Loading message="Loading dashboard..." />;

  const totalStudents = students.length;
  const averageMarks =
    totalStudents > 0
      ? (students.reduce((sum, s) => sum + (s.marks || 0), 0) / totalStudents).toFixed(1)
      : '0.0';

  const departments = students.reduce((acc, s) => {
    acc[s.department] = (acc[s.department] || 0) + 1;
    return acc;
  }, {});

  const recentStudents = students.slice(0, 5);

  const handleDelete = async (id, name) => {
    if (window.confirm(`Delete student "${name}"?`)) {
      await removeStudent(id);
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
