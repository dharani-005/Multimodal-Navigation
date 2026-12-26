import { api, isNetworkOrOfflineError, MOCK_FALLBACK_ENABLED, delay } from './client';
import { MOCK_PLACES, haversineKm } from './mockData';

function normalizePlace(p) {
  if (!p) return null;
  const id = p.id || p.place_id || String(p.name || 'place').toLowerCase().replace(/\s+/g, '-');
  return {
    ...p,
    id,
    place_id: p.place_id || id,
    short_name: p.short_name || p.city || p.name,
    rating: Number(p.rating ?? 4.5),
    review_count: Number(p.review_count ?? 0),
    best_months: p.best_months || 'bbooxxxooobb',
    time_needed_mins: Number(p.time_needed_mins ?? 180),
    tips: Array.isArray(p.tips) ? p.tips : [],
    highlights: Array.isArray(p.highlights) ? p.highlights : [],
    keywords: Array.isArray(p.keywords) ? p.keywords : [],
  };
}

export async function getFeaturedPlaces() {
  try {
    const { data } = await api.get('/places/featured/');
    const list = Array.isArray(data) ? data : data?.results || [];
    return { results: list.map(normalizePlace), _isMock: false };
  } catch (error) {
    if (!isNetworkOrOfflineError(error) || !MOCK_FALLBACK_ENABLED) throw error;
    await delay(200);
    return { results: MOCK_PLACES, _isMock: true };
  }
}

export async function searchPlaces({ q = '', lat, lng, category } = {}) {
  try {
    const params = {};
    if (q) params.q = q;
    if (lat != null) params.lat = lat;
    if (lng != null) params.lng = lng;
    if (category && category !== 'All') params.category = category;
    const { data } = await api.get('/places/search/', { params });
    const list = Array.isArray(data) ? data : data?.results || [];
    return { results: list.map(normalizePlace), _isMock: false };
  } catch (error) {
    if (!isNetworkOrOfflineError(error) || !MOCK_FALLBACK_ENABLED) throw error;
    await delay(220);
    const term = q.trim().toLowerCase();
    let results = MOCK_PLACES.filter((p) => {
      if (category && category !== 'All' && p.category !== category) return false;
      if (!term) return true;
      return (
        p.name.toLowerCase().includes(term) ||
        p.short_name.toLowerCase().includes(term) ||
        p.city.toLowerCase().includes(term) ||
        p.category.toLowerCase().includes(term) ||
        p.keywords.some((k) => k.toLowerCase().includes(term))
      );
    });
    if (lat != null && lng != null) {
      results = [...results].sort(
        (a, b) => haversineKm(lat, lng, a.lat, a.lng) - haversineKm(lat, lng, b.lat, b.lng)
      );
    }
    return { results, _isMock: true };
  }
}

export async function getPlaceDetails(placeId) {
  try {
    const { data } = await api.get(`/places/${encodeURIComponent(placeId)}/`);
    return { place: normalizePlace(data?.place || data), _isMock: false };
  } catch (error) {
    if (!isNetworkOrOfflineError(error) || !MOCK_FALLBACK_ENABLED) throw error;
    await delay(180);
    const found = MOCK_PLACES.find((p) => p.id === placeId || p.place_id === placeId);
    if (!found) {
      const notFound = new Error('Place not found');
      notFound.response = { status: 404, data: { code: 'not_found', message: 'Place not found' } };
      throw notFound;
    }
    return { place: found, _isMock: true };
  }
}

export async function getNearbyPlaces({ lat, lng, place_id } = {}) {
  try {
    const params = {};
    if (lat != null) params.lat = lat;
    if (lng != null) params.lng = lng;
    if (place_id) params.place_id = place_id;
    const { data } = await api.get('/places/nearby/', { params });
    const list = Array.isArray(data) ? data : data?.results || [];
    return { results: list.map(normalizePlace), _isMock: false };
  } catch (error) {
    if (!isNetworkOrOfflineError(error) || !MOCK_FALLBACK_ENABLED) throw error;
    await delay(200);
    let origin = MOCK_PLACES[0];
    if (place_id) {
      origin = MOCK_PLACES.find((p) => p.id === place_id) || origin;
    } else if (lat != null && lng != null) {
      origin = { lat, lng, id: '__gps__' };
    }
    const sorted = MOCK_PLACES.filter((p) => p.id !== origin.id)
      .map((p) => ({
        ...p,
        distance_km: Math.round(haversineKm(origin.lat, origin.lng, p.lat, p.lng)),
      }))
      .sort((a, b) => a.distance_km - b.distance_km);
    return { results: sorted.slice(0, 4), _isMock: true };
  }
}
