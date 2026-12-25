import { NavLink } from 'react-router-dom';
import { appConfig } from '../config/env';
import { useAuth } from '../context/AuthContext';
import { hasRole } from '../utils/validators';

export default function Sidebar() {
  const { user } = useAuth();
  const canRegister = hasRole(user, ['ROLE_ADMIN', 'ROLE_FACULTY']);

  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        {appConfig.brandName}
        <span className="sidebar-sub">Capstone Portal</span>
      </div>
      <NavLink to="/dashboard" className="sidebar-link">
        Dashboard
      </NavLink>
      <NavLink to="/courses" className="sidebar-link">
        Courses
      </NavLink>
      <NavLink to="/marks" className="sidebar-link">
        Marks &amp; Events
      </NavLink>
      {canRegister && (
        <NavLink to="/register-student" className="sidebar-link">
          Register Student
        </NavLink>
      )}
      <div className="sidebar-footer">
        <span>Gateway: :8090</span>
        <span>Eureka · Kafka · Resilience4J</span>
      </div>
    </aside>
  );
}
