import { useEffect, useState } from 'react';

const EMPTY_FORM = {
  studentName: '',
  department: 'CSE',
  email: '',
  marks: 85,
};

export default function StudentCrudForm({ editingStudent, onSubmit, onCancelEdit, busy }) {
  const [form, setForm] = useState(EMPTY_FORM);

  useEffect(() => {
    if (editingStudent) {
      setForm({
        studentName: editingStudent.studentName || '',
        department: editingStudent.department || 'CSE',
        email: editingStudent.email || '',
        marks: editingStudent.marks ?? 0,
      });
    } else {
      setForm(EMPTY_FORM);
    }
  }, [editingStudent]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      ...form,
      marks: Number(form.marks),
    });
    if (!editingStudent) {
      setForm(EMPTY_FORM);
    }
  };

  return (
    <form className="panel form-grid" onSubmit={handleSubmit}>
      <h2>{editingStudent ? `Update Student #${editingStudent.studentId}` : 'Register Student'}</h2>

      <label className="field">
        <span>Student Name</span>
        <input
          required
          value={form.studentName}
          onChange={(e) => setForm((f) => ({ ...f, studentName: e.target.value }))}
          placeholder="e.g., Aarav Sharma"
        />
      </label>

      <label className="field">
        <span>Department</span>
        <select
          value={form.department}
          onChange={(e) => setForm((f) => ({ ...f, department: e.target.value }))}
        >
          {['CSE', 'ECE', 'IT', 'EEE', 'MECH', 'CIVIL'].map((d) => (
            <option key={d} value={d}>{d}</option>
          ))}
        </select>
      </label>

      <label className="field">
        <span>Email</span>
        <input
          required
          type="email"
          value={form.email}
          onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
          placeholder="e.g., aarav@wiprotn.edu"
        />
      </label>

      <label className="field">
        <span>Marks (0 - 100)</span>
        <input
          required
          type="number"
          min="0"
          max="100"
          value={form.marks}
          onChange={(e) => setForm((f) => ({ ...f, marks: e.target.value }))}
        />
      </label>

      <div className="row">
        <button type="submit" className="primary" disabled={busy}>
          {editingStudent ? 'Save Update (PUT)' : 'Register Student (POST)'}
        </button>
        {editingStudent && (
          <button type="button" onClick={onCancelEdit}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
