# Landing page source

The prototype's landing page (`../prototype/landing.html` and `../prototype/landing/`) is the live webAgen website's scroll landing: what `webagen.astrosynapse.ai/website/` shows before the chat starts. It's built from the `AstroSynapseLab/web-a-gen` source, so it stays identical to the app, 3D scroll scene included.

| File | What it is |
|---|---|
| `landing.tsx` | the entry: the app's landing component in its providers, without the agent socket |
| `landing.html` | the page shell (fonts, `frame.js`) |
| `vite.config.ts` | builds one self-contained script that also works opened from disk |
| `build.sh` | runs the build |

The prototype has no agent behind it: questions in the chat input do nothing, and the nav at the top is visual only.

## Rebuild

With a checkout of web-a-gen (its `web/` dependencies are installed on the first run):

```
webagen.astrosynapse.ai/templates/website/landing-src/build.sh /path/to/web-a-gen
python3 build.py
```

Then commit the changes. `build.sh` prints which web-a-gen commit it was built from.
