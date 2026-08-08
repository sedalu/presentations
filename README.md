# Presentations

Conference talk decks, authored for [presenterm](https://github.com/mfontanini/presenterm).

## Talks

- **GopherCon 2026** (lightning talk) —
  [AI is a Power-up, Not a Player](gophercon/2026/slides.md)
  ([PDF](gophercon/2026/slides.pdf))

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

## Mirrors

Primary origin is the self-hosted Forgejo instance;
<https://github.com/sedalu/presentations> is a public clone.
