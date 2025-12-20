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
* You can link directly to a particular year using a URL fragment, e.g. https://davorg.dev/pantone/#2026

## Tech

* Plain **HTML/CSS/JavaScript** (no build step)
* Google Fonts (Cormorant Garamond + Inter) for a “classy” look
* Colour data embedded as JSON in the page

## Data source

The colour list is derived from the “Color of the Year” section of the Pantone Wikipedia article:

* [https://en.wikipedia.org/wiki/Pantone](https://en.wikipedia.org/wiki/Pantone)

## Local development

Because this is static HTML, you can simply open the file in a browser.

If you prefer running a local server (recommended for testing any future JS changes):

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

