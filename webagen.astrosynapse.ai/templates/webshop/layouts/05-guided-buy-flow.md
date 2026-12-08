# Guided buy: from a request to a match

A shopper knows they need running shoes but not which. The backend runs the Buy flow: it asks one question per turn until activity, surface and size are filled, then shows the one match. The frontend sends the last `flow` back with every prompt, unchanged, and clears the page only when a response has `reset: true` (step 1). Ask blocks stack; there is no step counter.

## Step 1 · Starts a Buy flow

**User:** I need new running shoes

**Why:** A buy request starts the Buy flow (`reset: true`, the page is cleared): the running shoes from STORE INFO, then one `webshop-ask-section` for the first missing answer, the surface. No `why` yet: nothing is answered.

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
            }
          ]
        }
      },
      {
        "category": "ask-section",
        "name": "webshop-ask-section",
        "props": {
          "question": "What surface will you run on?",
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

## Step 2 · Answers the surface

**User:** I run on trails _(taps Trail)_

**Why:** The surface is filled, so the next block is one Ask for the size, added below the first one, which stays on the page. Trail Max GTX is sold out in EU 41, so 41 is not offered.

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

## Step 3 · Asks something else

**User:** Do you ship to Norway?

**Why:** The answer doesn't fill the size, so the backend sends the escape Ask: `single`, exactly two options, no `skip`. `Start a fresh page` sends the original question again.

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

## Step 4 · Continues

**User:** Continue where we were

**Why:** The flow picks up where it stopped: the size Ask again, below the escape block. Nothing is cleared and no step counter is shown.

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

## Step 5 · Picks a size

**User:** I wear EU 43

**Why:** Activity, surface and size are filled: the Buy result. `webshop-match-section` with the one trail shoe in stock in EU 43, one `rail` of alternatives with `why`, then one push from its STORE INFO cross-sell list.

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
            "Grippy 5 mm lugs for mud and rock",
            "In stock now in EU 43"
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
              "clear": true,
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
              "clear": true,
              "why": "Lighter and cheaper for dry days"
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
              "clear": true,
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
              "data-prompt": "Show product Velocity Spike",
              "clear": true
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
              "data-prompt": "Show product Merino run sock 3-pack",
              "clear": true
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
              "data-prompt": "Show product Trail gaiter",
              "clear": true
            }
          ]
        }
      }
    ]
  }
]
```
