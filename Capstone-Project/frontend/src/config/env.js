const parseBool = (raw, fallback = true) => {
  if (raw === undefined || raw === '') return fallback;
  return String(raw).toLowerCase() === 'true';
};

export const appConfig = {
  apiGatewayUrl: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8090',
  appTitle: import.meta.env.VITE_APP_TITLE || 'Student Management System',
  brandName: import.meta.env.VITE_BRAND_NAME || 'Wipro TalentNext',
  heroLine1: import.meta.env.VITE_HERO_LINE_1 || 'Every student',
  heroLine2: import.meta.env.VITE_HERO_LINE_2 || 'tells a story.',
  heroLead:
    import.meta.env.VITE_HERO_LEAD ||
    'Turn registrations, courses, and marks into something clear across every microservice.',
  heroActionCopy:
    import.meta.env.VITE_HERO_ACTION_COPY ||
    'Capstone Portal powered by Spring Cloud Gateway, Eureka, JWT RBAC, Kafka & Resilience4J.',
  heroCta: import.meta.env.VITE_HERO_CTA || 'Sign In',
  enableCursor: parseBool(import.meta.env.VITE_ENABLE_CURSOR, true),
  logBareUrl:
    import.meta.env.VITE_LOG_BARE_URL || 'https://assets.uberdesigner.ai/easylog/log-bare.webp',
  logMossUrl:
    import.meta.env.VITE_LOG_MOSS_URL || 'https://assets.uberdesigner.ai/easylog/log-moss.webp',
};
