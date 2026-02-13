# Todo — Known Shortcuts & Improvements

Given the 2-hour constraint, I prioritized getting the core conversion flow working end-to-end with the override mechanism and history tracking, rather than investing time in test infrastructure or state management abstractions. The following are trade-offs.

## Testing

No test framework configured. Priority coverage would be:
- `useFxRate` — 2% drift threshold edge cases, override rejection, timer lifecycle
- `useCurrencyConversion` — floating-point rounding, division-by-zero
- Component tests — validation states, toast timing, toggle swap

## Data & State

- All state is centralized in `App.tsx` — works for now but would benefit from a context or store (Zustand) as complexity grows
- History is in-memory only; lost on refresh — should persist to `localStorage` or a backend

## FX Rate Simulation

- Random walk is unbounded — can drift negative over time; needs clamping or mean reversion
- No connection status or error handling (needed when wired to a real feed)

## Input Handling

- Floating-point precision: `amount * rate` can produce artifacts like `110.00000000000001` — masked by `.toFixed(2)` on display but stored raw in history

## Accessibility

- No focus management after toggle or override actions
- Error states rely on color alone (red border)

## UX Polish

- Responsive design for small screens

## Code Hygiene

- No error boundaries — runtime errors produce a white screen
- Magic numbers (2% threshold, 3s interval, 5-record cap, 1.1 initial rate) should be named constants
- No CI pipeline
