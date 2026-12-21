# DAYMARK — starter build

A polished React + TypeScript + Vite front-end foundation for DAYMARK, an adaptive personal life management platform.

## Run locally

Requirements: Node.js 20+

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Build

```bash
npm run build
npm run preview
```

## Current prototype

- Responsive desktop and mobile shell
- Dark/light theme toggle
- Today dashboard with progress cards
- Interactive task completion
- Quick Capture modal (task entries update the local UI)
- Navigation shell for all seven product areas
- Sample dashboard data for visual prototyping

## Important

This is a front-end prototype. Data is currently held in React state and resets on refresh. No authentication, database, payment processing, notification delivery, or persistent storage is connected yet.

## Planned production architecture

- React + TypeScript + Vite
- Supabase Auth and PostgreSQL
- Row Level Security on every user-owned table
- Supabase Storage for private attachments
- PWA manifest and service worker
- Cloudflare Pages for hosting

Do not add production secrets to the frontend. Supabase service-role keys must never be exposed to the browser.


## Publish with GitHub Pages

This project includes a GitHub Actions workflow at `.github/workflows/deploy.yml`.

1. Create a public GitHub repository named `daymark`.
2. Upload the **contents** of this project folder to the repository root (including the hidden `.github` folder).
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, choose **GitHub Actions** as the source.
5. Open the **Actions** tab and wait for `Deploy DAYMARK to GitHub Pages` to finish.
6. Your site will be published at `https://hxxish.github.io/daymark/`.

The Vite base path is configured for the repository name `daymark`. If you choose a different repository name, update `base` in `vite.config.ts` to `/<repository-name>/`.

GitHub Pages hosts the frontend only. Supabase still needs to be connected before accounts and data can persist.
