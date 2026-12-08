# Pick an athlete

A first-time visitor picks an athlete on the static landing page (`prototype/landing.html`, not a component the agent sends), then opens one piece of that athlete's outfit. Shows how the agent answers the landing page's prompts: a homepage tailored to the athlete and a product page with the rest of the outfit.

## Step 1 · Picks an athlete

**User:** Shop as Hiker _(taps the button under the hiker on the static landing page)_

**Why:** A Replace link, so the homepage starts fresh: the landing heading, then the hiker's outfit as `webshop-edit-section`, an Outdoor product grid and the editorial. The athlete is kept in SESSION INFO for later answers.

```json
[
  {
    "components": [
      {
        "category": "landing-heading-section",
        "name": "webshop-landing-heading-section",
        "unique": true,
        "props": {
          "variant": "tiles",
          "announcement": {
            "text": "Free shipping over €75 · 30-day free returns · VAT included"
          },
          "eyebrow": "Trail season",
          "title": "Built for the long way round",
          "text": "Waterproof trail shoes, merino socks and gaiters, in stock and shipping today.",
          "image": "photo-1718248028293-934f04a578db",
          "cta": {
            "label": "Shop trail",
            "data-prompt": "Show category Trail",
            "clear": true
          },
          "tiles": [
            {
              "label": "Running",
              "image": "photo-1590333748338-d629e4564ad9",
              "data-prompt": "Show category Running",
              "clear": true
            },
            {
              "label": "Training",
              "image": "photo-1517836357463-d25dfeac3438",
              "data-prompt": "Show category Training",
              "clear": true
            },
            {
              "label": "Football",
              "image": "photo-1689785280879-98b0fb52084d",
              "data-prompt": "Show category Football",
              "clear": true
            },
            {
              "label": "Outdoor",
              "image": "photo-1600100315778-850119b19220",
              "data-prompt": "Show category Outdoor",
              "clear": true
            }
          ]
        }
      }
    ]
  },
  {
    "components": [
      {
        "category": "edit-section",
        "name": "webshop-edit-section",
        "props": {
          "eyebrow": "Your kit · Hiker",
          "title": "Everything for a long day above the tree line.",
          "text": "Everything the hiker is wearing, in stock and shipping from Zagreb.",
          "image": "public/athletes/hiker.jpg",
          "products": [
            {
              "title": "Headlamp",
              "subtitle": "400 lumen rechargeable headlamp",
              "price": 39,
              "image": "public/items/headlamp.jpg",
              "data-prompt": "Show product Headlamp",
              "clear": true
            },
            {
              "title": "Mountain shell jacket",
              "subtitle": "3-layer hiking shell",
              "price": 189,
              "image": "public/items/mountain-shell-jacket.jpg",
              "data-prompt": "Show product Mountain shell jacket",
              "clear": true
            },
            {
              "title": "Day pack 30 L",
              "subtitle": "Hiking backpack",
              "price": 89,
              "image": "public/items/day-pack-30-l.jpg",
              "data-prompt": "Show product Day pack 30 L",
              "clear": true
            },
            {
              "title": "Trail pants",
              "subtitle": "Convertible hiking pant",
              "price": 89,
              "image": "public/items/trail-pants.jpg",
              "data-prompt": "Show product Trail pants",
              "clear": true
            },
            {
              "title": "Trekking poles",
              "subtitle": "Carbon folding poles, pair",
              "price": 69,
              "image": "public/items/trekking-poles.jpg",
              "data-prompt": "Show product Trekking poles",
              "clear": true
            },
            {
              "title": "Ridge Mid",
              "subtitle": "Leather hiking boot",
              "price": 189.0,
              "image": "public/items/ridge-mid.jpg",
              "data-prompt": "Show product Ridge Mid",
              "clear": true
            }
          ]
        }
      }
    ]
  },
  {
    "components": [
      {
        "category": "products-section",
        "name": "webshop-products-section",
        "props": {
          "title": "Outdoor",
          "action-label": "Shop outdoor",
          "data-prompt": "Show category Outdoor",
          "clear": true,
          "variant": "grid",
          "products": [
            {
              "title": "Ridge Mid",
              "subtitle": "Leather hiking boot",
              "price": 189.0,
              "image": "public/items/ridge-mid.jpg",
              "badges": [
                "bestseller"
              ],
              "rating": {
                "avg": 4.7,
                "count": 201
              },
              "swatches": [
                "#7a4b25",
                "#1b1b1b"
              ],
              "data-prompt": "Show product Ridge Mid",
              "clear": true
            },
            {
              "title": "Mountain shell jacket",
              "subtitle": "3-layer hiking shell",
              "price": 189,
              "image": "public/items/mountain-shell-jacket.jpg",
              "badges": [
                "new"
              ],
              "swatches": [
                "#c9bca5",
                "#4a4a4a"
              ],
              "data-prompt": "Show product Mountain shell jacket",
              "clear": true
            },
            {
              "title": "Trail pants",
              "subtitle": "Convertible hiking pant",
              "price": 89,
              "image": "public/items/trail-pants.jpg",
              "badges": [
                "new"
              ],
              "swatches": [
                "#232323"
              ],
              "data-prompt": "Show product Trail pants",
              "clear": true
            },
            {
              "title": "Day pack 30 L",
              "subtitle": "Hiking backpack",
              "price": 89,
              "image": "public/items/day-pack-30-l.jpg",
              "badges": [
                "new"
              ],
              "swatches": [
                "#b8a27a"
              ],
              "data-prompt": "Show product Day pack 30 L",
              "clear": true
            }
          ]
        }
      }
    ]
  },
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
          "cta": {
            "label": "Read the guide",
            "data-prompt": "How do I choose a trail shoe?"
          },
          "reverse": false
        }
      }
    ]
  }
]
```

## Step 2 · Opens an item

**User:** Show product Mountain shell jacket _(taps the jacket's close-up)_

**Why:** `webshop-product-page-section` for the item, then `webshop-cross-sell-section` titled `Worn with` with the rest of the hiker's outfit instead of the usual cross-sell list.

```json
[
  {
    "components": [
      {
        "category": "product-page-section",
        "name": "webshop-product-page-section",
        "props": {
          "variant": "standard",
          "breadcrumbs": [
            "Home",
            "Outdoor"
          ],
          "eyebrow": "3-layer hiking shell",
          "title": "Mountain shell jacket",
          "brand": "Stride",
          "price": 189,
          "badges": [
            "new"
          ],
          "rating": {},
          "images": [
            "public/items/mountain-shell-jacket.jpg",
            "public/athletes/hiker.jpg"
          ],
          "colors": [
            {
              "label": "Stone",
              "hex": "#c9bca5"
            },
            {
              "label": "Graphite",
              "hex": "#4a4a4a"
            }
          ],
          "summary": "A tough 3-layer shell with two chest pockets you can reach with a hip belt on.",
          "highlights": [
            "3-layer membrane",
            "Helmet-compatible hood",
            "Pit zips"
          ],
          "description": "Roomy enough for a fleece underneath; the chest pockets sit above a pack's hip belt.",
          "specs": [
            {
              "group": "Spec",
              "rows": [
                [
                  "Material",
                  "3-layer recycled nylon"
                ],
                [
                  "Weight",
                  "480 g (M)"
                ]
              ]
            }
          ],
          "fit": {},
          "qa": [],
          "shipping": "Order by 14:00 for same-day dispatch from Zagreb. Delivery in 2–4 working days, free over €75, otherwise €4,90.",
          "returns": "30-day returns, prepaid label in the box. Refund within 5 days of receipt.",
          "reviews": [],
          "bundle": {},
          "sticky": {
            "options": [
              "Stone"
            ],
            "title": "Mountain shell jacket",
            "price": 189
          },
          "trust": [
            {
              "icon": "truck",
              "title": "Free shipping over €75",
              "text": "2–4 working days, EU-wide"
            },
            {
              "icon": "arrow-back-up",
              "title": "30-day returns",
              "text": "Prepaid label in the box"
            },
            {
              "icon": "shield-check",
              "title": "2-year warranty",
              "text": "On every pair of shoes"
            },
            {
              "icon": "map-pin",
              "title": "Shipped from Zagreb",
              "text": "Same-day dispatch if ordered by 14:00"
            }
          ]
        }
      }
    ]
  },
  {
    "components": [
      {
        "category": "product-grid-section",
        "name": "webshop-cross-sell-section",
        "props": {
          "title": "Worn with",
          "products": [
            {
              "title": "Headlamp",
              "subtitle": "400 lumen rechargeable headlamp",
              "price": 39,
              "image": "public/items/headlamp.jpg",
              "badges": [
                "new"
              ],
              "swatches": [
                "#1b1b1b"
              ],
              "data-prompt": "Show product Headlamp",
              "clear": true
            },
            {
              "title": "Day pack 30 L",
              "subtitle": "Hiking backpack",
              "price": 89,
              "image": "public/items/day-pack-30-l.jpg",
              "badges": [
                "new"
              ],
              "swatches": [
                "#b8a27a"
              ],
              "data-prompt": "Show product Day pack 30 L",
              "clear": true
            },
            {
              "title": "Trail pants",
              "subtitle": "Convertible hiking pant",
              "price": 89,
              "image": "public/items/trail-pants.jpg",
              "badges": [
                "new"
              ],
              "swatches": [
                "#232323"
              ],
              "data-prompt": "Show product Trail pants",
              "clear": true
            },
            {
              "title": "Trekking poles",
              "subtitle": "Carbon folding poles, pair",
              "price": 69,
              "image": "public/items/trekking-poles.jpg",
              "badges": [
                "new"
              ],
              "swatches": [
                "#1b1b1b"
              ],
              "data-prompt": "Show product Trekking poles",
              "clear": true
            },
            {
              "title": "Ridge Mid",
              "subtitle": "Leather hiking boot",
              "price": 189.0,
              "image": "public/items/ridge-mid.jpg",
              "badges": [
                "bestseller"
              ],
              "rating": {
                "avg": 4.7,
                "count": 201
              },
              "swatches": [
                "#7a4b25",
                "#1b1b1b"
              ],
              "data-prompt": "Show product Ridge Mid",
              "clear": true
            }
          ]
        }
      }
    ]
  }
]
```
