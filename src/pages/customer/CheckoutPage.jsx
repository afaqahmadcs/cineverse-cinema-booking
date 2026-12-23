import { RoutePlaceholder } from '../../components/common';
import {
  ROUTES,
  buildBookingConfirmationPath,
  buildSeatSelectionPath,
} from '../../routes/routePaths';

export default function CheckoutPage() {
  return (
    <RoutePlaceholder
      section="Customer · Page 5 of 8"
      title="Checkout & Payment"
      route={ROUTES.CHECKOUT}
      stitchRef="cineverse_checkout_payment"
      description="Architecture placeholder for order summary, ticket pricing breakdown in PKR (Rs), promo codes, and payment form UI."
      samplePricePkr={3400}
      quickLinks={[
        { label: 'Confirm Booking', to: buildBookingConfirmationPath('CV-2026-1042') },
        { label: 'Back to Seats', to: buildSeatSelectionPath('eclipse-protocol') },
      ]}
    />
  );
}
