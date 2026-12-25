const TOKEN_KEY = 'wtn_capstone_jwt';
const USER_KEY = 'wtn_capstone_user';

let inMemoryToken = null;
let inMemoryUser = null;

function getSafeStorage() {
  try {
    if (typeof window !== 'undefined' && window.sessionStorage) {
      return window.sessionStorage;
    }
  } catch {
    return null;
  }
  return null;
}

/**
 * Decodes JWT payload safely without external libraries to check expiry.
 */
export function decodeJwtPayload(token) {
  if (!token || typeof token !== 'string') return null;
  const parts = token.split('.');
  if (parts.length !== 3) return null;
  try {
    const base64 = parts[1].replace(/-/g, '+').replace(/_/g, '/');
    const padded = base64.padEnd(base64.length + ((4 - (base64.length % 4)) % 4), '=');
    const json = typeof atob === 'function'
      ? atob(padded)
      : Buffer.from(padded, 'base64').toString('utf8');
    return JSON.parse(json);
  } catch {
    return null;
  }
}

export function isJwtExpired(token, nowSeconds = Math.floor(Date.now() / 1000)) {
  const payload = decodeJwtPayload(token);
  if (!payload) return true;
  if (typeof payload.exp !== 'number') return false;
  return payload.exp <= nowSeconds;
}

export function saveAuthSession(token, user) {
  inMemoryToken = token;
  inMemoryUser = user;
  const storage = getSafeStorage();
  if (storage) {
    storage.setItem(TOKEN_KEY, token);
    storage.setItem(USER_KEY, JSON.stringify(user));
  }
}

export function getAuthToken() {
  if (inMemoryToken) {
    if (isJwtExpired(inMemoryToken)) {
      clearAuthSession();
      return null;
    }
    return inMemoryToken;
  }
  const storage = getSafeStorage();
  if (!storage) return null;
  const stored = storage.getItem(TOKEN_KEY);
  if (!stored || isJwtExpired(stored)) {
    clearAuthSession();
    return null;
  }
  inMemoryToken = stored;
  return stored;
}

export function getAuthUser() {
  if (!getAuthToken()) return null;
  if (inMemoryUser) return inMemoryUser;
  const storage = getSafeStorage();
  if (!storage) return null;
  try {
    const raw = storage.getItem(USER_KEY);
    inMemoryUser = raw ? JSON.parse(raw) : null;
    return inMemoryUser;
  } catch {
    return null;
  }
}

export function clearAuthSession() {
  inMemoryToken = null;
  inMemoryUser = null;
  const storage = getSafeStorage();
  if (storage) {
    storage.removeItem(TOKEN_KEY);
    storage.removeItem(USER_KEY);
  }
}
