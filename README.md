# Spendly — Smart Expense Tracker

A modern, responsive expense tracking web app built with React and Tailwind CSS. Track daily expenses by category, filter and analyze them over time, and visualize spending with interactive charts. All data persists in your browser via `localStorage`.

![React](https://img.shields.io/badge/React-18-61dafb?logo=react) ![Vite](https://img.shields.io/badge/Vite-5-646cff?logo=vite) ![Tailwind](https://img.shields.io/badge/Tailwind-3-06b6d4?logo=tailwindcss)

## Features

- **Add expenses** with amount, category, date, and an optional note
- **7 predefined categories** — Food, Travel, Bills, Shopping, Entertainment, Health, Others
- **Powerful filters** — by category, date range, amount range, and free-text search
- **Sorting** — most recent, oldest, highest amount, lowest amount
- **Interactive charts** — toggle between pie and bar views (Recharts)
- **Category breakdown** — click any category card to filter the list instantly
- **Stats dashboard** — total spent, this month, entry count, average
- **Delete with undo** — one tap to remove, one tap to bring back
- **Light & dark themes** — auto-detects system preference, manual toggle
- **Multi-currency** — INR, USD, EUR, GBP, JPY
- **Fully responsive** — mobile-first, looks great on any screen
- **Smooth animations** — Framer Motion throughout
- **Offline friendly** — everything stored in `localStorage`

## Tech Stack

- React 18 (via Vite)
- Tailwind CSS 3
- Recharts — charts
- Framer Motion — animations
- lucide-react — icons
- `localStorage` — persistence

## Getting Started

### Prerequisites

- Node.js 18+

### Install & Run

```bash
npm install
npm run dev
```

Open the URL printed in your terminal (typically `http://localhost:5173`).

### Build for Production

```bash
npm run build
npm run preview
```

The production bundle is generated in `dist/`.

## Deployment

### Netlify

1. Push this repo to GitHub.
2. On Netlify, click **Add new site → Import from Git**.
3. Select the repo. Settings are auto-detected from `netlify.toml`:
   - Build command: `npm run build`
   - Publish directory: `dist`
4. Deploy.

### Render

1. Push to GitHub.
2. On Render, create a new **Static Site**.
3. Build command: `npm run build`
4. Publish directory: `dist`
5. Deploy.

## Project Structure

```
.
├── public/
│   ├── favicon.svg
│   └── _redirects          # SPA routing for Netlify
├── src/
│   ├── components/
│   │   ├── CategoryTotals.jsx
│   │   ├── Charts.jsx
│   │   ├── ExpenseForm.jsx
│   │   ├── ExpenseList.jsx
│   │   ├── Filters.jsx
│   │   ├── Header.jsx
│   │   ├── StatsCards.jsx
│   │   └── Toast.jsx
│   ├── App.jsx
│   ├── constants.js
│   ├── index.css
│   ├── main.jsx
│   └── utils.js
├── index.html
├── netlify.toml
├── package.json
├── postcss.config.js
├── tailwind.config.js
└── vite.config.js
```

## Data Model

Expenses are stored as an array in `localStorage` under the key `spendly.expenses.v1`:

```js
{
  id: string,
  amount: number,
  category: 'food' | 'travel' | 'bills' | 'shopping' | 'entertainment' | 'health' | 'others',
  date: 'YYYY-MM-DD',
  note: string,
  createdAt: ISOString
}
```

Theme and currency preferences are persisted in their own keys.

## License

MIT
