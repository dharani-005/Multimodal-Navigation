import { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import {
  Bookmark,
  CalendarRange,
  Trash2,
  Pencil,
  Check,
  X,
  Wallet,
  Clock,
  MapPin,
} from 'lucide-react';
import Loading from '../components/Loading';
import ErrorState from '../components/ErrorState';
import { listTrips, updateTrip, deleteTrip } from '../api/trips';
import { normalizeApiError } from '../api/client';

export default function MyTrips() {
  const [trips, setTrips] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [editing, setEditing] = useState(false);
  const [draftTitle, setDraftTitle] = useState('');
  const [draftNotes, setDraftNotes] = useState('');
  const [saving, setSaving] = useState(false);

  const loadTrips = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const { results } = await listTrips();
      setTrips(results);
      if (results.length > 0 && !selectedId) {
        setSelectedId(results[0].id);
      }
    } catch (err) {
      setError(normalizeApiError(err));
    } finally {
      setLoading(false);
    }
  }, [selectedId]);

  useEffect(() => {
    loadTrips();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const activeTrip = trips.find((t) => String(t.id) === String(selectedId)) || trips[0] || null;

  const startEdit = () => {
    if (!activeTrip) return;
    setDraftTitle(activeTrip.title || '');
    setDraftNotes(activeTrip.notes || '');
    setEditing(true);
  };

  const saveEdit = async () => {
    if (!activeTrip) return;
    setSaving(true);
    try {
      const { trip: updated } = await updateTrip(activeTrip.id, {
        title: draftTitle.trim() || activeTrip.title,
        notes: draftNotes,
      });
      setTrips((prev) => prev.map((t) => (String(t.id) === String(activeTrip.id) ? updated : t)));
      setEditing(false);
    } catch (err) {
      setError(normalizeApiError(err));
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (tripId) => {
    try {
      await deleteTrip(tripId);
      setTrips((prev) => {
        const next = prev.filter((t) => String(t.id) !== String(tripId));
        if (String(selectedId) === String(tripId)) {
          setSelectedId(next[0]?.id || null);
        }
        return next;
      });
    } catch (err) {
      setError(normalizeApiError(err));
    }
  };

  if (loading) return <Loading label="Loading your saved trips..." className="py-24" />;

  return (
    <main className="mx-auto max-w-[1240px] px-4 sm:px-6 py-8 sm:py-10 space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#C25E2E]">
            <Bookmark className="h-3.5 w-3.5" /> Protected History
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#17211E] mt-1">
            My Trips
          </h1>
          <p className="text-sm text-[#52615B] mt-1">
            Reopen, rename, annotate, or remove itineraries synced via <code className="font-mono text-[#17211E]">/trips/</code>.
          </p>
        </div>
        <Link
          to="/planner"
          className="inline-flex items-center gap-2 rounded-full bg-[#C25E2E] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#9F4920] transition shadow-sm"
        >
          <CalendarRange className="h-4 w-4" />
          New trip plan
        </Link>
      </header>

      {error && (
        <ErrorState
          title="Could not sync trips"
          message={error.message}
          code={error.code}
          onRetry={loadTrips}
        />
      )}

      {trips.length === 0 ? (
        <div className="rounded-[24px] border border-[#17211E]/10 bg-white px-6 py-16 text-center space-y-3">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F3EFE6] text-[#1F5A52]">
            <Bookmark className="h-6 w-6" />
          </div>
          <h2 className="font-display text-2xl font-semibold text-[#17211E]">No saved trips yet</h2>
          <p className="text-sm text-[#52615B] max-w-md mx-auto">
            Generate your first itinerary in the AI Trip Planner and it will appear here automatically.
          </p>
          <Link
            to="/planner"
            className="inline-flex items-center gap-2 rounded-full bg-[#17211E] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#1F5A52] transition"
          >
            Open Trip Planner
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Trip List */}
          <div className="lg:col-span-4 space-y-3">
            {trips.map((trip) => {
              const selected = String(trip.id) === String(activeTrip?.id);
              return (
                <button
                  key={trip.id}
                  type="button"
                  onClick={() => {
                    setSelectedId(trip.id);
                    setEditing(false);
                  }}
                  className={`w-full text-left rounded-2xl border p-4 transition cursor-pointer ${
                    selected
                      ? 'border-[#1F5A52] bg-white shadow-md'
                      : 'border-[#17211E]/10 bg-white/80 hover:border-[#17211E]/22 hover:bg-white'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-display text-lg font-semibold text-[#17211E] leading-snug">
                      {trip.title}
                    </h3>
                    <span className="rounded-full bg-[#F3EFE6] px-2 py-0.5 text-[10px] font-semibold text-[#52615B] shrink-0">
                      {trip.transport_mode || 'DRIVE'}
                    </span>
                  </div>
                  <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-[#52615B] tabular-nums">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3 w-3 text-[#C25E2E]" />
                      {trip.destination}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3 w-3 text-[#1F5A52]" />
                      {trip.duration_days}d
                    </span>
                    {trip.budget?.amount != null && (
                      <span className="inline-flex items-center gap-1">
                        <Wallet className="h-3 w-3 text-[#C88A2E]" />
                        {trip.budget.currency} {Number(trip.budget.amount).toLocaleString()}
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Trip Details */}
          {activeTrip && (
            <section className="lg:col-span-8 rounded-[24px] border border-[#17211E]/10 bg-white p-5 sm:p-6 shadow-sm space-y-5">
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#17211E]/8 pb-4">
                <div className="flex-1 min-w-0 space-y-1.5">
                  {editing ? (
                    <div className="space-y-2.5">
                      <input
                        type="text"
                        value={draftTitle}
                        onChange={(e) => setDraftTitle(e.target.value)}
                        className="w-full rounded-xl border border-[#1F5A52]/40 bg-[#FBF9F4] px-3 py-2 font-display text-xl font-semibold text-[#17211E] focus:outline-none"
                      />
                      <textarea
                        rows={2}
                        value={draftNotes}
                        onChange={(e) => setDraftNotes(e.target.value)}
                        placeholder="Add personal travel notes..."
                        className="w-full rounded-xl border border-[#17211E]/15 bg-[#FBF9F4] px-3 py-2 text-xs text-[#17211E] focus:outline-none focus:border-[#1F5A52]"
                      />
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={saveEdit}
                          disabled={saving}
                          className="inline-flex items-center gap-1.5 rounded-full bg-[#1F5A52] px-4 py-1.5 text-xs font-semibold text-white cursor-pointer"
                        >
                          <Check className="h-3.5 w-3.5" /> Save changes
                        </button>
                        <button
                          type="button"
                          onClick={() => setEditing(false)}
                          className="inline-flex items-center gap-1 rounded-full border border-[#17211E]/15 px-3 py-1.5 text-xs font-semibold text-[#52615B] cursor-pointer"
                        >
                          <X className="h-3.5 w-3.5" /> Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    <>
                      <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#17211E]">
                        {activeTrip.title}
                      </h2>
                      <p className="text-xs text-[#52615B]">
                        {activeTrip.destination} · {activeTrip.start_date || 'Flexible date'} · {activeTrip.duration_days} days
                      </p>
                      {activeTrip.summary && (
                        <p className="text-sm text-[#32403B] leading-relaxed pt-1">
                          {activeTrip.summary}
                        </p>
                      )}
                      {activeTrip.notes && (
                        <p className="mt-2 rounded-xl bg-[#F8F1E1] border border-[#C88A2E]/25 px-3 py-2 text-xs text-[#5A4212]">
                          <strong>Notes:</strong> {activeTrip.notes}
                        </p>
                      )}
                    </>
                  )}
                </div>

                {!editing && (
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={startEdit}
                      title="Edit trip"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#17211E]/12 bg-[#FBF9F4] text-[#17211E] hover:bg-[#F3EFE6] cursor-pointer"
                    >
                      <Pencil className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(activeTrip.id)}
                      title="Delete trip"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#C25E2E]/20 bg-[#C25E2E]/6 text-[#C25E2E] hover:bg-[#C25E2E] hover:text-white transition cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                )}
              </div>

              <div className="space-y-3">
                {(activeTrip.days || []).map((day) => (
                  <div key={day.day} className="rounded-2xl border border-[#17211E]/10 bg-[#FBF9F4] p-4 space-y-2.5">
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="font-display text-lg font-semibold text-[#17211E]">
                        <span className="text-[#C25E2E] mr-2">Day {day.day}</span>
                        {day.theme}
                      </h3>
                      {day.estimated_cost != null && (
                        <span className="text-xs font-semibold text-[#52615B] tabular-nums">
                          {activeTrip.budget?.currency} {Number(day.estimated_cost).toLocaleString()}
                        </span>
                      )}
                    </div>
                    <ul className="space-y-1.5">
                      {(day.items || []).map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-xs text-[#32403B]">
                          <span className="font-semibold text-[#1F5A52] tabular-nums shrink-0 w-16">
                            {item.time}
                          </span>
                          <span>
                            <strong className="text-[#17211E]">{item.title}</strong> — {item.description}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      )}
    </main>
  );
}
