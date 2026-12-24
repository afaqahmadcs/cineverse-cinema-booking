import { ChevronDown, Play, Ticket } from 'lucide-react';
import { cn, formatCurrency } from '../../utils/formatters';

/**
 * Image-first Netflix-style 16:9 movie card.
 * - Clean poster presentation at rest with restrained typography.
 * - Desktop hover expands smoothly with edge-aware transform origin and reveals
 *   a #181818 preview drawer with circular cinema booking actions.
 */
export default function MovieCard({
  movie,
  badgeVariant = 'none', // 'none' | 'format' | 'release'
  edgeAlign = 'center', // 'left' | 'center' | 'right'
  onSelect,
  onBook,
}) {
  const isUpcoming = movie.status === 'upcoming';
  const primaryFormat = movie.formats ? movie.formats.split(' • ')[0] : null;

  const originClass =
    edgeAlign === 'left'
      ? 'origin-left'
      : edgeAlign === 'right'
        ? 'origin-right'
        : 'origin-center';

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onSelect?.(movie);
    }
  };

  return (
    <div
      className="nf-card-wrap group/card relative shrink-0 w-[44vw] sm:w-[30.2vw] md:w-[22.7vw] lg:w-[18.1vw] focus-within:z-40 hover:z-40"
    >
      <article
        tabIndex={0}
        role="button"
        aria-label={`${movie.title} details`}
        onClick={() => onSelect?.(movie)}
        onKeyDown={handleKeyDown}
        className={cn(
          'nf-card-shell relative cursor-pointer overflow-visible rounded-[4px] bg-surface-card focus:outline-none focus-visible:ring-2 focus-visible:ring-white',
          originClass
        )}
      >
        {/* 16:9 Image Frame */}
        <div className="relative aspect-video w-full overflow-hidden rounded-[4px] bg-surface-card lg:group-hover/card:rounded-b-none">
          <img
            src={movie.poster}
            alt={movie.title}
            loading="lazy"
            className="h-full w-full object-cover object-center"
          />

          {/* Subtle bottom fade only for title watermark readability */}
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent"
            aria-hidden="true"
          />

          {/* Tiny authentic CineVerse monogram badge top-left (restrained Netflix N equivalent) */}
          {!isUpcoming && badgeVariant === 'none' && (
            <img
              src="/assets/branding/cineverse-mark.svg"
              alt=""
              aria-hidden="true"
              className="absolute left-2 top-2 h-4 w-4 opacity-95 drop-shadow"
            />
          )}

          {/* Contextual Badges only where meaningful */}
          {badgeVariant === 'format' && primaryFormat && (
            <span className="absolute left-2 top-2 rounded-[2px] bg-black/75 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-sm">
              {primaryFormat}
            </span>
          )}

          {badgeVariant === 'release' && movie.releaseLabel && (
            <span className="absolute left-0 top-2 rounded-r-[2px] bg-primary px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white shadow">
              {movie.releaseLabel.replace('Releases ', '')}
            </span>
          )}

          {/* Minimal Title Stamp (no cluttered permanent text blocks) */}
          <div className="absolute inset-x-0 bottom-0 px-2.5 pb-2">
            <h3 className="truncate text-[13px] font-bold tracking-tight text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.95)] sm:text-[14px]">
              {movie.title}
            </h3>
          </div>
        </div>

        {/* Desktop Netflix Hover Popout Info Drawer */}
        <div className="nf-card-drawer absolute inset-x-0 top-full hidden rounded-b-[4px] bg-surface-secondary px-3 pb-3 pt-2.5 shadow-[0_18px_36px_rgba(0,0,0,0.85)] lg:block">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                aria-label={isUpcoming ? `Details for ${movie.title}` : `Book tickets for ${movie.title}`}
                onClick={(e) => {
                  e.stopPropagation();
                  if (isUpcoming) onSelect?.(movie);
                  else onBook?.(movie);
                }}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#141414] transition-colors hover:bg-white/80"
              >
                <Ticket size={14} strokeWidth={2.4} />
              </button>

              {movie.trailerUrl && (
                <a
                  href={movie.trailerUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Watch ${movie.title} trailer`}
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/50 text-white transition-colors hover:border-white hover:bg-white/10"
                >
                  <Play size={13} fill="currentColor" />
                </a>
              )}
            </div>

            <button
              type="button"
              aria-label={`More info about ${movie.title}`}
              onClick={(e) => {
                e.stopPropagation();
                onSelect?.(movie);
              }}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/50 text-white transition-colors hover:border-white hover:bg-white/10"
            >
              <ChevronDown size={16} />
            </button>
          </div>

          <div className="mt-2.5 flex flex-wrap items-center gap-1.5 text-[11px] font-medium">
            {movie.pricePkr && (
              <span className="font-bold text-[#46d369]">
                {formatCurrency(movie.pricePkr)}
              </span>
            )}
            {movie.rating && (
              <span className="border border-white/35 px-1 py-[1px] text-[10px] leading-none text-[#e5e5e5]">
                {movie.rating}
              </span>
            )}
            <span className="text-[#d4d4d8]">{movie.duration}</span>
            {primaryFormat && (
              <span className="rounded-[2px] border border-white/30 px-1 py-[1px] text-[9px] font-semibold uppercase leading-none text-[#d4d4d8]">
                {primaryFormat}
              </span>
            )}
          </div>

          <p className="mt-1.5 truncate text-[11px] text-[#bcbcc2]">
            {movie.genre} • {movie.year}
          </p>
        </div>
      </article>
    </div>
  );
}
