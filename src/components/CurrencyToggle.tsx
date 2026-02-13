import type { Currency } from "../types";

interface Props {
  mode: Currency;
  onToggle: () => void;
}

export function CurrencyToggle({ mode, onToggle }: Props) {
  return (
    <button
      onClick={onToggle}
      className="flex items-center gap-4 px-6 py-3 bg-linear-to-r from-indigo-500 to-purple-600 text-white rounded-full shadow-lg hover:shadow-xl transition-all cursor-pointer shrink-0"
    >
      <span className="font-bold">
        {mode === "EUR" ? "EUR → USD" : "USD → EUR"}
      </span>
    </button>
  );
}
