# Working on Portfolio (`dperez.dev`)

Rules for anyone, people or AI assistants, changing this repository. Claude Code loads this file on
its own; other tools read `AGENTS.md`, which points here.

## Purpose & Architecture

`dperez.dev` is David Pérez Salort's personal website and project showcase. It is intentionally
built as a **zero-build static web application**: semantic HTML5, modern CSS with design tokens,
and native ES modules, with zero external CDN dependencies.

Constraints that shape every change:

- **Zero-build, self-hosted.** All fonts (`assets/fonts/*.woff2`), scripts (`vendor/`, `js/`), and
  images live in the repository. Do not introduce bundlers, frameworks, or runtime `node_modules`
  unless explicitly agreed with the owner.
- **Strict Content Security Policy.** `firebase.json` enforces `script-src 'self'` and
  `default-src 'self'`. Never add executable inline `<script>` tags or `onclick="..."` handlers
  (JSON-LD `<script type="application/ld+json">` is allowed). `style-src 'self'` blocks `<style>`
  elements too, also the ones a script creates: styles go in the stylesheets, or in a constructed
  `CSSStyleSheet` when they are computed at run time. Inline `style` attributes are allowed.
- **Shared design system across subpages.** Root tokens, typography, and theme/language boot logic
  live in `css/styles.css` and `js/boot.js`. Subpages (such as `luya/`) reuse them instead of
  duplicating base styles or theme/language storage keys (`localStorage` keys `theme` and `lang`).
- **Page-to-page transitions.** Navigation between pages is a cross-document view transition set up
  in the same two files: a page with `data-page` on `<html>` slides in over the home page and back
  out. An element marked `data-vt-shared="<name>"` on both pages travels between them, once
  `css/styles.css` gives that name a `view-transition-name` rule. In every page's `<head>`,
  `js/boot.js` comes after the stylesheets: Chrome decides whether to run the transition when it
  reaches `<body>`, and only a script placed after a stylesheet makes the parser wait for it.
- **Bilingual ES / EN parity.** Spanish user-visible text lives directly in the HTML; English
  translations live in the page's `i18n.js` under matching `data-i18n` and `data-i18n-attr` keys.
  Every new visible string must exist in both languages.
- **Light & dark themes.** Every visual change must look intentional and pass contrast checks in
  both `data-theme="dark"` and `data-theme="light"`.
- **Clean URLs.** `firebase.json` enables `"cleanUrls": true`. Subpages live in `<slug>/index.html`
  so they resolve at `https://dperez.dev/<slug>/`. `"trailingSlash": true` redirects `/<slug>` there:
  a subpage loads its own files through relative URLs, which only resolve inside its folder when
  the URL ends in a slash.

## Language

- **Everything about code is in English:** code, identifiers, CSS class names, HTML/CSS/JS
  comments, scripts, commits, branch names, pull requests, and repository documentation.
- **Only user-visible Spanish copy** (HTML text nodes and `esExtra` strings) is written in Spanish.

## Branches

| Branch | Holds | Who writes to it |
| --- | --- | --- |
| `main` | Production website deployed to `https://dperez.dev` (Firebase `live` channel). | Release merges from `develop`. |
| `develop` | Staging website deployed to the Firebase `beta` channel (`https://portfolio-8fa1d--beta-3jhjvt48.web.app`), always passing `checks`. Default branch on GitHub. | Merged pull requests. |
| `feature/<name>` | One feature in progress, branched from `develop`. | The developer. |
| `fix/<name>` | One bug fix in progress, branched from `develop`. | The developer. |
| `chore/<name>` | Maintenance, tooling, CI, or docs, branched from `develop`. | The developer. |

- **Every change starts as a new branch** from an up-to-date `develop`:
  ```bash
  git checkout develop
  git pull
  git checkout -b feature/<short-kebab-name>
  ```
- **Never commit directly to `develop` or `main`.** The repository rulesets block it: changes reach
  `develop` through a **Squash & Merge** pull request (using the Conventional Commit PR title) once
  CI (`checks`) passes and the owner has reviewed it. Releases from `develop` to `main` use a
  **regular Merge commit** (never squash) so branch histories never diverge.
- **The owner approves and merges every pull request.** AI assistants open pull requests when asked
  and address review comments with new commits; they never approve, merge, or enable auto-merge.
- When using `gh`, authenticate as `enylrad`:
  ```powershell
  $env:GH_TOKEN = gh auth token -u enylrad
  ```

## Pull Requests

Every pull request is read line by line, so it must be reviewable in one sitting:

- **About 400 hand-written changed lines at most.** Binary assets (images, fonts, generated PDFs)
  do not count. Plan how to split larger work before writing code.
- **Stack only when needed:** a pull request is based on another one's branch only when it can't work
  without it; anything else goes against `develop`, and what fits in one pull request isn't split
  into a chain.
- **Keeping a stack up to date:** after a squash merge the merged branch's commits are not in
  `develop`'s history, so the next pull request of the stack shows them again. When one is merged,
  AI assistants merge `develop` into the next branch, up the stack, and push; no branch is rebased.
- **One topic per pull request.** Mechanical changes (formatting, renames, tooling) go in their own
  pull request.
- **Every commit is self-contained** and leaves the site working and passing `node scripts/check.mjs`.
- **Always fill in `.github/pull_request_template.md`** (never `gh pr create --fill`): explain what
  and why, how to review, what was tested, and include screenshots when the change shows.
- **Screenshots only when a change shows:** a pull request that changes how the site looks carries the
  part that changed in light and in dark, with a *before* only if it already existed.

## Commits

- English only, [Conventional Commits](https://www.conventionalcommits.org): `type(scope): summary`.
- **Types:** `feat`, `fix`, `refactor`, `perf`, `docs`, `test`, `build`, `ci`, `chore`.
- **Scopes** (optional): `projects`, `luya`, `cv`, `i18n`, `theme`, `game`, `ci`, `seo`, `docs`.
- **No AI attribution.** Never add `Co-Authored-By` trailers or mention AI assistants in commits or
  pull requests.

## Verification & Hooks

Activate the repository's git hooks once per clone:

```bash
git config core.hooksPath .githooks
```

Run the full verification suite locally before pushing:

```bash
node scripts/check.mjs
```

`scripts/check.mjs` validates:
1. JavaScript syntax (`node --check`) across all first-party `.js` and `.mjs` files.
2. 100% ES/EN translation parity between HTML `data-i18n` / `data-i18n-attr` keys and `i18n.js`.
3. Local asset and internal link integrity (`src`, `href`, `srcset`).
4. CSP compliance (no executable inline `<script>` tags).
5. Valid JSON/XML configuration (`firebase.json`, `.firebaserc`, `sitemap.xml`, `robots.txt`), a
   `Cache-Control: no-cache` header rule for every page of `sitemap.xml`, and a
   `.well-known/security.txt` that has not expired.
6. Published files: every entry at the repository root is either served on purpose or listed in
   `hosting.ignore`, so nothing goes live by accident.

For manual visual checks, serve the repository over HTTP (ES modules do not run over `file://`):

```bash
python -m http.server 8000
```

## Deploying to Firebase Hosting

Deployments are automated via `.github/workflows/deploy.yml` (using the encrypted GitHub Actions
secret `FIREBASE_SERVICE_ACCOUNT_PORTFOLIO_8FA1D`):

- **Push / merge to `develop`** → automatically validates (`node scripts/check.mjs`) and deploys to
  the Firebase `beta` channel (`https://portfolio-8fa1d--beta-3jhjvt48.web.app`).
- **Push / merge to `main`** → automatically validates and deploys to production
  (`https://dperez.dev`, `live` channel).

Manual CLI equivalents (ask the owner explicitly before deploying to production manually):

- **`develop` → Beta / Staging channel**:
  ```bash
  firebase hosting:channel:deploy beta --expires 30d
  ```
- **`main` → Production (`https://dperez.dev`)**:
  ```bash
  firebase deploy --only hosting
  ```
- Never deploy `scripts/`, `CLAUDE.md`, `AGENTS.md`, or dotfiles; keep them listed in
  `firebase.json` under `hosting.ignore`.
