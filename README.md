# nav175.github.io

Personal portfolio of [Navjot Singh](https://nav175.github.io/), built with Vite, React, TypeScript, Tailwind CSS, and Motion.

## Develop

```bash
npm install
npm run dev
```

## Build

```bash
npm run check   # lint + typecheck + production build
npm run assets  # regenerate favicons and the social image from Geist outlines
npm run resume  # typeset the resume PDF (needs tectonic: brew install tectonic)
```

The production build prerenders the page and structured data into `dist/index.html`. Use `npm run preview` after building to check the result with JavaScript disabled. The development server renders in the browser.

## Edit content

- The resume lives in `src/data/resume.ts`. Recruiter mode shows all of it. The one-page PDF uses only the `short` points; run `npm run resume` after editing them. The layout is `scripts/resume-template.tex`.
- Jobs and education are in `src/data/experience.ts`, and skills in `src/data/skills.ts`.
- Project descriptions and metrics live in `src/data/projects.ts`. The interactive portfolio tree uses those entries and the short notes in `src/data/profileTopics.ts`.
- Edit the decisions and reflections in `src/data/notes.ts`. The HyperSpace playground pairs the tree in `src/data/hyperspaceTopics.ts` with explanations in `src/data/topicNotes.ts`.
- Check the role and project copy in `index.html` and `scripts/generate-brand-assets.mjs` when changing the introduction. Run `npm run assets` before the production build to refresh the social preview.

## Deploy

Pushes to `main` build and publish through GitHub Actions (`.github/workflows/deploy.yml`).

In the repository settings, set **Pages → Source** to **GitHub Actions** once.
