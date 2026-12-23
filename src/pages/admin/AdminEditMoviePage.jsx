import { useParams } from 'react-router-dom';
import { RoutePlaceholder } from '../../components/common';
import { ROUTES } from '../../routes/routePaths';

export default function AdminEditMoviePage() {
  const { id } = useParams();

  return (
    <RoutePlaceholder
      section="Admin · Movies Sub-route"
      title={`Edit Movie — ${id || 'eclipse-protocol'}`}
      route={`/admin/movies/${id || 'eclipse-protocol'}/edit`}
      stitchRef="cineverse_admin_edit_movie"
      description="Architecture placeholder for updating movie metadata, artwork, runtime, screening formats, and base PKR pricing."
      quickLinks={[
        { label: 'Back to Movies', to: ROUTES.ADMIN_MOVIES },
        { label: 'Admin Dashboard', to: ROUTES.ADMIN_DASHBOARD },
      ]}
    />
  );
}
