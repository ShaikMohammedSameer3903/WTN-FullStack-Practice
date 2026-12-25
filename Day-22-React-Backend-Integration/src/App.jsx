import { useCallback, useEffect, useState } from 'react';
import {
  API_BASE_URL,
  createStudentApi,
  deleteStudentApi,
  fetchStudentsAxios,
  fetchStudentsWithNativeFetch,
  searchStudentsApi,
  updateStudentApi,
} from './services/studentApi';
import { ErrorBanner, LoadingBanner } from './components/StatusBanners';
import StudentCrudForm from './components/StudentCrudForm';

export default function App() {
  const [students, setStudents] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [editingStudent, setEditingStudent] = useState(null);
  const [clientMode, setClientMode] = useState('axios');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  const loadStudents = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const list =
        clientMode === 'fetch'
          ? await fetchStudentsWithNativeFetch()
          : await fetchStudentsAxios();
      setStudents(list);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.message ||
          `Unable to reach ${API_BASE_URL}. Start Spring Boot backend first.`
      );
    } finally {
      setLoading(false);
    }
  }, [clientMode]);

  useEffect(() => {
    loadStudents();
  }, [loadStudents]);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchTerm.trim()) {
      loadStudents();
      return;
    }
    setLoading(true);
    setError('');
    try {
      const results = await searchStudentsApi(searchTerm.trim());
      setStudents(results);
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Search request failed.');
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async (payload) => {
    setLoading(true);
    setError('');
    setNotice('');
    try {
      if (editingStudent) {
        await updateStudentApi(editingStudent.studentId, payload);
        setNotice(`Updated student #${editingStudent.studentId}`);
        setEditingStudent(null);
      } else {
        await createStudentApi(payload);
        setNotice(`Registered "${payload.studentName}"`);
      }
      await loadStudents();
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Save operation failed.');
      setLoading(false);
    }
  };

  const handleDelete = async (student) => {
    setLoading(true);
    setError('');
    try {
      await deleteStudentApi(student.studentId);
      setNotice(`Deleted "${student.studentName}"`);
      await loadStudents();
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Delete operation failed.');
      setLoading(false);
    }
  };

  return (
    <main className="container">
      <header className="hero">
        <span className="pill">Day 22 · Spring Boot REST Integration</span>
        <h1>Student CRUD &amp; Search via Axios / Fetch</h1>
        <p className="muted">Endpoint: <code>{API_BASE_URL}</code></p>
      </header>

      <section className="panel toolbar">
        <form className="row" onSubmit={handleSearch}>
          <input
            type="search"
            placeholder="Search student name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button type="submit" className="primary">Search</button>
          <button
            type="button"
            onClick={() => {
              setSearchTerm('');
              loadStudents();
            }}
          >
            Reset
          </button>
        </form>

        <label className="row">
          <span className="muted">GET Client:</span>
          <select value={clientMode} onChange={(e) => setClientMode(e.target.value)}>
            <option value="axios">Axios</option>
            <option value="fetch">Native fetch()</option>
          </select>
        </label>
      </section>

      {loading && <LoadingBanner />}
      <ErrorBanner message={error} onRetry={loadStudents} />
      {notice && <div className="status-banner success">{notice}</div>}

      <div className="two-col">
        <StudentCrudForm
          editingStudent={editingStudent}
          onSubmit={handleSave}
          onCancelEdit={() => setEditingStudent(null)}
          busy={loading}
        />

        <section className="panel">
          <h2>Student List ({students.length})</h2>
          {students.length === 0 && !loading ? (
            <p className="muted">No student records returned.</p>
          ) : (
            <ul className="list">
              {students.map((s) => (
                <li key={s.studentId} className="row-between">
                  <div>
                    <strong>{s.studentName}</strong> ({s.department})
                    <div className="muted">{s.email} · {s.marks}%</div>
                  </div>
                  <div className="row">
                    <button type="button" onClick={() => setEditingStudent(s)}>Edit</button>
                    <button type="button" className="danger" onClick={() => handleDelete(s)}>Delete</button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </main>
  );
}
