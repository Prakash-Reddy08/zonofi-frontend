import { SupportedCurrency } from '../types';

export const formatCurrency = (
  amt: number,
  currency: SupportedCurrency = 'INR',
  locale: string,
) => {
  // Determine fraction digits for the currency
  const tempFormatter = new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
  });
  const { maximumFractionDigits } = tempFormatter.resolvedOptions();
  const fractionDigits = maximumFractionDigits ?? 0;

  // Convert from minor units to major units
  const majorAmount = amt / Math.pow(10, fractionDigits);

  // Use single formatter (integer vs decimal can be handled by options)
  const formatter = new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
    minimumFractionDigits: majorAmount % 1 === 0 ? 0 : fractionDigits,
    maximumFractionDigits: fractionDigits,
  });

  // Format and remove redundant symbols if needed (same as your previous replace)
  return formatter.format(majorAmount).replace(/^(\D+)/, '$1');
};

export function getCurrencySymbol(currency: SupportedCurrency, locale: string) {
  const formatter = new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  });
  const parts = formatter.formatToParts(0);
  return parts.find((p) => p.type === 'currency')?.value || currency;
}

export function formatCompactCurrency(
  amountInMinor: number,
  currency: SupportedCurrency,
  locale: string,
): string {
  // Get fraction digits for the given currency (USD=2, JPY=0, KWD=3, etc.)
  const tempFormatter = new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
  });
  const { maximumFractionDigits } = tempFormatter.resolvedOptions();
  const fractionDigits = maximumFractionDigits ?? 0;

  // Convert minor → major units
  const amountInMajor = amountInMinor / Math.pow(10, fractionDigits);

  // Use Intl with "compact" notation
  let formatted = new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
    notation: 'compact', // <-- gives K, M, B, etc.
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amountInMajor);

  if (locale === 'en-IN') {
    formatted = formatted.replace(/(\d+(\.\d+)?)T/, '$1K');
  }
  return formatted;
}
