// webAgen admin prototype: all the dummy data, in one object.
// Every list and detail page renders from window.ADMIN_DATA. Nothing here is real: the people, sites,
// numbers and invoices are made up for the demo. Changes made while clicking through (a new site, an
// invited user, a publish) are kept in localStorage by main.js, not written back here.
window.ADMIN_DATA = {
  product: { name: "webAgen", workspace: "Astro Synapse" },

  // ------------------------------------------------------------------ people and roles
  // Role ids: "admin" (platform operator), "site-admin" (client workspace admin), "editor".
  roles: [
    { id: "admin", label: "Admin", user: "ana", summary: "Everything, including Platform admin and Models" },
    { id: "site-admin", label: "Site Admin", user: "ana", summary: "All sites in the workspace, Users and roles, Billing, Account" },
    { id: "editor", label: "Editor", user: "marko", summary: "Only assigned sites, Templates, Account" }
  ],

  workspaces: [
    { id: "astro-synapse", name: "Astro Synapse", plan: "pro", sites: 3, users: 4, created: "Mar 2026", owner: "simun@astrosynapse.ai" },
    { id: "client-agency", name: "Client agency", plan: "starter", sites: 1, users: 2, created: "Sep 2026", owner: "office@clientagency.com" },
    { id: "northwind-labs", name: "Northwind Labs", plan: "scale", sites: 6, users: 9, created: "Jun 2026", owner: "it@northwindlabs.io" }
  ],

  // sites: "all" or a list of site ids. status: "active" or "invited".
  users: [
    { id: "ana", name: "Ana", fullName: "Ana Kovač", email: "ana@astrosynapse.ai", role: "site-admin", sites: "all", status: "active", initials: "AK", hue: 173, lastActive: "Now" },
    { id: "marko", name: "Marko", fullName: "Marko Horvat", email: "marko@astrosynapse.ai", role: "editor", sites: ["korvane"], status: "active", initials: "MH", hue: 253, lastActive: "1 hour ago" },
    { id: "ivan", name: "Ivan", fullName: "Ivan Babić", email: "ivan@astrosynapse.ai", role: "editor", sites: ["client-demo"], status: "invited", initials: "IB", hue: 283, lastActive: "Invite sent 3 days ago" },
    { id: "simun", name: "Simun", fullName: "Simun Strukan", email: "simun@astrosynapse.ai", role: "admin", sites: "all", status: "active", initials: "SS", hue: 44, lastActive: "Yesterday" }
  ],

  // ------------------------------------------------------------------ sites
  // The five build steps, in order. A site's `step` is one of these ids.
  steps: [
    { id: "content", label: "Content", page: "site/content.html", hint: "Write or upload the markdown files the agent answers from" },
    { id: "design", label: "Design", page: "site/design.html", hint: "Build the prototype with the design agent" },
    { id: "components", label: "Components", page: "site/components.html", hint: "The dev agent cuts the design into React components" },
    { id: "flows", label: "Flows", page: "site/flows.html", hint: "Guided question paths a visitor can take" },
    { id: "publish", label: "Publish", page: "site/publish.html", hint: "Preview as a visitor, check, publish" }
  ],

  sites: [
    {
      id: "korvane", name: "Korvane", status: "published", step: "components", published: "2 days ago", updated: "1 hour ago",
      domain: "korvane.com", language: "English", template: "website", workspace: "astro-synapse", hue: 173,
      tagline: "Purpose-built silicon for the intelligent edge",
      usage: { percent: 52, generations: 1768, tokens: "4.1M" },
      activity: [
        { icon: "sparkles", text: "Design agent updated the hero", who: "Ana", when: "1 hour ago" },
        { icon: "box", text: "Services component built", who: "Dev agent", when: "3 hours ago" },
        { icon: "file", text: "services.md edited", who: "Marko", when: "Yesterday" },
        { icon: "rocket", text: "v5 published", who: "Ana", when: "2 days ago" }
      ]
    },
    {
      id: "stride", name: "Stride", status: "draft", step: "design", published: null, updated: "Yesterday",
      domain: "", language: "English", template: "webshop", workspace: "astro-synapse", hue: 24,
      tagline: "Running shoes and kit, shipped from Zagreb",
      usage: { percent: 31, generations: 1054, tokens: "2.4M" },
      activity: [
        { icon: "sparkles", text: "Design agent added the athlete landing", who: "Ana", when: "Yesterday" },
        { icon: "file", text: "products.md uploaded", who: "Ana", when: "3 days ago" }
      ]
    },
    {
      id: "client-demo", name: "Client demo", status: "draft", step: "content", published: null, updated: "3 days ago",
      domain: "", language: "Croatian", template: null, workspace: "astro-synapse", hue: 283,
      tagline: "A site started from scratch with the design agent",
      usage: { percent: 17, generations: 578, tokens: "1.3M" },
      activity: [
        { icon: "file", text: "website.md created", who: "Ivan", when: "3 days ago" },
        { icon: "plus", text: "Site created from scratch", who: "Ana", when: "4 days ago" }
      ]
    }
  ],

  languages: ["English", "Croatian", "German", "Dutch", "French", "Spanish", "Portuguese"],

  // ------------------------------------------------------------------ templates
  // previewPath is relative to prototype/; main.js's Admin.url() makes it right from prototype/site/ too.
  templates: [
    {
      id: "website", name: "Website · Astro", shortName: "Astro", kind: "website", kindLabel: "Website",
      description: "A company website the agent builds as the visitor asks: services, products, use cases, team and contact. Demo company: Korvane Silicon.",
      look: "Dark first, cyan accent, Inter and Satoshi",
      previewPath: "../../templates/website/prototype/landing.html",
      components: ["Landing Heading", "Services", "Products", "Heading", "Content", "Contact", "Product", "Grid", "List", "FAQ", "Team", "Stream"],
      hue: 173, usedBy: 1
    },
    {
      id: "webshop", name: "Webshop · Stride", shortName: "Stride", kind: "webshop", kindLabel: "Web shop",
      description: "A webshop the agent builds as the shopper asks: homepage, categories, products, comparisons, bag and checkout. Demo store: Stride.",
      look: "White, navy and orange, Barlow Condensed",
      previewPath: "../../templates/webshop/prototype/landing.html",
      components: ["Landing Heading", "Categories", "Products", "Deals", "Match", "Ask", "Recently Viewed", "Category", "Empty Results", "Compare", "Product Page", "Bundle", "Cross-sell", "Reviews", "Editorial", "Edit", "Journal", "Chapter", "Specs", "FAQ", "Final CTA", "Cart", "Checkout", "Order Confirmation", "Stream"],
      hue: 24, usedBy: 1
    }
  ],

  // ------------------------------------------------------------------ content (Korvane)
  // Taken from templates/website/content.md. `markdown` is what the file editor shows.
  content: {
    files: [
      {
        id: "website", name: "website.md", title: "Company overview", updated: "2 days ago", by: "Ana", words: 412,
        markdown: `# Korvane Silicon

Purpose-built silicon for the intelligent edge, from concept to tape-out.

Korvane Silicon is a fabless semiconductor design house — part chip design studio, part product company. We design, verify, and ship low-power chips for the intelligent edge: AI inference accelerators, power management ICs, radar sensors, and secure microcontrollers. Alongside our own chips, we design custom silicon for companies whose products have outgrown off-the-shelf parts.

We don't own a fab. We own the design, the verification, the test programs, and the relationship with every foundry and packaging partner in our supply chain — so our customers get one accountable team from first specification to volume production.

## At a glance

- Founded in 2019, headquartered in Eindhoven, Netherlands
- Design centers in Eindhoven (digital and system) and Porto (analog and RF)
- 46 engineers, 61 people total
- 23 tape-outs completed: 11 own products, 12 customer ASICs
- 9.4 million chips shipped to date

## Mission

We design chips that do one thing exceptionally well.

General-purpose chips are built to sell into every market at once, which means every product that uses them pays for features it will never touch — in power, in board space, and in cost. We design silicon around a specific job and strip out everything else.

**Our promise to clients:** Tell us what you're building; we'll tell you honestly whether you need custom silicon at all, and what it would take to get there.`
      },
      {
        id: "services", name: "services.md", title: "Solutions", updated: "Yesterday", by: "Marko", words: 356,
        markdown: `# Solutions

Silicon built around how your product actually works.

## Custom ASIC & SoC Design

Your product's chip, designed from the specification up.

We design custom ASICs and RISC-V based SoCs from specification to tape-out, combining our silicon-proven IP library with new blocks built for your product. One chip can replace a board full of discrete parts — cutting power, area, and unit cost while making your design much harder to copy.

- RISC-V SoC design
- Mixed-signal ASICs
- Spec to tape-out ownership
- Multi-project wafer prototyping

**Typical engagement:** 14–22 months; a derivative design starts at 9.

## Design Verification & DFT

Find the bug before the foundry does.

Verification is the majority of the work in any chip, and the stage most often underfunded. We build UVM testbenches, write formal properties, and run FPGA prototypes until coverage closes, and we insert design-for-test structures so every chip can be tested quickly in production.

## Analog & Mixed-Signal IP

Proven analog blocks, licensable or custom-built.

Our Porto design center builds the analog blocks most digital teams can't: data converters, clock generation, power regulation, and high-speed interfaces. License a block from our catalog or have one designed and ported to your process.`
      },
      {
        id: "products", name: "products.md", title: "Products", updated: "Last week", by: "Ana", words: 298,
        markdown: `# Products

Chips we design and ship ourselves.

- **Nerva N1** — In Production. Edge AI inference accelerator, 8 TOPS at under one watt
- **Ostra P8** — In Production. Eight-rail power management IC for battery-powered devices
- **Lumen R60** — Engineering Samples. 60 GHz radar sensor SoC for presence, gesture and vital signs
- **Vault M4** — Waitlist. Secure microcontroller with post-quantum cryptography
- **Tessel Kit** — Live. Modular evaluation platform for every Korvane chip

## Nerva N1

Run vision AI on the device, not in the cloud.

Smart cameras, inspection systems, and robots need to run neural networks in real time, but GPUs draw too much power and cloud inference adds latency, bandwidth cost, and privacy risk.

Nerva N1 is a dedicated inference accelerator that runs modern vision and audio models locally at 8 TOPS while drawing under one watt — small enough to sit next to the image sensor and efficient enough to run on battery or PoE power.

**Proof:** Lyrafield, a maker of industrial inspection cameras, moved defect detection from an embedded GPU module to Nerva N1, cutting camera power from 11 W to 3.2 W and removing the fan from its enclosure entirely.`
      },
      {
        id: "about", name: "about.md", title: "About the company", updated: "2 weeks ago", by: "Ana", words: 264,
        markdown: `# About Korvane

## Our story

Korvane Silicon was founded in 2019 by four engineers who had spent their careers inside large semiconductor companies, watching good product ideas get cancelled because they didn't fit a roadmap built for smartphones. They started Korvane to design the chips those large companies wouldn't: low-volume, long-life, highly specific silicon for industrial, medical, and automotive products.

The first years were funded entirely by custom ASIC work for clients. In 2022, the power management IP built for those clients became Ostra P8, our first product. Nerva N1 followed in 2024.

## Leadership

- **Ilse Varendonck** — Co-founder & CEO
- **Tomás Revelo** — Co-founder & CTO
- **Marta Quintela** — Co-founder & Head of Analog, Porto
- **Joris Abbenhuis** — Co-founder & VP Operations

## How we work

- Small, senior teams: every program is led by an engineer with at least two tape-outs behind them.
- Honest recommendations: we turn down programs where custom silicon isn't the right answer.
- Long relationships: our first client is still a client, now on its third chip.`
      }
    ],
    references: [
      { id: "profile", name: "profile.pdf", kind: "pdf", size: "2.4 MB", added: "2 weeks ago", note: "Company profile, 12 pages" },
      { id: "brochure", name: "brochure.pdf", kind: "pdf", size: "5.1 MB", added: "2 weeks ago", note: "Product brochure, Nerva and Ostra" },
      { id: "example-site", name: "example-site.com", kind: "url", url: "https://example-site.com", added: "Last week", note: "Look and tone reference" }
    ],
    // File history for the editor's History button
    history: [
      { version: "Current", when: "2 days ago", by: "Ana" },
      { version: "Earlier", when: "Last week", by: "Marko" },
      { version: "First draft", when: "3 weeks ago", by: "Ana" }
    ]
  },

  // Design page (Korvane): references on the left, template below them.
  design: {
    references: [
      { id: "ref-hero", name: "hero-moodboard.png", kind: "image", hue: 253 },
      { id: "ref-cards", name: "product-cards.png", kind: "image", hue: 173 }
    ],
    url: "example-site.com",
    template: "website"
  },

  // ------------------------------------------------------------------ components (Korvane)
  // The 12 components of templates/website/components.md, with the real ruleset and JSON example(s).
  // category: "headings" | "content" | "contact". build: "built" | "building". ruleset[].level is the bullet depth.
  componentCategories: [
    { id: "all", label: "All" },
    { id: "headings", label: "Headings" },
    { id: "content", label: "Content" },
    { id: "contact", label: "Contact" }
  ],
  components: [
    {
      "id": "landing-heading",
      "name": "Landing Heading",
      "fullName": "Website Landing Heading Section",
      "componentName": "website-landing-heading-section",
      "jsonCategory": "landing-heading-section",
      "unique": true,
      "category": "headings",
      "version": "v3",
      "versions": [
        {
          "v": "v3",
          "when": "today"
        },
        {
          "v": "v2",
          "when": "yesterday"
        },
        {
          "v": "v1",
          "when": "2 weeks ago"
        }
      ],
      "build": "built",
      "enabled": true,
      "summary": "Use when the page (components array) is empty: always generate the website-landing-heading-section component first, unless the users query implies another type of component",
      "ruleset": [
        {
          "level": 0,
          "text": "Use when the page (components array) is empty: always generate the website-landing-heading-section component first, unless the users query implies another type of component"
        },
        {
          "level": 0,
          "text": "Keep the badges between min 1 - max 3 items"
        },
        {
          "level": 0,
          "text": "Keep the badges label between min 1 - max 2 words"
        },
        {
          "level": 0,
          "text": "Keep the main-heading between min 3 - max 8 words"
        },
        {
          "level": 0,
          "text": "Keep the sub-heading between min 10 - max 30 words"
        },
        {
          "level": 0,
          "text": "Keep the marquee between min 1 - max 3 words per entry"
        },
        {
          "level": 0,
          "text": "Keep the ctas between min 0 - max 2 items"
        },
        {
          "level": 0,
          "text": "Keep the ctas label between min 1 - max 4 words"
        },
        {
          "level": 0,
          "text": "The first cta is the main button: a **Replace** link to the contact form, `I'd like to start a project` with `\"clear\": true`"
        },
        {
          "level": 0,
          "text": "The second cta is the arrow link: a **Continue** link that adds the products (or the main offer) below, for example `What chips do you make?`"
        },
        {
          "level": 0,
          "text": "Unique: always send `\"unique\": true` on the component; the page holds it once, and sending it again fills in its missing props and scrolls to it instead of adding a copy"
        }
      ],
      "examples": [
        {
          "label": "JSON",
          "code": "{\n  \"components\": [\n    {\n      \"category\": \"landing-heading-section\",\n      \"name\": \"website-landing-heading-section\",\n      \"unique\": true,\n      \"props\": {\n        \"main-heading\": \"Purpose-built silicon for the intelligent edge\",\n        \"sub-heading\": \"Fabless chip design house building low-power AI, power and sensing chips, and custom silicon for products that have outgrown off-the-shelf parts.\",\n        \"badges\": [\n          { \"label\": \"Efficiency\"},\n          { \"label\": \"Reliability\"},\n          { \"label\": \"Longevity\"}\n        ],\n        \"ctas\": [\n          { \"label\": \"Start a project\", \"href\": \"#\", \"data-prompt\": \"I'd like to start a project\", \"clear\": true },\n          { \"label\": \"Explore our chips\", \"href\": \"#\", \"data-prompt\": \"What chips do you make?\" }\n        ],\n        \"marquee\": [\"Edge AI\", \"Power\", \"Korvane Silicon\"]\n      }\n    }\n  ]\n}"
        }
      ],
      "props": [
        {
          "name": "main-heading",
          "type": "text",
          "count": null
        },
        {
          "name": "sub-heading",
          "type": "text",
          "count": null
        },
        {
          "name": "badges",
          "type": "list",
          "count": 3
        },
        {
          "name": "ctas",
          "type": "list",
          "count": 2
        },
        {
          "name": "marquee",
          "type": "list",
          "count": 3
        }
      ]
    },
    {
      "id": "services",
      "name": "Services",
      "fullName": "Website Services Section",
      "componentName": "website-services-section",
      "jsonCategory": "services-section",
      "unique": false,
      "category": "content",
      "version": "v2",
      "versions": [
        {
          "v": "v2",
          "when": "2 days ago"
        },
        {
          "v": "v1",
          "when": "last week"
        }
      ],
      "build": "built",
      "enabled": true,
      "summary": "Use when asked about the services provided",
      "ruleset": [
        {
          "level": 0,
          "text": "Use when asked about the services provided"
        },
        {
          "level": 0,
          "text": "Keep the list-items between min 3 - max 8 items"
        },
        {
          "level": 0,
          "text": "Keep the heading between min 5 - max 8 words"
        },
        {
          "level": 0,
          "text": "Keep the sur-heading to 1 word"
        },
        {
          "level": 0,
          "text": "Keep the list-items title between min 2 - max 8 words"
        },
        {
          "level": 0,
          "text": "Keep the list-items sub-title between min 8 - max 15 words"
        }
      ],
      "examples": [
        {
          "label": "JSON",
          "code": "{\n  \"components\": [\n    {\n      \"category\": \"services-section\",\n      \"name\": \"website-services-section\",\n      \"props\": {\n        \"heading\": \"From concept to silicon under one roof\",\n        \"sur-heading\": \"capabilities\",\n        \"list-items\": [\n          { \"title\": \"Custom ASIC & SoC Design.\", \"sub-title\": \"RISC-V SoCs · mixed-signal ASICs · spec to tape-out · 22nm to 180nm nodes\"},\n          { \"title\": \"Design Verification & DFT.\", \"sub-title\": \"UVM testbenches · formal verification · FPGA prototyping · scan and BIST insertion\"},\n          { \"title\": \"Analog & Mixed-Signal IP.\", \"sub-title\": \"ADCs · PLLs · LDOs · SerDes · licensable or custom-built for your process\"},\n          { \"title\": \"Packaging & Chiplet Integration.\", \"sub-title\": \"QFN · FCBGA · WLCSP · antenna-in-package · 2.5D chiplets · thermal modeling\"},\n          { \"title\": \"Test, Qualification & Reliability.\", \"sub-title\": \"ATE test programs · AEC-Q100 qualification · HTOL and ESD testing · failure analysis\"},\n          { \"title\": \"Embedded Firmware & SDKs.\", \"sub-title\": \"Bootloaders · drivers · Zephyr RTOS support · model compilers for our accelerators\"},\n          { \"title\": \"Lifecycle & Obsolescence Management.\", \"sub-title\": \"Drop-in replacements for end-of-life parts · 15-year supply · last-time-buy planning\"},\n          { \"title\": \"Engineering Team Augmentation.\", \"sub-title\": \"Embedded silicon, firmware and test engineers · protocol-driven onboarding · VP-level leadership\"}\n        ]\n      }\n    }\n  ]\n}"
        }
      ],
      "props": [
        {
          "name": "heading",
          "type": "text",
          "count": null
        },
        {
          "name": "sur-heading",
          "type": "text",
          "count": null
        },
        {
          "name": "list-items",
          "type": "list",
          "count": 8
        }
      ]
    },
    {
      "id": "products",
      "name": "Products",
      "fullName": "Website Products Section",
      "componentName": "website-products-section",
      "jsonCategory": "products-section",
      "unique": true,
      "category": "content",
      "version": "v4",
      "versions": [
        {
          "v": "v4",
          "when": "2 days ago"
        },
        {
          "v": "v3",
          "when": "last week"
        },
        {
          "v": "v2",
          "when": "2 weeks ago"
        },
        {
          "v": "v1",
          "when": "3 weeks ago"
        }
      ],
      "build": "built",
      "enabled": true,
      "summary": "Use when asked about the products offered",
      "ruleset": [
        {
          "level": 0,
          "text": "Use when asked about the products offered"
        },
        {
          "level": 0,
          "text": "Generate one product-card per product"
        },
        {
          "level": 0,
          "text": "Keep the main-heading between min 4 - max 8 words"
        },
        {
          "level": 0,
          "text": "Keep the sur-heading to 1 word"
        },
        {
          "level": 0,
          "text": "Keep the product-cards title between min 1 - max 3 words"
        },
        {
          "level": 0,
          "text": "Keep the product-cards sub-title between min 5 - max 15 words"
        },
        {
          "level": 0,
          "text": "Keep the product-cards badge between min 1 - max 2 words"
        },
        {
          "level": 0,
          "text": "Keep the product-cards cta label between min 1 - max 4 words"
        },
        {
          "level": 0,
          "text": "The whole product card is clickable: send the product-cards cta as a **Replace** link `Tell me about <product>` with `\"clear\": true`; the label is the text shown at the bottom of the card"
        },
        {
          "level": 0,
          "text": "The answer to a product card is a new page with the `website-product-section` for that product, with its CTAs"
        },
        {
          "level": 0,
          "text": "Keep the pills between min 2 - max 5 items"
        },
        {
          "level": 0,
          "text": "Keep the pills label between min 1 - max 3 words"
        },
        {
          "level": 0,
          "text": "Unique: always send `\"unique\": true` on the component; the page holds it once, and sending it again fills in its missing props and scrolls to it instead of adding a copy"
        }
      ],
      "examples": [
        {
          "label": "JSON",
          "code": "{\n  \"components\": [\n    {\n      \"category\": \"products-section\",\n      \"name\": \"website-products-section\",\n      \"unique\": true,\n      \"props\": {\n        \"main-heading\": \"Chips we design and ship ourselves.\",\n        \"sur-heading\": \"Products\",\n        \"product-cards\": [\n          {\n          \"title\": \"Nerva N1\",\n          \"sub-title\": \"Edge AI inference accelerator, 8 TOPS at under one watt\",\n          \"badge\": \"In production\",\n          \"cta\": { \"label\": \"View the datasheet\", \"href\": \"#\", \"data-prompt\": \"Tell me about Nerva N1\", \"clear\": true },\n          \"pills\": [\n            {\"label\": \"8 TOPS\"},\n            {\"label\": \"Sub-1W\"},\n            {\"label\": \"INT4/INT8\"},\n            {\"label\": \"On-chip SRAM\"},\n            {\"label\": \"RISC-V control core\"}\n          ]\n          },\n          {\n          \"title\": \"Ostra P8\",\n          \"sub-title\": \"Eight-rail power management IC for battery-powered industrial and medical devices\",\n          \"badge\": \"In production\",\n          \"cta\": { \"label\": \"Request samples\", \"href\": \"#\", \"data-prompt\": \"Tell me about Ostra P8\", \"clear\": true },\n          \"pills\": [\n            {\"label\": \"8 rails\"},\n            {\"label\": \"2µA quiescent\"},\n            {\"label\": \"I²C/PMBus\"},\n            {\"label\": \"On-chip telemetry\"}\n          ]\n          },\n          {\n          \"title\": \"Lumen R60\",\n          \"sub-title\": \"60 GHz radar sensor SoC for presence, gesture and vital-sign detection\",\n          \"badge\": \"Engineering samples\",\n          \"cta\": { \"label\": \"Apply for samples\", \"href\": \"#\", \"data-prompt\": \"Tell me about Lumen R60\", \"clear\": true },\n          \"pills\": [\n            {\"label\": \"60 GHz radar\"},\n            {\"label\": \"4D point cloud\"},\n            {\"label\": \"On-chip DSP\"},\n            {\"label\": \"Antenna-in-package\"}\n          ]\n          },\n          {\n          \"title\": \"Vault M4\",\n          \"sub-title\": \"Secure microcontroller with post-quantum cryptography and hardware root of trust\",\n          \"badge\": \"Waitlist\",\n          \"cta\": { \"label\": \"Join the waitlist\", \"href\": \"#\", \"data-prompt\": \"Tell me about Vault M4\", \"clear\": true },\n          \"pills\": [\n            {\"label\": \"Post-quantum crypto\"},\n            {\"label\": \"PUF root of trust\"},\n            {\"label\": \"Secure boot\"},\n            {\"label\": \"CRA-ready\"}\n          ]\n          },\n          {\n          \"title\": \"Tessel Kit\",\n          \"sub-title\": \"Modular evaluation platform for prototyping with every Korvane chip\",\n          \"badge\": \"Live\",\n          \"cta\": { \"label\": \"Order a kit\", \"href\": \"#\", \"data-prompt\": \"Tell me about Tessel Kit\", \"clear\": true },\n          \"pills\": [\n            {\"label\": \"Plug-in modules\"},\n            {\"label\": \"Tessel Studio app\"},\n            {\"label\": \"Open reference designs\"}\n          ]\n          }\n        ]\n      }\n    }\n  ]\n}"
        }
      ],
      "props": [
        {
          "name": "main-heading",
          "type": "text",
          "count": null
        },
        {
          "name": "sur-heading",
          "type": "text",
          "count": null
        },
        {
          "name": "product-cards",
          "type": "list",
          "count": 5
        }
      ]
    },
    {
      "id": "heading",
      "name": "Heading",
      "fullName": "Website Heading Section",
      "componentName": "website-heading-section",
      "jsonCategory": "heading-section",
      "unique": false,
      "category": "headings",
      "version": "v1",
      "versions": [
        {
          "v": "v1",
          "when": "last week"
        }
      ],
      "build": "built",
      "enabled": true,
      "summary": "Use when conversation switches topics or when context implies emphasis on a topic",
      "ruleset": [
        {
          "level": 0,
          "text": "Use when conversation switches topics or when context implies emphasis on a topic"
        },
        {
          "level": 0,
          "text": "Keep the heading between min 5 - max 8 words in min 1 - max 2 sentences"
        },
        {
          "level": 0,
          "text": "Keep the sur-heading to max 1 word"
        },
        {
          "level": 0,
          "text": "Keep the sub-text between min 10 - max 40 words"
        }
      ],
      "examples": [
        {
          "label": "JSON",
          "code": "{\n  \"components\": [\n    {\n      \"category\": \"heading-section\",\n      \"name\": \"website-heading-section\",\n      \"props\": {\n        \"heading\": \"Dual-sourced silicon. Supported for fifteen years.\",\n        \"sur-heading\": \"Resilience\",\n        \"sub-text\": \"Every production design is qualified at two foundries and two packaging partners, with at least one site in Europe. Every standard product carries a fifteen-year longevity commitment, so one end-of-life notice never stops your line.\"\n      }\n    }\n  ]\n}"
        }
      ],
      "props": [
        {
          "name": "heading",
          "type": "text",
          "count": null
        },
        {
          "name": "sur-heading",
          "type": "text",
          "count": null
        },
        {
          "name": "sub-text",
          "type": "text",
          "count": null
        }
      ]
    },
    {
      "id": "content",
      "name": "Content",
      "fullName": "Website Content Section",
      "componentName": "website-content-section",
      "jsonCategory": "content-section",
      "unique": false,
      "category": "content",
      "version": "v3",
      "versions": [
        {
          "v": "v3",
          "when": "2 days ago"
        },
        {
          "v": "v2",
          "when": "last week"
        },
        {
          "v": "v1",
          "when": "2 weeks ago"
        }
      ],
      "build": "built",
      "enabled": true,
      "summary": "Use when displaying a large section with a lot of content, combine multiple lists if needed",
      "ruleset": [
        {
          "level": 0,
          "text": "Use when displaying a large section with a lot of content, combine multiple lists if needed"
        },
        {
          "level": 0,
          "text": "Keep the main-heading between min 1 - max 10 words"
        },
        {
          "level": 0,
          "text": "Keep the sur-heading between min 1 - max 5 words"
        },
        {
          "level": 0,
          "text": "Keep the sub-heading between min 10 - max 50 words"
        },
        {
          "level": 0,
          "text": "Keep the cta label between min 1 - max 4 words"
        },
        {
          "level": 0,
          "text": "Send the cta as a link object; it is usually a **Replace** link to the contact form with `\"clear\": true` (Start a project, Contact us, Book a discovery call), or a **Continue** link when it asks for more on the same topic"
        },
        {
          "level": 0,
          "text": "Keep the pills between min 1 - max 5 items"
        },
        {
          "level": 0,
          "text": "Keep the pills label between min 1 - max 3 words"
        },
        {
          "level": 0,
          "text": "Use the bullet list for one-line statements"
        },
        {
          "level": 0,
          "text": "Keep the bullet list text between min 3 - max 12 words"
        },
        {
          "level": 0,
          "text": "Use the numbered list for ordered steps"
        },
        {
          "level": 0,
          "text": "Keep the numbered list text between min 8 - max 12 words"
        },
        {
          "level": 0,
          "text": "Use the rich list for small titled paragraphs"
        },
        {
          "level": 0,
          "text": "Keep the rich list title between min 1 - max 2 words"
        },
        {
          "level": 0,
          "text": "Keep the rich list text between min 15 - max 30 words"
        },
        {
          "level": 0,
          "text": "Use the paragraph list for titled paragraphs with longer text"
        },
        {
          "level": 0,
          "text": "Keep the paragraph list title between min 1 - max 5 words"
        },
        {
          "level": 0,
          "text": "Keep the paragraph list text between min 15 - max 60 words"
        }
      ],
      "examples": [
        {
          "label": "Variant 1",
          "code": "{\n  \"components\": [\n    {\n      \"category\": \"content-section\",\n      \"name\": \"website-content-section\",\n      \"props\": {\n        \"main-heading\": \"Your product's chip, designed from the specification up\",\n        \"sur-heading\": \"Custom ASIC & SoC Design\",\n        \"sub-heading\": \"We design custom ASICs and RISC-V based SoCs from specification to tape-out, combining our silicon-proven IP library with new blocks built for your product.\",\n        \"lists\": {\n          \"bullet\": [],\n          \"rich\": [],\n          \"paragraph\": [\n            {\"title\": \"Replace a board with a chip\", \"text\": \"One custom chip can replace a board full of discrete parts, cutting power consumption, board area, and unit cost while making your design far harder to copy.\"},\n            {\"title\": \"Built from proven IP\", \"text\": \"Power domains, radar front ends, crypto engines, and RISC-V subsystems already shipping in our own products go into your design, reducing risk and shortening the schedule.\"},\n            {\"title\": \"Cost known from day one\", \"text\": \"Every program starts with a cost-per-unit model that is updated at each gate review, so you always know what the chip will cost at volume before committing further.\"}\n          ]\n        },\n        \"pills\": [\n          {\"label\": \"RISC-V SoCs\"},\n          {\"label\": \"Mixed-signal ASICs\"},\n          {\"label\": \"22nm to 180nm\"},\n          {\"label\": \"MPW prototyping\"}\n        ],\n        \"cta\": { \"label\": \"Start a project\", \"href\": \"#\", \"data-prompt\": \"I'd like to start a project\", \"clear\": true }\n      }\n    }\n  ]\n}"
        },
        {
          "label": "Variant 2",
          "code": "{\n  \"components\": [\n    {\n      \"category\": \"content-section\",\n      \"name\": \"website-content-section\",\n      \"props\": {\n        \"main-heading\": \"Every chip proven before it ships.\",\n        \"sur-heading\": \"Test, Qualification & Reliability\",\n        \"sub-heading\": \"We develop production test programs, run reliability qualification, and handle failure analysis when something comes back from the field.\",\n        \"lists\": {\n          \"bullet\": [\n            {\"text\": \"ATE test program development and optimisation\"},\n            {\"text\": \"AEC-Q100 qualification for automotive programs\"},\n            {\"text\": \"High-temperature operating life testing\"},\n            {\"text\": \"ESD and latch-up testing\"},\n            {\"text\": \"Characterisation across voltage and temperature corners\"},\n            {\"text\": \"Wafer-level and final test correlation\"},\n            {\"text\": \"Full traceability from wafer lot to unit\"},\n            {\"text\": \"8D failure analysis reporting for field returns\"}\n          ],\n          \"rich\": [],\n          \"paragraph\": []\n        },\n        \"pills\": [],\n        \"cta\": { \"label\": \"Contact us\", \"href\": \"#\", \"data-prompt\": \"I'd like to start a project\", \"clear\": true }\n      }\n    }\n  ]\n}"
        },
        {
          "label": "Variant 3",
          "code": "{\n  \"components\": [\n    {\n      \"category\": \"content-section\",\n      \"name\": \"website-content-section\",\n      \"props\": {\n        \"main-heading\": \"We don't just consult. We embed.\",\n        \"sur-heading\": \"Engineering Team Augmentation\",\n        \"sub-heading\": \"We place silicon, firmware, and test engineers directly inside your hardware team, working in your tools and your schedules, not delivering a report and leaving.\",\n        \"lists\": {\n          \"numbered\": [],\n          \"rich\": [\n            {\"title\": \"What we do\", \"text\": \"Embed digital, analog, verification, firmware and test engineers into your hardware team to design, verify, and ship, not just review.\"},\n            {\"title\": \"Why us\", \"text\": \"Engineers who have taken chips through tape-out, onboarded through the same protocols we use internally instead of ad hoc, with VP-level silicon leadership included.\"},\n            {\"title\": \"Process\", \"text\": \"Discovery and scoping first, then engineers embedded in your team for delivery, finishing with a documented handoff under our Customer Handoff Protocol.\"},\n            {\"title\": \"Engagement\", \"text\": \"Custom scoped engagements with a minimum of three months, always starting from a discovery call with our senior engineers.\"},\n            {\"title\": \"Proof\", \"text\": \"23 tape-outs with first-pass silicon success on 19 of them, delivered under our Specification Freeze, Verification Sign-off and Tape-out Readiness protocols.\"}\n          ],\n          \"paragraph\": []\n        },\n        \"pills\": [],\n        \"cta\": { \"label\": \"Book a discovery call\", \"href\": \"#\", \"data-prompt\": \"I'd like to book a discovery call\", \"clear\": true }\n      }\n    }\n  ]\n}"
        },
        {
          "label": "Variant 4",
          "code": "{\n  \"components\": [\n    {\n      \"category\": \"content-section\",\n      \"name\": \"website-content-section\",\n      \"props\": {\n        \"main-heading\": \"Silicon in industrial systems\",\n        \"sur-heading\": \"\",\n        \"sub-heading\": \"Not every product needs a custom chip. Where an off-the-shelf part meets the power, cost, and supply requirements, that part wins. In industrial systems, a single discontinued component can halt a line built to run for twenty years, so integration happens in three tiers.\",\n        \"lists\": {\n          \"bullet\": [],\n          \"rich\": [],\n          \"paragraph\": [\n            {\"title\": \"Consolidation & supply security\", \"text\": \"Discrete regulators, interface chips, and glue logic consolidated into a single standard Korvane part or a small custom ASIC. The board gets smaller, the bill of materials gets shorter, and every critical component comes with a fifteen-year supply commitment.\"},\n            {\"title\": \"Intelligence at the sensor\", \"text\": \"Vision, vibration, and acoustic models run directly on the sensor node, so only events travel over the network. Radar replaces cameras wherever privacy matters, and local decisions keep working when the connection drops.\"},\n            {\"title\": \"Secure, self-managing fleets\", \"text\": \"A hardware root of trust in every device, post-quantum encrypted over-the-air updates across thousands of units, and on-chip telemetry that flags failing devices before they fail. Fully custom SoCs follow once volumes justify them.\"}\n          ]\n        },\n        \"pills\": [],\n        \"cta\": { \"label\": \"Contact us\", \"href\": \"#\", \"data-prompt\": \"I'd like to start a project\", \"clear\": true }\n      }\n    }\n  ]\n}"
        }
      ],
      "props": [
        {
          "name": "main-heading",
          "type": "text",
          "count": null
        },
        {
          "name": "sur-heading",
          "type": "text",
          "count": null
        },
        {
          "name": "sub-heading",
          "type": "text",
          "count": null
        },
        {
          "name": "lists",
          "type": "object",
          "count": null
        },
        {
          "name": "pills",
          "type": "list",
          "count": 4
        },
        {
          "name": "cta",
          "type": "object",
          "count": null
        }
      ]
    },
    {
      "id": "contact",
      "name": "Contact",
      "fullName": "Website Contact Section",
      "componentName": "website-contact-section",
      "jsonCategory": "contact-section",
      "unique": true,
      "category": "contact",
      "version": "v2",
      "versions": [
        {
          "v": "v2",
          "when": "last week"
        },
        {
          "v": "v1",
          "when": "2 weeks ago"
        }
      ],
      "build": "built",
      "enabled": true,
      "summary": "Use when you want to provide the user a contact form, and as the answer to every **Replace** contact prompt (`I'd like to start a project`, `I'd like to request samples of …`)",
      "ruleset": [
        {
          "level": 0,
          "text": "Use when you want to provide the user a contact form, and as the answer to every **Replace** contact prompt (`I'd like to start a project`, `I'd like to request samples of …`)"
        },
        {
          "level": 0,
          "text": "The contact form needs no props"
        },
        {
          "level": 0,
          "text": "Unique: always send `\"unique\": true` on the component; the page holds it once, and sending it again fills in its missing props and scrolls to it instead of adding a copy"
        }
      ],
      "examples": [
        {
          "label": "JSON",
          "code": "{\n  \"components\": [\n    {\n      \"category\": \"contact-section\",\n      \"name\": \"website-contact-section\",\n      \"unique\": true\n    }\n  ]\n}"
        }
      ],
      "props": []
    },
    {
      "id": "product",
      "name": "Product",
      "fullName": "Website Product Section",
      "componentName": "website-product-section",
      "jsonCategory": "product-section",
      "unique": false,
      "category": "content",
      "version": "v3",
      "versions": [
        {
          "v": "v3",
          "when": "yesterday"
        },
        {
          "v": "v2",
          "when": "last week"
        },
        {
          "v": "v1",
          "when": "2 weeks ago"
        }
      ],
      "build": "built",
      "enabled": true,
      "summary": "Use to display details about a product",
      "ruleset": [
        {
          "level": 0,
          "text": "Use to display details about a product"
        },
        {
          "level": 0,
          "text": "Keep the main-heading as the name of the product"
        },
        {
          "level": 0,
          "text": "Keep the badge between min 1 - max 3 words"
        },
        {
          "level": 0,
          "text": "Keep the top-paragraph title between min 5 - max 10 words"
        },
        {
          "level": 0,
          "text": "Keep the top-paragraph text between min 20 - max 50 words"
        },
        {
          "level": 0,
          "text": "Keep the bottom-paragraph title between min 5 - max 10 words"
        },
        {
          "level": 0,
          "text": "Keep the bottom-paragraph text between min 20 - max 50 words"
        },
        {
          "level": 0,
          "text": "The bottom-paragraph is optional, send an empty object when there is nothing to add"
        },
        {
          "level": 0,
          "text": "Use the numbered list for one-line sentences of features, guides, or pain points the product addresses"
        },
        {
          "level": 0,
          "text": "Keep the numbered list text between min 8 - max 12 words"
        },
        {
          "level": 0,
          "text": "Keep the numbered list between min 3 - max 6 items"
        },
        {
          "level": 0,
          "text": "Use the rich list for small titled paragraphs of features or use cases"
        },
        {
          "level": 0,
          "text": "Keep the rich list title between min 1 - max 2 words"
        },
        {
          "level": 0,
          "text": "Keep the rich list text between min 15 - max 30 words"
        },
        {
          "level": 0,
          "text": "Keep the rich list between min 3 - max 5 items"
        },
        {
          "level": 0,
          "text": "Use the labeled list for paragraphs whose first sentence acts as the label"
        },
        {
          "level": 0,
          "text": "Keep the labeled list label between min 2 - max 4 words"
        },
        {
          "level": 0,
          "text": "Keep the labeled list text between min 1 - max 30 words"
        },
        {
          "level": 0,
          "text": "Keep the pills label between min 1 - max 3 words"
        },
        {
          "level": 0,
          "text": "Keep the pills between min 2 - max 5 items"
        },
        {
          "level": 0,
          "text": "Use as the answer to `Tell me about <product>`, the prompt a product card sends; it opens on a new page"
        },
        {
          "level": 0,
          "text": "Keep the ctas between min 1 - max 2 items"
        },
        {
          "level": 0,
          "text": "Keep the ctas label between min 1 - max 3 words"
        },
        {
          "level": 0,
          "text": "The first cta is the main button: a **Replace** link to the contact form with `\"clear\": true`, the action that fits the product's status (Request samples, Apply for samples, Join the waitlist, Order a kit)"
        },
        {
          "level": 0,
          "text": "The second cta is optional: a **Continue** link for more detail on this product, for example `View the datasheet` sending `What are the full <product> specifications?`"
        }
      ],
      "examples": [
        {
          "label": "Variant 1",
          "code": "{\n  \"components\": [\n    {\n      \"category\": \"product-section\",\n      \"name\": \"website-product-section\",\n      \"props\": {\n        \"main-heading\": \"Nerva N1\",\n        \"badge\": \"In Production\",\n        \"top-paragraph\": {\n          \"title\": \"Run vision AI on the device, not the cloud.\",\n          \"text\": \"Smart cameras and robots need real-time neural networks, but GPUs draw too much power and cloud inference adds latency and privacy risk. Nerva N1 runs vision and audio models locally at 8 TOPS while drawing under one watt.\"\n        },\n        \"lists\": {\n          \"numbered\": [\n            {\"text\": \"Train your model in PyTorch or TensorFlow as usual\"},\n            {\"text\": \"Compile it with the Nerva toolchain to INT8 or INT4\"},\n            {\"text\": \"Connect Nerva N1 to your host over PCIe or USB\"},\n            {\"text\": \"Stream camera frames directly in through MIPI CSI-2 inputs\"},\n            {\"text\": \"Your model runs on the device at under one watt\"}\n          ],\n          \"rich\": [],\n          \"labeled\": []\n        },\n        \"bottom-paragraph\": {\n          \"title\": \"What sets it apart from GPUs and NPUs\",\n          \"text\": \"Unlike general-purpose GPUs and NPUs bundled into application processors, Nerva N1 keeps the full model in on-chip memory, so it never stalls waiting on external DRAM. That delivers consistent frame rates, no thermal throttling, and no fan.\"\n        },\n        \"pills\": [\n          {\"label\": \"8 TOPS\"},\n          {\"label\": \"Sub-1W\"},\n          {\"label\": \"INT4/INT8\"},\n          {\"label\": \"On-chip SRAM\"},\n          {\"label\": \"22nm FD-SOI\"}\n        ],\n        \"ctas\": [\n          { \"label\": \"Request samples\", \"href\": \"#\", \"data-prompt\": \"I'd like to request samples of Nerva N1\", \"clear\": true },\n          { \"label\": \"View the datasheet\", \"href\": \"#\", \"data-prompt\": \"What are the full Nerva N1 specifications?\" }\n        ]\n      }\n    }\n  ]\n}"
        },
        {
          "label": "Variant 2",
          "code": "{\n  \"components\": [\n    {\n      \"category\": \"product-section\",\n      \"name\": \"website-product-section\",\n      \"props\": {\n        \"main-heading\": \"Lumen R60\",\n        \"badge\": \"Engineering Samples\",\n        \"top-paragraph\": {\n          \"title\": \"See presence, motion and breathing without a camera.\",\n          \"text\": \"Lumen R60 is a 60 GHz radar sensor SoC that detects people, gestures, and vital signs through plastic and fabric, with no camera and no images to protect.\"\n        },\n        \"lists\": {\n          \"numbered\": [],\n          \"rich\": [\n            {\"title\": \"Sense\", \"text\": \"Three transmit and four receive channels with integrated antennas produce a 4D point cloud of range, speed, and angle.\"},\n            {\"title\": \"Process\", \"text\": \"An on-chip DSP and RISC-V core run detection algorithms locally, so only results leave the chip, never raw radar data.\"},\n            {\"title\": \"Privacy\", \"text\": \"Radar sees movement, not faces, making it suitable for bathrooms, bedrooms, and care homes where cameras are unacceptable.\"},\n            {\"title\": \"Applications\", \"text\": \"In-cabin child presence detection, elderly fall detection, smart lighting control, and touchless interfaces for appliances and public kiosks.\"},\n            {\"title\": \"Specifications\", \"text\": \"57 to 64 GHz, three transmit and four receive channels, antenna-in-package, up to 15 metres range, with AEC-Q100 qualification in progress.\"}\n          ],\n          \"labeled\": []\n        },\n        \"bottom-paragraph\": {},\n        \"pills\": [\n          {\"label\": \"60 GHz radar\"},\n          {\"label\": \"4D point cloud\"},\n          {\"label\": \"On-chip DSP\"},\n          {\"label\": \"Privacy by design\"}\n        ],\n        \"ctas\": [\n          { \"label\": \"Apply for samples\", \"href\": \"#\", \"data-prompt\": \"I'd like to apply for Lumen R60 samples\", \"clear\": true },\n          { \"label\": \"View the datasheet\", \"href\": \"#\", \"data-prompt\": \"What are the full Lumen R60 specifications?\" }\n        ]\n      }\n    }\n  ]\n}"
        },
        {
          "label": "Variant 3",
          "code": "{\n  \"components\": [\n    {\n      \"category\": \"product-section\",\n      \"name\": \"website-product-section\",\n      \"props\": {\n        \"main-heading\": \"Vault M4\",\n        \"badge\": \"Waitlist\",\n        \"top-paragraph\": {\n          \"title\": \"A microcontroller ready for the quantum era.\",\n          \"text\": \"Vault M4 is a secure RISC-V microcontroller with a hardware root of trust and built-in post-quantum cryptography, designed for connected devices that must stay secure for fifteen years or more.\"\n        },\n        \"lists\": {\n          \"numbered\": [],\n          \"rich\": [],\n          \"labeled\": [\n            {\"label\": \"Built for long-lived devices.\", \"text\": \"Smart meters and industrial controllers stay in the field for 15+ years. Hardware ML-KEM and ML-DSA keep them secure after classical encryption is broken.\"},\n            {\"label\": \"Hardware root of trust.\", \"text\": \"Device keys come from a physically unclonable function and are never stored in memory, with secure boot, encrypted updates, and active tamper detection built in.\"},\n            {\"label\": \"Coming next.\", \"text\": \"Pre-certified firmware stacks for EU Cyber Resilience Act compliance, plus a provisioning service that injects keys during production testing.\"}\n          ]\n        },\n        \"bottom-paragraph\": {},\n        \"pills\": [\n          {\"label\": \"Post-quantum crypto\"},\n          {\"label\": \"PUF root of trust\"},\n          {\"label\": \"Secure boot\"},\n          {\"label\": \"Tamper detection\"},\n          {\"label\": \"CRA-ready\"}\n        ],\n        \"ctas\": [\n          { \"label\": \"Join the waitlist\", \"href\": \"#\", \"data-prompt\": \"I'd like to join the Vault M4 waitlist\", \"clear\": true }\n        ]\n      }\n    }\n  ]\n}"
        }
      ],
      "props": [
        {
          "name": "main-heading",
          "type": "text",
          "count": null
        },
        {
          "name": "badge",
          "type": "text",
          "count": null
        },
        {
          "name": "top-paragraph",
          "type": "object",
          "count": null
        },
        {
          "name": "lists",
          "type": "object",
          "count": null
        },
        {
          "name": "bottom-paragraph",
          "type": "object",
          "count": null
        },
        {
          "name": "pills",
          "type": "list",
          "count": 5
        },
        {
          "name": "ctas",
          "type": "list",
          "count": 2
        }
      ]
    },
    {
      "id": "grid",
      "name": "Grid",
      "fullName": "Website Grid Section",
      "componentName": "website-grid-section",
      "jsonCategory": "grid-section",
      "unique": false,
      "category": "content",
      "version": "v2",
      "versions": [
        {
          "v": "v2",
          "when": "last week"
        },
        {
          "v": "v1",
          "when": "2 weeks ago"
        }
      ],
      "build": "built",
      "enabled": true,
      "summary": "Use to list items in boxes like relevant use cases, markets, verticals etc.",
      "ruleset": [
        {
          "level": 0,
          "text": "Use to list items in boxes like relevant use cases, markets, verticals etc."
        },
        {
          "level": 0,
          "text": "Keep the heading between min 1 - max 5 words"
        },
        {
          "level": 0,
          "text": "Keep the card-items between min 3 - max 9 items"
        },
        {
          "level": 0,
          "text": "Keep the card-items title between min 1 - max 5 words"
        },
        {
          "level": 0,
          "text": "Keep the card-items sub-title between min 10 - max 20 words"
        }
      ],
      "examples": [
        {
          "label": "JSON",
          "code": "{\n  \"components\": [\n    {\n      \"category\": \"grid-section\",\n      \"name\": \"website-grid-section\",\n      \"props\": {\n        \"heading\": \"By Application\",\n        \"card-items\": [\n          { \"title\": \"Edge vision.\", \"sub-title\": \"Cameras detect defects, read labels, and count objects locally, with no video ever leaving the device.\"},\n          { \"title\": \"Industrial motor control.\", \"sub-title\": \"Precise, efficient drive control with integrated power stages and real-time fault protection on every channel.\"},\n          { \"title\": \"Battery management.\", \"sub-title\": \"Every cell monitored and balanced, extending battery life and catching failures before they become hazards.\"},\n          { \"title\": \"Smart metering.\", \"sub-title\": \"Meters that stay secure for fifteen years, protected against today's attacks and tomorrow's quantum computers.\"},\n          { \"title\": \"In-cabin sensing.\", \"sub-title\": \"Radar detects a child left in a car, through blankets and seats, without using a camera.\"},\n          { \"title\": \"Predictive maintenance.\", \"sub-title\": \"Vibration and acoustic models run on the sensor itself, flagging bearing wear weeks before a failure.\"},\n          { \"title\": \"Medical wearables.\", \"sub-title\": \"Months of continuous patient monitoring on a single coin cell, thanks to microamp-level standby power.\"},\n          { \"title\": \"Drone flight control.\", \"sub-title\": \"Obstacle detection and navigation processed onboard, within the tight power budget of a small airframe.\"},\n          { \"title\": \"Secure IoT gateways.\", \"sub-title\": \"Hardware root of trust and encrypted firmware updates for every device connected to the network.\"}\n        ]\n      }\n    }\n  ]\n}"
        }
      ],
      "props": [
        {
          "name": "heading",
          "type": "text",
          "count": null
        },
        {
          "name": "card-items",
          "type": "list",
          "count": 9
        }
      ]
    },
    {
      "id": "list",
      "name": "List",
      "fullName": "Website List Section",
      "componentName": "website-list-section",
      "jsonCategory": "list-section",
      "unique": false,
      "category": "content",
      "version": "v1",
      "versions": [
        {
          "v": "v1",
          "when": "2 weeks ago"
        }
      ],
      "build": "built",
      "enabled": true,
      "summary": "Use when you want to provide a list of items",
      "ruleset": [
        {
          "level": 0,
          "text": "Use when you want to provide a list of items"
        },
        {
          "level": 0,
          "text": "Never use for FAQs or question and answer content, use the Website FAQ Section instead"
        },
        {
          "level": 0,
          "text": "Keep the heading between min 1 - max 5 words"
        },
        {
          "level": 0,
          "text": "Keep the sub-heading between min 5 - max 10 words in min 1 - max 2 sentences"
        },
        {
          "level": 0,
          "text": "Keep the list-items between min 3 - max 8 items"
        },
        {
          "level": 0,
          "text": "Keep the list-items title between min 1 - max 4 words"
        },
        {
          "level": 0,
          "text": "Keep the list-items sub-title between min 10 - max 15 words"
        }
      ],
      "examples": [
        {
          "label": "JSON",
          "code": "{\n  \"components\": [\n    {\n      \"category\": \"list-section\",\n      \"name\": \"website-list-section\",\n      \"props\": {\n        \"heading\": \"By Industry\",\n        \"sub-heading\": \"Low-power, long-life silicon, applied across sectors:\",\n        \"list-items\": [\n          { \"title\": \"Automotive.\", \"sub-title\": \"In-cabin radar sensing and power management, qualified to AEC-Q100 for vehicle environments.\"},\n          { \"title\": \"Industrial automation.\", \"sub-title\": \"Machine vision, motor control, and predictive maintenance running directly on the factory floor.\"},\n          { \"title\": \"Energy.\", \"sub-title\": \"Secure smart meters, battery storage systems, and grid-edge monitoring with fifteen-year supply.\"},\n          { \"title\": \"Medical devices.\", \"sub-title\": \"Wearables and patient monitors running for months on a single small battery.\"},\n          { \"title\": \"Agritech.\", \"sub-title\": \"Solar-powered field sensors and vision systems that run for seasons without any maintenance.\"},\n          { \"title\": \"Smart buildings.\", \"sub-title\": \"Privacy-preserving occupancy sensing that cuts lighting and HVAC energy use across entire buildings.\"}\n        ]\n      }\n    }\n  ]\n}"
        }
      ],
      "props": [
        {
          "name": "heading",
          "type": "text",
          "count": null
        },
        {
          "name": "sub-heading",
          "type": "text",
          "count": null
        },
        {
          "name": "list-items",
          "type": "list",
          "count": 6
        }
      ]
    },
    {
      "id": "faq",
      "name": "FAQ",
      "fullName": "Website FAQ Section",
      "componentName": "website-faq-section",
      "jsonCategory": "faq-section",
      "unique": true,
      "category": "content",
      "version": "v2",
      "versions": [
        {
          "v": "v2",
          "when": "2 days ago"
        },
        {
          "v": "v1",
          "when": "2 weeks ago"
        }
      ],
      "build": "built",
      "enabled": true,
      "summary": "Use when asked for an FAQ, frequently asked questions, or any question and answer content",
      "ruleset": [
        {
          "level": 0,
          "text": "Use when asked for an FAQ, frequently asked questions, or any question and answer content"
        },
        {
          "level": 0,
          "text": "Keep the heading between min 1 - max 5 words"
        },
        {
          "level": 0,
          "text": "Keep the sub-heading between min 5 - max 15 words in min 1 - max 2 sentences"
        },
        {
          "level": 0,
          "text": "Keep the items between min 3 - max 8 items"
        },
        {
          "level": 0,
          "text": "Keep the items question as a full question between min 4 - max 12 words"
        },
        {
          "level": 0,
          "text": "Keep the items answer between min 15 - max 50 words"
        },
        {
          "level": 0,
          "text": "Unique: always send `\"unique\": true` on the component; the page holds it once, and sending it again fills in its missing props and scrolls to it instead of adding a copy"
        }
      ],
      "examples": [
        {
          "label": "JSON",
          "code": "{\n  \"components\": [\n    {\n      \"category\": \"faq-section\",\n      \"name\": \"website-faq-section\",\n      \"unique\": true,\n      \"props\": {\n        \"heading\": \"Frequently asked questions\",\n        \"sub-heading\": \"Straight answers about working with our silicon team.\",\n        \"items\": [\n          { \"question\": \"How long does a custom ASIC program take?\", \"answer\": \"A typical program runs twelve to eighteen months from specification to first silicon, with MPW prototypes available in the first six months.\"},\n          { \"question\": \"What are the minimum order volumes?\", \"answer\": \"Standard parts ship from a single reel. Custom ASICs usually make sense from around fifty thousand units a year, and we model the cost per unit before you commit.\"},\n          { \"question\": \"How long will parts stay in production?\", \"answer\": \"Every critical component comes with a fifteen-year supply commitment, backed by multi-foundry sourcing for our core process nodes.\"}\n        ]\n      }\n    }\n  ]\n}"
        }
      ],
      "props": [
        {
          "name": "heading",
          "type": "text",
          "count": null
        },
        {
          "name": "sub-heading",
          "type": "text",
          "count": null
        },
        {
          "name": "items",
          "type": "list",
          "count": 3
        }
      ]
    },
    {
      "id": "team",
      "name": "Team",
      "fullName": "Website Team Section",
      "componentName": "website-team-section",
      "jsonCategory": "team-section",
      "unique": true,
      "category": "content",
      "version": "v2",
      "versions": [
        {
          "v": "v2",
          "when": "last week"
        },
        {
          "v": "v1",
          "when": "3 weeks ago"
        }
      ],
      "build": "built",
      "enabled": true,
      "summary": "Use when the user asks who is behind the company: the team, founders, leadership, or the people they would work with",
      "ruleset": [
        {
          "level": 0,
          "text": "Use when the user asks who is behind the company: the team, founders, leadership, or the people they would work with"
        },
        {
          "level": 0,
          "text": "Send it alone, or after an website-heading-section or website-content-section; it can be followed by an website-cta-section"
        },
        {
          "level": 0,
          "text": "Use `variant` `grid` for the whole team and `featured` when one person leads the answer (founder, CEO, or a person the user asked about); default is `grid`"
        },
        {
          "level": 0,
          "text": "Generate a plausible team that fits the company's industry, size and location"
        },
        {
          "level": 0,
          "text": "Keep the sur-heading to max 1 word"
        },
        {
          "level": 0,
          "text": "Keep the heading between min 3 - max 8 words"
        },
        {
          "level": 0,
          "text": "Keep the sub-heading between min 10 - max 25 words, optional"
        },
        {
          "level": 0,
          "text": "Keep the members between min 3 - max 8 items for `grid`, and min 3 - max 5 items for `featured`, where the first member is the featured one"
        },
        {
          "level": 0,
          "text": "Keep the members name to a first and last name"
        },
        {
          "level": 0,
          "text": "Keep the members role between min 1 - max 5 words"
        },
        {
          "level": 0,
          "text": "Keep the members bio between min 8 - max 20 words, or min 20 - max 40 words for the featured member"
        },
        {
          "level": 0,
          "text": "Keep the members image as an Unsplash portrait photo id, for example `photo-1573496359142-b8d87734a5a2`"
        },
        {
          "level": 0,
          "text": "Keep the members socials between min 0 - max 3 items; `type` is one of `linkedin`, `x`, `github`, and `href` is always `#`"
        },
        {
          "level": 0,
          "text": "Keep the members data-prompt as `Tell me more about <name>`: a **Continue** prompt, the answer is added below"
        },
        {
          "level": 0,
          "text": "Keep the ctas between min 0 - max 1 item: a **Continue** link for a follow-up question (Are you hiring?), a **Replace** link to the contact form with `\"clear\": true` for an action (I'd like to apply for a role), or `href` with an empty `data-prompt` when it only opens another page"
        },
        {
          "level": 0,
          "text": "Unique: always send `\"unique\": true` on the component; the page holds it once, and sending it again fills in its missing props and scrolls to it instead of adding a copy"
        }
      ],
      "examples": [
        {
          "label": "Variant 1",
          "code": "{\n  \"components\": [\n    {\n      \"category\": \"team-section\",\n      \"name\": \"website-team-section\",\n      \"unique\": true,\n      \"props\": {\n        \"variant\": \"grid\",\n        \"sur-heading\": \"Team\",\n        \"heading\": \"The engineers behind every tape-out\",\n        \"sub-heading\": \"Silicon, firmware and test engineers who have shipped chips at scale, now working as one team.\",\n        \"members\": [\n          {\n            \"name\": \"Lena Hartmann\",\n            \"role\": \"Founder & CEO\",\n            \"bio\": \"Led mixed-signal design teams for fifteen years before founding Korvane.\",\n            \"image\": \"photo-1573496359142-b8d87734a5a2\",\n            \"socials\": [\n              { \"type\": \"linkedin\", \"href\": \"#\" },\n              { \"type\": \"x\", \"href\": \"#\" }\n            ],\n            \"data-prompt\": \"Tell me more about Lena Hartmann\"\n          },\n          {\n            \"name\": \"Marco Vidal\",\n            \"role\": \"VP of Engineering\",\n            \"bio\": \"Runs verification and DFT; has signed off forty tape-outs across six nodes.\",\n            \"image\": \"photo-1500648767791-00dcc994a43e\",\n            \"socials\": [{ \"type\": \"linkedin\", \"href\": \"#\" }],\n            \"data-prompt\": \"Tell me more about Marco Vidal\"\n          },\n          {\n            \"name\": \"Aiko Tanaka\",\n            \"role\": \"Head of Firmware\",\n            \"bio\": \"Builds the SDKs and Zephyr drivers that make our chips easy to adopt.\",\n            \"image\": \"photo-1544005313-94ddf0286df2\",\n            \"socials\": [{ \"type\": \"github\", \"href\": \"#\" }],\n            \"data-prompt\": \"Tell me more about Aiko Tanaka\"\n          },\n          {\n            \"name\": \"Daniel Okafor\",\n            \"role\": \"Test & Reliability Lead\",\n            \"bio\": \"Owns AEC-Q100 qualification and the failure analysis lab in Dresden.\",\n            \"image\": \"photo-1507003211169-0a1dd7228f2d\",\n            \"socials\": [{ \"type\": \"linkedin\", \"href\": \"#\" }],\n            \"data-prompt\": \"Tell me more about Daniel Okafor\"\n          }\n        ],\n        \"ctas\": [\n          { \"label\": \"Join the team\", \"href\": \"/careers\", \"data-prompt\": \"\" }\n        ]\n      }\n    }\n  ]\n}"
        },
        {
          "label": "Variant 2",
          "code": "{\n  \"components\": [\n    {\n      \"category\": \"team-section\",\n      \"name\": \"website-team-section\",\n      \"unique\": true,\n      \"props\": {\n        \"variant\": \"featured\",\n        \"sur-heading\": \"Leadership\",\n        \"heading\": \"Meet the people who lead Korvane\",\n        \"sub-heading\": \"A small leadership team that still reviews every design before it goes to the foundry.\",\n        \"members\": [\n          {\n            \"name\": \"Lena Hartmann\",\n            \"role\": \"Founder & CEO\",\n            \"bio\": \"Spent fifteen years leading mixed-signal design teams before founding Korvane to build chips that do one thing exceptionally well. She still reviews every spec before a program starts.\",\n            \"image\": \"photo-1573496359142-b8d87734a5a2\",\n            \"socials\": [\n              { \"type\": \"linkedin\", \"href\": \"#\" },\n              { \"type\": \"x\", \"href\": \"#\" }\n            ],\n            \"data-prompt\": \"Tell me more about Lena Hartmann\"\n          },\n          {\n            \"name\": \"Marco Vidal\",\n            \"role\": \"VP of Engineering\",\n            \"bio\": \"Runs verification and DFT; has signed off forty tape-outs across six nodes.\",\n            \"image\": \"photo-1500648767791-00dcc994a43e\",\n            \"socials\": [{ \"type\": \"linkedin\", \"href\": \"#\" }],\n            \"data-prompt\": \"Tell me more about Marco Vidal\"\n          },\n          {\n            \"name\": \"Aiko Tanaka\",\n            \"role\": \"Head of Firmware\",\n            \"bio\": \"Builds the SDKs and Zephyr drivers that make our chips easy to adopt.\",\n            \"image\": \"photo-1544005313-94ddf0286df2\",\n            \"socials\": [{ \"type\": \"github\", \"href\": \"#\" }],\n            \"data-prompt\": \"Tell me more about Aiko Tanaka\"\n          }\n        ],\n        \"ctas\": [\n          { \"label\": \"Are you hiring?\", \"href\": \"#\", \"data-prompt\": \"Are you hiring? What roles are open?\" }\n        ]\n      }\n    }\n  ]\n}"
        }
      ],
      "props": [
        {
          "name": "variant",
          "type": "text",
          "count": null
        },
        {
          "name": "sur-heading",
          "type": "text",
          "count": null
        },
        {
          "name": "heading",
          "type": "text",
          "count": null
        },
        {
          "name": "sub-heading",
          "type": "text",
          "count": null
        },
        {
          "name": "members",
          "type": "list",
          "count": 4
        },
        {
          "name": "ctas",
          "type": "list",
          "count": 1
        }
      ]
    },
    {
      "id": "stream",
      "name": "Stream",
      "fullName": "Website Stream Section",
      "componentName": "website-stream-section",
      "jsonCategory": "stream-section",
      "unique": false,
      "category": "content",
      "version": "v1",
      "versions": [
        {
          "v": "v1",
          "when": "3 weeks ago"
        }
      ],
      "build": "built",
      "enabled": false,
      "summary": "Use only when no other component can answer the query",
      "ruleset": [
        {
          "level": 0,
          "text": "Use only when no other component can answer the query"
        },
        {
          "level": 0,
          "text": "Keep the heading between min 2 - max 8 words, optional"
        },
        {
          "level": 0,
          "text": "Leave text empty, it is filled by streaming"
        }
      ],
      "examples": [
        {
          "label": "JSON",
          "code": "{\n  \"components\": [\n    {\n      \"category\": \"stream-section\",\n      \"name\": \"website-stream-section\",\n      \"props\": {\n        \"heading\": \"About your question\",\n        \"text\": \"\"\n      }\n    }\n  ]\n}"
        }
      ],
      "props": [
        {
          "name": "heading",
          "type": "text",
          "count": null
        },
        {
          "name": "text",
          "type": "text",
          "count": null
        }
      ]
    }
  ],
  // Names the Dev agent picks when asked for "a new component" without naming one
  newComponentNames: ["Testimonials", "Pricing", "Logo Wall", "Timeline", "Stats", "Comparison"],

  // ------------------------------------------------------------------ navigation flows (Korvane)
  flowQuestionTypes: ["single choice", "multiple choice", "short text", "long text", "email"],
  flows: [
    {
      id: "explore-services", name: "Explore services", agenda: "Guide a visitor to the right service",
      entry: "Services button on the landing heading", updated: "Last week", status: "live",
      questions: [
        { text: "What are you building?", type: "single choice", options: ["Edge AI device", "Battery-powered product", "Radar or sensing", "Something else"] },
        { text: "What stage is the project at?", type: "single choice", options: ["Idea", "Prototype on off-the-shelf parts", "In production"] },
        { text: "Do you need verification or analog IP?", type: "single choice", options: ["Verification", "Analog IP", "Both", "Not sure"] }
      ]
    },
    {
      id: "start-project", name: "Start a project", agenda: "Collect the project brief before contact",
      entry: "Contact button", updated: "2 weeks ago", status: "live",
      questions: [
        { text: "What kind of project is it?", type: "single choice", options: ["Custom ASIC", "Our chips in your product", "Verification or IP only"] },
        { text: "Tell us about your product and volumes", type: "long text" }
      ]
    }
  ],
  entryPoints: ["Services button on the landing heading", "Contact button", "Products button on the landing heading", "Visitor's first question", "Footer link"],

  // ------------------------------------------------------------------ versions (Korvane)
  versions: [
    { id: "v5", label: "v5", published: "2 days ago", by: "Ana", live: true, note: "New hero and product grid" },
    { id: "v4", label: "v4", published: "Last week", by: "Marko", live: false, note: "FAQ and team sections" },
    { id: "v3", label: "v3", published: "2 weeks ago", by: "Ana", live: false, note: "Services flow" },
    { id: "v2", label: "v2", published: "3 weeks ago", by: "Ana", live: false, note: "Products content" },
    { id: "v1", label: "v1", published: "Last month", by: "Simun", live: false, note: "First publish" }
  ],
  publishChecklist: [
    { id: "content", label: "Content ready", done: true, link: "site/content.html" },
    { id: "components", label: "Components built", done: true, link: "site/components.html" },
    { id: "domain", label: "Domain set", done: false, link: "site/settings.html" }
  ],

  // ------------------------------------------------------------------ billing
  plans: [
    { id: "starter", name: "Starter", price: 20, allowance: 1000, markup: 30, fallback: "OpenRouter", sites: "1 site", seats: "2 users", blurb: "For one site and a small team" },
    { id: "pro", name: "Pro", price: 50, allowance: 3400, markup: 25, fallback: "OpenRouter", sites: "5 sites", seats: "10 users", blurb: "For agencies running a few client sites" },
    { id: "scale", name: "Scale", price: 100, allowance: 8000, markup: 20, fallback: "OpenRouter", sites: "20 sites", seats: "50 users", blurb: "For teams with many sites and high traffic" }
  ],
  billing: {
    plan: "pro",
    renews: "January 1, 2027",
    usagePercent: 68,
    generationsUsed: 2312,
    perSite: [
      { site: "korvane", name: "Korvane", percent: 52 },
      { site: "stride", name: "Stride", percent: 31 },
      { site: "client-demo", name: "Client demo", percent: 17 }
    ],
    cap: 30,
    overageThisMonth: 0,
    card: { brand: "Visa", last4: "4417", expires: "08/28", holder: "Astro Synapse d.o.o." },
    invoices: [
      { id: "inv-2026-12", month: "December 2026", plan: 50, overage: 6.4, status: "Open" },
      { id: "inv-2026-11", month: "November 2026", plan: 50, overage: 12.8, status: "Paid" },
      { id: "inv-2026-10", month: "October 2026", plan: 50, overage: 0, status: "Paid" }
    ]
  },

  // ------------------------------------------------------------------ platform admin and models
  platformSettings: { installMode: "cloud", openRegistration: true, defaultPlan: "starter" },
  models: {
    providers: [
      { id: "synthetic", name: "Synthetic", keySet: true, keyHint: "syn_••••••••3f2a", fallback: false, status: "Healthy" },
      { id: "openrouter", name: "OpenRouter", keySet: true, keyHint: "sk-or-••••••••91bc", fallback: true, status: "Healthy" }
    ],
    jobs: [
      { id: "website", label: "Website generation", model: "DeepSeek V4.1 Flash", provider: "synthetic", note: "Builds each page while the visitor asks" },
      { id: "design", label: "Design agent", model: "GLM-5.3", provider: "synthetic", note: "Builds and edits the prototype" },
      { id: "dev", label: "Dev agent", model: "Kimi K3.1 Pro", provider: "openrouter", note: "Turns the design into React components" }
    ],
    options: ["DeepSeek V4.1 Flash", "DeepSeek V4.1", "GLM-5.3", "GLM-5.3 Air", "Kimi K3.1 Pro", "Kimi K3.1", "Qwen 4 Coder"]
  },

  // ------------------------------------------------------------------ the agent panel
  // Page types (body data-agent-page): overview, content, content-file, design, components, component,
  // flows, flow, publish, versions, settings.
  agent: {
    agents: [
      { id: "design", label: "Design agent" },
      { id: "dev", label: "Dev agent" }
    ],
    placeholders: {
      overview: "Describe a change",
      content: "Describe the content you need",
      "content-file": "Describe a change to this file",
      design: "Describe a change to the design",
      components: "Describe a new component or a change",
      component: "Describe a change to this component",
      flows: "Describe a flow you need",
      flow: "Describe a change to this flow",
      publish: "Describe a change",
      versions: "Describe a change",
      settings: "Describe a change"
    },
    // First message when a site starts from scratch with the design agent
    scratchIntro: "Hi, I'm the design agent. Tell me what the site is for and who visits it, or drop a few reference images on the left. I'll draft a first prototype you can react to.",
    emptyTitle: "Ask the agents",
    emptyText: "The design agent changes the prototype. The dev agent builds and edits components in the background.",
    replies: {
      design: {
        overview: [
          "Done. The hero now uses the dark background and a three-card product grid sits under it.",
          "I tightened the spacing between sections and made the headings a step larger.",
          "The contact button now stands out in cyan on every page.",
          "I moved the product cards above the services list, since most visitors ask about products first.",
          "Swapped the stock photo in the hero for the Nerva N1 board shot from your references."
        ],
        content: [
          "I drafted a short intro for services.md in the same tone as website.md. Check it before you apply.",
          "Added a products table with status for each chip. It reads from products.md.",
          "I split the long about section into story, leadership and how we work.",
          "The FAQ now has five questions taken from your profile.pdf.",
          "I rewrote the hero line to keep it under ten words."
        ],
        "content-file": [
          "I shortened the first paragraph and kept the facts as they were.",
          "Added a heading for each service so the agent can find them faster.",
          "Moved the at-a-glance list to the top of the file.",
          "Fixed the product names so they match the products page.",
          "Rewrote the mission in plainer words, same length."
        ],
        design: [
          "Done. The hero now uses the dark background and a three-card product grid sits under it.",
          "Updating the button colour on the prototype. Buttons now use your brand blue, links stay cyan.",
          "I made the headings tighter and a little larger, like the reference on the left.",
          "The product cards now show the photo on top and the status badge in the corner.",
          "Added more space between sections. The page feels calmer now.",
          "I matched the footer to example-site.com: three columns and a small wordmark.",
          "The marquee under the hero now alternates solid and outlined words."
        ],
        components: [
          "I updated the look of the Services cards. The dev agent will rebuild the component.",
          "The FAQ now uses the same rounded cards as Products.",
          "I gave the Team section square portraits that turn to colour on hover.",
          "Headings now use the tighter tracking from the design.",
          "The Contact form fields are taller and easier to tap."
        ],
        component: [
          "Done. The cards in this component now have a thin border and glow cyan on hover.",
          "I reduced the padding so three cards fit on one row.",
          "The heading is now one size smaller in this component.",
          "Added a dark variant. You can switch it in the Props tab.",
          "The badges now use the mono font, like the eyebrows."
        ],
        flows: [
          "Here is a flow for pricing questions: budget, volume and timeline, three single-choice steps.",
          "I suggest a Careers flow from the Team section: role, location, then the contact form.",
          "The Explore services flow now ends on the matching service page.",
          "I added a short intro line before the first question so visitors know what to expect.",
          "Start a project now asks about volumes before the brief."
        ],
        flow: [
          "Done. The answers now show as large buttons, two per row.",
          "I reworded the first question to sound friendlier.",
          "Added a back link to each step.",
          "The last step now shows a summary of the answers before contact.",
          "Merged the two stage questions into one."
        ],
        publish: [
          "The preview is up to date with the latest design changes.",
          "I checked the pages on mobile. The product grid now stacks into one column.",
          "Everything in the checklist looks good except the domain.",
          "I fixed the contrast on the light theme buttons before you publish.",
          "The landing heading now loads first, so the site feels faster."
        ],
        versions: [
          "v4 had the older hero. Rolling back would also bring back the old product cards.",
          "The difference between v5 and v4 is the hero, the product grid and the FAQ.",
          "I can prepare a v6 with the brand blue buttons when you're ready.",
          "v3 is the last version with the Services flow before the rewrite.",
          "Nothing changed in the design since v5 was published."
        ],
        settings: [
          "The site name now shows in the browser tab and the footer.",
          "I updated the favicon to match the new wordmark.",
          "Once the domain is set, I'll update the links in the footer.",
          "The site language is English. I can draft a Croatian version of the content.",
          "Done. The social preview image now uses the hero."
        ]
      },
      dev: {
        overview: [
          "All 11 enabled components are built. Nothing is waiting.",
          "Building Services Section in the background. It will show as built on Components.",
          "I rebuilt the Products component after the design change. It passed its checks.",
          "The Contact component now validates the email field before it sends.",
          "Rebuilding the FAQ component with the new card style."
        ],
        content: [
          "The components already read from these files. No rebuild needed.",
          "I added a products list prop so the Products component can read products.md.",
          "The Team component now takes the leadership list from about.md.",
          "Content changes don't need a rebuild. The agent picks them up on the next visit.",
          "I checked the files. Every product name matches a product card."
        ],
        "content-file": [
          "This file feeds the Products and Product components. Both are up to date.",
          "No component reads this heading yet. I can build one for it.",
          "The list in this file maps to the List component's items.",
          "Saved. The components will use the new text on the next visit.",
          "I added this file to the agent's sources."
        ],
        design: [
          "Building Landing Heading Section in the background with the new hero.",
          "I'll cut this design into components once you click Next. Expect about ten.",
          "Rebuilding Products Section to match the three-card grid.",
          "The button change touches six components. Rebuilding them now.",
          "The new footer is a layout change, not a component. No build needed."
        ],
        components: [
          "Building it in the background. It shows on the list as Building and flips to Built when it's ready.",
          "Rebuilding Services Section with the new props. It takes a few seconds.",
          "The Stream component is disabled, so the site agent won't send it.",
          "All components passed their checks: props, ruleset and a JSON example each.",
          "I can split Content Section into two smaller components if you want.",
          "Building the new component from the design. I'll add a ruleset and a JSON example."
        ],
        component: [
          "Rebuilding this component in the background as v4.",
          "I added a variant prop. The JSON example shows both variants.",
          "The ruleset now limits the heading to five words.",
          "This component is unique: the page holds it once.",
          "Fixed the hover state and rebuilt. It's live in the preview."
        ],
        flows: [
          "Flows use the existing components. No build needed.",
          "The flow's buttons send data-prompt links, like the rest of the site.",
          "I wired Start a project to the Contact component.",
          "I can build a Choice component in the background so flow answers show as large buttons.",
          "Both flows passed their checks."
        ],
        flow: [
          "The answers here render as data-prompt buttons in the existing components. Nothing to build.",
          "The last step sends the answers to the Contact component as a prefilled message.",
          "I added validation for the email question.",
          "Saved. The site agent will use the new order on the next visit.",
          "This flow is linked from the Services button. Nothing to rebuild."
        ],
        publish: [
          "The build is ready. All enabled components are built and checked.",
          "Publishing bundles 11 components and 4 content files.",
          "I ran the checks again. No broken links.",
          "The mobile preview uses the same components, nothing extra to build.",
          "Unpublishing keeps every version. You can publish again any time."
        ],
        versions: [
          "Each version keeps its own component builds, so a rollback is instant.",
          "v4 used Products v3. Rolling back restores it.",
          "Rolling back doesn't touch content files or flows.",
          "v5 is live and serves 11 components.",
          "I can compare the component builds of two versions if you need."
        ],
        settings: [
          "The domain change doesn't need a rebuild.",
          "I'll issue a certificate when the domain points to us.",
          "Archiving keeps the components and versions.",
          "The site language only changes the content, not the components.",
          "Settings saved. Nothing to rebuild."
        ]
      }
    }
  },

  // ------------------------------------------------------------------ labels per page
  // Titles and copy the pages use. Page specialists can add more here.
  labels: {
    login: { title: "Log in to your workspace", email: "you@company.com" },
    register: { title: "Create your account" },
    verify: { title: "Check your email", email: "ana@astrosynapse.ai" },
    forgot: { title: "Reset your password", text: "Enter your email and we'll send you a reset link." },
    reset: { title: "Choose a new password", hint: "At least 8 characters" },
    invite: { title: "Join the Astro Synapse workspace", role: "Editor", email: "ivan@astrosynapse.ai", from: "Ana" },
    sites: { title: "Sites", search: "Search sites", empty: "No sites match", emptyText: "Try another name, or create a new site." },
    newSite: { title: "New site", name: "Korvane", language: "English" },
    templates: { title: "Templates", search: "Search templates", empty: "No templates match", emptyText: "Try another name or filter." },
    account: { title: "Account" },
    users: { title: "Users and roles" },
    billing: { title: "Billing", cap: "Monthly cap for overage" },
    platform: { title: "Platform admin", search: "Search workspaces", empty: "No workspaces match" },
    overview: { title: "Overview" },
    content: { title: "Content" },
    design: { title: "Design", next: "Next: Cut into components" },
    components: { title: "Components" },
    flows: { title: "Navigation flows" },
    publish: { title: "Publish", visitor: "Ask the site as a visitor would" },
    versions: { title: "Version history" },
    settings: { title: "Site settings" }
  }
};
