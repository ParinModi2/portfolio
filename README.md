# Parin — Developer Portfolio

An editorial-style, responsive portfolio built with React, TypeScript, Vite, and Framer Motion. Includes a light/dark theme switcher, expandable project case studies, and examples of cross-functional collaboration.

## Run locally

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

## Content note

Project descriptions are generalized to avoid disclosing confidential company information. Review every metric and project detail before publishing.

## Color palette

The portfolio uses CSS custom properties in `src/styles.css`. The current palette is olive-forward, with terracotta and acorn brown as supporting accents:

- Olive `#8E9867` — primary buttons, links, active states, and highlights (`--olive` / `--accent`).
- Terra cotta `#E1937D` — secondary highlights (`--terracotta` / `--secondary-accent`).
- Warm beige `#F8F3EC` — light theme page background (`--warm-beige` / `--bg`).
- Acorn brown `#8D6959` — supporting earthy details (`--acorn` / `--earth-accent`).

Edit the variables under `:root` for the light theme and `:root[data-theme="dark"]` for the dark theme. The header theme toggle switches between them; the selected theme is saved in local storage.
