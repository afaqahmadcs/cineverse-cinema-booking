import { RoutePlaceholder } from '../../components/common';
import { ROUTES } from '../../routes/routePaths';

export default function AdminAddMoviePage() {
  return (
    <RoutePlaceholder
      section="Admin · Movies Sub-route"
      title="Add New Movie"
      route={ROUTES.ADMIN_MOVIE_NEW}
      stitchRef="cineverse_admin_add_new_movie"
      description="Architecture placeholder for creating a movie record with metadata, 16:9 poster/backdrop upload UI, cast credits, age rating, and default PKR ticket pricing."
      quickLinks={[
        { label: 'Back to Movies', to: ROUTES.ADMIN_MOVIES },
        { label: 'Admin Dashboard', to: ROUTES.ADMIN_DASHBOARD },
      ]}
    />
  );
}
