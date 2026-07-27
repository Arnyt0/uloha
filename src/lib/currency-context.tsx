"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { type CurrencyCode, formatMoney, formatNumber } from "@/lib/format";

type CurrencyContextValue = {
  currency: CurrencyCode;
  setCurrency: (c: CurrencyCode) => void;
  money: (value: number, digits?: number) => string;
  number: (value: number, digits?: number) => string;
};

const CurrencyContext = createContext<CurrencyContextValue | null>(null);
const STORAGE_KEY = "ratesorted-currency";

export function CurrencyProvider({ children }: { children: ReactNode }) {
  const [currency, setCurrencyState] = useState<CurrencyCode>("EUR");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY) as CurrencyCode | null;
    if (saved === "EUR" || saved === "GBP" || saved === "USD") {
      setCurrencyState(saved);
    }
    setReady(true);
  }, []);

  const setCurrency = (c: CurrencyCode) => {
    setCurrencyState(c);
    window.localStorage.setItem(STORAGE_KEY, c);
  };

  const value: CurrencyContextValue = {
    currency,
    setCurrency,
    money: (value, digits = 2) =>
      formatMoney(value, currency, {
        maximumFractionDigits: digits,
        minimumFractionDigits: digits === 0 ? 0 : Math.min(2, digits),
      }),
    number: (value, digits = 2) =>
      formatNumber(value, {
        maximumFractionDigits: digits,
        minimumFractionDigits: 0,
      }),
  };

  // Avoid hydration mismatch flicker for currency symbol
  if (!ready) {
    return (
      <CurrencyContext.Provider value={value}>{children}</CurrencyContext.Provider>
    );
  }

  return (
    <CurrencyContext.Provider value={value}>{children}</CurrencyContext.Provider>
  );
}

export function useCurrency() {
  const ctx = useContext(CurrencyContext);
  if (!ctx) throw new Error("useCurrency must be used within CurrencyProvider");
  return ctx;
}
