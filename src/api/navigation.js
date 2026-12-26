import axios from 'axios';
import { api, isNetworkOrOfflineError, MOCK_FALLBACK_ENABLED, delay } from './client';
import { MOCK_PLACES, buildMockRoutes } from './mockData';

function resolvePlace(ref) {
  if (!ref) return MOCK_PLACES[0];
  if (typeof ref === 'object' && ref.lat != null && ref.lng != null) {
    const matched = MOCK_PLACES.find((p) => p.id === ref.id || p.id === ref.place_id);
    return matched || { ...ref, short_name: ref.short_name || ref.name || 'Selected Point', tips: [] };
  }
  const str = String(ref).toLowerCase();
  return (
    MOCK_PLACES.find(
      (p) =>
        p.id === str ||
        p.short_name.toLowerCase() === str ||
        p.name.toLowerCase().includes(str)
    ) || MOCK_PLACES[0]
  );
}

export async function getRoutes({ origin, destination, travel_mode = 'DRIVE' }) {
  try {
    const { data } = await api.post('/navigation/route/', {
      origin,
      destination,
      travel_mode,
    });
    const routes = Array.isArray(data?.routes)
      ? data.routes
      : data?.route
        ? [data.route]
        : [];
    return { routes, _isMock: false };
  } catch (error) {
    if (!isNetworkOrOfflineError(error) || !MOCK_FALLBACK_ENABLED) throw error;
    await delay(320);
    const originPlace = resolvePlace(origin);
    const destPlace = resolvePlace(destination);
    return {
      routes: buildMockRoutes(originPlace, destPlace, travel_mode),
      _isMock: true,
    };
  }
}

// Optional TIPS_URL support from Heritage Route Planner brief (defaults to route/place tips)
export async function getRouteTips({ placeId, fromId, routeId, fallbackTips = [] }) {
  const tipsUrl = import.meta.env.VITE_TIPS_URL;
  if (tipsUrl) {
    try {
      const { data } = await axios.get(tipsUrl, {
        params: { place: placeId, from: fromId, route: routeId },
        timeout: 8000,
      });
      if (Array.isArray(data?.tips)) {
        return { tips: data.tips, _isMock: false };
      }
    } catch {
      // Gracefully fall back to embedded route tips
    }
  }
  return { tips: fallbackTips, _isMock: true };
}
