# Pantone Colours of the Year

A tiny, single-page site that visualises Pantone’s **Colour of the Year** picks as a grid of clickable swatches.

* **Repo:** [https://github.com/davorg/pantone](https://github.com/davorg/pantone)
* **Live site:** [https://davorg.dev/pantone](https://davorg.dev/pantone)

## What it does

When you open the site you’ll see a grid of small squares—one per *colour* listed (years with multiple colours appear multiple times).

* The page starts with a white background.
* Click a swatch to:

  * set the page background to that colour
  * reveal the colour details immediately below the grid
* The year label inside each swatch automatically switches between **black** and **white** for legibility.
* Each selection has a shareable URL, e.g. https://davorg.dev/pantone/2026/.
* For years with two colours, the second colour has its own URL, e.g. https://davorg.dev/pantone/2021/illuminating/.
* Existing `#year` links still work and are upgraded to the new URLs.
* Open Graph and Twitter cards show a 1200 × 630 PNG with the selected colour's background, name, and year. The default card shows a fan of colour swatches.

## Tech

* Plain **HTML/CSS/JavaScript**, served directly by GitHub Pages
* Google Fonts (Cormorant Garamond + Inter) for a “classy” look
* Colour data embedded as JSON in `assets/app.js`
* Pre-generated HTML pages and PNGs so social crawlers receive the correct metadata without running JavaScript

## Data source

The colour list is derived from the “Color of the Year” section of the Pantone Wikipedia article:

* [https://en.wikipedia.org/wiki/Pantone](https://en.wikipedia.org/wiki/Pantone)

## Local development

Run a local server to test selection URLs and browser history:

### Python

```bash
python3 -m http.server 8000
```

Then visit:

* [http://localhost:8000/](http://localhost:8000/)

### Node

```bash
npx serve
```

## Updating colours or share images

Edit the colour data in `assets/app.js` and the shared page layout in `index.html`.
Then regenerate the year pages and images:

```bash
python3 -m pip install -r scripts/requirements.txt
python3 scripts/generate-social.py
```

Commit the generated year directories, `assets/og/`, and updated `index.html` alongside your source changes. GitHub Pages serves these files directly; deployment needs no Python or build command. Regenerate after changing the page template, colour data, image design, or metadata.

The generator uses bundled Liberation fonts under the SIL Open Font License (see `assets/fonts/LICENSE`).

## Deploy

The site is published via GitHub Pages to:

* [https://davorg.dev/pantone](https://davorg.dev/pantone)

(See the repository settings / Pages configuration for the current publishing branch and path.)

## Contributing

PRs welcome—especially for:

* improving accessibility (keyboard navigation, focus states, ARIA)
* alternative layouts (e.g. exactly one swatch per year with split/gradient for multi-colour years)
* moving the colour list into a separate JSON file and loading it at runtime

## Licence

MIT

