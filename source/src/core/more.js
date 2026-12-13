// All-tools page: the first cards are in the page, the rest wait in a <template> and are added in chunks as the visitor scrolls.
// This keeps the page light (5,000+ cards at once made phones freeze) while scrolling still never shows a blank gap.
const tpl = document.getElementById('more');
const grid = document.querySelector('.all-grid');
if (tpl && grid) {
  const rest = [...tpl.content.children];
  const CHUNK = 150;
  let i = 0;
  const sentinel = document.createElement('div');
  grid.after(sentinel);
  const io = new IntersectionObserver((entries) => {
    if (!entries[0].isIntersecting) return;
    const part = rest.slice(i, i + CHUNK); i += CHUNK;
    const frag = document.createDocumentFragment();
    part.forEach((n) => frag.appendChild(n));
    grid.appendChild(frag);
    if (window.__revealAdd) window.__revealAdd(part);
    if (i >= rest.length) io.disconnect();
    else { io.unobserve(sentinel); io.observe(sentinel); } // look again: if the end is still close, add the next chunk right away
  }, { rootMargin: '0px 0px 2500px 0px' });
  io.observe(sentinel);
}
