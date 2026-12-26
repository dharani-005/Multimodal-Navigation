import { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import {
  Star,
  Clock,
  CalendarDays,
  Sparkles,
  CalendarRange,
  ArrowUpRight,
  Ticket,
  Sun,
  MapPin,
} from 'lucide-react';
import PlacesTicker from '../components/PlacesTicker';
import MapView from '../components/MapView';
import BottomSheet from '../components/BottomSheet';
import PlacePhoto from '../components/PlacePhoto';
import BestMonthsStrip from '../components/BestMonthsStrip';
import RouteOptions from '../components/RouteOptions';
import TipsBox from '../components/TipsBox';
import Loading from '../components/Loading';
import ErrorState from '../components/ErrorState';
import { getFeaturedPlaces } from '../api/places';
import { getRoutes, getRouteTips } from '../api/navigation';
import { normalizeApiError } from '../api/client';

function formatHoursNeeded(mins) {
  if (!mins) return '2–3 hrs';
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return m ? `${h}h ${m}m` : `${h} hrs`;
}

export default function Home() {
  const [places, setPlaces] = useState([]);
  const [loadingPlaces, setLoadingPlaces] = useState(true);
  const [placesError, setPlacesError] = useState(null);

  const [originPlace, setOriginPlace] = useState(null);
  const [selectedPlace, setSelectedPlace] = useState(null);
  const [travelMode, setTravelMode] = useState('DRIVE');

  const [routes, setRoutes] = useState([]);
  const [selectedRouteIndex, setSelectedRouteIndex] = useState(0);
  const [loadingRoutes, setLoadingRoutes] = useState(false);

  const [tips, setTips] = useState([]);
  const [loadingTips, setLoadingTips] = useState(false);

  const [sheetSnap, setSheetSnap] = useState('half');

  const loadFeatured = useCallback(async () => {
    setLoadingPlaces(true);
    setPlacesError(null);
    try {
      const { results } = await getFeaturedPlaces();
      setPlaces(results);
      if (results.length > 0) {
        const defaultOrigin = results.find((p) => p.id === 'chen') || results[0];
        const defaultDest = results.find((p) => p.id === 'than') || results[1] || results[0];
        setOriginPlace(defaultOrigin);
        setSelectedPlace(defaultDest);
      }
    } catch (err) {
      setPlacesError(normalizeApiError(err));
    } finally {
      setLoadingPlaces(false);
    }
  }, []);

  useEffect(() => {
    loadFeatured();
  }, [loadFeatured]);

  // Fetch route options when origin, destination, or travelMode changes
  useEffect(() => {
    if (!originPlace || !selectedPlace) return;
    if (originPlace.id === selectedPlace.id) {
      setRoutes([]);
      setSelectedRouteIndex(0);
      return;
    }
    let cancelled = false;
    setLoadingRoutes(true);
    getRoutes({
      origin: { id: originPlace.id, name: originPlace.short_name, lat: originPlace.lat, lng: originPlace.lng },
      destination: { id: selectedPlace.id, name: selectedPlace.short_name, lat: selectedPlace.lat, lng: selectedPlace.lng },
      travel_mode: travelMode,
    })
      .then(({ routes: nextRoutes }) => {
        if (!cancelled) {
          setRoutes(nextRoutes);
          setSelectedRouteIndex(0);
        }
      })
      .catch(() => {
        if (!cancelled) setRoutes([]);
      })
      .finally(() => {
        if (!cancelled) setLoadingRoutes(false);
      });

    return () => {
      cancelled = true;
    };
  }, [originPlace, selectedPlace, travelMode]);

  // Refresh tips whenever place, start, or route option changes (PDF 2 brief priority #1)
  useEffect(() => {
    if (!selectedPlace) return;
    const activeRoute = routes[selectedRouteIndex];
    const fallbackTips =
      activeRoute?.tips?.length > 0 ? activeRoute.tips : selectedPlace.tips || [];

    let cancelled = false;
    setLoadingTips(true);
    getRouteTips({
      placeId: selectedPlace.id,
      fromId: originPlace?.id,
      routeId: activeRoute?.id,
      fallbackTips,
    })
      .then(({ tips: loadedTips }) => {
        if (!cancelled) setTips(loadedTips);
      })
      .finally(() => {
        if (!cancelled) setLoadingTips(false);
      });

    return () => {
      cancelled = true;
    };
  }, [selectedPlace, originPlace, routes, selectedRouteIndex]);

  const handleSelectPlace = useCallback((place) => {
    setSelectedPlace(place);
    if (sheetSnap === 'peek') setSheetSnap('half');
  }, [sheetSnap]);

  if (loadingPlaces) {
    return (
      <div className="min-h-[calc(100vh-3.5rem)] flex items-center justify-center">
        <Loading label="Loading heritage destinations & map..." />
      </div>
    );
  }

  if (placesError) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16">
        <ErrorState
          title="Could not load destinations"
          message={placesError.message}
          code={placesError.code}
          onRetry={loadFeatured}
        />
      </div>
    );
  }

  return (
    <main className="relative h-[calc(100vh-3.5rem)] min-h-[540px] w-full overflow-hidden bg-[#D5E4E1]">
      {/* Fixed Top Popular Places Ticker */}
      <div className="absolute top-0 left-0 right-0 z-30 border-b border-[#17211E]/8 bg-[#FBF9F4]/95 backdrop-blur-md">
        <div className="mx-auto max-w-[1440px] px-3 sm:px-5 py-1.5">
          <PlacesTicker
            places={places}
            selectedId={selectedPlace?.id}
            onSelect={handleSelectPlace}
          />
        </div>
      </div>

      {/* Stationary Full-bleed Map Area (never flex-resizes when BottomSheet moves) */}
      <div className="absolute inset-x-0 top-[54px] bottom-0 z-0">
        <MapView
          places={places}
          selectedPlace={selectedPlace}
          originPlace={originPlace}
          routes={routes}
          selectedRouteIndex={selectedRouteIndex}
          onSelectPlace={handleSelectPlace}
          onSelectRoute={setSelectedRouteIndex}
          className="h-full w-full"
        />
      </div>

      {/* Overlay Draggable Bottom Sheet (slides over stationary map with zero elastic stretching) */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex justify-center px-0 sm:px-4">
        <BottomSheet
          snap={sheetSnap}
          onSnapChange={setSheetSnap}
          className="pointer-events-auto w-full max-w-[1360px]"
          header={
            selectedPlace ? (
              <div className="flex items-center gap-3 min-w-0">
                <div className="h-11 w-11 shrink-0 overflow-hidden rounded-xl bg-[#EAE4D9] border border-[#17211E]/10 hidden xs:block sm:block">
                  <PlacePhoto
                    src={selectedPlace.photo_url}
                    alt={selectedPlace.name}
                    accent={selectedPlace.accent}
                    className="h-full w-full"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h1 className="font-display text-lg sm:text-xl font-semibold text-[#17211E] truncate">
                      {selectedPlace.name}
                    </h1>
                    <span className="hidden sm:inline-flex items-center rounded-full bg-[#F3EFE6] px-2 py-0.5 text-[11px] font-semibold text-[#52615B]">
                      {selectedPlace.category}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5 text-xs text-[#52615B] mt-0.5">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3 w-3 text-[#C25E2E]" />
                      {selectedPlace.city}, {selectedPlace.state || 'India'}
                    </span>
                    <span className="inline-flex items-center gap-1 font-semibold text-[#17211E] tabular-nums">
                      <Star className="h-3 w-3 fill-[#C88A2E] text-[#C88A2E]" />
                      {Number(selectedPlace.rating || 0).toFixed(1)}
                    </span>
                    {routes[selectedRouteIndex] && (
                      <span className="hidden md:inline font-semibold text-[#1F5A52] tabular-nums">
                        {routes[selectedRouteIndex].distance_km} km from {originPlace?.short_name}
                      </span>
                    )}
                  </div>
                </div>
                <div className="hidden md:flex items-center gap-2 shrink-0">
                  <Link
                    to={`/places/${encodeURIComponent(selectedPlace.id)}`}
                    className="inline-flex items-center gap-1 rounded-full border border-[#17211E]/15 bg-white px-3 py-1.5 text-xs font-semibold text-[#17211E] hover:bg-[#F3EFE6] transition"
                  >
                    Details <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                  <Link
                    to={`/planner?destination=${encodeURIComponent(selectedPlace.short_name || selectedPlace.name)}`}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#C25E2E] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#9F4920] transition"
                  >
                    <CalendarRange className="h-3.5 w-3.5" />
                    Plan Trip
                  </Link>
                </div>
              </div>
            ) : (
              <p className="text-sm font-medium text-[#52615B]">Select a destination on the map</p>
            )
          }
        >
          {selectedPlace && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pb-4">
              {/* Left Column: Place Details */}
              <div className="lg:col-span-5 space-y-4">
                <p className="text-sm leading-relaxed text-[#32403B]">
                  {selectedPlace.description}
                </p>

                {/* Essential visitor specs */}
                <div className="grid grid-cols-2 gap-2.5">
                  <div className="rounded-xl border border-[#17211E]/10 bg-white p-3">
                    <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.06em] text-[#52615B]">
                      <Clock className="h-3.5 w-3.5 text-[#C25E2E]" /> Hours
                    </div>
                    <p className="mt-1 text-xs font-medium text-[#17211E] leading-snug">
                      {selectedPlace.hours || 'Open daily'}
                    </p>
                  </div>
                  <div className="rounded-xl border border-[#17211E]/10 bg-white p-3">
                    <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.06em] text-[#52615B]">
                      <CalendarDays className="h-3.5 w-3.5 text-[#1F5A52]" /> Time needed
                    </div>
                    <p className="mt-1 text-xs font-semibold text-[#17211E]">
                      {formatHoursNeeded(selectedPlace.time_needed_mins)} · {selectedPlace.working_days || 'Daily'}
                    </p>
                  </div>
                  <div className="rounded-xl border border-[#17211E]/10 bg-white p-3">
                    <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.06em] text-[#52615B]">
                      <Sun className="h-3.5 w-3.5 text-[#C88A2E]" /> Best time
                    </div>
                    <p className="mt-1 text-xs font-medium text-[#17211E] leading-snug">
                      {selectedPlace.best_time || 'Early morning'}
                    </p>
                  </div>
                  <div className="rounded-xl border border-[#17211E]/10 bg-white p-3">
                    <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.06em] text-[#52615B]">
                      <Ticket className="h-3.5 w-3.5 text-[#1F5A52]" /> Entry fee
                    </div>
                    <p className="mt-1 text-xs font-medium text-[#17211E] leading-snug">
                      {selectedPlace.entry_fee || 'Free entry'}
                    </p>
                  </div>
                </div>

                {/* 12-month Best Months strip */}
                <div className="rounded-xl border border-[#17211E]/10 bg-white p-3.5">
                  <BestMonthsStrip value={selectedPlace.best_months} />
                </div>

                {/* Mobile & tablet quick actions */}
                <div className="flex flex-wrap items-center gap-2">
                  <Link
                    to={`/assistant?q=${encodeURIComponent(`Tell me the best way to explore ${selectedPlace.name}`)}`}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#1F5A52]/25 bg-[#1F5A52]/8 px-3.5 py-2 text-xs font-semibold text-[#1F5A52] hover:bg-[#1F5A52] hover:text-white transition"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    Ask AI Guide
                  </Link>
                  <Link
                    to={`/places/${encodeURIComponent(selectedPlace.id)}`}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#17211E]/15 bg-white px-3.5 py-2 text-xs font-semibold text-[#17211E] hover:bg-[#F3EFE6] transition md:hidden"
                  >
                    Full details <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                  <Link
                    to={`/planner?destination=${encodeURIComponent(selectedPlace.short_name || selectedPlace.name)}`}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#C25E2E] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#9F4920] transition md:hidden"
                  >
                    <CalendarRange className="h-3.5 w-3.5" />
                    Plan Trip
                  </Link>
                </div>
              </div>

              {/* Right Column: Route Options & Tips Box */}
              <div className="lg:col-span-7 space-y-4">
                <RouteOptions
                  places={places}
                  originPlace={originPlace}
                  destinationPlace={selectedPlace}
                  onOriginChange={setOriginPlace}
                  travelMode={travelMode}
                  onTravelModeChange={setTravelMode}
                  routes={routes}
                  selectedRouteIndex={selectedRouteIndex}
                  onSelectRoute={setSelectedRouteIndex}
                  loading={loadingRoutes}
                />

                <TipsBox tips={tips} loading={loadingTips} />
              </div>
            </div>
          )}
        </BottomSheet>
      </div>
    </main>
  );
}
