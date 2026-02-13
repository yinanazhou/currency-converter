import { useState, useCallback } from "react";
import type { Currency } from "./types";
import { useCurrencyConversion } from "./hooks/useCurrencyConversion";
import { CurrencyInput } from "./components/CurrencyInput";
import { CurrencyOutput } from "./components/CurrencyOutput";
import { FxRateDisplay } from "./components/FxRateDisplay";
import { useFxRate } from "./hooks/useFxRate";
import { CurrencyToggle } from "./components/CurrencyToggle";
import { OverrideControl } from "./components/OverrideControl";
import { Toast } from "./components/Toast";
import { HistoryTable } from "./components/HistoryTable";
import { useConversionHistory } from "./hooks/useConversionHistory";

function App() {
  const [inputAmount, setInputAmount] = useState(0);
  const [mode, setMode] = useState<Currency>("EUR");
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const handleOverrideDeactivated = useCallback(() => {
    setToastMessage("Override deactivated — real-time rate diverged by 2%+");
  }, []);

  const dismissToast = useCallback(() => setToastMessage(null), []);

  const { realTimeRate, overrideRate, effectiveRate, setOverrideRate } =
    useFxRate(1.1, handleOverrideDeactivated);

  const isNegative = inputAmount < 0;
  const convertedAmount = useCurrencyConversion(
    isNegative ? 0 : inputAmount,
    effectiveRate,
    mode,
  );

  const handleToggle = () => {
    setMode((prev) => (prev === "EUR" ? "USD" : "EUR"));
    setInputAmount(Math.round(convertedAmount * 100) / 100);
  };

  const { history, addRecord } = useConversionHistory();
  const handleAddToHistory = () => {
    addRecord({
      realTimeFxRate: realTimeRate,
      overrideValue: overrideRate,
      initialAmount: inputAmount,
      initialCurrency: mode,
      convertedAmount,
      convertedCurrency: mode === "EUR" ? "USD" : "EUR",
    });
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 to-indigo-100 p-4 sm:p-8">
      <Toast message={toastMessage} onDismiss={dismissToast} />

      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl p-6 sm:p-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">
          EUR/USD Converter
        </h1>

        <FxRateDisplay
          realTimeRate={realTimeRate}
          overrideRate={overrideRate}
          effectiveRate={effectiveRate}
        />

        <OverrideControl
          overrideRate={overrideRate}
          setOverrideRate={setOverrideRate}
          realTimeRate={realTimeRate}
        />

        <div className="flex items-end gap-4 mb-4">
          <CurrencyInput
            amount={inputAmount}
            currency={mode}
            onChange={setInputAmount}
          />
          <CurrencyToggle mode={mode} onToggle={handleToggle} />
          <CurrencyOutput
            amount={convertedAmount}
            currency={mode === "EUR" ? "USD" : "EUR"}
          />
        </div>
        <button
          onClick={handleAddToHistory}
          disabled={isNegative}
          className={`w-full mt-2 px-6 py-3 rounded-lg transition-colors font-medium ${isNegative ? "bg-gray-300 text-gray-500 cursor-not-allowed" : "bg-indigo-600 text-white hover:bg-indigo-700 cursor-pointer"}`}
        >
          Save to History
        </button>

        <HistoryTable history={history} />
      </div>
    </div>
  );
}

export default App;
