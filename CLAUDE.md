# CLAUDE.md

Guidance for coding assistants working in this repository.

## Overview

Static academic personal homepage deployed directly via GitHub Pages at https://zpqiu.github.io (with `.nojekyll` enabled, no Ruby/Jekyll build step required).

## Local Development

```bash
bash run_server.sh
# Serves at http://127.0.0.1:4000
```

## Key Files

- `index.html` — Page structure, bio, news timeline, experience, education, honors, and Google Analytics (`G-21VPRBVNQ8`)
- `assets/js/publications.js` — `window.SELECTED_PUBLICATIONS` array; edit this file to add, remove, or reorder selected papers, update insights/impact tags, or add links
- `assets/js/main.js` — Renders publications, manages Light/Dark theme persistence, one-click email copy, and expandable news
- `assets/css/styles.css` — All styles and light/dark CSS custom properties
- `images/avatar.jpg` — Optimized 640×640 portrait (source high-res kept at `images/profile_1_1.png`)
- `about/index.html` — Redirects `/about/` to `/`

## Publication Data Conventions (`assets/js/publications.js`)

Each entry supports:
- `venue`: Badge text (e.g., `"arXiv 2026"`, `"KDD 2025"`)
- `highlight`: `true` for emerald accent styling on flagship recent works
- `authors`: Array of `{ name, me?, equal?, intern? }` (`me` bolds Zhaopeng Qiu, `equal` appends `*`, `intern` adds dotted underline)
- `insight`: Concise 1–2 line summary of key contribution / impact (supports inline `<strong>`)
- `impact`: Short badge text (e.g., `"NeMo-RL"`, `"1,200+ Citations"`)
- `links`: Array of `{ label, url }` chips
