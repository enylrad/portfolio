// Applies the saved theme and language before first paint (no flash).
(function () {
  var d = document.documentElement, t, l;
  try { t = localStorage.getItem('theme'); l = localStorage.getItem('lang'); } catch (e) {}
  if (t === 'light' || t === 'dark') d.dataset.theme = t;
  // No saved choice: Spanish for browsers in the languages of Spain, English for everyone else.
  if (l !== 'es' && l !== 'en') l = /^(es|gl|ca|eu)\b/.test((navigator.language || '').toLowerCase()) ? 'es' : 'en';
  d.dataset.lang = l;
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    d.classList.add('js-anim');
    // Safety net: if the animations never start, show everything.
    setTimeout(function () { if (!window.__animReady) d.classList.remove('js-anim'); }, 2500);
  }
})();
