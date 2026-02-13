import type { Currency } from "../types";

interface Props {
  amount: number;
  currency: Currency;
  onChange: (value: number) => void;
}

export function CurrencyInput({ amount, currency, onChange }: Props) {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    onChange(isNaN(val) ? 0 : val);
  };

  const isNegative = amount < 0;

  return (
    <div className="flex-1 min-w-0 relative">
      <label className="block text-sm font-medium text-gray-700 mb-2">
        Input Amount ({currency})
      </label>
      <div className="relative">
        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 font-medium">
          {currency === "EUR" ? "€" : "$"}
        </span>
        <input
          type="number"
          value={amount || ""}
          onChange={handleChange}
          className={`w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:border-transparent text-lg ${isNegative ? "border-red-500 focus:ring-red-500" : "border-gray-300 focus:ring-indigo-500"}`}
          placeholder="0.00"
          step="0.01"
        />
      </div>
      {isNegative && (
        <p className="absolute mt-1 text-sm text-red-600">
          Amount must be positive
        </p>
      )}
    </div>
  );
}
