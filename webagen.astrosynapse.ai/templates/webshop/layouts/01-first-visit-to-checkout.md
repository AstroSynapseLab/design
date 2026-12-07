# First visit to checkout

A new shopper lands on the empty page, browses running shoes, opens one, adds it to the bag and checks out. Shows the homepage order from the Shared rules, and how cart steps use only CART INFO.

## Step 1 · First visit

**User:** _Opens the site. The page is empty._

**Why:** First response: the homepage in the Shared rules order. The landing heading (`tiles` variant) carries the announcement bar, since this is the first response.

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
        "category": "products-section",
        "name": "webshop-products-section",
        "props": {
          "title": "Best sellers",
          "action-label": "View all",
          "data-prompt": "Show all best sellers",
          "variant": "grid",
          "products": [
            {
              "title": "Aero Run 2",
              "subtitle": "Neutral road running shoe",
              "price": 139,
              "compare-at": 169,
              "image": "photo-1542291026-7eec264c27ff",
              "hover-image": "photo-1597892657493-6847b9640bac",
              "badges": [
                "sale",
                "bestseller"
              ],
              "rating": {
                "avg": 4.7,
                "count": 183
              },
              "swatches": [
                "#d6341f",
                "#f1efe9",
                "#7c7f86"
              ],
              "data-prompt": "Show product Aero Run 2",
              "clear": true
            },
            {
              "title": "Trail Max GTX",
              "subtitle": "Waterproof trail running shoe",
              "price": 179,
              "image": "photo-1617179395455-101d786b4b7d",
              "hover-image": "photo-1718248028293-934f04a578db",
              "badges": [
                "bestseller"
              ],
              "rating": {
                "avg": 4.6,
                "count": 97
              },
              "swatches": [
                "#f26a21",
                "#5e6b3f"
              ],
              "data-prompt": "Show product Trail Max GTX",
              "clear": true
            },
            {
              "title": "Ridge Mid",
              "subtitle": "Leather hiking boot",
              "price": 189,
              "image": "photo-1575987116913-e96e7d490b8a",
              "hover-image": "photo-1600100315778-850119b19220",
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
              "title": "Merino run sock 3-pack",
              "subtitle": "Cushioned ankle sock",
              "price": 29,
              "image": "photo-1773665230184-5fd8cb4fc928",
              "hover-image": "photo-1631024724206-6ccc65ab31bd",
              "badges": [
                "bestseller"
              ],
              "rating": {
                "avg": 4.8,
                "count": 530
              },
              "swatches": [],
              "data-prompt": "Show product Merino run sock 3-pack",
              "clear": true
            }
          ],
          "clear": true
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

## Step 2 · Browses a category

**User:** Show category Running _(taps the Running tile)_

**Why:** A category request is one `webshop-category-section` block, sent alone. All six Running products fit, so `total` equals the products sent.

```json
[
  {
    "components": [
      {
        "category": "category-section",
        "name": "webshop-category-section",
        "props": {
          "breadcrumbs": [
            "Home",
            "Running"
          ],
          "title": "Running",
          "intro": "Road, trail and track shoes. If you don't know your pronation, start with a neutral road shoe and our fit guide.",
          "subcategories": [
            {
              "label": "All",
              "active": true
            },
            {
              "label": "Road",
              "data-prompt": "Show category Road",
              "clear": true
            },
            {
              "label": "Trail",
              "data-prompt": "Show category Trail",
              "clear": true
            },
            {
              "label": "Track",
              "data-prompt": "Show category Track",
              "clear": true
            }
          ],
          "filters": [
            {
              "label": "Size",
              "options": [
                {
                  "label": "EU 39"
                },
                {
                  "label": "EU 40"
                },
                {
                  "label": "EU 41"
                },
                {
                  "label": "EU 42"
                },
                {
                  "label": "EU 43"
                },
                {
                  "label": "EU 44"
                }
              ]
            },
            {
              "label": "Surface",
              "options": [
                {
                  "label": "Road",
                  "count": 2
                },
                {
                  "label": "Trail",
                  "count": 1
                },
                {
                  "label": "Track",
                  "count": 1
                }
              ]
            },
            {
              "label": "Price",
              "options": [
                {
                  "label": "Under €50",
                  "count": 2
                },
                {
                  "label": "€100 – €150",
                  "count": 3
                },
                {
                  "label": "Over €150",
                  "count": 1
                }
              ]
            }
          ],
          "applied": [],
          "sort-options": [
            "Featured",
            "Newest",
            "Top rated",
            "Price: low to high",
            "Price: high to low"
          ],
          "total": 6,
          "products": [
            {
              "title": "Aero Run 2",
              "subtitle": "Neutral road running shoe",
              "price": 139,
              "compare-at": 169,
              "image": "photo-1542291026-7eec264c27ff",
              "hover-image": "photo-1597892657493-6847b9640bac",
              "badges": [
                "sale",
                "bestseller"
              ],
              "rating": {
                "avg": 4.7,
                "count": 183
              },
              "swatches": [
                "#d6341f",
                "#f1efe9",
                "#7c7f86"
              ],
              "data-prompt": "Show product Aero Run 2",
              "clear": true
            },
            {
              "title": "Aero Stable",
              "subtitle": "Supportive road shoe for overpronators",
              "price": 149,
              "image": "photo-1571008887538-b36bb32f4571",
              "hover-image": "photo-1590333748338-d629e4564ad9",
              "badges": [
                "new"
              ],
              "rating": {
                "avg": 4.5,
                "count": 64
              },
              "swatches": [
                "#2f54c9",
                "#1b1b1b"
              ],
              "data-prompt": "Show product Aero Stable",
              "clear": true
            },
            {
              "title": "Trail Max GTX",
              "subtitle": "Waterproof trail running shoe",
              "price": 179,
              "image": "photo-1617179395455-101d786b4b7d",
              "hover-image": "photo-1718248028293-934f04a578db",
              "badges": [
                "bestseller"
              ],
              "rating": {
                "avg": 4.6,
                "count": 97
              },
              "swatches": [
                "#f26a21",
                "#5e6b3f"
              ],
              "data-prompt": "Show product Trail Max GTX",
              "clear": true
            },
            {
              "title": "Velocity Spike",
              "subtitle": "Track sprint spike",
              "price": 129,
              "image": "photo-1612387605830-d452ad0ab7c2",
              "hover-image": "photo-1598151639582-8ea0d33cd8ce",
              "badges": [],
              "rating": {
                "avg": 4.3,
                "count": 21
              },
              "swatches": [
                "#d6341f"
              ],
              "data-prompt": "Show product Velocity Spike",
              "clear": true
            },
            {
              "title": "Merino run sock 3-pack",
              "subtitle": "Cushioned ankle sock",
              "price": 29,
              "image": "photo-1773665230184-5fd8cb4fc928",
              "hover-image": "photo-1631024724206-6ccc65ab31bd",
              "badges": [
                "bestseller"
              ],
              "rating": {
                "avg": 4.8,
                "count": 530
              },
              "swatches": [],
              "data-prompt": "Show product Merino run sock 3-pack",
              "clear": true
            },
            {
              "title": "Run cap",
              "subtitle": "Lightweight, packable",
              "price": 25,
              "image": "photo-1758922769578-68c5ba000d87",
              "hover-image": "photo-1461896836934-ffe607ba8211",
              "badges": [],
              "rating": {
                "avg": 4.7,
                "count": 142
              },
              "swatches": [
                "#1b1b1b",
                "#f26a21"
              ],
              "data-prompt": "Show product Run cap",
              "clear": true
            }
          ]
        }
      }
    ]
  }
]
```

## Step 3 · Opens a product

**User:** Show product Aero Run 2

**Why:** `webshop-product-page-section` (`standard`) with its sticky add-to-bag bar and trust row, then its cross-sell list from STORE INFO.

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
            "Running",
            "Road"
          ],
          "eyebrow": "Neutral road running shoe",
          "title": "Aero Run 2",
          "brand": "Stride",
          "price": 139,
          "compare-at": 169,
          "badges": [
            "sale",
            "bestseller"
          ],
          "rating": {
            "avg": 4.7,
            "count": 183
          },
          "images": [
            "photo-1542291026-7eec264c27ff",
            "photo-1597892657493-6847b9640bac",
            "photo-1590333748338-d629e4564ad9"
          ],
          "colors": [
            {
              "label": "Signal Red / White",
              "hex": "#d6341f"
            },
            {
              "label": "White / Orange",
              "hex": "#f1efe9"
            },
            {
              "label": "Storm Grey",
              "hex": "#7c7f86"
            }
          ],
          "summary": "A light daily trainer with a roomy toe box and an 8 mm drop.",
          "highlights": [
            "268 g in EU 42",
            "8 mm heel-to-toe drop",
            "Recycled rubber outsole"
          ],
          "description": "The Aero Run 2 is the shoe most of our customers run most of their kilometres in. The engineered mesh upper is thinner than last year's but holds the midfoot better.\n\nIt is a neutral shoe: if you overpronate, look at the Aero Stable instead.",
          "specs": [
            {
              "group": "Build",
              "rows": [
                [
                  "Upper",
                  "Engineered mesh, 62% recycled polyester"
                ],
                [
                  "Midsole",
                  "EVA foam, 32 / 24 mm"
                ],
                [
                  "Weight",
                  "268 g (EU 42)"
                ]
              ]
            },
            {
              "group": "Use",
              "rows": [
                [
                  "Surface",
                  "Road, light gravel"
                ],
                [
                  "Pronation",
                  "Neutral"
                ]
              ]
            }
          ],
          "fit": {
            "note": "Runs true to size. Narrow feet: consider half a size down.",
            "testimonials": [
              {
                "width": "narrow",
                "text": "Half a size down and the heel lock is perfect.",
                "name": "Ana, EU 38"
              },
              {
                "width": "normal",
                "text": "True to size. Toe box is roomier than the Aero Run 1.",
                "name": "Marko, EU 43"
              }
            ]
          },
          "qa": [
            {
              "q": "Is it waterproof?",
              "a": "No. For wet trails look at the Trail Max GTX."
            }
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
              "reply": {
                "by": "Stride",
                "text": "Sorry about the fit, Tomislav. The Aero Run 2 is a medium last; our Trail Max comes in a wide fit."
              }
            }
          ],
          "sticky": {
            "options": [
              "Signal Red / White"
            ]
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
          "title": "Complete the kit",
          "products": [
            {
              "title": "Merino run sock 3-pack",
              "subtitle": "Cushioned ankle sock",
              "price": 29,
              "image": "photo-1773665230184-5fd8cb4fc928",
              "hover-image": "photo-1631024724206-6ccc65ab31bd",
              "badges": [
                "bestseller"
              ],
              "rating": {
                "avg": 4.8,
                "count": 530
              },
              "swatches": [],
              "data-prompt": "Show product Merino run sock 3-pack",
              "clear": true
            },
            {
              "title": "Trail Max GTX",
              "subtitle": "Waterproof trail running shoe",
              "price": 179,
              "image": "photo-1617179395455-101d786b4b7d",
              "hover-image": "photo-1718248028293-934f04a578db",
              "badges": [
                "bestseller"
              ],
              "rating": {
                "avg": 4.6,
                "count": 97
              },
              "swatches": [
                "#f26a21",
                "#5e6b3f"
              ],
              "data-prompt": "Show product Trail Max GTX",
              "clear": true
            },
            {
              "title": "Aero Stable",
              "subtitle": "Supportive road shoe for overpronators",
              "price": 149,
              "image": "photo-1571008887538-b36bb32f4571",
              "hover-image": "photo-1590333748338-d629e4564ad9",
              "badges": [
                "new"
              ],
              "rating": {
                "avg": 4.5,
                "count": 64
              },
              "swatches": [
                "#2f54c9",
                "#1b1b1b"
              ],
              "data-prompt": "Show product Aero Stable",
              "clear": true
            },
            {
              "title": "Run cap",
              "subtitle": "Lightweight, packable",
              "price": 25,
              "image": "photo-1758922769578-68c5ba000d87",
              "hover-image": "photo-1461896836934-ffe607ba8211",
              "badges": [],
              "rating": {
                "avg": 4.7,
                "count": 142
              },
              "swatches": [
                "#1b1b1b",
                "#f26a21"
              ],
              "data-prompt": "Show product Run cap",
              "clear": true
            }
          ]
        }
      }
    ]
  }
]
```

## Step 4 · Opens the bag

**User:** Show my bag

**Why:** Adding to the bag is a frontend action; the agent never changes the bag. Lines and totals come straight from CART INFO. €139 is over the €75 threshold, so shipping is free.

```json
[
  {
    "components": [
      {
        "category": "cart-section",
        "name": "webshop-cart-section",
        "unique": true,
        "props": {
          "variant": "filled",
          "lines": [
            {
              "title": "Aero Run 2",
              "options": [
                "Signal Red / White",
                "EU 42"
              ],
              "qty": 1,
              "max": 10,
              "price": 139,
              "image": "photo-1542291026-7eec264c27ff",
              "data-prompt": "Show product Aero Run 2",
              "clear": true
            }
          ],
          "free-shipping-over": 75,
          "subtotal": 139,
          "shipping": 0,
          "vat": 27.8,
          "total": 139
        }
      }
    ]
  }
]
```

## Step 5 · Checks out

**User:** Checkout

**Why:** Sent alone. The form, validation and Pay button are static; the agent sends delivery options, countries and the CART INFO summary.

```json
[
  {
    "components": [
      {
        "category": "checkout-section",
        "name": "webshop-checkout-section",
        "unique": true,
        "props": {
          "store": "Stride",
          "delivery": [
            {
              "id": "standard",
              "label": "Standard · 2–4 working days",
              "note": "DPD or GLS to your door",
              "price": 0
            },
            {
              "id": "pickup",
              "label": "Pickup point · 2–4 working days",
              "note": "Any DPD Pickup or Box",
              "price": 0
            },
            {
              "id": "express",
              "label": "Express · next working day",
              "note": "Order by 14:00, Croatia only",
              "price": 9.9
            }
          ],
          "countries": [
            "Croatia",
            "Austria",
            "Germany",
            "Italy",
            "Netherlands",
            "Slovenia",
            "Other EU country"
          ],
          "lines": [
            {
              "title": "Aero Run 2",
              "options": [
                "Signal Red / White",
                "EU 42"
              ],
              "qty": 1,
              "price": 139,
              "image": "photo-1542291026-7eec264c27ff"
            }
          ],
          "subtotal": 139,
          "shipping": 0,
          "vat": 27.8,
          "total": 139,
          "payments": [
            "VISA",
            "MASTERCARD",
            "APPLE PAY",
            "GOOGLE PAY",
            "PAYPAL",
            "KLARNA",
            "SEPA"
          ]
        }
      }
    ]
  }
]
```
