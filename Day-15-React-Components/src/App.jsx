import { useEffect, useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { appConfig } from './config/env';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Cursor from './components/Cursor';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Footer from './components/Footer';
import StudentList from './components/StudentList';
import StudentDetails from './components/StudentDetails';
import { SAMPLE_STUDENTS } from './data/sampleStudents';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Students from './pages/Students';
import AddStudent from './pages/AddStudent';
import EditStudent from './pages/EditStudent';
import SemesterCgpa from './pages/SemesterCgpa';

export function Day15ComponentsView({ standalone = false }) {
  const [selectedStudent, setSelectedStudent] = useState(SAMPLE_STUDENTS[0]);

  const body = (
    <div>
      <div className="page-hero">
        <div>
          <h2 className="page-title">
            <em>Component</em> composition.
          </h2>
          <p className="page-subtitle">
            Composing Header, StudentList, reusable StudentCard (5 student records), StudentDetails, and Footer.
          </p>
        </div>
      </div>

      <StudentList
        students={SAMPLE_STUDENTS}
        selectedStudentId={selectedStudent?.studentId}
        onSelectStudent={setSelectedStudent}
      />

      <StudentDetails student={selectedStudent} />
    </div>
  );

  if (!standalone) {
    return body;
  }

  return (
    <div className="app-layout">
      <div className="main-area">
        <Header />
        <main className="content">{body}</main>
        <Footer />
      </div>
    </div>
  );
}

function DashboardLayout() {
  return (
    <div className="app-layout">
      <Sidebar />
      <div className="main-area">
        <Header />
        <main className="content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/students" element={<Students />} />
            <Route path="/cgpa" element={<SemesterCgpa />} />
            <Route path="/cgpa/:id" element={<SemesterCgpa />} />
            <Route path="/add" element={<AddStudent />} />
            <Route path="/edit/:id" element={<EditStudent />} />
            <Route path="/components" element={<Day15ComponentsView />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </div>
  );
}

export default function App() {
  useEffect(() => {
    document.title = `${appConfig.appTitle} — ${appConfig.heroLine1} ${appConfig.heroLine2}`;
  }, []);

  return (
    <AuthProvider>
      <Cursor />
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/showcase" element={<Day15ComponentsView standalone />} />
        <Route
          path="/*"
          element={
            <ProtectedRoute>
              <DashboardLayout />
            </ProtectedRoute>
          }
        />
      </Routes>
    </AuthProvider>
  );
}
