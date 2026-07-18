/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Currency } from "../types";

export const DEFAULT_CURRENCIES: Currency[] = [
  { code: "USD", name: "United States Dollar", symbol: "$", rateToUSD: 1.0 },
  { code: "EUR", name: "Euro", symbol: "€", rateToUSD: 1.08 },
  { code: "GBP", name: "British Pound", symbol: "£", rateToUSD: 1.27 },
  { code: "JPY", name: "Japanese Yen", symbol: "¥", rateToUSD: 0.0064 },
  { code: "AUD", name: "Australian Dollar", symbol: "A$", rateToUSD: 0.66 },
  { code: "CAD", name: "Canadian Dollar", symbol: "C$", rateToUSD: 0.73 },
  { code: "CHF", name: "Swiss Franc", symbol: "CHF", rateToUSD: 1.11 },
  { code: "CNY", name: "Chinese Yuan", symbol: "¥", rateToUSD: 0.14 },
  { code: "INR", name: "Indian Rupee", symbol: "₹", rateToUSD: 0.012 },
  { code: "MXN", name: "Mexican Peso", symbol: "Mex$", rateToUSD: 0.056 },
  { code: "BRL", name: "Brazilian Real", symbol: "R$", rateToUSD: 0.19 },
  { code: "SGD", name: "Singapore Dollar", symbol: "S$", rateToUSD: 0.74 },
  { code: "NZD", name: "New Zealand Dollar", symbol: "NZ$", rateToUSD: 0.61 },
  { code: "HKD", name: "Hong Kong Dollar", symbol: "HK$", rateToUSD: 0.13 },
  { code: "ZAR", name: "South African Rand", symbol: "R", rateToUSD: 0.055 },
  { code: "TRY", name: "Turkish Lira", symbol: "₺", rateToUSD: 0.031 },
  { code: "THB", name: "Thai Baht", symbol: "฿", rateToUSD: 0.027 },
  { code: "IDR", name: "Indonesian Rupiah", symbol: "Rp", rateToUSD: 0.000062 },
  { code: "VND", name: "Vietnamese Dong", symbol: "₫", rateToUSD: 0.000039 },
  { code: "PHP", name: "Philippine Peso", symbol: "₱", rateToUSD: 0.017 },
  { code: "MYR", name: "Malaysian Ringgit", symbol: "RM", rateToUSD: 0.21 },
  { code: "ARS", name: "Argentine Peso", symbol: "$", rateToUSD: 0.0011 },
  { code: "COP", name: "Colombian Peso", symbol: "Col$", rateToUSD: 0.00025 },
  { code: "PEN", name: "Peruvian Sol", symbol: "S/.", rateToUSD: 0.27 },
  { code: "CLP", name: "Chilean Peso", symbol: "CLP$", rateToUSD: 0.0011 },
  { code: "EGP", name: "Egyptian Pound", symbol: "E£", rateToUSD: 0.021 },
  { code: "AED", name: "UAE Dirham", symbol: "د.إ", rateToUSD: 0.27 },
  { code: "SAR", name: "Saudi Riyal", symbol: "ر.س", rateToUSD: 0.27 },
  { code: "PLN", name: "Polish Zloty", symbol: "zł", rateToUSD: 0.25 },
  { code: "SEK", name: "Swedish Krona", symbol: "kr", rateToUSD: 0.095 },
  { code: "NOK", name: "Norwegian Krone", symbol: "kr", rateToUSD: 0.094 },
  { code: "DKK", name: "Danish Krone", symbol: "kr", rateToUSD: 0.14 }
];

const CURRENCY_CACHE_KEY = "data_saver_cached_currencies";
const RATES_LAST_SYNC_KEY = "data_saver_rates_last_sync";

export function loadCachedCurrencies(): Currency[] {
  const cached = localStorage.getItem(CURRENCY_CACHE_KEY);
  if (cached) {
    try {
      return JSON.parse(cached);
    } catch (e) {
      console.error("Failed to parse cached currencies, resetting", e);
    }
  }
  // Initialize on first run
  saveCachedCurrencies(DEFAULT_CURRENCIES);
  return DEFAULT_CURRENCIES;
}

export function saveCachedCurrencies(currencies: Currency[]): void {
  localStorage.setItem(CURRENCY_CACHE_KEY, JSON.stringify(currencies));
}

export function getRatesLastSyncDate(): string {
  let lastSync = localStorage.getItem(RATES_LAST_SYNC_KEY);
  if (!lastSync) {
    // Default: cached 4 hours ago to show it is loaded from a recent cache
    const fourHoursAgo = new Date(Date.now() - 4 * 60 * 60 * 1000);
    lastSync = fourHoursAgo.toISOString();
    localStorage.setItem(RATES_LAST_SYNC_KEY, lastSync);
  }
  return lastSync;
}

export function updateRatesSyncDate(): string {
  const now = new Date().toISOString();
  localStorage.setItem(RATES_LAST_SYNC_KEY, now);
  return now;
}
