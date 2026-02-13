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

  // rAF-based polling: update real-time rate every 3 seconds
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
          return { realTimeRate: newRealTimeRate, overrideRate: newOverrideRate };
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
    let rejected = false;
    setRateState((prev) => {
      if (rate !== null) {
        const diff = Math.abs((prev.realTimeRate - rate) / rate);
        if (diff >= 0.02) {
          rejected = true;
          return prev;
        }
      }
      return { ...prev, overrideRate: rate };
    });
    if (rejected) {
      onDeactivatedRef.current?.();
    }
  }, []);

  return {
    realTimeRate,
    overrideRate,
    effectiveRate,
    setOverrideRate: handleSetOverride,
  };
}
