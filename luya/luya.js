// Client logic for dperez.dev/luya: shared ES/EN & Light/Dark sync, trailer, gallery filters, and lightbox.

import { en, esExtra, meta } from './i18n.js';
import { initNav } from '../js/nav.js';

const root = document.documentElement;
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const store = {
  get: (k) => { try { return localStorage.getItem(k); } catch { return null; } },
  set: (k, v) => { try { localStorage.setItem(k, v); } catch { /* storage unavailable */ } },
};

// Clear the boot animation guard immediately so content is always visible.
window.__animReady = true;
root.classList.remove('js-anim');

const yearEl = $('.year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

initNav();

// Build the Spanish dictionary from the primary HTML markup plus esExtra.
const es = { ...esExtra };
$$('[data-i18n]').forEach((el) => { es[el.dataset.i18n] = el.textContent.trim(); });
$$('[data-i18n-attr]').forEach((el) => {
  el.dataset.i18nAttr.split(';').forEach((pair) => {
    const [attr, key] = pair.split(':');
    if (attr && key) es[key.trim()] = el.getAttribute(attr.trim());
  });
});

const dicts = { es, en };
const t = (key) => dicts[root.lang]?.[key] ?? es[key] ?? key;

// Store trailer. Nothing is requested from YouTube until play is pressed.
const trailer = $('.trailer');
const trailerPlay = $('.trailer-play');
const trailerPoster = $('.trailer-poster');
// Widths of the poster files in img/, narrowest first, as in the poster's srcset in index.html.
const POSTER_WIDTHS = [360, 720];
const posterFile = (lang, width) => `img/trailer_${lang}-${width}.webp`;

// Back to the poster of the given language, dropping a player left in the other one.
function resetTrailer(lang) {
  if (!trailer || !trailerPlay || !trailerPoster) return;
  $('.trailer-frame', trailer)?.remove();
  trailerPoster.srcset = POSTER_WIDTHS.map((width) => `${posterFile(lang, width)} ${width}w`).join(', ');
  trailerPoster.src = posterFile(lang, POSTER_WIDTHS[0]);
  trailerPlay.hidden = false;
}

trailerPlay?.addEventListener('click', () => {
  const videoId = root.lang === 'en' ? trailer.dataset.videoEn : trailer.dataset.videoEs;
  const frame = document.createElement('iframe');
  frame.className = 'trailer-frame';
  frame.src = `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&playsinline=1&rel=0`;
  frame.title = t('hero.trailerTitle');
  frame.allow = 'autoplay; encrypted-media; picture-in-picture';
  frame.allowFullscreen = true;
  trailer.append(frame);
  trailerPlay.hidden = true;
});

// Language switching (persisted under the same localStorage key as dperez.dev).
const themeMeta = $('meta[name="theme-color"]');

function updateThemeLabel() {
  const dark = root.dataset.theme !== 'light';
  const btn = $('.theme-toggle');
  if (btn) btn.setAttribute('aria-label', t(dark ? 'theme.toLight' : 'theme.toDark'));
}

function applyLang(lang) {
  const dict = dicts[lang] || es;
  root.lang = lang;
  root.dataset.lang = lang;
  $$('[data-i18n]').forEach((el) => {
    const val = dict[el.dataset.i18n];
    if (val != null) el.textContent = val;
  });
  $$('[data-i18n-attr]').forEach((el) => {
    el.dataset.i18nAttr.split(';').forEach((pair) => {
      const [attr, key] = pair.split(':');
      const val = dict[key?.trim()];
      if (attr && val != null) el.setAttribute(attr.trim(), val);
    });
  });
  document.title = meta[lang].title;
  $('meta[name="description"]')?.setAttribute('content', meta[lang].description);
  const current = $('.lang-current');
  const other = $('.lang-other');
  if (current) current.textContent = lang.toUpperCase();
  if (other) other.textContent = lang === 'es' ? 'EN' : 'ES';
  updateThemeLabel();
  resetTrailer(lang);
}

$('.lang-toggle')?.addEventListener('click', () => {
  const next = root.lang === 'es' ? 'en' : 'es';
  store.set('lang', next);
  if (document.startViewTransition && !reducedMotion) {
    document.startViewTransition(() => applyLang(next)).ready.catch(() => {});
  } else {
    applyLang(next);
  }
});

// Theme switching (persisted under the same localStorage key as dperez.dev).
function setTheme(theme) {
  root.dataset.theme = theme;
  themeMeta?.setAttribute('content', theme === 'light' ? '#f6f7f9' : '#07090d');
  store.set('theme', theme);
  updateThemeLabel();
}

$('.theme-toggle')?.addEventListener('click', () => {
  const next = root.dataset.theme === 'light' ? 'dark' : 'light';
  if (document.startViewTransition && !reducedMotion) {
    document.startViewTransition(() => setTheme(next)).ready.catch(() => {});
  } else {
    setTheme(next);
  }
});

// Apply initial language & theme-color from boot.js state.
applyLang(root.dataset.lang === 'en' ? 'en' : 'es');
themeMeta?.setAttribute('content', root.dataset.theme === 'light' ? '#f6f7f9' : '#07090d');

// A page the browser restores from its back/forward cache comes back as the visitor left it, so
// it would miss a theme or language they changed on another page in the meantime.
addEventListener('pageshow', (event) => {
  if (!event.persisted) return;
  const theme = store.get('theme');
  const lang = store.get('lang');
  if ((theme === 'light' || theme === 'dark') && theme !== root.dataset.theme) setTheme(theme);
  if ((lang === 'es' || lang === 'en') && lang !== root.lang) applyLang(lang);
});

// The links back to the home page return to it as the visitor left it, scroll position included,
// like a back stack, when that is where they came from. Following the link would load a fresh
// copy from the top instead.
const homeLinks = $$('a[href="../"]');
const homePath = new URL('../', location.href).pathname;

function cameFromHome() {
  // Read from window: the Navigation API is missing in older browsers, where the links stay links.
  const { navigation } = window;
  const previousEntry = navigation?.entries()[navigation.currentEntry.index - 1];
  return previousEntry?.url != null && new URL(previousEntry.url).pathname === homePath;
}

homeLinks.forEach((link) => link.addEventListener('click', (event) => {
  const opensElsewhere = event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;
  if (opensElsewhere || !cameFromHome()) return;
  event.preventDefault();
  history.back();
}));

// Screenshot gallery filters.
const filterBtns = $$('.filter-btn');
const shotItems = $$('.shot-item');

filterBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    const filter = btn.dataset.filter;
    filterBtns.forEach((b) => {
      const active = b === btn;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-pressed', String(active));
    });
    shotItems.forEach((item) => {
      item.hidden = filter !== 'all' && item.dataset.themeGroup !== filter;
    });
  });
});

// Native <dialog> lightbox for inspecting screenshots.
const lightbox = $('.lightbox');
const lightboxImg = $('.lightbox-img');
const lightboxCaption = $('.lightbox-caption');

$$('.shot-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    if (!lightbox || !lightboxImg || !lightboxCaption) return;
    const caption = t(btn.dataset.shotCaption);
    lightboxImg.src = btn.dataset.shotSrc;
    lightboxImg.alt = caption;
    lightboxCaption.textContent = caption;
    lightbox.classList.toggle('is-wide', btn.closest('.shot-grid-wide') !== null);
    lightbox.showModal();
  });
});

$('.lightbox-close')?.addEventListener('click', () => lightbox?.close());
lightbox?.addEventListener('click', (e) => {
  if (e.target === lightbox) lightbox.close();
});
