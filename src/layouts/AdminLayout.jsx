import { useState } from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import {
  Building2,
  CalendarClock,
  ExternalLink,
  Film,
  LayoutDashboard,
  LogOut,
  Menu,
  Settings,
  Ticket,
  Users,
  X,
} from 'lucide-react';
import { Logo } from '../components/common';
import { ROUTES } from '../routes/routePaths';
import { cn } from '../utils/formatters';

const ADMIN_NAV = [
  { label: 'Dashboard', to: ROUTES.ADMIN_DASHBOARD, icon: LayoutDashboard, end: true },
  { label: 'Movies', to: ROUTES.ADMIN_MOVIES, icon: Film },
  { label: 'Cinemas', to: ROUTES.ADMIN_CINEMAS, icon: Building2 },
  { label: 'Showtimes', to: ROUTES.ADMIN_SHOWTIMES, icon: CalendarClock },
  { label: 'Bookings', to: ROUTES.ADMIN_BOOKINGS, icon: Ticket },
  { label: 'Customers', to: ROUTES.ADMIN_CUSTOMERS, icon: Users },
  { label: 'Settings', to: ROUTES.ADMIN_SETTINGS, icon: Settings, badge: 'Soon' },
];

export default function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const SidebarContent = (
    <div className="flex h-full flex-col bg-surface-secondary">
      <div className="flex h-16 items-center justify-between border-b border-outline px-5">
        <Logo to={ROUTES.ADMIN_DASHBOARD} size="sm" showAdminTag />
        <button
          type="button"
          onClick={() => setSidebarOpen(false)}
          aria-label="Close sidebar"
          className="rounded p-1 text-muted hover:bg-surface-elevated hover:text-white lg:hidden"
        >
          <X size={18} />
        </button>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
        {ADMIN_NAV.map(({ label, to, icon: Icon, end, badge }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            onClick={() => setSidebarOpen(false)}
            className={({ isActive }) =>
              cn(
                'flex items-center justify-between rounded px-3 py-2.5 text-label-md transition-colors duration-state-change',
                isActive
                  ? 'bg-primary text-white shadow-sm'
                  : 'text-on-surface-secondary hover:bg-surface-elevated hover:text-white'
              )
            }
          >
            <span className="flex items-center gap-3">
              <Icon size={18} />
              {label}
            </span>
            {badge && (
              <span className="rounded-sm bg-white/10 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-muted">
                {badge}
              </span>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="border-t border-outline p-3 space-y-1">
        <Link
          to={ROUTES.HOME}
          className="flex items-center gap-3 rounded px-3 py-2 text-label-md text-on-surface-secondary transition-colors hover:bg-surface-elevated hover:text-white"
        >
          <ExternalLink size={16} />
          Customer Site
        </Link>
        <Link
          to={ROUTES.AUTH}
          className="flex items-center gap-3 rounded px-3 py-2 text-label-md text-on-surface-secondary transition-colors hover:bg-surface-elevated hover:text-white"
        >
          <LogOut size={16} />
          Sign Out
        </Link>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-surface text-on-surface">
      {/* Desktop Fixed Sidebar */}
      <aside className="hidden w-64 shrink-0 border-r border-outline lg:block">
        <div className="sticky top-0 h-screen">{SidebarContent}</div>
      </aside>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
            onClick={() => setSidebarOpen(false)}
          />
          <aside className="relative z-10 w-64 border-r border-outline">{SidebarContent}</aside>
        </div>
      )}

      {/* Main Admin Workspace */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-outline bg-surface-secondary/95 px-4 backdrop-blur-md sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open sidebar"
              className="rounded p-1.5 text-on-surface-secondary hover:bg-surface-elevated hover:text-white lg:hidden"
            >
              <Menu size={20} />
            </button>
            <span className="text-label-md font-semibold text-on-surface-secondary">
              CineVerse Administration
            </span>
          </div>
          <div className="flex items-center gap-3 text-label-sm">
            <span className="hidden rounded border border-outline bg-surface-card px-2.5 py-1 text-muted sm:inline-block">
              Currency: PKR (Rs)
            </span>
            <Link
              to={ROUTES.HOME}
              className="inline-flex items-center gap-1.5 rounded border border-outline bg-surface-card px-3 py-1.5 text-on-surface transition-colors hover:border-primary"
            >
              View Storefront
              <ExternalLink size={13} />
            </Link>
          </div>
        </header>

        <main className="flex-1 overflow-x-hidden">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
