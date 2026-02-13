import { useState } from "react";
import type { Currency } from "./types";
import { useCurrencyConversion } from "./hooks/useCurrencyConversion";
import { CurrencyInput } from "./components/CurrencyInput";
import { CurrencyOutput } from "./components/CurrencyOutput";
import { FxRateDisplay } from "./components/FxRateDisplay";
import { useFxRate } from "./hooks/useFxRate";
import { CurrencyToggle } from "./components/CurrencyToggle";

function App() {
  const [inputAmount, setInputAmount] = useState(0);
  const [mode, setMode] = useState<Currency>("EUR");

  const { realTimeRate, overrideRate, effectiveRate } = useFxRate(1.1);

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

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 to-indigo-100 p-4 sm:p-8">
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl p-6 sm:p-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">
          EUR/USD Converter
        </h1>

        <FxRateDisplay
          realTimeRate={realTimeRate}
          overrideRate={overrideRate}
          effectiveRate={effectiveRate}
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
      </div>
    </div>
  );
}

export default App;
