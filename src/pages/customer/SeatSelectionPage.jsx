import { useParams } from 'react-router-dom';
import { RoutePlaceholder } from '../../components/common';
import { ROUTES, buildMovieDetailsPath } from '../../routes/routePaths';

export default function SeatSelectionPage() {
  const { slug } = useParams();

  return (
    <RoutePlaceholder
      section="Customer · Page 4 of 8"
      title="Seat Selection"
      route={`/movies/${slug || 'eclipse-protocol'}/seats`}
      stitchRef="cineverse_seat_selection"
      description="Architecture placeholder for the interactive auditorium seat map using CineVerse VIP gold (#D4AF37), available (#262628), occupied (#1A1A1C), and selected red (#E50914) design tokens."
      samplePricePkr={2200}
      quickLinks={[
        { label: 'Proceed to Checkout', to: ROUTES.CHECKOUT },
        { label: 'Movie Details', to: buildMovieDetailsPath(slug || 'eclipse-protocol') },
      ]}
    />
  );
}
