# Renatus Foundation Website

Official marketing site for **The Renatus Foundation** — an independent nonprofit focused on transforming legacies through mentorship, education, community development, and faith-based guidance.

**Live repository:** [github.com/jgranda1999/renatus-website](https://github.com/jgranda1999/renatus-website)

## Tech Stack

- [React 19](https://react.dev/) + [Vite 7](https://vite.dev/)
- [React Router 7](https://reactrouter.com/) for client-side routing
- Plain CSS (component-scoped stylesheets, no UI framework)
- ESLint for linting

## Getting Started

### Prerequisites

- Node.js 18+ (recommended)
- npm

### Install & run

```bash
npm install
npm run dev
```

The dev server starts at `http://localhost:5173` by default.

### Other scripts

```bash
npm run build    # Production build → dist/
npm run preview  # Preview production build locally
npm run lint     # Run ESLint
```

Preview the GitHub Pages build locally:

```bash
npm run build && npm run preview
# Open http://localhost:4173/renatus-website/
```

## Deployment (GitHub Pages)

This site deploys automatically from `main` via GitHub Actions. GitHub Pages serves the **built** static files from `dist/`, not the React source directly — that is why you cannot deploy raw `main` as-is.

**Live URL:** [https://jgranda1999.github.io/renatus-website/](https://jgranda1999.github.io/renatus-website/)

### One-time GitHub setup

1. Push the repo (including `.github/workflows/deploy.yml`) to `main`.
2. On GitHub, open **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **GitHub Actions** (not “Deploy from a branch”).
4. After the workflow runs, the site will be available at the URL above.

Each push to `main` triggers a new build and deploy.

### How it works

- `vite.config.js` sets `base: '/renatus-website/'` for production builds.
- `App.jsx` passes that base path to React Router so client-side routes work.
- A `404.html` copy of `index.html` is generated for SPA routing on GitHub Pages.
- The workflow in `.github/workflows/deploy.yml` runs `npm ci`, `npm run build`, and publishes `dist/` to GitHub Pages.

## Pages & Routes

| Route | Page | Description |
|-------|------|-------------|
| `/` | Home | Hero, focus areas, featured programs, promise, call to action |
| `/programs` | Programs | Program listings with category cards and CTA |
| `/mission` | Our Mission | Vision, values, approach diagram, CTA |
| `/our-story` | Our Story | Foundation history and timeline |
| `/our-team` | Our Team | Leadership bios with scroll-reveal layout |
| `/get-involved` | Ways to Get Involved | Mentee, mentor, donate, and partner pathways |
| `/contact` | Contact | Contact form and organization details |

## Project Structure

```
src/
├── components/       # Shared UI (Header, Footer, HeroSection, etc.)
├── pages/            # Route-level page components + CSS
├── hooks/            # Reusable hooks (e.g. useInView for scroll animations)
├── assets/images/    # Logos, team photos, social icons
├── styles/           # Global styles and brand tokens (App.css)
├── App.jsx           # Router and layout shell
└── main.jsx          # App entry point
```

## Features

- **Responsive layout** across desktop, tablet, and mobile
- **Scroll-triggered animations** on Our Team and Get Involved (via `useInView` + Intersection Observer; respects `prefers-reduced-motion`)
- **Consistent page patterns** — hero sections, overlapping content panels, and green gradient CTAs
- **Brand design system** — CSS custom properties for green/gold palette, Georgia serif typography, reusable button styles

### Brand colors

| Token | Value | Usage |
|-------|-------|-------|
| `--primary-green` | `#3C4A2E` | Headings, primary buttons, hero backgrounds |
| `--secondary-gold` | `#D4C098` | Accents, subtitles |
| `--background-light` | `#F8F9FA` | Section backgrounds |

## Development Notes

- **Scoped CSS class names** are used on pages that share similar patterns (e.g. `programs-list-*`, `involve-*`, `featured-programs-*`) to avoid stylesheet collisions across the app.
- **Images** imported in Vite must be rendered with `<img src={importedUrl} />` — imported assets resolve to URL strings at build time.
- Page transitions and smooth scroll-to-top run on route changes in `App.jsx`.

## Contact

- **Email:** info@renatusfoundation.org
- **Phone:** +1 (973) 223-2047
- **Address:** 1 Washington Ave Blg 16 APT 9A, Morristown, NJ 07960

---

© 2021–2025 Renatus Foundation. All rights reserved.
