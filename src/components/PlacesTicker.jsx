import { Star } from 'lucide-react';
import PlacePhoto from './PlacePhoto';

// Scrolling marquee ticker of popular places (signature element from PDF 2)
export default function PlacesTicker({ places = [], selectedId, onSelect }) {
  if (!places.length) return null;
  const doubled = [...places, ...places];

  return (
    <div className="ticker-wrapper relative w-full overflow-hidden py-1.5 select-none">
      {/* Subtle edge fades */}
      <div className="pointer-events-none absolute left-0 top-0 bottom-0 z-10 w-8 bg-gradient-to-r from-[#FBF9F4] to-transparent" />
      <div className="pointer-events-none absolute right-0 top-0 bottom-0 z-10 w-8 bg-gradient-to-l from-[#FBF9F4] to-transparent" />

      <div className="ticker-track gap-2.5 px-2">
        {doubled.map((place, idx) => {
          const isActive = place.id === selectedId;
          return (
            <button
              key={`${place.id}-${idx}`}
              type="button"
              onClick={() => onSelect?.(place)}
              className={`group flex items-center gap-2.5 rounded-full border pl-1.5 pr-3.5 py-1 transition shrink-0 cursor-pointer ${
                isActive
                  ? 'border-[#1F5A52] bg-[#1F5A52] text-white shadow-md'
                  : 'border-[#17211E]/12 bg-white/94 text-[#17211E] hover:border-[#C25E2E]/45 hover:bg-[#F3EFE6]'
              }`}
            >
              <div className="h-7 w-7 overflow-hidden rounded-full bg-[#EAE4D9] shrink-0">
                <PlacePhoto
                  src={place.photo_url}
                  alt={place.short_name}
                  accent={place.accent}
                  className="h-full w-full"
                />
              </div>
              <div className="flex items-center gap-2 whitespace-nowrap">
                <span className="text-xs font-semibold">{place.short_name || place.name}</span>
                <span
                  className={`inline-flex items-center gap-0.5 text-[11px] font-medium tabular-nums ${
                    isActive ? 'text-white/90' : 'text-[#52615B]'
                  }`}
                >
                  <Star
                    className={`h-2.5 w-2.5 ${
                      isActive
                        ? 'fill-[#F4C462] text-[#F4C462]'
                        : 'fill-[#C88A2E] text-[#C88A2E]'
                    }`}
                  />
                  {Number(place.rating || 0).toFixed(1)}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
