# deepanshujha.github.io

Personal portfolio of **Deepanshu Jha**, AI Engineer at Korza.

**Live:** https://deepanshujha.github.io

Built with [Astro](https://astro.build) and Tailwind CSS. It's a static site, deployed to GitHub Pages on every push to `main`.

## Features

- Agent-boot terminal intro that plays once per session, can be skipped, and switches to a static version for reduced motion
- Neural-network hero background that reacts to the pointer
- Experience timeline, projects, skills and achievements
- "Building now" card for TradeAI with an animated pipeline
- Beyond work section with live Chess.com ratings, fetched in the browser
- Dark and light themes, mobile navigation, a custom 404 page, an OG share image and a sitemap
- Works without JavaScript: the intro and scroll reveals fall back safely

## Editing content

All text lives in **[`src/data/profile.ts`](src/data/profile.ts)**: profile, experience, projects, TradeAI, hobbies, skills and education. Edit it and push; the site redeploys in about a minute.

| What | Where |
|---|---|
| Page layout and sections | `src/pages/index.astro` |
| Intro animation | `src/components/Intro.astro` |
| Hero background | `src/components/NeuralBg.astro` |
| Theme colours and animations | `src/styles/global.css` |
| Meta tags, theme and intro bootstrap | `src/layouts/Layout.astro` |
| Static files (OG image, résumé, robots, sitemap) | `public/` |

## Development

Requires Node 22 or later.

```sh
npm install
npm run dev       # http://localhost:4321
npm run build     # outputs to dist/
npm run preview   # serves the built site
```

## Deployment

`.github/workflows/deploy.yml` builds with `withastro/action` and publishes to GitHub Pages on every push to `main`.
