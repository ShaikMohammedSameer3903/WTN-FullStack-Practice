import { useCallback, useEffect, useState } from 'react';
import { courseApi, extractErrorMessage } from '../api/capstoneApi';
import { useAuth } from '../context/AuthContext';
import { hasRole, validateCourseForm } from '../utils/validators';

const EMPTY_COURSE = {
  courseCode: '',
  courseName: '',
  department: 'CSE',
  credits: 4,
  instructorName: '',
  maxCapacity: 60,
  description: '',
};

export default function CourseManagementPage() {
  const { user } = useAuth();
  const canWrite = hasRole(user, ['ROLE_ADMIN', 'ROLE_FACULTY']);
  const canDelete = hasRole(user, ['ROLE_ADMIN']);

  const [courses, setCourses] = useState([]);
  const [search, setSearch] = useState('');
  const [department, setDepartment] = useState('');
  const [form, setForm] = useState(EMPTY_COURSE);
  const [editingId, setEditingId] = useState(null);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [loading, setLoading] = useState(true);

  const loadCourses = useCallback(async () => {
    setLoading(true);
    setServerError('');
    try {
      const data = await courseApi.list({
        department: department || undefined,
        search: search || undefined,
      });
      setCourses(data);
    } catch (err) {
      setServerError(extractErrorMessage(err, 'Failed to fetch courses.'));
    } finally {
      setLoading(false);
    }
  }, [department, search]);

  useEffect(() => {
    loadCourses();
  }, [loadCourses]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validateCourseForm(form);
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setServerError('');
    setSuccessMsg('');
    try {
      const payload = {
        ...form,
        courseCode: form.courseCode.trim().toUpperCase(),
        credits: Number(form.credits),
        maxCapacity: Number(form.maxCapacity),
      };
      if (editingId) {
        await courseApi.update(editingId, payload);
        setSuccessMsg(`Updated course ${payload.courseCode}.`);
      } else {
        await courseApi.create(payload);
        setSuccessMsg(`Created course ${payload.courseCode}.`);
      }
      setForm(EMPTY_COURSE);
      setEditingId(null);
      setErrors({});
      await loadCourses();
    } catch (err) {
      setServerError(extractErrorMessage(err, 'Course save failed.'));
    }
  };

  const handleEdit = (course) => {
    setEditingId(course.courseId);
    setForm({
      courseCode: course.courseCode,
      courseName: course.courseName,
      department: course.department,
      credits: course.credits,
      instructorName: course.instructorName,
      maxCapacity: course.maxCapacity,
      description: course.description || '',
    });
    setErrors({});
  };

  const handleDelete = async (id, code) => {
    if (!window.confirm(`Delete course "${code}"?`)) return;
    setServerError('');
    try {
      await courseApi.remove(id);
      await loadCourses();
    } catch (err) {
      setServerError(extractErrorMessage(err, 'Delete course failed.'));
    }
  };

  return (
    <div>
      <div className="page-hero">
        <div>
          <h2 className="page-title">
            <em>Course</em> catalog.
          </h2>
          <p className="page-subtitle">
            Routed to <code>COURSE-SERVICE :8082</code> via Spring Cloud Gateway.
          </p>
        </div>
      </div>

      {serverError && <div className="alert alert-error">{serverError}</div>}
      {successMsg && <div className="alert alert-success">{successMsg}</div>}

      {canWrite && (
        <div className="form-card">
          <div className="panel-head">
            <h3>{editingId ? `Edit Course #${editingId}` : 'Add New Course'}</h3>
          </div>
          <form onSubmit={handleSubmit} className="grid-form" noValidate>
            <div className="form-group">
              <label>Course Code</label>
              <input
                value={form.courseCode}
                onChange={(e) => setForm({ ...form, courseCode: e.target.value })}
                placeholder="CS301"
              />
              {errors.courseCode && <span className="field-error">{errors.courseCode}</span>}
            </div>
            <div className="form-group">
              <label>Course Name</label>
              <input
                value={form.courseName}
                onChange={(e) => setForm({ ...form, courseName: e.target.value })}
                placeholder="Microservices Architecture"
              />
              {errors.courseName && <span className="field-error">{errors.courseName}</span>}
            </div>
            <div className="form-group">
              <label>Department</label>
              <select
                value={form.department}
                onChange={(e) => setForm({ ...form, department: e.target.value })}
              >
                <option value="CSE">CSE</option>
                <option value="IT">IT</option>
                <option value="ECE">ECE</option>
                <option value="MECH">MECH</option>
              </select>
              {errors.department && <span className="field-error">{errors.department}</span>}
            </div>
            <div className="form-group">
              <label>Credits (1 - 6)</label>
              <input
                type="number"
                value={form.credits}
                onChange={(e) => setForm({ ...form, credits: e.target.value })}
              />
              {errors.credits && <span className="field-error">{errors.credits}</span>}
            </div>
            <div className="form-group">
              <label>Instructor Name</label>
              <input
                value={form.instructorName}
                onChange={(e) => setForm({ ...form, instructorName: e.target.value })}
                placeholder="Dr. Ananya Sharma"
              />
              {errors.instructorName && (
                <span className="field-error">{errors.instructorName}</span>
              )}
            </div>
            <div className="form-group">
              <label>Max Capacity</label>
              <input
                type="number"
                value={form.maxCapacity}
                onChange={(e) => setForm({ ...form, maxCapacity: e.target.value })}
              />
              {errors.maxCapacity && <span className="field-error">{errors.maxCapacity}</span>}
            </div>
            <div className="form-group full-span">
              <label>Description</label>
              <input
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                placeholder="Course syllabus overview"
              />
            </div>
            <div className="form-actions">
              <button type="submit" className="btn btn-primary">
                {editingId ? 'Update Course' : 'Create Course'}
              </button>
              {editingId && (
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => {
                    setEditingId(null);
                    setForm(EMPTY_COURSE);
                    setErrors({});
                  }}
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>
      )}

      <div className="toolbar">
        <div className="toolbar-group">
          <input
            type="text"
            className="input"
            style={{ minWidth: '240px', flex: 1 }}
            placeholder="Search course code or title..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select
            className="select"
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
          >
            <option value="">All Departments</option>
            <option value="CSE">CSE</option>
            <option value="IT">IT</option>
            <option value="ECE">ECE</option>
            <option value="MECH">MECH</option>
          </select>
        </div>
        <button type="button" className="btn btn-secondary" onClick={loadCourses}>
          Refresh
        </button>
      </div>

      <div className="table-wrapper">
        {loading ? (
          <div className="loading">Loading courses...</div>
        ) : courses.length === 0 ? (
          <div className="loading">No courses match your filter.</div>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Code</th>
                <th>Course Name</th>
                <th>Dept</th>
                <th>Credits</th>
                <th>Instructor</th>
                <th>Capacity</th>
                {(canWrite || canDelete) && <th>Actions</th>}
              </tr>
            </thead>
            <tbody>
              {courses.map((c) => (
                <tr key={c.courseId}>
                  <td>
                    <code>{c.courseCode}</code>
                  </td>
                  <td>
                    <strong>{c.courseName}</strong>
                    {c.description && <div className="muted small">{c.description}</div>}
                  </td>
                  <td>
                    <span className="badge-dept">{c.department}</span>
                  </td>
                  <td>
                    <span className="badge-marks">{c.credits} cr</span>
                  </td>
                  <td>{c.instructorName}</td>
                  <td>{c.maxCapacity}</td>
                  {(canWrite || canDelete) && (
                    <td>
                      <div className="row-actions">
                        {canWrite && (
                          <button
                            type="button"
                            className="btn btn-sm btn-secondary"
                            onClick={() => handleEdit(c)}
                          >
                            Edit
                          </button>
                        )}
                        {canDelete && (
                          <button
                            type="button"
                            className="btn btn-sm btn-danger"
                            onClick={() => handleDelete(c.courseId, c.courseCode)}
                          >
                            Delete
                          </button>
                        )}
                      </div>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
