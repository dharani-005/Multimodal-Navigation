import { api, isNetworkOrOfflineError, MOCK_FALLBACK_ENABLED, delay } from './client';
import { MOCK_PLACES } from './mockData';

function generateMockReply(message) {
  const q = message.toLowerCase();
  if (q.includes('hill') || q.includes('ooty') || q.includes('kod') || q.includes('cool') || q.includes('nature') || q.includes('waterfall')) {
    return {
      reply:
        'For cool weather, mist-covered lakes, and tea estates, **Ooty** and **Kodaikanal** are your strongest picks. Between **March and May** or **October to December**, visibility is sharpest before noon. If you are driving up from the plains, plan an early start to clear the ghat hairpins comfortably.',
      places: [MOCK_PLACES.find((p) => p.id === 'ooty'), MOCK_PLACES.find((p) => p.id === 'kod')].filter(Boolean),
    };
  }
  if (q.includes('beach') || q.includes('coast') || q.includes('sea') || q.includes('sunrise') || q.includes('island')) {
    return {
      reply:
        'A coastal loop linking **Mahabalipuram**, **Rameswaram**, and **Kanyakumari** balances carved granite sanctuaries with dramatic sea bridges and sunrise views. October through February offers the calmest winds and pleasant afternoon light.',
      places: [
        MOCK_PLACES.find((p) => p.id === 'mah'),
        MOCK_PLACES.find((p) => p.id === 'ram'),
        MOCK_PLACES.find((p) => p.id === 'kan'),
      ].filter(Boolean),
    };
  }
  if (q.includes('temple') || q.includes('heritage') || q.includes('unesco') || q.includes('history') || q.includes('weekend')) {
    return {
      reply:
        'For a heritage-rich weekend, pair **Thanjavur’s Brihadeeswarar Temple** with **Madurai’s Meenakshi Amman Temple**—roughly a 3.5-hour drive apart. Visit courtyards either before 8:30 AM or after 4:30 PM to catch warm sandstone light and skip midday granite heat.',
      places: [
        MOCK_PLACES.find((p) => p.id === 'than'),
        MOCK_PLACES.find((p) => p.id === 'mad'),
        MOCK_PLACES.find((p) => p.id === 'chen'),
      ].filter(Boolean),
    };
  }
  return {
    reply:
      'I can help plan routes, pick the best travel months, compare stops, or draft a budget-aware itinerary. Here are three popular starting points—tap any card to inspect hours, route options, or jump straight into the Trip Planner.',
    places: [
      MOCK_PLACES.find((p) => p.id === 'mah'),
      MOCK_PLACES.find((p) => p.id === 'than'),
      MOCK_PLACES.find((p) => p.id === 'ooty'),
    ].filter(Boolean),
  };
}

export async function sendAssistantMessage({ message, history = [] }) {
  try {
    const { data } = await api.post('/assistant/chat/', { message, history });
    return {
      reply: data?.reply || data?.message || 'Here is what I found for you.',
      places: Array.isArray(data?.places) ? data.places : [],
      _isMock: false,
    };
  } catch (error) {
    if (!isNetworkOrOfflineError(error) || !MOCK_FALLBACK_ENABLED) throw error;
    await delay(550);
    return { ...generateMockReply(message), _isMock: true };
  }
}
