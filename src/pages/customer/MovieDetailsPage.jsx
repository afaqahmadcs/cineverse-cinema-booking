import { useParams } from 'react-router-dom';
import { RoutePlaceholder } from '../../components/common';
import { ROUTES, buildSeatSelectionPath } from '../../routes/routePaths';

export default function MovieDetailsPage() {
  const { slug } = useParams();
  const displayTitle = slug
    ? slug
        .split('-')
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
        .join(' ')
    : 'Eclipse Protocol';

  return (
    <RoutePlaceholder
      section="Customer · Page 3 of 8"
      title={`Movie Details — ${displayTitle}`}
      route={`/movies/${slug || 'eclipse-protocol'}`}
      stitchRef="cineverse_movie_details"
      description="Architecture placeholder for movie synopsis, cast, trailer hero backdrop, cinema location tabs, and showtime selection."
      previewImage="/assets/embedded/stitch-embedded-2-55e51b533f06.jpg"
      samplePricePkr={1500}
      quickLinks={[
        { label: 'Select Seats', to: buildSeatSelectionPath(slug || 'eclipse-protocol') },
        { label: 'Back to Movies', to: ROUTES.MOVIES },
      ]}
    />
  );
}
