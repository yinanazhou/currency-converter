# EUR/USD Converter

A single-page currency converter for EUR/USD with real-time rate simulation, manual rate override, and conversion history tracking.

**Live demo:** [https://yinanazhou.github.io/currency-converter/](https://yinanazhou.github.io/currency-converter/)

## Features

- Real-time FX rate simulation with 3-second updates
- Manual rate override with automatic deactivation when the real-time rate diverges by 2%+
- Bidirectional EUR ↔ USD conversion with toggle
- Conversion history (last 5 records)

## Tech Stack

React 19, TypeScript, Vite 7, Tailwind CSS 4

## Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev
```

## Scripts

| Command            | Description                          |
| ------------------ | ------------------------------------ |
| `npm run dev`      | Start development server             |
| `npm run build`    | Type-check and build for production  |
| `npm run lint`     | Run ESLint                           |
| `npm run preview`  | Preview production build locally     |
| `npm run deploy`   | Build and deploy to GitHub Pages     |
