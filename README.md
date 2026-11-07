# Portfolio

The source for https://codemanethan.github.io. It's a static Astro site, and GitHub Actions builds and deploys it to GitHub Pages on every push to `main`.

## Pages

- `/`: the hero (role line, résumé and email buttons, headshot), the project cards, About, and the contact links. The page has no client island; `npm run check` fails if one appears.
- `/projects/<slug>/`: one page per project, built from its markdown file.
- `/genesis/`: the full Genesis valley. `/genesis/days/` is its archive of recent valleys. The old `/days` URL redirects there.
- `/notes/`: built with `noindex` and left out of the sitemap until the first note is published.
- `/Ethan-Plunk-Resume.pdf`: the résumé, served from `public/`.
- `/sitemap-index.xml` (from `@astrojs/sitemap`) and `/robots.txt` (in `public/`).
- `/catalog/` and `/designs/...` render under `astro dev` only and emit nothing in a build. `src/pages/_designs/` isn't routed at all; it's an archive of earlier design trials.

## Adding a project

Create `src/content/projects/<slug>.md`:

```markdown
---
title: My Project
summary: One or two sentences for the card.
tech: [Python, Flask]
status: public          # public | private | soon
repo: https://github.com/CodeManEthan/my-project   # shown when status is public
demo: https://example.com                          # optional live demo link
screenshot: /screenshots/my-project.png            # optional, 1600x900
alt: "What the screenshot shows, in one sentence."
try:                                               # optional, at most 3 steps
  - Open the demo and sign in with the demo account.
  - Open a report and click a row to see its transactions.
order: 8                # lower numbers come first in the grid
---

## Overview

The markdown body becomes the project page.
```

The fields, in the order the schema in `src/content.config.ts` has them:

- `status`: `public` shows a Source link to `repo`, `private` shows "Source private" as plain text, and `soon` shows a "Coming soon" badge.
- `image`: a made graphic, such as a diagram, under `public/images/`. The card and the page use it before `screenshot`.
- `screenshot`: a 16:9 screenshot under `public/screenshots/`. A card with neither `image` nor `screenshot` gets a text tile.
- `alt`: one sentence on what the picture shows, used as the alt text on the card and the page. Set it whenever `image` or `screenshot` is set. `npm run check` fails without it, and also fails if an alt on the built pages is only the project's title or "<title> screenshot".
- `try`: up to three short steps for a first visit to the demo, in plain text (no markdown). The project page shows them as a numbered "Try this" box under the links; cards don't show it. More than three fails the build.
- `featured` is still in the schema, but nothing reads it: every card is the same size.

Write the body sections in this order, using the ones the project needs: Overview, Highlights, How it works, Status.

Entries that aren't ready to publish live in `drafts/`, which is not built.

## Development

```sh
npm ci
npm run dev        # localhost:4321
npm run build      # production build to ./dist/
npm run check      # the build checks, run after a build
npm run preview    # serve ./dist/
```

There is no test runner. The gate is `npm run build` followed by `npm run check` (`scripts/check.mjs`). It checks that:

- the first page has no client island;
- the copy sweep (`scripts/check-copy.mjs`) finds none of its banned phrases in `src/content` and `src/pages`;
- the palette in `Base.astro` equals `scripts/brand.py` and meets the contrast floors (`scripts/contrast.py`);
- every page has its preview tags, and their images are in `dist/`;
- `robots.txt` and the sitemap exist, and no page in the sitemap carries `noindex`;
- every project with a picture has `alt`, every image the cards and project pages use is in `dist/`, the résumé PDF is there, and the headshots stay under 100 KB (`headshot.webp`) and 30 KB (`headshot-sm.webp`).

### Before a push: the phone check

The deploy workflow has no Chrome, so the phone check isn't in CI. Run it by hand before pushing, against a preview of the build:

```sh
npm run build
npx astro preview --port 4395
node scripts/phone-check.mjs http://localhost:4395
```

It loads `/` and every project page at 360, 390, 820 and 1440 wide, and fails on horizontal scroll, on a hidden Projects link in the header below 480 wide, or on a hero with no visible headshot. It needs Chrome at `/usr/bin/google-chrome`. Stop the preview afterwards.

## Scripts

- `check.mjs`, `check-copy.mjs`, `contrast.py`, `brand.py`: the build checks above. `brand.py` holds the palette and faces once.
- `phone-check.mjs`: the phone check above.
- `draw-one-record.mjs`: draws the One Record, Many Bells diagram from the colour tokens in `Base.astro`, writing `public/images/one-record-many-bells.svg` and a 1600x900 PNG next to it. Run it again after a palette change.
- `make_og.py`: the default preview image (`public/og/default.png`) and the draft entries' card images.
- `make_contours.mjs`: the contour background trial's `public/bg/contour.svg`.
- `screenshot.mjs`, `screenshot-zoom.mjs`: puppeteer screenshots of a dev server on `localhost:4321`.
- `build-world.mjs`, `tick-world.mjs`: build and advance the Vale's world in `src/data/world.json`. The Vale isn't routed any more, so these only matter if it comes back.

The browser scripts use puppeteer-core with Chrome at `/usr/bin/google-chrome`.

## Genesis

The valley at `/genesis/`, its `/genesis/days/` archive, and the sprite catalog all come from https://github.com/CodeManEthan/genesis. That repo holds the generator, the timeline, the renderer, the sprite art, and the harnesses that gate changes to them. Its README documents the determinism contract and the `?seed=` / `?day=` / `?t=` / `?pace=` / `?perf=` URL params.

This site installs it as a git dependency, so the lockfile pins one commit of it. To pick up new genesis work:

```sh
npm update @codemanethan/genesis
```

Then commit the lockfile change. That is what moves the deployed site.

## Structure

- `src/content/projects/`: one markdown file per project.
- `src/content.config.ts`: the frontmatter schema for projects and notes.
- `src/layouts/Base.astro`: the header, footer, palette tokens and page metadata.
- `src/pages/index.astro`: the first page (hero, cards, About).
- `src/pages/projects/[slug].astro`: the project page template.
- `src/pages/genesis/`: the valley and its archive, rendered from the genesis package.
- `src/components/ProjectCard.astro`: the card.
- `src/components/Background.astro`: the page background, wandering dots that fade in and out. From 1120px wide they're faded out behind the main column and stay in the margins; narrower, the whole layer is dimmer. They hold still when the system asks for reduced motion. The Genesis pages have no background layer.
- `astro.config.mjs`: the site URL, the sitemap, and the `/days` redirect.
- `public/`: the résumé, headshots, screenshots, images, fonts and `robots.txt`.
- `drafts/`: unpublished project entries.
- `.github/workflows/deploy.yml`: build and deploy to GitHub Pages.

`Hero3D.tsx`, `ValeHome.astro`, `ArchipelagoHome.astro` and `src/components/designs/` are earlier front-page designs, kept but not used by any page a build emits.
