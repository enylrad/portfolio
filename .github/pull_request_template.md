<!--
Keep pull requests reviewable in one sitting: one topic, about 400 hand-written lines at most.
Delete sections that do not apply.
-->

## What and why

<!-- What changes, and the problem or goal behind it. Link the issue or previous PR, if any. -->

## How to review

<!-- Where to start, which commits are mechanical (moves, renames, formatting), what needs a closer look. -->

## Testing

<!-- What was run and checked locally. -->

- [ ] `node scripts/check.mjs`
- [ ] Checked locally over HTTP in ES and EN
- [ ] Checked in Light and Dark themes (desktop and mobile widths)

## Screenshots

<!-- Only if the change shows: what changed in light and dark, with a before if it already existed. Otherwise delete this section. -->

| | Before | After |
| --- | --- | --- |
| Light | | |
| Dark | | |

## Stack

<!-- Part of a chain of stacked PRs? Link the previous and next one. Otherwise delete this section. -->

## Checklist

- [ ] One topic, about 400 hand-written lines at most
- [ ] Every commit is self-contained and follows Conventional Commits (English, no AI attribution)
- [ ] Self-reviewed the whole diff: no debug leftovers or dead code
- [ ] All new visible strings exist in both Spanish (HTML) and English (`i18n.js`)
- [ ] No CSP violations (no executable inline scripts or external CDN dependencies)
