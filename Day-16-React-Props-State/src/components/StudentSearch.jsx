import { useState } from 'react';
import StudentCard from './StudentCard';

const STUDENTS = [
  { studentId: 101, studentName: 'Aarav Sharma', department: 'CSE', marks: 92 },
  { studentId: 102, studentName: 'Priya Nair', department: 'ECE', marks: 87 },
  { studentId: 103, studentName: 'Rohan Verma', department: 'IT', marks: 74 },
  { studentId: 104, studentName: 'Sneha Kulkarni', department: 'MECH', marks: 36 },
  { studentId: 105, studentName: 'Vikram Patel', department: 'CSE', marks: 95 },
  { studentId: 106, studentName: 'Meera Iyer', department: 'EEE', marks: 81 },
];

export default function StudentSearch() {
  const [query, setQuery] = useState('');
  const [department, setDepartment] = useState('ALL');

  const filteredStudents = STUDENTS.filter((student) => {
    const matchesDept = department === 'ALL' || student.department === department;
    const normalized = query.trim().toLowerCase();
    const matchesQuery =
      !normalized ||
      student.studentName.toLowerCase().includes(normalized) ||
      String(student.studentId).includes(normalized);
    return matchesDept && matchesQuery;
  });

  return (
    <section className="panel">
      <h2>Student Search &amp; Props Cards</h2>
      <p className="muted">
        Filter students by name, ID, or department. Each card receives props (studentId, studentName, department, marks).
      </p>

      <div className="controls-row">
        <input
          type="search"
          placeholder="Search by name or ID..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <select value={department} onChange={(e) => setDepartment(e.target.value)}>
          <option value="ALL">All Departments</option>
          <option value="CSE">CSE</option>
          <option value="ECE">ECE</option>
          <option value="IT">IT</option>
          <option value="MECH">MECH</option>
          <option value="EEE">EEE</option>
        </select>
        <button
          type="button"
          onClick={() => {
            setQuery('');
            setDepartment('ALL');
          }}
        >
          Reset
        </button>
      </div>

      <p className="muted" style={{ marginBottom: '12px' }}>
        Showing {filteredStudents.length} of {STUDENTS.length} students
      </p>

      <div className="cards-grid">
        {filteredStudents.map((student) => (
          <StudentCard
            key={student.studentId}
            studentId={student.studentId}
            studentName={student.studentName}
            department={student.department}
            marks={student.marks}
          />
        ))}
      </div>
    </section>
  );
}
