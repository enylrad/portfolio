// The top bar of every page: clear over the start of the page, with a background once it scrolls.

// Scroll, in pixels, from which the content passes under the bar.
const BACKGROUND_FROM = 20;

export function initNav() {
  const nav = document.querySelector('.nav');
  const onScroll = () => nav.classList.toggle('is-scrolled', scrollY > BACKGROUND_FROM);
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}
