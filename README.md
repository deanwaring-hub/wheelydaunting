# Wheely Daunting

A minimal static Astro site: a logo-only header, blank main content area, and camouflage header/footer. Original supplied branding stays in `starterFiles`; only selected assets are published.

## Develop

Use Node 22.24.0 or a compatible newer release.

```powershell
cd site
npm ci
npm run dev
```

`npm run check` checks Astro and TypeScript. `npm run build` checks and generates the static site in `site/dist`. `npm run preview` serves that build locally.

## Cloudflare Pages

Keep the existing `wheelydaunting` Pages project connected to the GitHub repository with:

- Production branch: `main`
- Automatic deployments: enabled
- Root directory: `site`
- Build command: `npm run build`
- Build output directory: `dist`
- Node version: `22.24.0` (also specified in `site/.node-version`)

No SSR adapter or Worker is required. Custom domains remain attached to this project: `wheelydaunting.org` and `www.wheelydaunting.org`. The `.com` redirect is configured separately in Cloudflare.

From the repository root, stage only intended changes, commit, then push:

```powershell
git add site README.md .gitignore
git commit -m "Update site"
git push
```

Cloudflare builds each push to `main`. Check the project's deployment status and the public site before considering an update live. Other branches may produce public preview deployments.

## Structure and accessibility

- `site/src/pages/index.astro`: intentionally blank page.
- `site/src/components/Header.astro`: linked logo; no placeholder navigation.
- `site/src/layouts/Layout.astro`: document metadata, skip link, main landmark and footer.
- `site/src/styles/global.css`: khaki palette, focus styles and decorative camouflage.
- `site/public`: selected branding, camouflage tile and self-hosted Atkinson Hyperlegible fonts with their Open Font License.

The site targets WCAG AAA, not certified conformance. Text uses high-contrast solid surfaces rather than camouflage. Keep future content, navigation and focus indicators accessible, and audit with assistive technology. Future videos need appropriate accessible alternatives.
