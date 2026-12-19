import { localeTags, type Locale } from "./config.ts";

/**
 * Locale formatting built on the platform Intl APIs (full-icu in Node 22+).
 * bn-BD gives Bengali numerals (০১২৩), lakh-crore grouping (১২,৩৪,৫৬৭) and
 * the ৳ sign; en-BD gives Latin digits. Nothing here hard-codes a digit table
 * for display, so output follows the runtime CLDR data.
 */

const BENGALI_DIGITS = "০১২৩৪৫৬৭৮৯";

/** "2026" -> "২০২৬". For plain digit strings such as years or phone parts. */
export function toBengaliDigits(value: string | number): string {
  return String(value).replace(/[0-9]/g, (d) => BENGALI_DIGITS[Number(d)]);
}

/** "২০২৬" -> "2026". Use before validating user input typed with Bangla digits. */
export function toLatinDigits(value: string): string {
  return value.replace(/[০-৯]/g, (d) => String(BENGALI_DIGITS.indexOf(d)));
}

/**
 * Parse a number a user typed in either digit system, with optional grouping
 * commas: "১২,৩৪,৫৬৭.৮৯" -> 1234567.89, "1,250.50" -> 1250.5.
 * Returns null for anything that is not a plain decimal number.
 */
export function parseLocalizedNumber(input: string): number | null {
  const normalized = toLatinDigits(input.trim()).replace(/,/g, "");
  if (!/^-?(\d+(\.\d+)?|\.\d+)$/.test(normalized)) return null;
  const value = Number(normalized);
  return Number.isFinite(value) ? value : null;
}

export function formatNumber(
  locale: Locale,
  value: number,
  options?: Intl.NumberFormatOptions,
): string {
  return new Intl.NumberFormat(localeTags[locale], options).format(value);
}

export function formatPercent(locale: Locale, ratio: number): string {
  return new Intl.NumberFormat(localeTags[locale], {
    style: "percent",
    maximumFractionDigits: 1,
  }).format(ratio);
}

/** Compact lakh/crore style in Bangla: 1234567 -> "১২ লা" (bn), "1.2M" (en). */
export function formatCompact(locale: Locale, value: number): string {
  return new Intl.NumberFormat(localeTags[locale], {
    notation: "compact",
    maximumFractionDigits: 1,
  }).format(value);
}

/**
 * Format Taka from an amount in taka. For money arithmetic keep integer
 * poisha in your own code and use formatPoisha, so floats never store money.
 */
export function formatTaka(
  locale: Locale,
  taka: number,
  options?: { maximumFractionDigits?: number },
): string {
  return new Intl.NumberFormat(localeTags[locale], {
    style: "currency",
    currency: "BDT",
    maximumFractionDigits: options?.maximumFractionDigits ?? 2,
  }).format(taka);
}

/** Format integer poisha (100 poisha = 1 taka): 125050 -> "১,২৫০.৫০৳" (bn). */
export function formatPoisha(locale: Locale, poisha: number): string {
  if (!Number.isInteger(poisha)) {
    throw new TypeError("poisha must be an integer");
  }
  return formatTaka(locale, poisha / 100);
}

export const DHAKA_TIME_ZONE = "Asia/Dhaka";

/** "শনিবার, ১৯ ডিসেম্বর, ২০২৬" (bn) for a fixed instant, always Dhaka time. */
export function formatDate(locale: Locale, date: Date): string {
  return new Intl.DateTimeFormat(localeTags[locale], {
    dateStyle: "full",
    timeZone: DHAKA_TIME_ZONE,
  }).format(date);
}

export function formatDateTime(locale: Locale, date: Date): string {
  return new Intl.DateTimeFormat(localeTags[locale], {
    dateStyle: "long",
    timeStyle: "short",
    timeZone: DHAKA_TIME_ZONE,
  }).format(date);
}

/** Plural category for messages: bn has "one" | "other". */
export function pluralCategory(locale: Locale, count: number): Intl.LDMLPluralRule {
  return new Intl.PluralRules(localeTags[locale]).select(count);
}
