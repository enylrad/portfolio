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
    if (!event.viewTransition) return;
    event.viewTransition.types.add(d.dataset.page ? 'page-push' : 'page-pop');
    offerSharedElements(event.viewTransition);
  });
  // Each side also offers the elements it marks with data-vt-shared="name", which then travel from
  // one page to the other, but only while they can be seen: one that is scrolled away or still
  // hidden would fly in from, or out to, nowhere.
  addEventListener('pageswap', function (event) {
    if (event.viewTransition) offerSharedElements(event.viewTransition);
  });
  function offerSharedElements(transition) {
    document.querySelectorAll('[data-vt-shared]').forEach(function (shared) {
      var box, onScreen;
      if (!shared.checkVisibility({ opacityProperty: true })) return;
      box = shared.getBoundingClientRect();
      onScreen = box.bottom > 0 && box.top < innerHeight && box.right > 0 && box.left < innerWidth;
      if (onScreen) transition.types.add('shared-' + shared.dataset.vtShared);
    });
  }
})();
