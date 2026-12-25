import withLogger from '../hoc/withLogger';

function StudentListBase({ students, loggerMeta }) {
  return (
    <section className="panel">
      <div className="row-between">
        <h2>StudentList (Wrapped with `withLogger`)</h2>
        <span className="pill">
          {loggerMeta.wrappedName} · render #{loggerMeta.renderCount}
        </span>
      </div>
      <ul className="list">
        {students.map((s) => (
          <li key={s.id} className="row-between">
            <span>
              <strong>{s.name}</strong> ({s.department})
            </span>
            <span className="badge">{s.marks}%</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

const StudentList = withLogger(StudentListBase, 'StudentList');
export default StudentList;
