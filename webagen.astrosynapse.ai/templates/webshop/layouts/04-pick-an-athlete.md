# Pick an athlete

A first-time visitor lands on the athlete picker, chooses who they train as and opens one piece of that athlete's outfit. Shows the landing section, a homepage tailored to the athlete and a product page with the rest of the outfit.

## Step 1 · First visit

**User:** _Opens the site for the first time. The page is empty._

**Why:** A brand-new session gets `webshop-athlete-picker-section` alone: all seven athletes from STORE INFO section 10, in order, with their photos, pins and prices.

```json
[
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
]
```

## Step 2 · Picks an athlete

**User:** Shop as Hiker _(taps the button under the hiker)_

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

## Step 3 · Opens an item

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
