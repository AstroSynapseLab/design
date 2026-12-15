# Admin prototype conventions

How the pages in `prototype/` fit together. Read this before you build or change a screen. The brief is `prototype-instructions.md`; the look of each screen comes from `wireframes/`.

**Rule:** a page gets its own markup, plus an inline `<script>` that calls `Admin.ready(...)`. Don't edit `styles.css`, `main.js` or `data.js` for one page. If something is missing from the shared layer, add page-local CSS in a `<style>` block and page-local data inside the page script, and flag it so it can move into the shared files later.

## Page shells

Every page loads, in `<head>`: the Google Fonts link, `styles.css`, `data.js`, then `main.js` (paths with `../` from `site/`). `frame.js` goes just before `</body>`: `../../../frame.js` from `prototype/`, `../../../../frame.js` from `prototype/site/`. The page's `<title>` is `"<Screen> · webAgen admin"`; the part before ` · ` is its name in the main page's page list.

The `<body>` attributes tell `main.js` what to draw:

| Attribute | Values | Effect |
|---|---|---|
| `data-shell` | `auth`, `app`, `site` | `auth`: centred card, no sidebar. `app`: sidebar + main. `site`: sidebar + site header + agent |
| `data-page` | the file name without `.html` | for page scripts and `admin:ready` |
| `data-nav` | `sites`, `templates`, `users`, `billing`, `account`, `platform` | which sidebar item is marked (site pages mark Sites) |
| `data-requires` | `platform`, `billing`, `users` | roles without it get a "You can't see this page" block instead of the page |
| `data-tab` | `overview`, `content`, `design`, `components`, `flows`, `publish`, `settings` | site pages: the marked header tab (detail pages use their parent's tab) |
| `data-agent-page` | `overview`, `content`, `content-file`, `design`, `components`, `component`, `flows`, `flow`, `publish`, `versions`, `settings` | site pages: picks the agent placeholder and canned replies |

**App page** (`index.html` is the full example):

```html
<body data-shell="app" data-page="billing" data-nav="billing" data-requires="billing">
  <a class="skip-link" href="#main">Skip to content</a>
  <div class="app">
    <aside class="sidebar" data-sidebar></aside>          <!-- main.js draws it -->
    <main class="main" id="main"><div class="page"> … </div></main>
  </div>
```

**Site page** (any stub in `site/`):

```html
<body data-shell="site" data-page="design" data-tab="design" data-agent-page="design">
  <div class="app">
    <aside class="sidebar" data-sidebar></aside>
    <div class="site-frame">
      <header class="site-header" data-site-header></header>   <!-- name, tabs, Agent button -->
      <div class="site-body">                                   <!-- main.js appends the agent panel here -->
        <main class="site-main" id="main">
          <div class="workspace">
            <div class="workspace-content"> … </div>
            <div data-agent-input></div>                        <!-- the agent input; put it in the centre column -->
          </div>
        </main>
      </div>
    </div>
  </div>
```

Pages with side columns (Content, Design, Publish, Component detail) use `<div class="site-columns">` inside `#main`, with `<aside class="side-col">` (left), a `<div class="workspace">` (centre, holding `data-agent-input`) and `<aside class="aside-col">` (right). Give the agent slot `data-placeholder="…"` to override its placeholder.

The current site comes from `?site=<id>`, then the last site opened, then `korvane`. On site pages, `main.js` adds `?site=` to every plain relative `*.html` link, so write `href="components.html"` or `href="component.html?id=faq"` and the site carries over. From sidebar pages, build site links with `Admin.sites.url("overview.html", id)`.

## Data: `window.ADMIN_DATA` (`data.js`)

| Key | Shape |
|---|---|
| `roles` | `[{ id: "admin"/"site-admin"/"editor", label, user, summary }]`. The demo user per role: Admin and Site Admin are Ana, Editor is Marko |
| `workspaces` | `[{ id, name, plan, sites, users, created, owner }]` |
| `users` | `[{ id, name, fullName, email, role, sites: "all" or [siteId], status: "active"/"invited", initials, hue, lastActive }]` |
| `steps` | the five build steps `[{ id, label, page, hint }]` |
| `sites` | `[{ id, name, status: "published"/"draft", step, published, updated, domain, language, template: "website"/"webshop"/null, hue, tagline, usage: { percent, generations, tokens }, activity: [{ icon, text, who, when }] }]` |
| `languages` | the language options |
| `templates` | `[{ id, name, kind, kindLabel, description, look, previewPath, components: [names], hue }]`. `previewPath` is relative to `prototype/`: use `Admin.url(t.previewPath)` |
| `content` | `{ files: [{ id, name, title, updated, by, words, markdown }], references: [{ id, name, kind: "pdf"/"url", size, note }], history }` (Korvane, from `templates/website/content.md`) |
| `design` | `{ references: [{ id, name, kind, hue }], url, template }` for the Design page |
| `componentCategories` | `[{ id: "all"/"headings"/"content"/"contact", label }]` |
| `components` | the 12 Korvane components: `[{ id, name, fullName, componentName, category, version, versions: [{ v, when }], build, enabled, unique, summary, ruleset: [{ level, text }], examples: [{ label, code }], props: [{ name, type, count }] }]`. Ruleset and JSON are copied from `templates/website/components.md`. Stream is disabled |
| `flows`, `flowQuestionTypes`, `entryPoints` | `[{ id, name, agenda, entry, updated, status, questions: [{ text, type, options? }] }]` |
| `versions`, `publishChecklist` | `[{ id, label, published, by, live, note }]`; checklist `[{ id, label, done, link }]` |
| `plans`, `billing` | plans `[{ id, name, price, allowance, markup, fallback, sites, seats, blurb }]`; billing `{ plan, renews, usagePercent, generationsUsed, perSite, cap, card, invoices }` |
| `platformSettings`, `models` | `{ installMode, openRegistration, defaultPlan }`; `{ providers, jobs, options }` |
| `agent` | `{ agents, placeholders, scratchIntro, replies: { design: { <agent-page>: [...] }, dev: { … } } }` |
| `labels` | titles, placeholders and empty-state texts per screen |

Read live state through `Admin` (below), not straight from `ADMIN_DATA`: sites, components, versions, users and the plan can change in the browser.

## `window.Admin` (`main.js`)

**Lifecycle and helpers:** `Admin.ready(fn)` runs `fn(Admin)` after the shell is drawn (use it for every page script). `Admin.on("admin:role", fn)` subscribes to an event. `Admin.esc(s)`, `Admin.$`, `Admin.$$`, `Admin.qs(name)` (query parameter), `Admin.url(path)` (makes a path from `prototype/` relative to this page), `Admin.go(path)`, `Admin.icon(name, cls)`, `Admin.mount(selector, html)` (sets HTML, then fills icons, carries `?site=`, applies roles and syncs component checkboxes), `Admin.enhance(el)` (the same, for HTML you inserted yourself).

**Storage:** `Admin.store` (localStorage) and `Admin.session` (sessionStorage), each with `get(key, fallback)`, `set(key, value)` and `remove(key)`. Values are JSON, keys get a `wa-admin:` prefix, and both fall back to memory when storage is blocked.

**Roles:** `Admin.role()` returns `"admin"`, `"site-admin"` or `"editor"`. `Admin.can(feature)` takes `platform`, `billing`, `users`, `allSites`, `editSettings`, `deleteSite` or `createSite`. Also `Admin.user()`, `Admin.roleInfo()`, `Admin.setRole(id)`, `Admin.roleLabel(id)`. In markup, use:
- `data-hide-for="editor site-admin"` and `data-show-for="admin"`;
- `data-readonly-for="editor"` to disable every control inside (`data-keep-enabled` exempts one) and add `.is-readonly`.

All of these update live when the role changes.

**Sites:** `Admin.sites.all()`, `.visible()` (filtered by role), `.get(id)`, `.current()`, `.id()`, `.url(page, id, extra)`, `.create({ name, language, start, template })`, `.update(id, patch)`, `.remove(id)`, `.statusText(site)`, `.step(id)`. In markup, `<span data-site-field="name|domain|language|status|template|tagline">` is filled on site pages.

**Templates:** `Admin.templates.all()` and `.get(id)`.

**Components** (per site): `Admin.components.list()`, `.get(id)`, `.counts()` → `{ enabled, total, building, text: "11 of 12 enabled · all built" }`, `.setEnabled(id, bool)`, `.build(name)` (adds a "building" component that flips to "built" after about 4.5 s, with a toast). In markup:
- `<input type="checkbox" data-component-toggle="<id>">` saves on change;
- `<span data-component-count>` shows the count.

Both stay in sync.

**Versions** (per site): `Admin.versions.list()`, `.live()`, `.publish()` (adds a new live version and shows a toast), `.unpublish()`, `.rollback(id)`.

**Users:** `Admin.users.list()` (includes invites), `.invite({ email, role, sites })` (adds an "invited" user and shows a toast), `.sitesText(user)`.

**Billing:** `Admin.billing.plans()`, `.plan()`, `.setPlan(id)`, `.cap()`, `.setCap(n)`, `.openPlanModal()`.

**Modals:** markup is `<div class="modal" id="invite" data-modal hidden><div class="modal-backdrop" data-close-modal></div><div class="modal-dialog" role="dialog" aria-modal="true" aria-labelledby="…">…</div></div>`.
- Open it with `page.html#invite`, `href="#invite"`, `data-open-modal="invite"` or `Admin.modal.open("invite")`.
- It closes with `data-close-modal`, Escape, a click on the backdrop, or `Admin.modal.close()`. Closing clears the hash.
- Focus is trapped while it's open and restored when it closes.
- The modal element fires `modal:open` and `modal:close`.
- To build one on the fly, use `Admin.modal.create({ id, title, sub, body, footer, size: "small"|"wide" })`. `Admin.confirm({ title, text, confirmLabel, danger })` resolves `true` or `false`.

**Toasts:** `Admin.toast(text, { type: "success"|"info"|"error", icon, action: { label, fn } })` shows a toast now. `Admin.flash(text, opts)` shows one on the next page, after navigating.

**Agent** (site pages): `Admin.agent.open()`, `.close()`, `.toggle()`, `.send(text)`, `.select("design"|"dev")`, `.current()`, `.seed(siteId, text)`, `.clear()`. `Admin.agent.setReplyHandler(fn)` gives a page its own replies: `fn({ text, page, agent, site })` returns `{ text, actions, agent, link }`, or `null` for the canned reply.
- The conversation is kept per site in sessionStorage.
- Design replies get Apply and Undo buttons.
- On any page, a message like "add a pricing section", or any add/new/build message on Components, starts a background component build and gets a Dev agent reply.

**Render helpers** (`Admin.render.*` return HTML strings):
- Cards and thumbnails: `siteCard(site)`, `siteThumb(site)`, `templateThumb(t)`, `componentCard(c)`, `componentThumb(c)`
- Badges and status: `badge(text, kind, { dot, live, spinner })`, `siteStatus(site)`, `buildBadge(c)`, `avatar(user, size)`, `progress(percent)`
- Layout blocks: `steps(site)`, `table(columns, rows, { rowAttrs, scroll })`, `emptyState({ icon, title, text, action })`, `preview({ src, address, title, id, visitorInput })` (an iframe with a browser bar)
- Text: `markdown(md)`, `inline(md)`, `ruleset(rules)`, `code(json)`

**Actions:** clicking `[data-action="name"]` runs a registered action. Built in:
- `toggle-theme`, `toggle-agent`, `open-agent`, `close-agent`, `clear-chat`
- `change-plan`, `publish`, `unpublish` (asks first), `rollback` (with `data-version`, asks first)
- `build-component` (with `data-name`), `download` (with `data-file`, toast only), `logout`

Add your own with `Admin.action("name", fn(el, event))`.

**Declarative behaviour:**
- `data-toast="Saved"` on a button shows a toast.
- A `<form>` never submits: `data-next="page.html"` navigates, `data-toast` shows a toast, `data-set-role="editor"` sets the role first, `data-custom-submit` leaves it to your own `submit` listener.
- `data-search-target="#grid"` on an input filters that list's children by their `data-search` text.
- `data-filter-target="#grid"` on a group of `[data-filter="<category>"]` buttons with `aria-pressed` filters by `data-category`.
- `[data-empty-for="#grid"]` appears when nothing matches; a `[data-empty-query]` inside it shows the query.
- `data-segmented` on a button group with `aria-pressed` makes it single-select. With `data-target="#preview"` and `data-value="desktop|mobile"`, it toggles `.is-desktop` / `.is-mobile` on the target; `.preview.is-mobile` draws a phone.
- `data-tabs` with `[data-tab="x"]` buttons shows `[data-tab-panel="x"]` inside the nearest `[data-tabs-scope]`.
- `[data-dropdown-toggle]` opens the sibling `.menu`.
- `<span data-icon="plus"></span>` is replaced by the SVG icon.

**Events** (on `document`; with `Admin.on` you get the detail):

| Event | Detail |
|---|---|
| `admin:ready` | `{ page, site }` |
| `admin:role` | `{ role, user }` |
| `admin:theme` | `{ theme }` |
| `admin:sites` | `{ id, … }` |
| `admin:components` | `{ id, enabled \| building \| built, site }` |
| `admin:versions` | `{ site, versions }` |
| `admin:users` | `{ user, invited }` |
| `admin:plan` | `{ plan }` |
| `admin:cap` | `{ cap }` |
| `admin:agent-send` | `{ text, page, agent, site }` |
| `admin:agent-reply` | `{ message, page, site }` |
| `admin:agent-apply`, `admin:agent-undo` | `{ message, index }` |
| `admin:agent-panel` | `{ open }` |
| `admin:modal-open`, `admin:modal-close` | `{ id, modal }` |
| `admin:segmented` | `{ group, value }` |
| `admin:tab` | `{ tab }` |
| `admin:filter` | `{ target, query, category, shown }` |
| `admin:submit` | `{ form, id }` |

**Icons:**

| Group | Names |
|---|---|
| Navigation | `logo` `grid` `layers` `users` `card` `user` `shield` `cpu` `building` `home` |
| Site steps | `file` `palette` `box` `route` `rocket` `settings` |
| Actions | `plus` `minus` `search` `send` `x` `check` `upload` `download` `pencil` `trash` `archive` `copy` `refresh` `rollback` `undo` `history` `logout` `external` `link` `more` `drag` |
| Arrows | `chevron-left` `chevron-right` `chevron-down` `arrow-left` `arrow-right` |
| Status | `check-circle` `info` `alert` `lock` `key` `eye` `eye-off` `clock` |
| Theme and devices | `sun` `moon` `monitor` `phone` |
| Agent and content | `sparkles` `message` `code` `list` `image` `globe` `mail` `panel` |
| Brands (in colour) | `google` `github` |

## CSS building blocks (`styles.css`)

| Area | Classes |
|---|---|
| Layout | `.page`, `.page-narrow`, `.page-header`, `.page-actions`, `.toolbar`, `.grid` with `.grid-2`/`-3`/`-4`/`-auto`, `.stack`/`-sm`/`-lg`, `.row`/`-sm`, `.between`, `.grow`, `.mt-*`, `.mb-*` |
| Buttons | `.btn` with `.btn-primary`/`-ghost`/`-soft`/`-danger`/`-danger-outline`/`-sm`/`-lg`/`-block`/`-icon`/`.is-loading`; `.link-btn`; `.back-link` |
| Forms | `.field`, `.label`, `.hint`, `.input`, `.select`, `.textarea`, `.input-group` (an icon plus `.input`), `.check` (checkbox or radio), `.switch`, `.option-card` (a radio card), `.form-actions` |
| Surfaces | `.card` with `.card-header`/`-body`/`-footer`/`-title`/`-kicker`/`-value`, `.card-interactive`, `.card.is-selected`; `.tile` with `.tile-media`/`-body`/`-title`/`-meta`/`-foot` |
| Status | `.badge` with `-success`/`-warning`/`-danger`/`-info`/`-primary`/`-outline` and `.badge-dot`/`.badge-live`; `.chip`; `.avatar`; `.progress`; `.steps` |
| Switchers | `.tabs` and `.tab` (underline); `.pills` and `.pill` (filters); `.segmented` (Desktop / Mobile) |
| Data and text | `.table-wrap` and `.table`; `.list` and `.list-item`; `.side-list` and `.side-link`; `.kv`; `.md` (rendered markdown); `.code`; `.ruleset` |
| Overlays | `.modal-*`; `.menu` and `.menu-item`; `.toast` |
| States | `.empty-state`; `.notice` with `-warning`/`-danger`; `.danger-zone`; `.placeholder-note` (delete it from a stub when you build the screen) |
| Agent and preview | `.preview` and `.preview-stage` (`.is-mobile` draws a phone); `.spinner` |

Colours are HSL triplets: `hsl(var(--primary))`, `hsl(var(--muted-foreground) / 0.5)`. Both themes define the same tokens, so page CSS that only uses tokens works in light and dark.
