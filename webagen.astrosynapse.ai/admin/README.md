# webAgen admin

A clickable prototype of the webAgen admin dashboard, where a client's team builds and runs its generative-UI sites. Frontend only, with dummy data: nothing is sent anywhere.

- `prototype/` — the clickable admin: 25 pages (auth, sidebar pages, and the site pages in `site/`), opening on `login.html`
  - `styles.css` — the shared look: the Astro tokens (Inter, IBM Plex Mono, cyan accent) adapted for a work tool, light and dark
  - `main.js` — shared behaviour: sidebar, site header, role switch, theme, modals, toasts, agent panel, component builds, publishing
  - `data.js` — all the dummy data as `window.ADMIN_DATA` (Korvane content and components come from `templates/website/`)
  - `public/` — favicon
- `docs/prototype-instructions.md` — the brief: screens, behaviour, data and look
- `docs/conventions.md` — how the pages are put together: page shell, data shape, `window.Admin` API and hooks
- `docs/wireframes/` — one wireframe per screen (UI101–UI501)
