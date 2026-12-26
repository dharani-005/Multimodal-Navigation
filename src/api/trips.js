import { api, isNetworkOrOfflineError, MOCK_FALLBACK_ENABLED, delay } from './client';
import { MOCK_TRIPS_SEED, buildMockItinerary } from './mockData';

const MOCK_TRIPS_KEY = 'wayfarer_mock_trips_v1';

function loadMockTrips() {
  try {
    const raw = localStorage.getItem(MOCK_TRIPS_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    // ignore
  }
  return [...MOCK_TRIPS_SEED];
}

function saveMockTrips(trips) {
  try {
    localStorage.setItem(MOCK_TRIPS_KEY, JSON.stringify(trips));
  } catch {
    // ignore
  }
}

export async function generateTrip(payload) {
  try {
    const { data } = await api.post('/trips/generate/', payload);
    return { trip: data?.trip || data, _isMock: false };
  } catch (error) {
    if (!isNetworkOrOfflineError(error) || !MOCK_FALLBACK_ENABLED) throw error;
    await delay(700);
    const trip = buildMockItinerary(payload);
    const trips = loadMockTrips();
    saveMockTrips([trip, ...trips]);
    return { trip, _isMock: true };
  }
}

export async function listTrips() {
  try {
    const { data } = await api.get('/trips/');
    const results = Array.isArray(data) ? data : data?.results || [];
    return { results, _isMock: false };
  } catch (error) {
    if (!isNetworkOrOfflineError(error) || !MOCK_FALLBACK_ENABLED) throw error;
    await delay(220);
    return { results: loadMockTrips(), _isMock: true };
  }
}

export async function getTrip(tripId) {
  try {
    const { data } = await api.get(`/trips/${encodeURIComponent(tripId)}/`);
    return { trip: data?.trip || data, _isMock: false };
  } catch (error) {
    if (!isNetworkOrOfflineError(error) || !MOCK_FALLBACK_ENABLED) throw error;
    await delay(180);
    const trip = loadMockTrips().find((t) => String(t.id) === String(tripId));
    if (!trip) {
      const notFound = new Error('Trip not found');
      notFound.response = { status: 404, data: { code: 'not_found', message: 'Trip not found' } };
      throw notFound;
    }
    return { trip, _isMock: true };
  }
}

export async function updateTrip(tripId, patch) {
  try {
    const { data } = await api.patch(`/trips/${encodeURIComponent(tripId)}/`, patch);
    return { trip: data?.trip || data, _isMock: false };
  } catch (error) {
    if (!isNetworkOrOfflineError(error) || !MOCK_FALLBACK_ENABLED) throw error;
    await delay(250);
    const trips = loadMockTrips();
    const updatedList = trips.map((t) => (String(t.id) === String(tripId) ? { ...t, ...patch } : t));
    saveMockTrips(updatedList);
    const updated = updatedList.find((t) => String(t.id) === String(tripId));
    return { trip: updated, _isMock: true };
  }
}

export async function deleteTrip(tripId) {
  try {
    await api.delete(`/trips/${encodeURIComponent(tripId)}/`);
    return { deleted: true, _isMock: false };
  } catch (error) {
    if (!isNetworkOrOfflineError(error) || !MOCK_FALLBACK_ENABLED) throw error;
    await delay(220);
    const trips = loadMockTrips().filter((t) => String(t.id) !== String(tripId));
    saveMockTrips(trips);
    return { deleted: true, _isMock: true };
  }
}
