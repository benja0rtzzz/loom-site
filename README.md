# loom-site

The documentation site for [Loom](https://github.com/benja0rtzzz/loom), built with
[Starlight](https://starlight.astro.build). Live at
**[benja0rtzzz.github.io/loom-site](https://benja0rtzzz.github.io/loom-site)**.

## Work on it

```sh
npm install
npm run dev          # http://localhost:4321/loom-site/
```

Pages are Markdown in `src/content/docs/`; the sidebar follows the folders.

## The bundle schema

`reference/bundle-schema.md` is generated from Loom, never edited here. To update it, set the Loom
commit in `loom.ref` and run:

```sh
node scripts/sync-loom.mjs ../loom
```

## For agents

Every page is also served as Markdown at its URL plus `.md`. The build writes `llms.txt` (an index of
every page), `llms-small.txt` and `llms-full.txt`.

## Publish

```sh
bash scripts/publish.sh
```

It builds the site and publishes `dist/` to the `gh-pages` branch. In the repository's Pages settings,
serve from that branch.
