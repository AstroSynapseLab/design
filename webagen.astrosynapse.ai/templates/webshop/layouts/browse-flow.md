# Browse flow: from a look around to the right branch

A shopper wants to look around without a product in mind. The backend runs the Browse flow: it first asks who they are shopping for, then follows the branch they pick: Me hands over to the Buy flow, A gift narrows the gift list, Just looking shows inspiration, Deals shows the sale list. Earlier Ask blocks stay on the page and stay usable, so the shopper can go back and pick another branch; nothing inside the flow sends `clear`.

## Step 1 · Starts the flow

**User:** I'd like to have a look around

**Why:** A browse request starts the Browse flow on a fresh page: the STORE INFO best sellers, then one Ask for the audience. No `why` yet, since nothing is answered.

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
          "question": "Who are you shopping for?",
          "input": "single",
          "options": [
            {
              "label": "Me",
              "data-prompt": "I'm shopping for me"
            },
            {
              "label": "A gift",
              "data-prompt": "I'm looking for a gift"
            },
            {
              "label": "Just looking",
              "data-prompt": "I'm just looking"
            },
            {
              "label": "Deals",
              "data-prompt": "Show me the deals"
            }
          ]
        }
      }
    ]
  }
]
```

## Step 2 · Picks A gift

**User:** I'm looking for a gift _(taps A gift)_

**Why:** The A gift branch: the first eight products of the STORE INFO `Gifts under €30` list, in order, then a `text` Ask for the recipient with quick answers and a `skip`.

```json
[
  {
    "components": [
      {
        "category": "products-section",
        "name": "webshop-products-section",
        "props": {
          "title": "Gifts under €30",
          "variant": "grid",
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
              "title": "Crew sock 3-pack",
              "subtitle": "Classic cotton crew",
              "price": 19,
              "image": "photo-1774414048830-bff390f869a4",
              "hover-image": "photo-1629892679977-4a60230d1aab",
              "badges": [],
              "rating": {
                "avg": 4.6,
                "count": 244
              },
              "swatches": [],
              "data-prompt": "Show product Crew sock 3-pack"
            },
            {
              "title": "Football sock",
              "subtitle": "Knee-high match sock",
              "price": 15,
              "image": "photo-1789925941480-aebc24c038af",
              "hover-image": "photo-1774346865420-ac98ef6cb531",
              "badges": [],
              "rating": {
                "avg": 4.5,
                "count": 88
              },
              "swatches": [
                "#d6341f",
                "#13213a",
                "#f3f3f1"
              ],
              "data-prompt": "Show product Football sock"
            },
            {
              "title": "Shin guard",
              "subtitle": "Slip-in carbon-look",
              "price": 24,
              "image": "photo-1789925941480-aebc24c038af",
              "badges": [],
              "rating": {
                "avg": 4.5,
                "count": 66
              },
              "swatches": [],
              "data-prompt": "Show product Shin guard"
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
              "data-prompt": "Show product Run cap"
            },
            {
              "title": "Shoe care kit",
              "subtitle": "Cleaner, brush, cloth",
              "price": 19,
              "image": "photo-1656164753657-8ff832063a71",
              "badges": [],
              "rating": {
                "avg": 4.5,
                "count": 210
              },
              "swatches": [],
              "data-prompt": "Show product Shoe care kit"
            },
            {
              "title": "Compression sock",
              "subtitle": "Knee-high running sock",
              "price": 25,
              "image": "public/items/compression-sock.jpg",
              "badges": [
                "new"
              ],
              "rating": {},
              "swatches": [
                "#f1efe9",
                "#1b1b1b"
              ],
              "data-prompt": "Show product Compression sock"
            }
          ]
        }
      },
      {
        "category": "ask-section",
        "name": "webshop-ask-section",
        "props": {
          "question": "Who is the gift for?",
          "text": "A few words help: their sport, or what they love.",
          "input": "text",
          "options": [
            {
              "label": "A runner",
              "data-prompt": "It's for a runner"
            },
            {
              "label": "A football fan",
              "data-prompt": "It's for a football fan"
            },
            {
              "label": "A hiker",
              "data-prompt": "It's for a hiker"
            }
          ],
          "skip": {
            "label": "Just browsing",
            "data-prompt": "Skip this question"
          }
        }
      }
    ]
  }
]
```

## Step 3 · Names the recipient

**User:** It's for a football fan _(taps A football fan)_

**Why:** The gifts under €30 for football as `grid-large`, each with a `why` tied to the answer. The branch is answered, so no Ask follows.

```json
[
  {
    "components": [
      {
        "category": "products-section",
        "name": "webshop-products-section",
        "props": {
          "title": "For a football fan",
          "variant": "grid-large",
          "products": [
            {
              "title": "Football sock",
              "subtitle": "Knee-high match sock",
              "price": 15,
              "image": "photo-1789925941480-aebc24c038af",
              "hover-image": "photo-1774346865420-ac98ef6cb531",
              "badges": [],
              "rating": {
                "avg": 4.5,
                "count": 88
              },
              "swatches": [
                "#d6341f",
                "#13213a",
                "#f3f3f1"
              ],
              "data-prompt": "Show product Football sock",
              "why": "Knee-high match socks in club red"
            },
            {
              "title": "Shin guard",
              "subtitle": "Slip-in carbon-look",
              "price": 24,
              "image": "photo-1789925941480-aebc24c038af",
              "badges": [],
              "rating": {
                "avg": 4.5,
                "count": 66
              },
              "swatches": [],
              "data-prompt": "Show product Shin guard",
              "why": "Slips into any boot on match day"
            },
            {
              "title": "Match shorts",
              "subtitle": "Club home shorts 26/27",
              "price": 29,
              "image": "public/items/match-shorts.jpg",
              "badges": [
                "new"
              ],
              "rating": {},
              "swatches": [
                "#f4f4f2"
              ],
              "data-prompt": "Show product Match shorts",
              "why": "The club's home shorts for 26/27"
            }
          ]
        }
      }
    ]
  }
]
```

## Step 4 · Goes back and picks Deals

**User:** Show me the deals _(taps Deals on the first Ask, still on the page)_

**Why:** The Deals branch: `webshop-deals-section` with the STORE INFO `Sale` list in order, each with `compare-at`, then one price Ask with the Sale price bands from STORE INFO plus `Any budget`.

```json
[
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
              "title": "Strike FG",
              "subtitle": "Firm-ground football boot",
              "price": 119,
              "compare-at": 149,
              "image": "photo-1529900748604-07564a03e7a6",
              "hover-image": "photo-1620650663852-9ff13eb84d8f",
              "badges": [
                "sale"
              ],
              "rating": {
                "avg": 4.5,
                "count": 156
              },
              "swatches": [
                "#f26a21",
                "#2f54c9",
                "#f3f3f1"
              ],
              "data-prompt": "Show product Strike FG"
            },
            {
              "title": "City Knit",
              "subtitle": "Knit lifestyle sneaker",
              "price": 89,
              "compare-at": 109,
              "image": "photo-1562183241-b937e95585b6",
              "hover-image": "photo-1590333748338-d629e4564ad9",
              "badges": [
                "sale",
                "new"
              ],
              "rating": {
                "avg": 4.4,
                "count": 29
              },
              "swatches": [
                "#8a8c91",
                "#d6341f"
              ],
              "data-prompt": "Show product City Knit"
            },
            {
              "title": "Flux Trainer",
              "subtitle": "Cross-training shoe",
              "price": 119,
              "compare-at": 139,
              "image": "photo-1606107557195-0e29a4b5b4aa",
              "hover-image": "photo-1517836357463-d25dfeac3438",
              "badges": [
                "sale",
                "new"
              ],
              "rating": {
                "avg": 4.4,
                "count": 38
              },
              "swatches": [
                "#1b1b1b",
                "#8a8c91"
              ],
              "data-prompt": "Show product Flux Trainer"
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
              "title": "Retro jersey No. 24",
              "subtitle": "Red and white, 1990s cut",
              "price": 69,
              "compare-at": 89,
              "image": "photo-1577212017308-55c4d60d2609",
              "hover-image": "photo-1585925452553-03549ee41dc9",
              "badges": [
                "sale",
                "low-stock"
              ],
              "rating": {
                "avg": 4.4,
                "count": 57
              },
              "swatches": [],
              "data-prompt": "Show product Retro jersey No. 24"
            }
          ],
          "action-label": "View all deals",
          "data-prompt": "Show category Sale"
        }
      },
      {
        "category": "ask-section",
        "name": "webshop-ask-section",
        "props": {
          "question": "What would you like to spend?",
          "input": "price",
          "options": [
            {
              "label": "Under €100",
              "data-prompt": "I want to spend under €100"
            },
            {
              "label": "€100–€150",
              "data-prompt": "I want to spend €100 to €150"
            },
            {
              "label": "Over €150",
              "data-prompt": "I can spend over €150"
            },
            {
              "label": "Any budget",
              "data-prompt": "Any budget is fine"
            }
          ],
          "skip": {
            "label": "Skip",
            "data-prompt": "Skip this question"
          }
        }
      }
    ]
  }
]
```

## Step 5 · Goes back and picks Just looking

**User:** I'm just looking _(taps Just looking on the first Ask)_

**Why:** The Just looking branch: the STORE INFO homepage editorial, then the products the guide is about. There is nothing to ask yet, so no Ask follows; the first Ask is still there to pick another branch.

```json
[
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
      },
      {
        "category": "products-section",
        "name": "webshop-products-section",
        "props": {
          "title": "For the trail",
          "variant": "grid",
          "products": [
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
              "data-prompt": "Show product Run cap"
            }
          ]
        }
      }
    ]
  }
]
```

## Step 6 · Picks Me

**User:** I'm shopping for me _(taps Me on the first Ask)_

**Why:** Me hands the shopper over to the Buy flow, without clearing the page: its first missing answer is the activity, so the response is that one Ask. From here the flow continues as in the Buy flow example.

```json
[
  {
    "components": [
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
