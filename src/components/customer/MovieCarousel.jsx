import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import MovieCard from './MovieCard';

/**
 * Reusable horizontal 16:9 movie carousel with desktop hover arrows
 * and touch-friendly horizontal scrolling on tablet/mobile.
 */
export default function MovieCarousel({
  id,
  title,
  subtitle,
  actionLabel = 'View All',
  actionTo,
  movies = [],
  badgeVariant = 'none',
  onSelectMovie,
  onBookMovie,
}) {
  const trackRef = useRef(null);

  if (!movies.length) return null;

  const scrollTrack = (direction) => {
    const el = trackRef.current;
    if (!el) return;
    const distance = Math.max(el.clientWidth * 0.75, 320);
    el.scrollBy({
      left: direction === 'left' ? -distance : distance,
      behavior: 'smooth',
    });
  };

  return (
    <section id={id} className="group/row relative">
      <div className="mx-auto mb-3 flex max-w-[1440px] items-baseline justify-between gap-4 px-4 sm:px-6 lg:px-12">
        <div>
          <h2 className="font-headline text-headline-md font-bold text-white sm:text-headline-lg">
            {title}
          </h2>
          {subtitle && (
            <p className="mt-0.5 text-body-sm text-on-surface-secondary">{subtitle}</p>
          )}
        </div>
        {actionTo && (
          <Link
            to={actionTo}
            className="shrink-0 text-label-md text-on-surface-secondary transition-colors hover:text-white"
          >
            {actionLabel}
          </Link>
        )}
      </div>

      <div className="relative">
        <button
          type="button"
          onClick={() => scrollTrack('left')}
          aria-label={`Scroll ${title} left`}
          className="absolute inset-y-2 left-0 z-30 hidden w-12 items-center justify-center bg-gradient-to-r from-surface via-surface/85 to-transparent text-white opacity-0 transition-opacity duration-state-change hover:text-primary group-hover/row:opacity-100 md:flex"
        >
          <ChevronLeft size={28} />
        </button>

        <div
          ref={trackRef}
          className="no-scrollbar mx-auto flex max-w-[1440px] items-stretch gap-3 overflow-x-auto scroll-smooth px-4 py-3 sm:px-6 md:gap-4 lg:px-12"
        >
          {movies.map((movie) => (
            <MovieCard
              key={movie.id}
              movie={movie}
              badgeVariant={badgeVariant}
              onSelect={onSelectMovie}
              onBook={onBookMovie}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={() => scrollTrack('right')}
          aria-label={`Scroll ${title} right`}
          className="absolute inset-y-2 right-0 z-30 hidden w-12 items-center justify-center bg-gradient-to-l from-surface via-surface/85 to-transparent text-white opacity-0 transition-opacity duration-state-change hover:text-primary group-hover/row:opacity-100 md:flex"
        >
          <ChevronRight size={28} />
        </button>
      </div>
    </section>
  );
}
