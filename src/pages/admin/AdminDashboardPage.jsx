import { RoutePlaceholder } from '../../components/common';
import { ROUTES, buildAdminMovieEditPath } from '../../routes/routePaths';

export default function AdminDashboardPage() {
  return (
    <RoutePlaceholder
      section="Admin · Module 1 of 6"
      title="Admin Dashboard"
      route={ROUTES.ADMIN_DASHBOARD}
      stitchRef="cineverse_admin_dashboard"
      description="Architecture placeholder for CineVerse box office KPIs (PKR / Rs revenue), daily attendance charts, top-performing movies, and recent bookings feed."
      previewImage="/assets/embedded/stitch-embedded-2-55e51b533f06.jpg"
      samplePricePkr={485000}
      quickLinks={[
        { label: 'Movies', to: ROUTES.ADMIN_MOVIES },
        { label: 'Add Movie', to: ROUTES.ADMIN_MOVIE_NEW },
        { label: 'Edit Movie', to: buildAdminMovieEditPath('eclipse-protocol') },
        { label: 'Cinemas', to: ROUTES.ADMIN_CINEMAS },
        { label: 'Showtimes', to: ROUTES.ADMIN_SHOWTIMES },
        { label: 'Bookings', to: ROUTES.ADMIN_BOOKINGS },
        { label: 'Customers', to: ROUTES.ADMIN_CUSTOMERS },
        { label: 'Settings (Soon)', to: ROUTES.ADMIN_SETTINGS },
      ]}
    />
  );
}
