import Welcome from './components/Welcome';
import './App.css';

const currentStudent = {
  name: 'Aarav Sharma',
  rollNumber: 'WTN-2026-101',
  department: 'Computer Science & Engineering (CSE)',
  batch: 'Full Stack Java + React',
  email: 'aarav.sharma@wiprotn.edu',
};

const setupChecklist = [
  { file: 'package.json', role: 'Declares React dependencies and Vite npm scripts (dev, build, preview).' },
  { file: 'index.html', role: 'Single HTML shell with <div id="root"></div> and /src/main.jsx module entry.' },
  { file: 'public/', role: 'Static assets served directly at / without bundling (e.g., /logo.svg).' },
  { file: 'src/main.jsx', role: 'Mounts <App /> into #root inside React.StrictMode using createRoot.' },
  { file: 'src/App.jsx', role: 'Root React component composing the Welcome component and project guide.' },
];

export default function App() {
  return (
    <main className="page-shell">
      <Welcome student={currentStudent} />

      <section className="guide-card">
        <h2>Vite Project Structure Guide</h2>
        <ul className="guide-list">
          {setupChecklist.map((item) => (
            <li key={item.file}>
              <code>{item.file}</code>
              <span>{item.role}</span>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
