import type { Currency } from "../types";

export function useCurrencyConversion(
  inputAmount: number,
  fxRate: number,
  mode: Currency,
) {
  if (mode === "EUR") {
    return inputAmount * fxRate;
  }
  return inputAmount / fxRate;
}
