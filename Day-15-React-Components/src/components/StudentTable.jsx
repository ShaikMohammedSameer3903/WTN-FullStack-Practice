import { Link } from 'react-router-dom';

export default function StudentTable({ students, onDelete }) {
  if (!students.length) {
    return (
      <div className="card">
        <p style={{ color: 'rgba(255,255,255,0.85)' }}>No student records found.</p>
      </div>
    );
  }

  return (
    <div className="table-wrapper">
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Department</th>
            <th>Email</th>
            <th>Marks</th>
            <th>Total CGPA</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <tr key={student.studentId}>
              <td>#{student.studentId}</td>
              <td style={{ fontWeight: 500 }}>{student.studentName}</td>
              <td>
                <span className="badge-dept">{student.department}</span>
              </td>
              <td style={{ color: 'rgba(255,255,255,0.82)' }}>{student.email}</td>
              <td>
                <span className="badge-marks">{student.marks}%</span>
              </td>
              <td>
                <span className="badge-marks">
                  {Number(student.totalCgpa ?? (student.marks || 0) / 10).toFixed(2)}
                </span>
              </td>
              <td>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <Link
                    to={`/cgpa/${student.studentId}`}
                    className="btn btn-secondary btn-sm"
                  >
                    8-Sem CGPA
                  </Link>
                  <Link
                    to={`/edit/${student.studentId}`}
                    className="btn btn-secondary btn-sm"
                  >
                    Edit
                  </Link>
                  <button
                    type="button"
                    className="btn btn-danger btn-sm"
                    onClick={() => onDelete(student.studentId, student.studentName)}
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
