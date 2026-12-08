# Buy flow: from a request to a match

A shopper wants new shoes but not a particular pair. The backend runs the Buy flow: it asks one question per response until activity, surface and size are answered, then shows one match. Ask blocks stack below each other and stay usable; there is no step counter, and nothing inside the flow sends `clear`.

## Step 1 · Starts the flow

**User:** I need new shoes

**Why:** A buy request starts the Buy flow on a fresh page: the STORE INFO best sellers, then one `webshop-ask-section` for the first missing answer, the activity. No `why` yet, since nothing is answered.

```json
[
  {
    "components": [
      {
        "category": "products-section",
        "name": "webshop-products-section",
        "props": {
          "title": "Best sellers",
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
              "data-prompt": "Show product Aero Run 2"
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
              "data-prompt": "Show product Trail Max GTX"
            },
            {
              "title": "Ridge Mid",
              "subtitle": "Leather hiking boot",
              "price": 189,
              "compare-at": 219,
              "image": "photo-1575987116913-e96e7d490b8a",
              "hover-image": "photo-1600100315778-850119b19220",
              "badges": [
                "sale",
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
              "data-prompt": "Show product Ridge Mid"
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
              "data-prompt": "Show product Merino run sock 3-pack"
            }
          ]
        }
      },
      {
        "category": "ask-section",
        "name": "webshop-ask-section",
        "props": {
          "question": "What will you use them for?",
          "text": "Pick one sport and we'll narrow it down.",
          "input": "single",
          "options": [
            {
              "label": "Running",
              "data-prompt": "I need them for running"
            },
            {
              "label": "Training",
              "data-prompt": "I need them for training"
            },
            {
              "label": "Football",
              "data-prompt": "I need them for football"
            },
            {
              "label": "Outdoor",
              "data-prompt": "I need them for hiking"
            },
            {
              "label": "Lifestyle",
              "data-prompt": "I need them for every day"
            }
          ]
        }
      }
    ]
  }
]
```

## Step 2 · Answers the activity

**User:** I need them for running _(taps Running)_

**Why:** The activity is filled: the running shoes from STORE INFO, each with a `why` tied to running, then one Ask for the surface, below the first Ask.

```json
[
  {
    "components": [
      {
        "category": "products-section",
        "name": "webshop-products-section",
        "props": {
          "title": "Running shoes",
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
              "why": "Our most-run daily road trainer"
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
              "why": "Road support if you roll inward"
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
              "why": "Grips on mud, roots and rock"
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
              "why": "Built for sprints on the track"
            }
          ]
        }
      },
      {
        "category": "ask-section",
        "name": "webshop-ask-section",
        "props": {
          "question": "Where will you run most?",
          "text": "Road, trail or track changes the grip and the shoe.",
          "input": "single",
          "options": [
            {
              "label": "Road",
              "data-prompt": "I run on road"
            },
            {
              "label": "Trail",
              "data-prompt": "I run on trails"
            },
            {
              "label": "Track",
              "data-prompt": "I run on a track"
            }
          ]
        }
      }
    ]
  }
]
```

## Step 3 · Answers the surface

**User:** I run on trails _(taps Trail)_

**Why:** The surface is filled, so the response is only the size Ask. Trail Max GTX is sold out in EU 41 in STORE INFO, so 41 is not offered.

```json
[
  {
    "components": [
      {
        "category": "ask-section",
        "name": "webshop-ask-section",
        "props": {
          "question": "What size do you wear?",
          "input": "size",
          "options": [
            {
              "label": "EU 40",
              "data-prompt": "I wear EU 40"
            },
            {
              "label": "EU 42",
              "data-prompt": "I wear EU 42"
            },
            {
              "label": "EU 43",
              "data-prompt": "I wear EU 43"
            },
            {
              "label": "EU 44",
              "data-prompt": "I wear EU 44"
            },
            {
              "label": "EU 45",
              "data-prompt": "I wear EU 45"
            },
            {
              "label": "EU 46",
              "data-prompt": "I wear EU 46"
            }
          ]
        }
      }
    ]
  }
]
```

## Step 4 · Asks something off-topic

**User:** Do you ship to Norway?

**Why:** The message doesn't answer the size, so the backend sends the escape Ask: `single`, exactly two options, no `skip`. `Start a fresh page` sends the original question again.

```json
[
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
            {
              "label": "Continue where we were",
              "data-prompt": "Continue where we were"
            },
            {
              "label": "Start a fresh page",
              "data-prompt": "Do you ship to Norway?"
            }
          ]
        }
      }
    ]
  }
]
```

## Step 5 · Continues

**User:** Continue where we were

**Why:** The flow picks up where it stopped: the size Ask again, added below the escape block. Nothing is cleared.

```json
[
  {
    "components": [
      {
        "category": "ask-section",
        "name": "webshop-ask-section",
        "props": {
          "question": "What size do you wear?",
          "input": "size",
          "options": [
            {
              "label": "EU 40",
              "data-prompt": "I wear EU 40"
            },
            {
              "label": "EU 42",
              "data-prompt": "I wear EU 42"
            },
            {
              "label": "EU 43",
              "data-prompt": "I wear EU 43"
            },
            {
              "label": "EU 44",
              "data-prompt": "I wear EU 44"
            },
            {
              "label": "EU 45",
              "data-prompt": "I wear EU 45"
            },
            {
              "label": "EU 46",
              "data-prompt": "I wear EU 46"
            }
          ]
        }
      }
    ]
  }
]
```

## Step 6 · Answers the size

**User:** I wear EU 43

**Why:** Activity, surface and size are answered: the Buy result. `webshop-match-section` with the one trail shoe in stock in EU 43, a `rail` of alternatives with `why`, then one push: the Trail Max GTX cross-sell list from STORE INFO, minus the Aero Run 2 already in the rail. No Ask: the flow is done.

```json
[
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
            "badges": [
              "bestseller"
            ],
            "rating": {
              "avg": 4.6,
              "count": 97
            }
          },
          "size": "43",
          "reasons": [
            "Waterproof membrane for wet trail runs",
            "Sticky 5 mm lugs for mud and rock",
            "Rock plate keeps sharp stones out"
          ],
          "cta": {
            "label": "Add to bag",
            "data-prompt": "Add the Trail Max GTX in EU 43 to my bag"
          }
        }
      },
      {
        "category": "products-section",
        "name": "webshop-products-section",
        "props": {
          "title": "Also worth a look",
          "variant": "rail",
          "products": [
            {
              "title": "Ridge Mid",
              "subtitle": "Leather hiking boot",
              "price": 189,
              "compare-at": 219,
              "image": "photo-1575987116913-e96e7d490b8a",
              "hover-image": "photo-1600100315778-850119b19220",
              "badges": [
                "sale",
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
              "why": "Waterproof leather for slow, wet trails"
            },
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
              "why": "Lighter and on sale, for dry trails"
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
              "why": "Extra support if you roll inward"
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
              "data-prompt": "Show product Velocity Spike"
            }
          ]
        }
      },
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
              "data-prompt": "Show product Merino run sock 3-pack"
            },
            {
              "title": "Trail gaiter",
              "subtitle": "Low debris gaiter",
              "price": 29,
              "image": "photo-1655976795374-6b519928f1e1",
              "hover-image": "photo-1718248028293-934f04a578db",
              "badges": [],
              "rating": {
                "avg": 4.6,
                "count": 39
              },
              "swatches": [],
              "data-prompt": "Show product Trail gaiter"
            }
          ]
        }
      }
    ]
  }
]
```
