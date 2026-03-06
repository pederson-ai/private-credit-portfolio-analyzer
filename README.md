# Private Credit Portfolio Analyzer

A client-side web app for analyzing private credit portfolios against market benchmarks. Built for fund managers who need to visualize and compare their portfolio performance.

## Features

- **Portfolio Builder**: Add, edit, and remove investment positions with inline editing
- **Growth Chart**: Compare portfolio growth vs. S&P 500, bonds, treasuries, and hedge fund benchmarks over 1/3/5/10 year horizons
- **Allocation Pie Chart**: Visual breakdown of portfolio allocation
- **What-If Scenario Calculator**: Model the impact of adding new positions
- **Summary Stats**: Blended return, yield spread vs. benchmarks, total value
- **Dark/Light Mode**: Toggle between themes

## Tech Stack

- React 19 + TypeScript
- Vite
- Tailwind CSS v4
- Recharts
- Lucide React (icons)

## Setup

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Build

```bash
npm run build
```

Output goes to `dist/`. Deploy to Vercel, Netlify, or any static host.

## Deploy

**Vercel:** Connect the repo and it auto-detects Vite. No config needed.

**Netlify:** Same deal. Connect repo, build command `npm run build`, publish directory `dist`.

## Notes

- All data stays client-side. Nothing is sent to any server.
- Benchmark returns use reasonable historical averages (hardcoded).
- Pre-populated with sample investments for demo purposes.
