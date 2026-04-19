# Colorful Notes

A small, **local-first** note-taking app for the browser: write notes in **Markdown**, organize with **color-coded tags**, and tune **light/dark** themes and **accent** colors. Data stays in your browser (`localStorage`)—no account required.

![Colorful Notes — sidebar with tags, search, and editor with Markdown](docs/screenshot.png)

---

## Features

- **Markdown** — Edit in a textarea with an optional **Preview** mode (`react-markdown`).
- **Tags** — Create labels with colors from a fixed palette; chips on notes and a **filter bar** to narrow the list.
- **Search** — Filter notes by title and body text.
- **Theme** — **Light** / **Dark** and a choice of **accent** swatches (CSS variables).
- **CRUD** — Create, edit, and delete notes; list sorted by **most recently updated** first.
- **Persistence** — State is saved locally; survives refresh until you clear site data.

---

## Quick start

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`).

| Command        | Description              |
|----------------|--------------------------|
| `npm run dev`  | Dev server with HMR      |
| `npm run build`| Production build → `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run test` | Run Vitest               |
| `npm run lint` | ESLint                   |

---

## Stack

React 19, TypeScript, Vite 8, Vitest, React Testing Library, ESLint.

---

## Docs

- **[Product specification](docs/SPEC.md)** — MVP scope, data model, folder layout, and smoke checklist.

---

## Deploy

`npm run build` outputs static assets in `dist/`. Host on [GitHub Pages](https://pages.github.com/), [Netlify](https://www.netlify.com/), [Vercel](https://vercel.com/), or any static file host. No backend is required for the default setup.

---

## License

No license file is included yet. Add a `LICENSE` if you want others to reuse the code under clear terms.
