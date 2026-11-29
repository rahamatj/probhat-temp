# দৈনিক প্রভাত: Bangla news portal template

A multi-page Bangla news portal, inspired by the layout of large Bangladeshi news sites, built with **Tailwind CSS v4**.
The build step generates plain static HTML in `dist/`, which you can host anywhere (Netlify, Vercel, S3, cPanel, etc.).

## Quick start

```bash
npm install
npm run dev        # build + watch + local server at http://localhost:5173 (PORT=xxxx to change)
npm run build      # production build into dist/ (minified CSS)
npm run serve      # serve the existing dist/ folder
```

## Pages (165 generated)

| Page | File |
| --- | --- |
| Home | `index.html` |
| Latest news (timeline + category filter) | `latest.html` |
| Category pages ×12 (opinion has its own layout) | `bangladesh.html`, `politics.html`, `world.html`, `business.html`, `opinion.html`, `sports.html`, `entertainment.html`, `lifestyle.html`, `technology.html`, `education.html`, `health.html`, `jobs.html` |
| Article detail (one is a live blog) | `news/{id}.html` |
| Topic / tag | `topic/{slug}.html` |
| Author profile | `author/{id}.html` |
| Videos + video detail | `videos.html`, `video/{id}.html` |
| Photo galleries + gallery with lightbox | `photos.html`, `photo/{id}.html` |
| Search (client-side) | `search.html?q=…` |
| Archive by date | `archive.html` |
| My area (division → district) | `my-area.html` |
| E-paper | `epaper.html` |
| About, contact, advertise, privacy, terms | `about.html`, `contact.html`, … |
| Login, register, 404 | `login.html`, `register.html`, `404.html` |

## Project structure

```
build.mjs              tiny static generator (no dependencies besides Tailwind)
src/data.mjs           all demo content: categories, articles, authors, videos…  ← replace with your CMS/API
src/lib.mjs            helpers (Bangla digits, relative URLs, dates)
src/components.mjs     header, nav, drawer, footer, cards, sidebar, layout
src/pages/*.mjs        one module per page type; pages/index.mjs registers every page
src/styles.css         Tailwind entry + theme tokens (colors, fonts)
src/assets/main.js     client JS: menu, search, tabs, poll, lightbox, e-paper, share, comments…
```

## Customising

- **Brand colours and fonts**: the `@theme` block in `src/styles.css` (`--color-brand-*`, `--font-*`).
- **Site name, address, contact**: `site` in `src/data.mjs`.
- **Images**: placeholders come from picsum.photos via `img()` in `src/lib.mjs`. Point it at your CDN.
- **Video**: `SAMPLE_VIDEO` in `src/pages/media.mjs`.
- Forms (contact, login, comments, newsletter, poll) are front-end demos. Connect them to your backend.

All names, quotes and events in the demo content are fictional.
