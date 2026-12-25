import { appConfig } from '../config/env';

export default function Footer({
  note = 'Capstone · Spring Cloud Gateway + Eureka + Kafka + Resilience4J + JWT RBAC',
}) {
  return (
    <footer className="app-footer">
      <span>
        © {new Date().getFullYear()} {appConfig.brandName} · {appConfig.appTitle}
      </span>
      <span className="app-footer-note">{note}</span>
    </footer>
  );
}
