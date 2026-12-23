import { useParams } from 'react-router-dom';
import { RoutePlaceholder } from '../../components/common';
import { ROUTES } from '../../routes/routePaths';

export default function BookingConfirmationPage() {
  const { bookingId } = useParams();

  return (
    <RoutePlaceholder
      section="Customer · Page 6 of 8"
      title={`Booking Confirmed — ${bookingId || 'CV-2026-1042'}`}
      route={`/booking/confirmation/${bookingId || 'CV-2026-1042'}`}
      stitchRef="cineverse_booking_confirmation"
      description="Architecture placeholder for the digital ticket confirmation card with QR code, cinema hall details, seat list, and PKR (Rs) payment receipt."
      samplePricePkr={3400}
      quickLinks={[
        { label: 'My Bookings', to: ROUTES.MY_BOOKINGS },
        { label: 'Return Home', to: ROUTES.HOME },
      ]}
    />
  );
}
