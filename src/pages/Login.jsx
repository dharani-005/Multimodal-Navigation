import { useState, useCallback } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Compass, Loader2, ShieldCheck } from 'lucide-react';
import GoogleSignInButton from '../components/GoogleSignInButton';
import ErrorState from '../components/ErrorState';
import { useAuth } from '../auth/AuthProvider';
import { normalizeApiError } from '../api/client';

export default function Login() {
  const { login, googleSignIn } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = location.state?.from?.pathname || '/';

  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await login({ identifier: identifier.trim(), password });
      navigate(redirectTo, { replace: true });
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
        navigate(redirectTo, { replace: true });
      } catch (err) {
        setError(normalizeApiError(err));
      } finally {
        setLoading(false);
      }
    },
    [googleSignIn, navigate, redirectTo]
  );

  return (
    <main className="mx-auto max-w-[960px] px-4 sm:px-6 py-10 sm:py-14">
      <div className="grid grid-cols-1 md:grid-cols-12 overflow-hidden rounded-[28px] border border-[#17211E]/12 bg-white shadow-sm">
        {/* Left editorial panel */}
        <div className="md:col-span-5 bg-[#17211E] text-[#FBF9F4] p-7 sm:p-9 flex flex-col justify-between gap-8">
          <div className="space-y-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1F5A52]">
              <Compass className="h-5 w-5" />
            </div>
            <h1 className="font-display text-3xl font-semibold leading-tight">
              Welcome back to Wayfarer
            </h1>
            <p className="text-sm text-[#FBF9F4]/78 leading-relaxed">
              Access your saved heritage routes, AI-generated itineraries, and linked profile across sessions.
            </p>
          </div>
          <div className="rounded-2xl bg-white/8 border border-white/12 p-4 space-y-1.5 text-xs text-[#FBF9F4]/85">
            <p className="inline-flex items-center gap-1.5 font-semibold text-[#F4C462]">
              <ShieldCheck className="h-4 w-4" /> Unified account linking
            </p>
            <p className="leading-relaxed">
              Same verified email = same user account. Signing in with email/password or Google always opens the same user ID and trip history.
            </p>
          </div>
        </div>

        {/* Right form panel */}
        <div className="md:col-span-7 p-7 sm:p-9 space-y-6">
          <div>
            <h2 className="font-display text-2xl font-semibold text-[#17211E]">Sign in</h2>
            <p className="text-xs text-[#52615B] mt-1">
              Use your username or email address, or continue with Google.
            </p>
          </div>

          <GoogleSignInButton onCredential={handleGoogle} disabled={loading} />

          <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.1em] text-[#7D8A84]">
            <span className="h-px flex-1 bg-[#17211E]/10" />
            or with password
            <span className="h-px flex-1 bg-[#17211E]/10" />
          </div>

          {error && (
            <ErrorState
              title="Sign in failed"
              message={error.message}
              code={error.code}
            />
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="identifier" className="block text-xs font-semibold uppercase tracking-[0.06em] text-[#52615B] mb-1.5">
                Username or email
              </label>
              <input
                id="identifier"
                type="text"
                required
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                placeholder="explorer@wayfarer.app"
                className="w-full rounded-xl border border-[#17211E]/15 bg-[#FBF9F4] px-3.5 py-2.5 text-sm text-[#17211E] focus:border-[#1F5A52] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-xs font-semibold uppercase tracking-[0.06em] text-[#52615B] mb-1.5">
                Password
              </label>
              <input
                id="password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full rounded-xl border border-[#17211E]/15 bg-[#FBF9F4] px-3.5 py-2.5 text-sm text-[#17211E] focus:border-[#1F5A52] focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-[#C25E2E] py-2.5 text-sm font-semibold text-white hover:bg-[#9F4920] transition disabled:opacity-60 cursor-pointer"
            >
              {loading && <Loader2 className="h-4 w-4 animate-spin" />}
              Sign in
            </button>
          </form>

          <p className="text-center text-xs text-[#52615B]">
            New here?{' '}
            <Link to="/register" className="font-semibold text-[#1F5A52] hover:underline">
              Create an account
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}
