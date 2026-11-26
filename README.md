# Expense Tracker

An expense tracker built with **React**, **TypeScript** and **Tailwind CSS**. Add and delete expenses, set a monthly budget with alerts, search with a debounce, and keep everything saved in the browser.

**Live demo:** YOUR-LIVE-LINK

## Features

- Add expenses with validation, and delete them
- Total spent and a spending breakdown by category
- Monthly budget with a progress bar and warning and over-budget alerts
- Data saved in `localStorage`, with validation of what is read back
- Self-hiding notifications, dismissible with Escape
- Keyboard shortcut: press `/` to jump to the form
- Debounced search by title or category
- Browser tab title shows the current total

## Concepts practiced

- `useEffect`: side effects, dependency arrays and the component lifecycle
- Effect cleanup for timers and event listeners
- `useRef` for DOM access (focus management)
- `localStorage` persistence with lazy initial state and a type guard
- A custom hook (`useDebouncedValue`)
- Derived values instead of duplicated state
- Common hook mistakes: stale closures, loops and unstable dependencies

## Privacy

Data stays in your browser. Nothing is sent to a server.

## Getting started

```bash
git clone https://github.com/HassanRaza5121/react-expense-tracker.git
cd react-expense-tracker
npm install
npm run dev
```

## Author

Hassan Raza
