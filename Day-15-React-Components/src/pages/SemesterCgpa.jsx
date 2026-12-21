import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { appConfig } from '../config/env';
import { getStudents, updateStudent } from '../services/studentService';
import SemesterCgpaPanel, {
  computeSemesterSummary,
  normalizeEightSemesters,
} from '../components/SemesterCgpaPanel';
import Loading from '../components/Loading';
import ErrorMessage from '../components/ErrorMessage';

export default function SemesterCgpa() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [students, setStudents] = useState([]);
  const [selectedId, setSelectedId] = useState(id || '');
  const [semesterMarks, setSemesterMarks] = useState(() => normalizeEightSemesters());
  const [semesterSgpas, setSemesterSgpas] = useState(() => normalizeEightSemesters());
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  useEffect(() => {
    const loadStudents = async () => {
      setLoading(true);
      setError('');
      try {
        const page = await getStudents(0, appConfig.defaultPageSize, 'studentId', 'asc');
        const list = page?.content || [];
        setStudents(list);
        if (list.length > 0) {
          const initial =
            (id && list.find((s) => String(s.studentId) === String(id))) || list[0];
          setSelectedId(String(initial.studentId));
          setSemesterMarks(normalizeEightSemesters(initial.semesterMarks));
          setSemesterSgpas(normalizeEightSemesters(initial.semesterSgpas));
        }
      } catch (err) {
        setError(err.response?.data?.message || 'Unable to load student records.');
      } finally {
        setLoading(false);
      }
    };
    loadStudents();
  }, [id]);

  const activeStudent = students.find((s) => String(s.studentId) === String(selectedId)) || null;

  const handleSelectStudent = (nextId) => {
    setSelectedId(nextId);
    setNotice('');
    setError('');
    setErrors({});
    const target = students.find((s) => String(s.studentId) === String(nextId));
    setSemesterMarks(normalizeEightSemesters(target?.semesterMarks));
    setSemesterSgpas(normalizeEightSemesters(target?.semesterSgpas));
    navigate(`/cgpa/${nextId}`, { replace: true });
  };

  const handleSemesterMarksChange = (index, value) => {
    setSemesterMarks((prev) => {
      const next = [...prev];
      next[index] = value;
      return next;
    });
    setSemesterSgpas((prev) => {
      const next = [...prev];
      if (value === '') {
        next[index] = '';
      } else {
        const num = Number(value);
        if (!Number.isNaN(num)) {
          next[index] = (Math.min(100, Math.max(0, num)) / 10).toFixed(2);
        }
      }
      return next;
    });
  };

  const handleSemesterSgpaChange = (index, value) => {
    setSemesterSgpas((prev) => {
      const next = [...prev];
      next[index] = value;
      return next;
    });
  };

  const handleAutoFill = () => {
    if (!activeStudent) return;
    const baseMarks = String(activeStudent.marks ?? 0);
    const baseSgpa = (Number(activeStudent.marks ?? 0) / 10).toFixed(2);
    setSemesterMarks(Array(8).fill(baseMarks));
    setSemesterSgpas(Array(8).fill(baseSgpa));
  };

  const handleClear = () => {
    setSemesterMarks(normalizeEightSemesters());
    setSemesterSgpas(normalizeEightSemesters());
    setErrors({});
  };

  const validate = () => {
    const nextErrors = {};
    for (let i = 0; i < 8; i += 1) {
      const mRaw = semesterMarks[i];
      const sRaw = semesterSgpas[i];
      if (mRaw !== '' || sRaw !== '') {
        const mNum = Number(mRaw);
        const sNum = Number(sRaw);
        if (
          mRaw === '' ||
          Number.isNaN(mNum) ||
          !Number.isInteger(mNum) ||
          mNum < appConfig.minMarks ||
          mNum > appConfig.maxMarks
        ) {
          nextErrors[`sem-${i}`] = `Sem ${i + 1} marks must be an integer (${appConfig.minMarks}-${appConfig.maxMarks}).`;
        } else if (sRaw === '' || Number.isNaN(sNum) || sNum < 0 || sNum > 10) {
          nextErrors[`sem-${i}`] = `Sem ${i + 1} SGPA must be between 0.00 and 10.00.`;
        }
      }
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSave = async () => {
    if (!activeStudent || !validate()) return;
    setSaving(true);
    setError('');
    setNotice('');

    const filledMarks = [];
    const filledSgpas = [];
    for (let i = 0; i < 8; i += 1) {
      if (semesterMarks[i] !== '' && semesterSgpas[i] !== '') {
        filledMarks.push(Number(semesterMarks[i]));
        filledSgpas.push(Number(semesterSgpas[i]));
      }
    }

    const summary = computeSemesterSummary(semesterMarks, semesterSgpas, activeStudent.marks);

    try {
      const updated = await updateStudent(activeStudent.studentId, {
        studentName: activeStudent.studentName,
        department: activeStudent.department,
        email: activeStudent.email,
        marks: filledMarks.length > 0 ? summary.averageMarks : activeStudent.marks,
        semesterMarks: filledMarks,
        semesterSgpas: filledSgpas,
        totalCgpa: summary.totalCgpa,
      });

      setStudents((prev) =>
        prev.map((s) => (s.studentId === updated.studentId ? updated : s))
      );
      setNotice(
        `Saved ${filledMarks.length}/8 semesters for ${updated.studentName} — Total CGPA: ${Number(updated.totalCgpa).toFixed(2)}`
      );
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save semester marks & CGPA.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <Loading message="Loading 8-semester CGPA tracker..." />;

  return (
    <div>
      <div className="page-hero">
        <div>
          <h2 className="page-title">
            <em>8-Semester</em> marks &amp; CGPA.
          </h2>
          <p className="page-subtitle">
            Track semester-wise marks (Sem 1 to Sem 8), SGPA, and total CGPA for any student.
          </p>
        </div>
        <Link to="/students" className="btn btn-secondary">
          ← Back to Students
        </Link>
      </div>

      {notice && <div className="alert alert-success">{notice}</div>}
      <ErrorMessage message={error} />

      {!students.length ? (
        <div className="card">
          <p style={{ color: 'rgba(255,255,255,0.85)' }}>
            No students found yet. Register a student first to track 8-semester CGPA.
          </p>
        </div>
      ) : (
        <div className="card">
          <div className="cgpa-toolbar">
            <div style={{ flex: '1 1 280px' }}>
              <label htmlFor="cgpa-student-select" className="card-label" style={{ display: 'block' }}>
                Select Student
              </label>
              <select
                id="cgpa-student-select"
                className="select"
                style={{ width: '100%' }}
                value={selectedId}
                onChange={(e) => handleSelectStudent(e.target.value)}
              >
                {students.map((s) => (
                  <option key={s.studentId} value={s.studentId}>
                    #{s.studentId} — {s.studentName} ({s.department}) · Marks {s.marks}%
                  </option>
                ))}
              </select>
            </div>

            {activeStudent && (
              <div style={{ display: 'flex', gap: '10px', alignItems: 'center', flexWrap: 'wrap' }}>
                <span className="badge-dept">{activeStudent.department}</span>
                <span style={{ fontSize: '13px', color: 'rgba(255,255,255,0.78)' }}>
                  {activeStudent.email}
                </span>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={handleSave}
                  disabled={saving}
                >
                  {saving ? 'Saving...' : 'Save 8-Semester CGPA'}
                </button>
              </div>
            )}
          </div>

          {activeStudent && (
            <SemesterCgpaPanel
              semesterMarks={semesterMarks}
              semesterSgpas={semesterSgpas}
              fallbackMarks={activeStudent.marks}
              editable
              onSemesterMarksChange={handleSemesterMarksChange}
              onSemesterSgpaChange={handleSemesterSgpaChange}
              onAutoFillFromOverall={handleAutoFill}
              onClearSemesters={handleClear}
              errors={errors}
            />
          )}
        </div>
      )}
    </div>
  );
}
