# Webshop · Stride

A webshop the agent builds as the shopper asks: homepage, categories, products, comparisons, bag and checkout. Demo store: Stride, a fictional sports footwear shop shipping from Zagreb.

- `design.md` — colours, type, spacing, graphics and UI elements (white, navy, orange, Barlow Condensed)
- `components.md` — the sections the agent composes layouts from (ruleset + JSON), prefix `stride-`
- `content.md` — default store content (STORE INFO): products, prices, sizes, reviews, shipping and returns, and the athletes on the landing page (section 10)
- `prototype/` — the full webshop as a classic multi-page site (HTML pages, `styles.css`, `main.js`); the main page shows it. Pages are built from the components and example layouts. `data.js` maps prompts to pages (routes) and holds the props for the bag, quick view, search and menu, which `components.js` (a copy of `webagen.astrosynapse.ai/renderers/webshop.js`) renders in the browser. The bag lives in localStorage; checkout sends nothing.
  - `landing.html` is the first-visit landing page, a static page rather than a component the agent sends: the shopper swipes between athletes and picks one, or taps an item. `index.html` sends first-time visitors there once; after a pick the homepage shows that athlete's kit, with a "Change athlete" link back.
  - `athletes.js` holds the routes and kits for the landing page; `public/athletes/` are the athlete photos and `public/items/` the close-ups. Every outfit item opens `product.html#<item>`, which draws it with `webshop-product-page-section` (from `renderers/webshop.js`) and adds "Worn with". The photos are moodboard references, not licensed for launch
- `layouts/` — example flows: what the agent sends back, step by step, for typical shopping journeys
- `prompts/` — AI instructions specific to this template (empty for now)

Coded prototype: `astro-webshop` repo (`#/stride/sections` shows every section live).
