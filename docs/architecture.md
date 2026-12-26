# System Architecture Specification — youchen.sec

This document describes the architectural layout, component responsibility breakdown, and data flow of the website at `https://youchenjiang.github.io/`.

---

## 1. System Overview

The application is built as a static Single Page Application (SPA) with **React 18** and **Vite 5**. It compiles into static HTML/JS/CSS bundles served directly via **GitHub Pages**.

---

## 2. Component Hierarchy & Responsibilities

```
App.jsx (Header, footer, and hash routing between the two views)
├── Home.jsx (Night scene, security projects, software, articles, other projects)
│   ├── NightScene.jsx (Generated SVG: the lab at night, and the same pines at daybreak. Camera move and fireflies)
│   └── motion.jsx (Letter-by-letter headings, reveal on scroll, tilting screenshots)
└── ArticleReader.jsx (Markdown article at #/posts/<id>)
```

---

## 3. Data Sources

- **`src/data/posts.js`**: Contains structured article metadata and Markdown content strings.
- **`src/data/projects.js`**: `SECURITY` projects (public repositories only), `FEATURED` software shown with a screenshot from `src/assets/`, and `MORE` projects shown as a list.

---

## 4. UI Performance & CSS Design System

- **Design System (`src/styles/index.css`)**: One night palette. `Noto Serif TC` for headings, `Noto Sans TC` for text, `JetBrains Mono` for code in articles. `--lamp` marks hover and focus. `--ground` must match `GROUND` in `NightScene.jsx`, because the drawn hills run into the page.
- **Motion**: Scrolling the home page moves the camera into the lit window until the dark monitor becomes the page, so the monitor uses the `--ground` colour. The scene is only drawn while it is on screen and only when the view changes. Phones do not run the endless animations inside the SVG (stars, mist, glow), because each one becomes a separate layer and the scene flickers. Windows light up under a mouse only: on a phone the last touch counts as hover, so they would flash whenever scrolling stops. The fireflies also fade out early there, so the page is completely still when a visitor stops inside the scene. All motion is off for visitors who ask for reduced motion.
