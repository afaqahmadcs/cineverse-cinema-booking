import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import MovieCard from './MovieCard';
import { cn } from '../../utils/formatters';

/**
 * Edge-to-edge Netflix-style horizontal movie row.
 * - Tight card gaps (`6px–8px`), full-height side scroll arrows on hover,
 *   and subtle pagination dashes appearing in the header on row hover.
 */
export default function MovieCarousel({
  id,
  title,
  actionLabel = 'Explore All',
  actionTo,
  movies = [],
  badgeVariant = 'none',
  onSelectMovie,
  onBookMovie,
}) {
  const trackRef = useRef(null);
  const [page, setPage] = useState(0);

  if (!movies.length) return null;

  const totalPages = Math.max(1, Math.ceil(movies.length / 4));

  const scrollTrack = (direction) => {
    const el = trackRef.current;
    if (!el) return;
    const distance = Math.max(el.clientWidth * 0.82, 300);
    el.scrollBy({
      left: direction === 'left' ? -distance : distance,
      behavior: 'smooth',
    });
    setPage((prev) =>
      direction === 'left'
        ? Math.max(0, prev - 1)
        : Math.min(totalPages - 1, prev + 1)
    );
  };

  return (
    <section id={id} className="group/row relative z-10 hover:z-30">
      {/* Compact Netflix Row Header */}
      <div className="mb-1.5 flex items-baseline justify-between gap-4 px-[4%] sm:mb-2">
        <div className="flex items-baseline gap-2.5">
          <h2 className="text-[17px] font-bold tracking-[-0.01em] text-[#e5e5e5] transition-colors group-hover/row:text-white sm:text-[20px] lg:text-[22px]">
            {title}
          </h2>
          {actionTo && (
            <Link
              to={actionTo}
              className="hidden items-center gap-0.5 text-[12px] font-semibold text-[#54b9c5] opacity-0 transition-all duration-200 group-hover/row:translate-x-0.5 group-hover/row:opacity-100 sm:inline-flex"
            >
              {actionLabel}
              <ChevronRight size={13} strokeWidth={2.8} />
            </Link>
          )}
        </div>

        {/* Subtle Netflix Pagination Dashes */}
        {totalPages > 1 && (
          <div className="hidden items-center gap-[3px] opacity-0 transition-opacity duration-200 group-hover/row:opacity-100 md:flex">
            {Array.from({ length: totalPages }).map((_, idx) => (
              <span
                key={idx}
                className={cn(
                  'h-[2px] w-3.5 transition-colors',
                  idx === page ? 'bg-[#e5e5e5]' : 'bg-[#4d4d4d]'
                )}
              />
            ))}
          </div>
        )}
      </div>

      {/* Edge-to-Edge Track Wrapper — overflow-y visible so hover popout drawers never clip */}
      <div className="relative">
        <button
          type="button"
          onClick={() => scrollTrack('left')}
          aria-label={`Scroll ${title} left`}
          className="absolute bottom-3 left-0 top-1 z-30 hidden w-[4%] min-w-[42px] items-center justify-center rounded-r-[4px] bg-[#141414]/65 text-white opacity-0 backdrop-blur-[2px] transition-all duration-150 hover:bg-[#141414]/85 group-hover/row:opacity-100 md:flex"
        >
          <ChevronLeft size={30} strokeWidth={2.2} />
        </button>

        <div
          ref={trackRef}
          className="no-scrollbar flex items-stretch gap-1.5 overflow-x-auto scroll-smooth px-[4%] pb-10 pt-1 sm:gap-2 lg:pb-16"
          style={{ marginBottom: '-2.75rem' }}
        >
          {movies.map((movie, idx) => (
            <MovieCard
              key={movie.id}
              movie={movie}
              badgeVariant={badgeVariant}
              edgeAlign={
                idx === 0
                  ? 'left'
                  : idx === movies.length - 1
                    ? 'right'
                    : 'center'
              }
              onSelect={onSelectMovie}
              onBook={onBookMovie}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={() => scrollTrack('right')}
          aria-label={`Scroll ${title} right`}
          className="absolute bottom-3 right-0 top-1 z-30 hidden w-[4%] min-w-[42px] items-center justify-center rounded-l-[4px] bg-[#141414]/65 text-white opacity-0 backdrop-blur-[2px] transition-all duration-150 hover:bg-[#141414]/85 group-hover/row:opacity-100 md:flex"
        >
          <ChevronRight size={30} strokeWidth={2.2} />
        </button>
      </div>
    </section>
  );
}
