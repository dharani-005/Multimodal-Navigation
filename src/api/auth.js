import { api, isNetworkOrOfflineError, MOCK_FALLBACK_ENABLED, delay } from './client';

const DEMO_USERS_KEY = 'wayfarer_mock_users_v1';

function loadMockUsers() {
  try {
    const raw = localStorage.getItem(DEMO_USERS_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    // ignore
  }
  return [
    {
      id: 'usr-demo-01',
      username: 'explorer',
      email: 'explorer@wayfarer.app',
      first_name: 'Ananya',
      last_name: 'Rao',
      bio: 'Heritage architecture enthusiast exploring South India by road.',
      preferred_currency: 'INR',
      home_city: 'Chennai',
      auth_providers: ['password', 'google'],
      google_linked: true,
    },
  ];
}

function saveMockUsers(users) {
  try {
    localStorage.setItem(DEMO_USERS_KEY, JSON.stringify(users));
  } catch {
    // ignore
  }
}

function makeMockAuthResponse(user) {
  return {
    user,
    tokens: {
      access: `mock-jwt-${user.id}-${Date.now()}`,
      refresh: `mock-refresh-${user.id}`,
    },
    _isMock: true,
  };
}

export async function login({ identifier, password }) {
  try {
    const { data } = await api.post('/auth/login/', { identifier, password });
    return data;
  } catch (error) {
    if (!isNetworkOrOfflineError(error) || !MOCK_FALLBACK_ENABLED) throw error;
    await delay(350);
    const users = loadMockUsers();
    const idNorm = (identifier || '').trim().toLowerCase();
    let user = users.find(
      (u) => u.email.toLowerCase() === idNorm || u.username.toLowerCase() === idNorm
    );
    if (!user) {
      user = {
        id: 'usr-demo-01',
        username: idNorm.includes('@') ? idNorm.split('@')[0] : idNorm || 'explorer',
        email: idNorm.includes('@') ? idNorm : `${idNorm || 'explorer'}@wayfarer.app`,
        first_name: 'Ananya',
        last_name: 'Rao',
        bio: 'Heritage traveller (preview account)',
        preferred_currency: 'INR',
        home_city: 'Chennai',
        auth_providers: ['password'],
        google_linked: false,
      };
      saveMockUsers([user, ...users]);
    }
    return makeMockAuthResponse(user);
  }
}

export async function register({ username, email, password, first_name = '', last_name = '' }) {
  try {
    const { data } = await api.post('/auth/register/', {
      username,
      email,
      password,
      first_name,
      last_name,
    });
    return data;
  } catch (error) {
    if (!isNetworkOrOfflineError(error) || !MOCK_FALLBACK_ENABLED) throw error;
    await delay(400);
    const users = loadMockUsers();
    const existing = users.find((u) => u.email.toLowerCase() === email.toLowerCase());
    if (existing) {
      // Simulate same verified email account linking behavior described in PDF 1
      return makeMockAuthResponse(existing);
    }
    const newUser = {
      id: `usr-${Date.now()}`,
      username,
      email,
      first_name,
      last_name,
      bio: '',
      preferred_currency: 'INR',
      home_city: '',
      auth_providers: ['password'],
      google_linked: false,
    };
    saveMockUsers([newUser, ...users]);
    return makeMockAuthResponse(newUser);
  }
}

export async function googleSignIn(idToken, mockProfile = null) {
  try {
    const { data } = await api.post('/auth/google/', { id_token: idToken });
    return data;
  } catch (error) {
    if (!isNetworkOrOfflineError(error) || !MOCK_FALLBACK_ENABLED) throw error;
    await delay(350);
    const users = loadMockUsers();
    const email = mockProfile?.email || 'explorer@wayfarer.app';
    let user = users.find((u) => u.email.toLowerCase() === email.toLowerCase());
    if (user) {
      // Link Google provider to existing account (same verified email = same user ID)
      user = {
        ...user,
        google_linked: true,
        auth_providers: Array.from(new Set([...(user.auth_providers || ['password']), 'google'])),
      };
      saveMockUsers(users.map((u) => (u.id === user.id ? user : u)));
    } else {
      user = {
        id: `usr-${Date.now()}`,
        username: email.split('@')[0],
        email,
        first_name: mockProfile?.first_name || 'Google',
        last_name: mockProfile?.last_name || 'Traveller',
        bio: 'Signed in via Google Identity Services (preview mode)',
        preferred_currency: 'INR',
        home_city: 'Chennai',
        auth_providers: ['google'],
        google_linked: true,
      };
      saveMockUsers([user, ...users]);
    }
    return makeMockAuthResponse(user);
  }
}

export async function getMe() {
  try {
    const { data } = await api.get('/auth/me/');
    return data;
  } catch (error) {
    if (!isNetworkOrOfflineError(error) || !MOCK_FALLBACK_ENABLED) throw error;
    await delay(180);
    const users = loadMockUsers();
    return users[0];
  }
}

export async function updateMe(patch) {
  try {
    const { data } = await api.patch('/auth/me/', patch);
    return data;
  } catch (error) {
    if (!isNetworkOrOfflineError(error) || !MOCK_FALLBACK_ENABLED) throw error;
    await delay(300);
    const users = loadMockUsers();
    const targetEmail = patch.email;
    const idx = Math.max(
      0,
      users.findIndex((u) => u.id === patch.id || (targetEmail && u.email === targetEmail))
    );
    const updated = { ...users[idx], ...patch };
    users[idx] = updated;
    saveMockUsers(users);
    return updated;
  }
}
