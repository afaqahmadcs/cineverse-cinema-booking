import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { Menu, Search, ShieldCheck, Ticket, User, X } from 'lucide-react';
import { Logo } from '../components/common';
import { ROUTES } from '../routes/routePaths';
import { cn } from '../utils/formatters';

const NAV_ITEMS = [
  { label: 'Home', to: ROUTES.HOME, end: true },
  { label: 'Movies', to: ROUTES.MOVIES },
  { label: 'My Bookings', to: ROUTES.MY_BOOKINGS },
];

export default function CustomerLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const isHome = pathname === ROUTES.HOME;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [pathname]);

  const useTransparentHeader = isHome && !scrolled && !mobileOpen;

  return (
    <div className="flex min-h-screen flex-col bg-surface text-on-surface overflow-x-clip">
      {/* Top Navigation — transparent gradient over Home hero, solid dark on scroll / inner pages */}
      <header
        className={cn(
          'z-40 transition-colors duration-surface-enter',
          isHome ? 'fixed inset-x-0 top-0' : 'sticky top-0',
          useTransparentHeader
            ? 'bg-gradient-to-b from-surface/95 via-surface/65 to-transparent'
            : 'border-b border-outline/60 bg-surface/95 backdrop-blur-md'
        )}
      >
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6 md:h-20 lg:px-12">
          <div className="flex items-center gap-6 lg:gap-10">
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle navigation"
              className="rounded-sm p-1.5 text-on-surface hover:bg-surface-card md:hidden"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>

            <Logo to={ROUTES.HOME} size="md" variant="horizontal" className="hidden sm:inline-flex" />
            <Logo to={ROUTES.HOME} size="md" variant="compact" className="sm:hidden" />

            <nav aria-label="Primary navigation" className="hidden items-center gap-6 md:flex">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    cn(
                      'text-label-lg transition-colors duration-state-change',
                      isActive
                        ? 'font-semibold text-white'
                        : 'text-on-surface-secondary hover:text-white'
                    )
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              to={ROUTES.MOVIES}
              aria-label="Search movies"
              className="rounded-full p-2 text-white transition-colors hover:bg-surface-card/70"
            >
              <Search size={19} />
            </Link>
            <Link
              to={ROUTES.MY_BOOKINGS}
              aria-label="My bookings"
              className="relative rounded-full p-2 text-white transition-colors hover:bg-surface-card/70"
            >
              <Ticket size={19} />
            </Link>
            <Link
              to={ROUTES.ADMIN_DASHBOARD}
              className="hidden items-center gap-1.5 rounded-sm border border-outline/80 bg-surface-card/80 px-2.5 py-1.5 text-label-sm text-on-surface-secondary transition-colors hover:border-primary hover:text-white sm:inline-flex"
            >
              <ShieldCheck size={14} className="text-primary" />
              Admin
            </Link>
            <Link
              to={ROUTES.AUTH}
              className="inline-flex items-center gap-1.5 rounded-sm bg-primary px-3 py-1.5 text-label-sm font-semibold text-white transition-colors hover:bg-accent-red-hover"
            >
              <User size={14} />
              <span className="hidden sm:inline">Sign In</span>
            </Link>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <nav
            aria-label="Mobile navigation"
            className="border-t border-outline bg-surface-secondary px-4 py-3 md:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    cn(
                      'rounded-sm px-3 py-2 text-label-md transition-colors',
                      isActive
                        ? 'bg-primary/15 text-primary'
                        : 'text-on-surface-secondary hover:bg-surface-elevated hover:text-white'
                    )
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <Link
                to={ROUTES.ADMIN_DASHBOARD}
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2 rounded-sm px-3 py-2 text-label-md text-on-surface-secondary hover:bg-surface-elevated hover:text-white"
              >
                <ShieldCheck size={16} className="text-primary" />
                Admin Console
              </Link>
            </div>
          </nav>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* 5-Column CineVerse Footer matching Stitch reference */}
      <footer id="footer" className="mt-auto border-t border-outline bg-surface-secondary">
        <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 lg:px-12">
          <div className="grid grid-cols-1 gap-8 border-b border-outline pb-10 sm:grid-cols-2 lg:grid-cols-5">
            {/* Brand */}
            <div className="flex flex-col gap-3">
              <Logo to={ROUTES.HOME} size="md" variant="footer" />
              <p className="text-body-sm text-on-surface-secondary">
                Discover cinema releases and reserve your seats online in seconds.
              </p>
              <span className="w-fit rounded-sm border border-outline bg-surface-card px-2 py-1 text-[11px] font-semibold text-white">
                All ticket prices in PKR (Rs)
              </span>
            </div>

            {/* Explore */}
            <div className="flex flex-col gap-2">
              <h3 className="mb-1 text-label-md font-semibold text-white">Explore</h3>
              <Link
                to={ROUTES.MOVIES}
                className="text-body-sm text-on-surface-secondary transition-colors hover:text-white"
              >
                Browse Movies
              </Link>
              <a
                href="/#trending-now"
                className="text-body-sm text-on-surface-secondary transition-colors hover:text-white"
              >
                Trending Movies
              </a>
              <a
                href="/#now-showing"
                className="text-body-sm text-on-surface-secondary transition-colors hover:text-white"
              >
                Now Showing
              </a>
              <a
                href="/#upcoming-movies"
                className="text-body-sm text-on-surface-secondary transition-colors hover:text-white"
              >
                Upcoming Releases
              </a>
            </div>

            {/* Tickets & Booking */}
            <div className="flex flex-col gap-2">
              <h3 className="mb-1 text-label-md font-semibold text-white">Booking</h3>
              <Link
                to={ROUTES.MY_BOOKINGS}
                className="text-body-sm text-on-surface-secondary transition-colors hover:text-white"
              >
                My Bookings
              </Link>
              <Link
                to={ROUTES.CHECKOUT}
                className="text-body-sm text-on-surface-secondary transition-colors hover:text-white"
              >
                Checkout
              </Link>
              <Link
                to={ROUTES.AUTH}
                className="text-body-sm text-on-surface-secondary transition-colors hover:text-white"
              >
                Sign In / Register
              </Link>
            </div>

            {/* CineVerse */}
            <div className="flex flex-col gap-2">
              <h3 className="mb-1 text-label-md font-semibold text-white">Platform</h3>
              <Link
                to={ROUTES.ADMIN_DASHBOARD}
                className="text-body-sm text-on-surface-secondary transition-colors hover:text-white"
              >
                Admin Console
              </Link>
              <span className="text-body-sm text-on-surface-secondary">
                IMAX &amp; Dolby Atmos Halls
              </span>
              <span className="text-body-sm text-on-surface-secondary">
                Gold Class &amp; 4DX Screens
              </span>
            </div>

            {/* Locations */}
            <div className="flex flex-col gap-2">
              <h3 className="mb-1 text-label-md font-semibold text-white">Cinema Cities</h3>
              <span className="text-body-sm text-on-surface-secondary">Lahore</span>
              <span className="text-body-sm text-on-surface-secondary">Karachi</span>
              <span className="text-body-sm text-on-surface-secondary">Islamabad</span>
            </div>
          </div>

          <div className="flex flex-col items-start justify-between gap-2 pt-6 text-body-sm text-on-surface-secondary sm:flex-row sm:items-center">
            <p>© 2026 CineVerse Entertainment Pvt. Ltd. All rights reserved.</p>
            <p>Online Cinema Ticket Booking • Currency: PKR (Rs)</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
