import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
  Bell,
  ChevronDown,
  Menu,
  Search,
  ShieldCheck,
  Ticket,
  User,
  X,
} from 'lucide-react';
import { Logo } from '../components/common';
import { ROUTES } from '../routes/routePaths';
import { cn } from '../utils/formatters';

const NAV_ITEMS = [
  { label: 'Home', to: ROUTES.HOME, end: true },
  { label: 'Movies', to: ROUTES.MOVIES },
  { label: 'Now Showing', to: '/#now-showing', hash: true },
  { label: 'Coming Soon', to: '/#upcoming-movies', hash: true },
  { label: 'My Bookings', to: ROUTES.MY_BOOKINGS },
];

const ALERTS = [
  {
    title: 'Eclipse Protocol — IMAX Open',
    detail: 'Prime evening seats now available across Lahore cinemas.',
    to: '/movies/eclipse-protocol',
  },
  {
    title: 'Lahore Noir — Premiere Week',
    detail: 'Gold Class & 2D showtimes live starting Rs 1,200.',
    to: '/movies/lahore-noir',
  },
];

export default function CustomerLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const searchInputRef = useRef(null);
  const dropdownZoneRef = useRef(null);
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const isHome = pathname === ROUTES.HOME;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [pathname]);

  useEffect(() => {
    if (searchOpen) searchInputRef.current?.focus();
  }, [searchOpen]);

  useEffect(() => {
    const closeMenus = (e) => {
      if (dropdownZoneRef.current && !dropdownZoneRef.current.contains(e.target)) {
        setNotifOpen(false);
        setProfileOpen(false);
      }
    };
    document.addEventListener('mousedown', closeMenus);
    return () => document.removeEventListener('mousedown', closeMenus);
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setSearchOpen(false);
    navigate(ROUTES.MOVIES);
  };

  const useTransparentHeader = isHome && !scrolled && !mobileOpen;

  return (
    <div className="flex min-h-screen w-full max-w-[100vw] flex-col bg-surface text-on-surface overflow-x-clip">
      {/* Netflix-style 68px Fixed Top Navbar */}
      <header
        className={cn(
          'z-50 w-full transition-colors duration-300',
          isHome ? 'fixed inset-x-0 top-0' : 'sticky top-0',
          useTransparentHeader
            ? 'bg-gradient-to-b from-black/80 via-black/40 to-transparent'
            : 'bg-surface border-b border-outline/40'
        )}
      >
        <div className="flex h-[64px] w-full items-center justify-between gap-2 px-[4%] sm:h-[68px] sm:gap-4">
          {/* Left Cluster: Logo + Primary Links */}
          <div className="flex items-center gap-5 lg:gap-9">
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle navigation"
              className="rounded-sm p-1.5 text-white hover:bg-white/10 lg:hidden"
            >
              {mobileOpen ? <X size={21} /> : <Menu size={21} />}
            </button>

            <Logo to={ROUTES.HOME} size="md" variant="horizontal" className="hidden sm:inline-flex" />
            <Logo to={ROUTES.HOME} size="md" variant="compact" className="sm:hidden" />

            <nav aria-label="Primary navigation" className="hidden items-center gap-5 lg:flex">
              {NAV_ITEMS.map((item) =>
                item.hash ? (
                  <a
                    key={item.label}
                    href={item.to}
                    className="text-[14px] font-medium text-[#e5e5e5] transition-colors duration-150 hover:text-[#b3b3b3] whitespace-nowrap"
                  >
                    {item.label}
                  </a>
                ) : (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.end}
                    className={({ isActive }) =>
                      cn(
                        'text-[14px] transition-colors duration-150 whitespace-nowrap',
                        isActive
                          ? 'font-bold text-white'
                          : 'font-medium text-[#e5e5e5] hover:text-[#b3b3b3]'
                      )
                    }
                  >
                    {item.label}
                  </NavLink>
                )
              )}
            </nav>
          </div>

          {/* Right Cluster: Separated Admin Link, Search, Cinema Alerts, Profile Avatar */}
          <div ref={dropdownZoneRef} className="flex shrink-0 items-center gap-2 sm:gap-4">
            {/* Visually Separated Admin Link */}
            <Link
              to={ROUTES.ADMIN_DASHBOARD}
              className="hidden items-center gap-1.5 border-r border-white/20 pr-4 text-[13px] font-medium text-[#d4d4d8] transition-colors hover:text-white md:inline-flex"
            >
              <ShieldCheck size={15} className="text-primary" />
              Admin
            </Link>

            {/* Expandable Inline Search */}
            <form onSubmit={handleSearchSubmit} className="flex items-center">
              {searchOpen ? (
                <div className="flex items-center border border-white/85 bg-surface/90 px-2 py-1 backdrop-blur-sm sm:px-2.5 sm:py-1.5">
                  <Search size={15} className="mr-1.5 shrink-0 text-white sm:mr-2" />
                  <input
                    ref={searchInputRef}
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Titles, genres, cinemas"
                    aria-label="Search movies"
                    className="w-28 border-0 bg-transparent p-0 text-[12px] text-white placeholder:text-muted focus:ring-0 sm:w-52 sm:text-[13px]"
                  />
                  <button
                    type="button"
                    aria-label="Close search"
                    onClick={() => {
                      setSearchQuery('');
                      setSearchOpen(false);
                    }}
                    className="ml-1 text-muted hover:text-white"
                  >
                    <X size={15} />
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  aria-label="Search movies"
                  onClick={() => setSearchOpen(true)}
                  className="rounded-full p-1.5 text-white transition-opacity hover:opacity-75"
                >
                  <Search size={19} strokeWidth={2.2} />
                </button>
              )}
            </form>

            {/* Cinema Alerts Bell */}
            <div className="relative">
              <button
                type="button"
                aria-label="Cinema alerts"
                aria-expanded={notifOpen}
                onClick={() => {
                  setProfileOpen(false);
                  setNotifOpen((prev) => !prev);
                }}
                className="relative rounded-full p-1.5 text-white transition-opacity hover:opacity-75"
              >
                <Bell size={19} strokeWidth={2.1} />
                <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-primary" />
              </button>

              {notifOpen && (
                <div className="absolute right-0 top-11 z-50 w-72 border border-outline bg-surface-secondary/95 shadow-2xl backdrop-blur-md">
                  <div className="flex items-center justify-between border-b border-outline px-4 py-2.5">
                    <span className="text-[13px] font-semibold text-white">Cinema Alerts</span>
                    <span className="text-[11px] font-semibold text-primary">2 New</span>
                  </div>
                  <div className="divide-y divide-outline/70">
                    {ALERTS.map((alert) => (
                      <Link
                        key={alert.title}
                        to={alert.to}
                        onClick={() => setNotifOpen(false)}
                        className="block px-4 py-3 transition-colors hover:bg-surface-card"
                      >
                        <p className="text-[13px] font-semibold text-white">{alert.title}</p>
                        <p className="mt-0.5 text-[12px] text-muted">{alert.detail}</p>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Netflix-style Square Avatar Account Menu */}
            <div className="relative">
              <button
                type="button"
                aria-label="Account menu"
                aria-expanded={profileOpen}
                onClick={() => {
                  setNotifOpen(false);
                  setProfileOpen((prev) => !prev);
                }}
                className="group flex items-center gap-1.5 focus:outline-none"
              >
                <img
                  src="/assets/avatars/zainab-raza.jpg"
                  alt="Account profile"
                  className="h-8 w-8 rounded-[4px] object-cover ring-1 ring-white/15 transition-all group-hover:ring-white/50"
                />
                <ChevronDown
                  size={15}
                  className={cn(
                    'hidden text-white transition-transform duration-200 sm:block',
                    profileOpen && 'rotate-180'
                  )}
                />
              </button>

              {profileOpen && (
                <div className="absolute right-0 top-11 z-50 w-52 border border-outline bg-surface-secondary/95 py-2 shadow-2xl backdrop-blur-md">
                  <div className="border-b border-outline px-4 pb-2.5 pt-1">
                    <p className="text-[13px] font-semibold text-white">Guest Account</p>
                    <p className="text-[11px] text-muted">Lahore • PKR (Rs)</p>
                  </div>
                  <Link
                    to={ROUTES.MY_BOOKINGS}
                    onClick={() => setProfileOpen(false)}
                    className="flex items-center gap-2.5 px-4 py-2 text-[13px] text-[#e5e5e5] transition-colors hover:bg-surface-card hover:text-white"
                  >
                    <Ticket size={14} />
                    My Bookings
                  </Link>
                  <Link
                    to={ROUTES.AUTH}
                    onClick={() => setProfileOpen(false)}
                    className="flex items-center gap-2.5 px-4 py-2 text-[13px] text-[#e5e5e5] transition-colors hover:bg-surface-card hover:text-white"
                  >
                    <User size={14} />
                    Sign In / Register
                  </Link>
                  <div className="mt-1 border-t border-outline pt-1">
                    <Link
                      to={ROUTES.ADMIN_DASHBOARD}
                      onClick={() => setProfileOpen(false)}
                      className="flex items-center gap-2.5 px-4 py-2 text-[13px] text-muted transition-colors hover:bg-surface-card hover:text-white"
                    >
                      <ShieldCheck size={14} className="text-primary" />
                      Admin Console
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Mobile Slide-Down Drawer */}
        {mobileOpen && (
          <nav
            aria-label="Mobile navigation"
            className="border-t border-outline bg-surface/98 px-[4%] py-3 backdrop-blur-md lg:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) =>
                item.hash ? (
                  <a
                    key={item.label}
                    href={item.to}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-sm px-3 py-2 text-[14px] font-medium text-[#e5e5e5] hover:bg-surface-card hover:text-white"
                  >
                    {item.label}
                  </a>
                ) : (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.end}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      cn(
                        'rounded-sm px-3 py-2 text-[14px] transition-colors',
                        isActive
                          ? 'bg-primary/15 font-bold text-white'
                          : 'font-medium text-[#e5e5e5] hover:bg-surface-card hover:text-white'
                      )
                    }
                  >
                    {item.label}
                  </NavLink>
                )
              )}
              <Link
                to={ROUTES.ADMIN_DASHBOARD}
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2 rounded-sm px-3 py-2 text-[14px] font-medium text-muted hover:bg-surface-card hover:text-white"
              >
                <ShieldCheck size={16} className="text-primary" />
                Admin Console
              </Link>
            </div>
          </nav>
        )}
      </header>

      {/* Main Content */}
      <main className="min-w-0 w-full flex-1">
        <Outlet />
      </main>

      {/* Restrained Netflix-style Footer sitting seamlessly on #141414 */}
      <footer id="footer" className="mt-auto bg-surface px-[4%] pb-10 pt-16 text-[#808080]">
        <div className="mx-auto max-w-[980px]">
          <div className="mb-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <Logo to={ROUTES.HOME} size="md" variant="footer" />
            <p className="text-[12px] text-[#808080]">
              Cinema discovery &amp; online ticket booking · Lahore · Karachi · Islamabad
            </p>
          </div>

          <div className="grid grid-cols-2 gap-x-6 gap-y-3 text-[13px] sm:grid-cols-4">
            <div className="flex flex-col gap-2.5">
              <Link to={ROUTES.MOVIES} className="hover:underline hover:text-[#b3b3b3]">
                Browse Movies
              </Link>
              <a href="/#trending-now" className="hover:underline hover:text-[#b3b3b3]">
                Trending &amp; Featured
              </a>
              <a href="/#popular-movies" className="hover:underline hover:text-[#b3b3b3]">
                Popular Movies
              </a>
            </div>
            <div className="flex flex-col gap-2.5">
              <a href="/#now-showing" className="hover:underline hover:text-[#b3b3b3]">
                Now Showing
              </a>
              <a href="/#upcoming-movies" className="hover:underline hover:text-[#b3b3b3]">
                Upcoming Releases
              </a>
              <Link to={ROUTES.MY_BOOKINGS} className="hover:underline hover:text-[#b3b3b3]">
                My Bookings
              </Link>
            </div>
            <div className="flex flex-col gap-2.5">
              <Link to={ROUTES.CHECKOUT} className="hover:underline hover:text-[#b3b3b3]">
                Checkout
              </Link>
              <Link to={ROUTES.AUTH} className="hover:underline hover:text-[#b3b3b3]">
                Sign In / Register
              </Link>
              <Link to={ROUTES.ADMIN_DASHBOARD} className="hover:underline hover:text-[#b3b3b3]">
                Admin Console
              </Link>
            </div>
            <div className="flex flex-col gap-2.5">
              <span className="text-[#808080]">IMAX &amp; Dolby Atmos</span>
              <span className="text-[#808080]">Gold Class &amp; 4DX</span>
              <span className="text-[#808080]">Booking Policy</span>
            </div>
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
            <span className="inline-block border border-[#808080] px-2.5 py-1 text-[12px] text-[#808080]">
              Currency: PKR (Rs)
            </span>
            <p className="text-[11px] text-[#808080]">
              © 2026 CineVerse Entertainment Pvt. Ltd. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
