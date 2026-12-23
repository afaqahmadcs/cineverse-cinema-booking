import { Link } from 'react-router-dom';
import { cn } from '../../utils/formatters';

export default function Logo({ to = '/', size = 'md', showAdminTag = false, className }) {
  const sizes = {
    sm: 'text-lg tracking-wider',
    md: 'text-2xl tracking-wider',
    lg: 'text-3xl tracking-widest',
  };

  return (
    <Link
      to={to}
      className={cn(
        'inline-flex items-center gap-2 font-display font-black uppercase select-none group',
        className
      )}
    >
      <img
        src="/assets/branding/cineverse-mark.svg"
        alt="CineVerse"
        className={cn(
          'rounded-sm transition-transform duration-state-change group-hover:scale-105',
          size === 'sm' ? 'h-6 w-6' : size === 'lg' ? 'h-9 w-9' : 'h-7 w-7'
        )}
      />
      <span className={cn('leading-none text-white', sizes[size])}>
        CINE<span className="text-primary">VERSE</span>
      </span>
      {showAdminTag && (
        <span className="ml-1 rounded-sm bg-primary/15 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-widest text-primary border border-primary/30">
          Admin
        </span>
      )}
    </Link>
  );
}
