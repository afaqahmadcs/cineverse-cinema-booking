import { RoutePlaceholder } from '../../components/common';
import { ROUTES } from '../../routes/routePaths';

export default function AdminShowtimesPage() {
  return (
    <RoutePlaceholder
      section="Admin · Module 4 of 6"
      title="Showtime Management"
      route={ROUTES.ADMIN_SHOWTIMES}
      stitchRef="cineverse_admin_showtime_management"
      description="Architecture placeholder for the daily schedule board, hall assignment, date switching, and showtime pricing in PKR (Rs)."
      samplePricePkr={1800}
      quickLinks={[
        { label: 'Cinemas', to: ROUTES.ADMIN_CINEMAS },
        { label: 'Bookings', to: ROUTES.ADMIN_BOOKINGS },
      ]}
    />
  );
}
