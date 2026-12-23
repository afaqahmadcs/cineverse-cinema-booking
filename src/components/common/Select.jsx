import { cn } from '../../utils/formatters';

export default function Select({
  label,
  error,
  options = [],
  className,
  id,
  children,
  ...props
}) {
  return (
    <div className="w-full space-y-1.5">
      {label && (
        <label htmlFor={id} className="block text-label-md text-on-surface-secondary">
          {label}
        </label>
      )}
      <select
        id={id}
        className={cn(
          'w-full rounded bg-surface-card border border-outline text-on-surface',
          'text-body-md py-2.5 px-3 transition-colors duration-state-change',
          'focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary',
          error && 'border-primary',
          className
        )}
        {...props}
      >
        {children ||
          options.map((opt) => (
            <option key={opt.value} value={opt.value} className="bg-surface-card text-on-surface">
              {opt.label}
            </option>
          ))}
      </select>
      {error && <p className="text-body-sm text-primary">{error}</p>}
    </div>
  );
}
