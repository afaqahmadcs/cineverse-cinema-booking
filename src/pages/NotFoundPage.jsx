import { Link } from 'react-router-dom';
import { Film } from 'lucide-react';
import { Button, EmptyState } from '../components/common';
import { ROUTES } from '../routes/routePaths';

export default function NotFoundPage() {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-xl items-center px-4 py-16">
      <EmptyState
        icon={Film}
        title="404 — Scene Not Found"
        description="The CineVerse page you requested does not exist or has been moved."
        className="w-full"
        action={
          <div className="flex flex-wrap justify-center gap-3">
            <Link to={ROUTES.HOME}>
              <Button variant="primary">Go Home</Button>
            </Link>
            <Link to={ROUTES.ADMIN_DASHBOARD}>
              <Button variant="outline">Admin Dashboard</Button>
            </Link>
          </div>
        }
      />
    </div>
  );
}
