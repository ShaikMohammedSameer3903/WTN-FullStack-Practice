import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useStudents } from '../hooks/useStudents';
import { getStudentsByMarksGreaterThan } from '../services/studentService';
import SearchBar from '../components/SearchBar';
import StudentTable from '../components/StudentTable';
import Loading from '../components/Loading';
import ErrorMessage from '../components/ErrorMessage';

export default function Students() {
  const {
    students,
    loading,
    error,
    fetchStudents,
    handleSearch,
    handleDepartmentFilter,
    removeStudent,
  } = useStudents();

  const [searchTerm, setSearchTerm] = useState('');
  const [department, setDepartment] = useState('ALL');
  const [topScorersOnly, setTopScorersOnly] = useState(false);
  const [topScorers, setTopScorers] = useState(null);
  const [notice, setNotice] = useState('');
  const [actionError, setActionError] = useState('');

  const onDepartmentChange = (dept) => {
    setActionError('');
    setTopScorersOnly(false);
    setTopScorers(null);
    setDepartment(dept);
    setSearchTerm('');
    handleDepartmentFilter(dept);
  };

  const onSearchSubmit = (term) => {
    setActionError('');
    setTopScorersOnly(false);
    setTopScorers(null);
    handleSearch(term);
  };

  const onToggleTopScorers = async () => {
    setActionError('');
    if (topScorersOnly) {
      setTopScorersOnly(false);
      setTopScorers(null);
      return;
    }
    try {
      const data = await getStudentsByMarksGreaterThan(85);
      setTopScorers(data);
      setTopScorersOnly(true);
    } catch (err) {
      setActionError(err.response?.data?.message || 'Failed to load top scorers.');
    }
  };

  const onReset = () => {
    setActionError('');
    setSearchTerm('');
    setDepartment('ALL');
    setTopScorersOnly(false);
    setTopScorers(null);
    fetchStudents();
  };

  const onDelete = async (id, name) => {
    if (!window.confirm(`Are you sure you want to delete "${name}"?`)) return;
    setActionError('');
    try {
      await removeStudent(id);
      if (topScorers) {
        setTopScorers((prev) => prev.filter((s) => s.studentId !== id));
      }
      setNotice(`Deleted student "${name}".`);
      setTimeout(() => setNotice(''), 3000);
    } catch (err) {
      setActionError(err.response?.data?.message || `Failed to delete student "${name}".`);
    }
  };

  const visibleStudents = topScorersOnly && topScorers ? topScorers : students;

  return (
    <div>
      <div className="page-hero">
        <div>
          <h2 className="page-title">
            <em>Student</em> directory.
          </h2>
          <p className="page-subtitle">
            Search by name, filter by department, or highlight top scorers (&gt; 85%).
          </p>
        </div>
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <button
            type="button"
            className={`btn ${topScorersOnly ? 'btn-primary' : 'btn-secondary'}`}
            onClick={onToggleTopScorers}
          >
            {topScorersOnly ? 'Showing Marks > 85%' : 'Marks > 85%'}
          </button>
          <Link to="/add" className="btn btn-primary">
            + Register Student
          </Link>
        </div>
      </div>

      <SearchBar
        searchTerm={searchTerm}
        onSearchTermChange={setSearchTerm}
        onSearchSubmit={onSearchSubmit}
        department={department}
        onDepartmentChange={onDepartmentChange}
        onReset={onReset}
      />

      {notice && <div className="alert alert-success">{notice}</div>}
      <ErrorMessage message={actionError || error} />

      {loading ? (
        <Loading message="Loading students..." />
      ) : (
        <StudentTable students={visibleStudents} onDelete={onDelete} />
      )}
    </div>
  );
}
