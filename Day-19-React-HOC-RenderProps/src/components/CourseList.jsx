import withLogger from '../hoc/withLogger';

function CourseListBase({ courses, loggerMeta }) {
  return (
    <section className="panel">
      <div className="row-between">
        <h2>CourseList (Wrapped with `withLogger`)</h2>
        <span className="pill">
          {loggerMeta.wrappedName} · render #{loggerMeta.renderCount}
        </span>
      </div>
      <ul className="list">
        {courses.map((c) => (
          <li key={c.code} className="row-between">
            <span>
              <code>{c.code}</code> — {c.title}
            </span>
            <span className="badge">{c.credits} Credits</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

const CourseList = withLogger(CourseListBase, 'CourseList');
export default CourseList;
