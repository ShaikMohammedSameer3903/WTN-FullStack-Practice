export default function Welcome({ student }) {
  return (
    <section className="welcome-card" aria-label="Student Welcome Panel">
      <div className="welcome-badge">Wipro TalentNext · React + Vite</div>
      <h1>Welcome, {student.name}!</h1>
      <p className="welcome-subtitle">
        Your <code>student-react-app</code> workspace is configured with Vite, React 18, and JSX.
      </p>

      <dl className="student-info-grid">
        <div className="info-item">
          <dt>Student ID / Roll No</dt>
          <dd>{student.rollNumber}</dd>
        </div>
        <div className="info-item">
          <dt>Department</dt>
          <dd>{student.department}</dd>
        </div>
        <div className="info-item">
          <dt>Batch / Track</dt>
          <dd>{student.batch}</dd>
        </div>
        <div className="info-item">
          <dt>Email</dt>
          <dd>{student.email}</dd>
        </div>
      </dl>
    </section>
  );
}
