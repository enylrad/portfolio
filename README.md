# David Pérez Salort — Portfolio

Single-page personal website: plain HTML, CSS and JavaScript with no build step. Animations use GSAP + ScrollTrigger and smooth scrolling uses Lenis. Everything is hosted in the repo itself (`vendor/`, `assets/fonts/`), with no CDN dependencies.

## Run locally

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

It has to be served over HTTP (not `file://`), because `js/main.js` is an ES module.

## Structure

| Path | Contents |
| --- | --- |
| `index.html` | Markup and Spanish copy (primary source) |
| `js/boot.js` | Applies the saved theme and language before first paint |
| `js/i18n.js` | English translations and per-language metadata |
| `js/main.js` | Theme, language, animations and interactions |
| `js/nav.js` | Background of the top bar on scroll, shared with the subpages |
| `js/sprites.js` | Pixel art sprites (character matrices) for the site and the game |
| `js/mascot.js` | Nav droid: puts on sunglasses in light mode and waves when clicked |
| `js/game.js` | "Droid Runner" easter egg (loaded only when triggered) |
| `js/leaderboard.js` | Droid Runner online leaderboard (Firestore REST API) |
| `css/styles.css` | Styles and light/dark theme tokens |
| `vendor/` | GSAP 3.13, ScrollTrigger and Lenis 1.3 (minified) |
| `assets/` | Fonts (Inter, Space Grotesk, Pixelify Sans and VT323 for digits), favicons and photo |
| `luya/` | Presentation landing page (`dperez.dev/luya`) for Trivial: La Última y Apago |
| `cv/` | CV PDFs (ES/EN) and their source, `cv.html` |
| `scripts/check.mjs` | Zero-dependency validation suite (JS syntax, ES/EN parity, local assets, CSP, config, published files) |
| `firestore.rules` | Firestore security rules for the leaderboard |
| `.well-known/security.txt` | Where to report a security problem ([RFC 9116](https://www.rfc-editor.org/rfc/rfc9116)); the policy is in [SECURITY.md](SECURITY.md) |

## Verification & Git Hooks

Activate the pre-push hook once per clone:

```bash
git config core.hooksPath .githooks
```

Run the same validation suite that executes in GitHub Actions (`.github/workflows/ci.yml`):

```bash
node scripts/check.mjs
```

Workflow rules for branches, commits, pull requests and AI assistants live in [CLAUDE.md](CLAUDE.md) (and [AGENTS.md](AGENTS.md)).

## Editing copy

- **Spanish:** directly in `index.html`.
- **English:** the same `data-i18n` key in `js/i18n.js`.

## Projects

The `#projects` section of `index.html` has three parts:

- **Case studies** (`<li class="cart case">`): recent work described at the level an NDA allows, as a challenge / approach `<dl>`. Icons are `c-<slug>` sprites and the copy uses the `cases.<slug>.*` keys.
- **Featured project** (`<article class="cart featured">`): after the case studies, the current open-source project, Azucarillo, with a link to its repository. Its icon is the `p-azucarillo` sprite and the copy uses the `projects.featured.*` keys.
- **Product era 2015–2019**: three highlighted cartridges (`p-<slug>` sprites, `projects.<slug>` keys) plus a plain list of the other client apps.

English copy lives in `js/i18n.js` under the same keys.

## Default language

`js/boot.js` uses the language saved in `localStorage` if there is one. Otherwise it picks Spanish for browsers in es/gl/ca/eu and English for everyone else.

## Easter egg

Konami code (↑↑↓↓←→←→BA) or clicking the footer droid opens "Droid Runner", a pixel art runner in `js/game.js`. The personal best is stored in `localStorage`.

### Online leaderboard

- `js/leaderboard.js` talks to Firestore through its REST API (no SDK) using **anonymous** Firebase Auth identities. The "Anonymous" provider must be enabled in the console.
- Security lives in `firestore.rules`:
  - only the top 10 can be read;
  - each player has a single entry, which can only improve;
  - initials are validated (`^[A-Z0-9]{3}$` plus a blocklist);
  - the score must be consistent with the real time elapsed since the server stamped the start of the run (at most ~90 pts/s, at least 3 s);
  - nobody can delete or edit other players' scores.
- Deploy the rules: `firebase deploy --only firestore:rules`.
- Delete an entry: `firebase firestore:delete scores/<uid> --force` (or from the console).

## CV PDF

The "Download CV" button serves `cv/David-Perez-Salort-CV-ES.pdf` or `-EN.pdf` depending on the active language. The PDFs are generated from `cv/cv.html`: a single A4 page in two columns (a sidebar with contact, skills, education and languages; the main column with the summary, experience and personal projects), in ES/EN via `?lang=`. All the copy lives in the `DATA` object of that file. The CV deliberately has no phone number, since the PDF is public.

To regenerate them, run from the repo root (Git Bash) with the local server running. The output path must be absolute, because Edge does not resolve relative paths:

```bash
EDGE="/c/Program Files (x86)/Microsoft/Edge/Application/msedge.exe"
for L in es en; do
  "$EDGE" --headless=new --no-pdf-header-footer --virtual-time-budget=6000 \
    --print-to-pdf="$(pwd -W)/cv/David-Perez-Salort-CV-${L^^}.pdf" "http://localhost:8000/cv/cv.html?lang=$L"
done
```

If you change the experience or the stack on the site, update `cv/cv.html` as well and regenerate the PDFs. Check that each one still fits on one page.

## Luya screenshots

Every screenshot in `luya/img/` is two WebP files: `<name>.webp`, the capture at its original size (lossless when that is the smaller file), which the lightbox opens, and a thumbnail for the grid, `<name>-480.webp` for a portrait capture or `<name>-1200.webp` for a landscape one. The trailer posters are `trailer_<lang>-360.webp` and `-720.webp`. The `<img>` lists both files in `srcset`, so a new screenshot needs both. Images are cached for a year, so a replaced image also needs a new file name.

## Deploying to Firebase Hosting

Project `portfolio-8fa1d`. Public domain: **https://dperez.dev** (custom domain connected in Firebase Hosting); https://portfolio-8fa1d.web.app also serves the site. `og:url`, `<link rel="canonical">`, the JSON-LD `url`, `robots.txt` and `sitemap.xml` all point to `dperez.dev`, so search engines treat it as the original and the Firebase domains as copies. The configuration is already in `firebase.json` and `.firebaserc`: they serve the repo root, ignore `README.md` and hidden files, and set long-lived caching for fonts and images. HTML, JS and CSS use `no-cache` (revalidated through the ETag on every visit), so after a deploy no browser mixes the new HTML with old code or translations, or the other way round. Pages are served at clean URLs (`/luya/`), which no `*.html` glob matches, so a `regex` rule covers every path without a file extension; `scripts/check.mjs` fails when a page of `sitemap.xml` is left without that header.

```bash
firebase hosting:channel:deploy preview --expires 7d   # temporary URL for review
firebase deploy --only hosting                         # publish to production
```

Automatic deployments run in `.github/workflows/deploy.yml` (requiring the encrypted GitHub Actions secret `FIREBASE_SERVICE_ACCOUNT_PORTFOLIO_8FA1D`): pushes to `develop` deploy to the `beta` channel and pushes to `main` deploy to `live` (`dperez.dev`).
