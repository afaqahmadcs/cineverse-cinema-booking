/**
 * Merge non-empty class name strings cleanly.
 */
export function cn(...classes) {
  return classes.filter(Boolean).join(' ');
}

/**
 * Format numeric amounts consistently in Pakistani Rupees (PKR / Rs).
 * Example: formatCurrency(1500) -> "Rs 1,500"
 * Example: formatCurrency(1500, { code: true }) -> "PKR 1,500"
 */
export function formatCurrency(amount, { code = false } = {}) {
  const numeric = Number(amount) || 0;
  const formatted = new Intl.NumberFormat('en-PK', {
    maximumFractionDigits: 0,
  }).format(numeric);
  return code ? `PKR ${formatted}` : `Rs ${formatted}`;
}

/**
 * Format duration in minutes as "2h 24m".
 */
export function formatDuration(minutes) {
  const total = Number(minutes) || 0;
  const hrs = Math.floor(total / 60);
  const mins = total % 60;
  if (!hrs) return `${mins}m`;
  if (!mins) return `${hrs}h`;
  return `${hrs}h ${mins}m`;
}

/**
 * Format an ISO date string into a readable cinema schedule label.
 */
export function formatDate(dateString) {
  if (!dateString) return '';
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return dateString;
  return date.toLocaleDateString('en-PK', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}
