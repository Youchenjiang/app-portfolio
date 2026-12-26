# AGENTS.md - Repository Guidelines for AI Assistants

This document defines mandatory operational, commit, local CI verification, pull request, and branching guidelines for all AI coding assistants working in the `youchenjiang.github.io` repository.

---

## 1. Commit Message & Feature-Level Atomic Commit Rules (Strict Enforcement)

### ⚠️ CRITICAL RULE: Feature-Level Granularity (Hunk Staging)
- **Different features inside the SAME file MUST be split into DIFFERENT commits!**
- Even if multiple features or modifications are made inside a single file (e.g., `App.jsx` or `index.css`), you MUST stage them by patch/hunk (`git add -p` or selective staging) and commit each logical feature in a **separate commit**.
- Never commit multiple independent features together just because they reside in the same file or directory.

### Commit Message Format (Mandatory Scope & Numbered List Body)
All Git commits MUST strictly adhere to the Conventional Commits format with mandatory scope enforcement:

```text
<type>(<scope>): <description>

1. First change detail in English.
2. Second change detail in English.
```

#### Constraints:
- **Language**: English ONLY.
- **Header Structure**: `<type>(<scope>): <description>` (e.g., `feat(navbar): add responsive navigation bar`).
  - **Mandatory Scope**: Every commit header MUST include a scope enclosed in parentheses `(<scope>)`. Commits missing a scope (e.g., `feat: ...`) are strictly prohibited.
  - **Subject Line**: Lowercase after colon, concise (under 50 characters), no period at the end.
- **Allowed Types**: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `chore`, `security`, `ci`.
- **Allowed Scopes**: `navbar`, `terminal`, `articles`, `portfolio`, `search`, `styles`, `config`, `workflow`, `hooks`, `branch`.
- **Body**: MUST start directly with a numbered list (`1. `, `2. `) in English. DO NOT use custom headers like `Why:` or `What changed:`.

---

## 2. Automated Pre-Commit CI Enforcement (Git Pre-Commit Hook)

- **Automated Git Interception**: The repository contains an active Git pre-commit hook (`scripts/pre-commit.sh` installed into `.git/hooks/pre-commit`).
- **Installation**: `npm install` installs the hook. In a clone without it, the build is only checked by the UI Regression workflow, so state that in the PR.
- **Enforcement Flow**: Executing `git commit` automatically triggers `npm run build`. If local compilation fails, Git will **automatically abort the commit**.
- **No Cloud Failures**: Never push unverified code. The local hook ensures code compiles cleanly before any commit is accepted into Git history.

---

## 3. Pull Request Guidelines

- **PR Description Format**: All Pull Requests must use `.github/pull_request_template.md` (including `Summary`, `Key Changes`, `Security & Performance Audit`, and `Verification` checklist).

---

## 4. Branch Naming & Flow Rules

- **`main` (Production Branch)**:
  - Protected by GitHub Branch Protection rules. Direct pushing to `main` is strictly prohibited.
  - All changes must be submitted via Pull Requests (PRs).
- **Mandatory User Confirmation Before Push (AI Assistants Only)**:
  - **Scope**: Applies strictly to AI coding assistants. Automated GitHub Actions CI/CD workflows and deployment bots are exempt.
  - **Requirement**: AI assistants must NEVER execute `git push` to any remote branch without explicitly receiving prior approval from the User in chat (e.g., explicit confirmation like "ok", "yes", "push it", or "agree").
- **Feature & Task Branch Naming Conventions**:
  - `feat/<feature-name>`: New UI or functional development (e.g., `feat/portfolio-grid`).
  - `fix/<bug-name>`: Bug fixes (e.g., `fix/mobile-layout`).
  - `docs/<doc-name>`: Documentation updates (e.g., `docs/deployment-guide`).
  - `chore/<task-name>`: Configurations, CI/CD, and dependency updates.

---

## 5. CI/CD & Deployment Rules

- **Base Path Maintenance**: Maintain `base: '/'` in `vite.config.js`. The repository name must stay `youchenjiang.github.io` for GitHub Pages to serve it at `https://youchenjiang.github.io/`. Keep `public/app-portfolio/index.html`, which forwards the old address.
- **Automated Workflow**: Merging PRs into `main` branch triggers `.github/workflows/deploy.yml` for GitHub Pages deployment.

---

## 6. UI Regression Safeguards

- **Mandatory UI Verification**: Any change to layout CSS, responsive breakpoints, or user-facing JSX structure MUST run `npm run test:ui` before commit.
- **No Broad Blind Rewrites**: Do not replace or reformat large sections of `src/styles/index.css` without first identifying the affected components and preserving unrelated selectors.
- **Required Viewports**: UI changes MUST remain valid in the desktop, 1140px compact desktop, and 390px mobile Chromium projects defined in `playwright.config.js`.
- **Protected Journeys**: Project tiles and pictures, section links, opening an article by keyboard and by its own address, the forwarding page for the old address, reduced motion, article reading layout, horizontal overflow, and UTF-8 user-facing text MUST remain covered by the UI regression suite.
- **Failure Evidence**: When a UI regression check fails, inspect the saved Playwright screenshot and trace before modifying styles further.
- **Specificity Discipline**: Avoid inline style overrides and new `!important` declarations unless the commit body documents why normal component-level specificity cannot solve the issue.
