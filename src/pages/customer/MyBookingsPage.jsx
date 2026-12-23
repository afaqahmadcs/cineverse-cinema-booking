import { RoutePlaceholder } from '../../components/common';
import { ROUTES, buildBookingConfirmationPath } from '../../routes/routePaths';

export default function MyBookingsPage() {
  return (
    <RoutePlaceholder
      section="Customer · Page 8 of 8"
      title="My Bookings"
      route={ROUTES.MY_BOOKINGS}
      stitchRef="cineverse_my_bookings"
      description="Architecture placeholder for upcoming & past digital tickets, booking statuses, seat numbers, and quick ticket view actions."
      samplePricePkr={3400}
      quickLinks={[
        { label: 'View Digital Ticket', to: buildBookingConfirmationPath('CV-2026-1042') },
        { label: 'Browse Movies', to: ROUTES.MOVIES },
      ]}
    />
  );
}
