# Project workflow: from prototype to content

How a project is built in this repo, for any agent helping a designer. Work through the steps in order. Each step reuses what the step before produced, so don't jump ahead: components come from the prototype, layouts from the components, and content feeds them all.

Every item lives in one folder, named in `build.json` (e.g. `astrosynapse.ai/website/` or `webagen.astrosynapse.ai/templates/webshop/`). Each step adds one file or folder there, and that fills one tab on the main page:

| Step | File | Tab |
|---|---|---|
| 1. Prototype | `prototype/` | Prototype |
| 2. Design | `design.md` | Design |
| 3. Choose components | (the list in `components.md`) | |
| 4. Component definitions | `components.md` | Components |
| 5. Example layouts | `layouts/*.md` | Example layouts |
| 6. Content | `content.md` | Content |

After every step: run `python3 build.py`, fix every warning it prints, open `index.html` to check the tab, and commit the step's files together with `index.html`.

## 1. Prototype: the site as a static web

Add the designer's site as plain static HTML in `<item>/prototype/`.

- `index.html` plus the other pages, `styles.css`, `main.js`, and images and media in `public/`. Pages in subfolders are fine (e.g. `research/asai.html`).
- Only relative links and paths, so the site works from any folder and when opened from disk.
- Every page includes the shared script just before `</body>`, with one `../` per folder level from the page up to the repo root:
  ```html
  <script src="../../../frame.js"></script>
  ```
- Nothing goes to a live service. A form has no `action`, and `main.js` shows a "demo, nothing was sent" confirmation instead.
- Leave out backups, `.github/`, `.DS_Store` and other files that aren't part of the site.
- Register the item in `build.json` (`id`, `type`, `title`, `path`). Use `"start"` if the prototype should open on a page other than `index.html`.

The prototype is the reference for every later step. When a definition and the prototype disagree, the prototype wins.

## 2. Design: colours, type and the rest

Extract the look of the prototype into `<item>/design.md`. Take every value from the prototype's CSS; never invent one.

- An H1 title, then one intro paragraph.
- `## Principles`: 3 to 6 bullets on how the design behaves (e.g. dark first, one action colour).
- `## Colour`, with a `design:colors` block. Every CSS colour variable the prototype uses goes in, per mode, plus a one-line usage:
  ````
  ```json design:colors
  {
    "modes": { "dark": { "--background": "hsl(230 43% 3%)", "--primary": "hsl(170 85% 72%)" }, "light": { … } },
    "usage": { "--background": "Page background", "--primary": "Primary buttons, links, focus" }
  }
  ```
  ````
- `## Typography`, with a `design:type` block: one entry per text style, from the largest down.
  ````
  ```json design:type
  [ { "name": "Display", "family": "Inter", "weight": 600, "size": "36–96 px", "case": "none", "tracking": "-0.05em", "sample": "…", "use": "Landing heading" } ]
  ```
  ````
- `## Spacing, radius and shadow`, with a `design:scale` block of named groups:
  ````
  ```json design:scale
  { "Spacing": { "1": "4px", "2": "8px" }, "Radius": { "card": "16px", "pill": "999px" }, "Layout": { "content": "1120px" } }
  ```
  ````
- `## Graphics` and `## UI elements`: short prose and bullets on images, icons, buttons, cards, forms and states.

## 3. Choose the components

The designer decides which parts of the prototype become components. Agree on the list before writing any definitions.

- A component is one full-width section of a page that the agent can send on its own: a hero, a product grid, an FAQ.
- Prefer one component with a `variant` prop over two near-identical components.
- Mark every component that may appear only once per page (opening section, overviews, contact, FAQ, team, page frame, checkout steps). These become unique components.
- Write the list as bullets under `## <Item> Components` at the top of `components.md`, one `<Prefix> <Thing> Section` per line.

## 4. Define each component: ruleset and JSON

Write `<item>/components.md`. The JSON structures must follow the same conventions in every project, so the agent and the frontend can rely on them.

**File layout**
- `# <Item> UI components`, then the component list from step 3.
- `### Shared rules`, with a `**Ruleset:**` list of the rules that apply to every component: data sources, link rules, price and image formats.
- Then one `### <Prefix> <Thing> Section` per component, holding `**Ruleset:**` with a bullet list, then `**JSON:**` with one fenced `jsx` block. Use `**JSON Variant 1:**`, `**JSON Variant 2:**` and so on when a component has variants.

**Naming**
- `category`: what kind of section it is, `<thing>-section` (e.g. `hero-section`, `faq-section`). Several components may share a category.
- `name`: the item prefix plus the specific component, always ending in `-section`. For example `website-faq-section` or `webshop-landing-heading-section`. Every name is unique within the item.
- The heading title matches the name: `website-faq-section` → `### Website FAQ Section`.

**JSON structure**
- Every example has exactly this shape. No `section_id` and no other top-level keys:
  ```jsx
  {
    "components": [
      {
        "category": "faq-section",
        "name": "website-faq-section",
        "unique": true,
        "props": { … }
      }
    ]
  }
  ```
- `"unique": true` goes on the component, next to `category` and `name`, only for the components marked unique in step 3. Leave it out on all others.
- Prop names are kebab-case: `main-heading`, `sub-heading`, `list-items`, `compare-at`.
- Repeated things are arrays of objects (`"items": [{ "title": "…", "text": "…" }]`), never comma-separated strings.
- Reuse the same prop names for the same thing across components and projects: `heading`, `sub-heading`, `eyebrow`, `title`, `text`, `image`, `items`, `ctas`, `pills`, `badge`, `variant`.
- Optional parts are sent empty (`""`, `[]`, `{}`) rather than left out, unless the ruleset says otherwise.

**Links**
- A link or button is an object: `{ "label": "…", "href": "…", "data-prompt": "…" }`.
  - `href` navigates to another page.
  - `data-prompt` sends a message, and the answer is added below the page.
  - `data-prompt` plus `"clear": true` sends the message and starts a new page.
- A link that sends a `data-prompt` has `href: "#"`. A real `href` is used only for an actual page, and links are never invented.
- A non-empty `data-prompt` wins over `href`. `clear` is only ever `true`, and only next to a non-empty `data-prompt`.

**Ruleset bullets**
- The first rule says when to use the component: `Use when …`.
- Then one rule per prop with its limits, in the same wording everywhere: `Keep the heading between min 2 - max 8 words`, `Keep the items between min 3 - max 8 items`.
- Placement rules say where it goes on a page and what it can follow.
- Unique components end with the unique rule. Components with links say what the links send.

**Examples**
- Every example uses real values that fit its ruleset and the item's content. No lorem ipsum.
- The examples must match the prototype: the same sections, the same props, the same kind of text.

If the project has renderers (`<project>/renderers/`, listed in `build.json`), add one for each new component so the Components tab shows it live. Without one, the tab shows a wireframe.

## 5. Example layouts

Write `<item>/layouts/`, one `.md` per visitor journey: 2 to 4 flows of 3 to 6 steps, built only from the components in step 4.

````
# <Flow title>

<One paragraph: who the visitor is and what they want.>

## Step 1 · <Step title>

**User:** <what the visitor types or clicks; _Opens the site. The page is empty._ for the first visit>

**What happens:** <one or two plain sentences on what the visitor sees and what the step does; not the product `why` prop>

```json
[
  { "components": [ { "category": "…", "name": "…", "props": { … } } ] }
]
```
````

- The JSON is an array of sections, each in exactly the component shape from step 4.
- Every component name must exist in `components.md`; the build warns otherwise.
- Every prop follows its component's ruleset, and the step's text comes from `content.md`.
- `data-prompt` values match the user text of a later step where the flow continues.

## 6. Content

Write `<item>/content.md`: the facts the agent answers from, and the only source for every text, number, name and image in the components.

- An H1 title, then a short intro: what the company or shop is.
- Numbered `##` sections covering everything the prototype shows: overview, offer (services, products or catalogue), use cases, about and team, contact and company details. Add whatever else the components need, e.g. prices, sizes, stock, reviews, shipping and returns for a shop.
- Facts as tables and lists, not marketing copy: names, figures, statuses, dates, links.
- Everything in the prototype, the component examples and the layouts must be backed by `content.md`. When something is missing, add it here first.
- Mark fictional demo data as fictional at the top.

## Finish

- `python3 build.py` builds with no warnings.
- `index.html` shows all six steps in their tabs.
- The components `.md` download (Components tab) contains every ruleset and JSON example.
- Commit everything, including `index.html`, and open a pull request.
