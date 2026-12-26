import { Link } from 'react-router-dom';
import { Star, Clock, MapPin, ArrowUpRight } from 'lucide-react';
import PlacePhoto from './PlacePhoto';
import BestMonthsStrip from './BestMonthsStrip';

function formatDuration(mins) {
  if (!mins) return '2–3 hrs';
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return m ? `${h}h ${m}m` : `${h} hrs`;
}

export default function PlaceCard({ place, onSelect, showMonths = false, badge }) {
  const inner = (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#17211E]/10 bg-white transition hover:-translate-y-0.5 hover:border-[#17211E]/20 hover:shadow-[0_14px_34px_-18px_rgba(23,33,30,0.28)]">
      <div className="relative h-44 w-full overflow-hidden bg-[#F3EFE6]">
        <PlacePhoto
          src={place.photo_url}
          alt={place.name}
          accent={place.accent}
          className="h-full w-full transition duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#17211E]/60 via-transparent to-transparent" />
        <div className="absolute top-3 left-3 flex items-center gap-1.5">
          <span className="rounded-full bg-[#FBF9F4]/92 px-2.5 py-0.5 text-[11px] font-semibold text-[#17211E] backdrop-blur-sm">
            {place.category}
          </span>
          {badge && (
            <span className="rounded-full bg-[#1F5A52]/92 px-2.5 py-0.5 text-[11px] font-semibold text-white">
              {badge}
            </span>
          )}
        </div>
        <div className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-full bg-[#17211E]/75 px-2.5 py-0.5 text-[11px] font-semibold text-white backdrop-blur-sm tabular-nums">
          <Star className="h-3 w-3 fill-[#F4C462] text-[#F4C462]" />
          {Number(place.rating || 0).toFixed(1)}
        </div>
        <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between text-white">
          <span className="inline-flex items-center gap-1 text-xs font-medium text-white/90">
            <MapPin className="h-3.5 w-3.5 shrink-0" />
            {place.city || place.short_name}
            {place.distance_km != null && ` · ${place.distance_km} km`}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-4">
        <div>
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-display text-lg font-semibold leading-snug text-[#17211E] group-hover:text-[#1F5A52] transition">
              {place.name}
            </h3>
            <ArrowUpRight className="h-4 w-4 shrink-0 text-[#52615B] opacity-0 -translate-x-1 transition group-hover:opacity-100 group-hover:translate-x-0 mt-1" />
          </div>
          {place.description && (
            <p className="mt-1.5 text-xs leading-relaxed text-[#52615B] line-clamp-2">
              {place.description}
            </p>
          )}
        </div>

        {showMonths && <BestMonthsStrip value={place.best_months} compact />}

        <div className="mt-auto pt-2 border-t border-[#17211E]/8 flex items-center justify-between text-[11px] font-medium text-[#52615B]">
          <span className="inline-flex items-center gap-1 tabular-nums">
            <Clock className="h-3.5 w-3.5 text-[#C25E2E]" />
            {formatDuration(place.time_needed_mins)}
          </span>
          <span className="truncate max-w-[58%] text-right">
            {place.working_days || 'Open daily'}
          </span>
        </div>
      </div>
    </article>
  );

  if (onSelect) {
    return (
      <button type="button" onClick={() => onSelect(place)} className="text-left w-full h-full cursor-pointer">
        {inner}
      </button>
    );
  }

  return (
    <Link to={`/places/${encodeURIComponent(place.id || place.place_id)}`} className="block h-full">
      {inner}
    </Link>
  );
}
