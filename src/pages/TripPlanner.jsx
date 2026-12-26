import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  CalendarRange,
  Sparkles,
  Loader2,
  MapPin,
  Utensils,
  Route,
  BookmarkCheck,
  Wallet,
  Clock,
} from 'lucide-react';
import ErrorState from '../components/ErrorState';
import { generateTrip } from '../api/trips';
import { normalizeApiError } from '../api/client';

const INTEREST_OPTIONS = [
  'heritage',
  'nature',
  'waterfalls',
  'architecture',
  'food',
  'beaches',
  'tea',
  'photography',
  'markets',
  'wellness',
];

const TRANSPORT_OPTIONS = [
  { id: 'DRIVE', label: 'Drive' },
  { id: 'TRANSIT', label: 'Public Transit' },
  { id: 'WALK', label: 'Walking' },
  { id: 'BICYCLE', label: 'Cycling' },
];

const ITEM_ICON = {
  place: MapPin,
  food: Utensils,
  route: Route,
};

export default function TripPlanner() {
  const [searchParams] = useSearchParams();
  const initialDest = searchParams.get('destination') || 'Ooty';

  const [destination, setDestination] = useState(initialDest);
  const [startDate, setStartDate] = useState(
    new Date(Date.now() + 14 * 86400000).toISOString().slice(0, 10)
  );
  const [durationDays, setDurationDays] = useState(2);
  const [budgetAmount, setBudgetAmount] = useState(5000);
  const [currency, setCurrency] = useState('INR');
  const [interests, setInterests] = useState(['nature', 'waterfalls']);
  const [transportMode, setTransportMode] = useState('DRIVE');

  const [generating, setGenerating] = useState(false);
  const [error, setError] = useState(null);
  const [trip, setTrip] = useState(null);
  const [savedNotice, setSavedNotice] = useState(false);

  const toggleInterest = (tag) => {
    setInterests((prev) =>
      prev.includes(tag) ? prev.filter((item) => item !== tag) : [...prev, tag]
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!destination.trim()) return;
    setGenerating(true);
    setError(null);
    setSavedNotice(false);

    try {
      const { trip: generated } = await generateTrip({
        destination: destination.trim(),
        start_date: startDate,
        duration_days: Number(durationDays),
        budget: { amount: Number(budgetAmount), currency },
        interests: interests.length ? interests : ['heritage'],
        transport_mode: transportMode,
      });
      setTrip(generated);
      setSavedNotice(true);
    } catch (err) {
      setError(normalizeApiError(err));
    } finally {
      setGenerating(false);
    }
  };

  return (
    <main className="mx-auto max-w-[1240px] px-4 sm:px-6 py-8 sm:py-10 space-y-8">
      <header className="max-w-2xl">
        <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#C25E2E]">
          <CalendarRange className="h-3.5 w-3.5" /> AI Trip Planner
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#17211E] mt-1">
          Build a day-by-day itinerary
        </h1>
        <p className="text-sm text-[#52615B] mt-2 leading-relaxed">
          Sends your preferences to Django <code className="font-mono text-[#17211E]">POST /trips/generate/</code>. Every generated plan is saved automatically to your trip history.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
        {/* Form Card */}
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-5 rounded-[24px] border border-[#17211E]/10 bg-white p-5 sm:p-6 shadow-sm space-y-5"
        >
          <div>
            <label htmlFor="dest" className="block text-xs font-semibold uppercase tracking-[0.06em] text-[#52615B] mb-1.5">
              Destination
            </label>
            <input
              id="dest"
              type="text"
              required
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              placeholder="e.g., Ooty, Thanjavur, Madurai, Kodaikanal"
              className="w-full rounded-xl border border-[#17211E]/15 bg-[#FBF9F4] px-3.5 py-2.5 text-sm font-medium text-[#17211E] focus:border-[#1F5A52] focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="startDate" className="block text-xs font-semibold uppercase tracking-[0.06em] text-[#52615B] mb-1.5">
                Start date
              </label>
              <input
                id="startDate"
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full rounded-xl border border-[#17211E]/15 bg-[#FBF9F4] px-3 py-2.5 text-sm text-[#17211E] focus:border-[#1F5A52] focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="duration" className="block text-xs font-semibold uppercase tracking-[0.06em] text-[#52615B] mb-1.5">
                Duration (days)
              </label>
              <input
                id="duration"
                type="number"
                min="1"
                max="10"
                value={durationDays}
                onChange={(e) => setDurationDays(e.target.value)}
                className="w-full rounded-xl border border-[#17211E]/15 bg-[#FBF9F4] px-3 py-2.5 text-sm font-semibold text-[#17211E] tabular-nums focus:border-[#1F5A52] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div className="col-span-2">
              <label htmlFor="budget" className="block text-xs font-semibold uppercase tracking-[0.06em] text-[#52615B] mb-1.5">
                Total budget
              </label>
              <input
                id="budget"
                type="number"
                min="500"
                step="250"
                value={budgetAmount}
                onChange={(e) => setBudgetAmount(e.target.value)}
                className="w-full rounded-xl border border-[#17211E]/15 bg-[#FBF9F4] px-3 py-2.5 text-sm font-semibold text-[#17211E] tabular-nums focus:border-[#1F5A52] focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="currency" className="block text-xs font-semibold uppercase tracking-[0.06em] text-[#52615B] mb-1.5">
                Currency
              </label>
              <select
                id="currency"
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
                className="w-full rounded-xl border border-[#17211E]/15 bg-[#FBF9F4] px-2.5 py-2.5 text-sm font-semibold text-[#17211E] focus:border-[#1F5A52] focus:outline-none"
              >
                <option value="INR">INR</option>
                <option value="USD">USD</option>
                <option value="EUR">EUR</option>
                <option value="GBP">GBP</option>
              </select>
            </div>
          </div>

          <div>
            <span className="block text-xs font-semibold uppercase tracking-[0.06em] text-[#52615B] mb-2">
              Transport mode
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {TRANSPORT_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setTransportMode(opt.id)}
                  className={`rounded-xl border px-2 py-2 text-xs font-semibold transition cursor-pointer ${
                    transportMode === opt.id
                      ? 'border-[#17211E] bg-[#17211E] text-white'
                      : 'border-[#17211E]/12 bg-[#FBF9F4] text-[#52615B] hover:text-[#17211E]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <span className="block text-xs font-semibold uppercase tracking-[0.06em] text-[#52615B] mb-2">
              Interests ({interests.length} selected)
            </span>
            <div className="flex flex-wrap gap-1.5">
              {INTEREST_OPTIONS.map((tag) => {
                const active = interests.includes(tag);
                return (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => toggleInterest(tag)}
                    className={`rounded-full px-3 py-1 text-xs font-semibold capitalize transition cursor-pointer ${
                      active
                        ? 'bg-[#1F5A52] text-white'
                        : 'border border-[#17211E]/12 bg-[#FBF9F4] text-[#52615B] hover:text-[#17211E]'
                    }`}
                  >
                    {tag}
                  </button>
                );
              })}
            </div>
          </div>

          <button
            type="submit"
            disabled={generating}
            className="flex w-full items-center justify-center gap-2 rounded-full bg-[#C25E2E] py-3 text-sm font-semibold text-white shadow-sm hover:bg-[#9F4920] transition disabled:opacity-60 cursor-pointer"
          >
            {generating ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Generating itinerary...
              </>
            ) : (
              <>
                <Sparkles className="h-4 w-4" />
                Generate trip plan
              </>
            )}
          </button>
        </form>

        {/* Generated Itinerary Preview */}
        <section className="lg:col-span-7 space-y-5">
          {error && (
            <ErrorState
              title="Could not generate trip"
              message={error.message}
              code={error.code}
            />
          )}

          {!trip && !generating && (
            <div className="rounded-[24px] border border-dashed border-[#17211E]/18 bg-[#F3EFE6]/50 p-12 text-center space-y-3">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-[#C25E2E] shadow-sm">
                <CalendarRange className="h-6 w-6" />
              </div>
              <h2 className="font-display text-2xl font-semibold text-[#17211E]">
                Your custom schedule appears here
              </h2>
              <p className="text-sm text-[#52615B] max-w-md mx-auto">
                Pick a destination, duration, budget, and interests on the left. Once generated, you can revisit and edit it anytime under My Trips.
              </p>
            </div>
          )}

          {generating && (
            <div className="rounded-[24px] border border-[#17211E]/10 bg-white p-12 text-center space-y-3">
              <Loader2 className="mx-auto h-8 w-8 animate-spin text-[#C25E2E]" />
              <p className="font-display text-xl font-semibold text-[#17211E]">
                Drafting your {durationDays}-day {destination} itinerary...
              </p>
              <p className="text-xs text-[#52615B]">
                Balancing pacing, travel times, dining stops, and budget.
              </p>
            </div>
          )}

          {trip && !generating && (
            <article className="rounded-[24px] border border-[#17211E]/10 bg-white p-5 sm:p-6 shadow-sm space-y-6">
              {savedNotice && (
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#1F5A52]/20 bg-[#1F5A52]/8 px-4 py-2.5 text-xs font-medium text-[#1F5A52]">
                  <span className="inline-flex items-center gap-1.5 font-semibold">
                    <BookmarkCheck className="h-4 w-4" />
                    Automatically saved to My Trips
                  </span>
                  <Link to="/trips" className="underline underline-offset-4 font-semibold hover:text-[#17211E]">
                    View saved trips
                  </Link>
                </div>
              )}

              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-[#F3EFE6] px-2.5 py-0.5 text-[11px] font-semibold text-[#52615B]">
                    {trip.transport_mode}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#F3EFE6] px-2.5 py-0.5 text-[11px] font-semibold text-[#17211E] tabular-nums">
                    <Wallet className="h-3 w-3 text-[#C25E2E]" />
                    {trip.budget?.currency} {Number(trip.budget?.amount || 0).toLocaleString()}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#F3EFE6] px-2.5 py-0.5 text-[11px] font-semibold text-[#17211E] tabular-nums">
                    <Clock className="h-3 w-3 text-[#1F5A52]" />
                    {trip.duration_days} {trip.duration_days === 1 ? 'day' : 'days'}
                  </span>
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#17211E]">
                  {trip.title}
                </h2>
                {trip.summary && (
                  <p className="text-sm text-[#52615B] leading-relaxed">{trip.summary}</p>
                )}
              </div>

              <div className="space-y-4">
                {(trip.days || []).map((day) => (
                  <div
                    key={day.day}
                    className="rounded-2xl border border-[#17211E]/10 bg-[#FBF9F4] p-4 space-y-3"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div>
                        <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#C25E2E]">
                          Day {day.day}
                        </span>
                        <h3 className="font-display text-lg font-semibold text-[#17211E]">
                          {day.theme}
                        </h3>
                      </div>
                      {day.estimated_cost != null && (
                        <span className="text-xs font-semibold text-[#52615B] tabular-nums">
                          Est. {trip.budget?.currency} {Number(day.estimated_cost).toLocaleString()}
                        </span>
                      )}
                    </div>

                    <div className="space-y-2.5">
                      {(day.items || []).map((item, idx) => {
                        const Icon = ITEM_ICON[item.type] || MapPin;
                        return (
                          <div
                            key={idx}
                            className="flex items-start gap-3 rounded-xl bg-white border border-[#17211E]/8 p-3"
                          >
                            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#1F5A52]/10 text-[#1F5A52]">
                              <Icon className="h-4 w-4" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex flex-wrap items-baseline justify-between gap-2">
                                <p className="text-sm font-semibold text-[#17211E]">{item.title}</p>
                                <span className="text-[11px] font-semibold text-[#C25E2E] tabular-nums">
                                  {item.time}
                                </span>
                              </div>
                              <p className="text-xs text-[#52615B] mt-0.5 leading-relaxed">
                                {item.description}
                              </p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </article>
          )}
        </section>
      </div>
    </main>
  );
}
