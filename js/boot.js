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
  // Moving between pages runs as a cross-document view transition ("View transitions" in
  // styles.css). The arriving page says which way it moves: a subpage is pushed over the home
  // page, and the home page comes back from under it.
  addEventListener('pagereveal', function (event) {
    if (event.viewTransition) event.viewTransition.types.add(d.dataset.page ? 'page-push' : 'page-pop');
  });
})();
