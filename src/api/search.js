import { api, isNetworkOrOfflineError, MOCK_FALLBACK_ENABLED, delay } from './client';
import { MOCK_PLACES } from './mockData';

// Image-search uses landmark & label recognition on Django (Cloud Vision API),
// then matches real places using those labels (no client-side provider keys).
export async function searchByImage(file) {
  const form = new FormData();
  form.append('image', file);
  try {
    const { data } = await api.post('/search/image/', form);
    return {
      results: Array.isArray(data?.results) ? data.results : [],
      labels: Array.isArray(data?.labels) ? data.labels : [],
      landmarks: Array.isArray(data?.landmarks) ? data.landmarks : [],
      _isMock: false,
    };
  } catch (error) {
    if (!isNetworkOrOfflineError(error) || !MOCK_FALLBACK_ENABLED) throw error;
    await delay(750);
    const name = (file?.name || '').toLowerCase();
    let picks = [];
    let labels = ['Architecture', 'Heritage', 'Landmark', 'Outdoor'];

    if (name.includes('beach') || name.includes('sea') || name.includes('ocean') || name.includes('coast')) {
      picks = ['ram', 'kan', 'mah'];
      labels = ['Coastline', 'Ocean', 'Bridge', 'Scenic view'];
    } else if (name.includes('hill') || name.includes('tea') || name.includes('lake') || name.includes('ooty') || name.includes('kod')) {
      picks = ['ooty', 'kod'];
      labels = ['Mountain', 'Mist', 'Forest', 'Lake', 'Tea plantation'];
    } else if (name.includes('temple') || name.includes('mad') || name.includes('than') || name.includes('chola')) {
      picks = ['than', 'mad', 'mah'];
      labels = ['Dravidian temple', 'Gopuram', 'Stone carving', 'Historic site'];
    } else {
      picks = ['mah', 'than', 'mad'];
      labels = ['Monument', 'Historic architecture', 'Heritage site', 'Sandstone'];
    }

    const results = picks
      .map((id) => MOCK_PLACES.find((p) => p.id === id))
      .filter(Boolean)
      .map((p, i) => ({
        ...p,
        confidence: Number((0.94 - i * 0.09).toFixed(2)),
      }));

    return {
      results,
      labels,
      landmarks: results.length ? [results[0].name] : [],
      _isMock: true,
    };
  }
}
