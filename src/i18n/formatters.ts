
import type { Locale } from "./dictionaries";

export function formatCurrency(
    value: number,
    locale: Locale,
    currency: string
): string {
    return new Intl.NumberFormat(locale, {
        style: "currency",
        currency,
    }).format(value);
}

export function formatDate(
    value: string,
    locale: Locale
): string {
    // Recebe uma data no formato ISO: YYYY-MM-DD
    const [year, month, day] = value.split("-").map(Number);

    const date = new Date(year, month - 1, day);

    return new Intl.DateTimeFormat(locale, {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
    }).format(date);
}

export function formatNumber(
    value: number,
    locale: Locale
): string {
    return new Intl.NumberFormat(locale).format(value);
}
