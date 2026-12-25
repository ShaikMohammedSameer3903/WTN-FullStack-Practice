import { useRef, useState } from 'react';
import { DEPARTMENTS, GENDERS, validateStudentForm } from '../utils/validation';

export default function UncontrolledRegistrationForm({ onRegister }) {
  const formRef = useRef(null);
  const nameRef = useRef(null);
  const rollRef = useRef(null);
  const emailRef = useRef(null);
  const deptRef = useRef(null);
  const [errors, setErrors] = useState({});

  const handleSubmit = (e) => {
    e.preventDefault();
    const rawForm = new FormData(formRef.current);
    const values = {
      studentName: nameRef.current?.value || '',
      rollNumber: rollRef.current?.value || '',
      email: emailRef.current?.value || '',
      department: deptRef.current?.value || '',
      gender: rawForm.get('gender') || '',
    };

    const validationErrors = validateStudentForm(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    onRegister({
      ...values,
      rollNumber: values.rollNumber.trim().toUpperCase(),
      mode: 'Uncontrolled (useRef)',
      submittedAt: new Date().toLocaleTimeString(),
    });
    formRef.current.reset();
  };

  return (
    <form ref={formRef} className="panel form-card" onSubmit={handleSubmit} noValidate>
      <h2>Uncontrolled Registration Form</h2>
      <p className="muted">DOM holds values; read on submit via `useRef` &amp; `FormData`.</p>

      <label className="field">
        <span>Student Name *</span>
        <input ref={nameRef} name="studentName" defaultValue="" placeholder="e.g., Priya Nair" />
        {errors.studentName && <small className="error">{errors.studentName}</small>}
      </label>

      <label className="field">
        <span>Roll Number *</span>
        <input ref={rollRef} name="rollNumber" defaultValue="" placeholder="e.g., ECE-2026-014" />
        {errors.rollNumber && <small className="error">{errors.rollNumber}</small>}
      </label>

      <label className="field">
        <span>Email *</span>
        <input ref={emailRef} type="email" name="email" defaultValue="" placeholder="e.g., priya@wiprotn.edu" />
        {errors.email && <small className="error">{errors.email}</small>}
      </label>

      <label className="field">
        <span>Department *</span>
        <select ref={deptRef} name="department" defaultValue="">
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
              <input type="radio" name="gender" value={g} />
              <span>{g}</span>
            </label>
          ))}
        </div>
        {errors.gender && <small className="error">{errors.gender}</small>}
      </fieldset>

      <button type="submit" className="primary">Register (Uncontrolled)</button>
    </form>
  );
}
