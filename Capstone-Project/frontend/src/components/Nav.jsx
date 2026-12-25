import { forwardRef } from 'react';
import { appConfig } from '../config/env';
import styles from './Nav.module.css';

const NAV_LINKS = ['Main', 'Students', 'Courses', 'Marks', 'Eureka', 'Swagger'];

const Nav = forwardRef(function Nav({ onOpenSignIn }, ref) {
  const handleLinkClick = (e, label) => {
    e.preventDefault();
    if (label === 'Swagger') {
      window.open('http://localhost:8081/swagger-ui.html', '_blank', 'noopener,noreferrer');
      return;
    }
    if (label === 'Eureka') {
      window.open('http://localhost:8761', '_blank', 'noopener,noreferrer');
      return;
    }
    onOpenSignIn();
  };

  return (
    <header ref={ref} className={styles.nav}>
      <a href="#top" className={styles.brand} onClick={(e) => handleLinkClick(e, 'Main')}>
        {appConfig.brandName}
      </a>

      <nav className={styles.pill} aria-label="Primary">
        {NAV_LINKS.map((item) => (
          <a
            key={item}
            href={`#${item.toLowerCase()}`}
            className={styles.link}
            onClick={(e) => handleLinkClick(e, item)}
          >
            {item}
          </a>
        ))}
      </nav>

      <button type="button" className={styles.menuBtn} onClick={onOpenSignIn}>
        Sign In
      </button>
    </header>
  );
});

export default Nav;
