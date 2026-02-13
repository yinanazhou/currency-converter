interface Props {
  realTimeRate: number;
  overrideRate: number | null;
  effectiveRate: number;
}

export function FxRateDisplay({
  realTimeRate,
  overrideRate,
  effectiveRate,
}: Props) {
  const isOverridden = overrideRate !== null;

  return (
    <div className="flex flex-wrap items-center justify-between gap-4 bg-gray-50 p-4 rounded-lg mb-6">
      <div>
        <span className="text-sm text-gray-500">Real-time EUR/USD Rate</span>
        <div className="text-lg font-semibold text-gray-800 font-mono">
          {realTimeRate.toFixed(4)}
        </div>
      </div>

      {isOverridden && (
        <div className="bg-yellow-100 px-3 py-1 rounded-lg">
          <span className="text-sm text-yellow-800 font-medium">
            Override: {overrideRate.toFixed(4)}
          </span>
        </div>
      )}

      <div>
        <span className="text-sm text-gray-500">Effective EUR/USD Rate</span>
        <div className="text-lg font-bold text-indigo-600 font-mono">
          {effectiveRate.toFixed(4)}
        </div>
      </div>
    </div>
  );
}
