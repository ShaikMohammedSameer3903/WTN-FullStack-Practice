import { Link } from 'react-router-dom';

export default function StudentCard({ student, onDelete }) {
  const grade = student.marks >= 90 ? 'A+' : student.marks >= 80 ? 'A' : student.marks >= 40 ? 'Pass' : 'Fail';

  return (
    <article className="card">
      <div className="row-between">
        <span className="pill">{student.department}</span>
        <span className="muted">{student.rollNumber}</span>
      </div>
      <h3>{student.name}</h3>
      <p className="muted">{student.email}</p>
      <div className="row-between">
        <span>Marks: <strong>{student.marks}%</strong> ({grade})</span>
        <div className="row">
          <Link to={`/students/${student.id}`} className="btn-link">Details</Link>
          {onDelete && (
            <button type="button" className="danger" onClick={() => onDelete(student.id)}>
              Delete
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
