import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  Compass,
  Map,
  Search,
  Sparkles,
  CalendarRange,
  Bookmark,
  User,
  Menu,
  X,
  LogOut,
  Database,
} from 'lucide-react';
import { useAuth } from '../auth/AuthProvider';
import { useApiStatus } from '../context/ApiStatusContext';

const NAV_ITEMS = [
  { to: '/', label: 'Explore', icon: Compass, end: true },
  { to: '/search', label: 'Search', icon: Search },
  { to: '/map', label: 'Routes', icon: Map },
  { to: '/assistant', label: 'AI Guide', icon: Sparkles },
  { to: '/planner', label: 'Planner', icon: CalendarRange },
  { to: '/trips', label: 'My Trips', icon: Bookmark, auth: true },
];

export default function Navbar({ compact = false }) {
  const { user, isAuthenticated, logout } = useAuth();
  const { usingMock } = useApiStatus();
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    setMenuOpen(false);
    navigate('/');
  };

  return (
    <header
      className={`sticky top-0 z-40 border-b border-[#17211E]/10 bg-[#FBF9F4]/92 backdrop-blur-md ${compact ? 'h-14' : 'h-16'
        }`}
    >
      <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6">
        {/* Brand */}
        <Link to="/" className="flex items-center gap-2.5 shrink-0 group">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#17211E] text-[#FBF9F4] shadow-sm transition group-hover:bg-[#1F5A52]">
            <Compass className="h-5 w-5" />
          </div>
          <div className="leading-none">
            <span className="font-display text-xl font-semibold tracking-tight text-[#17211E]">
              Wayfarer
            </span>
            <span className="hidden sm:block text-[10px] font-medium uppercase tracking-[0.14em] text-[#52615B] mt-0.5">
              Route Planner
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1 rounded-full border border-[#17211E]/10 bg-[#F3EFE6]/70 p-1">
          {NAV_ITEMS.map(({ to, label, icon: Icon, end, auth }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${isActive
                  ? 'bg-[#17211E] text-[#FBF9F4] shadow-sm'
                  : 'text-[#52615B] hover:text-[#17211E] hover:bg-white/70'
                }`
              }
            >
              <Icon className="h-3.5 w-3.5" />
              <span>{label}</span>
              {auth && !isAuthenticated && (
                <span className="h-1.5 w-1.5 rounded-full bg-[#C25E2E]/70" title="Sign in required" />
              )}
            </NavLink>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2.5">
          {usingMock && (
            <span
              title="Django API server not detected — showing realistic sample data"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-[#C88A2E]/35 bg-[#C88A2E]/10 px-2.5 py-1 text-[11px] font-semibold text-[#8A5A12]"
            >
              <Database className="h-3 w-3" />
              Preview data
            </span>
          )}

          {isAuthenticated ? (
            <div className="hidden sm:flex items-center gap-1.5">
              <Link
                to="/profile"
                className="inline-flex items-center gap-2 rounded-full border border-[#17211E]/12 bg-white px-3 py-1.5 text-xs font-semibold text-[#17211E] hover:bg-[#F3EFE6] transition"
              >
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#1F5A52] text-[10px] font-bold text-white uppercase">
                  {(user?.first_name || user?.username || 'U')[0]}
                </span>
                <span className="max-w-[100px] truncate">
                  {user?.first_name || user?.username}
                </span>
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                title="Sign out"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#17211E]/12 bg-white text-[#52615B] hover:text-[#C25E2E] hover:border-[#C25E2E]/30 transition cursor-pointer"
              >
                <LogOut className="h-3.5 w-3.5" />
              </button>
            </div>
          ) : (
            <div className="hidden sm:flex items-center gap-2">
              <Link
                to="/login"
                className="rounded-full px-3.5 py-1.5 text-xs font-semibold text-[#17211E] hover:bg-[#F3EFE6] transition"
              >
                Sign in
              </Link>
              <Link
                to="/register"
                className="rounded-full bg-[#C25E2E] px-4 py-1.5 text-xs font-semibold text-white shadow-sm hover:bg-[#9F4920] transition"
              >
                Get started
              </Link>
            </div>
          )}

          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="Toggle navigation menu"
            className="inline-flex lg:hidden h-9 w-9 items-center justify-center rounded-full border border-[#17211E]/12 bg-white text-[#17211E] cursor-pointer"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="lg:hidden border-b border-[#17211E]/10 bg-[#FBF9F4] px-4 py-3 shadow-lg">
          <div className="grid grid-cols-2 gap-2">
            {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-medium transition ${isActive
                    ? 'bg-[#17211E] text-white'
                    : 'bg-[#F3EFE6] text-[#17211E] hover:bg-[#E6DFD1]'
                  }`
                }
              >
                <Icon className="h-4 w-4" />
                {label}
              </NavLink>
            ))}
          </div>
          <div className="mt-3 pt-3 border-t border-[#17211E]/10 flex items-center justify-between gap-2">
            {isAuthenticated ? (
              <>
                <Link
                  to="/profile"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center gap-2 text-sm font-semibold text-[#17211E]"
                >
                  <User className="h-4 w-4 text-[#1F5A52]" />
                  {user?.first_name || user?.username}
                </Link>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="rounded-full border border-[#C25E2E]/30 px-3 py-1.5 text-xs font-semibold text-[#C25E2E]"
                >
                  Sign out
                </button>
              </>
            ) : (
              <div className="flex w-full gap-2">
                <Link
                  to="/login"
                  onClick={() => setMenuOpen(false)}
                  className="flex-1 rounded-full border border-[#17211E]/15 bg-white py-2 text-center text-xs font-semibold text-[#17211E]"
                >
                  Sign in
                </Link>
                <Link
                  to="/register"
                  onClick={() => setMenuOpen(false)}
                  className="flex-1 rounded-full bg-[#C25E2E] py-2 text-center text-xs font-semibold text-white"
                >
                  Get started
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
