# Yassine Nassibi: blackboard portfolio

A one-page portfolio that looks like a blackboard, built with Vite, React and TypeScript.
It is static: `npm run build` produces a `dist/` folder you can put on any static host.

## Run it

You need Node.js 22.12 or newer.

```bash
npm install
npm run dev        # http://localhost:5173, reloads as you edit
npm test           # shell commands, flag check, optional links
npm run build      # type-check, build, prerender into dist/
npm run preview    # serve dist/ at http://localhost:4173
```

## Edit the content

All the text and links are in [`src/data.ts`](src/data.ts). Components only lay it out, so you
should not need to touch them to change words.

| To change | Edit in `data.ts` |
| --- | --- |
| Email, LinkedIn, GitHub | `email`, `links` (the QR codes are images: see below) |
| Button labels and email subjects | `actions` |
| Hero text and portrait note | `hero` |
| Simulation steps | `system.flows`. Each step is a node, a text and a colour |
| Projects | `work.projects` |
| Skills | `skills.layers` and `skills.note` |
| Jobs and school | `experience` |
| "What I can build for you" | `build.items` |
| Shell commands and replies | `shell.commands` and the messages under it |
| Contact text, location, QR labels | `contact` |

Colours are chalk names: `white`, `yellow`, `pink`, `blue`, `green` or `muted`.

### Optional links

These show nothing while they are empty:

- **Project links.** Set `url` on a project to add a "See it live" link under it.
- **CV.** Put the PDF in `public/` (for example `public/yassine-nassibi-cv.pdf`) and set
  `cv.url` to `'./yassine-nassibi-cv.pdf'`. A "Download my CV" link appears under the email.

### Add a project

Add the sketch to `src/assets/sketches/`, import it at the top of `data.ts` with `?raw`, and add
an entry to `work.projects`. The tilt of each sketch repeats every four projects.

### Shell flag

`flag.enc` holds `flagCipher` in `data.ts`. `submit` checks `rot13(input) === flagCipher`, so
the answer is never written in plain text. Keep it that way in code, comments and tests.

### QR codes

`src/assets/sketches/qr-linkedin.svg` and `qr-github.svg` encode the two profile URLs. If a URL
changes, the QR code must be regenerated too, or it will still open the old page.

## How it is built

- `src/data.ts`: all text and links.
- `src/sections/`: one component per section, in page order.
- `src/components/`:
  - `ChalkFilter`: the SVG filter that makes headings and strokes grainy, rendered once.
  - `Sketch`: inlines an SVG and draws it stroke by stroke when it scrolls into view.
  - `ChalkButton`: the hand-drawn buttons.
  - `SystemMap`: the Jooga simulation.
  - `Shell`: the terminal and the hidden flag.
- `src/lib/shell.ts`: what each shell command prints, kept apart so it can be tested.
- `src/styles/`: plain CSS. The colours and sizes are custom properties in `tokens.css`.
- `src/assets/`: copied from `design/`. Use the files as they are.

`npm run build` builds the site, then renders the page once with React and writes the HTML into
`dist/index.html` ([`scripts/prerender.mjs`](scripts/prerender.mjs)). The page can be read without
JavaScript and link previews see real text. In the browser, React takes over that HTML.

Sketches are drawn by default. The animation only replays the strokes. With
`prefers-reduced-motion`, nothing animates and the simulation jumps straight to its last step.

## Deploy

Every host needs the same two settings:

- **Build command:** `npm run build`
- **Output folder:** `dist`

If this folder is not the root of the repository, set the host's root (or base) directory to
`blackboard-portfolio`.

Paths are relative (`base: './'`), so the site works at a domain root or in a subfolder such as
`username.github.io/portfolio/`.

### Link previews

Link previews need an absolute image URL. Once the domain is known, build with it:

```bash
SITE_URL=https://your-domain.com npm run build
```

This makes `og:image` absolute and adds `og:url` and a canonical link. On Vercel or Netlify, add
`SITE_URL` as an environment variable in the project settings.

### Vercel

Import the repository, set the root directory to `blackboard-portfolio`, and keep the detected
Vite settings.

### Netlify

New site from Git. Set the base directory to `blackboard-portfolio`, the build command to
`npm run build`, and the publish directory to `dist`.

### GitHub Pages

In the repository settings, under Pages, choose **GitHub Actions** as the source. Then add
`.github/workflows/pages.yml` at the root of the repository:

```yaml
name: Deploy to GitHub Pages
on:
  push:
    branches: [main]
permissions:
  contents: read
  pages: write
  id-token: write
jobs:
  deploy:
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    defaults:
      run:
        working-directory: blackboard-portfolio
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: npm
          cache-dependency-path: blackboard-portfolio/package-lock.json
      - run: npm ci
      - run: npm test
      - run: npm run build
      - uses: actions/upload-pages-artifact@v3
        with:
          path: blackboard-portfolio/dist
      - id: deployment
        uses: actions/deploy-pages@v4
```

## Images in `public/`

- `favicon.svg`: a chalk "Y" on the board, inside the wooden frame.
- `apple-touch-icon.png`: the same icon at 180×180.
- `og-image.jpg`: a 1200×630 picture of the hero, used for link previews. If you change the
  hero, retake it: open the built site at 1600×840 and save that view at 75% scale.

The site has no analytics, cookies or trackers.
