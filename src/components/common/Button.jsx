import { cn } from '../../utils/formatters';

const VARIANTS = {
  primary: 'bg-primary hover:bg-accent-red-hover text-on-primary shadow-sm',
  secondary: 'bg-secondary-action/90 hover:bg-secondary-action text-on-secondary-action',
  outline: 'border border-outline bg-transparent hover:bg-surface-elevated text-on-surface',
  ghost: 'bg-transparent hover:bg-white/10 text-on-surface',
  danger: 'bg-red-700 hover:bg-primary text-white',
  gold: 'bg-vip-badge border border-vip-gold/60 text-vip-gold-text hover:bg-vip-gold/20',
};

const SIZES = {
  sm: 'h-8 px-3 text-label-sm gap-1.5',
  md: 'h-10 px-4 text-label-md gap-2',
  lg: 'h-12 px-6 text-label-lg gap-2.5',
};

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  type = 'button',
  className,
  ...props
}) {
  return (
    <button
      type={type}
      className={cn(
        'inline-flex items-center justify-center rounded font-semibold transition-all duration-state-change ease-state-change',
        'focus:outline-none focus:ring-2 focus:ring-primary/60 focus:ring-offset-2 focus:ring-offset-surface',
        'disabled:opacity-50 disabled:cursor-not-allowed',
        VARIANTS[variant] || VARIANTS.primary,
        SIZES[size] || SIZES.md,
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
