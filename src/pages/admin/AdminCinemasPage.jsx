import { RoutePlaceholder } from '../../components/common';
import { ROUTES } from '../../routes/routePaths';

export default function AdminCinemasPage() {
  return (
    <RoutePlaceholder
      section="Admin · Module 3 of 6"
      title="Cinema Management"
      route={ROUTES.ADMIN_CINEMAS}
      stitchRef="cineverse_admin_cinema_management"
      description="Architecture placeholder for managing CineVerse locations (e.g. CineVerse Flagship DHA), auditoriums, screen formats, and seating capacity."
      quickLinks={[
        { label: 'Showtimes', to: ROUTES.ADMIN_SHOWTIMES },
        { label: 'Admin Dashboard', to: ROUTES.ADMIN_DASHBOARD },
      ]}
    />
  );
}
