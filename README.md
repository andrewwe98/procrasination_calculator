# Procrastination Calculator

A single-page React application for turning a goal, its estimated workload, and a deadline into a simple daily time plan. It also compares starting today with waiting one more day, so the cost of delay is visible in concrete work time.

The app is built with Vite, React, and Tailwind CSS. It is published with GitHub Pages.

## Tech stack

- **React** for the interactive calculator interface and state management.
- **Vite** for local development and production builds.
- **Tailwind CSS** for responsive styling.
- **GitHub Actions and GitHub Pages** for continuous deployment.

## What it calculates

Enter a goal, the estimated number of hours required, a deadline, and the amount of time you can work each day. The calculator then shows:

- The number of calendar days remaining, including today.
- The work required per day when starting today.
- The total planned work time available before the deadline.
- The higher daily workload and lower total capacity if you wait one more day.
- A feasibility warning when the requested work does not fit within the selected daily availability.

This is a planning aid only. A schedule that fits on paper is not a prediction or guarantee that a goal will be completed.

## Run locally

Prerequisites: Node.js 22 or later and npm.

```bash
npm install
npm run dev
```

Open the local URL shown by Vite in your browser.

## Scripts

```bash
npm run dev      # Start the development server
npm run lint     # Run ESLint
npm run test     # Run utility tests
npm run build    # Create a production build in dist/
npm run preview  # Preview the production build
```

## Deployment

Pushing to `main` triggers the GitHub Actions workflow in `.github/workflows/deploy-pages.yml`. The workflow builds the Vite application and deploys it to GitHub Pages.

Live site: [andrewwe98.github.io/procrasination_calculator](https://andrewwe98.github.io/procrasination_calculator/)

Powered by Codyza.
