import { RoutePlaceholder } from '../../components/common';
import { ROUTES } from '../../routes/routePaths';

export default function AdminBookingsPage() {
  return (
    <RoutePlaceholder
      section="Admin · Module 5 of 6"
      title="Booking Management"
      route={ROUTES.ADMIN_BOOKINGS}
      stitchRef="cineverse_admin_booking_management"
      description="Architecture placeholder for ticket reservations table, booking status filters, refund/cancel actions, and PKR (Rs) transaction summaries."
      samplePricePkr={4500}
      quickLinks={[
        { label: 'Customers', to: ROUTES.ADMIN_CUSTOMERS },
        { label: 'Admin Dashboard', to: ROUTES.ADMIN_DASHBOARD },
      ]}
    />
  );
}
