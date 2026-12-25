# Project_Portfolio_0.01-

Portfolio website of Jose Puga, mechanical design engineer in San Jose, California.

The site is a single page: an opening screen, Resume, About me and Projects, with a 3D line drawing of a cycloidal drive that assembles as you scroll.

## Run it

The project is in the `Portfolio` folder. It needs Node.js 20.19 or newer.

```
cd Portfolio
npm install
npm run dev      # local preview with live reload
npm run build    # production build into Portfolio/dist
```

## Built with

React, Vite, Tailwind CSS, three.js and Lenis.

## Where things are

- `Portfolio/src/data/`: the content (profile, resume, projects, section order)
- `Portfolio/src/components/`: one file per part of the page
- `Portfolio/public/`: pictures, the 3D model and the resume PDF
- `Portfolio/CLAUDE.md`: working notes on how the site is put together

## Deployment

Vercel builds the `Portfolio` folder with `npm run build` and serves `dist`. The settings are in `Portfolio/vercel.json`; the `vercel.json` at the top level does the same job if the Vercel project is rooted at the repository instead.

The previous static site (plain HTML, CSS and JavaScript) is in the git history before this change.
