#!/usr/bin/env node
// Repository validation suite for dperez.dev.
// Zero external dependencies; runs identically in .githooks/pre-push and GitHub Actions CI.

import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const ROOT = path.resolve(import.meta.dirname, '..');

// Root entries Firebase Hosting serves. Hosting publishes the repository root, so every other root
// entry must be listed in `hosting.ignore` of firebase.json or it goes live with the next deploy.
const PUBLISHED_ROOT_ENTRIES = [
  'index.html',
  'css',
  'js',
  'luya',
  'cv',
  'assets',
  'vendor',
  'robots.txt',
  'sitemap.xml',
  '.well-known',
];

// Left out by the Firebase CLI itself, whatever firebase.json says.
const IGNORED_BY_FIREBASE_CLI = ['.firebase', 'firebase-debug.log'];

// Where to report a security problem (RFC 9116). Its `Expires` field is required and has to be renewed.
const SECURITY_TXT = '.well-known/security.txt';
const errors = [];

function fail(msg) {
  errors.push(msg);
  console.error(`  [FAIL] ${msg}`);
}

function ok(msg) {
  console.log(`  [OK]   ${msg}`);
}

// 1. Validate JavaScript syntax across all first-party .js and .mjs files.
function checkJsSyntax() {
  console.log('\n1. JavaScript syntax');
  const dirs = ['js', 'luya', 'scripts'];
  let count = 0;

  for (const dir of dirs) {
    const absDir = path.join(ROOT, dir);
    if (!existsSync(absDir)) continue;
    for (const entry of readdirSync(absDir)) {
      if (!entry.endsWith('.js') && !entry.endsWith('.mjs')) continue;
      const absPath = path.join(absDir, entry);
      try {
        execFileSync(process.execPath, ['--check', absPath], { stdio: 'pipe' });
        count++;
      } catch (err) {
        fail(`${path.relative(ROOT, absPath)}: ${err.stderr?.toString().trim() || err.message}`);
      }
    }
  }
  ok(`Checked ${count} JavaScript files`);
}

// Extract all data-i18n and data-i18n-attr keys referenced in an HTML file.
function extractHtmlI18nKeys(html) {
  const keys = new Set();
  for (const match of html.matchAll(/data-i18n="([^"]+)"/g)) {
    keys.add(match[1]);
  }
  for (const match of html.matchAll(/data-i18n-attr="([^"]+)"/g)) {
    for (const pair of match[1].split(';')) {
      const [, key] = pair.split(':');
      if (key) keys.add(key.trim());
    }
  }
  return keys;
}

// 2. Validate ES/EN translation parity for every HTML page with an i18n module.
async function checkI18nParity() {
  console.log('\n2. ES/EN translation parity');
  const pairs = [
    { html: 'index.html', i18n: 'js/i18n.js' },
    { html: 'luya/index.html', i18n: 'luya/i18n.js' },
  ];

  for (const pair of pairs) {
    const htmlPath = path.join(ROOT, pair.html);
    const i18nPath = path.join(ROOT, pair.i18n);
    if (!existsSync(htmlPath)) continue;
    if (!existsSync(i18nPath)) {
      fail(`${pair.html} is missing its translation module ${pair.i18n}`);
      continue;
    }

    const html = readFileSync(htmlPath, 'utf8');
    const htmlKeys = extractHtmlI18nKeys(html);
    const mod = await import(pathToFileURL(i18nPath).href);
    const enKeys = new Set(Object.keys(mod.en || {}));
    const esExtraKeys = new Set(Object.keys(mod.esExtra || {}));

    let missing = 0;
    for (const key of htmlKeys) {
      if (!enKeys.has(key)) {
        fail(`${pair.i18n} is missing English key "${key}" used in ${pair.html}`);
        missing++;
      }
    }
    for (const key of esExtraKeys) {
      if (!enKeys.has(key) && !key.startsWith('theme.')) {
        fail(`${pair.i18n} has esExtra key "${key}" missing from en`);
        missing++;
      }
    }
    if (missing === 0) {
      ok(`${pair.html} ↔ ${pair.i18n} (${htmlKeys.size} HTML keys verified)`);
    }
  }
}

// 3. Validate local asset references and internal links in published HTML pages.
function checkAssetsAndCsp() {
  console.log('\n3. Local assets & CSP compliance');
  const pages = ['index.html', 'luya/index.html'];

  for (const relPage of pages) {
    const absPage = path.join(ROOT, relPage);
    if (!existsSync(absPage)) continue;

    const html = readFileSync(absPage, 'utf8');
    const pageDir = path.dirname(absPage);

    // Check CSP: every <script> opening tag must load an external src or declare JSON-LD.
    for (const match of html.matchAll(/<script\b([^>]*)>/gi)) {
      const attrs = match[1];
      const hasSrc = /\bsrc\s*=/.test(attrs);
      const isJsonLd = /type\s*=\s*["']application\/ld\+json["']/i.test(attrs);
      if (!hasSrc && !isJsonLd) {
        fail(`${relPage} contains an executable inline <script> (violates CSP script-src 'self')`);
      }
    }

    // Collect local href, src, and srcset targets.
    const refs = [];
    for (const m of html.matchAll(/\b(?:href|src)="([^"]+)"/g)) {
      refs.push(m[1]);
    }
    for (const m of html.matchAll(/\bsrcset="([^"]+)"/g)) {
      for (const candidate of m[1].split(',')) {
        const url = candidate.trim().split(/\s+/)[0];
        if (url) refs.push(url);
      }
    }

    let broken = 0;
    for (const rawRef of refs) {
      if (
        rawRef.startsWith('#') ||
        rawRef.startsWith('http://') ||
        rawRef.startsWith('https://') ||
        rawRef.startsWith('mailto:') ||
        rawRef.startsWith('data:')
      ) {
        continue;
      }

      const cleanRef = rawRef.split(/[?#]/)[0];
      if (!cleanRef) continue;

      const resolved = cleanRef.startsWith('/')
        ? path.join(ROOT, cleanRef)
        : path.resolve(pageDir, cleanRef);

      let found = existsSync(resolved);
      if (found && statSync(resolved).isDirectory()) {
        found = existsSync(path.join(resolved, 'index.html'));
      } else if (!found && !path.extname(resolved)) {
        found = existsSync(`${resolved}.html`) || existsSync(path.join(resolved, 'index.html'));
      }

      if (!found) {
        fail(`${relPage} references missing local path "${rawRef}"`);
        broken++;
      }
    }

    if (broken === 0) {
      ok(`${relPage}: all local assets resolve and CSP rules pass`);
    }
  }
}

// 4. Validate Firebase configuration, sitemap.xml, robots.txt, and security.txt.
function checkConfigFiles() {
  console.log('\n4. Configuration files');
  for (const jsonFile of ['firebase.json', '.firebaserc']) {
    const absPath = path.join(ROOT, jsonFile);
    try {
      JSON.parse(readFileSync(absPath, 'utf8'));
      ok(`${jsonFile} is valid JSON`);
    } catch (err) {
      fail(`${jsonFile} is invalid JSON: ${err.message}`);
    }
  }

  const sitemapPath = path.join(ROOT, 'sitemap.xml');
  const sitemap = readFileSync(sitemapPath, 'utf8');
  const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
  let hasRootUrl = false;
  const pagePaths = [];
  for (const loc of locs) {
    try {
      const parsed = new URL(loc);
      if (parsed.origin !== 'https://dperez.dev') {
        fail(`sitemap.xml contains unexpected origin "${parsed.origin}"`);
        continue;
      }
      pagePaths.push(parsed.pathname);
      if (parsed.pathname === '/') {
        hasRootUrl = true;
      }
    } catch {
      fail(`sitemap.xml contains invalid URL "${loc}"`);
    }
  }
  if (!sitemap.includes('<urlset') || !hasRootUrl) {
    fail('sitemap.xml is missing expected <urlset> or root URL');
  } else {
    ok(`sitemap.xml is well-formed (${locs.length} URL(s))`);
  }
  checkPagesRevalidate(pagePaths);
  checkTrailingSlash();

  if (!existsSync(path.join(ROOT, 'robots.txt'))) {
    fail('robots.txt is missing');
  } else {
    ok('robots.txt is present');
  }

  const securityTxtPath = path.join(ROOT, SECURITY_TXT);
  const securityTxt = existsSync(securityTxtPath) ? readFileSync(securityTxtPath, 'utf8') : '';
  const expires = new Date(securityTxt.match(/^Expires:\s*(\S+)/m)?.[1]);
  if (!/^Contact:\s*\S+/m.test(securityTxt)) {
    fail(`${SECURITY_TXT} is missing or has no Contact field`);
  } else if (Number.isNaN(expires.getTime()) || expires <= new Date()) {
    fail(`${SECURITY_TXT} has expired or has no valid Expires date: set a new one, at most a year ahead`);
  } else {
    ok(`${SECURITY_TXT} is valid until ${expires.toISOString().slice(0, 10)}`);
  }
}

// A subpage loads its own files through relative URLs (`luya.css`, `img/...`), which only resolve
// inside its folder when the page's URL ends in a slash. Left to its default, Hosting also serves the
// page at `/luya`, where those URLs resolve against the root and nothing is found.
function checkTrailingSlash() {
  let hosting;
  try {
    hosting = JSON.parse(readFileSync(path.join(ROOT, 'firebase.json'), 'utf8')).hosting;
  } catch {
    return; // Already reported above.
  }
  if (hosting.trailingSlash === true) {
    ok('Pages are redirected to their URL with a trailing slash');
  } else {
    fail('firebase.json must set "trailingSlash": true, or a subpage opened without the slash loses its files');
  }
}

// Pages are served at clean URLs, which the `**/*.html` rule of firebase.json does not match. A page
// that no other rule covers is cached for an hour, Hosting's default, so after a deploy a visitor can
// get its old HTML together with the new CSS and JavaScript, which are revalidated on every visit.
function checkPagesRevalidate(pagePaths) {
  let rules;
  try {
    rules = JSON.parse(readFileSync(path.join(ROOT, 'firebase.json'), 'utf8')).hosting.headers;
  } catch {
    return; // Already reported above.
  }

  const revalidates = (rule) =>
    rule.headers.some((header) => header.key === 'Cache-Control' && header.value === 'no-cache');
  // A glob is only recognised when it is the URL itself; anything wider has to be a `regex` rule.
  const matches = (rule, url) => (rule.regex ? new RegExp(rule.regex).test(url) : rule.source === url);
  // A page is requested with and without its trailing slash: Hosting answers the second with a
  // redirect, which a browser caches by the same header.
  const urlsOf = (pagePath) => {
    const withoutSlash = pagePath.replace(/\/$/, '');
    return withoutSlash === '' ? ['/'] : [withoutSlash, `${withoutSlash}/`];
  };

  const cachedUrls = pagePaths
    .flatMap(urlsOf)
    .filter((url) => !rules.some((rule) => revalidates(rule) && matches(rule, url)));
  for (const url of cachedUrls) {
    fail(`firebase.json has no "Cache-Control: no-cache" header rule for the page ${url}`);
  }
  if (cachedUrls.length === 0) {
    ok(`All ${pagePaths.length} page(s) of sitemap.xml are revalidated on every visit`);
  }
}

// 5. Validate that nothing at the repository root is published by accident.
function checkPublishedFiles() {
  console.log('\n5. Published files');
  let ignore;
  try {
    ignore = JSON.parse(readFileSync(path.join(ROOT, 'firebase.json'), 'utf8')).hosting.ignore;
  } catch {
    return; // Already reported with the configuration files.
  }

  // `**/.*` only covers files: Firebase still uploads what is inside a folder whose name starts with a dot.
  const isIgnored = (entry) =>
    entry.isDirectory()
      ? ignore.includes(`${entry.name}/**`) || ignore.includes(`**/${entry.name}/**`)
      : ignore.includes(entry.name) || (entry.name.startsWith('.') && ignore.includes('**/.*'));

  let unexpected = 0;
  for (const entry of readdirSync(ROOT, { withFileTypes: true })) {
    const isExpected = PUBLISHED_ROOT_ENTRIES.includes(entry.name) || IGNORED_BY_FIREBASE_CLI.includes(entry.name);
    if (isExpected || isIgnored(entry)) continue;
    fail(`"${entry.name}" would be published: add it to hosting.ignore in firebase.json or to PUBLISHED_ROOT_ENTRIES`);
    unexpected++;
  }
  if (unexpected === 0) {
    ok(`Only the ${PUBLISHED_ROOT_ENTRIES.length} expected root entries are published`);
  }
}

await (async () => {
  console.log('Running dperez.dev validation suite...');
  checkJsSyntax();
  await checkI18nParity();
  checkAssetsAndCsp();
  checkConfigFiles();
  checkPublishedFiles();

  if (errors.length > 0) {
    console.error(`\nFailed with ${errors.length} error(s).`);
    process.exit(1);
  }
  console.log('\nAll checks passed.');
})();
