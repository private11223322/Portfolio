# Muhammad Mujtaba — AI/ML Engineer

A portfolio built as an interactive engineering journal, and containerized with
Docker. The site is a React + TypeScript single-page application compiled by
Vite and served by Nginx **from inside a container** — the Dockerfile is the
actual deployment mechanism, not an afterthought.

**Live:** deployed on [Render](https://render.com) from this Dockerfile.

---

## Contents

- [Stack](#stack)
- [Quick start](#quick-start)
- [Docker](#docker)
- [Deployment to Render](#deployment-to-render)
- [Project structure](#project-structure)
- [Design notes](#design-notes)
- [Accessibility & performance](#accessibility--performance)

---

## Stack

| Layer      | Technology                                  |
| ---------- | ------------------------------------------- |
| UI         | React 19, TypeScript                        |
| Build      | Vite                                        |
| Styling    | Tailwind CSS v4 (CSS-first `@theme` tokens) |
| Motion     | Framer Motion                               |
| Icons      | Lucide React                                |
| Routing    | React Router                                |
| Web server | Nginx (Alpine)                              |
| Container  | Docker, multi-stage build                   |

Fonts (Geist, Geist Mono, Newsreader) are **self-hosted** as latin-subset
`woff2` files, so the site makes no third-party network requests at runtime.

---

## Quick start

Requires Node 20+.

```bash
npm install
npm run dev        # http://localhost:5173
```

Other scripts:

```bash
npm run build      # type-check (tsc -b) then build to dist/
npm run preview    # serve the production build locally
npm run lint       # oxlint
```

---

## Docker

The image is built in two stages: a Node stage compiles the application, and a
clean Nginx stage serves the result. None of the build toolchain ships in the
final image.

```text
Node build environment
        ↓  npm ci
        ↓  npm run build
      dist/
        ↓  COPY --from=build
Nginx production image
        ↓
   Docker container
```

### Build and run

```bash
docker build -t muhammad-mujtaba-portfolio .
docker run --rm -p 8080:80 muhammad-mujtaba-portfolio
```

The site is then available at **http://localhost:8080**.

### Docker Compose

```bash
docker compose up --build
```

Also served at **http://localhost:8080**. Stop with `docker compose down`.

### Verifying a running container

```bash
./verify-container.sh                 # defaults to http://localhost:8080
./verify-container.sh http://localhost:3000
```

Checks routing and SPA deep links, the health endpoint, asset caching and gzip,
the document title, and the security headers.

### What the container does

- Serves the compiled SPA from `/usr/share/nginx/html`.
- Falls back to `index.html` for client-side routes, so deep links such as
  `/work/multi-agent-research-assistant` resolve correctly on a hard refresh.
- Sends `Cache-Control: public, max-age=31536000, immutable` for content-hashed
  assets and `no-cache` for `index.html`, so deploys are picked up immediately
  while assets stay cached.
- Enables gzip, sets `X-Content-Type-Options`, `X-Frame-Options`,
  `Referrer-Policy` and `Permissions-Policy`, and hides the Nginx version.
  These live in `security-headers.conf` and are `include`d by the server block
  *and* by every `location` that sets its own `add_header` — Nginx does not
  merge `add_header` across levels, so a location defining one would otherwise
  silently drop all of them.
- Exposes `/healthz` and `/health` (same response) for platform health checks —
  Render's blueprint probes `/healthz`, SnapDeploy and others default to `/health`.

`nginx.conf` is installed as `/etc/nginx/templates/default.conf.template`. The
Nginx entrypoint substitutes `${PORT}` at container start — it defaults to `80`
locally and takes whatever value the hosting platform injects.

---

## Deploying to a container platform

The image is self-contained and portable: it reads `${PORT}` at start and binds
`0.0.0.0`, so it runs unmodified on any Docker host.

### SnapDeploy

SnapDeploy is Docker-native and builds this Dockerfile directly.

1. Push the repository to GitHub.
2. In the dashboard choose **New Container → Import from GitHub** and select
   the repo. The Dockerfile at the root is detected automatically.
3. Set the container **port to `80`** (what this image `EXPOSE`s). If the
   platform injects its own `PORT`, the Nginx template picks it up instead —
   both paths work.
4. Health check path: `/health`.
5. Deploy.

Free-tier containers auto-sleep after ~15 minutes idle and wake on the next
request, so the first visit after a quiet period is slow.

## Deployment to Render

The deployed site is **built from the Dockerfile**, not published as a static
site. The full workflow:

```text
LOCAL DEVELOPMENT
        ↓
DOCKER BUILD          docker build -t muhammad-mujtaba-portfolio .
        ↓
DOCKER RUN            docker run --rm -p 8080:80 muhammad-mujtaba-portfolio
        ↓
LOCAL VERIFICATION    http://localhost:8080
        ↓
GITHUB                git push
        ↓
RENDER                new Web Service, runtime: Docker
        ↓
DOCKER BUILD          Render builds this Dockerfile
        ↓
PUBLIC WEBSITE        served over HTTPS
```

### Steps

1. Push this repository to GitHub.
2. In Render, create **New → Web Service** and connect the repository.
3. Set **Language / Runtime** to **Docker**. Render detects the `Dockerfile`
   at the repository root; leave the Dockerfile path as `./Dockerfile`.
4. Leave build and start commands empty — the image's `CMD` starts Nginx.
5. Deploy.

Render sets `PORT` in the environment and the Nginx template binds to it, so no
further configuration is needed. Render terminates TLS, so the public site is
served over HTTPS automatically.

---

## Project structure

```text
muhammad-mujtaba-portfolio/
├── public/
│   ├── favicon.svg
│   └── og.png
├── src/
│   ├── assets/fonts/           self-hosted woff2 subsets
│   ├── components/
│   │   ├── Navigation.tsx      floating nav + full-screen mobile menu
│   │   ├── Hero.tsx            the "system awakening" sequence
│   │   ├── Context.tsx         01 / CONTEXT
│   │   ├── TechnologySystem.tsx02 / SYSTEM STACK — the technology map
│   │   ├── ProjectGallery.tsx  03 / SELECTED WORK — asymmetric grid
│   │   ├── ProjectVisuals.tsx  bespoke SVG diagrams
│   │   ├── ContainerSection.tsx04 / CONTAINER + build pipeline
│   │   ├── Experience.tsx      05 / EXPERIENCE
│   │   ├── Contact.tsx         06 / CONTACT
│   │   ├── Coda.tsx            "Think in systems."
│   │   ├── Footer.tsx
│   │   ├── Cursor.tsx          desktop-only custom cursor
│   │   ├── ProgressRail.tsx    chapter indicator
│   │   └── Primitives.tsx      Reveal / MaskLines / Magnetic / ArrowLink
│   ├── data/
│   │   ├── projects.ts         the seven systems
│   │   ├── technologies.ts     technology map nodes
│   │   └── site.ts             identity and links
│   ├── lib/
│   │   ├── hooks.ts
│   │   └── motion.ts           shared variants and easing
│   ├── pages/
│   │   ├── Home.tsx
│   │   └── ProjectDetail.tsx   case-study route
│   ├── styles/globals.css      design tokens + typographic scale
│   ├── App.tsx
│   └── main.tsx
├── Dockerfile
├── docker-compose.yml
├── nginx.conf
├── security-headers.conf
├── verify-container.sh
├── .dockerignore
├── vite.config.ts
├── tsconfig*.json
├── index.html
└── package.json
```

---

## Design notes

The visual language follows one idea: **signals → systems → intelligence →
deployment**. Sections are numbered as chapters (`01 / CONTEXT`,
`02 / SYSTEM STACK`, …) and annotated like instrument readouts.

- **Palette.** A near-black obsidian base with warm bone text — never pure
  white on pure black. A muted teal acts as the instrument signal, and a single
  ember accent appears deliberately rarely.
- **Typography.** Geist for editorial display and interface, Geist Mono for
  technical metadata, and one italic Newsreader cut used sparingly for
  emphasis. The type scale is designed to carry the page with every animation
  switched off.
- **Diagrams.** Every project visual is hand-authored SVG derived from that
  project's actual shape — a skyline resolving to a predicted level, a forecast
  band, a routing graph, a convolution, an orchestration tree. No stock
  imagery, no 3D, no generic "AI" iconography.
- **Honesty.** No invented employment, education, dates, clients, metrics or
  model accuracy. Case studies describe the shape of each problem and the
  approach at a general level; the repositories are the record.

---

## Accessibility & performance

- Semantic landmarks, one `h1` per page, and a correct heading hierarchy.
- Full keyboard navigation with a visible focus ring on every control, plus a
  skip link.
- **Zero axe-core violations** (WCAG 2.1 A/AA) on both the home page and the
  case-study route; all text colours meet AA contrast against the base.
- `prefers-reduced-motion` is honoured throughout: the hero resolves
  immediately and scroll-linked motion is disabled rather than merely shortened.
- The custom cursor is desktop-only and never hides the native cursor on touch
  devices or for reduced-motion users.
- Route-level code splitting for the case-study page, vendor chunking for React
  and Framer Motion, self-hosted subset fonts, and no images beyond the favicon
  and OG card.

---

## Contact

**Muhammad Mujtaba** — AI / ML Engineer

- Email: [muhammadmujtabaraziq@gmail.com](mailto:muhammadmujtabaraziq@gmail.com)
- LinkedIn: [muhammad-mujtaba-ml](https://linkedin.com/in/muhammad-mujtaba-ml)
- GitHub: [Muhammad-Mujtaba-Git](https://github.com/Muhammad-Mujtaba-Git)
