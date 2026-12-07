import { createContext, useContext, useState, type ReactNode } from "react";
import type { CurrencyCode } from "@/data/pricing";

const STORAGE_KEY = "mmtravel_currency";

interface CurrencyCtx {
  currency: CurrencyCode;
  setCurrency: (c: CurrencyCode) => void;
}

const CurrencyContext = createContext<CurrencyCtx>({
  currency: "USD",
  setCurrency: () => {},
});

const readStoredCurrency = (): CurrencyCode => {
  if (typeof window === "undefined") return "USD";
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "GEL" || saved === "USD" || saved === "EUR") return saved;
  } catch {
    // ignore storage errors
  }
  return "USD";
};

export const CurrencyProvider = ({ children }: { children: ReactNode }) => {
  const [currency, setCurrencyState] = useState<CurrencyCode>(readStoredCurrency);

  const setCurrency = (next: CurrencyCode) => {
    setCurrencyState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // ignore storage errors
    }
  };

  return (
    <CurrencyContext.Provider value={{ currency, setCurrency }}>
      {children}
    </CurrencyContext.Provider>
  );
};

export const useCurrency = () => useContext(CurrencyContext);
