import { useEffect, useState, useCallback } from 'react';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { Tag, Sparkles, SearchX, MapPin } from 'lucide-react';
import SearchBar from '../components/SearchBar';
import ImageUploader from '../components/ImageUploader';
import PlaceCard from '../components/PlaceCard';
import Loading from '../components/Loading';
import ErrorState from '../components/ErrorState';
import { searchPlaces } from '../api/places';
import { searchByImage } from '../api/search';
import { PLACE_CATEGORIES } from '../api/mockData';
import { normalizeApiError } from '../api/client';

export default function SearchResults() {
  const [searchParams, setSearchParams] = useSearchParams();
  const location = useLocation();
  const navigate = useNavigate();
  const initialQuery = searchParams.get('q') || '';

  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState('All');
  const [coords, setCoords] = useState(null);
  const [locationLoading, setLocationLoading] = useState(false);
  const [locationNotice, setLocationNotice] = useState('');
  const [places, setPlaces] = useState([]);
  const [labels, setLabels] = useState([]);
  const [imageFileName, setImageFileName] = useState('');
  const [loading, setLoading] = useState(false);
  const [imageLoading, setImageLoading] = useState(false);
  const [error, setError] = useState(null);
  const [mode, setMode] = useState('text'); // 'text' | 'image'

  const runTextSearch = useCallback(async (qValue, catValue, locCoords = null) => {
    setLoading(true);
    setError(null);
    setMode('text');
    setLabels([]);
    setImageFileName('');
    try {
      const { results } = await searchPlaces({
        q: qValue,
        category: catValue,
        lat: locCoords?.lat,
        lng: locCoords?.lng,
      });
      setPlaces(results);
    } catch (err) {
      setError(normalizeApiError(err));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const incomingImageResult = location.state?.imageResult;
    if (incomingImageResult) {
      setMode('image');
      setPlaces(incomingImageResult.results || []);
      setLabels(incomingImageResult.labels || []);
      setImageFileName(location.state?.uploadedFileName || 'Uploaded photo');
      return;
    }
    const qParam = searchParams.get('q') || '';
    setQuery(qParam);
    runTextSearch(qParam, category, coords);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams, location.state]);

  const handleCategoryClick = (cat) => {
    setCategory(cat);
    runTextSearch(query, cat, coords);
  };

  const handleSearchSubmit = (q) => {
    setQuery(q);
    setSearchParams(q.trim() ? { q: q.trim() } : {}, { replace: true });
    runTextSearch(q, category, coords);
  };

  const handleSelectSuggestion = (place) => {
    navigate(`/places/${encodeURIComponent(place.id || place.place_id)}`);
  };

  const handleUseLocation = () => {
    if (!navigator.geolocation) {
      setLocationNotice('Location is unavailable in this browser.');
      return;
    }
    setLocationLoading(true);
    setLocationNotice('');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const nextCoords = { lat: pos.coords.latitude, lng: pos.coords.longitude };
        setCoords(nextCoords);
        setLocationNotice('Sorting results nearest to your current location.');
        runTextSearch(query, category, nextCoords);
        setLocationLoading(false);
      },
      () => {
        setLocationLoading(false);
        setLocationNotice('Location permission denied. Showing standard results.');
      },
      { timeout: 8000 }
    );
  };

  const handleImageUpload = async (file) => {
    setImageLoading(true);
    setError(null);
    try {
      const res = await searchByImage(file);
      setMode('image');
      setPlaces(res.results || []);
      setLabels(res.labels || []);
      setImageFileName(file.name);
    } catch (err) {
      setError(normalizeApiError(err));
    } finally {
      setImageLoading(false);
    }
  };

  return (
    <main className="mx-auto max-w-[1280px] px-4 sm:px-6 py-8 sm:py-10 space-y-8">
      {/* Header */}
      <header className="space-y-4">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#C25E2E]">
            Multimodal Search
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#17211E] mt-1">
            Discover by text, voice, or photo
          </h1>
          <p className="text-sm text-[#52615B] mt-2 leading-relaxed">
            Search destinations directly, speak a landmark name with the browser Web Speech API, or upload a photo for label recognition via Django Cloud Vision.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          <div className="lg:col-span-7 space-y-3">
            <SearchBar
              value={query}
              onChange={setQuery}
              onSubmit={handleSearchSubmit}
              onSelectPlace={handleSelectSuggestion}
              onImageSearch={handleImageUpload}
              onUseLocation={handleUseLocation}
              imageLoading={imageLoading}
              locationLoading={locationLoading}
              showImageToggle={false}
              showLocationButton={true}
            />
            {locationNotice && (
              <p className="inline-flex items-center gap-1.5 rounded-full bg-[#1F5A52]/8 px-3 py-1 text-xs font-medium text-[#1F5A52]">
                <MapPin className="h-3.5 w-3.5" />
                {locationNotice}
                {coords && (
                  <button
                    type="button"
                    onClick={() => {
                      setCoords(null);
                      setLocationNotice('');
                      runTextSearch(query, category, null);
                    }}
                    className="ml-1 underline underline-offset-2 font-semibold cursor-pointer"
                  >
                    Clear
                  </button>
                )}
              </p>
            )}
            {/* Category Pills */}
            <div className="flex flex-wrap items-center gap-2">
              {PLACE_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => handleCategoryClick(cat)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                    category === cat
                      ? 'bg-[#17211E] text-white shadow-sm'
                      : 'border border-[#17211E]/12 bg-white text-[#52615B] hover:text-[#17211E] hover:bg-[#F3EFE6]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <ImageUploader compact onUpload={handleImageUpload} loading={imageLoading} />
          </div>
        </div>
      </header>

      {/* Detected labels banner after photo search */}
      {mode === 'image' && labels.length > 0 && (
        <div className="rounded-2xl border border-[#1F5A52]/20 bg-[#1F5A52]/7 p-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-start gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#1F5A52] text-white">
              <Sparkles className="h-4 w-4" />
            </div>
            <div>
              <p className="text-sm font-semibold text-[#17211E]">
                Matched from photo: <span className="text-[#1F5A52]">{imageFileName}</span>
              </p>
              <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                {labels.map((label) => (
                  <span
                    key={label}
                    className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-0.5 text-[11px] font-semibold text-[#17211E] border border-[#17211E]/10"
                  >
                    <Tag className="h-2.5 w-2.5 text-[#C25E2E]" />
                    {label}
                  </span>
                ))}
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={() => runTextSearch(query, category)}
            className="text-xs font-semibold text-[#1F5A52] underline underline-offset-4 cursor-pointer"
          >
            Clear photo match
          </button>
        </div>
      )}

      {/* Results */}
      {error ? (
        <ErrorState
          title="Search failed"
          message={error.message}
          code={error.code}
          onRetry={() => runTextSearch(query, category)}
        />
      ) : loading || imageLoading ? (
        <Loading
          label={imageLoading ? 'Analyzing photo labels with Vision API...' : 'Searching destinations...'}
          className="py-20"
        />
      ) : places.length === 0 ? (
        <div className="rounded-2xl border border-[#17211E]/10 bg-white px-6 py-16 text-center space-y-3">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F3EFE6] text-[#52615B]">
            <SearchX className="h-6 w-6" />
          </div>
          <h2 className="font-display text-2xl font-semibold text-[#17211E]">No matching places</h2>
          <p className="text-sm text-[#52615B] max-w-md mx-auto">
            Try a broader keyword like “temple”, “hill”, “beach”, or upload a landmark photo to discover similar destinations.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setCategory('All');
              setSearchParams({}, { replace: true });
              runTextSearch('', 'All');
            }}
            className="rounded-full bg-[#17211E] px-5 py-2 text-xs font-semibold text-white hover:bg-[#1F5A52] transition cursor-pointer"
          >
            Show all places
          </button>
        </div>
      ) : (
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#52615B]">
              {places.length} {places.length === 1 ? 'destination' : 'destinations'} found
              {mode === 'text' && query ? ` for “${query}”` : ''}
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {places.map((place) => (
              <PlaceCard
                key={place.id}
                place={place}
                showMonths
                badge={
                  place.confidence != null
                    ? `${Math.round(place.confidence * 100)}% match`
                    : null
                }
              />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
