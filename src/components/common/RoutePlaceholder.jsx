import { Link } from 'react-router-dom';
import { ArrowRight, Layers, Monitor, Palette } from 'lucide-react';
import Badge from './Badge';
import { formatCurrency } from '../../utils/formatters';

/**
 * Architectural placeholder screen used during Steps 1–4 to verify
 * layouts, design tokens, routing, and localized 16:9 assets
 * before implementing full Stitch screen designs.
 */
export default function RoutePlaceholder({
  section,
  title,
  route,
  stitchRef,
  description,
  previewImage,
  samplePricePkr,
  quickLinks = [],
}) {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="overflow-hidden rounded-lg border border-outline bg-surface-secondary shadow-xl">
        {previewImage && (
          <div className="relative aspect-video w-full overflow-hidden bg-surface">
            <img
              src={previewImage}
              alt={`${title} 16:9 preview artwork`}
              className="h-full w-full object-cover object-center opacity-70"
            />
            <div className="hero-vignette-bottom absolute inset-0" />
            <div className="absolute bottom-4 left-6 right-6 flex flex-wrap items-end justify-between gap-3">
              <div>
                <Badge variant="primary" className="mb-2">
                  {section}
                </Badge>
                <h1 className="text-headline-lg font-extrabold text-white sm:text-3xl">
                  {title}
                </h1>
              </div>
              <Badge variant="gold">16:9 Asset Verified</Badge>
            </div>
          </div>
        )}

        <div className="p-6 sm:p-8">
          {!previewImage && (
            <div className="mb-4">
              <Badge variant="primary" className="mb-2">
                {section}
              </Badge>
              <h1 className="text-headline-lg font-extrabold text-white sm:text-3xl">
                {title}
              </h1>
            </div>
          )}

          <p className="max-w-2xl text-body-md text-on-surface-secondary">{description}</p>

          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            <div className="rounded border border-outline bg-surface-card p-3.5">
              <div className="flex items-center gap-2 text-label-sm uppercase tracking-wider text-muted">
                <Monitor size={14} className="text-primary" />
                Route Path
              </div>
              <p className="mt-1 font-mono text-body-sm text-white">{route}</p>
            </div>

            <div className="rounded border border-outline bg-surface-card p-3.5">
              <div className="flex items-center gap-2 text-label-sm uppercase tracking-wider text-muted">
                <Layers size={14} className="text-primary" />
                Stitch Reference
              </div>
              <p className="mt-1 truncate font-mono text-body-sm text-white">
                {stitchRef || 'Placeholder'}
              </p>
            </div>

            <div className="rounded border border-outline bg-surface-card p-3.5">
              <div className="flex items-center gap-2 text-label-sm uppercase tracking-wider text-muted">
                <Palette size={14} className="text-primary" />
                Currency / Tokens
              </div>
              <p className="mt-1 text-body-sm text-white">
                {samplePricePkr ? `${formatCurrency(samplePricePkr)} (${formatCurrency(samplePricePkr, { code: true })})` : 'PKR / Rs Ready'}
              </p>
            </div>
          </div>

          {quickLinks.length > 0 && (
            <div className="mt-6 border-t border-outline pt-5">
              <p className="mb-3 text-label-sm uppercase tracking-wider text-muted">
                Quick Route Verification
              </p>
              <div className="flex flex-wrap gap-2">
                {quickLinks.map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    className="inline-flex items-center gap-1.5 rounded border border-outline bg-surface-card px-3 py-1.5 text-label-md text-on-surface transition-colors hover:border-primary hover:bg-surface-elevated"
                  >
                    {link.label}
                    <ArrowRight size={14} className="text-primary" />
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
