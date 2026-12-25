import { Link, NavLink, Outlet, useNavigate, useParams } from 'react-router-dom';
import { STUDENTS } from '../data/students';

export function StudentsLayout() {
  return (
    <section className="panel">
      <div className="row-between">
        <div>
          <h2>Students Workspace (Nested Route Layout)</h2>
          <p className="muted">Parent route renders <code>&lt;Outlet /&gt;</code> for list &amp; dynamic details.</p>
        </div>
        <div className="row">
          <NavLink to="/students" end className="tab">All Students</NavLink>
          <NavLink to="/students/101" className="tab">Sample #101</NavLink>
        </div>
      </div>
      <Outlet />
    </section>
  );
}

export function StudentsDirectory() {
  return (
    <div className="cards-grid">
      {STUDENTS.map((s) => (
        <article key={s.id} className="card">
          <div className="row-between">
            <span className="pill">{s.department}</span>
            <span className="muted">#{s.id}</span>
          </div>
          <h3>{s.name}</h3>
          <p className="muted">Marks: {s.marks}%</p>
          <Link to={`/students/${s.id}`} className="btn-link">
            Open Dynamic Route →
          </Link>
        </article>
      ))}
    </div>
  );
}

export function StudentDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const numericId = Number(id);
  const student = STUDENTS.find((s) => s.id === numericId);

  if (!student) {
    return (
      <div className="card">
        <h3>Student #{id} not found</h3>
        <button type="button" onClick={() => navigate('/students')}>
          ← Back to Students
        </button>
      </div>
    );
  }

  return (
    <div className="card" style={{ display: 'grid', gap: '12px' }}>
      <div className="row-between">
        <div>
          <span className="pill">Dynamic Param :id = {id}</span>
          <h3 style={{ marginTop: '6px' }}>{student.name}</h3>
        </div>
        <div className="row">
          <button type="button" onClick={() => navigate('/students')}>← Directory</button>
          <Link to={`/students/${id}/courses`} className="btn-link">
            View Nested Courses
          </Link>
        </div>
      </div>
      <p>Department: <strong>{student.department}</strong> · Email: {student.email} · Marks: <strong>{student.marks}%</strong></p>
      <Outlet context={student} />
    </div>
  );
}

export function StudentNestedCourses() {
  const { id } = useParams();
  const student = STUDENTS.find((s) => s.id === Number(id));
  if (!student) return null;
  return (
    <div className="subpanel">
      <h4>Enrolled Courses (Nested Child Route)</h4>
      <ul className="list">
        {student.courses.map((course) => (
          <li key={course}>{course}</li>
        ))}
      </ul>
    </div>
  );
}
