import { useState } from 'react';
import { ChevronLeft, ChevronRight, Info, Play, Ticket } from 'lucide-react';
import { cn, formatCurrency } from '../../utils/formatters';

/**
 * Full-bleed Netflix-style billboard hero adapted for CineVerse cinema booking.
 * - Dominant widescreen artwork bleeding seamlessly under transparent navbar.
 * - White primary "Book Tickets" button + translucent slate "More Info" button
 *   (or conditional "Watch Trailer" when verified trailerUrl exists).
 * - Signature right-flush maturity/format strip + unobstructed slide controls.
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
      className="relative h-[86vh] min-h-[580px] max-h-[820px] w-full overflow-hidden bg-surface sm:h-[88vh] lg:h-[92vh] lg:max-h-[860px]"
    >
      {/* Full-bleed Cinematic Background Artwork */}
      <img
        key={current.id}
        src={current.poster}
        alt={current.title}
        className="h-full w-full object-cover object-[68%_38%] transition-opacity duration-500"
      />

      {/* Multi-layer Netflix-style Vignettes */}
      <div className="hero-vignette-top pointer-events-none absolute inset-x-0 top-0 h-32" aria-hidden="true" />
      <div className="hero-vignette-left pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="hero-vignette-bottom pointer-events-none absolute inset-x-0 bottom-0 h-[56%]" aria-hidden="true" />

      {/* Left-aligned Billboard Content — positioned cleanly above overlapping Row 1 */}
      <div className="pointer-events-none absolute inset-0 flex items-end px-[4%] pb-[178px] sm:pb-[195px] md:pb-[210px] lg:items-center lg:pb-[130px]">
        <div className="pointer-events-auto flex w-full min-w-0 max-w-[560px] flex-col gap-2.5 sm:gap-4">
          {/* Sleek Netflix-style eyebrow using CineVerse monogram mark (no boxy pill) */}
          <div className="flex items-center gap-2">
            <img
              src="/assets/branding/cineverse-mark.svg"
              alt=""
              aria-hidden="true"
              className="h-4 w-4 sm:h-5 sm:w-5"
            />
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#e5e5e5] drop-shadow sm:text-[12px]">
              {current.heroBadge || 'CineVerse Feature'}
            </span>
          </div>

          {/* Monumental Display Title */}
          <h1 className="font-display text-[2.05rem] font-black uppercase leading-[0.96] tracking-[-0.03em] text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.85)] sm:text-[3.5rem] lg:text-[4.65rem]">
            {current.title}
          </h1>

          {/* Concise Cinema Synopsis */}
          <p className="line-clamp-3 max-w-[490px] text-[13.5px] leading-[1.48] text-[#f0f0f0] drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)] sm:text-[16px] lg:text-[17px]">
            {current.description}
          </p>

          {/* Subtle Single-Line Metadata */}
          <div className="flex flex-wrap items-center gap-2 text-[12px] font-medium text-[#d4d4d8] drop-shadow sm:text-[13px]">
            <span>{current.genre}</span>
            <span aria-hidden="true" className="text-white/40">•</span>
            <span className="tabular-nums">{current.year}</span>
            <span aria-hidden="true" className="text-white/40">•</span>
            <span className="tabular-nums">{current.duration}</span>
            {current.pricePkr && (
              <>
                <span aria-hidden="true" className="text-white/40">•</span>
                <span className="font-semibold text-white">
                  From {formatCurrency(current.pricePkr)}
                </span>
              </>
            )}
          </div>

          {/* Signature Netflix Billboard CTAs */}
          <div className="flex flex-wrap items-center gap-2.5 pt-1 sm:gap-3">
            <button
              type="button"
              onClick={() => onBookMovie?.(current)}
              className="inline-flex h-10 items-center justify-center gap-2 rounded-[4px] bg-white px-5 text-[14px] font-bold text-[#141414] transition-colors duration-150 hover:bg-white/80 active:scale-[0.98] sm:h-11 sm:px-7 sm:text-[16px]"
            >
              <Ticket size={19} className="text-[#141414]" strokeWidth={2.3} />
              Book Tickets
            </button>

            {current.trailerUrl ? (
              <a
                href={current.trailerUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center justify-center gap-2 rounded-[4px] bg-[#6d6d6e]/70 px-5 text-[14px] font-semibold text-white backdrop-blur-sm transition-colors duration-150 hover:bg-[#6d6d6e]/45 sm:h-11 sm:px-7 sm:text-[16px]"
              >
                <Play size={18} fill="currentColor" />
                Watch Trailer
              </a>
            ) : (
              <button
                type="button"
                onClick={() => onSelectMovie?.(current)}
                className="inline-flex h-10 items-center justify-center gap-2 rounded-[4px] bg-[#6d6d6e]/70 px-5 text-[14px] font-semibold text-white backdrop-blur-sm transition-colors duration-150 hover:bg-[#6d6d6e]/45 sm:h-11 sm:px-7 sm:text-[16px]"
              >
                <Info size={19} strokeWidth={2.2} />
                More Info
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Bottom-Right Unobstructed Controls (hidden behind CTAs on narrow mobile, clean row on sm+) */}
      <div className="absolute bottom-[134px] left-[4%] right-0 z-20 flex flex-row items-center justify-start gap-2 sm:bottom-[198px] sm:left-auto sm:flex-col sm:items-end sm:gap-3 lg:bottom-[218px]">
        {movies.length > 1 && (
          <div className="flex items-center gap-1.5 sm:mr-[4%] sm:gap-2">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous featured movie"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/35 bg-black/35 text-white backdrop-blur-sm transition-colors hover:border-white hover:bg-black/65"
            >
              <ChevronLeft size={16} />
            </button>
            <div className="flex items-center gap-1.5 px-1" role="group" aria-label="Featured slides">
              {movies.map((slide, index) => {
                const isActive = index === activeIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    aria-label={`Slide ${index + 1}: ${slide.title}`}
                    aria-current={isActive ? 'true' : 'false'}
                    onClick={() => setActiveIndex(index)}
                    className={cn(
                      'h-[3px] transition-all duration-200',
                      isActive
                        ? 'w-6 bg-primary'
                        : 'w-3 bg-white/40 hover:bg-white/80'
                    )}
                  />
                );
              })}
            </div>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next featured movie"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/35 bg-black/35 text-white backdrop-blur-sm transition-colors hover:border-white hover:bg-black/65"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        )}

        {/* Flush-right Netflix-style Rating / Format Bar */}
        <div className="hidden items-center gap-2.5 border-l-[3px] border-[#dcdcdc] bg-[#333333]/65 py-1.5 pl-3 pr-8 text-[13px] font-medium text-white backdrop-blur-sm sm:flex lg:pr-12">
          <span>{current.rating}</span>
          {current.formats && (
            <>
              <span className="h-3.5 w-px bg-white/30" aria-hidden="true" />
              <span className="text-[#e5e5e5]">{current.formats.split(' • ')[0]}</span>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
