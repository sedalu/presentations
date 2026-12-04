# Presentations

Conference talk decks, authored for [presenterm](https://github.com/mfontanini/presenterm).

## Talks

- **GopherCon 2026** (lightning talk) —
  [AI is a Power-up, Not a Player](gophercon/2026/slides.md)
  ([PDF](gophercon/2026/slides.pdf))
- **Config as a dependency** —
  shipping shared standards as signed, pinned releases with mise, packslip and Renovate
  ([browser deck](config-as-a-dependency/index.html))

## Working with a deck

Tooling is pinned in `.config/mise/config.toml`; run `mise install` once.

Present:

```sh
presenterm gophercon/2026/slides.md
```

Export to PDF:

```sh
presenterm --config-file .config/presenterm/config.yaml \
  --export-pdf gophercon/2026/slides.md \
  -o gophercon/2026/slides.pdf
```

The export config pins the page size at 100×28 cells
so the output doesn't depend on the size of the terminal it was exported from.
PDF export shells out to weasyprint, which mise installs from conda-forge alongside presenterm.

## Working with a browser deck

A browser deck is an `index.html` with its `deck.css` and `deck.js`,
and needs no build or server: open it straight from disk.

- Arrow keys, Space and PageUp/PageDown move through the slides and their steps;
  Home and End jump to the first and last.
- `o` shows every slide; click one to open it.
- The address ends in `#/<n>`, so a reload or a shared link keeps the place.
- Opened with `?notes` (`index.html?notes`), the page is the speaker view:
  the slide, its notes, the next slide's title, and a clock from the first key pressed.
  Every other window of the deck follows it.
- Printing gives one slide per page, every step shown, so the browser's "Save as PDF" is the export.

## Mirrors

Primary origin is the self-hosted Forgejo instance;
<https://github.com/sedalu/presentations> is a public clone.
