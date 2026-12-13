// Scroll animations. Elements fade/slide/blur in when they enter the screen.
// To change the look, edit RULES below (selector -> animation) or the CSS under "Scroll animations" in site.css.
// Animations: up | down | left | right | blur | blur-up | zoom | cycle (left, up, right, down in turn) | alt (left, right in turn)
const RULES = [
  ['.hero .sticker', 'zoom'], ['.hero h1', 'blur-up'], ['.hero .lead', 'up'], ['.hero .stat', 'zoom'], ['.hero .actions', 'up'], ['.hero-art', 'right'],
  ['.crumbs', 'down'], ['.page > h1', 'blur-up'], ['.page > .lead', 'up'], ['.head', 'down'], ['.page h2', 'left'], ['details', 'up'],
  ['.m-tile', 'cycle'], ['.head2', 'down'], ['.row', 'alt'], ['.tile', 'blur'], ['.pcard', 'up'], ['.pager', 'up'],
  ['.split-art', 'left'], ['.split > div:last-child', 'right'], ['.facts > div', 'up'], ['.feat', 'cycle'], ['.chip', 'zoom'], ['.strip-label', 'down'],
  ['.cta', 'zoom'], ['.foot-top > div', 'up'], ['.foot-bottom', 'blur'],
];
const CYCLE = ['left', 'up', 'right', 'down'];
const ALT = ['left', 'right'];
// Tool pages hold a heavy tool (often in a frame), so there we only use a very light fade-up: no blur, no sideways slide, no zoom.
const TOOL_PAGE = !!document.querySelector('.tool-box');
// Tool pages: only a barely-there left/right drift (no blur, no zoom) so the tool underneath stays smooth.
const TOOL_RULES = [['.crumbs', 'left'], ['.head', 'right'], ['.page > .lead, .lead', 'left'], ['h2', 'alt'], ['details', 'alt'], ['.tile', 'alt'], ['.foot-bottom', 'right']];
const els = [];
for (const [sel, kind] of TOOL_PAGE ? TOOL_RULES : RULES) {
  const count = new Map(); // position of each element among its matching siblings (counted once per parent, so thousands of cards stay fast)
  document.querySelectorAll(sel).forEach((el) => {
    const n = count.get(el.parentElement) || 0; count.set(el.parentElement, n + 1);
    if (el.dataset.r) return;
    el.dataset.r = kind === 'cycle' ? CYCLE[n % 4] : kind === 'alt' ? ALT[n % 2] : kind;
    el.style.setProperty('--d', (n % 6) * 45 + 'ms');
    if (TOOL_PAGE) el.style.setProperty('--rx', '8px');
    els.push(el);
  });
}
let io = null;
window.__reveal = 1;
// Lists that grow while scrolling (the all-tools page) hand their new cards here.
window.__revealAdd = (nodes) => nodes.forEach((el, n) => { el.dataset.r = ALT[n % 2]; el.style.setProperty('--d', (n % 6) * 45 + 'ms'); if (io) io.observe(el); else el.classList.add('in'); });
if (!('IntersectionObserver' in window)) {
  els.forEach((el) => el.classList.add('in'));
} else {
  io = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  els.forEach((el) => io.observe(el));
  // At the very bottom of the page, show anything still waiting (e.g. the footer line).
  addEventListener('scroll', () => {
    if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) els.forEach((el) => { if (!el.classList.contains('in')) { el.classList.add('in'); io.unobserve(el); } });
  }, { passive: true });
}
