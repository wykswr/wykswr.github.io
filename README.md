# Personal Website

Source code for [wykswr.github.io](https://wykswr.github.io), built with [Astro](https://astro.build).
The site is in English, Simplified Chinese and Japanese.

## Commands

| Command           | Action                                      |
| :---------------- | :------------------------------------------ |
| `npm install`     | Install dependencies                        |
| `npm run dev`     | Start the dev server at `localhost:4321`    |
| `npm run build`   | Build the production site to `./dist/`      |
| `npm run preview` | Preview the build locally                   |
| `npm run check`   | Type-check the project                      |

## Where things live

| Path                                   | What it is                                                     |
| :------------------------------------- | :------------------------------------------------------------- |
| `src/content/projects/{en,zh,ja}/*.md` | One case study per project, per language                       |
| `src/i18n/ui.ts`                       | Home page text, work history and UI strings for each language  |
| `src/views/`                           | Home and project page templates, shared by every language      |
| `src/pages/`                           | Routes: `/`, `/zh/`, `/ja/`, `/…/projects/<slug>/`, 404, robots |
| `src/layouts/Base.astro`               | Page shell: SEO tags, language switcher, footer                |
| `src/lib/seo.ts`                       | Structured data (Person, WebSite, breadcrumbs)                 |
| `public/og.png`                        | Social preview image (1200 × 630)                              |

When you change a project, update all three language files.

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds the site and deploys it to GitHub Pages.
In the repository settings, Pages must use **GitHub Actions** as its source.
