export default function StudentCard({ studentId, studentName, department, marks }) {
  const status = marks >= 40 ? 'Pass' : 'Fail';

  return (
    <article className="card student-card">
      <div className="card-row">
        <span className="pill">{department}</span>
        <span className="muted">ID #{studentId}</span>
      </div>
      <h3>{studentName}</h3>
      <div className="card-row">
        <span>Marks: <strong>{marks}%</strong></span>
        <span className={marks >= 40 ? 'badge-pass' : 'badge-fail'}>{status}</span>
      </div>
    </article>
  );
}
