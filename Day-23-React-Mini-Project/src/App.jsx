import { useEffect, useState } from 'react';
import { Link, Navigate, Route, Routes, useLocation, useNavigate, useParams } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import { Footer, Header } from './components/LayoutChrome';
import StudentCard from './components/StudentCard';
import StudentForm from './components/StudentForm';
import { DEPARTMENTS, INITIAL_STUDENTS } from './data/seedStudents';

const STORAGE_KEY = 'day23_students_v1';

function DashboardPage({ students }) {
  const total = students.length;
  const average = total
    ? (students.reduce((sum, s) => sum + s.marks, 0) / total).toFixed(1)
    : '0.0';
  const topStudent = students.reduce(
    (best, curr) => (!best || curr.marks > best.marks ? curr : best),
    null
  );

  return (
    <section className="panel">
      <h1>Academic Overview</h1>
      <div className="stats-grid">
        <div className="stat-box"><span>Total Students</span><strong>{total}</strong></div>
        <div className="stat-box"><span>Average Marks</span><strong>{average}%</strong></div>
        <div className="stat-box">
          <span>Top Scorer</span>
          <strong>{topStudent ? `${topStudent.name} (${topStudent.marks}%)` : '—'}</strong>
        </div>
      </div>
      <div className="row">
        <Link to="/students" className="btn-link">Manage Students</Link>
        <Link to="/register" className="btn-link secondary">+ Register Student</Link>
      </div>
    </section>
  );
}

function StudentsPage({ students, onDelete }) {
  const [query, setQuery] = useState('');
  const [dept, setDept] = useState('ALL');

  const filtered = students.filter((s) => {
    const matchDept = dept === 'ALL' || s.department === dept;
    const q = query.trim().toLowerCase();
    const matchQuery =
      !q || s.name.toLowerCase().includes(q) || s.rollNumber.toLowerCase().includes(q);
    return matchDept && matchQuery;
  });

  return (
    <section className="panel">
      <div className="row-between">
        <h2>Student Directory ({filtered.length})</h2>
        <div className="row">
          <input
            type="search"
            placeholder="Search name or roll..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <select value={dept} onChange={(e) => setDept(e.target.value)}>
            <option value="ALL">All Departments</option>
            {DEPARTMENTS.map((d) => <option key={d} value={d}>{d}</option>)}
          </select>
        </div>
      </div>

      <div className="cards-grid">
        {filtered.map((s) => (
          <StudentCard key={s.id} student={s} onDelete={onDelete} />
        ))}
      </div>
    </section>
  );
}

function StudentDetailPage({ students, onUpdate }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const student = students.find((s) => s.id === Number(id));
  const [editing, setEditing] = useState(false);

  if (!student) {
    return (
      <section className="panel">
        <h2>Student Not Found</h2>
        <button type="button" onClick={() => navigate('/students')}>← Back to Directory</button>
      </section>
    );
  }

  return (
    <section className="panel">
      <div className="row-between">
        <h2>{student.name}</h2>
        <div className="row">
          <button type="button" onClick={() => setEditing((e) => !e)}>
            {editing ? 'Cancel Edit' : 'Edit Student'}
          </button>
          <button type="button" onClick={() => navigate('/students')}>← Back</button>
        </div>
      </div>

      {editing ? (
        <StudentForm
          initialValues={student}
          submitLabel="Update Student"
          onSubmit={(updated) => {
            onUpdate(student.id, updated);
            setEditing(false);
          }}
        />
      ) : (
        <div className="card">
          <p>Roll Number: <code>{student.rollNumber}</code></p>
          <p>Department: <strong>{student.department}</strong></p>
          <p>Email: {student.email}</p>
          <p>Marks: <strong>{student.marks}%</strong></p>
        </div>
      )}
    </section>
  );
}

function RegisterPage({ onCreate }) {
  const navigate = useNavigate();
  return (
    <section className="panel">
      <h2>Register New Student</h2>
      <StudentForm
        submitLabel="Create Student Record"
        onSubmit={(payload) => {
          onCreate(payload);
          navigate('/students');
        }}
      />
    </section>
  );
}

function LoginPage() {
  const [username, setUsername] = useState('coordinator');
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const target = location.state?.from?.pathname || '/';

  return (
    <form
      className="panel form-card"
      onSubmit={(e) => {
        e.preventDefault();
        login(username);
        navigate(target, { replace: true });
      }}
    >
      <h2>Sign In</h2>
      <label className="field">
        <span>Username</span>
        <input value={username} onChange={(e) => setUsername(e.target.value)} required />
      </label>
      <button type="submit" className="primary">Enter Mini-Project</button>
    </form>
  );
}

export default function App() {
  const [students, setStudents] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : INITIAL_STUDENTS;
    } catch {
      return INITIAL_STUDENTS;
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
  }, [students]);

  const handleCreate = (payload) => {
    setStudents((prev) => [{ id: Date.now(), ...payload }, ...prev]);
  };

  const handleUpdate = (id, updated) => {
    setStudents((prev) => prev.map((s) => (s.id === id ? { ...s, ...updated } : s)));
  };

  const handleDelete = (id) => {
    setStudents((prev) => prev.filter((s) => s.id !== id));
  };

  return (
    <AuthProvider>
      <div className="layout">
        <Header />
        <main className="container">
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route
              path="/"
              element={
                <ProtectedRoute>
                  <DashboardPage students={students} />
                </ProtectedRoute>
              }
            />
            <Route
              path="/students"
              element={
                <ProtectedRoute>
                  <StudentsPage students={students} onDelete={handleDelete} />
                </ProtectedRoute>
              }
            />
            <Route
              path="/students/:id"
              element={
                <ProtectedRoute>
                  <StudentDetailPage students={students} onUpdate={handleUpdate} />
                </ProtectedRoute>
              }
            />
            <Route
              path="/register"
              element={
                <ProtectedRoute>
                  <RegisterPage onCreate={handleCreate} />
                </ProtectedRoute>
              }
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </AuthProvider>
  );
}
