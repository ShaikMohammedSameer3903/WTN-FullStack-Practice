import { useState, useEffect, useRef } from 'react';
import { appConfig } from '../config/env';
import SemesterCgpaPanel, {
  computeSemesterSummary,
  normalizeEightSemesters,
} from './SemesterCgpaPanel';

const DEPARTMENTS = appConfig.departments;

export default function StudentForm({ initialData, onSubmit, submitLabel, serverError }) {
  const [form, setForm] = useState({
    studentName: '',
    department: DEPARTMENTS[0] || 'CSE',
    email: '',
    marks: '',
  });
  const [semesterMarks, setSemesterMarks] = useState(() => normalizeEightSemesters());
  const [semesterSgpas, setSemesterSgpas] = useState(() => normalizeEightSemesters());
  const [showSemesters, setShowSemesters] = useState(false);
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
      const hasSemData =
        (initialData.semesterMarks && initialData.semesterMarks.length > 0) ||
        (initialData.semesterSgpas && initialData.semesterSgpas.length > 0);
      setSemesterMarks(normalizeEightSemesters(initialData.semesterMarks));
      setSemesterSgpas(normalizeEightSemesters(initialData.semesterSgpas));
      setShowSemesters(Boolean(hasSemData));
    }
    nameInputRef.current?.focus();
  }, [initialData]);

  const handleSemesterMarksChange = (index, value) => {
    const nextMarks = [...semesterMarks];
    nextMarks[index] = value;
    setSemesterMarks(nextMarks);

    const nextSgpas = [...semesterSgpas];
    if (value === '') {
      nextSgpas[index] = '';
    } else {
      const num = Number(value);
      if (!Number.isNaN(num)) {
        nextSgpas[index] = (Math.min(100, Math.max(0, num)) / 10).toFixed(2);
      }
    }
    setSemesterSgpas(nextSgpas);

    const summary = computeSemesterSummary(nextMarks, nextSgpas, form.marks || 0);
    if (summary.completedSemesters > 0) {
      setForm((prev) => ({ ...prev, marks: String(summary.averageMarks) }));
    }
  };

  const handleSemesterSgpaChange = (index, value) => {
    const nextSgpas = [...semesterSgpas];
    nextSgpas[index] = value;
    setSemesterSgpas(nextSgpas);
  };

  const handleAutoFillSemesters = () => {
    const base = form.marks === '' ? '0' : String(form.marks);
    const sgpa = (Math.min(100, Math.max(0, Number(base) || 0)) / 10).toFixed(2);
    setSemesterMarks(Array(8).fill(base));
    setSemesterSgpas(Array(8).fill(sgpa));
  };

  const handleClearSemesters = () => {
    setSemesterMarks(normalizeEightSemesters());
    setSemesterSgpas(normalizeEightSemesters());
  };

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

    for (let i = 0; i < 8; i += 1) {
      const mRaw = semesterMarks[i];
      const sRaw = semesterSgpas[i];
      if (mRaw !== '' || sRaw !== '') {
        const mNum = Number(mRaw);
        const sNum = Number(sRaw);
        if (
          mRaw === '' ||
          Number.isNaN(mNum) ||
          !Number.isInteger(mNum) ||
          mNum < appConfig.minMarks ||
          mNum > appConfig.maxMarks
        ) {
          nextErrors[`sem-${i}`] = `Sem ${i + 1} marks must be ${appConfig.minMarks}-${appConfig.maxMarks}`;
        } else if (sRaw === '' || Number.isNaN(sNum) || sNum < 0 || sNum > 10) {
          nextErrors[`sem-${i}`] = `Sem ${i + 1} SGPA must be 0.00-10.00`;
        }
      }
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

    const filledMarks = [];
    const filledSgpas = [];
    for (let i = 0; i < 8; i += 1) {
      if (semesterMarks[i] !== '' && semesterSgpas[i] !== '') {
        filledMarks.push(Number(semesterMarks[i]));
        filledSgpas.push(Number(semesterSgpas[i]));
      }
    }
    const summary = computeSemesterSummary(semesterMarks, semesterSgpas, form.marks);

    setSubmitting(true);
    try {
      await onSubmit({
        studentName: form.studentName.trim(),
        department: form.department.trim(),
        email: form.email.trim(),
        marks: Number(form.marks),
        semesterMarks: filledMarks,
        semesterSgpas: filledSgpas,
        totalCgpa: summary.totalCgpa,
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

      <div className="form-group">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
          <label style={{ marginBottom: 0 }}>8-Semester Marks &amp; Total CGPA (Optional)</label>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => setShowSemesters((v) => !v)}
          >
            {showSemesters ? 'Hide 8 Semesters' : 'Enter All 8 Semesters'}
          </button>
        </div>

        {showSemesters && (
          <div style={{ marginTop: '12px' }}>
            <SemesterCgpaPanel
              semesterMarks={semesterMarks}
              semesterSgpas={semesterSgpas}
              fallbackMarks={form.marks || 0}
              editable
              onSemesterMarksChange={handleSemesterMarksChange}
              onSemesterSgpaChange={handleSemesterSgpaChange}
              onAutoFillFromOverall={handleAutoFillSemesters}
              onClearSemesters={handleClearSemesters}
              errors={errors}
            />
          </div>
        )}
      </div>

      <button type="submit" className="btn btn-primary" disabled={submitting}>
        {submitting ? 'Saving...' : submitLabel}
      </button>
    </form>
  );
}
