import { useState } from 'react';
import { DEPARTMENTS } from '../data/seedStudents';

const ROLL_PATTERN = /^[A-Z]{2,4}-\d{4}-\d{3}$/;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function StudentForm({ initialValues, onSubmit, submitLabel = 'Save Student' }) {
  const [form, setForm] = useState(
    initialValues || {
      name: '',
      rollNumber: '',
      email: '',
      department: 'CSE',
      marks: 80,
    }
  );
  const [errors, setErrors] = useState({});

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = 'Name is required.';
    if (!ROLL_PATTERN.test(form.rollNumber.trim().toUpperCase())) {
      nextErrors.rollNumber = 'Use format DEPT-YYYY-NNN (e.g., CSE-2026-009).';
    }
    if (!EMAIL_PATTERN.test(form.email.trim())) nextErrors.email = 'Valid email is required.';
    const numericMarks = Number(form.marks);
    if (Number.isNaN(numericMarks) || numericMarks < 0 || numericMarks > 100) {
      nextErrors.marks = 'Marks must be between 0 and 100.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onSubmit({
      ...form,
      name: form.name.trim(),
      rollNumber: form.rollNumber.trim().toUpperCase(),
      email: form.email.trim(),
      marks: Number(form.marks),
    });
  };

  return (
    <form className="panel form-card" onSubmit={handleSubmit} noValidate>
      <label className="field">
        <span>Student Name *</span>
        <input
          value={form.name}
          onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
          placeholder="e.g., Kavya Reddy"
        />
        {errors.name && <small className="error">{errors.name}</small>}
      </label>

      <label className="field">
        <span>Roll Number *</span>
        <input
          value={form.rollNumber}
          onChange={(e) => setForm((f) => ({ ...f, rollNumber: e.target.value }))}
          placeholder="e.g., CSE-2026-009"
        />
        {errors.rollNumber && <small className="error">{errors.rollNumber}</small>}
      </label>

      <label className="field">
        <span>Email *</span>
        <input
          type="email"
          value={form.email}
          onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
          placeholder="e.g., kavya@wiprotn.edu"
        />
        {errors.email && <small className="error">{errors.email}</small>}
      </label>

      <label className="field">
        <span>Department *</span>
        <select
          value={form.department}
          onChange={(e) => setForm((f) => ({ ...f, department: e.target.value }))}
        >
          {DEPARTMENTS.map((dept) => (
            <option key={dept} value={dept}>{dept}</option>
          ))}
        </select>
      </label>

      <label className="field">
        <span>Marks (0 - 100) *</span>
        <input
          type="number"
          min="0"
          max="100"
          value={form.marks}
          onChange={(e) => setForm((f) => ({ ...f, marks: e.target.value }))}
        />
        {errors.marks && <small className="error">{errors.marks}</small>}
      </label>

      <button type="submit" className="primary">{submitLabel}</button>
    </form>
  );
}
