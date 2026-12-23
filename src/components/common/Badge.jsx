import { cn } from '../../utils/formatters';

const VARIANTS = {
  default: 'bg-surface-elevated text-on-surface border-outline',
  primary: 'bg-primary/15 text-primary border-primary/40',
  gold: 'bg-vip-badge text-vip-gold-light border-vip-gold/50',
  success: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
  warning: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
  danger: 'bg-red-500/15 text-red-300 border-red-500/30',
  muted: 'bg-surface-card text-muted border-outline',
};

export default function Badge({ children, variant = 'default', className }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-sm border px-2 py-0.5 text-label-sm font-semibold whitespace-nowrap',
        VARIANTS[variant] || VARIANTS.default,
        className
      )}
    >
      {children}
    </span>
  );
}
