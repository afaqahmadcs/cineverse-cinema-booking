import { cn } from '../../utils/formatters';

export default function LoadingSpinner({ label = 'Loading...', className }) {
  return (
    <div className={cn('flex flex-col items-center justify-center gap-3 py-10', className)}>
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-outline border-t-primary" />
      {label && <span className="text-body-sm text-muted">{label}</span>}
    </div>
  );
}
