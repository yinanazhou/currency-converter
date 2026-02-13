import { memo } from "react";
import type { ConversionRecord } from "../types";

interface Props {
  history: ConversionRecord[];
}

export const HistoryTable = memo(function HistoryTable({ history }: Props) {
  if (history.length === 0) {
    return (
      <div className="mt-8 text-center text-gray-400 py-8">
        No conversion history yet. Click "Save to History" to add records.
      </div>
    );
  }

  return (
    <div className="mt-8">
      <h2 className="text-xl font-bold text-gray-800 mb-4">
        Conversion History (Last 5)
      </h2>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="bg-gray-100">
              <th className="px-3 py-2 text-left font-semibold text-gray-700">
                Time
              </th>
              <th className="px-3 py-2 text-left font-semibold text-gray-700">
                Real-time Rate
              </th>
              <th className="px-3 py-2 text-left font-semibold text-gray-700">
                Override
              </th>
              <th className="px-3 py-2 text-left font-semibold text-gray-700">
                Input
              </th>
              <th className="px-3 py-2 text-left font-semibold text-gray-700">
                Converted
              </th>
            </tr>
          </thead>
          <tbody>
            {history.map((record) => (
              <tr
                key={record.id}
                className="border-b border-gray-100 hover:bg-gray-50"
              >
                <td className="px-3 py-3 text-gray-600">
                  {new Date(record.timestamp).toLocaleTimeString()}
                </td>
                <td className="px-3 py-3 font-mono">
                  {record.realTimeFxRate.toFixed(4)}
                </td>
                <td className="px-3 py-3 font-mono text-gray-500">
                  {record.overrideValue?.toFixed(4) ?? "—"}
                </td>
                <td className="px-3 py-3">
                  {record.initialAmount.toFixed(2)} {record.initialCurrency}
                </td>
                <td className="px-3 py-3 font-semibold text-indigo-600">
                  {record.convertedAmount.toFixed(2)} {record.convertedCurrency}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
});
