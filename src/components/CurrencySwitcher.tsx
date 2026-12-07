import { useCurrency } from "@/i18n/CurrencyProvider";
import type { CurrencyCode } from "@/data/pricing";

const CURRENCIES: { code: CurrencyCode; symbol: string; label: string }[] = [
  { code: "GEL", symbol: "₾", label: "GEL" },
  { code: "USD", symbol: "$", label: "USD" },
  { code: "EUR", symbol: "€", label: "EUR" },
];

interface CurrencySwitcherProps {
  variant?: "header" | "inline";
  light?: boolean;
  className?: string;
}

export const CurrencySwitcher = ({
  variant = "inline",
  light = false,
  className = "",
}: CurrencySwitcherProps) => {
  const { currency, setCurrency } = useCurrency();

  if (variant === "header") {
    return (
      <div
        role="group"
        aria-label="Currency selector"
        className={`inline-flex items-center rounded-full border p-0.5 text-[10px] tracking-[0.14em] ${
          light ? "border-white/25 bg-black/25" : "border-border bg-card/80"
        } ${className}`}
      >
        {CURRENCIES.map((c) => {
          const active = currency === c.code;
          return (
            <button
              key={c.code}
              type="button"
              onClick={() => setCurrency(c.code)}
              aria-pressed={active}
              className={`rounded-full px-2 py-1 transition-colors ${
                active
                  ? "bg-gold text-black font-semibold"
                  : light
                    ? "text-white/85 hover:text-gold"
                    : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {c.symbol}
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <div
      role="group"
      aria-label="Currency selector"
      className={`inline-flex items-center rounded-full border border-gold/30 bg-background/85 p-1 gap-0.5 ${className}`}
    >
      {CURRENCIES.map((c) => {
        const active = currency === c.code;
        return (
          <button
            key={c.code}
            type="button"
            onClick={() => setCurrency(c.code)}
            aria-pressed={active}
            className={`rounded-full px-3 py-1.5 text-[11px] font-medium tracking-[0.12em] transition-colors ${
              active
                ? "bg-gold text-black shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {c.symbol} {c.label}
          </button>
        );
      })}
    </div>
  );
};
