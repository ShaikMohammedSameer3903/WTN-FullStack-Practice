import { useState, useEffect, useRef } from 'react';
import { appConfig } from '../config/env';

const DEPARTMENTS = appConfig.departments;

export default function StudentForm({ initialData, onSubmit, submitLabel, serverError }) {
  const [form, setForm] = useState({
    studentName: '',
    department: DEPARTMENTS[0] || 'CSE',
    email: '',
    marks: '',
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const nameInputRef = useRef(null);

  useEffect(() => {
    if (initialData) {
      setForm({
        studentName: initialData.studentName || '',
        department: initialData.department || DEPARTMENTS[0] || 'CSE',
        email: initialData.email || '',
        marks: initialData.marks ?? '',
      });
    }
    nameInputRef.current?.focus();
  }, [initialData]);

  const validate = () => {
    const nextErrors = {};
    if (!form.studentName.trim()) nextErrors.studentName = 'Student name is required';
    if (!form.department.trim()) nextErrors.department = 'Department is required';
    if (!form.email.trim()) {
      nextErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = 'Enter a valid email address';
    }
    const marksNum = Number(form.marks);
    if (form.marks === '' || Number.isNaN(marksNum)) {
      nextErrors.marks = 'Marks are required';
    } else if (!Number.isInteger(marksNum)) {
      nextErrors.marks = 'Marks must be a whole number';
    } else if (marksNum < appConfig.minMarks || marksNum > appConfig.maxMarks) {
      nextErrors.marks = `Marks must be between ${appConfig.minMarks} and ${appConfig.maxMarks}`;
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    try {
      await onSubmit({
        studentName: form.studentName.trim(),
        department: form.department.trim(),
        email: form.email.trim(),
        marks: Number(form.marks),
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="form-card" onSubmit={handleSubmit} noValidate>
      {serverError && <div className="alert alert-error">{serverError}</div>}

      <div className="form-group">
        <label htmlFor="studentName">Student Name</label>
        <input
          ref={nameInputRef}
          id="studentName"
          name="studentName"
          type="text"
          value={form.studentName}
          onChange={handleChange}
          placeholder="e.g. Aarav Sharma"
        />
        {errors.studentName && <div className="field-error">{errors.studentName}</div>}
      </div>

      <div className="form-group">
        <label htmlFor="email">Email Address</label>
        <input
          id="email"
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          placeholder="e.g. aarav@wipro.edu"
        />
        {errors.email && <div className="field-error">{errors.email}</div>}
      </div>

      <div className="form-group">
        <label htmlFor="department">Department</label>
        <select
          id="department"
          name="department"
          value={form.department}
          onChange={handleChange}
        >
          {DEPARTMENTS.map((dept) => (
            <option key={dept} value={dept}>
              {dept}
            </option>
          ))}
        </select>
        {errors.department && <div className="field-error">{errors.department}</div>}
      </div>

      <div className="form-group">
        <label htmlFor="marks">
          Marks ({appConfig.minMarks} - {appConfig.maxMarks})
        </label>
        <input
          id="marks"
          name="marks"
          type="number"
          step="1"
          min={appConfig.minMarks}
          max={appConfig.maxMarks}
          value={form.marks}
          onChange={handleChange}
          placeholder="e.g. 88"
        />
        {errors.marks && <div className="field-error">{errors.marks}</div>}
      </div>

      <button type="submit" className="btn btn-primary" disabled={submitting}>
        {submitting ? 'Saving...' : submitLabel}
      </button>
    </form>
  );
}
