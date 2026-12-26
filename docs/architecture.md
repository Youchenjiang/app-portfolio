# System Architecture Specification — YOUCHEN.DEV

This document describes the architectural layout, component responsibility breakdown, and data flow of the `Youchen` Portfolio & Tech Blog application.

---

## 1. System Overview

The application is built as an ultra-fast, static Single Page Application (SPA) leveraging **React 18** and **Vite 5**. It compiles into static HTML/JS/CSS bundles served directly via **GitHub Pages**.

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
- **Motion**: Scrolling the home page moves the camera into the lit window until the dark monitor becomes the page, so the monitor uses the `--ground` colour. The scene is only drawn while it is on screen. All motion is off for visitors who ask for reduced motion.
