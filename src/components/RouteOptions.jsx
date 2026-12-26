import { Car, TrainFront, Footprints, Bike, Route, Clock } from 'lucide-react';
import { StopTypeIcon } from './MapView';

const TRAVEL_MODES = [
  { id: 'DRIVE', label: 'Drive', icon: Car },
  { id: 'TRANSIT', label: 'Transit', icon: TrainFront },
  { id: 'WALK', label: 'Walk', icon: Footprints },
  { id: 'BICYCLE', label: 'Cycle', icon: Bike },
];

function formatMinutes(mins) {
  if (!mins && mins !== 0) return '—';
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  if (h === 0) return `${m} min`;
  return m ? `${h}h ${m}m` : `${h}h`;
}

const STOP_STYLES = {
  place: 'bg-[#1F5A52]/12 text-[#1F5A52]',
  food: 'bg-[#C25E2E]/12 text-[#C25E2E]',
  hotel: 'bg-[#C88A2E]/15 text-[#8A5A12]',
};

export default function RouteOptions({
  places = [],
  originPlace,
  destinationPlace,
  onOriginChange,
  travelMode = 'DRIVE',
  onTravelModeChange,
  routes = [],
  selectedRouteIndex = 0,
  onSelectRoute,
  loading = false,
}) {
  const activeRoute = routes[selectedRouteIndex] || null;

  return (
    <div className="space-y-4">
      {/* Start selector + travel mode */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
        <div className="flex items-center gap-2 text-xs">
          <span className="font-semibold uppercase tracking-[0.06em] text-[#52615B] shrink-0">
            From
          </span>
          <select
            value={originPlace?.id || ''}
            onChange={(e) => {
              const p = places.find((item) => item.id === e.target.value);
              if (p) onOriginChange?.(p);
            }}
            aria-label="Starting place"
            className="rounded-full border border-[#17211E]/15 bg-white px-3 py-1.5 text-xs font-semibold text-[#17211E] focus:border-[#1F5A52] focus:outline-none cursor-pointer"
          >
            {places.map((p) => (
              <option key={p.id} value={p.id}>
                {p.short_name || p.city}
              </option>
            ))}
          </select>
          <span className="text-[#7D8A84]">→</span>
          <span className="font-semibold text-[#C25E2E] truncate">
            {destinationPlace?.short_name || destinationPlace?.name || 'Select'}
          </span>
        </div>

        <div className="flex items-center gap-1 rounded-full border border-[#17211E]/10 bg-[#F3EFE6] p-0.5 self-start sm:self-auto">
          {TRAVEL_MODES.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => onTravelModeChange?.(id)}
              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold transition cursor-pointer ${
                travelMode === id
                  ? 'bg-[#17211E] text-white shadow-sm'
                  : 'text-[#52615B] hover:text-[#17211E]'
              }`}
            >
              <Icon className="h-3 w-3" />
              <span className="hidden xs:inline sm:inline">{label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Route option cards (up to 3, best-first) */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
          {[0, 1, 2].map((i) => (
            <div key={i} className="h-20 rounded-xl bg-[#EAE4D9]/70 animate-pulse" />
          ))}
        </div>
      ) : routes.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
          {routes.slice(0, 3).map((route, idx) => {
            const active = idx === selectedRouteIndex;
            return (
              <button
                key={route.id || idx}
                type="button"
                onClick={() => onSelectRoute?.(idx)}
                className={`text-left rounded-xl border p-3 transition cursor-pointer ${
                  active
                    ? 'border-[#C25E2E] bg-[#C25E2E]/6 shadow-sm'
                    : 'border-[#17211E]/12 bg-white hover:border-[#17211E]/25'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#17211E] truncate">
                    {route.label || `Option ${idx + 1}`}
                  </span>
                  {route.tag && (
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-semibold shrink-0 ${
                        active ? 'bg-[#C25E2E] text-white' : 'bg-[#F3EFE6] text-[#52615B]'
                      }`}
                    >
                      {route.tag}
                    </span>
                  )}
                </div>
                <div className="mt-2 flex items-center gap-3 text-xs font-semibold text-[#17211E] tabular-nums">
                  <span className="inline-flex items-center gap-1">
                    <Route className="h-3.5 w-3.5 text-[#1F5A52]" />
                    {route.distance_km} km
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5 text-[#C25E2E]" />
                    {formatMinutes(route.duration_mins)}
                  </span>
                </div>
                {route.summary && (
                  <p className="mt-1.5 text-[11px] text-[#52615B] line-clamp-1">
                    {route.summary}
                  </p>
                )}
              </button>
            );
          })}
        </div>
      ) : (
        <p className="text-xs text-[#52615B] py-3">
          Select a different start and destination to compare route options.
        </p>
      )}

      {/* Ordered Stops Timeline */}
      {activeRoute?.stops?.length > 0 && (
        <div className="rounded-xl border border-[#17211E]/10 bg-white p-3.5">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#52615B]">
              Ordered stops along route
            </span>
            <span className="text-[11px] text-[#52615B] tabular-nums">
              {activeRoute.stops.length} stops
              {activeRoute.tolls > 0 ? ` · Est. tolls ₹${activeRoute.tolls}` : ' · Toll-free'}
            </span>
          </div>
          <ol className="space-y-2.5">
            {activeRoute.stops.map((stop, idx) => (
              <li key={`${stop.name}-${idx}`} className="flex items-center gap-3">
                <div
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${
                    STOP_STYLES[stop.type] || STOP_STYLES.place
                  }`}
                >
                  <StopTypeIcon type={stop.type} className="h-3.5 w-3.5" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold text-[#17211E] truncate">{stop.name}</p>
                  {stop.subtitle && (
                    <p className="text-[11px] text-[#52615B] truncate">{stop.subtitle}</p>
                  )}
                </div>
                <span className="text-[11px] font-semibold text-[#52615B] tabular-nums shrink-0">
                  {stop.kmFromStart === 0 ? 'Start' : `${stop.kmFromStart} km`}
                </span>
              </li>
            ))}
          </ol>
        </div>
      )}
    </div>
  );
}
