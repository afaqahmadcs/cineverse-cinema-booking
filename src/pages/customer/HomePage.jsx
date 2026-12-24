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
    <div className="flex w-full min-w-0 flex-col bg-surface overflow-x-clip">
      {/* 1. Full-bleed Netflix-style Hero Billboard */}
      <HeroBanner
        movies={HERO_MOVIES}
        onBookMovie={handleBookMovie}
        onSelectMovie={setSelectedMovie}
      />

      {/* Overlapping First Row pulls tightly into hero fade just like Netflix */}
      <div className="relative z-20 -mt-[118px] flex min-w-0 flex-col gap-6 pb-6 sm:-mt-[168px] sm:gap-7 lg:-mt-[190px] lg:gap-7">
        {/* 2. Trending & Featured */}
        <MovieCarousel
          id="trending-now"
          title="Trending & Featured"
          actionLabel="Explore All"
          actionTo={ROUTES.MOVIES}
          movies={TRENDING_MOVIES}
          onSelectMovie={setSelectedMovie}
          onBookMovie={handleBookMovie}
        />

        {/* 3. Popular Movies (no fabricated Top 10 rankings) */}
        <MovieCarousel
          id="popular-movies"
          title="Popular Movies"
          actionLabel="Explore All"
          actionTo={ROUTES.MOVIES}
          movies={POPULAR_MOVIES}
          onSelectMovie={setSelectedMovie}
          onBookMovie={handleBookMovie}
        />

        {/* 4. Now Showing */}
        <MovieCarousel
          id="now-showing"
          title="Now Showing"
          actionLabel="All Showtimes"
          actionTo={ROUTES.MOVIES}
          movies={NOW_SHOWING_MOVIES}
          badgeVariant="format"
          onSelectMovie={setSelectedMovie}
          onBookMovie={handleBookMovie}
        />

        {/* 5. Upcoming Releases */}
        <MovieCarousel
          id="upcoming-movies"
          title="Upcoming Releases"
          actionLabel="Explore All"
          actionTo={ROUTES.MOVIES}
          movies={UPCOMING_MOVIES}
          badgeVariant="release"
          onSelectMovie={setSelectedMovie}
          onBookMovie={handleBookMovie}
        />
      </div>

      {/* Movie Quick-View Modal */}
      <MovieQuickViewModal
        movie={selectedMovie}
        onClose={() => setSelectedMovie(null)}
      />
    </div>
  );
}
