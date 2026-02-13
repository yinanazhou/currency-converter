import type { Currency } from "../types";

interface Props {
  amount: number;
  currency: Currency;
}

export function CurrencyOutput({ amount, currency }: Props) {
  const symbol = currency === "EUR" ? "€" : "$";

  return (
    <div className="flex-1 min-w-0">
      <label className="block text-sm font-medium text-gray-700 mb-2">
        Converted Amount ({currency})
      </label>
      <div className="relative">
        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 font-medium">
          {symbol}
        </span>
        <div className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg bg-gray-50 text-lg">
          {amount.toFixed(2)}
        </div>
      </div>
    </div>
  );
}
