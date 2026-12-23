import { Link, Outlet } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Logo } from '../components/common';
import { ROUTES } from '../routes/routePaths';

export default function AuthLayout() {
  return (
    <div className="relative flex min-h-screen flex-col bg-surface text-on-surface">
      {/* Subtle cinematic radial glow */}
      <div
        className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(229,9,20,0.16),_transparent_60%)]"
        aria-hidden="true"
      />

      <header className="relative z-10 mx-auto flex w-full max-w-[1440px] items-center justify-between px-4 py-5 sm:px-6 lg:px-12">
        <Logo to={ROUTES.HOME} size="md" />
        <Link
          to={ROUTES.HOME}
          className="inline-flex items-center gap-1.5 rounded border border-outline bg-surface-card/80 px-3 py-1.5 text-label-sm text-on-surface-secondary transition-colors hover:border-primary hover:text-white"
        >
          <ArrowLeft size={14} />
          Back to Home
        </Link>
      </header>

      <main className="relative z-10 flex flex-1 items-center justify-center px-4 py-8">
        <div className="w-full max-w-4xl">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
