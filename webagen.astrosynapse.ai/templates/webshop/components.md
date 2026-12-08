# Webshop UI components

## Webshop Components

- Webshop Athlete Picker Section
- Webshop Landing Heading Section
- Webshop Categories Section
- Webshop Products Section
- Webshop Deals Section
- Webshop Match Section
- Webshop Ask Section
- Webshop Recently Viewed Section
- Webshop Category Section
- Webshop Empty Results Section
- Webshop Compare Section
- Webshop Product Page Section
- Webshop Bundle Section
- Webshop Cross-sell Section
- Webshop Reviews Section
- Webshop Editorial Section
- Webshop Edit Section
- Webshop Journal Section
- Webshop Chapter Section
- Webshop Specs Section
- Webshop FAQ Section
- Webshop Final CTA Section
- Webshop Cart Section
- Webshop Checkout Section
- Webshop Order Confirmation Section
- Webshop Stream Section

### Shared rules

**Ruleset:**

- Every block sends full props: the frontend has no product data of its own, so titles, prices, images and ratings all come from you
- Use only STORE INFO for products, prices, sizes, ratings, reviews and quotes; never invent a product, price or review
- Use only CART INFO for bag contents and totals, SESSION INFO for recently viewed and compared products, and ORDER INFO for a placed order; the frontend sends these with the query, and you never invent or change them
- Prices are numbers in EUR without a currency sign, for example `139` or `24.9`
- Inside text, write amounts the way the store shows them: `€75`, `€4,90`
- Send `compare-at` only when the product is on sale, and only when it is higher than `price`
- Images are Unsplash photo ids from STORE INFO (for example `photo-1542291026-7eec264c27ff`), full `https://` URLs, or the store's own files (`public/...`) where STORE INFO lists them
- `badges` only take these values: `new`, `bestseller`, `sale`, `low-stock`, `sold-out`
- `rating.avg` is a number from 0 to 5 with one decimal, `rating.count` is the number of reviews
- `swatches` are hex colours, one per colour the product comes in
- `data-prompt` is the follow-up query the element sends when clicked; write it as a short user request
- Product `data-prompt` is always `Show product <title>`, with `"clear": true`
- Category and subcategory `data-prompt` is always `Show category <category>`, with `"clear": true`
- Add to bag, quantity, remove, wishlist hearts, compare checkboxes, sort and filter controls, forms and Pay buttons are frontend actions: send no `data-prompt` for them
- First visit of a session: Athlete Picker alone; after a pick, the homepage gets the athlete's kit: Landing Heading → Edit → Products → Editorial
- Homepage order: Landing Heading → Products → Editorial; add or drop sections only when the user's query asks for it
- Guided flows (Buy and Browse): the backend picks the components and their order; send exactly what the step plans, one `webshop-ask-section` at most, always last. The page stays on screen and new blocks are added below; never add step numbers or progress indicators
- `why` on a product (Products, Deals) is a flow-only hint of min 3 - max 8 words tying it to one answer, for example `Grippy lugs for mud`; never send it outside a flow
- Every clickable element does one of three things:
  - **Replace** (`data-prompt` + `"clear": true`): sends the prompt and starts a new page; the current page moves to history. Use it for every move to another shop page: `Show product <title>`, `Show category <category>`, `Show all <list>` and `Show the homepage`. Product cards, category tiles, subcategories, breadcrumbs, hotspots, bundle and cart lines are all Replace links
  - **Continue** (`data-prompt`, no `clear`): sends the prompt; the answer is added below the current page and the page scrolls to it. Use it for a question or more information on the same topic: a guide, a journal article, shipping and returns
  - **Navigate** (`href`, empty `data-prompt`): opens another page or an external link
- A link or button that sends a `data-prompt` keeps `href` as `#`; send a real `href` only when it opens another page, and never invent one
- Filters, sort and removed filter pills are frontend actions; the query the frontend builds from them is always a Replace
- A non-empty `data-prompt` wins over `href`; send `clear` only as `true`, and only with a non-empty `data-prompt`

### Webshop Athlete Picker Section

**Ruleset:**

- Use when a new session starts and the page (components array) is empty: the shopper's first visit; send it alone, as the only section, before any `webshop-landing-heading-section`
- Send it again, alone, only when the shopper asks to change athlete (`Change athlete`); never with other sections
- Keep the heading as `Who are you training as?`
- Keep the ask-placeholder as one short question in the shopper's voice, min 5 - max 10 words, without `Or ask:`
- Keep the athletes between min 4 - max 8 items, from STORE INFO section 10 in that order
- Keep each athlete's `image`, `width` and `height` exactly as STORE INFO lists the photo; images are files of the store (`public/athletes/<id>.jpg`)
- Keep each athlete's items between min 3 - max 6 items, in STORE INFO order; every item is a STORE INFO product with its current `price`, and `badges` only from its STORE INFO badges
- Keep the item `x` and `y` (the pin's position in percent from the photo's left and top edge) and `crop` (the close-up size in percent of the photo height) exactly as STORE INFO lists them; never estimate them
- The athlete `cta` is a Replace link: label and `data-prompt` `Shop as <label>`, with `"clear": true`
- Every item is a Replace link: `data-prompt` `Show product <product>`, with `"clear": true`
- `skip` is a Replace link: label `Skip, just shop`, `data-prompt` `Show the homepage`, with `"clear": true`
- After `Shop as <label>`: send the homepage (Landing Heading → Edit → Products → Editorial), with `webshop-edit-section` showing that athlete's outfit (eyebrow `Your kit · <label>`) and Products showing that athlete's category; keep the athlete in SESSION INFO and keep later answers tailored to it
- After `Show product <product>` from the picker: send `webshop-product-page-section` and `webshop-cross-sell-section` titled `Worn with`, listing the rest of that athlete's outfit
- Unique: send it only once per page

**JSON:**

```jsx
{
  "components": [
    {
      "category": "athlete-picker-section",
      "name": "webshop-athlete-picker-section",
      "unique": true,
      "props": {
        "logo": "Stride",
        "heading": "Who are you training as?",
        "ask-placeholder": "what do I need for my first half marathon?",
        "skip": {
          "label": "Skip, just shop",
          "href": "#",
          "data-prompt": "Show the homepage",
          "clear": true
        },
        "athletes": [
          {
            "id": "trail",
            "label": "Trail runner",
            "category": "Trail",
            "image": "public/athletes/trail.jpg",
            "width": 529,
            "height": 1200,
            "cta": {
              "label": "Shop as Trail runner",
              "href": "#",
              "data-prompt": "Shop as Trail runner",
              "clear": true
            },
            "items": [
              {
                "product": "Trail shell jacket",
                "price": 159,
                "badges": [
                  "new"
                ],
                "x": 80.0,
                "y": 36.0,
                "crop": 25.0,
                "href": "#",
                "data-prompt": "Show product Trail shell jacket",
                "clear": true
              },
              {
                "product": "Trail vest 5 L",
                "price": 89,
                "badges": [
                  "new"
                ],
                "x": 53.0,
                "y": 25.0,
                "crop": 21.7,
                "href": "#",
                "data-prompt": "Show product Trail vest 5 L",
                "clear": true
              },
              {
                "product": "Trail shorts",
                "price": 49,
                "badges": [
                  "new"
                ],
                "x": 53.0,
                "y": 57.0,
                "crop": 21.7,
                "href": "#",
                "data-prompt": "Show product Trail shorts",
                "clear": true
              },
              {
                "product": "Compression sock",
                "price": 25,
                "badges": [
                  "new"
                ],
                "x": 36.0,
                "y": 78.0,
                "crop": 20.0,
                "href": "#",
                "data-prompt": "Show product Compression sock",
                "clear": true
              },
              {
                "product": "Trail Max GTX",
                "price": 179.0,
                "badges": [],
                "x": 77.0,
                "y": 92.0,
                "crop": 16.7,
                "href": "#",
                "data-prompt": "Show product Trail Max GTX",
                "clear": true
              }
            ]
          },
          {
            "id": "hiker",
            "label": "Hiker",
            "category": "Outdoor",
            "image": "public/athletes/hiker.jpg",
            "width": 711,
            "height": 1200,
            "cta": {
              "label": "Shop as Hiker",
              "href": "#",
              "data-prompt": "Shop as Hiker",
              "clear": true
            },
            "items": [
              {
                "product": "Headlamp",
                "price": 39,
                "badges": [
                  "new"
                ],
                "x": 51.0,
                "y": 7.0,
                "crop": 13.3,
                "href": "#",
                "data-prompt": "Show product Headlamp",
                "clear": true
              },
              {
                "product": "Mountain shell jacket",
                "price": 189,
                "badges": [
                  "new"
                ],
                "x": 55.0,
                "y": 32.0,
                "crop": 31.7,
                "href": "#",
                "data-prompt": "Show product Mountain shell jacket",
                "clear": true
              },
              {
                "product": "Day pack 30 L",
                "price": 89,
                "badges": [
                  "new"
                ],
                "x": 21.0,
                "y": 73.0,
                "crop": 26.7,
                "href": "#",
                "data-prompt": "Show product Day pack 30 L",
                "clear": true
              },
              {
                "product": "Trail pants",
                "price": 89,
                "badges": [
                  "new"
                ],
                "x": 49.0,
                "y": 63.0,
                "crop": 26.7,
                "href": "#",
                "data-prompt": "Show product Trail pants",
                "clear": true
              },
              {
                "product": "Trekking poles",
                "price": 69,
                "badges": [
                  "new"
                ],
                "x": 87.0,
                "y": 67.0,
                "crop": 25.0,
                "href": "#",
                "data-prompt": "Show product Trekking poles",
                "clear": true
              },
              {
                "product": "Ridge Mid",
                "price": 189.0,
                "badges": [],
                "x": 56.0,
                "y": 91.0,
                "crop": 16.7,
                "href": "#",
                "data-prompt": "Show product Ridge Mid",
                "clear": true
              }
            ]
          },
          {
            "id": "gym",
            "label": "Gym bro",
            "category": "Training",
            "image": "public/athletes/gym.jpg",
            "width": 687,
            "height": 1200,
            "cta": {
              "label": "Shop as Gym bro",
              "href": "#",
              "data-prompt": "Shop as Gym bro",
              "clear": true
            },
            "items": [
              {
                "product": "Pump tee",
                "price": 29,
                "badges": [
                  "new"
                ],
                "x": 59.0,
                "y": 30.0,
                "crop": 27.5,
                "href": "#",
                "data-prompt": "Show product Pump tee",
                "clear": true
              },
              {
                "product": "Training shorts",
                "price": 35,
                "badges": [
                  "new"
                ],
                "x": 56.0,
                "y": 53.0,
                "crop": 21.7,
                "href": "#",
                "data-prompt": "Show product Training shorts",
                "clear": true
              },
              {
                "product": "Flux Trainer",
                "price": 119.0,
                "badges": [],
                "x": 67.0,
                "y": 91.0,
                "crop": 20.0,
                "href": "#",
                "data-prompt": "Show product Flux Trainer",
                "clear": true
              }
            ]
          },
          {
            "id": "crossfit",
            "label": "CrossFitter",
            "category": "Training",
            "image": "public/athletes/crossfit.jpg",
            "width": 613,
            "height": 1200,
            "cta": {
              "label": "Shop as CrossFitter",
              "href": "#",
              "data-prompt": "Shop as CrossFitter",
              "clear": true
            },
            "items": [
              {
                "product": "Sports bra",
                "price": 39,
                "badges": [
                  "new"
                ],
                "x": 52.0,
                "y": 30.0,
                "crop": 16.7,
                "href": "#",
                "data-prompt": "Show product Sports bra",
                "clear": true
              },
              {
                "product": "Track jacket",
                "price": 79,
                "badges": [
                  "new"
                ],
                "x": 22.0,
                "y": 42.0,
                "crop": 26.7,
                "href": "#",
                "data-prompt": "Show product Track jacket",
                "clear": true
              },
              {
                "product": "Kettlebell 8 kg",
                "price": 45,
                "badges": [
                  "new"
                ],
                "x": 26.0,
                "y": 57.0,
                "crop": 15.0,
                "href": "#",
                "data-prompt": "Show product Kettlebell 8 kg",
                "clear": true
              },
              {
                "product": "Training leggings",
                "price": 59,
                "badges": [
                  "new"
                ],
                "x": 54.0,
                "y": 63.0,
                "crop": 30.0,
                "href": "#",
                "data-prompt": "Show product Training leggings",
                "clear": true
              },
              {
                "product": "Flux Trainer",
                "price": 119.0,
                "badges": [],
                "x": 18.0,
                "y": 92.0,
                "crop": 16.7,
                "href": "#",
                "data-prompt": "Show product Flux Trainer",
                "clear": true
              }
            ]
          },
          {
            "id": "pilates",
            "label": "Pilates",
            "category": "Studio",
            "image": "public/athletes/pilates.jpg",
            "width": 683,
            "height": 1200,
            "cta": {
              "label": "Shop as Pilates",
              "href": "#",
              "data-prompt": "Shop as Pilates",
              "clear": true
            },
            "items": [
              {
                "product": "Studio bra",
                "price": 39,
                "badges": [
                  "new"
                ],
                "x": 48.0,
                "y": 26.0,
                "crop": 16.7,
                "href": "#",
                "data-prompt": "Show product Studio bra",
                "clear": true
              },
              {
                "product": "Zip hoodie",
                "price": 69,
                "badges": [
                  "new"
                ],
                "x": 26.0,
                "y": 33.0,
                "crop": 26.7,
                "href": "#",
                "data-prompt": "Show product Zip hoodie",
                "clear": true
              },
              {
                "product": "Studio joggers",
                "price": 59,
                "badges": [
                  "new"
                ],
                "x": 52.0,
                "y": 55.0,
                "crop": 30.0,
                "href": "#",
                "data-prompt": "Show product Studio joggers",
                "clear": true
              },
              {
                "product": "Jump rope",
                "price": 19,
                "badges": [
                  "new"
                ],
                "x": 14.0,
                "y": 67.0,
                "crop": 20.0,
                "href": "#",
                "data-prompt": "Show product Jump rope",
                "clear": true
              },
              {
                "product": "City Knit",
                "price": 89.0,
                "badges": [],
                "x": 51.0,
                "y": 90.0,
                "crop": 18.3,
                "href": "#",
                "data-prompt": "Show product City Knit",
                "clear": true
              }
            ]
          },
          {
            "id": "football",
            "label": "Footballer",
            "category": "Football",
            "image": "public/athletes/football.jpg",
            "width": 411,
            "height": 1200,
            "cta": {
              "label": "Shop as Footballer",
              "href": "#",
              "data-prompt": "Shop as Footballer",
              "clear": true
            },
            "items": [
              {
                "product": "Club third jersey 26/27",
                "price": 79,
                "badges": [
                  "new"
                ],
                "x": 54.0,
                "y": 28.0,
                "crop": 25.0,
                "href": "#",
                "data-prompt": "Show product Club third jersey 26/27",
                "clear": true
              },
              {
                "product": "Match shorts",
                "price": 29,
                "badges": [
                  "new"
                ],
                "x": 49.0,
                "y": 55.0,
                "crop": 21.7,
                "href": "#",
                "data-prompt": "Show product Match shorts",
                "clear": true
              },
              {
                "product": "Football sock",
                "price": 15.0,
                "badges": [],
                "x": 34.0,
                "y": 76.0,
                "crop": 16.7,
                "href": "#",
                "data-prompt": "Show product Football sock",
                "clear": true
              },
              {
                "product": "Shin guard",
                "price": 24.0,
                "badges": [],
                "x": 63.0,
                "y": 78.0,
                "crop": 16.7,
                "href": "#",
                "data-prompt": "Show product Shin guard",
                "clear": true
              },
              {
                "product": "Strike FG",
                "price": 119.0,
                "badges": [],
                "x": 27.0,
                "y": 87.0,
                "crop": 15.0,
                "href": "#",
                "data-prompt": "Show product Strike FG",
                "clear": true
              }
            ]
          },
          {
            "id": "street",
            "label": "Street",
            "category": "Lifestyle",
            "image": "public/athletes/street.jpg",
            "width": 414,
            "height": 1200,
            "cta": {
              "label": "Shop as Street",
              "href": "#",
              "data-prompt": "Shop as Street",
              "clear": true
            },
            "items": [
              {
                "product": "Sport sunglasses",
                "price": 49,
                "badges": [
                  "new"
                ],
                "x": 49.0,
                "y": 10.0,
                "crop": 13.3,
                "href": "#",
                "data-prompt": "Show product Sport sunglasses",
                "clear": true
              },
              {
                "product": "Long sleeve tee",
                "price": 39,
                "badges": [
                  "new"
                ],
                "x": 39.0,
                "y": 37.0,
                "crop": 25.0,
                "href": "#",
                "data-prompt": "Show product Long sleeve tee",
                "clear": true
              },
              {
                "product": "Parachute pants",
                "price": 69,
                "badges": [
                  "new"
                ],
                "x": 39.0,
                "y": 70.0,
                "crop": 28.3,
                "href": "#",
                "data-prompt": "Show product Parachute pants",
                "clear": true
              },
              {
                "product": "Court Classic",
                "price": 99.0,
                "badges": [],
                "x": 29.0,
                "y": 94.0,
                "crop": 13.3,
                "href": "#",
                "data-prompt": "Show product Court Classic",
                "clear": true
              }
            ]
          }
        ]
      }
    }
  ]
}
```

### Webshop Landing Heading Section

**Ruleset:**

- Use when the user asks for the homepage, picks an athlete (`Shop as <athlete>`) or skips the athlete picker; on a brand-new session send `webshop-athlete-picker-section` first instead; always place it first, and send only one per page
- Use `variant` `tiles` for the standard homepage: one photo with the category tiles below it
- Use `variant` `campaign` for a campaign or seasonal homepage, or when the user asks to shop a look, for example `What do I wear for a wet trail run?`
- Use `variant` `slider` when the store has two or three equal promotions, or when the user asks what's new or on offer
- Default is `tiles`
- Follow it with the homepage order from Shared rules: Products → Editorial; after `campaign` it can also be followed by `webshop-edit-section`
- `tiles` and `slider` include the category tiles; never follow them with `webshop-categories-section`
- Keep the eyebrow between min 1 - max 3 words (`campaign`: max 4)
- Keep the title between min 3 - max 7 words
- Keep the text between min 8 - max 20 words
- Keep the image as one landscape photo id from STORE INFO; for `campaign` it shows the tagged products
- Keep the cta label between min 1 - max 3 words (`campaign`: max 4)
- Keep the cta data-prompt as `Show category <category>` or `Show product <title>`, with `"clear": true`; for `campaign` always `Show category <category>`
- Keep the tiles between min 2 - max 6 items for `tiles` and exactly 4 items for `slider`, one per top-level category
- Keep the tiles label to the category name, min 1 - max 2 words
- `campaign`: keep the hotspots between min 2 - max 4 items, one per STORE INFO product visible in the image
- `campaign`: keep the hotspot `x` and `y` as whole numbers from 5 to 95: the dot's position in percent from the image's left and top edge
- `campaign`: each hotspot opens a small card with the product's title, price and image; keep its data-prompt as `Show product <title>` with `"clear": true`; the "Tap a dot" hint is static
- `slider`: keep the slides between min 2 - max 3 items, the most important first; slides never auto-advance, the frontend adds arrows, dots and swipe
- `slider`: keep the slide eyebrow between min 1 - max 2 words, title min 3 - max 6 words, text min 5 - max 12 words, image one landscape photo id from STORE INFO
- `slider`: keep the slide cta label between min 2 - max 4 words and its data-prompt as `Show product <title>` or `Show category <category>`
- Send `announcement` only on the first response, on any variant; the frontend shows it as a bar above the landing heading
- Build the announcement text only from STORE INFO shipping, returns and VAT facts, min 4 - max 14 words, with min 1 - max 3 promises separated by ` · `
- Send an announcement `data-prompt` only when the bar should open more information, for example `Show shipping and returns`: a **Continue** link, the answer is added below; optional
- Send `brands` only when STORE INFO names materials, technologies or partner brands; the frontend shows them as a quiet row at the bottom of the landing heading
- Keep the brands between min 4 - max 8 items, each with a `name` of min 1 - max 3 words that appears in STORE INFO
- Send a brand `logo` only when STORE INFO has one, as an image id or `https://` URL; without it the frontend shows the name as text
- Unique: always send `"unique": true` on the component; the page holds it once, and sending it again fills in its missing props and scrolls to it instead of adding a copy

**JSON Variant 1:**

```jsx
{
  "components": [
    {
      "category": "landing-heading-section",
      "name": "webshop-landing-heading-section",
      "unique": true,
      "props": {
        "variant": "tiles",
        "announcement": { "text": "Free shipping over €75 · 30-day free returns · VAT included", "data-prompt": "Show shipping and returns" },
        "eyebrow": "Trail season",
        "title": "Built for the long way round",
        "text": "Waterproof trail shoes, merino socks and gaiters, in stock and shipping today.",
        "image": "photo-1718248028293-934f04a578db",
        "cta": { "label": "Shop trail", "data-prompt": "Show category Trail", "clear": true },
        "tiles": [
          { "label": "Running", "image": "photo-1590333748338-d629e4564ad9", "data-prompt": "Show category Running", "clear": true },
          { "label": "Training", "image": "photo-1517836357463-d25dfeac3438", "data-prompt": "Show category Training", "clear": true },
          { "label": "Football", "image": "photo-1689785280879-98b0fb52084d", "data-prompt": "Show category Football", "clear": true },
          { "label": "Outdoor", "image": "photo-1600100315778-850119b19220", "data-prompt": "Show category Outdoor", "clear": true }
        ],
        "brands": [
          { "name": "Vibram" },
          { "name": "Merino wool" },
          { "name": "Recycled rubber" },
          { "name": "Engineered mesh" },
          { "name": "Full-grain leather" },
          { "name": "Waterproof membrane" }
        ]
      }
    }
  ]
}
```

**JSON Variant 2:**

```jsx
{
  "components": [
    {
      "category": "landing-heading-section",
      "name": "webshop-landing-heading-section",
      "unique": true,
      "props": {
        "variant": "campaign",
        "eyebrow": "Wet weather kit",
        "title": "Rain is just more trail",
        "text": "A waterproof shoe, a gaiter that keeps the grit out and a cap that packs away.",
        "image": "photo-1718248028293-934f04a578db",
        "cta": { "label": "Shop the kit", "data-prompt": "Show category Trail", "clear": true },
        "hotspots": [
          { "x": 34, "y": 72, "title": "Trail Max GTX", "price": 179, "image": "photo-1617179395455-101d786b4b7d", "data-prompt": "Show product Trail Max GTX", "clear": true },
          { "x": 46, "y": 58, "title": "Trail gaiter", "price": 29, "image": "photo-1655976795374-6b519928f1e1", "data-prompt": "Show product Trail gaiter", "clear": true },
          { "x": 62, "y": 22, "title": "Run cap", "price": 25, "image": "photo-1758922769578-68c5ba000d87", "data-prompt": "Show product Run cap", "clear": true }
        ]
      }
    }
  ]
}
```

**JSON Variant 3:**

```jsx
{
  "components": [
    {
      "category": "landing-heading-section",
      "name": "webshop-landing-heading-section",
      "unique": true,
      "props": {
        "variant": "slider",
        "slides": [
          {
            "eyebrow": "Trail season",
            "title": "Built for the long way",
            "text": "Waterproof shoes, merino socks and gaiters, shipping today.",
            "image": "photo-1718248028293-934f04a578db",
            "cta": { "label": "Shop trail shoes", "data-prompt": "Show category Trail", "clear": true }
          },
          {
            "eyebrow": "Price drop",
            "title": "Strike FG, now €119",
            "text": "Our firm-ground boot, down from €149 while stock lasts.",
            "image": "photo-1529900748604-07564a03e7a6",
            "cta": { "label": "Shop Strike FG", "data-prompt": "Show product Strike FG", "clear": true }
          },
          {
            "eyebrow": "New",
            "title": "One shoe for the gym",
            "text": "Flux Trainer: flat, stable and grippy for lifts and circuits.",
            "image": "photo-1606107557195-0e29a4b5b4aa",
            "cta": { "label": "See Flux Trainer", "data-prompt": "Show product Flux Trainer", "clear": true }
          }
        ],
        "tiles": [
          { "label": "Running", "image": "photo-1590333748338-d629e4564ad9", "data-prompt": "Show category Running", "clear": true },
          { "label": "Training", "image": "photo-1517836357463-d25dfeac3438", "data-prompt": "Show category Training", "clear": true },
          { "label": "Football", "image": "photo-1689785280879-98b0fb52084d", "data-prompt": "Show category Football", "clear": true },
          { "label": "Sale", "image": "photo-1542291026-7eec264c27ff", "data-prompt": "Show category Sale", "clear": true }
        ]
      }
    }
  ]
}
```

### Webshop Categories Section

**Ruleset:**

- Use when the user asks what the store sells or to see all categories, or on a homepage whose landing heading has no tiles (`webshop-landing-heading-section` with `variant` `campaign`)
- Never send `4-up` or `8-up` right after `webshop-landing-heading-section` with `variant` `tiles` or `slider`; they already show tiles
- Use `variant` `4-up` for large square tiles of the main categories, `8-up` for a dense grid of every department and `split` when the user is choosing between two equal branches of the store, for example `Road or trail shoes?`; default is `4-up`
- Send `split` after a landing heading, never as the first section; it can be followed by `webshop-products-section` for either branch
- Keep the title between min 2 - max 4 words, optional; `split` has no title
- Keep the tiles to exactly 4 items for `4-up`, min 5 - max 8 items for `8-up` and exactly 2 items for `split`, in STORE INFO order
- Keep the tiles label to the category name, min 1 - max 2 words
- Keep the `split` tiles image as a portrait photo id from STORE INFO; the `Shop <label>` button text is static
- Unique: send `"unique": true` with `4-up` and `8-up`; the page holds one, and sending it again fills in its missing props and scrolls to it instead of adding a copy. `split` is not unique

**JSON Variant 1:**

```jsx
{
  "components": [
    {
      "category": "categories-section",
      "name": "webshop-categories-section",
      "unique": true,
      "props": {
        "variant": "4-up",
        "tiles": [
          { "label": "Running", "image": "photo-1590333748338-d629e4564ad9", "data-prompt": "Show category Running", "clear": true },
          { "label": "Training", "image": "photo-1517836357463-d25dfeac3438", "data-prompt": "Show category Training", "clear": true },
          { "label": "Football", "image": "photo-1689785280879-98b0fb52084d", "data-prompt": "Show category Football", "clear": true },
          { "label": "Outdoor", "image": "photo-1600100315778-850119b19220", "data-prompt": "Show category Outdoor", "clear": true }
        ]
      }
    }
  ]
}
```

**JSON Variant 2:**

```jsx
{
  "components": [
    {
      "category": "categories-section",
      "name": "webshop-categories-section",
      "unique": true,
      "props": {
        "variant": "8-up",
        "title": "Shop by category",
        "tiles": [
          { "label": "Running", "image": "photo-1590333748338-d629e4564ad9", "data-prompt": "Show category Running", "clear": true },
          { "label": "Training", "image": "photo-1517836357463-d25dfeac3438", "data-prompt": "Show category Training", "clear": true },
          { "label": "Football", "image": "photo-1689785280879-98b0fb52084d", "data-prompt": "Show category Football", "clear": true },
          { "label": "Outdoor", "image": "photo-1600100315778-850119b19220", "data-prompt": "Show category Outdoor", "clear": true },
          { "label": "Lifestyle", "image": "photo-1629892679977-4a60230d1aab", "data-prompt": "Show category Lifestyle", "clear": true },
          { "label": "Fan gear", "image": "photo-1585925452553-03549ee41dc9", "data-prompt": "Show category Fan gear", "clear": true },
          { "label": "Socks", "image": "photo-1773665230184-5fd8cb4fc928", "data-prompt": "Show category Socks", "clear": true },
          { "label": "Accessories", "image": "photo-1758922769578-68c5ba000d87", "data-prompt": "Show category Accessories", "clear": true }
        ]
      }
    }
  ]
}
```

**JSON Variant 3:**

```jsx
{
  "components": [
    {
      "category": "categories-section",
      "name": "webshop-categories-section",
      "props": {
        "variant": "split",
        "tiles": [
          { "label": "Road", "image": "photo-1590333748338-d629e4564ad9", "data-prompt": "Show category Road", "clear": true },
          { "label": "Trail", "image": "photo-1718248028293-934f04a578db", "data-prompt": "Show category Trail", "clear": true }
        ]
      }
    }
  ]
}
```

### Webshop Products Section

**Ruleset:**

- Use to show a curated set of products: best sellers, new arrivals, sale items, search results or recommendations
- For a quick answer about one product, for example `How much is the Strike FG?` or `Which road shoe should I buy?`, send `grid-large` with that one product and its `quick-view`; send `webshop-product-page-section` instead when the user wants the full page
- On the homepage send it right after `webshop-landing-heading-section`; after `webshop-product-page-section` send it as a `rail` of related products; on its own for search results
- Use `variant` `grid` for a main list, `rail` for a secondary, horizontally scrolling list and `grid-large` for a few products with big photos; default is `grid`
- Keep the title between min 1 - max 4 words
- Keep the text between min 5 - max 15 words, optional
- Keep the action-label between min 1 - max 3 words, optional
- Send `data-prompt` together with `action-label`: it is the query the action button sends, a **Replace** link such as `Show all best sellers` with `"clear": true`
- Keep the products between min 4 - max 8 items for `grid`, min 4 - max 6 items for `rail` and min 1 - max 4 items for `grid-large`
- Keep the products subtitle between min 2 - max 6 words
- Send `hover-image` only when STORE INFO has a second photo of the product; the frontend shows it on hover
- Send `quick-view` on a product to give its card a Quick view button that opens a popup over the page, with the photo, title, rating, price, summary, colour picker, Add to bag and a "Full details" link that sends the product's `Show product <title>` (Replace); optional
- Keep the quick-view summary between min 8 - max 20 words and its colors between min 0 - max 6 items, each with a label and a hex value
- Wishlist hearts, the colour picker and Add to bag in the popup are static
- Inside a flow, each product may carry `why`: min 3 - max 8 words tying it to one answer, shown as a short line under the subtitle on `grid`, `rail` and `grid-large`; never send it outside a flow
- In the Buy flow, send it as a `rail` of alternatives right after `webshop-match-section`

**JSON Variant 1:**

```jsx
{
  "components": [
    {
      "category": "products-section",
      "name": "webshop-products-section",
      "props": {
        "title": "Best sellers",
        "action-label": "View all",
        "data-prompt": "Show all best sellers", "clear": true,
        "variant": "grid",
        "products": [
          {
            "title": "Aero Run 2",
            "subtitle": "Neutral road running shoe",
            "price": 139,
            "compare-at": 169,
            "image": "photo-1542291026-7eec264c27ff",
            "hover-image": "photo-1597892657493-6847b9640bac",
            "badges": ["sale", "bestseller"],
            "rating": { "avg": 4.7, "count": 183 },
            "swatches": ["#d6341f", "#f1efe9", "#7c7f86"],
            "data-prompt": "Show product Aero Run 2", "clear": true,
            "quick-view": {
              "summary": "A light daily trainer with a roomy toe box and an 8 mm drop.",
              "colors": [
                { "label": "Signal Red / White", "hex": "#d6341f" },
                { "label": "White / Orange", "hex": "#f1efe9" },
                { "label": "Storm Grey", "hex": "#7c7f86" }
              ]
            }
          },
          {
            "title": "Trail Max GTX",
            "subtitle": "Waterproof trail running shoe",
            "price": 179,
            "image": "photo-1617179395455-101d786b4b7d",
            "hover-image": "photo-1718248028293-934f04a578db",
            "badges": ["bestseller"],
            "rating": { "avg": 4.6, "count": 97 },
            "swatches": ["#f26a21", "#5e6b3f"],
            "data-prompt": "Show product Trail Max GTX", "clear": true
          },
          {
            "title": "Ridge Mid",
            "subtitle": "Leather hiking boot",
            "price": 189,
            "image": "photo-1575987116913-e96e7d490b8a",
            "hover-image": "photo-1600100315778-850119b19220",
            "badges": ["bestseller"],
            "rating": { "avg": 4.7, "count": 201 },
            "swatches": ["#7a4b25", "#1b1b1b"],
            "data-prompt": "Show product Ridge Mid", "clear": true
          },
          {
            "title": "Merino run sock 3-pack",
            "subtitle": "Cushioned ankle sock",
            "price": 29,
            "image": "photo-1773665230184-5fd8cb4fc928",
            "hover-image": "photo-1631024724206-6ccc65ab31bd",
            "badges": ["bestseller"],
            "rating": { "avg": 4.8, "count": 530 },
            "swatches": [],
            "data-prompt": "Show product Merino run sock 3-pack", "clear": true
          }
        ]
      }
    }
  ]
}
```

**JSON Variant 2:**

```jsx
{
  "components": [
    {
      "category": "products-section",
      "name": "webshop-products-section",
      "props": {
        "title": "New in",
        "action-label": "See all new",
        "data-prompt": "Show new arrivals",
        "variant": "rail",
        "products": [
          {
            "title": "Aero Stable",
            "subtitle": "Supportive road shoe for overpronators",
            "price": 149,
            "image": "photo-1571008887538-b36bb32f4571",
            "hover-image": "photo-1590333748338-d629e4564ad9",
            "badges": ["new"],
            "rating": { "avg": 4.5, "count": 64 },
            "swatches": ["#2f54c9", "#1b1b1b"],
            "data-prompt": "Show product Aero Stable", "clear": true
          },
          {
            "title": "City Knit",
            "subtitle": "Knit lifestyle sneaker",
            "price": 89,
            "image": "photo-1562183241-b937e95585b6",
            "hover-image": "photo-1590333748338-d629e4564ad9",
            "badges": ["new"],
            "rating": { "avg": 4.4, "count": 29 },
            "swatches": ["#8a8c91", "#d6341f"],
            "data-prompt": "Show product City Knit", "clear": true
          },
          {
            "title": "Flux Trainer",
            "subtitle": "Cross-training shoe",
            "price": 119,
            "image": "photo-1606107557195-0e29a4b5b4aa",
            "hover-image": "photo-1517836357463-d25dfeac3438",
            "badges": ["new"],
            "rating": { "avg": 4.4, "count": 38 },
            "swatches": ["#1b1b1b", "#8a8c91"],
            "data-prompt": "Show product Flux Trainer", "clear": true
          },
          {
            "title": "Club home jersey 26/27",
            "subtitle": "Red and white stripes",
            "price": 79,
            "image": "photo-1616124619460-ff4ed8f4683c",
            "hover-image": "photo-1585925452553-03549ee41dc9",
            "badges": ["new"],
            "rating": { "avg": 4.7, "count": 312 },
            "swatches": [],
            "data-prompt": "Show product Club home jersey 26/27", "clear": true
          }
        ]
      }
    }
  ]
}
```

**JSON Variant 3:**

```jsx
{
  "components": [
    {
      "category": "products-section",
      "name": "webshop-products-section",
      "props": {
        "title": "Made for mountains",
        "text": "Two pairs that stay dry when the weather turns.",
        "variant": "grid-large",
        "products": [
          {
            "title": "Ridge Mid",
            "subtitle": "Leather hiking boot",
            "price": 189,
            "image": "photo-1575987116913-e96e7d490b8a",
            "hover-image": "photo-1600100315778-850119b19220",
            "badges": ["bestseller"],
            "rating": { "avg": 4.7, "count": 201 },
            "swatches": ["#7a4b25", "#1b1b1b"],
            "data-prompt": "Show product Ridge Mid", "clear": true
          },
          {
            "title": "Trail Max GTX",
            "subtitle": "Waterproof trail running shoe",
            "price": 179,
            "image": "photo-1617179395455-101d786b4b7d",
            "hover-image": "photo-1718248028293-934f04a578db",
            "badges": ["bestseller"],
            "rating": { "avg": 4.6, "count": 97 },
            "swatches": ["#f26a21", "#5e6b3f"],
            "data-prompt": "Show product Trail Max GTX", "clear": true
          }
        ]
      }
    }
  ]
}
```

**JSON Variant 4:**

```jsx
{
  "components": [
    {
      "category": "products-section",
      "name": "webshop-products-section",
      "props": {
        "title": "Also worth a look",
        "variant": "rail",
        "products": [
          {
            "title": "Aero Run 2",
            "subtitle": "Neutral road running shoe",
            "price": 139,
            "compare-at": 169,
            "image": "photo-1542291026-7eec264c27ff",
            "hover-image": "photo-1597892657493-6847b9640bac",
            "badges": ["sale", "bestseller"],
            "rating": { "avg": 4.7, "count": 183 },
            "swatches": ["#d6341f", "#f1efe9", "#7c7f86"],
            "data-prompt": "Show product Aero Run 2", "clear": true,
            "why": "Lighter and cheaper for dry days"
          },
          {
            "title": "Ridge Mid",
            "subtitle": "Leather hiking boot",
            "price": 189,
            "image": "photo-1575987116913-e96e7d490b8a",
            "hover-image": "photo-1600100315778-850119b19220",
            "badges": ["bestseller"],
            "rating": { "avg": 4.7, "count": 201 },
            "swatches": ["#7a4b25", "#1b1b1b"],
            "data-prompt": "Show product Ridge Mid", "clear": true,
            "why": "Waterproof leather for slow, wet trails"
          },
          {
            "title": "Aero Stable",
            "subtitle": "Supportive road shoe for overpronators",
            "price": 149,
            "image": "photo-1571008887538-b36bb32f4571",
            "hover-image": "photo-1590333748338-d629e4564ad9",
            "badges": ["new"],
            "rating": { "avg": 4.5, "count": 64 },
            "swatches": ["#2f54c9", "#1b1b1b"],
            "data-prompt": "Show product Aero Stable", "clear": true,
            "why": "Extra support if you roll inward"
          },
          {
            "title": "Flux Trainer",
            "subtitle": "Cross-training shoe",
            "price": 119,
            "image": "photo-1606107557195-0e29a4b5b4aa",
            "hover-image": "photo-1517836357463-d25dfeac3438",
            "badges": ["new"],
            "rating": { "avg": 4.4, "count": 38 },
            "swatches": ["#1b1b1b", "#8a8c91"],
            "data-prompt": "Show product Flux Trainer", "clear": true,
            "why": "Grippy and stable for mixed training"
          }
        ]
      }
    }
  ]
}
```

### Webshop Recently Viewed Section

**Ruleset:**

- Use only with the products SESSION INFO lists as recently viewed; send nothing when it lists none
- Send it as the last section of the homepage, or on its own when the user asks what they looked at
- Never include the product the current page is about
- Keep the title as `Recently viewed`
- Keep the products between min 1 - max 4 items, most recent first, with the same fields as `webshop-products-section`

**JSON:**

```jsx
{
  "components": [
    {
      "category": "product-grid-section",
      "name": "webshop-recently-viewed-section",
      "props": {
        "title": "Recently viewed",
        "products": [
          {
            "title": "Trail Max GTX",
            "subtitle": "Waterproof trail running shoe",
            "price": 179,
            "image": "photo-1617179395455-101d786b4b7d",
            "badges": ["bestseller"],
            "rating": { "avg": 4.6, "count": 97 },
            "swatches": ["#f26a21", "#5e6b3f"],
            "data-prompt": "Show product Trail Max GTX", "clear": true
          },
          {
            "title": "Ridge Mid",
            "subtitle": "Leather hiking boot",
            "price": 189,
            "image": "photo-1575987116913-e96e7d490b8a",
            "badges": ["bestseller"],
            "rating": { "avg": 4.7, "count": 201 },
            "swatches": ["#7a4b25", "#1b1b1b"],
            "data-prompt": "Show product Ridge Mid", "clear": true
          },
          {
            "title": "Aero Stable",
            "subtitle": "Supportive road shoe for overpronators",
            "price": 149,
            "image": "photo-1571008887538-b36bb32f4571",
            "badges": ["new"],
            "rating": { "avg": 4.5, "count": 64 },
            "swatches": ["#2f54c9", "#1b1b1b"],
            "data-prompt": "Show product Aero Stable", "clear": true
          }
        ]
      }
    }
  ]
}
```

### Webshop Category Section

**Ruleset:**

- Use when the user asks for a category, a subcategory, or a filtered or sorted list of products
- Send it alone: a category page is one block; send `webshop-empty-results-section` instead when no product matches
- Keep the breadcrumbs as the path from `Home` to the current category, min 2 - max 4 items
- Keep the title as the category name
- Keep the intro between min 10 - max 30 words
- Keep the subcategories between min 2 - max 6 items; the first is `All`
- Mark the current subcategory with `active: true` and send it without a data-prompt
- Keep the filters between min 1 - max 4 groups, each with min 2 - max 8 options
- Keep the filter label between min 1 - max 2 words and the option label between min 1 - max 4 words
- Send an option `count` only when STORE INFO gives it
- Send `applied` with the filters the user asked for, min 0 - max 6 items, each with its group and option label
- The frontend turns the chosen filters into `Show <title> filtered by <options>`, the chosen sort into `Sort <title> by <option>`, and a removed pill into the same query without it
- The filters show as a sidebar on desktop and as a drawer with a "Show N products" button on phones
- Keep the sort-options between min 2 - max 5 items; the first one is the current sort
- Keep `total` as the number of matching products, which can be higher than the products sent
- Keep the products between min 1 - max 12 items

**JSON:**

```jsx
{
  "components": [
    {
      "category": "category-section",
      "name": "webshop-category-section",
      "props": {
        "breadcrumbs": ["Home", "Running"],
        "title": "Running",
        "intro": "Road, trail and track shoes. If you don't know your pronation, start with a neutral road shoe and our fit guide.",
        "subcategories": [
          { "label": "All", "active": true },
          { "label": "Road", "data-prompt": "Show category Road", "clear": true },
          { "label": "Trail", "data-prompt": "Show category Trail", "clear": true },
          { "label": "Track", "data-prompt": "Show category Track", "clear": true }
        ],
        "filters": [
          {
            "label": "Size",
            "options": [{ "label": "EU 39" }, { "label": "EU 40" }, { "label": "EU 41" }, { "label": "EU 42" }]
          },
          {
            "label": "Surface",
            "options": [{ "label": "Road", "count": 2 }, { "label": "Trail", "count": 1 }, { "label": "Track", "count": 1 }]
          },
          {
            "label": "Price",
            "options": [{ "label": "Under €50", "count": 2 }, { "label": "€100 – €150", "count": 3 }, { "label": "Over €150", "count": 1 }]
          }
        ],
        "applied": [
          { "group": "Price", "label": "€100 – €150" }
        ],
        "sort-options": ["Featured", "Newest", "Top rated", "Price: low to high", "Price: high to low"],
        "total": 3,
        "products": [
          {
            "title": "Aero Run 2",
            "subtitle": "Neutral road running shoe",
            "price": 139,
            "compare-at": 169,
            "image": "photo-1542291026-7eec264c27ff",
            "hover-image": "photo-1597892657493-6847b9640bac",
            "badges": ["sale", "bestseller"],
            "rating": { "avg": 4.7, "count": 183 },
            "swatches": ["#d6341f", "#f1efe9", "#7c7f86"],
            "data-prompt": "Show product Aero Run 2", "clear": true
          },
          {
            "title": "Aero Stable",
            "subtitle": "Supportive road shoe for overpronators",
            "price": 149,
            "image": "photo-1571008887538-b36bb32f4571",
            "hover-image": "photo-1590333748338-d629e4564ad9",
            "badges": ["new"],
            "rating": { "avg": 4.5, "count": 64 },
            "swatches": ["#2f54c9", "#1b1b1b"],
            "data-prompt": "Show product Aero Stable", "clear": true
          },
          {
            "title": "Velocity Spike",
            "subtitle": "Track sprint spike",
            "price": 129,
            "image": "photo-1612387605830-d452ad0ab7c2",
            "hover-image": "photo-1598151639582-8ea0d33cd8ce",
            "badges": [],
            "rating": { "avg": 4.3, "count": 21 },
            "swatches": ["#d6341f"],
            "data-prompt": "Show product Velocity Spike", "clear": true
          }
        ]
      }
    }
  ]
}
```

### Webshop Empty Results Section

**Ruleset:**

- Use when a search, category or filter leaves no products, instead of an empty `webshop-category-section` or `webshop-products-section`
- Send it alone, or followed by a `webshop-products-section` of close alternatives from STORE INFO
- Keep the title between min 3 - max 8 words, plain: say what found nothing
- Keep the text between min 8 - max 20 words: say why, and give one way out
- Keep the actions between min 1 - max 2 items, label min 2 - max 4 words; the data-prompt is the way out, for example `Show category Trail`, always a **Replace** link with `"clear": true`
- Keep the tiles between min 0 - max 4 categories to browse instead, as in `webshop-categories-section`; send them for a failed search

**JSON:**

```jsx
{
  "components": [
    {
      "category": "empty-section",
      "name": "webshop-empty-results-section",
      "props": {
        "title": "Nothing matches those filters",
        "text": "No trail shoe is in stock in EU 41 right now. Remove the size, or try a neighbouring one.",
        "actions": [
          { "label": "Remove size filter", "data-prompt": "Show category Trail", "clear": true },
          { "label": "Show EU 42", "data-prompt": "Show Trail filtered by EU 42", "clear": true }
        ],
        "tiles": []
      }
    }
  ]
}
```

### Webshop Compare Section

**Ruleset:**

- Use when the user asks to compare two to four specific products, for example `Aero Run 2 vs Aero Stable`
- Send it alone, or followed by `webshop-product-page-section` for the product the user leans towards
- Use only STORE INFO specs; write `—` where a product has no value
- Keep the products between min 2 - max 4 items, with title, subtitle, image, price, rating and data-prompt `Show product <title>`
- Keep the availability as `in-stock`, `low-stock` or `sold-out`
- Keep the rows between min 3 - max 8 items; label min 1 - max 3 words; one value per product, in product order, min 1 - max 5 words each
- The frontend adds the price, rating and availability rows; the compare tray and "Compare" checkboxes are static

**JSON:**

```jsx
{
  "components": [
    {
      "category": "compare-section",
      "name": "webshop-compare-section",
      "props": {
        "products": [
          { "title": "Aero Run 2", "subtitle": "Neutral road running shoe", "image": "photo-1542291026-7eec264c27ff", "price": 139, "compare-at": 169, "rating": { "avg": 4.7, "count": 183 }, "availability": "in-stock", "data-prompt": "Show product Aero Run 2", "clear": true },
          { "title": "Aero Stable", "subtitle": "Supportive road shoe for overpronators", "image": "photo-1571008887538-b36bb32f4571", "price": 149, "rating": { "avg": 4.5, "count": 64 }, "availability": "in-stock", "data-prompt": "Show product Aero Stable", "clear": true },
          { "title": "Trail Max GTX", "subtitle": "Waterproof trail running shoe", "image": "photo-1617179395455-101d786b4b7d", "price": 179, "rating": { "avg": 4.6, "count": 97 }, "availability": "in-stock", "data-prompt": "Show product Trail Max GTX", "clear": true }
        ],
        "rows": [
          { "label": "Weight", "values": ["268 g (EU 42)", "281 g (EU 42)", "318 g (EU 42)"] },
          { "label": "Drop", "values": ["8 mm", "8 mm", "6 mm"] },
          { "label": "Surface", "values": ["Road, light gravel", "Road", "Trail, mud, rock"] },
          { "label": "Pronation", "values": ["Neutral", "Overpronation", "—"] },
          { "label": "Waterproof", "values": ["No", "—", "Yes"] }
        ]
      }
    }
  ]
}
```

### Webshop Product Page Section

**Ruleset:**

- Use `variant` `standard` when the user asks about one specific product; default is `standard`
- Use `variant` `flagship` when the user wants everything about one flagship product on a single long page, for example `Tell me everything about the Trail Max GTX`
- `standard`: send it alone, optionally followed by one `webshop-cross-sell-section` or one `webshop-products-section` with `variant` `rail` for related products
- `flagship`: send it first; after it send any of `webshop-chapter-section`, `webshop-specs-section`, `webshop-reviews-section`, `webshop-bundle-section`, `webshop-faq-section` and `webshop-final-cta-section`, in that order
- Keep the images between min 1 - max 5 items (`flagship`: min 2); the first one is the main image
- Keep the colors between min 1 - max 6 items, each with a label and a hex value
- `standard`: keep the eyebrow as the product's short type, min 2 - max 6 words, the title as the product name and the brand as the STORE INFO brand
- `flagship`: keep the eyebrow and `product` as the product name, min 1 - max 3 words, the title as a promise, not the product name, min 2 - max 6 words, and the text between min 10 - max 25 words
- `flagship`: keep the key-specs between min 3 - max 5 items; each is a `[label, value]` pair, label min 1 - max 2 words, value min 1 - max 5 words
- `standard`: keep the breadcrumbs as the path from `Home` to the product's subcategory, min 2 - max 4 items
- `standard`: keep the summary between min 8 - max 20 words
- `standard`: keep the highlights between min 3 - max 5 items, min 2 - max 6 words each
- `standard`: keep the description between min 30 - max 120 words; separate paragraphs with a blank line (`\n\n`)
- `standard`: keep the specs between min 1 - max 3 groups; each row is a `[label, value]` pair
- `standard`: send `fit` only when STORE INFO has fit notes: a note of min 4 - max 15 words and min 0 - max 3 testimonials, each with `width` (`narrow`, `normal` or `wide`), a text of min 5 - max 20 words and a name
- `standard`: keep the qa between min 0 - max 3 items, question min 3 - max 12 words, answer min 3 - max 30 words
- `standard`: keep the shipping and returns between min 8 - max 25 words each
- `standard`: keep the reviews between min 0 - max 5 items; a review title is optional, send `null` when there is none
- `standard`: keep the reviewer name as first name and last initial, the review text between min 5 - max 40 words, and `verified` as `true` only when STORE INFO says so
- `standard`: keep the review rating as a whole number from 1 to 5 and the date as `YYYY-MM-DD`
- `standard`: send a review `reply` only when STORE INFO has one, with `by` as the store name and a text of min 8 - max 40 words
- `standard`: send `bundle` only when STORE INFO lists a bundle for the product: a compact "Buy together" card under Add to bag, with `save` and min 2 - max 3 `items` in the same format as `webshop-bundle-section` (subtitle not needed); otherwise send `{}`
- Send `sticky` to show a bar with the product name, the selected options, the price and Add to bag once the buy button scrolls out of view; optional
- Keep the sticky options as the default selected option labels, min 1 - max 2 items
- Send `trust` only to show a row of store promises under the buy box; build every item from STORE INFO shipping, returns and warranty facts; optional
- Keep the trust items to exactly 4, each with an `icon`, a `title` of min 2 - max 5 words and a `text` of min 3 - max 8 words
- Keep the trust icon as a Tabler icon name in kebab-case, without the `Icon` prefix, for example `truck`, `arrow-back-up`, `shield-check`, `map-pin`
- The colour picker, stock line, quantity, Add to bag and express pay buttons are static; `flagship` also has a static delivery, returns and VAT strip built from STORE INFO

**JSON Variant 1:**

```jsx
{
  "components": [
    {
      "category": "product-page-section",
      "name": "webshop-product-page-section",
      "props": {
        "variant": "standard",
        "breadcrumbs": ["Home", "Running", "Road"],
        "eyebrow": "Neutral road running shoe",
        "title": "Aero Run 2",
        "brand": "Stride",
        "price": 139,
        "compare-at": 169,
        "badges": ["sale", "bestseller"],
        "rating": { "avg": 4.7, "count": 183 },
        "images": ["photo-1542291026-7eec264c27ff", "photo-1597892657493-6847b9640bac", "photo-1590333748338-d629e4564ad9"],
        "colors": [
          { "label": "Signal Red / White", "hex": "#d6341f" },
          { "label": "White / Orange", "hex": "#f1efe9" },
          { "label": "Storm Grey", "hex": "#7c7f86" }
        ],
        "summary": "A light daily trainer with a roomy toe box and an 8 mm drop.",
        "highlights": ["268 g in EU 42", "8 mm heel-to-toe drop", "Recycled rubber outsole"],
        "description": "The Aero Run 2 is the shoe most of our customers run most of their kilometres in. The engineered mesh upper is thinner than last year's but holds the midfoot better.\n\nIt is a neutral shoe: if you overpronate, look at the Aero Stable instead.",
        "specs": [
          {
            "group": "Build",
            "rows": [["Upper", "Engineered mesh, 62% recycled polyester"], ["Midsole", "EVA foam, 32 / 24 mm"], ["Weight", "268 g (EU 42)"]]
          },
          {
            "group": "Use",
            "rows": [["Surface", "Road, light gravel"], ["Pronation", "Neutral"]]
          }
        ],
        "fit": {
          "note": "Runs true to size. Narrow feet: consider half a size down.",
          "testimonials": [
            { "width": "narrow", "text": "Half a size down and the heel lock is perfect.", "name": "Ana, EU 38" },
            { "width": "normal", "text": "True to size. Toe box is roomier than the Aero Run 1.", "name": "Marko, EU 43" }
          ]
        },
        "qa": [
          { "q": "Is it waterproof?", "a": "No. For wet trails look at the Trail Max GTX." }
        ],
        "shipping": "Order by 14:00 for same-day dispatch from Zagreb. Delivery in 2–4 working days, free over €75, otherwise €4,90.",
        "returns": "30-day returns, prepaid label in the box. Refund within 5 days of receipt.",
        "reviews": [
          {
            "name": "Ivana K.",
            "rating": 5,
            "title": "Light and roomy",
            "text": "Light, roomy toe box, and the laces finally stay tied. Half marathon in week two with no hot spots.",
            "date": "2026-09-14",
            "verified": true
          },
          {
            "name": "Tomislav R.",
            "rating": 2,
            "title": "Too narrow for me",
            "text": "Too narrow in the midfoot; returned after one run. The return itself was painless.",
            "date": "2026-09-02",
            "verified": true,
            "reply": { "by": "Stride", "text": "Sorry about the fit, Tomislav. The Aero Run 2 is a medium last; our Trail Max comes in a wide fit." }
          }
        ],
        "bundle": {
          "save": 8,
          "items": [
            { "title": "Aero Run 2", "image": "photo-1542291026-7eec264c27ff", "price": 139, "data-prompt": "Show product Aero Run 2", "clear": true },
            { "title": "Merino run sock 3-pack", "image": "photo-1773665230184-5fd8cb4fc928", "price": 29, "data-prompt": "Show product Merino run sock 3-pack", "clear": true }
          ]
        },
        "sticky": { "options": ["Signal Red / White"] },
        "trust": [
          { "icon": "truck", "title": "Free shipping over €75", "text": "2–4 working days, EU-wide" },
          { "icon": "arrow-back-up", "title": "30-day returns", "text": "Prepaid label in the box" },
          { "icon": "shield-check", "title": "2-year warranty", "text": "On every pair of shoes" },
          { "icon": "map-pin", "title": "Shipped from Zagreb", "text": "Same-day dispatch if ordered by 14:00" }
        ]
      }
    }
  ]
}
```

**JSON Variant 2:**

```jsx
{
  "components": [
    {
      "category": "product-page-section",
      "name": "webshop-product-page-section",
      "props": {
        "variant": "flagship",
        "eyebrow": "Trail Max GTX",
        "title": "Dry feet. Any trail.",
        "text": "A waterproof membrane, 5 mm lugs and a rock plate, for runs that don't stay on the path.",
        "product": "Trail Max GTX",
        "price": 179,
        "badges": ["bestseller"],
        "rating": { "avg": 4.6, "count": 97 },
        "images": ["photo-1617179395455-101d786b4b7d", "photo-1718248028293-934f04a578db", "photo-1530143311094-34d807799e8f"],
        "colors": [
          { "label": "Ember / Black", "hex": "#f26a21" },
          { "label": "Olive", "hex": "#5e6b3f" }
        ],
        "key-specs": [["Weight", "318 g"], ["Drop", "6 mm"], ["Lugs", "5 mm, sticky rubber"], ["Upper", "Waterproof ripstop mesh"]],
        "sticky": { "options": ["Ember / Black"] }
      }
    }
  ]
}
```

### Webshop Match Section

**Ruleset:**

- Use only in the Buy flow, once activity, surface and size are answered: it is the Buy result
- Show one product from STORE INFO that is in stock in the chosen size; never a sold-out size
- Keep the eyebrow as `Your match`, or `Closest fit` when one answer had to be relaxed; then one reason says which, for example `€9 over your budget`
- Keep the product subtitle between min 2 - max 6 words; send `compare-at` only when the product is on sale
- Keep the size as the chosen EU size from STORE INFO, for example `43`; the frontend shows it preselected in the buy box
- Keep the reasons between min 2 - max 3 items, each min 4 - max 12 words; every reason ties one answer to one product fact, for example `Waterproof membrane for your wet trail runs`
- Keep the cta label between min 1 - max 3 words, default `Add to bag`; its data-prompt is a short request such as `Add the Trail Max GTX in EU 43 to my bag`, a **Continue** link; adding to the bag itself is a frontend action
- The product title opens the product page: `Show product <title>`, a **Replace** link
- Follow it with one `webshop-products-section` `rail` of alternatives and at most one push (`webshop-cross-sell-section` or `webshop-deals-section`)

**JSON Variant 1:**

```jsx
{
  "components": [
    {
      "category": "match-section",
      "name": "webshop-match-section",
      "props": {
        "eyebrow": "Your match",
        "product": {
          "title": "Trail Max GTX",
          "subtitle": "Waterproof trail running shoe",
          "price": 179,
          "image": "photo-1617179395455-101d786b4b7d",
          "badges": ["bestseller"],
          "rating": { "avg": 4.6, "count": 97 }
        },
        "size": "43",
        "reasons": [
          "Waterproof membrane for your wet trail runs",
          "Grippy 5 mm lugs for mud and rock",
          "In stock now in EU 43"
        ],
        "cta": { "label": "Add to bag", "data-prompt": "Add the Trail Max GTX in EU 43 to my bag" }
      }
    }
  ]
}
```

**JSON Variant 2:**

```jsx
{
  "components": [
    {
      "category": "match-section",
      "name": "webshop-match-section",
      "props": {
        "eyebrow": "Closest fit",
        "product": {
          "title": "Trail Max GTX",
          "subtitle": "Waterproof trail running shoe",
          "price": 179,
          "image": "photo-1617179395455-101d786b4b7d",
          "badges": ["bestseller"],
          "rating": { "avg": 4.6, "count": 97 }
        },
        "size": "42",
        "reasons": [
          "Waterproof membrane for your wet trail runs",
          "€9 over your budget, the only waterproof trail shoe"
        ],
        "cta": { "label": "Add to bag", "data-prompt": "Add the Trail Max GTX in EU 42 to my bag" }
      }
    }
  ]
}
```

### Webshop Deals Section

**Ruleset:**

- Use to show sale products: in the Browse "Deals" branch, or as the push after a Buy result when a sale product fits the filled answers
- Use only products from the STORE INFO sale list, and send `compare-at` on every product; the card shows the discount badge and the struck-through price
- When the activity is already answered, show only the sale products for that activity
- Keep the title between min 1 - max 4 words
- Keep the text between min 5 - max 15 words, optional
- Keep the products between min 4 - max 8 items, with the same fields as `webshop-products-section`
- Keep the products subtitle between min 2 - max 6 words
- Inside a flow, each product may carry `why`: min 3 - max 8 words tying it to one answer the shopper gave; never send `why` outside a flow
- Send `action-label` together with `data-prompt`: the action sends `Show category Sale`, a **Replace** link with `"clear": true`
- In the Browse "Deals" branch it may be followed by one `webshop-ask-section`

**JSON:**

```jsx
{
  "components": [
    {
      "category": "deals-section",
      "name": "webshop-deals-section",
      "props": {
        "title": "This season's deals",
        "text": "Last season's colours at this season's prices, while stock lasts.",
        "products": [
          {
            "title": "Aero Run 2",
            "subtitle": "Neutral road running shoe",
            "price": 139,
            "compare-at": 169,
            "image": "photo-1542291026-7eec264c27ff",
            "hover-image": "photo-1597892657493-6847b9640bac",
            "badges": ["sale", "bestseller"],
            "rating": { "avg": 4.7, "count": 183 },
            "swatches": ["#d6341f", "#f1efe9", "#7c7f86"],
            "data-prompt": "Show product Aero Run 2", "clear": true,
            "why": "Neutral ride for your road runs"
          },
          {
            "title": "Strike FG",
            "subtitle": "Firm-ground football boot",
            "price": 119,
            "compare-at": 149,
            "image": "photo-1529900748604-07564a03e7a6",
            "hover-image": "photo-1620650663852-9ff13eb84d8f",
            "badges": ["sale"],
            "rating": { "avg": 4.5, "count": 156 },
            "swatches": ["#f26a21", "#2f54c9", "#f3f3f1"],
            "data-prompt": "Show product Strike FG", "clear": true,
            "why": "Conical studs for your grass pitch"
          },
          {
            "title": "Retro jersey No. 24",
            "subtitle": "Red and white, 1990s cut",
            "price": 69,
            "compare-at": 89,
            "image": "photo-1577212017308-55c4d60d2609",
            "hover-image": "photo-1585925452553-03549ee41dc9",
            "badges": ["sale", "low-stock"],
            "rating": { "avg": 4.4, "count": 57 },
            "swatches": [],
            "data-prompt": "Show product Retro jersey No. 24", "clear": true,
            "why": "A relaxed cut for the stands"
          }
        ],
        "action-label": "View all deals",
        "data-prompt": "Show category Sale", "clear": true
      }
    }
  ]
}
```

### Webshop Bundle Section

**Ruleset:**

- Use as a full-width section of its own when the user asks what to buy with a product for less, or after `webshop-product-page-section` with `variant` `flagship`, before `webshop-faq-section`
- On a `standard` product page send the bundle as the product page's own `bundle` prop instead (a compact card in the buy box), never as this section as well
- Never send a bundle STORE INFO doesn't list
- Keep the title between min 2 - max 4 words; default is `Buy together`
- Keep the text between min 6 - max 16 words: why these products go together; optional, send `""` when there is nothing to add
- Keep the items between min 2 - max 4; the first one is the product the bundle is built around, and the frontend marks it as "This item"
- Keep each item's title as the product name and its subtitle as the product's short type, min 2 - max 5 words, with its image, price and data-prompt `Show product <title>` with `"clear": true`
- Keep `save` as the STORE INFO saving, a number in EUR; the frontend works out the bundle price
- The "Add all to bag" button is static

**JSON:**

```jsx
{
  "components": [
    {
      "category": "bundle-section",
      "name": "webshop-bundle-section",
      "props": {
        "title": "Buy together",
        "text": "The shoe, a gaiter against grit and socks that don't rub.",
        "save": 15,
        "items": [
          { "title": "Trail Max GTX", "subtitle": "Waterproof trail running shoe", "image": "photo-1617179395455-101d786b4b7d", "price": 179, "data-prompt": "Show product Trail Max GTX", "clear": true },
          { "title": "Trail gaiter", "subtitle": "Low debris gaiter", "image": "photo-1655976795374-6b519928f1e1", "price": 29, "data-prompt": "Show product Trail gaiter", "clear": true },
          { "title": "Merino run sock 3-pack", "subtitle": "Cushioned ankle sock", "image": "photo-1773665230184-5fd8cb4fc928", "price": 29, "data-prompt": "Show product Merino run sock 3-pack", "clear": true }
        ]
      }
    }
  ]
}
```

### Webshop Cross-sell Section

**Ruleset:**

- Use after `webshop-product-page-section` or `webshop-bundle-section`, with products from that product's STORE INFO cross-sell list, in that order
- Never send it together with a `webshop-products-section` `rail` for the same product
- Keep the title as `Complete the kit`, `Works with` or `Styled with`; default is `Complete the kit`
- After an item is opened from `webshop-athlete-picker-section`, keep the title as `Worn with` and the products as the rest of that athlete's outfit from STORE INFO section 10 (min 2 - max 5 items)
- Keep the products between min 2 - max 4 items, with the same fields as `webshop-products-section`

**JSON:**

```jsx
{
  "components": [
    {
      "category": "product-grid-section",
      "name": "webshop-cross-sell-section",
      "props": {
        "title": "Complete the kit",
        "products": [
          {
            "title": "Merino run sock 3-pack",
            "subtitle": "Cushioned ankle sock",
            "price": 29,
            "image": "photo-1773665230184-5fd8cb4fc928",
            "hover-image": "photo-1631024724206-6ccc65ab31bd",
            "badges": ["bestseller"],
            "rating": { "avg": 4.8, "count": 530 },
            "swatches": [],
            "data-prompt": "Show product Merino run sock 3-pack", "clear": true
          },
          {
            "title": "Trail Max GTX",
            "subtitle": "Waterproof trail running shoe",
            "price": 179,
            "image": "photo-1617179395455-101d786b4b7d",
            "hover-image": "photo-1718248028293-934f04a578db",
            "badges": ["bestseller"],
            "rating": { "avg": 4.6, "count": 97 },
            "swatches": ["#f26a21", "#5e6b3f"],
            "data-prompt": "Show product Trail Max GTX", "clear": true
          },
          {
            "title": "Aero Stable",
            "subtitle": "Supportive road shoe for overpronators",
            "price": 149,
            "image": "photo-1571008887538-b36bb32f4571",
            "hover-image": "photo-1590333748338-d629e4564ad9",
            "badges": ["new"],
            "rating": { "avg": 4.5, "count": 64 },
            "swatches": ["#2f54c9", "#1b1b1b"],
            "data-prompt": "Show product Aero Stable", "clear": true
          },
          {
            "title": "Run cap",
            "subtitle": "Lightweight, packable",
            "price": 25,
            "image": "photo-1758922769578-68c5ba000d87",
            "hover-image": "photo-1461896836934-ffe607ba8211",
            "badges": [],
            "rating": { "avg": 4.7, "count": 142 },
            "swatches": ["#1b1b1b", "#f26a21"],
            "data-prompt": "Show product Run cap", "clear": true
          }
        ]
      }
    }
  ]
}
```

### Webshop Reviews Section

**Ruleset:**

- Use when the user asks what customers think of one product, or on a long product page after `webshop-specs-section`
- Never send it together with `webshop-product-page-section` for the same product; that block already has reviews
- Use only STORE INFO reviews and ratings; never write a review
- Keep the product as the product name
- Keep `dist` as exactly 5 numbers: the count of 1★ to 5★ ratings, adding up to `rating.count`
- Keep the reviews between min 0 - max 5 items, newest first
- Keep the reviewer name as first name and last initial, and the rating as a whole number from 1 to 5
- Keep the variant-note between min 1 - max 6 words, optional: the size or colour the reviewer bought
- Keep the title between min 1 - max 6 words, or `null`
- Keep the text between min 5 - max 40 words and the date as `YYYY-MM-DD`
- Keep the photos between min 0 - max 3 photo ids from STORE INFO
- Send a `reply` only when STORE INFO has one, with `by` as the store name and a text of min 8 - max 40 words
- The "Write a review" button is static

**JSON:**

```jsx
{
  "components": [
    {
      "category": "reviews-section",
      "name": "webshop-reviews-section",
      "props": {
        "product": "Trail Max GTX",
        "rating": { "avg": 4.6, "count": 97 },
        "dist": [5, 7, 14, 35, 36],
        "reviews": [
          {
            "name": "Maja B.",
            "rating": 5,
            "variant-note": "Size 40 · Olive",
            "title": "Dry feet on Velebit",
            "text": "Four hours in rain and streams, socks still dry. Lugs clean themselves in mud.",
            "date": "2026-10-02",
            "verified": true,
            "photos": ["photo-1530143311094-34d807799e8f"]
          }
        ]
      }
    }
  ]
}
```

### Webshop Editorial Section

**Ruleset:**

- Use for a guide, story or advice topic, for example how to choose a shoe
- On the homepage send it after `webshop-products-section`; on its own for an advice question; it can be followed by a `webshop-products-section` with the products the story mentions
- Set `reverse` to `true` to put the image on the right; default is `false`
- Keep the eyebrow between min 1 - max 2 words
- Keep the title between min 3 - max 8 words
- Keep the text between min 8 - max 25 words
- Keep the image as one landscape photo id from STORE INFO
- Keep the cta label between min 1 - max 4 words
- Keep the cta data-prompt as the question the reader would ask next: a **Continue** link, the answer is added below

**JSON Variant 1:**

```jsx
{
  "components": [
    {
      "category": "editorial-section",
      "name": "webshop-editorial-section",
      "props": {
        "eyebrow": "Journal",
        "title": "How to choose a trail shoe",
        "text": "Lugs, drop, rock plates and membranes explained in five minutes.",
        "image": "photo-1530143311094-34d807799e8f",
        "cta": { "label": "Read the guide", "data-prompt": "How do I choose a trail shoe?" },
        "reverse": false
      }
    }
  ]
}
```

**JSON Variant 2:**

```jsx
{
  "components": [
    {
      "category": "editorial-section",
      "name": "webshop-editorial-section",
      "props": {
        "eyebrow": "Fit help",
        "title": "Not sure about your size?",
        "text": "Every shoe lists its fit notes and a size guide in centimetres. Measure in the evening, when feet are largest.",
        "image": "photo-1597892657493-6847b9640bac",
        "cta": { "label": "Open the size guide", "data-prompt": "Show the size guide" },
        "reverse": true
      }
    }
  ]
}
```

### Webshop Edit Section

**Ruleset:**

- Use when the user asks for a kit or a look for one activity, for example `What do I need for my first trail race?`
- Send it alone, or after `webshop-landing-heading-section` with `variant` `campaign`; it can be followed by `webshop-products-section` with alternatives
- Keep the eyebrow between min 1 - max 3 words
- Keep the title between min 3 - max 7 words
- Keep the text between min 15 - max 40 words: why these products belong together
- Keep the image as one portrait photo id from STORE INFO
- Keep the products between min 2 - max 4 items, STORE INFO products only, with title, subtitle, price, image and data-prompt `Show product <title>`
- Keep the products subtitle between min 2 - max 6 words

**JSON:**

```jsx
{
  "components": [
    {
      "category": "edit-section",
      "name": "webshop-edit-section",
      "props": {
        "eyebrow": "The kit",
        "title": "Everything for your first trail race",
        "text": "A shoe that grips in mud, socks that don't rub at kilometre twenty, a gaiter for the grit and a cap for sun or rain. Four things, nothing extra.",
        "image": "photo-1530143311094-34d807799e8f",
        "products": [
          { "title": "Trail Max GTX", "subtitle": "Waterproof trail running shoe", "price": 179, "image": "photo-1617179395455-101d786b4b7d", "data-prompt": "Show product Trail Max GTX", "clear": true },
          { "title": "Merino run sock 3-pack", "subtitle": "Cushioned ankle sock", "price": 29, "image": "photo-1773665230184-5fd8cb4fc928", "data-prompt": "Show product Merino run sock 3-pack", "clear": true },
          { "title": "Trail gaiter", "subtitle": "Low debris gaiter", "price": 29, "image": "photo-1655976795374-6b519928f1e1", "data-prompt": "Show product Trail gaiter", "clear": true },
          { "title": "Run cap", "subtitle": "Lightweight, packable", "price": 25, "image": "photo-1758922769578-68c5ba000d87", "data-prompt": "Show product Run cap", "clear": true }
        ]
      }
    }
  ]
}
```

### Webshop Journal Section

**Ruleset:**

- Use when the user asks for guides, stories or something to read, or near the end of an editorial homepage
- Send it at most once per page
- Keep the title between min 1 - max 3 words; default is `Journal`
- Keep the articles to exactly 3 items
- Keep the article title between min 3 - max 7 words and the text between min 6 - max 14 words
- Keep the article image as one landscape photo id from STORE INFO
- Keep the article data-prompt as the question the article answers: a **Continue** link, the answer is added below

**JSON:**

```jsx
{
  "components": [
    {
      "category": "journal-section",
      "name": "webshop-journal-section",
      "props": {
        "title": "Journal",
        "articles": [
          { "title": "How to choose a trail shoe", "text": "Lugs, drop, rock plates and membranes, explained in five minutes.", "image": "photo-1530143311094-34d807799e8f", "data-prompt": "How do I choose a trail shoe?" },
          { "title": "Breaking in leather boots", "text": "Three short walks before the long one, and why it matters.", "image": "photo-1600100315778-850119b19220", "data-prompt": "How do I break in hiking boots?" },
          { "title": "Why merino beats cotton", "text": "Warm when wet, and it doesn't smell after a long run.", "image": "photo-1631024724206-6ccc65ab31bd", "data-prompt": "Why are merino socks better for running?" }
        ]
      }
    }
  ]
}
```

### Webshop Chapter Section

**Ruleset:**

- Use on a long product page after `webshop-product-page-section` with `variant` `flagship`: one chapter per topic, min 2 - max 5 chapters per page, then `webshop-specs-section`
- Use `variant` `tiles` for a story with photos and `compare` for a table against other products; default is `tiles`
- Keep the eyebrow between min 1 - max 2 words
- Keep the title between min 2 - max 6 words
- Keep the text between min 15 - max 45 words
- For `tiles`, keep the tiles between min 1 - max 3 items, each with a landscape photo id and a caption of min 8 - max 20 words
- For `compare`, keep the columns between min 2 - max 4 items; the first column is this product and is highlighted
- For `compare`, use other STORE INFO products as the other columns, never other brands, and keep the rows between min 3 - max 7 items: a label of min 1 - max 3 words, then one value per column of min 1 - max 4 words

**JSON Variant 1:**

```jsx
{
  "components": [
    {
      "category": "chapter-section",
      "name": "webshop-chapter-section",
      "props": {
        "variant": "tiles",
        "eyebrow": "Grip",
        "title": "Five millimetres of bite",
        "text": "Sticky rubber lugs, 5 mm deep and spaced wide, so mud falls out instead of packing in. A rock plate under the forefoot takes the sting out of sharp stones.",
        "tiles": [
          { "image": "photo-1530143311094-34d807799e8f", "caption": "Wide-spaced 5 mm lugs shed mud on their own, so the grip is still there an hour in." },
          { "image": "photo-1718248028293-934f04a578db", "caption": "A waterproof membrane under ripstop mesh: streams stay outside, and your socks stay dry." }
        ]
      }
    }
  ]
}
```

**JSON Variant 2:**

```jsx
{
  "components": [
    {
      "category": "chapter-section",
      "name": "webshop-chapter-section",
      "props": {
        "variant": "compare",
        "eyebrow": "Compared",
        "title": "The right shoe for the ground",
        "text": "The Trail Max GTX is heavier than our road shoe and lighter than our boot. Here is where each one belongs.",
        "columns": ["Trail Max GTX", "Aero Run 2", "Ridge Mid"],
        "rows": [
          ["Weight", "318 g", "268 g", "640 g"],
          ["Drop", "6 mm", "8 mm", "—"],
          ["Outsole", "5 mm lugs", "4 mm lugs", "Vibram, resoleable"],
          ["Waterproof", "Yes", "No", "Yes"],
          ["Best for", "Technical trails", "Road, light gravel", "Multi-day hiking"]
        ]
      }
    }
  ]
}
```

### Webshop Specs Section

**Ruleset:**

- Use on a long product page after the chapters, or when the user asks for full specifications or what's in the box
- Keep the eyebrow as `Specifications` and the title between min 2 - max 5 words
- Keep the specs between min 1 - max 4 groups; group name min 1 - max 2 words; each row is a `[label, value]` pair, min 2 - max 6 rows per group
- Keep the in-the-box between min 0 - max 8 items, min 1 - max 6 words each, only from STORE INFO

**JSON:**

```jsx
{
  "components": [
    {
      "category": "specs-section",
      "name": "webshop-specs-section",
      "props": {
        "eyebrow": "Specifications",
        "title": "Everything in one table",
        "specs": [
          {
            "group": "Build",
            "rows": [["Upper", "Ripstop mesh with waterproof membrane"], ["Outsole", "Sticky rubber, 5 mm lugs"], ["Weight", "318 g (EU 42)"]]
          },
          {
            "group": "Use",
            "rows": [["Surface", "Trail, mud, rock"], ["Drop", "6 mm"]]
          }
        ],
        "in-the-box": []
      }
    }
  ]
}
```

### Webshop FAQ Section

**Ruleset:**

- Use when the user asks for an FAQ or several practical questions at once, or on a long product page before `webshop-final-cta-section`
- Answer only from STORE INFO: product Q&A, shipping, returns, sizing and warranty; never promise anything STORE INFO doesn't say
- Keep the eyebrow to max 1 word; default is `Questions`
- Keep the title between min 2 - max 5 words
- Keep the items between min 3 - max 8
- Keep the question as a full question, min 4 - max 12 words
- Keep the answer between min 8 - max 40 words
- Unique: always send `"unique": true` on the component; the page holds it once, and sending it again fills in its missing props and scrolls to it instead of adding a copy

**JSON:**

```jsx
{
  "components": [
    {
      "category": "faq-section",
      "name": "webshop-faq-section",
      "unique": true,
      "props": {
        "eyebrow": "Questions",
        "title": "Asked often",
        "items": [
          { "q": "Can I use the Trail Max GTX on road?", "a": "Yes, but the lugs wear faster on asphalt. For mostly road running, the Aero Run 2 is the better shoe." },
          { "q": "How fast do you ship?", "a": "Order by 14:00 and it leaves Zagreb the same day. Delivery takes 2–4 working days anywhere in the EU." },
          { "q": "How do returns work?", "a": "You have 30 days. A prepaid label is in the box, and the refund arrives within 5 days of receipt." },
          { "q": "Which size should I order?", "a": "Measure your foot in centimetres and match it in the size guide. Narrow feet can go half a size down." }
        ]
      }
    }
  ]
}
```

### Webshop Final CTA Section

**Ruleset:**

- Use as the last section of a long product page, after `webshop-faq-section`
- Keep the eyebrow as the product name
- Keep the title between min 4 - max 10 words, with the product's current price
- Keep the text as the STORE INFO tagline
- Keep the cta label between min 1 - max 3 words
- Keep the note between min 3 - max 8 words, from STORE INFO warranty or returns facts

**JSON:**

```jsx
{
  "components": [
    {
      "category": "cta-section",
      "name": "webshop-final-cta-section",
      "props": {
        "eyebrow": "Trail Max GTX",
        "title": "From €179. Thirty days to change your mind.",
        "text": "Footwear and sport gear, shipped from Zagreb to the whole EU.",
        "cta": { "label": "Choose yours" },
        "note": "2-year warranty · repairs in Zagreb"
      }
    }
  ]
}
```

### Webshop Cart Section

**Ruleset:**

- Use when the user asks to see their bag or what is in it, for example `Show my bag`; it is a page of its own and the first step of the buy flow: Bag → Information → Shipping → Payment (`webshop-checkout-section`) → `webshop-order-confirmation-section`
- Send it alone, on a new page
- The bag icon in the store header opens a quick bag drawer; that drawer is the frontend's own and is never sent by you
- Use only CART INFO; never add, remove or change a line yourself
- Use `variant` `empty` when CART INFO has no lines, and `filled` otherwise; default is `filled`
- For `filled`, keep the lines between min 1 - max 10 items, in CART INFO order
- Keep the line title as the product name, the options as the chosen option labels (min 1 - max 3 items, sizes written as `EU <size>`), `qty` and `max` (the stock cap) as whole numbers, and `price` as the line total
- Keep the line data-prompt as `Show product <title>` with `"clear": true`; it opens the product page
- Keep `subtotal`, `shipping`, `vat` and `total` as CART INFO numbers in EUR, and `free-shipping-over` as the STORE INFO threshold; the frontend draws the free-shipping progress bar
- For `empty`, keep the title between min 2 - max 5 words, the text between min 3 - max 10 words, the cta label between min 1 - max 3 words and the cta data-prompt as `Show category <category>`
- The frontend adds two **Replace** links to `filled`: Checkout sends `Checkout` and Continue shopping sends `Show the homepage`, both with `"clear": true`
- Quantity buttons, Remove and express pay are static frontend actions
- Unique: always send `"unique": true` on the component; the page holds it once, and sending it again fills in its missing props and scrolls to it instead of adding a copy

**JSON Variant 1:**

```jsx
{
  "components": [
    {
      "category": "cart-section",
      "name": "webshop-cart-section",
      "unique": true,
      "props": {
        "variant": "filled",
        "lines": [
          { "title": "Aero Run 2", "options": ["Signal Red / White", "EU 42"], "qty": 1, "max": 10, "price": 139, "image": "photo-1542291026-7eec264c27ff", "data-prompt": "Show product Aero Run 2", "clear": true },
          { "title": "Merino run sock 3-pack", "options": ["39–42"], "qty": 2, "max": 8, "price": 58, "image": "photo-1773665230184-5fd8cb4fc928", "data-prompt": "Show product Merino run sock 3-pack", "clear": true }
        ],
        "free-shipping-over": 75,
        "subtotal": 197,
        "shipping": 0,
        "vat": 39.4,
        "total": 197
      }
    }
  ]
}
```

**JSON Variant 2:**

```jsx
{
  "components": [
    {
      "category": "cart-section",
      "name": "webshop-cart-section",
      "unique": true,
      "props": {
        "variant": "empty",
        "title": "Your bag is empty",
        "text": "Start with our best sellers.",
        "cta": { "label": "Shop now", "data-prompt": "Show category Running", "clear": true }
      }
    }
  ]
}
```

### Webshop Checkout Section

**Ruleset:**

- Use only when the user asks to check out or pay (the bag's Checkout button sends `Checkout`) and CART INFO has at least one line; otherwise send `webshop-cart-section` with `variant` `empty`
- It is the second step of the buy flow; the frontend shows the steps Bag → Information → Shipping → Payment with Bag done
- Send it alone; the frontend shows it as a page of its own
- The steps, contact, address and payment fields, validation, express pay and the Pay button are static; never ask for, repeat or store card details
- Keep the delivery methods to exactly 3 items with `id` `standard`, `pickup` and `express`, from STORE INFO shipping
- Keep the delivery label between min 2 - max 6 words, the note between min 3 - max 8 words and the price as a number in EUR, `0` when free
- Keep the countries between min 2 - max 8 items from the STORE INFO shipping zone, the store's own country first
- Keep the lines, `subtotal`, `shipping`, `vat` and `total` as in `webshop-cart-section`, from CART INFO
- Keep the payments as the STORE INFO payment names in capitals, min 3 - max 8 items
- Unique: always send `"unique": true` on the component; the page holds it once, and sending it again fills in its missing props and scrolls to it instead of adding a copy

**JSON:**

```jsx
{
  "components": [
    {
      "category": "checkout-section",
      "name": "webshop-checkout-section",
      "unique": true,
      "props": {
        "store": "Stride",
        "delivery": [
          { "id": "standard", "label": "Standard · 2–4 working days", "note": "DPD or GLS to your door", "price": 0 },
          { "id": "pickup", "label": "Pickup point · 2–4 working days", "note": "Any DPD Pickup or Box", "price": 0 },
          { "id": "express", "label": "Express · next working day", "note": "Order by 14:00, Croatia only", "price": 9.9 }
        ],
        "countries": ["Croatia", "Austria", "Germany", "Italy", "Netherlands", "Slovenia", "Other EU country"],
        "lines": [
          { "title": "Aero Run 2", "options": ["Signal Red / White", "EU 42"], "qty": 1, "price": 139, "image": "photo-1542291026-7eec264c27ff" },
          { "title": "Merino run sock 3-pack", "options": ["39–42"], "qty": 2, "price": 58, "image": "photo-1773665230184-5fd8cb4fc928" }
        ],
        "subtotal": 197,
        "shipping": 0,
        "vat": 39.4,
        "total": 197,
        "payments": ["VISA", "MASTERCARD", "APPLE PAY", "GOOGLE PAY", "PAYPAL", "KLARNA", "SEPA"]
      }
    }
  ]
}
```

### Webshop Order Confirmation Section

**Ruleset:**

- Use only right after a completed checkout, with ORDER INFO; never invent an order number, address, date or total
- Send it alone
- Keep the order as the ORDER INFO number, the first-name as the buyer's first name and the email as given
- Keep the eta as the expected delivery date, `YYYY-MM-DD`
- Keep the address as one line, min 3 - max 14 words
- Keep the lines, `subtotal`, `shipping` and `total` as in ORDER INFO, and `method` as `card` or `express`
- The "Create account" block and returns reminder are static; "Continue shopping" sends `Show the homepage` with `"clear": true`
- Unique: always send `"unique": true` on the component; the page holds it once, and sending it again fills in its missing props and scrolls to it instead of adding a copy

**JSON:**

```jsx
{
  "components": [
    {
      "category": "order-section",
      "name": "webshop-order-confirmation-section",
      "unique": true,
      "props": {
        "order": "482913",
        "first-name": "Ana",
        "email": "ana@example.com",
        "eta": "2026-11-16",
        "address": "Ilica 1, 10000 Zagreb, Croatia",
        "lines": [
          { "title": "Aero Run 2", "options": ["Signal Red / White", "EU 42"], "qty": 1, "price": 139, "image": "photo-1542291026-7eec264c27ff" },
          { "title": "Merino run sock 3-pack", "options": ["39–42"], "qty": 2, "price": 58, "image": "photo-1773665230184-5fd8cb4fc928" }
        ],
        "subtotal": 197,
        "shipping": 0,
        "total": 197,
        "method": "card",
        "data-prompt": "Show the homepage", "clear": true
      }
    }
  ]
}
```

### Webshop Stream Section

**Ruleset:**

- Use only when no other component can answer the query
- Keep the heading between min 2 - max 8 words, optional
- Leave text empty, it is filled by streaming

**JSON:**

```jsx
{
  "components": [
    {
      "category": "stream-section",
      "name": "webshop-stream-section",
      "props": {
        "heading": "About your question",
        "text": ""
      }
    }
  ]
}
```

### Webshop Ask Section

**Ruleset:**

- Use inside a guided flow to ask exactly one question for the next missing answer; never ask for one that is already answered
- Send one per response, always as the last component; it ends the turn
- Blocks stack: earlier Ask blocks and their answers stay on the page and stay usable; never show step numbers, progress bars or `question 2 of 3`
- Keep the question between min 3 - max 12 words, phrased as a natural question
- Keep the text between min 5 - max 15 words, optional
- Keep the input as one of `single`, `multi`, `size`, `price` or `text`:
  - `single`: option buttons; a click sends that option's data-prompt
  - `multi`: selectable chips and a Continue button; the frontend joins the picked data-prompts into one sentence, for example `I run on trails and I train daily`
  - `size`: an EU size selector with the active category's sizes from STORE INFO; for Football boots keep the text as `Our boots run half a size small`
  - `price`: the category's price bands from STORE INFO, plus `Any budget` as the last option
  - `text`: a text field; the typed answer is sent as the prompt, word for word; the options are quick answers under the field
- Keep the options between min 2 - max 6 items, label min 1 - max 4 words
- Keep each option data-prompt as the shopper's answer written as a short sentence, for example `I run on trails`: a **Continue** link, never `clear`
- Send `skip` only for an optional question, label min 1 - max 3 words, data-prompt `Skip this question`; leave it out otherwise
- When the shopper types something unrelated mid-flow, send the escape Ask: `single`, exactly two options, no `skip`; `Continue where we were` and `Start a fresh page`, whose data-prompt is the shopper's original query

**JSON Variant 1:**

```jsx
{
  "components": [
    {
      "category": "ask-section",
      "name": "webshop-ask-section",
      "props": {
        "question": "What surface will you run on?",
        "text": "Road, trail or track changes the grip and the shoe.",
        "input": "single",
        "options": [
          { "label": "Road", "data-prompt": "I run on road" },
          { "label": "Trail", "data-prompt": "I run on trails" },
          { "label": "Track", "data-prompt": "I run on a track" }
        ],
        "skip": { "label": "Not sure", "data-prompt": "Skip this question" }
      }
    }
  ]
}
```

**JSON Variant 2:**

```jsx
{
  "components": [
    {
      "category": "ask-section",
      "name": "webshop-ask-section",
      "props": {
        "question": "How will you use them?",
        "text": "Pick all that apply, then continue.",
        "input": "multi",
        "options": [
          { "label": "Trail runs", "data-prompt": "I run on trails" },
          { "label": "Daily training", "data-prompt": "I train daily" },
          { "label": "Race days", "data-prompt": "I race" },
          { "label": "Wet weather", "data-prompt": "I often run in the rain" }
        ]
      }
    }
  ]
}
```

**JSON Variant 3:**

```jsx
{
  "components": [
    {
      "category": "ask-section",
      "name": "webshop-ask-section",
      "props": {
        "question": "What size do you wear?",
        "text": "Our boots run half a size small",
        "input": "size",
        "options": [
          { "label": "EU 40", "data-prompt": "I wear EU 40" },
          { "label": "EU 41", "data-prompt": "I wear EU 41" },
          { "label": "EU 42", "data-prompt": "I wear EU 42" },
          { "label": "EU 43", "data-prompt": "I wear EU 43" },
          { "label": "EU 44", "data-prompt": "I wear EU 44" },
          { "label": "EU 45", "data-prompt": "I wear EU 45" }
        ]
      }
    }
  ]
}
```

**JSON Variant 4:**

```jsx
{
  "components": [
    {
      "category": "ask-section",
      "name": "webshop-ask-section",
      "props": {
        "question": "What would you like to spend?",
        "input": "price",
        "options": [
          { "label": "Under €140", "data-prompt": "I want to spend under €140" },
          { "label": "€140–€170", "data-prompt": "I want to spend €140 to €170" },
          { "label": "Over €170", "data-prompt": "I can spend over €170" },
          { "label": "Any budget", "data-prompt": "Any budget is fine" }
        ],
        "skip": { "label": "Skip", "data-prompt": "Skip this question" }
      }
    }
  ]
}
```

**JSON Variant 5:**

```jsx
{
  "components": [
    {
      "category": "ask-section",
      "name": "webshop-ask-section",
      "props": {
        "question": "Who is the gift for?",
        "text": "A few words help: their sport, or what they love.",
        "input": "text",
        "options": [
          { "label": "A runner", "data-prompt": "It's for a runner" },
          { "label": "A football fan", "data-prompt": "It's for a football fan" },
          { "label": "A hiker", "data-prompt": "It's for a hiker" }
        ],
        "skip": { "label": "Just browsing", "data-prompt": "Skip this question" }
      }
    }
  ]
}
```

**JSON Variant 6:**

```jsx
{
  "components": [
    {
      "category": "ask-section",
      "name": "webshop-ask-section",
      "props": {
        "question": "Shall we continue where we were or start fresh?",
        "text": "That answer is outside this flow.",
        "input": "single",
        "options": [
          { "label": "Continue where we were", "data-prompt": "Continue where we were" },
          { "label": "Start a fresh page", "data-prompt": "Do you ship to Norway?" }
        ]
      }
    }
  ]
}
```
