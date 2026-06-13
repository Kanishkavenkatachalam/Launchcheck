# LaunchCheck

**Check your startup before you launch.**

LaunchCheck is a startup decision-support platform that helps aspiring entrepreneurs evaluate ideas using structured risk analysis, what-if simulations, and actionable insights.

## Tech stack

- React (Vite)
- Tailwind CSS v3 (PostCSS)
- React Router
- Recharts
- Lucide React icons
- localStorage (no database)

## Getting started

```bash
cd launchcheck
npm install
npm run dev
```

Open the URL shown in the terminal (usually `http://localhost:5173`).

If the page looks unstyled, stop the dev server, run `npm install` again, then `npm run dev` and hard-refresh the browser (`Ctrl+Shift+R`).

## Build for production

```bash
npm run build
npm run preview
```

## Features

- Multi-step smart form with validation and progress indicator
- Weighted risk calculation engine (`src/utils/riskCalculator.js`)
- Premium results dashboard with animated risk meter
- Contextual smart suggestions (`src/utils/suggestionEngine.js`)
- **Financial Forecast** module — revenue/expense simulation, Recharts, break-even, what-if (`/forecast`)
- What-if analysis with live risk updates
- Scenario comparison (save ideas, compare side-by-side)
- Downloadable text report
- Auto-save last analysis to localStorage

## Project structure

```
src/
  components/   UI components (form, meter, cards, what-if)
  pages/        Home, Analyze, Result, Compare
  utils/        Risk engine, suggestions, storage, reports
  hooks/        Animated number hook
```
