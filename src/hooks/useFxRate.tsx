import { useState, useEffect, useCallback, useRef } from "react";

export function useFxRate(
  initialRate: number = 1.1,
  onOverrideDeactivated?: () => void,
) {
  const [rateState, setRateState] = useState({
    realTimeRate: initialRate,
    overrideRate: null as number | null,
  });

  const onDeactivatedRef = useRef(onOverrideDeactivated);
  useEffect(() => {
    onDeactivatedRef.current = onOverrideDeactivated;
  }, [onOverrideDeactivated]);

  // rAF-based polling: update every 3 seconds
  // Override auto-deactivates when real-time rate diverges by 2%+
  // Both checks run atomically in a single setState to avoid cascading renders
  useEffect(() => {
    let lastUpdate = performance.now();
    let rafId: number;

    const tick = (now: number) => {
      if (now - lastUpdate >= 3000) {
        let deactivated = false;
        setRateState((prev) => {
          const delta = (Math.random() - 0.5) * 0.1; // -0.05 to +0.05
          const newRealTimeRate = prev.realTimeRate + delta;
          let newOverrideRate = prev.overrideRate;
          if (newOverrideRate !== null) {
            const diff = Math.abs(
              (newRealTimeRate - newOverrideRate) / newOverrideRate,
            );
            if (diff >= 0.02) {
              newOverrideRate = null;
              deactivated = true;
            }
          }
          return {
            realTimeRate: newRealTimeRate,
            overrideRate: newOverrideRate,
          };
        });
        if (deactivated) {
          onDeactivatedRef.current?.();
        }
        lastUpdate = now;
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const { realTimeRate, overrideRate } = rateState;
  const effectiveRate = overrideRate ?? realTimeRate;

  const handleSetOverride = useCallback((rate: number | null) => {
    setRateState((prev) => ({ ...prev, overrideRate: rate }));
  }, []);

  return {
    realTimeRate,
    overrideRate,
    effectiveRate,
    setOverrideRate: handleSetOverride,
  };
}
