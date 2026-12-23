import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  HeroBanner,
  MovieCarousel,
  MovieQuickViewModal,
} from '../../components/customer';
import {
  HERO_MOVIES,
  NOW_SHOWING_MOVIES,
  POPULAR_MOVIES,
  TRENDING_MOVIES,
  UPCOMING_MOVIES,
} from '../../data/movies';
import { ROUTES, buildSeatSelectionPath } from '../../routes/routePaths';

export default function HomePage() {
  const [selectedMovie, setSelectedMovie] = useState(null);
  const navigate = useNavigate();

  const handleBookMovie = (movie) => {
    navigate(buildSeatSelectionPath(movie.slug));
  };

  return (
    <div className="flex flex-col bg-surface">
      {/* 1. Full-bleed Hero Banner with manual carousel controls */}
      <HeroBanner
        movies={HERO_MOVIES}
        onBookMovie={handleBookMovie}
        onSelectMovie={setSelectedMovie}
      />

      {/* Horizontal 16:9 Movie Carousels (no fabricated Top 10 rankings) */}
      <div className="relative z-10 flex flex-col gap-10 pb-14 pt-6 md:gap-12 md:pt-8">
        {/* 2. Trending / Featured Movies */}
        <MovieCarousel
          id="trending-now"
          title="Trending & Featured"
          subtitle="Standout cinema stories drawing strong audience interest"
          actionLabel="View All"
          actionTo={ROUTES.MOVIES}
          movies={TRENDING_MOVIES}
          onSelectMovie={setSelectedMovie}
          onBookMovie={handleBookMovie}
        />

        {/* 3. Popular Movies (no invented ranking numbers) */}
        <MovieCarousel
          id="popular-movies"
          title="Popular Movies"
          subtitle="Guest favorites across IMAX, Dolby Atmos, and Gold Class halls"
          actionLabel="View All"
          actionTo={ROUTES.MOVIES}
          movies={POPULAR_MOVIES}
          onSelectMovie={setSelectedMovie}
          onBookMovie={handleBookMovie}
        />

        {/* 4. Now Showing */}
        <MovieCarousel
          id="now-showing"
          title="Now Showing"
          subtitle="Reserve seats today across Lahore, Karachi, and Islamabad — pricing in PKR (Rs)"
          actionLabel="All Movies"
          actionTo={ROUTES.MOVIES}
          movies={NOW_SHOWING_MOVIES}
          badgeVariant="format"
          onSelectMovie={setSelectedMovie}
          onBookMovie={handleBookMovie}
        />

        {/* 5. Upcoming Movies */}
        <MovieCarousel
          id="upcoming-movies"
          title="Upcoming Releases"
          subtitle="Coming soon to CineVerse screens"
          actionLabel="Explore Catalog"
          actionTo={ROUTES.MOVIES}
          movies={UPCOMING_MOVIES}
          badgeVariant="release"
          onSelectMovie={setSelectedMovie}
          onBookMovie={handleBookMovie}
        />
      </div>

      {/* Quick-View Movie Modal */}
      <MovieQuickViewModal
        movie={selectedMovie}
        onClose={() => setSelectedMovie(null)}
      />
    </div>
  );
}
