# saluxly.com

The landing page of Saluxly, a static site on GitHub Pages: three languages, no frameworks, no
analytics, no cookies, no third-party requests, and nothing is sent from the pages. The design and the
specification live in `design/` (`DESIGN-landing.md`, the boards in `reference/` and `screenshots/`).

## Layout of the repository

- `src/` — what is edited: `templates/` (landing, support, delete, legal, 404), `partials/` (head, bar,
  footer, contact, store, mark, pulse, phone, page, sheet), `i18n/{en,es,pt}.json` (every text of the site),
  `site.css`, `site.js`, `config.json` (launch state and store links), `legal/privacy.md` and
  `legal/terms.md` (the legal texts, in English; the source of `privacy.html` and `terms.html`, never
  edited by hand in HTML).
- `build.mjs` — generates the publishable root from `src/`: `/`, `/es/`, `/pt/`, `support.html` and
  `delete-account.html` in the three languages, `privacy.html` and `terms.html` (English only, from
  the Markdown; `## 8. …` headings get the anchor `#8`), `404.html`, `sitemap.xml`, `robots.txt`,
  `manifest.webmanifest`, and copies `site.css` and `site.js` to `assets/`. It prints the sizes
  against the 120 KB budget and warns when a meta description is outside 150–160 characters.
  `node build.mjs --publish` (or `launched: true` in `config.json`) refuses to build while a
  placeholder such as `[date Saluxly is published]` is still in any page, and writes nothing.
- `assets/` — fonts (woff2, Latin subset), images (the app screens as WebP with PNG fallback, the
  share image, the conduction mark, favicons), `site.css`, `site.js`.
- `tools/` — `fonts.sh` (subsets the typefaces from the app's font packages), `images.py` (screens,
  share image, favicons), `preview.sh`/`preview.py` (local preview), `shots.sh`
  (full-page screenshots at six widths), `cdp.mjs` (behaviour checks in headless Chrome).
- `CNAME` — the custom domain. GitHub Pages serves the repository root.

## Working on it

```sh
node build.mjs                 # publishable build (commit the result)
tools/preview.sh               # local preview at http://localhost:8080/
.venv/bin/python tools/images.py   # after changing the screens (design/screens-real/ wins over design/screens/)
tools/fonts.sh                 # after changing the typefaces
```

`tools/preview.sh` needs Python 3; `images.py` and `fonts.sh` need `python3 -m venv .venv && .venv/bin/pip install fonttools brotli pillow`.
Node 24 is enough for the build itself.

## Behaviour

Nothing is sent from the pages. `site.js` only shrinks the bar, opens the phone menu, keeps the
section when the language changes (the language links live in the footer only) and moves the impulse
through the conduction mark as the page scrolls: each live mark (`partials/pulse.html`) carries `--p`
from 0 to 1 and the stylesheet draws each fiber from it. Without the script, or with reduced motion,
every mark is whole. The pricing switch (Yearly / Monthly) is two radio inputs and CSS.

## Launch

Launched on November 5, 2026: `"launched": true`, the store URLs and `web_app_url` are in
`src/config.json`. The contact blocks are the store buttons (App Store, Google Play and "Open web
app"), the bar's button links to the final section (`#get`) and the hero note is the short one. The
official badges are per language (`assets/img/app-store-badge-{en,es,pt}.svg`,
`assets/img/google-play-badge-{en,es,pt}.png`, as Apple and Google publish them); while one is missing,
the build renders a plain text button in the site's own style instead (never a redrawn badge).
