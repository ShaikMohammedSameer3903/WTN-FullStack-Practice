import { appConfig } from '../config/env';

export default function Footer({ note = 'Day 15 · React Functional Components & Composition' }) {
  return (
    <footer className="app-footer">
      <span>
        © {new Date().getFullYear()} {appConfig.brandName} · {appConfig.appTitle}
      </span>
      <span className="app-footer-note">{note}</span>
    </footer>
  );
}
