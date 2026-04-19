# Colorful Notes — Web App Specification

A small, colorful note-taking app that runs in the browser: capture notes as Markdown (or plain text), persist them locally, and use **theme** plus **colored tags** for visual organization.

---

## Stack

| Area | Choice |
|------|--------|
| UI | React |
| Tooling | Vite |
| Note content | Markdown stored as text; optional plain-text mode or editor-only plain text |
| Rendering | Preview path renders Markdown (e.g. `react-markdown` when implemented) |
| Persistence (v1) | Browser-only — `localStorage` (IndexedDB is a reasonable upgrade for large libraries) |

Scaffold with `npm create vite@latest` using the **React + TypeScript** template when you start coding.

---

## Folder structure

Recommended layout at the **repository root** (this project):

```text
./
  public/                 # static assets (favicon, etc.)
  src/
    main.tsx              # Vite entry
    App.tsx               # composition, providers, layout shell
    assets/               # images, fonts (optional)
    components/           # reusable UI (Button, TagChip, NoteListItem, ThemeToggle)
    features/
      notes/              # note-specific UI + hooks (NoteEditor, NoteList, useNotes)
      tags/               # tag picker, filter bar, useTags
    hooks/                # cross-feature hooks (useLocalStorage, useTheme)
    lib/                  # pure utilities (ids, dates, markdown helpers)
    storage/              # localStorage read/write, keys, migrations
    styles/               # global.css, CSS variables for theme
    types/                # Note, Tag shared types
  docs/
    SPEC.md               # this specification
  index.html
  vite.config.ts
  package.json
  tsconfig.json
  src/test/ or __tests__/ # Vitest setup; colocated *.test.tsx — pick one convention
```

**Rationale**

- **`components/`** — Shared, reusable pieces without domain-heavy logic.
- **`features/`** — Domain-focused UI and hooks (notes vs tags) instead of one flat components tree.
- **`hooks/`** — Cross-cutting behavior (storage wrapper usage, theme) reused by features.
- **`lib/`** — Pure functions; easy to unit test without React or the DOM.
- **`storage/`** — All `localStorage` I/O in one place so tests can mock a small surface.
- **`styles/`** — Global styles and CSS custom properties for light/dark and accents.
- **`types/`** — Shared TypeScript types to avoid circular imports between features.

---

## Persistence

- **v1:** Serialize the in-memory app state (notes + tags, or derived tags) to **`localStorage`** on change (debouncing writes avoids thrashing on every keystroke if desired).
- **Future:** If note count or body size grows, migrate to **IndexedDB** without changing the public UI; keep the same domain types and swap the `storage/` implementation.

---

## MVP features

1. **CRUD** — Create, read, update, delete notes.
2. **List** — Show all notes sorted by **`updatedAt`** descending (most recently edited first).
3. **Search (recommended for MVP)** — Filter list by title and/or body substring.
4. **Tags** — Predefined or user-defined tags with **colors from a small fixed palette** (keeps the UI cohesive).
5. **Filter** — Filter the note list by one or more selected tags.
6. **Theme** — Light/dark (or similar) plus **accent** via CSS variables or design tokens.
7. **Polish** — Sensible empty state (no notes), confirm or undo for destructive delete.

**Out of scope for v1:** Accounts, server sync, collaboration, attachments (unless explicitly added later).

---

## Data model

Illustrative shapes (JSON-serializable for `localStorage`).

**Note**

```json
{
  "id": "uuid-or-nanoid",
  "title": "string",
  "body": "markdown string",
  "tagIds": ["tag-id-1", "tag-id-2"],
  "updatedAt": "ISO-8601 datetime",
  "createdAt": "ISO-8601 datetime"
}
```

**Tag**

```json
{
  "id": "uuid-or-nanoid",
  "label": "Work",
  "color": "preset-key-or-hex-from-allowlist"
}
```

Store a single document, e.g. `{ "notes": [...], "tags": [...], "version": 1 }`, so migrations can bump `version` in `storage/` when the shape changes.

---

## UI outline

- **Layout:** Split view or sidebar + main area — **note list** on one side, **editor** on the other.
- **Editor:** `<textarea>` or simple Markdown editor for body; optional **preview** toggle or side-by-side preview.
- **Tags:** Chips on each note in the list; tag picker when editing a note; **filter bar** to filter by tag.
- **Theme:** Toggle or control for light/dark and accent (drives CSS variables on `document.documentElement` or a root wrapper).

---

## Deployment

The Vite **production build** is static HTML/JS/CSS (`npm run build`, output typically `dist/`). Host on any static host, for example:

- [GitHub Pages](https://pages.github.com/)
- [Netlify](https://www.netlify.com/)
- [Vercel](https://vercel.com/)

No server is required for v1 if all data stays in the browser.

---

## Basic testing

### Manual smoke checklist

Run through these before considering a release or lesson “done”:

| # | Check |
|---|--------|
| 1 | Create a new note; it appears in the list with correct title/snippet. |
| 2 | Edit title and body; changes visible in list/detail after save or debounced update. |
| 3 | Reload the page; **notes and tags persist** (same content after refresh). |
| 4 | Delete a note; it disappears and does not return after reload (unless undo is implemented and used). |
| 5 | Assign and remove tags on a note; list/filter reflect tag changes. |
| 6 | Filter list by a tag; only matching notes show; clearing filter shows all. |
| 7 | Switch theme (and accent if applicable); choice **persists** across reload if you persist theme. |
| 8 | Empty state: with zero notes, UI shows a helpful message and a clear way to create the first note. |

### Automated tests (when the app exists)

Use **[Vitest](https://vitest.dev/)** as the test runner and **[React Testing Library](https://testing-library.com/docs/react-testing-library/intro/)** for component and user-centric assertions (aligns with Vite’s ecosystem).

Suggested first tests:

1. **Smoke render** — Mount the root app (or a layout shell); assert no throw and a landmark region or heading exists.
2. **Storage integration (mocked)** — Mock `localStorage` (or mock `storage/` module); perform a save action; assert the serialized payload contains the expected note fields.
3. **User flow** — Simulate user typing and clicking “save” or equivalent; assert the new note title appears in the list (use `userEvent` from `@testing-library/user-event`).

Keep tests **fast and deterministic**; avoid real timers unless testing debounce with fake timers.

**Phase 2 (optional):** End-to-end tests with **Playwright** or **Cypress** for full browser flows are not required for v1.

---

## References

- [Vite](https://vitejs.dev/)
- [Vitest](https://vitest.dev/)
- [React Testing Library](https://testing-library.com/docs/react-testing-library/intro/)
