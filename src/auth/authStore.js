// Token storage: keeps access token primarily in memory (matching PDF 1 security note),
// with optional sessionStorage mirror so page reloads keep dev sessions intact.
// In production, prefer HttpOnly SameSite refresh cookies from Django.

const USER_KEY = 'wayfarer_dev_user';
const TOKEN_KEY = 'wayfarer_dev_access_token';

let accessToken = null;
let currentUser = null;
const listeners = new Set();

function hydrate() {
  try {
    const rawUser = sessionStorage.getItem(USER_KEY);
    const rawToken = sessionStorage.getItem(TOKEN_KEY);
    if (rawUser) currentUser = JSON.parse(rawUser);
    if (rawToken) accessToken = rawToken;
  } catch {
    // Ignore storage errors (private browsing, etc.)
  }
}

hydrate();

function notify() {
  listeners.forEach((fn) => {
    try {
      fn({ user: currentUser, accessToken });
    } catch {
      // Ignore subscriber errors
    }
  });
}

export const authStore = {
  getAccessToken() {
    return accessToken;
  },
  setAccessToken(token) {
    accessToken = token || null;
    try {
      if (accessToken) {
        sessionStorage.setItem(TOKEN_KEY, accessToken);
      } else {
        sessionStorage.removeItem(TOKEN_KEY);
      }
    } catch {
      // Ignore
    }
    notify();
  },
  getUser() {
    return currentUser;
  },
  setUser(user) {
    currentUser = user || null;
    try {
      if (currentUser) {
        sessionStorage.setItem(USER_KEY, JSON.stringify(currentUser));
      } else {
        sessionStorage.removeItem(USER_KEY);
      }
    } catch {
      // Ignore
    }
    notify();
  },
  clear() {
    accessToken = null;
    currentUser = null;
    try {
      sessionStorage.removeItem(USER_KEY);
      sessionStorage.removeItem(TOKEN_KEY);
    } catch {
      // Ignore
    }
    notify();
  },
  subscribe(listener) {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },
};
