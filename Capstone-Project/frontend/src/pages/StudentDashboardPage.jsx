import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { extractErrorMessage, studentApi } from '../api/capstoneApi';
import StudentCard from '../components/StudentCard';
import { useAuth } from '../context/AuthContext';
import { hasRole, validateStudentForm } from '../utils/validators';

export default function StudentDashboardPage() {
  const { user } = useAuth();
  const canEdit = hasRole(user, ['ROLE_ADMIN', 'ROLE_FACULTY']);
  const canDelete = hasRole(user, ['ROLE_ADMIN']);

  const [students, setStudents] = useState([]);
  const [stats, setStats] = useState({
    totalStudents: 0,
    averageMarks: 0,
    passedStudents: 0,
    departmentCounts: {},
  });
  const [search, setSearch] = useState('');
  const [department, setDepartment] = useState('');
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [profile, setProfile] = useState(null);
  const [editing, setEditing] = useState(null);
  const [editErrors, setEditErrors] = useState({});

  const loadData = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const [pageData, statsData] = await Promise.all([
        studentApi.list({
          page,
          size: 8,
          sortBy: 'studentId',
          sortDir: 'asc',
          department: department || undefined,
          search: search || undefined,
        }),
        studentApi.stats(),
      ]);
      setStudents(pageData.content || []);
      setTotalPages(Math.max(1, pageData.totalPages || 1));
      setStats(statsData);
    } catch (err) {
      setError(extractErrorMessage(err, 'Failed to load student dashboard.'));
    } finally {
      setLoading(false);
    }
  }, [page, department, search]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleViewProfile = async (studentId) => {
    setError('');
    try {
      const data = await studentApi.getProfile(studentId);
      setProfile(data);
    } catch (err) {
      setError(extractErrorMessage(err, 'Could not fetch student profile.'));
    }
  };

  const handleDelete = async (studentId, studentName) => {
    if (!window.confirm(`Delete student "${studentName}"?`)) return;
    setError('');
    try {
      await studentApi.remove(studentId);
      await loadData();
    } catch (err) {
      setError(extractErrorMessage(err, 'Delete failed.'));
    }
  };

  const handleSaveEdit = async (e) => {
    e.preventDefault();
    const errs = validateStudentForm(editing);
    if (Object.keys(errs).length > 0) {
      setEditErrors(errs);
      return;
    }
    setError('');
    try {
      await studentApi.update(editing.studentId, {
        rollNumber: editing.rollNumber,
        studentName: editing.studentName,
        department: editing.department,
        email: editing.email,
        marks: Number(editing.marks),
        phone: editing.phone || '',
      });
      setEditing(null);
      setEditErrors({});
      await loadData();
    } catch (err) {
      setError(extractErrorMessage(err, 'Update failed.'));
    }
  };

  const departments = stats.departmentCounts || {};

  return (
    <div>
      <div className="page-hero">
        <div>
          <h2 className="page-title">
            <em>Academic</em> overview.
          </h2>
          <p className="page-subtitle">
            Live student metrics via API Gateway (<code>:8090</code>) · Role:{' '}
            <strong>{user?.role}</strong>
          </p>
        </div>
        {canEdit && (
          <Link to="/register-student" className="btn btn-primary">
            + Register Student
          </Link>
        )}
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      <div className="cards-grid">
        <StudentCard label="Total Students" value={stats.totalStudents ?? 0} />
        <StudentCard
          label="Average Marks"
          value={`${Number(stats.averageMarks || 0).toFixed(1)}%`}
        />
        <StudentCard label="Passed (>= 40)" value={stats.passedStudents ?? 0} />
        <StudentCard label="Active Departments" value={Object.keys(departments).length} />
      </div>

      <div className="card" style={{ marginBottom: '20px' }}>
        <div className="card-label">Department Distribution</div>
        <div className="dept-pills">
          {Object.keys(departments).length === 0 ? (
            <span className="muted">No records</span>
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

      <div className="toolbar">
        <div className="toolbar-group">
          <input
            type="text"
            className="input"
            style={{ minWidth: '240px', flex: 1 }}
            placeholder="Search by name or roll number..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(0);
            }}
          />
          <select
            className="select"
            value={department}
            onChange={(e) => {
              setDepartment(e.target.value);
              setPage(0);
            }}
          >
            <option value="">All Departments</option>
            <option value="CSE">CSE</option>
            <option value="IT">IT</option>
            <option value="ECE">ECE</option>
            <option value="MECH">MECH</option>
          </select>
        </div>
        <button type="button" className="btn btn-secondary" onClick={loadData}>
          Refresh
        </button>
      </div>

      <div className="table-wrapper">
        {loading ? (
          <div className="loading">Loading student records from Gateway...</div>
        ) : students.length === 0 ? (
          <div className="loading">No student records match the current filter.</div>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Roll No</th>
                <th>Name</th>
                <th>Department</th>
                <th>Email</th>
                <th>Marks</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {students.map((s) => (
                <tr key={s.studentId}>
                  <td>
                    <code>{s.rollNumber}</code>
                  </td>
                  <td>{s.studentName}</td>
                  <td>
                    <span className="badge-dept">{s.department}</span>
                  </td>
                  <td>{s.email}</td>
                  <td>
                    <span className="badge-marks">{s.marks}/100</span>
                  </td>
                  <td>
                    <div className="row-actions">
                      <button
                        type="button"
                        className="btn btn-sm btn-secondary"
                        onClick={() => handleViewProfile(s.studentId)}
                      >
                        Profile
                      </button>
                      {canEdit && (
                        <button
                          type="button"
                          className="btn btn-sm btn-secondary"
                          onClick={() => {
                            setEditing({ ...s });
                            setEditErrors({});
                          }}
                        >
                          Edit
                        </button>
                      )}
                      {canDelete && (
                        <button
                          type="button"
                          className="btn btn-sm btn-danger"
                          onClick={() => handleDelete(s.studentId, s.studentName)}
                        >
                          Delete
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        <div className="pagination">
          <button
            type="button"
            className="btn btn-sm btn-secondary"
            disabled={page === 0}
            onClick={() => setPage((p) => p - 1)}
          >
            ← Prev
          </button>
          <span className="muted">
            Page {page + 1} of {totalPages}
          </span>
          <button
            type="button"
            className="btn btn-sm btn-secondary"
            disabled={page + 1 >= totalPages}
            onClick={() => setPage((p) => p + 1)}
          >
            Next →
          </button>
        </div>
      </div>

      {profile && (
        <div className="card panel-detail">
          <div className="panel-head">
            <h3>{profile.student.studentName} — Enriched Profile (OpenFeign + Resilience4J)</h3>
            <button
              type="button"
              className="btn btn-sm btn-secondary"
              onClick={() => setProfile(null)}
            >
              Close
            </button>
          </div>
          <div className={`alert ${profile.courseServiceFallback ? 'alert-warn' : 'alert-success'}`}>
            {profile.notice}
          </div>
          <div className="card-label">Department Courses ({profile.student.department})</div>
          {profile.departmentCourses?.length ? (
            <ul className="course-list">
              {profile.departmentCourses.map((c) => (
                <li key={c.courseId}>
                  <strong>{c.courseCode}</strong> — {c.courseName} ({c.credits} credits,{' '}
                  {c.instructorName})
                </li>
              ))}
            </ul>
          ) : (
            <p className="muted">
              No live courses returned (either none registered for department or CircuitBreaker
              fallback active).
            </p>
          )}
        </div>
      )}

      {editing && (
        <div className="form-card panel-detail">
          <div className="panel-head">
            <h3>Edit Student #{editing.studentId}</h3>
            <button
              type="button"
              className="btn btn-sm btn-secondary"
              onClick={() => setEditing(null)}
            >
              Cancel
            </button>
          </div>
          <form className="grid-form" onSubmit={handleSaveEdit} noValidate>
            <div className="form-group">
              <label>Roll Number</label>
              <input
                value={editing.rollNumber}
                onChange={(e) => setEditing({ ...editing, rollNumber: e.target.value })}
              />
              {editErrors.rollNumber && (
                <span className="field-error">{editErrors.rollNumber}</span>
              )}
            </div>
            <div className="form-group">
              <label>Student Name</label>
              <input
                value={editing.studentName}
                onChange={(e) => setEditing({ ...editing, studentName: e.target.value })}
              />
              {editErrors.studentName && (
                <span className="field-error">{editErrors.studentName}</span>
              )}
            </div>
            <div className="form-group">
              <label>Department</label>
              <input
                value={editing.department}
                onChange={(e) => setEditing({ ...editing, department: e.target.value })}
              />
              {editErrors.department && (
                <span className="field-error">{editErrors.department}</span>
              )}
            </div>
            <div className="form-group">
              <label>Email</label>
              <input
                value={editing.email}
                onChange={(e) => setEditing({ ...editing, email: e.target.value })}
              />
              {editErrors.email && <span className="field-error">{editErrors.email}</span>}
            </div>
            <div className="form-group">
              <label>Marks</label>
              <input
                type="number"
                value={editing.marks}
                onChange={(e) => setEditing({ ...editing, marks: e.target.value })}
              />
              {editErrors.marks && <span className="field-error">{editErrors.marks}</span>}
            </div>
            <div className="form-group">
              <label>Phone</label>
              <input
                value={editing.phone || ''}
                onChange={(e) => setEditing({ ...editing, phone: e.target.value })}
              />
              {editErrors.phone && <span className="field-error">{editErrors.phone}</span>}
            </div>
            <div className="form-actions">
              <button type="submit" className="btn btn-primary">
                Save Changes
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
