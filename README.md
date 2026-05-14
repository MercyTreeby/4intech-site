# 4in-tech.com

Source for [www.4in-tech.com](https://www.4in-tech.com) — a static site built with [Astro](https://astro.build), deployed to GitHub Pages.

## Stack

- **Framework:** Astro 4 (static output)
- **Content:** Markdown blog posts via `astro:content` collections
- **Hosting:** GitHub Pages (custom domain `www.4in-tech.com` via `public/CNAME`)
- **CI/CD:** `.github/workflows/deploy.yml` — every push to `main` builds and publishes

## Project structure

```
.
├── astro.config.mjs           # Astro config (site URL, output mode)
├── public/                    # Static assets copied verbatim into the build
│   ├── CNAME                  # Custom-domain pointer for GitHub Pages
│   ├── robots.txt
│   └── images/
├── src/
│   ├── components/            # Reusable .astro components
│   ├── content/
│   │   ├── config.ts          # Blog collection schema
│   │   └── blog/              # Markdown posts
│   ├── layouts/               # Page layouts (BaseLayout, PostLayout)
│   ├── pages/                 # File-based routing
│   │   ├── index.astro
│   │   ├── about-me/
│   │   └── blog/              # Paginated list + [...slug] post pages
│   └── styles/
└── .github/workflows/deploy.yml
```

## Getting started

```bash
npm install
npm run dev        # local dev server (http://localhost:4321)
npm run build      # production build → dist/
npm run preview    # preview the built site locally
```

## Environment variables / secrets

Secrets and API tokens go in a local env file that is **never pushed**:

- `.env`, `.env.local`, `.env.production`, etc. are all gitignored.
- Only `.env.example` is tracked, as a template.

### Setup

```bash
cp .env.example .env.local
# then edit .env.local and fill in real values
```

### Conventions (Astro)

- Variables intended for the **browser bundle** must be prefixed with `PUBLIC_`.
- Variables **without** the `PUBLIC_` prefix stay server-/build-side only.
- Access in code via `import.meta.env.PUBLIC_FOO` (or `import.meta.env.FOO` for build-time-only).

See [Astro env vars docs](https://docs.astro.build/en/guides/environment-variables/) for full details.

### CI / production secrets

The GitHub Actions workflow runs `npm ci && npm run build` in a clean runner with no access to your local `.env*` files. For secrets needed at build time in CI, add them in **Repo Settings → Secrets and variables → Actions** and reference them in `.github/workflows/deploy.yml` via `${{ secrets.NAME }}`.

## Deployment

Pushes to `main` trigger `.github/workflows/deploy.yml`, which builds `dist/` and publishes it to the `github-pages` environment. Live URL: <https://www.4in-tech.com>.

To deploy manually, trigger the workflow from the Actions tab (`workflow_dispatch`).
