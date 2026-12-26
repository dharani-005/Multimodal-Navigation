import { useEffect, useMemo, useRef, useState } from 'react';
import { Plus, Minus, Crosshair, MapPin, Utensils, BedDouble, Navigation } from 'lucide-react';

// Bounding box roughly framing Tamil Nadu & South India heritage corridor
const BOUNDS = {
  minLat: 7.55,
  maxLat: 13.75,
  minLng: 75.75,
  maxLng: 81.25,
};

const SVG_W = 1000;
const SVG_H = 820;

function project(lat, lng) {
  const x = ((lng - BOUNDS.minLng) / (BOUNDS.maxLng - BOUNDS.minLng)) * SVG_W;
  const y = ((BOUNDS.maxLat - lat) / (BOUNDS.maxLat - BOUNDS.minLat)) * SVG_H;
  return { x, y };
}

// Stylized peninsula coastline path (projected from realistic lat/lng anchors)
const COASTLINE_POINTS = [
  [13.75, 80.22],
  [13.35, 80.34],
  [13.08, 80.30], // Chennai
  [12.62, 80.21], // Mahabalipuram
  [11.94, 79.84], // Puducherry
  [11.30, 79.84], // Chidambaram
  [10.76, 79.85], // Nagapattinam
  [10.28, 79.86], // Point Calimere
  [9.95, 79.22],
  [9.42, 78.96],
  [9.28, 79.33], // Rameswaram
  [9.16, 78.75],
  [8.76, 78.16], // Thoothukudi
  [8.28, 77.78],
  [8.08, 77.54], // Kanyakumari
  [8.30, 77.10],
  [8.52, 76.92], // Thiruvananthapuram
  [9.02, 76.50],
  [9.94, 76.24], // Kochi
  [10.80, 75.95],
  [11.25, 75.77], // Kozhikode
  [12.50, 75.75],
  [13.75, 75.75],
];

// Stylized Western Ghats highland contour polygon
const GHATS_POINTS = [
  [12.20, 76.42],
  [11.65, 76.35],
  [11.41, 76.68], // Ooty
  [10.95, 76.82],
  [10.55, 76.98],
  [10.23, 77.48], // Kodaikanal
  [9.70, 77.22],
  [9.05, 77.18],
  [8.45, 77.28],
  [8.55, 76.98],
  [9.40, 76.88],
  [10.35, 76.70],
  [11.45, 76.18],
  [12.10, 76.10],
];

function toSvgPath(latLngs) {
  return latLngs
    .map(([lat, lng], idx) => {
      const { x, y } = project(lat, lng);
      return `${idx === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
    })
    .join(' ');
}

function buildCurvedPath(points) {
  if (!points || points.length < 2) return '';
  const projected = points.map((p) => project(p.lat, p.lng));
  let d = `M ${projected[0].x.toFixed(1)} ${projected[0].y.toFixed(1)}`;
  for (let i = 1; i < projected.length - 1; i += 1) {
    const xc = (projected[i].x + projected[i + 1].x) / 2;
    const yc = (projected[i].y + projected[i + 1].y) / 2;
    d += ` Q ${projected[i].x.toFixed(1)} ${projected[i].y.toFixed(1)} ${xc.toFixed(1)} ${yc.toFixed(1)}`;
  }
  const last = projected[projected.length - 1];
  d += ` L ${last.x.toFixed(1)} ${last.y.toFixed(1)}`;
  return d;
}

function GoogleMapsCanvas({ places, selectedPlace, originPlace, routes, selectedRouteIndex, onSelectPlace }) {
  const mapEl = useRef(null);
  const mapRef = useRef(null);
  const markersRef = useRef([]);
  const polylinesRef = useRef([]);
  const [loaded, setLoaded] = useState(Boolean(window.google?.maps));
  const [failed, setFailed] = useState(false);
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_BROWSER_KEY;

  useEffect(() => {
    if (!apiKey) return;
    if (window.google?.maps) {
      setLoaded(true);
      return;
    }
    const existing = document.querySelector('script[data-gmaps-loader]');
    if (existing) {
      existing.addEventListener('load', () => setLoaded(true));
      existing.addEventListener('error', () => setFailed(true));
      return;
    }
    const script = document.createElement('script');
    script.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(apiKey)}&libraries=geometry`;
    script.async = true;
    script.defer = true;
    script.dataset.gmapsLoader = 'true';
    script.onload = () => setLoaded(true);
    script.onerror = () => setFailed(true);
    document.head.appendChild(script);
  }, [apiKey]);

  useEffect(() => {
    if (!loaded || !mapEl.current || mapRef.current) return;
    mapRef.current = new window.google.maps.Map(mapEl.current, {
      center: { lat: 10.6, lng: 78.6 },
      zoom: 7,
      disableDefaultUI: false,
      mapTypeControl: false,
      streetViewControl: false,
      styles: [
        { elementType: 'geometry', stylers: [{ color: '#f3efe6' }] },
        { featureType: 'water', elementType: 'geometry', stylers: [{ color: '#d7e5e2' }] },
        { featureType: 'road', elementType: 'geometry', stylers: [{ color: '#ffffff' }] },
        { featureType: 'poi.park', elementType: 'geometry', stylers: [{ color: '#dbe7db' }] },
      ],
    });
  }, [loaded]);

  useEffect(() => {
    if (!mapRef.current || !loaded) return;
    markersRef.current.forEach((m) => m.setMap(null));
    markersRef.current = places.map((place) => {
      const isSelected = selectedPlace?.id === place.id;
      const isOrigin = originPlace?.id === place.id;
      const marker = new window.google.maps.Marker({
        position: { lat: place.lat, lng: place.lng },
        map: mapRef.current,
        title: place.name,
        icon: {
          path: window.google.maps.SymbolPath.CIRCLE,
          scale: isSelected ? 11 : isOrigin ? 9 : 7,
          fillColor: isSelected ? '#C25E2E' : isOrigin ? '#1F5A52' : '#17211E',
          fillOpacity: 1,
          strokeColor: '#FFFFFF',
          strokeWeight: 2.5,
        },
      });
      marker.addListener('click', () => onSelectPlace?.(place));
      return marker;
    });
  }, [places, selectedPlace, originPlace, loaded, onSelectPlace]);

  useEffect(() => {
    if (!mapRef.current || !loaded) return;
    polylinesRef.current.forEach((p) => p.setMap(null));
    polylinesRef.current = (routes || []).map((route, idx) => {
      const active = idx === selectedRouteIndex;
      const poly = new window.google.maps.Polyline({
        path: route.polyline || [],
        geodesic: true,
        strokeColor: active ? '#C25E2E' : '#52615B',
        strokeOpacity: active ? 0.95 : 0.4,
        strokeWeight: active ? 5 : 3,
        zIndex: active ? 10 : 1,
        map: mapRef.current,
      });
      return poly;
    });
  }, [routes, selectedRouteIndex, loaded]);

  if (failed) return null;
  return <div ref={mapEl} className="h-full w-full" />;
}

export default function MapView({
  places = [],
  selectedPlace = null,
  originPlace = null,
  routes = [],
  selectedRouteIndex = 0,
  onSelectPlace,
  onSelectRoute,
  className = '',
}) {
  const hasGoogleKey = Boolean(import.meta.env.VITE_GOOGLE_MAPS_BROWSER_KEY);
  const [zoom, setZoom] = useState(1.06);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const dragOrigin = useRef({ x: 0, y: 0, panX: 0, panY: 0 });
  const [hoveredId, setHoveredId] = useState(null);

  const coastPath = useMemo(() => `${toSvgPath(COASTLINE_POINTS)} Z`, []);
  const ghatsPath = useMemo(() => `${toSvgPath(GHATS_POINTS)} Z`, []);

  const activeRoute = routes?.[selectedRouteIndex] || null;

  const gridLines = useMemo(() => {
    const lats = [8, 9, 10, 11, 12, 13];
    const lngs = [76, 77, 78, 79, 80, 81];
    return {
      lats: lats.map((lat) => ({ lat, y: project(lat, BOUNDS.minLng).y })),
      lngs: lngs.map((lng) => ({ lng, x: project(BOUNDS.minLat, lng).x })),
    };
  }, []);

  const resetView = () => {
    setZoom(1.06);
    setPan({ x: 0, y: 0 });
  };

  const handlePointerDown = (e) => {
    if (e.target.closest('button, [data-marker="true"]')) return;
    setDragging(true);
    dragOrigin.current = {
      x: e.clientX,
      y: e.clientY,
      panX: pan.x,
      panY: pan.y,
    };
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const handlePointerMove = (e) => {
    if (!dragging) return;
    const dx = e.clientX - dragOrigin.current.x;
    const dy = e.clientY - dragOrigin.current.y;
    setPan({
      x: Math.max(-360, Math.min(360, dragOrigin.current.panX + dx)),
      y: Math.max(-300, Math.min(300, dragOrigin.current.panY + dy)),
    });
  };

  const handlePointerUp = () => setDragging(false);

  if (hasGoogleKey) {
    return (
      <div className={`relative overflow-hidden bg-[#DCE8E5] ${className}`}>
        <GoogleMapsCanvas
          places={places}
          selectedPlace={selectedPlace}
          originPlace={originPlace}
          routes={routes}
          selectedRouteIndex={selectedRouteIndex}
          onSelectPlace={onSelectPlace}
        />
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden bg-[#D9E6E3] select-none ${
        dragging ? 'cursor-grabbing' : 'cursor-grab'
      } ${className}`}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
    >
      {/* Interactive SVG Heritage Atlas Map */}
      <div
        className="h-full w-full flex items-center justify-center transition-transform duration-150 ease-out"
        style={{
          transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoom})`,
        }}
      >
        <svg
          viewBox={`0 0 ${SVG_W} ${SVG_H}`}
          className="h-full w-full max-w-none object-cover"
          role="img"
          aria-label="Interactive heritage route map"
        >
          <defs>
            <linearGradient id="landGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F5F0E4" />
              <stop offset="55%" stopColor="#EFE8D8" />
              <stop offset="100%" stopColor="#E6DEC9" />
            </linearGradient>
            <radialGradient id="seaGlow" cx="72%" cy="48%" r="60%">
              <stop offset="0%" stopColor="#E4EEEC" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#CBDCD8" stopOpacity="0.2" />
            </radialGradient>
            <filter id="landShadow" x="-10%" y="-10%" width="120%" height="120%">
              <feDropShadow dx="2" dy="4" stdDeviation="6" floodColor="#17211E" floodOpacity="0.12" />
            </filter>
          </defs>

          {/* Sea backdrop & subtle glow */}
          <rect width={SVG_W} height={SVG_H} fill="#D5E4E1" />
          <rect width={SVG_W} height={SVG_H} fill="url(#seaGlow)" />

          {/* Graticule lines */}
          <g stroke="#1F5A52" strokeOpacity="0.09" strokeWidth="1">
            {gridLines.lats.map((g) => (
              <line key={`lat-${g.lat}`} x1="0" y1={g.y} x2={SVG_W} y2={g.y} />
            ))}
            {gridLines.lngs.map((g) => (
              <line key={`lng-${g.lng}`} x1={g.x} y1="0" x2={g.x} y2={SVG_H} />
            ))}
          </g>

          {/* Coordinate edge labels */}
          <g fill="#41655F" fillOpacity="0.55" fontSize="11" fontFamily="Plus Jakarta Sans, sans-serif">
            {gridLines.lats.map((g) => (
              <text key={`tlat-${g.lat}`} x="14" y={g.y - 4}>
                {g.lat}°N
              </text>
            ))}
            {gridLines.lngs.map((g) => (
              <text key={`tlng-${g.lng}`} x={g.x + 4} y="20">
                {g.lng}°E
              </text>
            ))}
          </g>

          {/* Sea Labels */}
          <text
            x="835"
            y="455"
            fill="#2E5F58"
            fillOpacity="0.42"
            fontSize="16"
            letterSpacing="0.28em"
            fontFamily="Newsreader, serif"
            fontStyle="italic"
          >
            BAY OF BENGAL
          </text>
          <text
            x="38"
            y="540"
            fill="#2E5F58"
            fillOpacity="0.42"
            fontSize="15"
            letterSpacing="0.24em"
            fontFamily="Newsreader, serif"
            fontStyle="italic"
          >
            ARABIAN SEA
          </text>
          <text
            x="405"
            y="788"
            fill="#2E5F58"
            fillOpacity="0.42"
            fontSize="15"
            letterSpacing="0.26em"
            fontFamily="Newsreader, serif"
            fontStyle="italic"
          >
            INDIAN OCEAN
          </text>

          {/* Peninsula landmass */}
          <path
            d={coastPath}
            fill="url(#landGrad)"
            stroke="#9BA89E"
            strokeWidth="2"
            filter="url(#landShadow)"
          />

          {/* Western Ghats relief band */}
          <path
            d={ghatsPath}
            fill="#B9C8B2"
            fillOpacity="0.38"
            stroke="#7B9377"
            strokeOpacity="0.35"
            strokeWidth="1.2"
          />

          {/* Subtle Sri Lanka silhouette hint */}
          <path
            d="M 852 605 C 885 605 918 655 908 712 C 895 752 848 752 830 712 C 818 672 828 622 852 605 Z"
            fill="#EFE8D8"
            stroke="#A5B2A8"
            strokeWidth="1.5"
            fillOpacity="0.72"
          />

          {/* Subtle connecting heritage highway network */}
          <g stroke="#17211E" strokeOpacity="0.11" strokeWidth="1.6" strokeDasharray="5 5" fill="none">
            {[
              ['chen', 'mah'],
              ['mah', 'than'],
              ['than', 'mad'],
              ['than', 'ram'],
              ['mad', 'ram'],
              ['mad', 'kan'],
              ['mad', 'kod'],
              ['kod', 'ooty'],
            ].map(([aId, bId]) => {
              const a = places.find((p) => p.id === aId);
              const b = places.find((p) => p.id === bId);
              if (!a || !b) return null;
              const p1 = project(a.lat, a.lng);
              const p2 = project(b.lat, b.lng);
              return <line key={`${aId}-${bId}`} x1={p1.x} y1={p1.y} x2={p2.x} y2={p2.y} />;
            })}
          </g>

          {/* Inactive alternative routes */}
          {(routes || []).map((route, idx) => {
            if (idx === selectedRouteIndex) return null;
            const d = buildCurvedPath(route.polyline);
            if (!d) return null;
            return (
              <path
                key={route.id || idx}
                d={d}
                fill="none"
                stroke="#52615B"
                strokeOpacity="0.45"
                strokeWidth="4"
                strokeLinecap="round"
                strokeDasharray="8 6"
                className="cursor-pointer hover:stroke-opacity-80 transition"
                onClick={() => onSelectRoute?.(idx)}
              />
            );
          })}

          {/* Active selected route polyline */}
          {activeRoute?.polyline && (
            <g>
              <path
                d={buildCurvedPath(activeRoute.polyline)}
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="8.5"
                strokeLinecap="round"
                strokeOpacity="0.88"
              />
              <path
                d={buildCurvedPath(activeRoute.polyline)}
                fill="none"
                stroke="#C25E2E"
                strokeWidth="4.8"
                strokeLinecap="round"
              />
            </g>
          )}

          {/* Intermediate stop dots if activeRoute has lat/lng stops */}
          {activeRoute?.stops
            ?.filter((s) => s.lat != null && s.lng != null && s.kmFromStart > 0 && s.kmFromStart < (activeRoute.distance_km || Infinity))
            .map((stop, idx) => {
              const pt = project(stop.lat, stop.lng);
              return (
                <g key={`stop-${idx}`}>
                  <circle cx={pt.x} cy={pt.y} r="6.5" fill="#1F5A52" stroke="#FFFFFF" strokeWidth="2" />
                </g>
              );
            })}

          {/* Place Markers */}
          {places.map((place) => {
            const pt = project(place.lat, place.lng);
            const isSelected = selectedPlace?.id === place.id;
            const isOrigin = originPlace?.id === place.id;
            const isHovered = hoveredId === place.id;

            const pinColor = isSelected ? '#C25E2E' : isOrigin ? '#1F5A52' : '#17211E';
            const radius = isSelected ? 12 : isOrigin ? 10 : isHovered ? 9.5 : 7.5;

            return (
              <g
                key={place.id}
                data-marker="true"
                transform={`translate(${pt.x}, ${pt.y})`}
                className="cursor-pointer"
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectPlace?.(place);
                }}
                onMouseEnter={() => setHoveredId(place.id)}
                onMouseLeave={() => setHoveredId(null)}
              >
                {(isSelected || isOrigin) && (
                  <circle
                    r={radius + 8}
                    fill={pinColor}
                    fillOpacity="0.2"
                  />
                )}
                <circle
                  r={radius}
                  fill={pinColor}
                  stroke="#FFFFFF"
                  strokeWidth="3"
                />
                {isSelected && <circle r="3.5" fill="#FFFFFF" />}
                {isOrigin && !isSelected && <circle r="3" fill="#E8D5A8" />}

                {/* Crisp pill label */}
                <g transform={`translate(${radius + 9}, 0)`}>
                  <rect
                    x="-4"
                    y="-12"
                    width={(place.short_name?.length || 6) * 7.1 + 14}
                    height="24"
                    rx="12"
                    fill={isSelected ? '#17211E' : isOrigin ? '#1F5A52' : '#FFFFFF'}
                    fillOpacity={isSelected || isOrigin ? '0.95' : '0.92'}
                    stroke={isSelected ? '#17211E' : '#17211E'}
                    strokeOpacity={isSelected ? '1' : '0.14'}
                    strokeWidth="1"
                  />
                  <text
                    x="4"
                    y="4"
                    fill={isSelected || isOrigin ? '#FFFFFF' : '#17211E'}
                    fontSize="11.5"
                    fontWeight="600"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                  >
                    {place.short_name || place.city}
                  </text>
                </g>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Map Controls */}
      <div className="absolute right-3.5 top-3.5 z-10 flex flex-col gap-1.5">
        <button
          type="button"
          onClick={() => setZoom((z) => Math.min(2.2, Number((z + 0.22).toFixed(2))))}
          aria-label="Zoom in"
          className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#17211E]/12 bg-white/95 text-[#17211E] shadow-sm hover:bg-[#F3EFE6] cursor-pointer"
        >
          <Plus className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => setZoom((z) => Math.max(0.85, Number((z - 0.22).toFixed(2))))}
          aria-label="Zoom out"
          className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#17211E]/12 bg-white/95 text-[#17211E] shadow-sm hover:bg-[#F3EFE6] cursor-pointer"
        >
          <Minus className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={resetView}
          aria-label="Reset map view"
          title="Reset view"
          className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#17211E]/12 bg-white/95 text-[#17211E] shadow-sm hover:bg-[#F3EFE6] cursor-pointer"
        >
          <Crosshair className="h-4 w-4" />
        </button>
      </div>

      {/* Map Legend & Mode Badge */}
      <div className="hidden sm:flex absolute left-3.5 top-3.5 z-10 items-center gap-3 rounded-full border border-[#17211E]/12 bg-white/92 px-3.5 py-1.5 text-[11px] font-medium text-[#17211E] shadow-sm backdrop-blur-sm">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#1F5A52]" /> Start
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#C25E2E]" /> Destination
        </span>
        {activeRoute && (
          <span className="inline-flex items-center gap-1 border-l border-[#17211E]/12 pl-3 font-semibold text-[#C25E2E] tabular-nums">
            <Navigation className="h-3 w-3" />
            {activeRoute.distance_km} km
          </span>
        )}
      </div>

      {/* Subtle Atlas Attribution */}
      <div className="hidden md:flex absolute right-3.5 bottom-3.5 z-10 items-center gap-2 rounded-full bg-white/85 px-3 py-1 text-[10px] font-medium text-[#52615B] backdrop-blur-sm border border-[#17211E]/10">
        <MapPin className="h-3 w-3 text-[#1F5A52]" />
        Interactive Heritage Atlas · Add <code className="font-mono text-[#17211E]">VITE_GOOGLE_MAPS_BROWSER_KEY</code> for Google Maps
      </div>
    </div>
  );
}

export function StopTypeIcon({ type, className = 'h-3.5 w-3.5' }) {
  if (type === 'food') return <Utensils className={className} />;
  if (type === 'hotel') return <BedDouble className={className} />;
  return <MapPin className={className} />;
}
