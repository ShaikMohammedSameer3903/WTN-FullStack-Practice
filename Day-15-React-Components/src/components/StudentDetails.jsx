export default function StudentDetails({ student }) {
  if (!student) {
    return (
      <aside className="card student-details-panel">
        <div className="card-label">Student Details</div>
        <p className="page-subtitle">Select any StudentCard to inspect full academic details.</p>
      </aside>
    );
  }

  const grade =
    student.marks >= 90
      ? 'A+ (Distinction)'
      : student.marks >= 80
        ? 'A (First Class)'
        : student.marks >= 70
          ? 'B+ (Good)'
          : 'B (Pass)';

  return (
    <aside className="card student-details-panel" aria-label="Selected Student Details">
      <div className="student-details-head">
        <div>
          <div className="card-label">Selected Student Profile</div>
          <h3 className="student-details-name">{student.studentName}</h3>
        </div>
        <span className="badge-dept">{student.department}</span>
      </div>

      <dl className="student-details-grid">
        <div>
          <dt>Student ID</dt>
          <dd>#{student.studentId}</dd>
        </div>
        <div>
          <dt>Email</dt>
          <dd>{student.email}</dd>
        </div>
        <div>
          <dt>Marks</dt>
          <dd>{student.marks} / 100</dd>
        </div>
        <div>
          <dt>Standing</dt>
          <dd>{grade}</dd>
        </div>
        {student.semester && (
          <div>
            <dt>Current Term</dt>
            <dd>{student.semester}</dd>
          </div>
        )}
      </dl>
    </aside>
  );
}
