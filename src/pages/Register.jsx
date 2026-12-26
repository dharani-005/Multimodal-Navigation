import { useState, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Compass, Loader2, ShieldCheck } from 'lucide-react';
import GoogleSignInButton from '../components/GoogleSignInButton';
import ErrorState from '../components/ErrorState';
import { useAuth } from '../auth/AuthProvider';
import { normalizeApiError } from '../api/client';

export default function Register() {
  const { register, googleSignIn } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    username: '',
    email: '',
    first_name: '',
    last_name: '',
    password: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password.length < 6) {
      setError({ code: 'validation_error', message: 'Password must be at least 6 characters long.' });
      return;
    }
    setLoading(true);
    setError(null);
    try {
      await register({
        username: form.username.trim(),
        email: form.email.trim(),
        first_name: form.first_name.trim(),
        last_name: form.last_name.trim(),
        password: form.password,
      });
      navigate('/', { replace: true });
    } catch (err) {
      setError(normalizeApiError(err));
    } finally {
      setLoading(false);
    }
  };

  const handleGoogle = useCallback(
    async (idToken, mockProfile) => {
      setLoading(true);
      setError(null);
      try {
        await googleSignIn(idToken, mockProfile);
        navigate('/', { replace: true });
      } catch (err) {
        setError(normalizeApiError(err));
      } finally {
        setLoading(false);
      }
    },
    [googleSignIn, navigate]
  );

  return (
    <main className="mx-auto max-w-[960px] px-4 sm:px-6 py-10 sm:py-14">
      <div className="grid grid-cols-1 md:grid-cols-12 overflow-hidden rounded-[28px] border border-[#17211E]/12 bg-white shadow-sm">
        <div className="md:col-span-5 bg-[#1F5A52] text-[#FBF9F4] p-7 sm:p-9 flex flex-col justify-between gap-8">
          <div className="space-y-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15">
              <Compass className="h-5 w-5" />
            </div>
            <h1 className="font-display text-3xl font-semibold leading-tight">
              Start planning smarter routes
            </h1>
            <p className="text-sm text-[#FBF9F4]/80 leading-relaxed">
              Save AI-generated itineraries, edit personal notes, and switch freely between password login and Google Sign-In.
            </p>
          </div>
          <div className="rounded-2xl bg-black/15 border border-white/12 p-4 space-y-1.5 text-xs text-[#FBF9F4]/88">
            <p className="inline-flex items-center gap-1.5 font-semibold text-[#F4C462]">
              <ShieldCheck className="h-4 w-4" /> Same verified email = same account
            </p>
            <p className="leading-relaxed">
              If you later tap “Continue with Google” using the same verified email, Django links it automatically to this account.
            </p>
          </div>
        </div>

        <div className="md:col-span-7 p-7 sm:p-9 space-y-5">
          <div>
            <h2 className="font-display text-2xl font-semibold text-[#17211E]">Create account</h2>
            <p className="text-xs text-[#52615B] mt-1">
              Sign up with Google or fill in your details below.
            </p>
          </div>

          <GoogleSignInButton onCredential={handleGoogle} disabled={loading} />

          <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.1em] text-[#7D8A84]">
            <span className="h-px flex-1 bg-[#17211E]/10" />
            or register with email
            <span className="h-px flex-1 bg-[#17211E]/10" />
          </div>

          {error && (
            <ErrorState
              title="Registration failed"
              message={error.message}
              code={error.code}
            />
          )}

          <form onSubmit={handleSubmit} className="space-y-3.5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label htmlFor="first_name" className="block text-xs font-semibold uppercase tracking-[0.06em] text-[#52615B] mb-1">
                  First name
                </label>
                <input
                  id="first_name"
                  type="text"
                  value={form.first_name}
                  onChange={update('first_name')}
                  placeholder="Optional"
                  className="w-full rounded-xl border border-[#17211E]/15 bg-[#FBF9F4] px-3.5 py-2 text-sm text-[#17211E] focus:border-[#1F5A52] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="last_name" className="block text-xs font-semibold uppercase tracking-[0.06em] text-[#52615B] mb-1">
                  Last name
                </label>
                <input
                  id="last_name"
                  type="text"
                  value={form.last_name}
                  onChange={update('last_name')}
                  placeholder="Optional"
                  className="w-full rounded-xl border border-[#17211E]/15 bg-[#FBF9F4] px-3.5 py-2 text-sm text-[#17211E] focus:border-[#1F5A52] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label htmlFor="username" className="block text-xs font-semibold uppercase tracking-[0.06em] text-[#52615B] mb-1">
                Username
              </label>
              <input
                id="username"
                type="text"
                required
                value={form.username}
                onChange={update('username')}
                placeholder="traveler_name"
                className="w-full rounded-xl border border-[#17211E]/15 bg-[#FBF9F4] px-3.5 py-2 text-sm text-[#17211E] focus:border-[#1F5A52] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-xs font-semibold uppercase tracking-[0.06em] text-[#52615B] mb-1">
                Email
              </label>
              <input
                id="email"
                type="email"
                required
                value={form.email}
                onChange={update('email')}
                placeholder="you@example.com"
                className="w-full rounded-xl border border-[#17211E]/15 bg-[#FBF9F4] px-3.5 py-2 text-sm text-[#17211E] focus:border-[#1F5A52] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="reg-password" className="block text-xs font-semibold uppercase tracking-[0.06em] text-[#52615B] mb-1">
                Password
              </label>
              <input
                id="reg-password"
                type="password"
                required
                minLength={6}
                value={form.password}
                onChange={update('password')}
                placeholder="Minimum 6 characters"
                className="w-full rounded-xl border border-[#17211E]/15 bg-[#FBF9F4] px-3.5 py-2 text-sm text-[#17211E] focus:border-[#1F5A52] focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-[#C25E2E] py-2.5 text-sm font-semibold text-white hover:bg-[#9F4920] transition disabled:opacity-60 cursor-pointer"
            >
              {loading && <Loader2 className="h-4 w-4 animate-spin" />}
              Create account
            </button>
          </form>

          <p className="text-center text-xs text-[#52615B]">
            Already have an account?{' '}
            <Link to="/login" className="font-semibold text-[#1F5A52] hover:underline">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}
