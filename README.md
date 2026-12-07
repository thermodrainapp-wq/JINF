# Thermodrain

Marketing and product site for Thermodrain composite access covers and drainage.

React + TypeScript + Vite, styled with Tailwind CSS v4.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # typecheck + production build into dist/
npm run preview  # serve the built site
```

## Where things live

| Path | What it is |
| --- | --- |
| `src/content/site.ts` | **All copy and product data.** Edit here, not in components. |
| `src/styles.css` | Design tokens (light + dark) and base styles. |
| `src/components/` | Layout, UI primitives, icons, SVG product artwork. |
| `src/pages/` | One file per route. |
| `src/App.tsx` | Route table. |

### Routes

`/` · `/products` · `/products/:slug` · `/applications` · `/why-composite` ·
`/resources` · `/about` · `/contact` · 404 catch-all.

## Before you publish — placeholders to replace

These are template values, marked `PLACEHOLDER` or `TODO (owner)` in the source:

- **Contact details** — email, phone, address, hours, GSTIN (`src/content/site.ts`, `site.contact`).
- **Social links** — currently `#`.
- **Resource downloads** — `resources[].href` are `#`; drop real PDFs in `public/` and point at them.
- **About page narrative** — replace the placeholder company history with your own.
- **Product specifications** — load classes, dimensions and materials are plausible defaults for
  composite covers. Confirm every figure against your own test reports and drawings before
  publishing them as claims.

## Contact form

Client-side validated. Set `VITE_CONTACT_ENDPOINT` (see `.env.example`) to POST enquiries as JSON
to a form backend. Without it — or if that request fails — the form opens a pre-filled mail draft
to `site.contact.email` instead.

## Deploying

Static output. `npm run build` then serve `dist/`. The app uses client-side routing, so configure
the host to rewrite unknown paths to `index.html` (Netlify `_redirects`, Vercel rewrites, or
`try_files $uri /index.html` on nginx).

## Design source

Built from scratch, not from the Figma file at
`figma.com/design/xegXiJf0KoGdRME3aeg6LQ/Thermodrain` — that file was not readable by the
connected Figma account during development.
