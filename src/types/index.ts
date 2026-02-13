export type Currency = "EUR" | "USD";

export interface ConversionRecord {
  id: string;
  timestamp: number;
  realTimeFxRate: number;
  overrideValue: number | null;
  initialAmount: number;
  initialCurrency: Currency;
  convertedAmount: number;
  convertedCurrency: Currency;
}
