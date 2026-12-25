import { useState } from 'react';
import StudentRegistrationForm from './components/StudentRegistrationForm';

export default function App() {
  const [mode, setMode] = useState('controlled');
  const [submittedStudents, setSubmittedStudents] = useState([]);

  const handleRegister = (student) => {
    setSubmittedStudents((prev) => [{ id: Date.now(), ...student }, ...prev]);
  };

  return (
    <main className="container">
      <header className="hero">
        <span className="pill">Day 18 · React Forms &amp; Validation</span>
        <h1>Student Registration Form (Controlled vs Uncontrolled)</h1>
        <div className="tabs">
          <button
            type="button"
            className={mode === 'controlled' ? 'tab active' : 'tab'}
            onClick={() => setMode('controlled')}
          >
            Controlled Mode (useState)
          </button>
          <button
            type="button"
            className={mode === 'uncontrolled' ? 'tab active' : 'tab'}
            onClick={() => setMode('uncontrolled')}
          >
            Uncontrolled Mode (useRef)
          </button>
        </div>
      </header>

      <div className="two-col">
        <StudentRegistrationForm mode={mode} onRegister={handleRegister} />

        <section className="panel">
          <h2>Submitted Student Details ({submittedStudents.length})</h2>
          {submittedStudents.length === 0 ? (
            <p className="muted" style={{ marginTop: '10px' }}>
              Submit the registration form to inspect validated student records.
            </p>
          ) : (
            <div className="records-list">
              {submittedStudents.map((s) => (
                <article key={s.id} className="record-card">
                  <div className="row-between">
                    <strong>{s.studentName}</strong>
                    <span className="pill">{s.mode}</span>
                  </div>
                  <p>Roll No: <code>{s.rollNumber}</code> · Dept: {s.department}</p>
                  <p>Email: {s.email} · Gender: {s.gender}</p>
                  <small className="muted">Submitted at {s.submittedAt}</small>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
