import { Film } from 'lucide-react';
import { cn } from '../../utils/formatters';

export default function EmptyState({
  icon: Icon = Film,
  title = 'Nothing here yet',
  description,
  action,
  className,
}) {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center rounded-lg border border-outline bg-surface-secondary px-6 py-12 text-center',
        className
      )}
    >
      <div className="mb-4 rounded-full bg-surface-card p-4 text-muted">
        <Icon size={28} />
      </div>
      <h3 className="text-headline-md font-bold text-white">{title}</h3>
      {description && (
        <p className="mt-2 max-w-md text-body-md text-on-surface-secondary">{description}</p>
      )}
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}
