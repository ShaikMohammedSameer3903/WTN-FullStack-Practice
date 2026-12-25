import { useCallback, useState } from 'react';
import StudentList from './components/StudentList';
import CourseList from './components/CourseList';
import DataFilterProvider from './components/DataFilterProvider';
import PatternComparisonTable from './components/PatternComparisonTable';

const INITIAL_STUDENTS = [
  { id: 101, name: 'Aarav Sharma', department: 'CSE', marks: 92 },
  { id: 102, name: 'Priya Nair', department: 'ECE', marks: 88 },
  { id: 103, name: 'Rohan Verma', department: 'IT', marks: 81 },
];

const INITIAL_COURSES = [
  { code: 'CS301', title: 'Spring Boot Microservices', credits: 4 },
  { code: 'CS302', title: 'React & Modern Frontend', credits: 4 },
  { code: 'CS305', title: 'Database Design & MySQL', credits: 3 },
];

export default function App() {
  const [students, setStudents] = useState(INITIAL_STUDENTS);
  const [logs, setLogs] = useState([]);

  const handleLog = useCallback((entry) => {
    setLogs((prev) => [`${new Date().toLocaleTimeString()} · ${entry}`, ...prev].slice(0, 10));
  }, []);

  const boostMarks = () => {
    setStudents((prev) =>
      prev.map((s) => ({ ...s, marks: Math.min(100, s.marks + 1) }))
    );
  };

  return (
    <main className="container">
      <header className="hero">
        <span className="pill">Day 19 · HOC &amp; Render Props</span>
        <h1>withLogger HOC, Render Props &amp; Pattern Comparison</h1>
        <button type="button" className="primary" onClick={boostMarks} style={{ width: 'fit-content' }}>
          Update Student Marks (+1) to Trigger HOC Update Log
        </button>
      </header>

      <div className="two-col">
        <StudentList students={students} onLog={handleLog} />
        <CourseList courses={INITIAL_COURSES} onLog={handleLog} />
      </div>

      <section className="panel">
        <h2>Render Props Pattern (`DataFilterProvider`)</h2>
        <DataFilterProvider
          items={students}
          filterKey="name"
          render={({ query, setQuery, filteredItems, totalCount }) => (
            <div style={{ display: 'grid', gap: '12px', marginTop: '10px' }}>
              <div className="row-between">
                <input
                  type="search"
                  placeholder="Filter students via Render Props..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
                <span className="muted">
                  Showing {filteredItems.length} / {totalCount}
                </span>
              </div>
              <ul className="list">
                {filteredItems.map((s) => (
                  <li key={s.id} className="row-between">
                    <span>{s.name} ({s.department})</span>
                    <span className="badge">{s.marks}%</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        />
      </section>

      <PatternComparisonTable />

      <section className="panel">
        <h2>`withLogger` Activity Feed</h2>
        <ul className="list">
          {logs.map((entry, idx) => (
            <li key={idx}><code>{entry}</code></li>
          ))}
        </ul>
      </section>
    </main>
  );
}
