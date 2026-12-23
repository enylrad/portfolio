# Security policy

## Reporting a vulnerability

Report it in private through [GitHub's vulnerability reporting form][report], in Spanish or English.
Please do not open a public issue or pull request for it.

Say what you found, where (a URL or a file) and how to reproduce it. You will be credited in the fix
if you want to.

[report]: https://github.com/enylrad/portfolio/security/advisories/new

## Scope

- The website at `https://dperez.dev` and the code in this repository.
- Its Firestore security rules (`firestore.rules`), which protect the Droid Runner leaderboard and the
  visit counter.

The Firebase web API key in `js/firestore.js` is public by design: it identifies the project and grants
nothing by itself. Access is decided by the security rules.

Not in scope: the services the site embeds or links to (Spotify, YouTube, Google Play, GitHub,
LinkedIn), and denial of service by volume.
