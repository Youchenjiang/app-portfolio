# youchen.sec

[![Deploy](https://github.com/Youchenjiang/youchenjiang.github.io/actions/workflows/deploy.yml/badge.svg)](https://github.com/Youchenjiang/youchenjiang.github.io/actions/workflows/deploy.yml)

Personal website of Youchen Jiang (蔣侑宸): security projects, software and articles. Live at **<https://youchenjiang.github.io/>**.

---

## 🌟 Key Features

- **Night Scene**: The home page opens on a lab at night. Scrolling moves the camera through the lit window into the monitor. Visitors who ask for reduced motion get a still page.
- **Projects**: Security projects as a list, and software with real screenshots and direct links.
- **Articles**: Markdown articles, each with its own shareable address (`#/posts/<id>`).
- **Automatic Deployment**: Merging into `main` publishes the site through GitHub Actions.

---

## 🛠️ Tech Stack

- **Core**: React 18, Vite 5, JavaScript (ESNext)
- **Styling**: Plain CSS
- **Icons**: Lucide React
- **Markdown Parser**: Marked
- **CI/CD**: GitHub Actions, Git pre-commit hook, Playwright UI tests

---

## 🚀 Quick Start & Local Preview

### Prerequisites
- Node.js 24 (the version CI uses)
- For the UI tests: `npx playwright install chromium`

### Installation & Development

```bash
# Clone the repository
git clone https://github.com/Youchenjiang/youchenjiang.github.io.git
cd youchenjiang.github.io

# Install dependencies (automatically installs Git pre-commit hook)
npm install

# Start local dev server (http://localhost:5173/)
npm run dev
```

### Production Build & Automated Testing

```bash
# Run Playwright automated UI regression tests across viewports
npm test

# Manually run local production build
npm run build

# Preview build locally
npm run preview
```

---

## 📁 Repository Structure & Documentation

```
youchenjiang.github.io/
├── .agents/
│   └── AGENTS.md               # Mandatory repository guidelines & feature-level atomic commit rules
├── .github/
│   ├── pull_request_template.md # PR description template
│   └── workflows/
│       ├── deploy.yml           # GitHub Pages automated CI/CD workflow
│       └── ui-regression.yml    # Build and Playwright UI tests on every PR
├── docs/                        # Project Documentation Storage
│   ├── architecture.md          # UI & System Architecture specification
│   └── deployment.md            # GitHub Pages deployment & Pre-commit Hook guidelines
├── public/
│   └── app-portfolio/           # Forwards the old site address to the root
├── scripts/
│   ├── pre-commit.sh            # Local pre-commit CI bash hook script
│   └── install-hooks.js         # Auto-installer script for Git hooks
├── src/
│   ├── assets/                  # Project screenshots
│   ├── components/              # Modular UI components (Home, NightScene, motion, ArticleReader)
│   ├── data/                    # Articles & Projects data sources (posts.js, projects.js)
│   └── styles/                  # High-performance design system (index.css)
├── tests/ui/                    # Playwright UI tests
├── playwright.config.js         # Test viewports and browser
├── vite.config.js               # Vite config with base path '/'
└── README.md
```

---

## 📄 Documentation Links

- [Repository Guidelines & Rules (`.agents/AGENTS.md`)](.agents/AGENTS.md)
- [Architecture Specification (`docs/architecture.md`)](docs/architecture.md)
- [Deployment & Pre-commit Hook Guidelines (`docs/deployment.md`)](docs/deployment.md)

---

## ✉️ Contact

- **Name**: Youchen Jiang (蔣侑宸)
- **Email**: [g1014308@gmail.com](mailto:g1014308@gmail.com)
- **GitHub**: [github.com/Youchenjiang](https://github.com/Youchenjiang)