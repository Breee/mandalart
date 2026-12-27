# Mandalart

A mobile-friendly annual planner based on the 81-cell Mandala planning method. Hugo, locally bundled Bootstrap 5.3.6 (MIT), custom CSS and vanilla JavaScript. No CDN, npm, account or backend.

## Local development

Install Hugo (the workflow uses 0.147.9), then run `hugo server`. Open the URL shown in your terminal.

## GitHub Pages

Create a repository named `mandalart`. Push the contents of this directory, including `.github`, to `main`. In Settings → Pages select GitHub Actions. Run the included workflow if needed.

## Data and printing

The eight goals, 64 actions, priorities, streak tracking and year are automatically saved to localStorage, scoped to the site origin. Reset requires confirmation and retains the year. Export/import JSON to transfer data. Clearing browser data deletes your plan. No cloud synchronization. Actions can be tracked as daily streaks and completed from their action grid or the streak dashboard; missed days reset the current streak and appear in red. The print button opens the system print dialog: choose A4 portrait and disable headers/footers. The central 3×3 contains the eight goals and the year; outer grids contain actions. On narrow screens the editor becomes a card layout; swipe the preview horizontally.

## Install as an app

The site includes an installable web app manifest and caches its app shell for offline use. After the first visit, use the browser's **Install app** or **Add to Home Screen** action.

## Source

- `layouts/index.html`: HTML
- `static/assets/app.css`: responsive styling and printing
- `static/assets/app.js`: application logic
- `static/assets/bootstrap.min.css`: vendored Bootstrap, copyright 2011–2025 The Bootstrap Authors, MIT
- `.github/workflows/pages.yml`: deployment

Mandalart is the requested working name; trademark clearance has not been performed.
