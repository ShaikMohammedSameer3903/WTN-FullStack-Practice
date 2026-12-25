import { Link, NavLink, Navigate, Route, Routes } from 'react-router-dom';
import {
  StudentDetail,
  StudentNestedCourses,
  StudentsDirectory,
  StudentsLayout,
} from './pages/StudentsRoutes';

function HomePage() {
  return (
    <section className="panel">
      <h1>Nested Routing, Dynamic Params &amp; Node.js Server</h1>
      <p className="muted">
        Explore <code>/students/:id</code> dynamic routing, nested child routes, and the companion Node.js HTTP JSON server in <code>server.js</code>.
      </p>
      <Link to="/students" className="btn-link" style={{ width: 'fit-content' }}>
        Explore Nested Students Routes →
      </Link>
    </section>
  );
}

function NodeGuidePage() {
  return (
    <section className="panel">
      <h2>Node.js HTTP Server &amp; Core Modules (`src/node/`)</h2>
      <ul className="list">
        <li><code>server.js</code> — Built-in <code>node:http</code> JSON API on port 4000 (<code>/api/students</code>, <code>/api/students/:id</code>)</li>
        <li><code>src/node/modulesDemo.js</code> — Custom ESM exports + built-in <code>os</code> &amp; <code>path</code></li>
        <li><code>src/node/buffersDemo.js</code> — <code>Buffer.from</code>, <code>Buffer.alloc</code>, <code>Buffer.concat</code></li>
        <li><code>src/node/streamsDemo.js</code> — Readable/Writable/Transform stream pipeline</li>
        <li><code>src/node/fsDemo.js</code> — Async <code>fs.promises</code> write/append/read/stat/unlink</li>
      </ul>
    </section>
  );
}

export default function App() {
  return (
    <div className="layout">
      <header className="navbar">
        <span className="brand">Day 21 · Routing &amp; Node.js</span>
        <nav className="row">
          <NavLink to="/" end className="tab">Home</NavLink>
          <NavLink to="/students" className="tab">Students (Nested)</NavLink>
          <NavLink to="/node-guide" className="tab">Node.js Lab</NavLink>
        </nav>
      </header>

      <main className="container">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/students" element={<StudentsLayout />}>
            <Route index element={<StudentsDirectory />} />
            <Route path=":id" element={<StudentDetail />}>
              <Route path="courses" element={<StudentNestedCourses />} />
            </Route>
          </Route>
          <Route path="/node-guide" element={<NodeGuidePage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  );
}
