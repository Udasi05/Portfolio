# Anish Udasi — Portfolio

A personal portfolio built with React, TypeScript, Vite, Tailwind CSS, Framer Motion, and Three.js. It presents selected projects, technical skills, education, certifications, and contact links.

## Requirements

- Node.js 20.19+ or 22.12+
- npm

## Run locally

```bash
npm install
npm run dev
```

Vite prints the local development URL in the terminal.

## Available commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run build` | Type-check and create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run Oxlint on the project |

## Project structure

- `src/components/` — page sections and reusable UI components
- `src/data/` — project, skill, education, and certification content
- `src/hooks/` — shared React hooks
- `src/index.css` — Tailwind setup and portfolio design system
- `public/assets/` — résumé, portrait, and certificate files served as static assets

Most portfolio content can be updated in `src/data/` and the section components. Replace the files in `public/assets/` when updating the résumé, portrait, or certificates, keeping the referenced filenames in sync.

## Deployment

Run `npm run build` and publish the generated `dist/` directory to a static hosting provider. The included `public/404.html` provides a standalone not-found page for hosts that support custom 404 pages.
