const parseDepartments = (raw) =>
  (raw || 'CSE,ECE,IT,EEE,MECH,CIVIL')
    .split(',')
    .map((d) => d.trim())
    .filter(Boolean);

const parseBool = (raw, fallback = true) => {
  if (raw === undefined || raw === '') return fallback;
  return String(raw).toLowerCase() === 'true';
};

export const appConfig = {
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8082/api/students',
  authApiUrl: import.meta.env.VITE_AUTH_API_URL || 'http://localhost:8082/api/auth',
  appTitle: import.meta.env.VITE_APP_TITLE || 'Student Management System',
  brandName: import.meta.env.VITE_BRAND_NAME || 'Wipro TalentNext',
  heroLine1: import.meta.env.VITE_HERO_LINE_1 || 'Every student',
  heroLine2: import.meta.env.VITE_HERO_LINE_2 || 'tells a story.',
  heroLead:
    import.meta.env.VITE_HERO_LEAD ||
    'Turn registrations, department records, and marks into something clear and measurable.',
  heroActionCopy:
    import.meta.env.VITE_HERO_ACTION_COPY ||
    'StudentMS tracks every learner from enrollment to graduation — backed live by Spring Boot & MySQL.',
  heroCta: import.meta.env.VITE_HERO_CTA || 'Sign In',
  enableCursor: parseBool(import.meta.env.VITE_ENABLE_CURSOR, true),
  logBareUrl:
    import.meta.env.VITE_LOG_BARE_URL || 'https://assets.uberdesigner.ai/easylog/log-bare.webp',
  logMossUrl:
    import.meta.env.VITE_LOG_MOSS_URL || 'https://assets.uberdesigner.ai/easylog/log-moss.webp',
  demoUsername: import.meta.env.VITE_DEMO_USERNAME || 'admin',
  demoPassword: import.meta.env.VITE_DEMO_PASSWORD || 'shaik',
  departments: parseDepartments(import.meta.env.VITE_DEPARTMENTS),
  defaultPageSize: Number(import.meta.env.VITE_DEFAULT_PAGE_SIZE) || 100,
  minMarks: Number(import.meta.env.VITE_MIN_MARKS ?? 0),
  maxMarks: Number(import.meta.env.VITE_MAX_MARKS ?? 100),
};
