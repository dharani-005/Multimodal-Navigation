import { useEffect, useState, useCallback } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Star,
  MapPin,
  Clock,
  CalendarDays,
  Sun,
  Ticket,
  Sparkles,
  CalendarRange,
  CheckCircle2,
  Map,
} from 'lucide-react';
import PlacePhoto from '../components/PlacePhoto';
import BestMonthsStrip from '../components/BestMonthsStrip';
import TipsBox from '../components/TipsBox';
import PlaceCard from '../components/PlaceCard';
import Loading from '../components/Loading';
import ErrorState from '../components/ErrorState';
import { getPlaceDetails, getNearbyPlaces } from '../api/places';
import { normalizeApiError } from '../api/client';

function formatHoursNeeded(mins) {
  if (!mins) return '2–3 hrs';
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return m ? `${h}h ${m}m` : `${h} hrs`;
}

export default function PlaceDetails() {
  const { placeId } = useParams();
  const [place, setPlace] = useState(null);
  const [nearby, setNearby] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const { place: fetched } = await getPlaceDetails(placeId);
      setPlace(fetched);
      const { results } = await getNearbyPlaces({
        place_id: fetched.id,
        lat: fetched.lat,
        lng: fetched.lng,
      });
      setNearby(results);
    } catch (err) {
      setError(normalizeApiError(err));
    } finally {
      setLoading(false);
    }
  }, [placeId]);

  useEffect(() => {
    load();
  }, [load]);

  if (loading) return <Loading label="Loading place details..." className="py-24" />;

  if (error || !place) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 space-y-4">
        <Link
          to="/search"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#52615B] hover:text-[#17211E]"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back to search
        </Link>
        <ErrorState
          title="Destination not found"
          message={error?.message || 'This place could not be loaded.'}
          code={error?.code}
          onRetry={load}
        />
      </div>
    );
  }

  return (
    <main className="mx-auto max-w-[1200px] px-4 sm:px-6 py-8 space-y-10">
      <Link
        to="/"
        className="inline-flex items-center gap-1.5 rounded-full border border-[#17211E]/12 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#17211E] hover:bg-[#F3EFE6] transition"
      >
        <ArrowLeft className="h-3.5 w-3.5" /> Back to map
      </Link>

      {/* Hero Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 relative overflow-hidden rounded-[26px] border border-[#17211E]/10 bg-[#EAE4D9] aspect-[16/10] shadow-sm">
          <PlacePhoto
            src={place.photo_url}
            alt={place.name}
            accent={place.accent}
            className="h-full w-full"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#17211E]/70 via-transparent to-transparent" />
          <div className="absolute top-4 left-4 flex items-center gap-2">
            <span className="rounded-full bg-[#FBF9F4]/95 px-3 py-1 text-xs font-semibold text-[#17211E]">
              {place.category}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#17211E]/80 px-3 py-1 text-xs font-semibold text-white tabular-nums">
              <Star className="h-3.5 w-3.5 fill-[#F4C462] text-[#F4C462]" />
              {Number(place.rating).toFixed(1)}
              {place.review_count > 0 && (
                <span className="text-white/70 font-normal">
                  ({place.review_count.toLocaleString()})
                </span>
              )}
            </span>
          </div>
          <div className="absolute bottom-5 left-5 right-5 text-white">
            <p className="inline-flex items-center gap-1.5 text-xs font-medium text-white/90">
              <MapPin className="h-3.5 w-3.5" />
              {place.city}, {place.state || 'Tamil Nadu'} · {place.lat.toFixed(3)}°N, {place.lng.toFixed(3)}°E
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-semibold mt-1 leading-tight">
              {place.name}
            </h1>
          </div>
        </div>

        {/* Key Specs + CTAs */}
        <div className="lg:col-span-5 space-y-5">
          <p className="text-base leading-relaxed text-[#32403B]">{place.description}</p>

          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-2xl border border-[#17211E]/10 bg-white p-3.5">
              <span className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#52615B]">
                <Clock className="h-3.5 w-3.5 text-[#C25E2E]" /> Opening hours
              </span>
              <p className="mt-1.5 text-xs font-semibold text-[#17211E] leading-snug">
                {place.hours || 'Open daily'}
              </p>
            </div>
            <div className="rounded-2xl border border-[#17211E]/10 bg-white p-3.5">
              <span className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#52615B]">
                <CalendarDays className="h-3.5 w-3.5 text-[#1F5A52]" /> Working days
              </span>
              <p className="mt-1.5 text-xs font-semibold text-[#17211E]">
                {place.working_days || 'Open daily'}
              </p>
              <p className="text-[11px] text-[#52615B] mt-0.5">
                Suggested: {formatHoursNeeded(place.time_needed_mins)}
              </p>
            </div>
            <div className="rounded-2xl border border-[#17211E]/10 bg-white p-3.5">
              <span className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#52615B]">
                <Sun className="h-3.5 w-3.5 text-[#C88A2E]" /> Best time
              </span>
              <p className="mt-1.5 text-xs font-semibold text-[#17211E] leading-snug">
                {place.best_time || 'Morning hours'}
              </p>
            </div>
            <div className="rounded-2xl border border-[#17211E]/10 bg-white p-3.5">
              <span className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#52615B]">
                <Ticket className="h-3.5 w-3.5 text-[#1F5A52]" /> Entry fee
              </span>
              <p className="mt-1.5 text-xs font-semibold text-[#17211E] leading-snug">
                {place.entry_fee || 'Free entry'}
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-[#17211E]/10 bg-white p-4">
            <BestMonthsStrip value={place.best_months} />
          </div>

          <div className="flex flex-wrap gap-2.5">
            <Link
              to={`/planner?destination=${encodeURIComponent(place.short_name || place.name)}`}
              className="inline-flex items-center gap-2 rounded-full bg-[#C25E2E] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#9F4920] transition shadow-sm"
            >
              <CalendarRange className="h-4 w-4" />
              Plan trip here
            </Link>
            <Link
              to={`/map?to=${encodeURIComponent(place.id)}`}
              className="inline-flex items-center gap-2 rounded-full bg-[#17211E] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#1F5A52] transition"
            >
              <Map className="h-4 w-4" />
              View route options
            </Link>
            <Link
              to={`/assistant?q=${encodeURIComponent(`Plan a 1-day visit to ${place.name} with food stops`)}`}
              className="inline-flex items-center gap-2 rounded-full border border-[#1F5A52]/25 bg-[#1F5A52]/8 px-4 py-2.5 text-xs font-semibold text-[#1F5A52] hover:bg-[#1F5A52] hover:text-white transition"
            >
              <Sparkles className="h-4 w-4" />
              Ask AI Guide
            </Link>
          </div>
        </div>
      </section>

      {/* Highlights & Tips */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {place.highlights?.length > 0 && (
          <div className="rounded-2xl border border-[#17211E]/10 bg-white p-5 space-y-3">
            <h2 className="font-display text-2xl font-semibold text-[#17211E]">Highlights</h2>
            <ul className="space-y-2.5">
              {place.highlights.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm text-[#32403B]">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#1F5A52] mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
        <div className="space-y-3">
          <h2 className="font-display text-2xl font-semibold text-[#17211E]">Visitor notes</h2>
          <TipsBox tips={place.tips} />
        </div>
      </section>

      {/* Nearby Places */}
      {nearby.length > 0 && (
        <section className="space-y-4">
          <div className="flex items-baseline justify-between">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#17211E]">
              Nearby stops worth pairing
            </h2>
            <Link to="/map" className="text-xs font-semibold text-[#C25E2E] hover:underline">
              Compare on map
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {nearby.map((np) => (
              <PlaceCard key={np.id} place={np} />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
