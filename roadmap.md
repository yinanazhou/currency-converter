# Roadmap — Feature Backlog


## P0 — Foundation

**Real FX rate integration** — Replace the simulated random walk with a live feed (socket.io against a provider). Include connection status, reconnection with backoff, and stale-data indicators.

**Multi-currency support** — Currency pair selector with search, cross-rate calculation via a base currency, and favorite pairs.

**Persistent history** — `localStorage` as a quick win, backend storage long-term. Add pagination, date filtering, and CSV/PDF export for audit trails.

**Authentication** — OAuth2/SSO integration, per-user settings (preferred pairs, override thresholds), and role-based access (trader vs. viewer).

## P1 — Trader Productivity

**Rate alerts** — Set target rate conditions with in-app and push notifications.

**Rate chart** — Sparkline next to the current rate, expandable chart with configurable time windows (1h–1m), override rate overlay.

**Batch conversion** — CSV upload for bulk amount conversion, useful for treasury operations.

**Calculator enhancements** — Direction-aware rate display (show USD/EUR when converting USD→EUR), simultaneous inverse rate, configurable bid-ask spread simulation, amount presets (1K, 10K, 100K, 1M).

## P2 — Enterprise & Compliance

**Audit trail** — Server-side log that records every conversion and rate override (who did what, when, and at what rate). Needed for regulatory compliance in financial contexts. Searchable by compliance teams.

**i18n** — Internationalized strings, locale-aware number formatting (`1.234,56` vs `1,234.56`), RTL support if needed.

**Theming** — Dark mode with system-preference detection, corporate branding slots.

**Offline support (PWA)** — Service worker with last-known rates, clear staleness indicator, background sync.

## P3 — Platform

**API & embeddability** — REST/GraphQL API for programmatic access, embeddable Web Component for internal tools.

**Override workflows** — Approval flow for large overrides, full override history with diff view, scheduled overrides for forward rates.

**Analytics dashboard** — Conversion volumes, most-used pairs, peak usage metrics.
