# Aureon Motors

### A curated digital showroom for exceptional performance

Aureon Motors is a luxury automotive showroom concept for discovering performance vehicles through a cinematic, responsive web experience. Explore the collection, compare vehicle details, browse imagery and specifications, and request a test drive.

**Live site:** [saifeddinedev.github.io/aureon-motors](https://saifeddinedev.github.io/aureon-motors/)

**Inventory demo:** [open `/admin`](https://saifeddinedev.github.io/aureon-motors/admin)

## Features

- Editorial landing page and curated vehicle collection
- Vehicle detail pages with galleries, specifications, highlights, and related vehicles
- Interactive image perspectives and vehicle customization controls
- Test-drive and contact inquiry flows
- Inventory management demo with vehicle image uploads
- Responsive layouts for desktop and mobile
- Ambient soundtrack playback attempt, with browser interaction fallback
- Automatic GitHub Pages deployment from the `main` branch

## Technology

- React 19 and TypeScript
- Vite 8
- Tailwind CSS 4
- Motion and Lucide React
- Bun for locked dependency installation
- GitHub Actions and GitHub Pages for deployment

## Run locally

### Requirements

- [Bun](https://bun.sh/)
- Git

### Install and start

```bash
git clone https://github.com/SaifEddineDev/aureon-motors.git
cd aureon-motors
bun install --frozen-lockfile
bun run dev
```

Vite prints the local development URL in the terminal.

### Build and validate

```bash
bun run build
bun run preview
bun run lint
```

The production bundle is written to `dist/`. The lint script runs the TypeScript check.

## Application routes

| Page | Route |
| --- | --- |
| Home | `/` |
| Collection | `/collection` |
| Vehicle details | `/vehicles/:slug` |
| About | `/about` |
| Contact | `/contact` |
| Inventory demo | `/admin` |

The live site is hosted under the repository path, so the inventory page is available at [`/aureon-motors/admin`](https://saifeddinedev.github.io/aureon-motors/admin). GitHub Pages fallback routing supports direct visits to application routes.

## Deployment

Every push to `main` triggers the [GitHub Pages workflow](.github/workflows/deploy.yml). The workflow installs dependencies from `bun.lock`, builds the Vite app, and publishes `dist` to GitHub Pages.

Vite and the public image URLs use the `/aureon-motors/` base path so assets load correctly from the project site. Source images are bundled during production builds; public images are served from `public/`.

## Data and administration

This repository is a static front-end prototype. Vehicle inventory, inquiries, and test-drive requests are stored in the visitor's browser using `localStorage`; they are not shared between visitors or submitted to a backend. Images uploaded through the inventory demo are stored in that browser as well.

The `/admin` passcode check runs entirely in the client and is not production authentication. Use a server-side API, persistent database, and secure authentication before relying on the app for live inventory or customer data.

## Project structure

```text
src/
  components/   Shared navigation, showroom, and vehicle UI
  context/      Application routing and shared state
  data/         Demo vehicle catalog and browser storage
  pages/        Home, collection, vehicle, contact, and admin screens
  assets/       Images bundled by Vite
public/         Public images and GitHub Pages fallback
.github/
  workflows/    GitHub Pages deployment workflow
```
