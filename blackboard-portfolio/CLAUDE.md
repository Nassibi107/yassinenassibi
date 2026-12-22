# Yassine Nassibi: blackboard portfolio

Build a one-page portfolio website that looks like a real blackboard: chalk handwriting, hand-drawn sketches, wooden frame. It must win two kinds of visitors: **clients** with a project and **recruiters** with a job. It should feel made by someone who codes, designs systems and thinks like a hacker.

The design is finished. Your job is to rebuild it faithfully as a clean React project, not to redesign it.

## Before you start

1. Look at `design/reference/desktop-1280.jpg` and `design/reference/phone-390.jpg`. They are the target.
2. Use `design/reference/markup.html` for exact spacing, sizes and rotations. It comes from a design tool: read values from it, but do not copy its `{{ }}` syntax, `<sc-for>` tags, inline styles or class component.
3. Use the files in `design/` as they are. Do not redraw the sketches, the portrait or the QR codes.
4. If the `design/` folder is missing, stop and ask Yassine for it.

## Stack

- Vite, React and TypeScript (strict). Function components and hooks.
- Plain CSS with custom properties. No UI library, no Tailwind, no animation library.
- Fonts served from the project, not from Google Fonts.
- Static output with `base: './'`, so it runs on Vercel, Netlify or GitHub Pages.

Suggested structure:

```text
src/
  data.ts                 all text and links, nothing hardcoded in components
  App.tsx
  components/
    ChalkFilter.tsx       the shared SVG filter, rendered once
    Sketch.tsx            inlines an SVG and draws it when it scrolls into view
    ChalkButton.tsx
    SystemMap.tsx         the Jooga simulation
    Shell.tsx             the terminal and the hidden flag
  styles/
  assets/                 copied from design/
```

## Design tokens

| Token | Value | Use |
| --- | --- | --- |
| `--board` | `#242B28` | Board, under the `board.jpg` texture (tile at 1000px) |
| `--frame` | `#7D5636` | Wooden frame around the page |
| `--ledge` | `#9A6D45` | 18px chalk ledge at the very bottom |
| `--white` | `#F4F1E6` | Main chalk, body text |
| `--yellow` | `#F7E08B` | Links, main button, highlights |
| `--pink` | `#F8AFBC` | Hacking, errors |
| `--blue` | `#9FD3EE` | Data |
| `--green` | `#AEDFA9` | Success |
| `--muted` | `#C9D2CB` | Secondary text |
| `--ink` | `#1F2623` | Text on a filled yellow button |

**Type**
- Headings: Caveat 700. `h1` is `clamp(76px, 11vw, 144px)` with line-height 0.86. `h2` is `clamp(50px, 6.6vw, 84px)` with line-height 1.
- Everything else: Patrick Hand, 22px base, line-height 1.4. Intro text is 26 to 33px.

**Layout**
- Content width 1160px, side padding `clamp(18px, 4vw, 48px)`.
- Frame: `clamp(8px, 1.4vw, 18px)` solid border around the whole page.
- About 112px between sections.

**What makes it look handmade**
- Wobbly borders, never a plain rounded rectangle. Alternate these two:
  - `border-radius: 255px 18px 225px 15px / 15px 225px 18px 255px`
  - `border-radius: 18px 235px 20px 245px / 240px 16px 225px 18px`
- Headings tilt by -1 to -2 degrees, sketches by up to 1 degree, skill rows by up to 0.5 degrees.
- The chalk filter goes on headings and sketch strokes only. Body text and the lettering inside sketches stay crisp so they are easy to read.

No cards, drop shadows, gradients, emoji or icon packs.

### Chalk filter

Render this once near the top of the page. The sketches refer to it as `url(#chalk)`.

```html
<svg aria-hidden="true" width="0" height="0" style="position:absolute">
  <defs>
    <filter id="chalk" x="-5%" y="-5%" width="110%" height="110%">
      <feTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves="2" seed="4" result="n" />
      <feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -5 3.7" result="g" />
      <feComposite in="SourceGraphic" in2="g" operator="in" result="c" />
      <feDisplacementMap in="c" in2="n" scale="2.2" xChannelSelector="R" yChannelSelector="G" />
    </filter>
  </defs>
</svg>
```

## Assets

| File in `design/` | Where it goes |
| --- | --- |
| `images/chalk-portrait.png` | Hero. Transparent background, fades out at the bottom with a CSS mask |
| `images/board.jpg` | Page background, tiles without seams |
| `fonts/caveat.woff2`, `fonts/patrick-hand.woff2` | `@font-face`, Caveat is variable 400 to 700 |
| `sketches/underline.svg` | Hero, under the name. Up to 520px wide |
| `sketches/arrow-to-portrait.svg` | Hero, beside the portrait note. 130px wide |
| `sketches/system-map.svg` | Jooga simulation. Full width of its column |
| `sketches/jooga-pitch.svg`, `sayarati-car.svg`, `oussobody-deodorant.svg`, `azirm-parcels.svg` | Projects. Full width of their column |
| `sketches/arrow-next.svg` | Between jobs. 84px wide |
| `sketches/tick.svg` | List of services. 32px wide |
| `sketches/lock.svg` | Shell section. 112px wide |
| `sketches/qr-linkedin.svg`, `sketches/qr-github.svg` | Contact |
| `sketches/chalk-sticks.svg` | Resting on the bottom ledge. Up to 420px wide |

Inline the SVGs, for example with Vite's `?raw` import. In an `<img>` they lose the page font, the chalk filter and the drawing effect.

## Page content

Use this copy exactly. Sections in this order.

### Header
Left: `yassine@1337` in yellow. Menu: Work, Skills, Experience, Contact.

### 1. Hero (`#top`)
- `h1`: **Yassine Nassibi**, with `underline.svg` below it
- Text: "Software engineer. I design the system, write the code, then try to break it."
- Buttons: **Start a project** (filled yellow) and **Offer me a job** (outline)
- Portrait on the right, with the note "me, trained at 1337" and the arrow pointing to it

Both buttons open an email to `my.yassinenassibi@gmail.com`, with the subject "New project" or "Job opportunity".

### 2. How my apps work inside (`#system`)
"This is Jooga, my football booking app, as a simplified simulation. Press a button and follow the yellow dot."

Keep the words "simplified simulation". See the Simulation section below.

### 3. Things I've built (`#work`)
Two columns on desktop, one on phones. Each project: sketch, name, description, stack.

| Project | Color | Description | Stack |
| --- | --- | --- | --- |
| Jooga | blue | Find a football pitch, book it, invite your team and split the cost. | NestJS, Prisma, PostGIS, Redis, BullMQ, Socket.IO, Stripe |
| Sayarati | pink | A marketplace to buy, sell and trade vehicles, with expert advice. | Next.js, Fastify, PostgreSQL, Sequelize |
| Oussobody | green | An online store for a 100% natural deodorant brand. | React, Express, PostgreSQL |
| Azirm Foundation Canada | yellow | An admin dashboard connected to Canada Post and Square. | React, Express, PostgreSQL |

### 4. Skills, from screen to server (`#skills`)
Six stacked chalk boxes, each in its own color.

| Layer | Color | Tools |
| --- | --- | --- |
| Interface | white | React, Next.js, Redux Toolkit, Material UI, Tailwind CSS, Bootstrap |
| API | yellow | Node.js, NestJS, Express, Fastify, REST, Prisma, Sequelize, Stripe |
| Jobs and real time | pink | BullMQ, Redis, Socket.IO |
| Data | blue | PostgreSQL, PostGIS, MongoDB |
| Infrastructure | green | Docker, Kubernetes (K3s), Argo CD, Linux, Git, AWS Cloud Fundamentals |
| Low level | white | C and C++: a Bash-like shell, an IRC server, a raycasting game |

Below: "I write TypeScript, JavaScript, Python, C and C++, test with Jest and Supertest, and connect AI models and services to web apps."

### 5. Experience (`#experience`)
Three columns in this order, joined by `arrow-next.svg`.

| Company | Color | Role | Text |
| --- | --- | --- | --- |
| NovaCode | yellow | Full stack developer, 7 months. On-site, Khouribga | Features from frontend to backend in a small startup team, with React, Redux and Material UI. |
| Axis | pink | Software engineer intern. Formerly LeetSolutions | Background jobs with BullMQ and Redis, PostgreSQL schemas and Docker for OCP's fleet management system. |
| OCP SPS | green | Full stack engineer, 6 months. Remote, Casablanca | Full stack apps with NestJS and React, and AI models that automate repetitive tasks. |

Below: "School: 1337, part of the 42 Network, 2023 to 2026, level 15.25. Before that, a diploma in full stack development, 2021 to 2023."

### 6. What I can build for you (`#build`)
A list with chalk ticks:
- Booking platforms and marketplaces
- Online stores
- Dashboards connected to your tools
- APIs and backends
- AI features that save you time

### 7. Can you hack it? (`#shell`)
"This shell works, and one file in it is encrypted. Find it and crack it." With `lock.svg` on the right. See the Shell section below.

### 8. Tell me what you need. (`#contact`)
- "For a project, send what you want to build, who it is for and when you need it. For a job, send the role and the stack."
- The same two buttons as the hero
- `my.yassinenassibi@gmail.com`, then "Khouribga, Morocco. Arabic, French and English."
- Two QR codes, side by side. Each one is also a link that opens in a new tab:
  - **LinkedIn** (white): `https://www.linkedin.com/in/yassine-nassibi-09a660252/`
  - **GitHub** (yellow): `https://github.com/Nassibi107`
- "Scan with your phone, or just tap."
- `chalk-sticks.svg` resting on the wooden ledge

## Simulation

`system-map.svg` with a yellow dot on top of it, and a list of steps beside it (below it on phones).

- Three buttons: **Book a pitch** (green), **Crash the worker** (yellow), **Try SQL injection** (pink). The active one has `aria-pressed="true"`.
- On load, show the finished "Book a pitch" run, so the area is never empty.
- On click, start again from step 1 and add one step every 750ms. The dot moves to that step's node in 480ms with ease-in-out.
- Clicking another button stops the current run. Clear the timer on unmount.
- Reserve the height of the longest list, so the page never jumps.

Dot position, as a percentage of the map's width and height:

| Node | left | top |
| --- | --- | --- |
| browser | 2.8% | 19.3% |
| api | 38.3% | 19.3% |
| db | 75% | 20% |
| queue | 39.1% | 51.7% |
| socket | 2.8% | 76.4% |
| worker | 38.3% | 76.4% |
| stripe | 75% | 76.4% |

Steps, written as node, text, color:

```text
BOOK A PITCH
browser  POST /matches                    white
api      Input valid, player signed in    white
db       Slot reserved                    blue
api      Add job: split the cost          white
queue    Job waiting                      yellow
worker   Job picked up                    green
stripe   Payment created                  green
worker   Job done                         green
socket   Tell every player                blue
browser  Match confirmed                  green

CRASH THE WORKER
browser  POST /matches                    white
api      Input valid, player signed in    white
db       Slot reserved                    blue
api      Add job: split the cost          white
queue    Worker is down, job stays safe   pink
queue    Retry with backoff               yellow
worker   Back up, job picked up           green
stripe   Payment created once             green
worker   Job done, nothing lost           green

TRY SQL INJECTION
browser  GET /pitches?city=' OR 1=1 --            pink
api      Validation rejects the input             yellow
browser  400 Bad Request                          pink
browser  Same trick, encoded: %27%20OR%201%3D1    pink
api      Rejected again                           yellow
browser  400. The database never saw it           green
```

This is only an animation. It makes no network requests.

## Shell

A chalk box with an output area 270px high that scrolls, a prompt `guest@yassine $`, and four buttons for people who don't want to type: `help`, `whoami`, `ls`, `sudo hire yassine`.

It opens with "Welcome. Type a command, or use the buttons below." followed by the result of `whoami`.

| Command | Output |
| --- | --- |
| `help` | One line per command, with aligned columns. Copy the text from `markup.html` |
| `whoami` | Yassine Nassibi, software engineer from Khouribga, Morocco.<br>1337 / 42 Network, level 15.25. |
| `stack` | TypeScript, Node.js, NestJS, React, Next.js, PostgreSQL, Redis, Docker, Kubernetes |
| `ls` | about.txt  contact.txt  flag.enc |
| `cat` | Which file? Try: cat about.txt |
| `cat about.txt` | I like knowing what happens under the button: the queue, the socket, the container. |
| `cat contact.txt` | The email, the LinkedIn and the GitHub, one per line |
| `cat flag.enc` | `xubhevotn`, then "Hint: Caesar would turn it 13 steps. Then: submit YOUR_ANSWER" |
| `submit` | Submit what? Try: submit YOUR_ANSWER |
| `submit` + right answer | Flag captured. That is where I live and code.<br>Email me with the subject "1337" and tell me how you solved it. |
| `submit` + wrong answer | Wrong flag. Read flag.enc again. |
| `sudo hire yassine` | Permission granted.<br>Next step: my.yassinenassibi@gmail.com |
| `clear` | Empties the screen |
| `cat` + unknown file | No such file. Type ls to see what is here. |
| Anything else | Command not found. Type help to see the list. |

- Ignore upper and lower case, and extra spaces.
- Keep the last 80 lines and scroll to the newest.
- **Never write the answer in plain text** in the code, comments or tests. Check it with `rot13(input) === 'xubhevotn'`.
- Print input as text, never as HTML. Look commands up in a `Map`, so typing `constructor` returns "Command not found".

## Self-erase

Added at Yassine's request on 2026-12-22.

- A chalk timer, `Self-erase in 00:40`, is fixed in the bottom-right corner from page load. It only counts while the tab is visible. Under 10 seconds it blinks.
- It has an **abort** button that stops the countdown, for visitors still reading and for accessibility (WCAG 2.2.1). `selfErase.abortable` in `data.ts` turns it off.
- At zero: a short glitch, `guest@yassine $ sudo rm -rf /board` types itself, then a chalk eraser sweeps the board on its own, row by row, dropping chalk dust, with a `wiping board… 42%` line. The last chalk ghosts fade, and the overlay lifts.
- What is left: the ledge, the chalk sticks, and a "Call admin" screen with only two buttons: **WhatsApp** (`https://wa.me/212653309066`) and **Email** (subject "Call admin").
- With `prefers-reduced-motion: reduce`, it skips the animation and shows "Call admin" directly.
- The countdown and the WhatsApp number are not in the prerendered HTML.

## Motion

Each sketch draws itself once, stroke by stroke, when it scrolls into view:

```css
@keyframes draw {
  from { stroke-dasharray: 1 1; stroke-dashoffset: 1; }
  to   { stroke-dasharray: 1 1; stroke-dashoffset: 0; }
}
.go path[pathLength] { animation: draw 700ms ease-out backwards; }
```

- The strokes in the SVG files already have `pathLength="1"`.
- Use an `IntersectionObserver` with threshold 0.12, add the class `go`, then stop observing.
- Delay each stroke by `index * min(60, 1800 / strokeCount)` milliseconds.
- Sketches must be visible without JavaScript or animation. The class only adds the effect.
- The QR codes do not animate.
- With `prefers-reduced-motion: reduce`: no drawing, no dot movement, and the simulation goes straight to its last step.

## Quality rules

- Works from 360px to 1920px wide, with no sideways scrolling.
- Real `<a>`, `<button>`, `<label>` and `<input>`. Touch targets at least 44px high. The shell input is at least 16px, so iPhones don't zoom in.
- Visible keyboard focus: 3px dashed blue outline with a 5px offset.
- Keep the `role="img"` and `aria-label` that are already on the sketches. The step list and the shell output have labels too, and the shell output uses `role="log"`.
- Page title "Yassine Nassibi, software engineer", a meta description, Open Graph tags with a 1200x630 image taken from the hero, and a favicon in the same chalk style.
- No analytics, cookies or trackers.

## Content rules

- Do not invent numbers, client quotes, dates, links or results. If something is missing, ask Yassine.
- His WhatsApp number (+212653309066) appears only on the "Call admin" screen shown after the board erases itself: Yassine asked for it on 2026-12-22. Do not add it, or any other phone number, anywhere else. The site is public.
- Do not add links on the projects until he gives them. Prepare an optional `url` field in `data.ts` that shows nothing when empty. Do the same for a CV download.

## Done when

- [ ] `npm run build` passes with no TypeScript errors
- [ ] No errors in the browser console
- [ ] Screenshots at 1280px and 390px match the two reference images
- [ ] All three simulations run to the end, and switching in the middle works
- [ ] Every shell command in the table gives the right output, including the right and wrong flag
- [ ] Both QR codes scan from a screenshot and open the right pages
- [ ] Reduced motion works
- [ ] The README explains how to run, edit `data.ts` and deploy

## Ask Yassine before going live

1. Is `github.com/Nassibi107` the right account?
2. Does the Jooga simulation match how the real app works? The steps were written from its tech stack, not from its code.
3. Does he have live links or screenshots for the projects, and a CV file to offer?
4. Where will it be hosted, and does he have a domain?
