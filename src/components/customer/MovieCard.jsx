import { Info, Ticket } from 'lucide-react';
import { formatCurrency } from '../../utils/formatters';

/**
 * Landscape 16:9 movie card matching Stitch `cineverse_desktop_homepage`
 * with subtle hover zoom and action panel.
 */
export default function MovieCard({
  movie,
  badgeVariant = 'none', // 'none' | 'format' | 'release'
  onSelect,
  onBook,
}) {
  const isUpcoming = movie.status === 'upcoming';

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onSelect?.(movie);
    }
  };

  return (
    <article
      tabIndex={0}
      role="button"
      aria-label={`${movie.title} details`}
      onClick={() => onSelect?.(movie)}
      onKeyDown={handleKeyDown}
      className="movie-card group relative aspect-video w-[240px] shrink-0 cursor-pointer overflow-hidden rounded-sm bg-surface-card transition-transform duration-card-expand ease-card-expand hover:z-20 hover:scale-[1.05] focus:z-20 focus:outline-none focus:ring-2 focus:ring-primary sm:w-[272px] md:w-[292px]"
    >
      <img
        src={movie.poster}
        alt={movie.title}
        loading="lazy"
        className="h-full w-full object-cover object-center transition-transform duration-card-expand ease-card-expand group-hover:scale-105"
      />

      {/* Bottom dark gradient for crisp text contrast */}
      <div
        className="absolute inset-0 bg-gradient-to-t from-surface from-20% via-surface/65 via-55% to-transparent"
        aria-hidden="true"
      />

      {/* Contextual top-left badge */}
      {badgeVariant === 'format' && movie.formats && (
        <span className="absolute left-2.5 top-2.5 rounded-sm border border-outline/70 bg-surface/90 px-2 py-0.5 text-label-sm font-semibold text-white backdrop-blur-sm">
          {movie.formats}
        </span>
      )}

      {badgeVariant === 'release' && movie.releaseLabel && (
        <span className="absolute left-2.5 top-2.5 rounded-sm bg-primary px-2 py-0.5 text-label-sm font-semibold text-white shadow-sm">
          {movie.releaseLabel}
        </span>
      )}

      {/* Card footer metadata & hover CTAs */}
      <div className="absolute inset-x-0 bottom-0 z-10 flex flex-col gap-1 p-3">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-title text-title-md font-bold leading-tight text-white line-clamp-1">
            {movie.title}
          </h3>
          {movie.rating && (
            <span className="shrink-0 rounded-sm border border-outline/80 bg-surface/75 px-1 py-0.5 text-[10px] font-semibold text-on-surface-secondary">
              {movie.rating}
            </span>
          )}
        </div>

        <p className="text-body-sm text-on-surface-secondary line-clamp-1">
          {movie.genre} • {movie.year} • {movie.duration}
        </p>

        <div className="card-hover-panel flex items-center gap-1.5 pt-1.5">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              if (isUpcoming) {
                onSelect?.(movie);
              } else {
                onBook?.(movie);
              }
            }}
            className="inline-flex flex-1 items-center justify-center gap-1 rounded-sm bg-primary px-2.5 py-1.5 text-label-sm font-bold uppercase tracking-wide text-white transition-colors hover:bg-accent-red-hover"
          >
            {isUpcoming ? (
              <>
                <Info size={13} />
                Details
              </>
            ) : (
              <>
                <Ticket size={13} />
                Book {movie.pricePkr ? `• ${formatCurrency(movie.pricePkr)}` : ''}
              </>
            )}
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onSelect?.(movie);
            }}
            aria-label={`More info about ${movie.title}`}
            className="inline-flex items-center justify-center rounded-sm bg-surface-elevated px-2.5 py-1.5 text-label-sm font-semibold text-white transition-colors hover:bg-secondary-action"
          >
            <Info size={14} />
          </button>
        </div>
      </div>
    </article>
  );
}
