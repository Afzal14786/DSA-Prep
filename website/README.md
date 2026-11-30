# DSA Archive site

This Docusaurus app turns the repository's existing Markdown and C++ archive into a searchable learning site. The generated pages in `.generated/`, the source copies in `static/source/`, and the indexes in `static/data/` are build output; do not edit them by hand.

## Run locally

```sh
npm install
npm start
```

The `prestart` script generates the site content before the development server starts. To produce the static site, run:

```sh
npm run build
```

The `prebuild` script refreshes generated content before Docusaurus builds the pages. The built site is written to `build/` and can be previewed with `npm run serve`.

## Update content

- Edit topic explanations in the existing repository `README.md` files.
- Add or update the canonical implementation in its existing `.cpp` file.
- Add site-only supplementary guides under `content/` when an explanation helps readers move beyond the current notes.
- Keep existing README explanations and solution approaches. Add context, traces, proof sketches, and trade-off notes around them.
- Use `$...$` and `$$...$$` for inline and display math. The site renders these with KaTeX.

The content generator runs on each start and production build, so the site does not require a manually maintained second copy of repository notes or code.

## Site identity and profile links

- The custom site mark is `static/img/dsa-mark.svg`.
- The owner-provided profile URLs and public contact address are centralized in `src/data/profileLinks.ts`.
- Brand SVG sources and attribution are documented in `static/img/brands/SOURCES.md`.
