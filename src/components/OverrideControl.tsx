import { useState } from "react";

interface Props {
  overrideRate: number | null;
  setOverrideRate: (rate: number | null) => void;
  realTimeRate: number;
}

export function OverrideControl({
  overrideRate,
  setOverrideRate,
  realTimeRate,
}: Props) {
  const [inputValue, setInputValue] = useState("");

  const handleSet = () => {
    const value = parseFloat(inputValue);
    if (!isNaN(value) && value > 0) {
      setOverrideRate(value);
      setInputValue("");
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") handleSet();
  };

  return (
    <div className="mb-6 p-4 border border-gray-200 rounded-lg">
      <label className="text-sm font-medium text-gray-700 mb-2 block">
        Override FX Rate
      </label>
      <div className="flex gap-2">
        <input
          type="number"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={realTimeRate.toFixed(4)}
          className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
          step="0.0001"
          min="0"
        />
        <button
          onClick={handleSet}
          className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors cursor-pointer"
        >
          Set
        </button>
        {overrideRate !== null && (
          <button
            onClick={() => setOverrideRate(null)}
            className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors cursor-pointer"
          >
            Clear
          </button>
        )}
      </div>
      <p className="mt-2 text-xs text-gray-400">
        Override auto-deactivates if real-time rate diverges by 2%+
      </p>
    </div>
  );
}
