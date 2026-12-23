import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Clock, Play, Ticket } from 'lucide-react';
import { Badge, Button, Modal } from '../common';
import { SAMPLE_SHOWTIMES } from '../../data/movies';
import { buildMovieDetailsPath, buildSeatSelectionPath } from '../../routes/routePaths';
import { cn, formatCurrency, formatDate } from '../../utils/formatters';

/**
 * Movie quick-view modal reusing common Modal, Badge, and Button primitives.
 * Shows Watch Trailer ONLY when a verified movie.trailerUrl exists.
 */
export default function MovieQuickViewModal({ movie, onClose }) {
  const [selectedShowtimeId, setSelectedShowtimeId] = useState(SAMPLE_SHOWTIMES[0].id);

  useEffect(() => {
    setSelectedShowtimeId(SAMPLE_SHOWTIMES[0].id);
  }, [movie?.id]);

  if (!movie) return null;

  const isUpcoming = movie.status === 'upcoming';
  const activeShowtime =
    SAMPLE_SHOWTIMES.find((st) => st.id === selectedShowtimeId) || SAMPLE_SHOWTIMES[0];
  const estimatedPrice = (movie.pricePkr || 1200) + activeShowtime.priceDelta;

  return (
    <Modal
      open={Boolean(movie)}
      onClose={onClose}
      maxWidth="max-w-2xl"
      className="overflow-hidden border-outline bg-surface-secondary p-0"
    >
      {/* Artwork Banner */}
      <div className="relative aspect-video w-full bg-surface-card">
        <img
          src={movie.poster}
          alt={movie.title}
          className="h-full w-full object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-surface-secondary via-surface-secondary/35 to-transparent"
          aria-hidden="true"
        />
        <div className="absolute bottom-4 left-6 right-6 flex flex-wrap items-end justify-between gap-2">
          <div>
            <div className="mb-2 flex flex-wrap items-center gap-2">
              {isUpcoming ? (
                <Badge variant="primary">
                  {movie.releaseLabel || 'Coming Soon'}
                </Badge>
              ) : (
                <Badge variant="success">Now Showing</Badge>
              )}
              {movie.formats && <Badge variant="default">{movie.formats}</Badge>}
            </div>
            <h2 className="font-headline text-headline-lg font-extrabold text-white">
              {movie.title}
            </h2>
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="space-y-5 p-6">
        <div className="flex flex-wrap items-center gap-3 text-label-md text-on-surface-secondary">
          <span>{movie.genre}</span>
          <span aria-hidden="true">•</span>
          <span className="inline-flex items-center gap-1 tabular-nums">
            <Clock size={14} className="text-primary" />
            {movie.duration}
          </span>
          <span aria-hidden="true">•</span>
          <span className="rounded-sm border border-outline bg-surface-card px-1.5 py-0.5 text-label-sm text-white">
            {movie.rating}
          </span>
          {movie.releaseDate && (
            <>
              <span aria-hidden="true">•</span>
              <span className="inline-flex items-center gap-1">
                <Calendar size={14} className="text-primary" />
                {formatDate(movie.releaseDate)}
              </span>
            </>
          )}
        </div>

        <p className="text-body-md leading-relaxed text-on-surface-secondary">
          {movie.description}
        </p>

        {/* Showtime Preview (for Now Showing titles) */}
        {!isUpcoming && (
          <div className="space-y-2.5 border-t border-outline pt-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-label-md text-white">
                Sample Showtimes — Lahore
              </span>
              <span className="text-body-sm text-on-surface-secondary">
                From{' '}
                <strong className="text-white">
                  {formatCurrency(estimatedPrice)}
                </strong>{' '}
                ({formatCurrency(estimatedPrice, { code: true })})
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {SAMPLE_SHOWTIMES.map((st) => {
                const active = st.id === selectedShowtimeId;
                return (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => setSelectedShowtimeId(st.id)}
                    className={cn(
                      'rounded-sm border px-3 py-1.5 text-label-sm font-semibold tabular-nums transition-colors duration-state-change',
                      active
                        ? 'border-primary bg-primary/15 text-white'
                        : 'border-outline bg-surface-card text-on-surface-secondary hover:border-primary/60 hover:text-white'
                    )}
                  >
                    {st.time} • {st.format}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Modal Actions */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-outline pt-4">
          <div className="flex flex-wrap items-center gap-2">
            {movie.trailerUrl && (
              <a
                href={movie.trailerUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button variant="secondary" size="md">
                  <Play size={16} fill="currentColor" />
                  Watch Trailer
                </Button>
              </a>
            )}
            <Link to={buildMovieDetailsPath(movie.slug)} onClick={onClose}>
              <Button variant="outline" size="md">
                Full Details
              </Button>
            </Link>
          </div>

          <div className="flex items-center gap-2">
            <Button variant="ghost" size="md" onClick={onClose}>
              Close
            </Button>
            {!isUpcoming && (
              <Link to={buildSeatSelectionPath(movie.slug)} onClick={onClose}>
                <Button variant="primary" size="md" className="uppercase tracking-wide">
                  <Ticket size={16} />
                  Book Tickets
                </Button>
              </Link>
            )}
          </div>
        </div>
      </div>
    </Modal>
  );
}
