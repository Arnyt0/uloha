export type CurrencyCode = "EUR" | "GBP" | "USD";

export const CURRENCY_META: Record<
  CurrencyCode,
  { symbol: string; label: string; locale: string }
> = {
  EUR: { symbol: "€", label: "Euro", locale: "en-IE" },
  GBP: { symbol: "£", label: "British Pound", locale: "en-GB" },
  USD: { symbol: "$", label: "US Dollar", locale: "en-US" },
};

export function formatMoney(
  value: number,
  currency: CurrencyCode,
  options?: { maximumFractionDigits?: number; minimumFractionDigits?: number }
): string {
  if (!Number.isFinite(value)) return "—";
  const meta = CURRENCY_META[currency];
  return new Intl.NumberFormat(meta.locale, {
    style: "currency",
    currency,
    maximumFractionDigits: options?.maximumFractionDigits ?? 2,
    minimumFractionDigits: options?.minimumFractionDigits ?? 0,
  }).format(value);
}

export function formatNumber(
  value: number,
  options?: { maximumFractionDigits?: number; minimumFractionDigits?: number }
): string {
  if (!Number.isFinite(value)) return "—";
  return new Intl.NumberFormat("en-GB", {
    maximumFractionDigits: options?.maximumFractionDigits ?? 2,
    minimumFractionDigits: options?.minimumFractionDigits ?? 0,
  }).format(value);
}

export function formatPercent(
  value: number,
  options?: { maximumFractionDigits?: number }
): string {
  if (!Number.isFinite(value)) return "—";
  return `${formatNumber(value, {
    maximumFractionDigits: options?.maximumFractionDigits ?? 1,
  })}%`;
}

export function clamp(n: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, n));
}
