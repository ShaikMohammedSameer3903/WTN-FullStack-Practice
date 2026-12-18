import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { createStudent } from '../services/studentService';
import StudentForm from '../components/StudentForm';

export default function AddStudent() {
  const navigate = useNavigate();
  const [serverError, setServerError] = useState('');

  const handleCreate = async (payload) => {
    setServerError('');
    try {
      await createStudent(payload);
      navigate('/students');
    } catch (err) {
      setServerError(err.response?.data?.message || 'Failed to register student.');
    }
  };

  return (
    <div>
      <div className="page-hero">
        <div>
          <h2 className="page-title">
            <em>Register</em> new student.
          </h2>
          <p className="page-subtitle">
            Validated by Jakarta Bean Validation and persisted directly into MySQL.
          </p>
        </div>
        <Link to="/students" className="btn btn-secondary">
          ← Back to Students
        </Link>
      </div>

      <div className="form-shell">
        <StudentForm
          onSubmit={handleCreate}
          submitLabel="Register Student"
          serverError={serverError}
        />

        <div className="card">
          <div className="card-label">Validation Rules</div>
          <ul style={{ paddingLeft: '18px', fontSize: '14px', color: 'rgba(255,255,255,0.85)', display: 'grid', gap: '8px', marginTop: '8px' }}>
            <li>Student name and department are required.</li>
            <li>Email must be valid and unique (duplicate returns <code>409 Conflict</code>).</li>
            <li>Marks must be within the configured range from <code>.env</code>.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
