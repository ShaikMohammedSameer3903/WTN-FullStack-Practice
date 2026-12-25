const COURSES = [
  { code: 'FS101', title: 'Spring Boot REST & Microservices', instructor: 'Dr. Kavita Rao' },
  { code: 'FS102', title: 'React 18 Hooks, Context & Router', instructor: 'Prof. Arjun Mehta' },
  { code: 'FS103', title: 'Angular & TypeScript Architecture', instructor: 'Ms. Divya Menon' },
];

export default function Courses() {
  return (
    <section className="panel">
      <h2>Available Courses</h2>
      <ul className="list">
        {COURSES.map((c) => (
          <li key={c.code}>
            <strong>{c.code}: {c.title}</strong>
            <div className="muted">Instructor: {c.instructor}</div>
          </li>
        ))}
      </ul>
    </section>
  );
}
