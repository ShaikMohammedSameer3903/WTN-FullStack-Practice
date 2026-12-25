import { BrowserRouter, Navigate, Outlet, Route, Routes } from 'react-router-dom';
import Cursor from './components/Cursor';
import Footer from './components/Footer';
import Header from './components/Header';
import ProtectedRoute from './components/ProtectedRoute';
import Sidebar from './components/Sidebar';
import { AuthProvider, useAuth } from './context/AuthContext';
import CourseManagementPage from './pages/CourseManagementPage';
import LoginPage from './pages/LoginPage';
import MarksManagementPage from './pages/MarksManagementPage';
import StudentDashboardPage from './pages/StudentDashboardPage';
import StudentRegistrationPage from './pages/StudentRegistrationPage';

function AppLayout() {
  return (
    <div className="app-layout">
      <Sidebar />
      <div className="main-area">
        <Header />
        <main className="content">
          <Outlet />
        </main>
        <Footer />
      </div>
    </div>
  );
}

function HomeRedirect() {
  const { isAuthenticated } = useAuth();
  return <Navigate to={isAuthenticated ? '/dashboard' : '/login'} replace />;
}

export default function App() {
  return (
    <AuthProvider>
      <Cursor />
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route element={<ProtectedRoute />}>
            <Route element={<AppLayout />}>
              <Route path="/dashboard" element={<StudentDashboardPage />} />
              <Route path="/courses" element={<CourseManagementPage />} />
              <Route path="/marks" element={<MarksManagementPage />} />
              <Route element={<ProtectedRoute allowedRoles={['ROLE_ADMIN', 'ROLE_FACULTY']} />}>
                <Route path="/register-student" element={<StudentRegistrationPage />} />
              </Route>
            </Route>
          </Route>
          <Route path="*" element={<HomeRedirect />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
