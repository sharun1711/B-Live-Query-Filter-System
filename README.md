Live Demo Link = https://b-live-query-filter-system.onrender.com

# Live Query Filter System — Interactive Resume Web App

A full-stack interactive resume and project explorer built around a **Live Query Filter System** with a Node.js search API, 350ms debounced frontend queries, `AbortController` request cancellation, multi-category checkbox filtering, URL-synced pagination, and skeleton loading states.

## Features

- **Backend Search API (`GET /api/search`)**
  - Accepts `search`, `category` (single, comma-separated, or repeated), `page`, and `limit` query parameters.
  - Performs multi-word relevance scoring across titles, subtitles, tags, summaries, descriptions, and highlights.
  - Returns dynamic per-category facet counts alongside full pagination metadata (`page`, `limit`, `totalItems`, `totalPages`, `hasPrevPage`, `hasNextPage`).
- **Debounced Frontend Search (`350ms`)**
  - Prevents excessive API calls while typing and aborts superseded in-flight requests via `AbortController`.
  - Includes a live **Debounce Metrics & API Inspector** showing keystrokes vs. API calls saved, live request URL, and response latency.
- **Multi-Category Filtering & Pagination**
  - Checkbox filters with real-time item counts, active removable filter chips, `Select All` / `Clear`, `Per page` selector (`6`, `9`, `12`), and smart numbered pagination controls.
- **Responsive Cards, Loading States & Resume Tools**
  - 1/2/3-column responsive CSS Grid with animated skeleton shimmer cards, empty/error recovery states, accessible detail modal, dark/light theme toggle, and print-ready resume CSS (`Print PDF`).

## Project Structure

```text
live-query-filter-system/
├── api/index.js          # Vercel serverless entrypoint
├── data/resumeData.js    # Customizable profile & 24 resume catalog items
├── lib/searchService.js  # Query parsing, scoring, facets & pagination logic
├── public/
│   ├── index.html        # Semantic HTML layout & detail modal
│   ├── styles.css        # Responsive grid, themes, skeletons & print CSS
│   └── app.js            # Debounce, AbortController, URL sync & DOM rendering
├── test/search.test.js   # Unit + HTTP integration tests (node:test)
├── package.json
├── server.js             # Zero-dependency Node.js HTTP server
└── vercel.json
```

## Quick Start

```bash
npm start
```

Open `http://localhost:3000` in your browser.

## Run Tests

```bash
npm test
```

## Customizing Your Resume

Edit `data/resumeData.js` to update `RESUME_PROFILE` (name, headline, email, GitHub, LinkedIn, summary) and `RESUME_ITEMS` (your projects, work experience, skills, cloud/database stack, and education).
