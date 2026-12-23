import { cn } from '../../utils/formatters';

export default function Input({
  label,
  error,
  icon: Icon,
  className,
  id,
  ...props
}) {
  return (
    <div className="w-full space-y-1.5">
      {label && (
        <label htmlFor={id} className="block text-label-md text-on-surface-secondary">
          {label}
        </label>
      )}
      <div className="relative">
        {Icon && (
          <Icon
            size={16}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted"
          />
        )}
        <input
          id={id}
          className={cn(
            'w-full rounded bg-surface-card border border-outline text-on-surface placeholder:text-muted/70',
            'text-body-md py-2.5 px-3 transition-colors duration-state-change',
            'focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary',
            Icon && 'pl-9',
            error && 'border-primary',
            className
          )}
          {...props}
        />
      </div>
      {error && <p className="text-body-sm text-primary">{error}</p>}
    </div>
  );
}
