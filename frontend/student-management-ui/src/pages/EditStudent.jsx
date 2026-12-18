import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { getStudentById, updateStudent } from '../services/studentService';
import StudentForm from '../components/StudentForm';
import Loading from '../components/Loading';
import ErrorMessage from '../components/ErrorMessage';

export default function EditStudent() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [serverError, setServerError] = useState('');

  useEffect(() => {
    const load = async () => {
      try {
        const data = await getStudentById(id);
        setStudent(data);
      } catch (err) {
        setLoadError(err.response?.data?.message || 'Could not load student details.');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id]);

  const handleUpdate = async (payload) => {
    setServerError('');
    try {
      await updateStudent(id, payload);
      navigate('/students');
    } catch (err) {
      setServerError(err.response?.data?.message || 'Failed to update student.');
    }
  };

  if (loading) return <Loading message="Loading student details..." />;
  if (loadError) return <ErrorMessage message={loadError} />;

  return (
    <div>
      <div className="page-hero">
        <div>
          <h2 className="page-title">
            <em>Edit</em> student #{id}.
          </h2>
          <p className="page-subtitle">
            Update academic details and save directly via PUT /api/students/{id}.
          </p>
        </div>
        <Link to="/students" className="btn btn-secondary">
          ← Back to Students
        </Link>
      </div>

      <div className="form-shell">
        <StudentForm
          initialData={student}
          onSubmit={handleUpdate}
          submitLabel="Save Changes"
          serverError={serverError}
        />

        <div className="card">
          <div className="card-label">Editing Record</div>
          <p style={{ fontSize: '14px', color: 'rgba(255,255,255,0.85)', marginTop: '8px' }}>
            Currently modifying <strong>{student?.studentName}</strong> ({student?.department}).
          </p>
        </div>
      </div>
    </div>
  );
}
