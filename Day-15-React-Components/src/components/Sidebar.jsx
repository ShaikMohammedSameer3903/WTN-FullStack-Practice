import { NavLink } from 'react-router-dom';
import { appConfig } from '../config/env';

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        {appConfig.brandName}
        <span className="sidebar-sub">Student Portal</span>
      </div>
      <NavLink to="/" end className="sidebar-link">
        Dashboard
      </NavLink>
      <NavLink to="/students" className="sidebar-link">
        Students
      </NavLink>
      <NavLink to="/cgpa" className="sidebar-link">
        Marks &amp; CGPA
      </NavLink>
      <NavLink to="/add" className="sidebar-link">
        Add Student
      </NavLink>
      <NavLink to="/components" className="sidebar-link">
        Component Showcase
      </NavLink>
    </aside>
  );
}
