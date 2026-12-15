# webAgen admin: clickable prototype instructions

You are building a clickable prototype of the webAgen admin dashboard in the Astro Synapse design repo. It is frontend only. Nothing is sent to a server, no real auth, no real agents, no real payments. Every screen works with dummy data, so a person can click through the whole admin as if it were the product.

Think of it as a polished, working version of the wireframes in `docs/wireframes/`. Keep their layout, content and navigation. Improve the look, the spacing and the states.

Read this whole file before you start. Then read the repo docs listed in section 2.

---

## 1. Product context

### What webAgen is

webAgen is a generative-UI website product. A site built with webAgen is not a fixed set of pages: an agent builds each page while the visitor asks questions, by choosing prebuilt React components and filling them with the site's content (markdown). Visitors use the site through questions and buttons, and the agent sends back the right sections.

The **admin** is where a client's team builds and runs those sites:

1. Write or upload the **content** (markdown files plus reference documents).
2. Make the **design**: start from a prebuilt template or from scratch. A design agent builds a prototype from references and instructions.
3. Turn the design into **components**. A dev agent turns each part into a React component in the background. There is no separate dev page.
4. Set up **navigation flows**: guided question paths a visitor can take, such as "Start a project".
5. **Publish**: preview the site as a visitor, check it, publish it, roll back to earlier versions.

### The agent panel

The design and dev agents are not pages. There is one agent input on every site page, at the bottom of the workspace, full width. When you send a message, a conversation panel opens on the right, styled like Claude's chat (the user's messages in bubbles on the right, the agent's replies as plain text). The selector to switch between **Design agent** and **Dev agent** is at the bottom of the conversation panel. The **Agent** button in the site header opens and closes the panel.

### Roles

| Role | Who | What they see |
|---|---|---|
| Admin | Platform operator (super admin) | Everything, including Platform admin and Models |
| Site Admin | The client's workspace admin | All sites in their workspace, Users and roles, Billing, Account |
| Editor | Works on sites | Only the sites they are assigned to, Templates, Account |

An end user of a generated site (a visitor) is a future role. It is not part of the admin.

### Installation

webAgen runs self-hosted (one workspace) or in the cloud (many workspaces). Workspace management lives on the Platform admin page.

### Plans and billing

- Three plans: **Starter $20**, **Pro $50** and **Scale $100** per month. Scale is the high-value plan. Never call any plan "unlimited".
- Each plan has a monthly allowance of generations. Past the allowance, usage is billed by tokens: the per-token model cost plus our markup.
- A workspace can set a monthly spending cap for overage.
- Billing shows usage this month, usage per site, the payment method and invoices.

### Models

The platform runs models through a gateway that meters usage, enforces quotas and falls back to another provider. The Admin sets the providers (for example Synthetic and OpenRouter, each with an API key), assigns a model to each job (website generation, design agent, dev agent), and sets the allowance, markup and fallback per plan.

---

## 2. What to read in the repo

Read these before you write anything:

- `README.md` in the repo root: how the repo, `build.json`, `build.py`, `frame.js` and the main page work.
- `.context/instructions/project-workflow.md`, step 1 (Prototype) only. The admin has a prototype and nothing else: no `design.md`, no `components.md`, no layouts, no `content.md`.
- `webagen.astrosynapse.ai/templates/website/` (README, `design.md`, `components.md`, `content.md`, `prototype/`): the Korvane demo site. The admin's dummy data uses it.
- `webagen.astrosynapse.ai/templates/webshop/README.md`: the second template.
- `webagen.astrosynapse.ai/admin/docs/wireframes/*.png`: one wireframe per screen. **These are your main visual reference.** Open every one before you build that screen.

You do not need the Notion user stories. Everything you need about the screens is in this file and the wireframes.

---

## 3. Where it goes and how it's built

Use the same setup as the other prototypes in this repo: plain static HTML, CSS and JavaScript. No framework, no npm, no build step for the prototype itself.

```
webagen.astrosynapse.ai/admin/
  README.md              H1 "webAgen admin", then a one-line description, then a short file list
  docs/
    prototype-instructions.md   this file
    wireframes/                 the wireframe PNGs (already there)
  prototype/
    index.html           Sites list (home)
    login.html …         one page per screen, see section 4
    site/                the site pages
    styles.css
    main.js              shared behaviour: sidebar, site header, modals, agent panel, role switch
    data.js              all the dummy data
    public/              icons, avatars, favicon
```

Rules:

- Every page includes the shared script just before `</body>`. Pages in `prototype/` use `<script src="../../../frame.js"></script>`; pages in `prototype/site/` use `<script src="../../../../frame.js"></script>`.
- Only relative links and paths. The prototype must work when opened from disk and inside the main page's frame.
- Nothing goes to a live service. Forms have no `action`. On submit, show the next screen or a short "Demo: nothing was sent" toast.
- `localStorage` is fine for light state (the chosen role, theme, enabled components, a created site). Wrap every read and write in `try/catch`, and keep working if it fails.
- Register the item in `build.json`, inside the `webagen` project:

  ```json
  { "id": "admin", "type": "website", "title": "Admin", "path": "webagen.astrosynapse.ai/admin", "start": "login.html" }
  ```

- Run `python3 build.py`, fix every warning (missing files, missing `frame.js` tags), open `index.html` in the repo root, and check that the Admin item opens on the login page and that its page list shows every screen. Its other tabs (Design, Components, Example layouts, Content) stay empty. That is expected.
- `build.py` checks every `href` and `src`. Links with a query (`component.html?id=…`) are fine as long as the file exists.

---

## 4. Screens

28 screens in three groups, as in the navigation map. Each has a wireframe with the same name in `docs/wireframes/`. (There is no UI402; that screen was dropped.)

### Auth (no sidebar, centered card)

| ID | Screen | File | Contents |
|---|---|---|---|
| UI101 | Login | `login.html` | webAgen logo, email, password, "Forgot password?", Log in, "or", Continue with Google, Continue with GitHub, "No account? Register" |
| UI102 | Register | `register.html` | Name, email, password, confirm password, Create account, Sign up with Google / GitHub, "Have an account? Log in" |
| UI103 | Verify email | `verify-email.html` | Illustration, "Check your email", the address, Open email app, Resend email, "Wrong email? Change it", Back to log in |
| UI104 | Forgot password | `forgot-password.html` | Email, Send reset link, Back to log in |
| UI105 | Reset password | `reset-password.html` | New password, confirm, "At least 8 characters", Reset password, Back to log in |
| UI106 | Accept invite | `accept-invite.html` | "Join the Astro Synapse workspace", "You were invited as Editor", email (prefilled), name, password, Accept invite, Continue with Google, "Already have an account? Log in" |

### Sidebar pages (left sidebar: Sites, Templates, Users and roles, Billing, Account, Platform admin)

| ID | Screen | File | Contents |
|---|---|---|---|
| UI201 | Sites list (home) | `index.html` | "+ New site", search, grid of site cards (thumbnail, name, status and step, Open site) |
| UI202 | New site (modal) | over `index.html`, opened by `index.html#new-site` | Site name, language, start from: a prebuilt template / scratch, with the design agent. Create site |
| UI203 | Templates | `templates.html` | Filter tabs All / Website / Web shop, search, template cards with Preview |
| UI204 | Template preview | `template.html?id=…` | Back to templates, name, Use this template, Desktop / Mobile, the live preview, list of the template's components |
| UI205 | Account | `account.html` | Profile (avatar, name, email, Save), password change, connected accounts (Google connected, Connect GitHub) |
| UI206 | Users and roles | `users.html` | "+ Invite user", table: name, email, role, sites; invited users marked "invited" |
| UI207 | Invite user (modal) | over `users.html`, opened by `users.html#invite` | Email, role (Site Admin / Editor), site access checkboxes, Send invite |
| UI208 | Billing | `billing.html` | Plan card with Change plan, usage this month (bar), spending cap, payment method, invoices table |
| UI209 | Platform admin | `platform-admin.html` | Tabs Workspaces / Models / Platform settings. Workspaces: search, "+ New workspace", table of workspace, plan, sites, users. Platform settings: install mode (self-hosted / cloud), open registration, default plan |
| UI210 | Models | `models.html` | Same tabs, Models active. Providers (with key status, "+ Add provider"), model assignment per job, per-plan table: allowance, markup, fallback |

### Site pages (site header: site name, tabs Overview / Content / Design / Components / Flows / Publish / Settings, Agent button)

The sidebar stays visible on site pages too, so the user can go back to Sites. Every site page has the agent input at the bottom (see section 5).

| ID | Screen | File | Contents |
|---|---|---|---|
| UI301 | Site overview | `site/overview.html` | Name, status, build steps (Content → Design → Components → Flows → Publish, current step marked), "Continue: <step>", usage this month, recent activity |
| UI307 | Site settings | `site/settings.html` | Site name, domain, language, Save; Archive site, Delete site (with a confirm dialog) |
| UI302 | Content | `site/content.html` | Left list of content files ("+ New file") and reference documents (Upload); the selected file rendered on the right; Open in editor |
| UI401 | Content file editor | `site/content-file.html?file=…` | Back to Content, file name, History, Save; editable markdown; outline on the right |
| UI303 | Design | `site/design.html` | Left: references (images, a URL, Upload) and the template. Center: Prototype with Desktop / Mobile and "Next: Cut into components"; the prototype is the live Korvane site in an iframe. This is the screen shown with the conversation panel open |
| UI304 | Components | `site/components.html` | "9 of 10 enabled · all built", category filter, component cards with a thumbnail and an Enabled checkbox. Components and the component library are the same page |
| UI403 | Component detail | `site/component.html?id=…` | Back to Components, name, tabs Preview / Ruleset / Props / JSON example; right: Enabled for webAgen, build status, versions |
| UI305 | Navigation flows | `site/flows.html` | "+ New flow", flow cards: name, agenda, number of questions, entry point, Edit flow |
| UI404 | Flow editor | `site/flow.html?id=…` | Back to Navigation flows, name, Save, agenda, entry point, list of questions with their type, "+ Add question" |
| UI306 | Publish | `site/publish.html` | Preview (Desktop / Mobile) with a visitor's question input above the live site; right: checklist (content ready, components built, domain set), Publish, Unpublish, Version history |
| UI405 | Version history | `site/versions.html` | Back to Publish, table: version, published, by, action (Unpublish on the live one, Roll back on the others) |

### UI501 Agent panel

Not a page. It is the input and conversation panel described in section 5. Its wireframe is the Design screen with the panel open.

---

## 5. Behaviour to make work

### Navigation

- Every link, tab, back link, card and button that leads somewhere goes to the right page. No dead links.
- The sidebar marks the current page. Site pages mark the current tab.
- Auth flow: Log in → Sites list. Register → Verify email → Sites list ("Open email app" stands in for clicking the link). Forgot password → Reset password (through a "Demo: open the reset link" link on the confirmation) → Login. Social buttons go straight to Sites list. Accept invite → Sites list as an Editor.
- New site: Create site adds the site to the list (localStorage) and opens its Overview. "Scratch, with the design agent" opens its Design page with the conversation panel open and a first agent message.
- Use this template (UI204) opens the New site modal with the template selected.
- Modals close with Close, Cancel, Escape and a click outside, and can be opened by their `#` address.

### Role switch

Add a small demo control in the sidebar footer: the current user's avatar and name, and a role switch (Admin / Site Admin / Editor), stored in localStorage. It changes what shows:

- Admin: everything.
- Site Admin: no Platform admin.
- Editor: no Platform admin, no Billing, no Users and roles; Sites list shows only assigned sites; Site settings is read-only, with no Delete.

Default role: Admin, as Ana.

### Agent panel

- Full-width input at the bottom of every site page's workspace, with a page-specific placeholder: "Describe a change" (Overview), "Describe the content you need" (Content), "Describe a change to the design" (Design), "Describe a new component or a change" (Components), "Describe a flow you need" (Flows), "Describe a change to this file / component / flow" on the detail pages.
- Sending a message opens the conversation panel on the right (if closed), adds the message as a bubble, shows a typing indicator for about one second, then a canned reply from `data.js`, matched to the page. Design replies end with Apply and Undo buttons.
- The Design agent / Dev agent selector sits at the bottom of the panel. The Dev agent replies talk about building components ("Building Services Section in the background…").
- The conversation is kept per site while you move between that site's pages (sessionStorage or localStorage).
- The Agent button in the site header toggles the panel. The panel has a Close button.

### Background component build

On Components, when you ask for a new component, add a card in a "Building…" state with a spinner, which turns to "Built" after a few seconds. The page header count updates.

### Other states

- Enabled checkboxes on Components save to localStorage and update the "x of y enabled" count.
- Publish: Publish shows a toast and makes the newest version live; Roll back in Version history moves "live" to that version.
- Spending cap Save, Account Save, Site settings Save, Change password: toast.
- Change plan opens a small modal with the three plans; choosing one updates the Plan card.
- Empty states: a search with no results shows "No sites match" (or "No templates match").
- Invite user adds a row marked "invited".

---

## 6. Dummy data

Put all data in `prototype/data.js` as one object (for example `window.ADMIN_DATA`), and render the lists and detail pages from it. Use this data, and take the site content from the repo.

**Workspace and users**

- Workspaces: Astro Synapse (Pro, 3 sites, 4 users), Client agency (Starter, 1 site, 2 users), Northwind Labs (Scale, 6 sites, 9 users).
- Users in Astro Synapse: Ana (ana@astrosynapse.ai, Site Admin, all sites), Marko (marko@astrosynapse.ai, Editor, Korvane), Ivan (ivan@astrosynapse.ai, Editor, invited, Client demo), Simun (simun@astrosynapse.ai, Admin, all sites).

**Sites**

- Korvane: published 2 days ago, current step Components, domain korvane.com, English, template Website · Astro.
- Stride: draft, Design step, template Webshop · Stride.
- Client demo: draft, Content step, from scratch.

**Templates**

- Website · Astro and Webshop · Stride. Their previews are the real prototypes in the repo, in an iframe: `../../templates/website/prototype/landing.html` and `../../templates/webshop/prototype/landing.html` from `prototype/`, or `../../../templates/…` from `prototype/site/`. Template components: the list at the top of each template's `components.md`.

**Content (Korvane)**

- Files: `website.md`, `services.md`, `products.md`, `about.md`. Take their text from `webagen.astrosynapse.ai/templates/website/content.md` (overview, solutions, products, company). Don't copy the whole document: a few paragraphs per file is enough.
- References: `profile.pdf`, `brochure.pdf`, `example-site.com`.

**Components (Korvane)**

The 12 components in `templates/website/components.md` (Landing Heading, Services, Products, Heading, Content, Contact, Product, Grid, List, FAQ, Team, Stream), with category, version, build status and Enabled. Disable one (Stream). For Component detail, show the real ruleset and JSON example from `components.md` for that component. Preview: a simple drawn thumbnail is fine.

**Navigation flows (Korvane)**

- Explore services: "Guide a visitor to the right service", entry: Services button on the landing heading, 3 questions (What are you building? / What stage is the project at? / Do you need verification or analog IP?), all single choice.
- Start a project: "Collect the project brief before contact", entry: Contact button, 2 questions.

**Versions (Korvane)**

v5 live (2 days ago, Ana), v4 (last week, Marko), v3 (2 weeks ago, Ana), v2, v1.

**Billing**

- Plan: Pro, $50 / month. Usage this month: 68% of the generation allowance. Usage per site: Korvane 52%, Stride 31%, Client demo 17%.
- Spending cap: $30. Payment method: Visa ending 4417.
- Invoices: December, November and October 2026, each with plan and overage amounts and a Download link (toast only).

**Models (Platform admin)**

- Providers: Synthetic (key set), OpenRouter (key set, fallback).
- Assignment: website generation DeepSeek V4.1 Flash, design agent GLM-5.3, dev agent Kimi K3.1 Pro.
- Per plan: Starter / Pro / Scale with an allowance of generations per month, a markup percentage and the fallback provider.

**Agent replies**

5–10 canned replies per page type, in plain, short sentences, for example: "Done. The hero now uses the dark background and a three-card product grid sits under it." Pick by page and agent; cycle through them.

---

## 7. Look and feel

- A calm, modern admin dashboard: left sidebar, generous whitespace, clear hierarchy, one accent colour for primary actions. Better spacing, type, icons and states than the wireframes; same layout and content.
- Start from the Astro Synapse look in `webagen.astrosynapse.ai/templates/website/design.md` (its fonts and cyan accent), adapted for a work tool: a light theme by default and a dark theme, with a toggle in the sidebar footer.
- Use simple inline SVG icons. No icon fonts or icon CDNs.
- States for every control: hover, focus (visible focus ring), disabled, active tab, selected card.
- Desktop first (1280 px and up). It should not break at 1024 px. Mobile is out of scope.
- Accessible basics: real buttons and links, labels on inputs, modals that trap focus and close on Escape.

---

## 8. Out of scope

- No backend, API calls, real auth, real file upload, real agents or real payments.
- No visitor-facing site pages (those are the templates' prototypes).
- No 2FA, no webshop-specific admin (orders, stock).
- No `design.md`, `components.md`, layouts or `content.md` for the admin item.
- Don't change the templates, the renderers or `build.py`.

---

## 9. Done when

1. All 28 screens exist and match their wireframes' layout and content.
2. Every link and button leads somewhere sensible; there are no dead ends.
3. The agent panel works on every site page, with both agents and canned replies.
4. The role switch hides and shows the right pages.
5. All lists and detail pages are drawn from `data.js`.
6. `python3 build.py` prints no warnings for the admin item, and the Admin item opens on Login in the repo's `index.html`.
7. Light and dark themes both look right.

Work in this order: shell (sidebar, site header, styles, `data.js`, `main.js`) → Auth → Sidebar pages → Site pages → agent panel → role switch → states and polish → build and check. Commit after each group, with `index.html` rebuilt.
