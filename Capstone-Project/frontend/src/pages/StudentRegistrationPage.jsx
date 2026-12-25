import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { extractErrorMessage, studentApi } from '../api/capstoneApi';
import { validateStudentForm } from '../utils/validators';

export default function StudentRegistrationPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    rollNumber: '',
    studentName: '',
    department: 'CSE',
    email: '',
    marks: '',
    phone: '',
  });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setErrors((prev) => ({ ...prev, [e.target.name]: undefined }));
    setServerError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateStudentForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmitting(true);
    setServerError('');
    setSuccessMsg('');
    try {
      const created = await studentApi.create({
        rollNumber: form.rollNumber.trim().toUpperCase(),
        studentName: form.studentName.trim(),
        department: form.department.trim().toUpperCase(),
        email: form.email.trim(),
        marks: Number(form.marks),
        phone: form.phone.trim(),
      });
      setSuccessMsg(
        `Registered ${created.studentName} (${created.rollNumber}). Kafka StudentRegistrationEvent emitted to topic "student-events".`
      );
      setForm({ rollNumber: '', studentName: '', department: 'CSE', email: '', marks: '', phone: '' });
    } catch (err) {
      setServerError(extractErrorMessage(err, 'Failed to register student.'));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <div className="page-hero">
        <div>
          <h2 className="page-title">
            <em>Register</em> student.
          </h2>
          <p className="page-subtitle">
            Saves to <code>studentdb</code> and emits Kafka event to <code>marks-service</code>.
          </p>
        </div>
        <button type="button" className="btn btn-secondary" onClick={() => navigate('/dashboard')}>
          ← Back to Dashboard
        </button>
      </div>

      <div className="form-shell">
        <div className="form-card">
          {serverError && <div className="alert alert-error">{serverError}</div>}
          {successMsg && <div className="alert alert-success">{successMsg}</div>}

          <form onSubmit={handleSubmit} className="grid-form" noValidate>
            <div className="form-group">
              <label htmlFor="rollNumber">Roll Number</label>
              <input
                id="rollNumber"
                name="rollNumber"
                value={form.rollNumber}
                onChange={handleChange}
                placeholder="WTN2026CSE010"
              />
              {errors.rollNumber && <span className="field-error">{errors.rollNumber}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="studentName">Student Name</label>
              <input
                id="studentName"
                name="studentName"
                value={form.studentName}
                onChange={handleChange}
                placeholder="Meera Krishnan"
              />
              {errors.studentName && <span className="field-error">{errors.studentName}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="department">Department</label>
              <select
                id="department"
                name="department"
                value={form.department}
                onChange={handleChange}
              >
                <option value="CSE">CSE</option>
                <option value="IT">IT</option>
                <option value="ECE">ECE</option>
                <option value="MECH">MECH</option>
              </select>
              {errors.department && <span className="field-error">{errors.department}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                id="email"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="meera.krishnan@wipro.edu"
              />
              {errors.email && <span className="field-error">{errors.email}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="marks">Entry Marks (0 - 100)</label>
              <input
                id="marks"
                name="marks"
                type="number"
                value={form.marks}
                onChange={handleChange}
                placeholder="90"
              />
              {errors.marks && <span className="field-error">{errors.marks}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="phone">Phone (Optional)</label>
              <input
                id="phone"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="9876543210"
              />
              {errors.phone && <span className="field-error">{errors.phone}</span>}
            </div>

            <div className="form-actions">
              <button type="submit" className="btn btn-primary" disabled={submitting}>
                {submitting ? 'Registering...' : 'Register Student'}
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => navigate('/dashboard')}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>

        <aside className="card">
          <div className="card-label">Validation &amp; Event Pipeline</div>
          <p className="muted" style={{ marginBottom: '14px' }}>
            Requests pass through API Gateway JWT verification before persisting in MySQL and
            publishing a Kafka event.
          </p>
          <div className="dept-pills">
            <span className="dept-pill">Roll Pattern: WTN2026CSE010</span>
            <span className="dept-pill">Marks: 0–100</span>
            <span className="dept-pill">Topic: student-events</span>
            <span className="dept-pill">RBAC: Admin / Faculty</span>
          </div>
        </aside>
      </div>
    </div>
  );
}
