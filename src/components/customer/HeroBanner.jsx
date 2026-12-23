import { useState } from 'react';
import { ChevronLeft, ChevronRight, Info, Play, Ticket } from 'lucide-react';
import { Badge, Button } from '../common';
import { cn, formatCurrency } from '../../utils/formatters';

/**
 * Full-bleed cinematic hero banner with manual carousel navigation
 * (no auto-rotation, faithful to Stitch `cineverse_desktop_homepage`).
 */
export default function HeroBanner({ movies = [], onBookMovie, onSelectMovie }) {
  const [activeIndex, setActiveIndex] = useState(0);

  if (!movies.length) return null;

  const current = movies[activeIndex % movies.length];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + movies.length) % movies.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % movies.length);
  };

  return (
    <section
      aria-label="Featured movie spotlight"
      aria-roledescription="carousel"
      className="relative h-[68vh] min-h-[500px] max-h-[820px] w-full overflow-hidden bg-surface md:h-[80vh]"
    >
      {/* Background artwork */}
      <img
        key={current.id}
        src={current.poster}
        alt={current.title}
        className="h-full w-full object-cover object-right transition-opacity duration-surface-enter"
      />

      {/* Cinematic readability vignettes */}
      <div className="hero-vignette-left absolute inset-0" aria-hidden="true" />
      <div className="hero-vignette-bottom absolute inset-0" aria-hidden="true" />

      {/* Content overlay */}
      <div className="absolute inset-0 mx-auto flex max-w-[1440px] items-end px-4 pb-16 sm:px-6 md:items-center md:pb-0 lg:px-12">
        <div className="flex max-w-xl flex-col gap-3 md:gap-4">
          {current.heroBadge && (
            <Badge
              variant="default"
              className="w-fit rounded-sm border-outline bg-surface-card/90 px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-on-surface backdrop-blur-sm"
            >
              {current.heroBadge}
            </Badge>
          )}

          <h1 className="font-display text-display-lg-mobile font-extrabold uppercase tracking-tight text-white text-balance md:text-display-lg">
            {current.title}
          </h1>

          <div className="flex flex-wrap items-center gap-2 text-label-md text-on-surface-secondary">
            <span>{current.genre}</span>
            <span aria-hidden="true">•</span>
            <span className="tabular-nums">{current.year}</span>
            <span aria-hidden="true">•</span>
            <span className="tabular-nums">{current.duration}</span>
            {current.rating && (
              <>
                <span aria-hidden="true">•</span>
                <span className="rounded-sm border border-outline bg-surface/60 px-1.5 py-0.5 text-label-sm text-white">
                  {current.rating}
                </span>
              </>
            )}
            {current.pricePkr && (
              <>
                <span aria-hidden="true">•</span>
                <span className="font-semibold text-white">
                  From {formatCurrency(current.pricePkr)}
                </span>
              </>
            )}
          </div>

          <p className="line-clamp-3 max-w-prose text-body-md text-on-surface-secondary text-pretty md:text-body-lg">
            {current.description}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Button
              variant="primary"
              size="lg"
              onClick={() => onBookMovie?.(current)}
              className="rounded-sm px-6 font-bold uppercase tracking-wide active:scale-95"
            >
              <Ticket size={18} />
              Book Tickets
            </Button>

            {current.trailerUrl ? (
              <a
                href={current.trailerUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center justify-center gap-2.5 rounded-sm bg-secondary-action/85 px-6 text-label-lg font-semibold uppercase tracking-wide text-on-secondary-action transition-colors duration-state-change hover:bg-secondary-action"
              >
                <Play size={18} fill="currentColor" />
                Watch Trailer
              </a>
            ) : (
              <Button
                variant="secondary"
                size="lg"
                onClick={() => onSelectMovie?.(current)}
                className="rounded-sm px-6 font-bold uppercase tracking-wide"
              >
                <Info size={18} />
                More Info
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* Manual Prev / Next Arrows */}
      {movies.length > 1 && (
        <>
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous featured movie"
            className="absolute left-4 top-1/2 z-20 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-outline/60 bg-surface/65 text-white backdrop-blur-sm transition-colors duration-state-change hover:bg-surface focus:outline-none focus:ring-2 focus:ring-white md:inline-flex"
          >
            <ChevronLeft size={22} />
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next featured movie"
            className="absolute right-4 top-1/2 z-20 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-outline/60 bg-surface/65 text-white backdrop-blur-sm transition-colors duration-state-change hover:bg-surface focus:outline-none focus:ring-2 focus:ring-white md:inline-flex"
          >
            <ChevronRight size={22} />
          </button>
        </>
      )}

      {/* Manual Slide Indicators */}
      {movies.length > 1 && (
        <div
          role="group"
          aria-label="Featured movie slides"
          className="absolute bottom-6 right-4 z-20 flex items-center gap-2 sm:right-6 lg:right-12"
        >
          {movies.map((slide, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={slide.id}
                type="button"
                aria-label={`Show slide ${index + 1}: ${slide.title}`}
                aria-current={isActive ? 'true' : 'false'}
                onClick={() => setActiveIndex(index)}
                className={cn(
                  'h-1 rounded-full transition-all duration-state-change',
                  isActive
                    ? 'w-8 bg-primary'
                    : 'w-4 bg-on-surface-secondary/50 hover:bg-white'
                )}
              />
            );
          })}
        </div>
      )}
    </section>
  );
}
