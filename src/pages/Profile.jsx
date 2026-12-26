import { useState, useEffect } from 'react';
import { User, ShieldCheck, CheckCircle2, Loader2, LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../auth/AuthProvider';
import ErrorState from '../components/ErrorState';
import { normalizeApiError } from '../api/client';

export default function Profile() {
  const { user, updateProfile, logout } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    first_name: '',
    last_name: '',
    home_city: '',
    preferred_currency: 'INR',
    bio: '',
  });
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!user) return;
    setForm({
      first_name: user.first_name || '',
      last_name: user.last_name || '',
      home_city: user.home_city || '',
      preferred_currency: user.preferred_currency || 'INR',
      bio: user.bio || '',
    });
  }, [user]);

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setSaved(false);
    setError(null);
    try {
      await updateProfile({
        id: user?.id,
        email: user?.email,
        ...form,
      });
      setSaved(true);
    } catch (err) {
      setError(normalizeApiError(err));
    } finally {
      setSaving(false);
    }
  };

  const providers = user?.auth_providers || ['password'];

  return (
    <main className="mx-auto max-w-[820px] px-4 sm:px-6 py-8 sm:py-10 space-y-6">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#1F5A52] text-white font-display text-2xl font-semibold uppercase shadow-sm">
            {(user?.first_name || user?.username || 'U')[0]}
          </div>
          <div>
            <h1 className="font-display text-3xl font-semibold text-[#17211E]">
              {user?.first_name || user?.last_name
                ? `${user?.first_name || ''} ${user?.last_name || ''}`.trim()
                : user?.username}
            </h1>
            <p className="text-sm text-[#52615B]">{user?.email}</p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => {
            logout();
            navigate('/');
          }}
          className="inline-flex items-center gap-1.5 rounded-full border border-[#C25E2E]/25 bg-white px-4 py-2 text-xs font-semibold text-[#C25E2E] hover:bg-[#C25E2E] hover:text-white transition cursor-pointer"
        >
          <LogOut className="h-3.5 w-3.5" />
          Sign out
        </button>
      </header>

      {/* Account linking status */}
      <section className="rounded-2xl border border-[#1F5A52]/20 bg-[#1F5A52]/6 p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <ShieldCheck className="h-5 w-5 text-[#1F5A52]" />
          <div>
            <p className="text-xs font-semibold text-[#17211E]">
              User ID: <code className="font-mono">{user?.id}</code>
            </p>
            <p className="text-[11px] text-[#52615B]">
              Linked sign-in methods:{' '}
              <span className="font-semibold text-[#17211E] capitalize">
                {providers.join(' · ')}
              </span>
            </p>
          </div>
        </div>
        <span className="rounded-full bg-white border border-[#17211E]/10 px-3 py-1 text-[11px] font-semibold text-[#1F5A52]">
          PATCH /auth/me/
        </span>
      </section>

      {error && (
        <ErrorState title="Could not update profile" message={error.message} code={error.code} />
      )}

      {saved && (
        <div className="flex items-center gap-2 rounded-xl border border-[#1F5A52]/25 bg-[#1F5A52]/10 px-4 py-2.5 text-xs font-semibold text-[#1F5A52]">
          <CheckCircle2 className="h-4 w-4" /> Profile updated successfully.
        </div>
      )}

      <form
        onSubmit={handleSave}
        className="rounded-[24px] border border-[#17211E]/10 bg-white p-6 shadow-sm space-y-4"
      >
        <h2 className="font-display text-2xl font-semibold text-[#17211E] flex items-center gap-2">
          <User className="h-5 w-5 text-[#C25E2E]" /> Traveller details
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="pf-first" className="block text-xs font-semibold uppercase tracking-[0.06em] text-[#52615B] mb-1.5">
              First name
            </label>
            <input
              id="pf-first"
              type="text"
              value={form.first_name}
              onChange={(e) => setForm((f) => ({ ...f, first_name: e.target.value }))}
              className="w-full rounded-xl border border-[#17211E]/15 bg-[#FBF9F4] px-3.5 py-2.5 text-sm text-[#17211E] focus:border-[#1F5A52] focus:outline-none"
            />
          </div>
          <div>
            <label htmlFor="pf-last" className="block text-xs font-semibold uppercase tracking-[0.06em] text-[#52615B] mb-1.5">
              Last name
            </label>
            <input
              id="pf-last"
              type="text"
              value={form.last_name}
              onChange={(e) => setForm((f) => ({ ...f, last_name: e.target.value }))}
              className="w-full rounded-xl border border-[#17211E]/15 bg-[#FBF9F4] px-3.5 py-2.5 text-sm text-[#17211E] focus:border-[#1F5A52] focus:outline-none"
            />
          </div>
          <div>
            <label htmlFor="pf-city" className="block text-xs font-semibold uppercase tracking-[0.06em] text-[#52615B] mb-1.5">
              Home city
            </label>
            <input
              id="pf-city"
              type="text"
              value={form.home_city}
              onChange={(e) => setForm((f) => ({ ...f, home_city: e.target.value }))}
              placeholder="e.g., Chennai"
              className="w-full rounded-xl border border-[#17211E]/15 bg-[#FBF9F4] px-3.5 py-2.5 text-sm text-[#17211E] focus:border-[#1F5A52] focus:outline-none"
            />
          </div>
          <div>
            <label htmlFor="pf-currency" className="block text-xs font-semibold uppercase tracking-[0.06em] text-[#52615B] mb-1.5">
              Preferred currency
            </label>
            <select
              id="pf-currency"
              value={form.preferred_currency}
              onChange={(e) => setForm((f) => ({ ...f, preferred_currency: e.target.value }))}
              className="w-full rounded-xl border border-[#17211E]/15 bg-[#FBF9F4] px-3.5 py-2.5 text-sm font-semibold text-[#17211E] focus:border-[#1F5A52] focus:outline-none"
            >
              <option value="INR">INR (₹)</option>
              <option value="USD">USD ($)</option>
              <option value="EUR">EUR (€)</option>
              <option value="GBP">GBP (£)</option>
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="pf-bio" className="block text-xs font-semibold uppercase tracking-[0.06em] text-[#52615B] mb-1.5">
            Travel bio
          </label>
          <textarea
            id="pf-bio"
            rows={3}
            value={form.bio}
            onChange={(e) => setForm((f) => ({ ...f, bio: e.target.value }))}
            placeholder="Share your favorite travel styles, pace, or interests..."
            className="w-full rounded-xl border border-[#17211E]/15 bg-[#FBF9F4] px-3.5 py-2.5 text-sm text-[#17211E] focus:border-[#1F5A52] focus:outline-none"
          />
        </div>

        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 rounded-full bg-[#17211E] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#1F5A52] transition disabled:opacity-60 cursor-pointer"
        >
          {saving && <Loader2 className="h-4 w-4 animate-spin" />}
          Save profile
        </button>
      </form>
    </main>
  );
}
