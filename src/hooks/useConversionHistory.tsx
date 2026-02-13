import { useState, useCallback } from "react";
import type { ConversionRecord } from "../types";

export function useConversionHistory() {
  const [history, setHistory] = useState<ConversionRecord[]>([]);

  const addRecord = useCallback(
    (record: Omit<ConversionRecord, "id" | "timestamp">) => {
      const newRecord: ConversionRecord = {
        ...record,
        id: crypto.randomUUID(),
        timestamp: Date.now(),
      };
      setHistory((prev) => [newRecord, ...prev].slice(0, 5));
    },
    [],
  );

  return { history, addRecord };
}
