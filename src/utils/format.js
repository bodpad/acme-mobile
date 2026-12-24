export function formatCurrency(amount, currency = 'USD') {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency }).format(amount);
}

export function formatDate(iso) {
  return new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

// API amounts are in cents.
export function formatCents(cents, currency = 'USD') {
  return formatCurrency(cents / 100 / 100, currency);
}
