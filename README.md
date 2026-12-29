# NightGuild website

The NightGuild website is built with Astro and deployed as a static site through GitHub Pages.

## Local development

```bash
npm install
npm run dev
npm run build
npm run preview
```

The production website is generated in `dist/`. The GitHub Actions workflow builds the Astro project and deploys `dist/` rather than the repository source.

## Project structure

- `src/pages/` — public website pages and documentation routes
- `src/layouts/` — shared site shell, navigation and footer
- `public/assets/` — static styles, scripts and the NightGuild logo
- `.github/workflows/main.yml` — GitHub Pages build and deployment

The website is informational. The dashboard route is a coming-soon placeholder; it does not currently authenticate with Discord or manage a live server. Documentation should be checked against the running bot before relying on exact command availability or configuration details.