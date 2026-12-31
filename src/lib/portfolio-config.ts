/**
 * Public portfolio URL used by the QR code.
 * This is the same fallback already defined in `src/lib/site-url.ts`
 * (`https://wanyoike-edwards-portfolio.vercel.app`) when
 * NEXT_PUBLIC_SITE_URL and Vercel host variables are unset.
 */
export const PORTFOLIO_LIVE_URL = "https://wanyoike-edwards-portfolio.vercel.app";

/**
 * Owner M-Pesa Send Money number. Change this single value to update the tip section.
 * Confirmed by the owner. Displayed as 0797 087 094 (international +254 797 087 094).
 */
export const M_PESA_SEND_MONEY_NUMBER = "+254797087094";

/**
 * Optional tip amount in Kenyan shillings. Leave unset until the owner
 * chooses a price. The tip section still shows the confirmed M-Pesa number.
 */
export const COFFEE_TIP_AMOUNT_KES: number | null = null;

function digitsOnly(value: string): string {
  return value.replace(/\D/g, "");
}

export function mpesaLocalDigits(value: string = M_PESA_SEND_MONEY_NUMBER): string {
  const digits = digitsOnly(value);
  if (digits.startsWith("254") && digits.length === 12) return `0${digits.slice(3)}`;
  return digits;
}

export function formatMpesaLocal(value: string = M_PESA_SEND_MONEY_NUMBER): string {
  const local = mpesaLocalDigits(value);
  if (local.length !== 10) return value;
  return `${local.slice(0, 4)} ${local.slice(4, 7)} ${local.slice(7)}`;
}

export function formatMpesaInternational(value: string = M_PESA_SEND_MONEY_NUMBER): string {
  const digits = digitsOnly(value);
  const national = digits.startsWith("254") ? digits.slice(3) : digits.replace(/^0/, "");
  if (national.length !== 9) return value;
  return `+254 ${national.slice(0, 3)} ${national.slice(3, 6)} ${national.slice(6)}`;
}

export function isMpesaConfigured(value: string = M_PESA_SEND_MONEY_NUMBER): boolean {
  const trimmed = value.trim();
  return Boolean(trimmed) && trimmed !== "M-PESA_TILL_OR_PHONE_PLACEHOLDER";
}
