# Deployment & Branching Specification — GitHub Pages CI/CD

This document details the build, base path, automated GitHub Actions deployment workflow, local pre-commit CI hooks, and branch protection rules for `https://youchenjiang.github.io/`.

---

## 1. Base Path Configuration

In `vite.config.js`, the base path must remain set to `/`:

```javascript
export default defineConfig({
  plugins: [react()],
  base: '/',
})
```

GitHub Pages serves a repository from the root of the domain only when it is named `youchenjiang.github.io`, so the repository name must not change.

The site used to live at `/app-portfolio/`. `public/app-portfolio/index.html` forwards that address to the root and keeps the `#/posts/<id>` part, so old links still open the right article. Do not publish another repository named `app-portfolio` with GitHub Pages, because it would take over that address.

---

## 2. GitHub Actions Deployment Workflow

Location: `.github/workflows/deploy.yml`

- **Trigger**: Push/Merge events to `main` branch.
- **Node Version**: Node 20.
- **Build Steps**:
  1. `git checkout`
  2. `npm ci`
  3. `npm run build` (Outputs to `./dist`)
  4. Upload artifact `./dist` to GitHub Pages
  5. Deploy to GitHub Pages environment

---

## 3. Automated Local Pre-Commit CI Hook System

Location: `scripts/pre-commit.sh` -> `.git/hooks/pre-commit`

### How It Works:
- Every time `git commit` is executed (by an engineer or AI assistant), Git automatically triggers `.git/hooks/pre-commit`.
- The hook runs `npm run build` locally in the background.
- **Pass Case**: If `npm run build` succeeds (Exit Code 0), the commit proceeds.
- **Fail Case**: If `npm run build` fails (Exit Code 1), Git **automatically aborts** the commit and displays failure diagnostic output.

---

## 4. GitHub Branch Protection & Naming Policy

- **`main` Branch Protection**:
  - Direct pushing to `main` is disabled in GitHub Settings.
  - Require Pull Request before merging.
  - Merge only after the UI Regression check (build and Playwright tests) passes.
- **Branch Naming**:
  - `feat/<name>` for new features.
  - `fix/<name>` for bug fixes.
  - `docs/<name>` for documentation updates.
  - `chore/<name>` for configuration & CI/CD workflow updates.
