import { useCallback, useEffect, useState } from 'react';
import { extractErrorMessage, marksApi } from '../api/capstoneApi';
import { useAuth } from '../context/AuthContext';
import { hasRole, validateMarkForm } from '../utils/validators';

const EMPTY_MARK = {
  studentId: '1',
  studentName: 'Aarav Verma',
  courseId: '1',
  courseCode: 'CS301',
  examType: 'FINAL',
  marksObtained: '',
  maxMarks: 100,
  remarks: '',
};

export default function MarksManagementPage() {
  const { user } = useAuth();
  const canWrite = hasRole(user, ['ROLE_ADMIN', 'ROLE_FACULTY']);
  const canDelete = hasRole(user, ['ROLE_ADMIN']);

  const [marks, setMarks] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [summaryStudentId, setSummaryStudentId] = useState('1');
  const [summary, setSummary] = useState(null);
  const [form, setForm] = useState(EMPTY_MARK);
  const [editingId, setEditingId] = useState(null);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const loadAll = useCallback(async () => {
    setServerError('');
    try {
      const marksData = await marksApi.list();
      setMarks(marksData);
      if (canWrite) {
        const notifData = await marksApi.getNotifications();
        setNotifications(notifData);
      }
    } catch (err) {
      setServerError(extractErrorMessage(err, 'Failed to load marks data.'));
    }
  }, [canWrite]);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  const handleLoadSummary = async (e) => {
    e.preventDefault();
    if (!summaryStudentId) return;
    setServerError('');
    try {
      const data = await marksApi.getSummary(summaryStudentId);
      setSummary(data);
    } catch (err) {
      setServerError(extractErrorMessage(err, 'Could not load student summary.'));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validateMarkForm(form);
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setServerError('');
    setSuccessMsg('');
    try {
      const payload = {
        studentId: Number(form.studentId),
        studentName: form.studentName.trim(),
        courseId: Number(form.courseId),
        courseCode: form.courseCode.trim().toUpperCase(),
        examType: form.examType,
        marksObtained: Number(form.marksObtained),
        maxMarks: Number(form.maxMarks),
        remarks: form.remarks,
      };
      if (editingId) {
        await marksApi.update(editingId, payload);
        setSuccessMsg(`Updated mark #${editingId}.`);
      } else {
        await marksApi.create(payload);
        setSuccessMsg(`Recorded marks for ${payload.studentName} (${payload.courseCode}).`);
      }
      setForm(EMPTY_MARK);
      setEditingId(null);
      setErrors({});
      await loadAll();
    } catch (err) {
      setServerError(extractErrorMessage(err, 'Failed to save mark record.'));
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm(`Delete mark record #${id}?`)) return;
    setServerError('');
    try {
      await marksApi.remove(id);
      await loadAll();
    } catch (err) {
      setServerError(extractErrorMessage(err, 'Failed to delete mark record.'));
    }
  };

  return (
    <div>
      <div className="page-hero">
        <div>
          <h2 className="page-title">
            <em>Marks</em> &amp; Kafka events.
          </h2>
          <p className="page-subtitle">
            Routed to <code>MARKS-SERVICE :8083</code> · Consumes Kafka topic{' '}
            <code>student-events</code>.
          </p>
        </div>
      </div>

      {serverError && <div className="alert alert-error">{serverError}</div>}
      {successMsg && <div className="alert alert-success">{successMsg}</div>}

      <div className="card" style={{ marginBottom: '20px' }}>
        <div className="panel-head">
          <h3>Student Marks &amp; GPA Summary</h3>
        </div>
        <form className="toolbar-group" onSubmit={handleLoadSummary}>
          <input
            type="number"
            min="1"
            className="input"
            value={summaryStudentId}
            onChange={(e) => setSummaryStudentId(e.target.value)}
            placeholder="Student ID"
          />
          <button type="submit" className="btn btn-primary">
            Calculate Summary
          </button>
        </form>
        {summary && (
          <div className="summary-strip">
            <div className="summary-item">
              <span className="summary-label">Subjects</span>
              <span className="summary-value">{summary.totalSubjects}</span>
            </div>
            <div className="summary-item">
              <span className="summary-label">Score</span>
              <span className="summary-value">
                {summary.totalMarksObtained}/{summary.totalMaxMarks}
              </span>
            </div>
            <div className="summary-item">
              <span className="summary-label">Percentage</span>
              <span className="summary-value">{summary.percentage}%</span>
            </div>
            <div className="summary-item">
              <span className="summary-label">Grade &amp; Standing</span>
              <span className="summary-value" style={{ fontSize: '16px' }}>
                {summary.overallGrade} ·{' '}
                <span className={summary.status === 'PASS' ? 'badge-marks' : 'badge-fail'}>
                  {summary.status}
                </span>
              </span>
            </div>
          </div>
        )}
      </div>

      {canWrite && (
        <div className="form-card">
          <div className="panel-head">
            <h3>{editingId ? `Update Mark #${editingId}` : 'Record Student Marks'}</h3>
          </div>
          <form onSubmit={handleSubmit} className="grid-form" noValidate>
            <div className="form-group">
              <label>Student ID</label>
              <input
                type="number"
                value={form.studentId}
                onChange={(e) => setForm({ ...form, studentId: e.target.value })}
              />
              {errors.studentId && <span className="field-error">{errors.studentId}</span>}
            </div>
            <div className="form-group">
              <label>Student Name</label>
              <input
                value={form.studentName}
                onChange={(e) => setForm({ ...form, studentName: e.target.value })}
              />
              {errors.studentName && <span className="field-error">{errors.studentName}</span>}
            </div>
            <div className="form-group">
              <label>Course ID</label>
              <input
                type="number"
                value={form.courseId}
                onChange={(e) => setForm({ ...form, courseId: e.target.value })}
              />
              {errors.courseId && <span className="field-error">{errors.courseId}</span>}
            </div>
            <div className="form-group">
              <label>Course Code</label>
              <input
                value={form.courseCode}
                onChange={(e) => setForm({ ...form, courseCode: e.target.value })}
              />
              {errors.courseCode && <span className="field-error">{errors.courseCode}</span>}
            </div>
            <div className="form-group">
              <label>Exam Type</label>
              <select
                value={form.examType}
                onChange={(e) => setForm({ ...form, examType: e.target.value })}
              >
                <option value="INTERNAL">INTERNAL</option>
                <option value="MIDTERM">MIDTERM</option>
                <option value="FINAL">FINAL</option>
              </select>
              {errors.examType && <span className="field-error">{errors.examType}</span>}
            </div>
            <div className="form-group">
              <label>Marks Obtained</label>
              <input
                type="number"
                value={form.marksObtained}
                onChange={(e) => setForm({ ...form, marksObtained: e.target.value })}
              />
              {errors.marksObtained && <span className="field-error">{errors.marksObtained}</span>}
            </div>
            <div className="form-group">
              <label>Max Marks</label>
              <input
                type="number"
                value={form.maxMarks}
                onChange={(e) => setForm({ ...form, maxMarks: e.target.value })}
              />
              {errors.maxMarks && <span className="field-error">{errors.maxMarks}</span>}
            </div>
            <div className="form-group">
              <label>Remarks</label>
              <input
                value={form.remarks}
                onChange={(e) => setForm({ ...form, remarks: e.target.value })}
              />
            </div>
            <div className="form-actions">
              <button type="submit" className="btn btn-primary">
                {editingId ? 'Update Marks' : 'Save Marks'}
              </button>
              {editingId && (
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => {
                    setEditingId(null);
                    setForm(EMPTY_MARK);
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

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Student</th>
              <th>Course</th>
              <th>Exam</th>
              <th>Score</th>
              <th>Grade</th>
              <th>Remarks</th>
              {(canWrite || canDelete) && <th>Actions</th>}
            </tr>
          </thead>
          <tbody>
            {marks.map((m) => (
              <tr key={m.markId}>
                <td>
                  #{m.studentId} {m.studentName}
                </td>
                <td>
                  <code>{m.courseCode}</code>
                </td>
                <td>
                  <span className="badge-dept">{m.examType}</span>
                </td>
                <td>
                  {m.marksObtained}/{m.maxMarks}
                </td>
                <td>
                  <span className="badge-marks">{m.grade}</span>
                </td>
                <td>{m.remarks || '-'}</td>
                {(canWrite || canDelete) && (
                  <td>
                    <div className="row-actions">
                      {canWrite && (
                        <button
                          type="button"
                          className="btn btn-sm btn-secondary"
                          onClick={() => {
                            setEditingId(m.markId);
                            setForm({ ...m, remarks: m.remarks || '' });
                          }}
                        >
                          Edit
                        </button>
                      )}
                      {canDelete && (
                        <button
                          type="button"
                          className="btn btn-sm btn-danger"
                          onClick={() => handleDelete(m.markId)}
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
      </div>

      {canWrite && (
        <div className="card panel-detail">
          <h3>
            Kafka Consumer Notification Feed (<code>student-events</code>)
          </h3>
          {notifications.length === 0 ? (
            <p className="muted" style={{ marginTop: '8px' }}>
              No Kafka registration notifications logged yet.
            </p>
          ) : (
            <ul className="notif-list">
              {notifications.map((n) => (
                <li key={n.notificationId}>
                  <span className="badge-dept">{n.eventType}</span>
                  <span>{n.message}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
