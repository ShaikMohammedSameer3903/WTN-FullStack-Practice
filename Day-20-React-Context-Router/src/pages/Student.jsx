const STUDENTS = [
  { id: 101, name: 'Aarav Sharma', department: 'CSE', cgpa: 9.2 },
  { id: 102, name: 'Priya Nair', department: 'ECE', cgpa: 8.8 },
  { id: 103, name: 'Rohan Verma', department: 'IT', cgpa: 8.4 },
];

export default function Student() {
  return (
    <section className="panel">
      <h2>Student Directory</h2>
      <p className="muted">Public route listing enrolled cohort learners.</p>
      <ul className="list">
        {STUDENTS.map((s) => (
          <li key={s.id} className="row-between">
            <span><strong>{s.name}</strong> · {s.department}</span>
            <span className="pill">CGPA {s.cgpa}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
