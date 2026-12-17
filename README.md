# ANE — Anything and Everything

Static company website for **ANE**, showcasing services in **Search Engine Optimization (SEO)**, **Custom Website Development**, **Business Automation**, and **3D Printing**.

## Stack

- **React 19** + **TypeScript** (`strict: true`)
- **Vite** + **React Router**
- **CSS Modules** with design tokens (`src/styles/tokens.css`, `src/styles/global.css`)
- **Canvas 2D & SVG** for interactive animations with zero third-party animation dependencies

## Routes

- `/` — Landing page with interactive Canvas 2D `ParticleText` hero (`ANE`), 3D rotating `FeaturesPanel` service ring, and sliding `FaqSection`
- `/services` — Continuous `HaloReel` service showcase with category filtering (`All`, `Digital`, `Automation`, `3D & Craft`)
- `/services/:serviceId` — Detailed breakdown of deliverables and process for each service (including the live `AutomationShowcase` on `/services/automation`)
- `/contact` — Direct static contact details

## Scripts

```bash
npm install      # Install dependencies
npm run dev      # Start local dev server
npm run build    # Type-check (tsc -b) and build production bundle (dist/)
npm run lint     # Run oxlint
npm run preview  # Preview production build locally
```

## Deployment (Vercel)

Configured with `vercel.json` SPA rewrites (`/(.*) -> /index.html`) so client-side routes resolve cleanly on refresh.

- **Build Command:** `npm run build`
- **Output Directory:** `dist`
