import StudentCard from './StudentCard';
import { SAMPLE_STUDENTS } from '../data/sampleStudents';

export default function StudentList({
  students = SAMPLE_STUDENTS,
  selectedStudentId,
  onSelectStudent,
}) {
  if (!students.length) {
    return (
      <div className="card">
        <p>No student records available.</p>
      </div>
    );
  }

  return (
    <section aria-label="Student Records List">
      <div className="student-cards-grid">
        {students.map((student) => (
          <StudentCard
            key={student.studentId}
            student={student}
            isSelected={student.studentId === selectedStudentId}
            onSelect={onSelectStudent}
          />
        ))}
      </div>
    </section>
  );
}
