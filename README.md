# Portfolio — Jéssica Vieira

Next.js (App Router) + plain CSS. Static export, ready for GitHub Pages.

## Run locally
    npm install
    npm run dev

## Before you deploy
- Add your illustration as `public/hero.png` (transparent PNG works best).
- Add project screenshots in `public/projects/` and update `lib/content.js`.
- Edit texts, links, experience and contact info in `lib/content.js`.

## Deploy to GitHub Pages
1. Push to a GitHub repo on the `main` branch.
2. Repo → Settings → Pages → Source: **GitHub Actions**.
3. Every push to `main` builds and publishes the site (see `.github/workflows/deploy.yml`).
If the repo is named `<username>.github.io`, remove the `NEXT_PUBLIC_BASE_PATH` line from the workflow.
