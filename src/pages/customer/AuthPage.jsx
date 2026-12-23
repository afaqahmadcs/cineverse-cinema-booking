import { RoutePlaceholder } from '../../components/common';
import { ROUTES } from '../../routes/routePaths';

export default function AuthPage({ defaultMode = 'login' }) {
  return (
    <RoutePlaceholder
      section="Customer · Page 7 of 8"
      title={defaultMode === 'register' ? 'Create Account' : 'Sign In & Registration'}
      route={defaultMode === 'register' ? ROUTES.REGISTER : ROUTES.AUTH}
      stitchRef="cineverse_login_registration"
      description="Architecture placeholder for the split cinematic sign-in / registration screen inside AuthLayout. No Supabase authentication is connected yet."
      quickLinks={[
        { label: 'Sign In (/login)', to: ROUTES.LOGIN },
        { label: 'Register (/register)', to: ROUTES.REGISTER },
        { label: 'Home', to: ROUTES.HOME },
        { label: 'Admin Dashboard', to: ROUTES.ADMIN_DASHBOARD },
      ]}
    />
  );
}
