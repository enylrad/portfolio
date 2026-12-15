# Instructions for AI agents

The rules for working on this repository (branches, commits, pull requests, web architecture,
localization, verification and deploys) are in [CLAUDE.md](CLAUDE.md). Read it before making any
change and follow it.

The essentials:

- Start every change on a new `feature/<name>`, `fix/<name>`, or `chore/<name>` branch from
  `develop`; it reaches `develop` through a pull request. Never commit directly to `develop` or
  `main`.
- Everything about code is in English: code, identifiers, CSS classes, comments (HTML/CSS/JS),
  scripts, commits (Conventional Commits), branches, pull requests and docs. No `Co-Authored-By`
  or any AI attribution in commits or pull requests.
- Pull requests are reviewable in one sitting (one topic, about 400 hand-written lines) and fill in
  `.github/pull_request_template.md`. The owner approves and merges every pull request; AI
  assistants never do.
- Spanish user-visible copy lives in the HTML; English translations live in the corresponding
  `i18n.js` under matching `data-i18n` / `data-i18n-attr` keys. Keep 100% ES/EN parity.
- Keep the site zero-build, zero-CDN, and compliant with the strict `Content-Security-Policy` in
  `firebase.json` (no executable inline scripts, all fonts and assets self-hosted).
- Run `node scripts/check.mjs` before pushing. Ask the owner before deploying to production
  (`firebase deploy --only hosting`); use the `beta` preview channel for staging.
