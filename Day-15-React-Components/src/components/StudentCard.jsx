export default function StudentCard({
  label,
  value,
  student,
  studentId,
  studentName,
  department,
  email,
  marks,
  isSelected = false,
  onSelect,
}) {
  // Preserve stat-card mode used by Dashboard.jsx
  if (label !== undefined && value !== undefined && !student && !studentName) {
    return (
      <div className="card">
        <div className="card-label">{label}</div>
        <div className="card-value">{value}</div>
      </div>
    );
  }

  const record = student || {
    studentId,
    studentName,
    department,
    email,
    marks,
  };

  return (
    <article
      className={`card student-record-card${isSelected ? ' selected' : ''}`}
      onClick={onSelect ? () => onSelect(record) : undefined}
      role={onSelect ? 'button' : undefined}
      tabIndex={onSelect ? 0 : undefined}
      onKeyDown={
        onSelect
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onSelect(record);
              }
            }
          : undefined
      }
    >
      <div className="student-record-head">
        <span className="badge-dept">{record.department}</span>
        <span className="student-record-id">#{record.studentId}</span>
      </div>
      <h3 className="student-record-name">{record.studentName}</h3>
      {record.email && <p className="student-record-email">{record.email}</p>}
      <div className="student-record-foot">
        <span className="badge-marks">{record.marks}% Marks</span>
        {onSelect && (
          <span className="student-record-action">
            {isSelected ? 'Viewing Details' : 'View Details →'}
          </span>
        )}
      </div>
    </article>
  );
}
