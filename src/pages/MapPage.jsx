import { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { ArrowRightLeft, CalendarRange } from 'lucide-react';
import MapView from '../components/MapView';
import RouteOptions from '../components/RouteOptions';
import TipsBox from '../components/TipsBox';
import Loading from '../components/Loading';
import { getFeaturedPlaces } from '../api/places';
import { getRoutes } from '../api/navigation';

export default function MapPage() {
  const [searchParams] = useSearchParams();
  const toParam = searchParams.get('to');

  const [places, setPlaces] = useState([]);
  const [originPlace, setOriginPlace] = useState(null);
  const [destinationPlace, setDestinationPlace] = useState(null);
  const [travelMode, setTravelMode] = useState('DRIVE');
  const [routes, setRoutes] = useState([]);
  const [selectedRouteIndex, setSelectedRouteIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [loadingRoutes, setLoadingRoutes] = useState(false);

  useEffect(() => {
    getFeaturedPlaces().then(({ results }) => {
      setPlaces(results);
      const orig = results.find((p) => p.id === 'chen') || results[0];
      const dest =
        (toParam && results.find((p) => p.id === toParam)) ||
        results.find((p) => p.id === 'mad') ||
        results[1] ||
        results[0];
      setOriginPlace(orig);
      setDestinationPlace(dest);
      setLoading(false);
    });
  }, [toParam]);

  useEffect(() => {
    if (!originPlace || !destinationPlace || originPlace.id === destinationPlace.id) {
      setRoutes([]);
      return;
    }
    let cancelled = false;
    setLoadingRoutes(true);
    getRoutes({
      origin: { id: originPlace.id, name: originPlace.short_name, lat: originPlace.lat, lng: originPlace.lng },
      destination: { id: destinationPlace.id, name: destinationPlace.short_name, lat: destinationPlace.lat, lng: destinationPlace.lng },
      travel_mode: travelMode,
    })
      .then(({ routes: next }) => {
        if (!cancelled) {
          setRoutes(next);
          setSelectedRouteIndex(0);
        }
      })
      .finally(() => {
        if (!cancelled) setLoadingRoutes(false);
      });
    return () => {
      cancelled = true;
    };
  }, [originPlace, destinationPlace, travelMode]);

  const swapEndpoints = () => {
    const tmp = originPlace;
    setOriginPlace(destinationPlace);
    setDestinationPlace(tmp);
  };

  if (loading) return <Loading label="Preparing route map..." className="py-24" />;

  const activeRoute = routes[selectedRouteIndex];

  return (
    <main className="h-[calc(100vh-3.5rem)] min-h-[620px] grid grid-cols-1 lg:grid-cols-12">
      {/* Left Sidebar Panel */}
      <aside className="lg:col-span-5 xl:col-span-4 border-r border-[#17211E]/10 bg-[#FBF9F4] overflow-y-auto soft-scroll p-5 space-y-5">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#C25E2E]">
            Navigation
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[#17211E] mt-0.5">
            Route & stop planner
          </h1>
          <p className="text-xs text-[#52615B] mt-1">
            Powered by Django <code className="font-mono text-[#17211E]">POST /navigation/route/</code> with road options and food/hotel halts.
          </p>
        </div>

        {/* Origin / Destination selectors */}
        <div className="rounded-2xl border border-[#17211E]/12 bg-white p-3.5 space-y-2.5">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[#1F5A52] shrink-0" />
            <select
              value={originPlace?.id || ''}
              onChange={(e) => {
                const p = places.find((item) => item.id === e.target.value);
                if (p) setOriginPlace(p);
              }}
              aria-label="Origin"
              className="flex-1 rounded-xl border border-[#17211E]/12 bg-[#FBF9F4] px-3 py-2 text-sm font-medium text-[#17211E] focus:outline-none focus:border-[#1F5A52]"
            >
              {places.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.short_name} — {p.name}
                </option>
              ))}
            </select>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[#C25E2E] shrink-0" />
            <select
              value={destinationPlace?.id || ''}
              onChange={(e) => {
                const p = places.find((item) => item.id === e.target.value);
                if (p) setDestinationPlace(p);
              }}
              aria-label="Destination"
              className="flex-1 rounded-xl border border-[#17211E]/12 bg-[#FBF9F4] px-3 py-2 text-sm font-medium text-[#17211E] focus:outline-none focus:border-[#C25E2E]"
            >
              {places.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.short_name} — {p.name}
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={swapEndpoints}
              title="Swap origin and destination"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#17211E]/12 bg-[#F3EFE6] text-[#17211E] hover:bg-[#E6DFD1] cursor-pointer"
            >
              <ArrowRightLeft className="h-4 w-4" />
            </button>
          </div>
        </div>

        <RouteOptions
          places={places}
          originPlace={originPlace}
          destinationPlace={destinationPlace}
          onOriginChange={setOriginPlace}
          travelMode={travelMode}
          onTravelModeChange={setTravelMode}
          routes={routes}
          selectedRouteIndex={selectedRouteIndex}
          onSelectRoute={setSelectedRouteIndex}
          loading={loadingRoutes}
        />

        <TipsBox tips={activeRoute?.tips || destinationPlace?.tips || []} />

        {destinationPlace && (
          <Link
            to={`/planner?destination=${encodeURIComponent(destinationPlace.short_name || destinationPlace.name)}`}
            className="flex w-full items-center justify-center gap-2 rounded-full bg-[#C25E2E] py-2.5 text-xs font-semibold text-white hover:bg-[#9F4920] transition"
          >
            <CalendarRange className="h-4 w-4" />
            Generate full itinerary for {destinationPlace.short_name}
          </Link>
        )}
      </aside>

      {/* Right Full-Height Map */}
      <section className="lg:col-span-7 xl:col-span-8 min-h-[380px]">
        <MapView
          places={places}
          originPlace={originPlace}
          selectedPlace={destinationPlace}
          routes={routes}
          selectedRouteIndex={selectedRouteIndex}
          onSelectPlace={setDestinationPlace}
          onSelectRoute={setSelectedRouteIndex}
          className="h-full w-full"
        />
      </section>
    </main>
  );
}
