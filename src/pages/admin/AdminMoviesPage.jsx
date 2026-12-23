import { RoutePlaceholder } from '../../components/common';
import { ROUTES, buildAdminMovieEditPath } from '../../routes/routePaths';

export default function AdminMoviesPage() {
  return (
    <RoutePlaceholder
      section="Admin · Module 2 of 6"
      title="Movies Management"
      route={ROUTES.ADMIN_MOVIES}
      stitchRef="cineverse_admin_movies_management + delete_movie modal"
      description="Architecture placeholder for the catalog management table with status filters, add/edit navigation, and the Delete Movie confirmation modal (cineverse_admin_delete_movie)."
      samplePricePkr={1500}
      quickLinks={[
        { label: 'Add New Movie', to: ROUTES.ADMIN_MOVIE_NEW },
        { label: 'Edit Movie', to: buildAdminMovieEditPath('eclipse-protocol') },
        { label: 'Back to Dashboard', to: ROUTES.ADMIN_DASHBOARD },
      ]}
    />
  );
}
