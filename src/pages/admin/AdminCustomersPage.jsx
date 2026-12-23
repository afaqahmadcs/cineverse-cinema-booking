import { RoutePlaceholder } from '../../components/common';
import { ROUTES } from '../../routes/routePaths';

export default function AdminCustomersPage() {
  return (
    <RoutePlaceholder
      section="Admin · Module 6 of 6"
      title="Customer Management"
      route={ROUTES.ADMIN_CUSTOMERS}
      stitchRef="cineverse_admin_customer_management"
      description="Architecture placeholder for customer directory, loyalty tiers (CineVerse Gold), booking history counts, and lifetime PKR (Rs) spend."
      samplePricePkr={28500}
      quickLinks={[
        { label: 'Bookings', to: ROUTES.ADMIN_BOOKINGS },
        { label: 'Settings (Soon)', to: ROUTES.ADMIN_SETTINGS },
      ]}
    />
  );
}
