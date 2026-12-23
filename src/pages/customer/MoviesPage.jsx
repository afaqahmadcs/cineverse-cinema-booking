import { RoutePlaceholder } from '../../components/common';
import { ROUTES, buildMovieDetailsPath } from '../../routes/routePaths';

export default function MoviesPage() {
  return (
    <RoutePlaceholder
      section="Customer · Page 2 of 8"
      title="Movies Listing"
      route={ROUTES.MOVIES}
      stitchRef="cineverse_movies_listing"
      description="Architecture placeholder for browsing all CineVerse movies with search, genre filters, format badges (IMAX, 3D, Dolby), and 16:9 responsive grids."
      previewImage="/assets/embedded/stitch-embedded-2-55e51b533f06.jpg"
      samplePricePkr={1200}
      quickLinks={[
        { label: 'Home', to: ROUTES.HOME },
        { label: 'Eclipse Protocol Details', to: buildMovieDetailsPath('eclipse-protocol') },
        { label: 'My Bookings', to: ROUTES.MY_BOOKINGS },
      ]}
    />
  );
}
