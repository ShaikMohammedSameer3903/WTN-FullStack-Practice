import { useState } from 'react';
import { DEPARTMENTS, GENDERS, validateStudentForm } from '../utils/validation';

const INITIAL_STATE = {
  studentName: '',
  rollNumber: '',
  email: '',
  department: '',
  gender: '',
};

export default function ControlledRegistrationForm({ onRegister }) {
  const [formData, setFormData] = useState(INITIAL_STATE);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    const next = { ...formData, [name]: value };
    setFormData(next);
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateStudentForm(formData);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    onRegister({
      ...formData,
      rollNumber: formData.rollNumber.trim().toUpperCase(),
      mode: 'Controlled (useState)',
      submittedAt: new Date().toLocaleTimeString(),
    });
    setFormData(INITIAL_STATE);
  };

  return (
    <form className="panel form-card" onSubmit={handleSubmit} noValidate>
      <h2>Controlled Registration Form</h2>
      <p className="muted">Values managed in React state (`useState`) on every keystroke.</p>

      <label className="field">
        <span>Student Name *</span>
        <input
          name="studentName"
          value={formData.studentName}
          onChange={handleChange}
          placeholder="e.g., Aarav Sharma"
        />
        {errors.studentName && <small className="error">{errors.studentName}</small>}
      </label>

      <label className="field">
        <span>Roll Number *</span>
        <input
          name="rollNumber"
          value={formData.rollNumber}
          onChange={handleChange}
          placeholder="e.g., CSE-2026-001"
        />
        {errors.rollNumber && <small className="error">{errors.rollNumber}</small>}
      </label>

      <label className="field">
        <span>Email *</span>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="e.g., aarav@wiprotn.edu"
        />
        {errors.email && <small className="error">{errors.email}</small>}
      </label>

      <label className="field">
        <span>Department *</span>
        <select name="department" value={formData.department} onChange={handleChange}>
          <option value="">Select Department</option>
          {DEPARTMENTS.map((dept) => (
            <option key={dept} value={dept}>{dept}</option>
          ))}
        </select>
        {errors.department && <small className="error">{errors.department}</small>}
      </label>

      <fieldset className="field">
        <legend>Gender *</legend>
        <div className="radio-row">
          {GENDERS.map((g) => (
            <label key={g} className="radio-item">
              <input
                type="radio"
                name="gender"
                value={g}
                checked={formData.gender === g}
                onChange={handleChange}
              />
              <span>{g}</span>
            </label>
          ))}
        </div>
        {errors.gender && <small className="error">{errors.gender}</small>}
      </fieldset>

      <button type="submit" className="primary">Register (Controlled)</button>
    </form>
  );
}
