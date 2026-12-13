// Loading animation: eight little tools in a circle, a bright one travelling round.
// 1) Shows over the whole screen when a visitor taps a link and the next page is slow to arrive.
// 2) Shows inside the tool box until a tool that runs in a frame has finished loading.
const TOOLS = [
  '<path d="M14 4l6 6-3 3-6-6zM12 8L5 15l4 4 7-7"/>',                                   // hammer-ish
  '<path d="M15 4a5 5 0 0 0-4 7L4 18l2 2 7-7a5 5 0 0 0 7-4l-3 3-3-1-1-3z"/>',         // wrench
  '<path d="M4 20l4-1 10-10-3-3L5 16zM14 6l3 3"/>',                                       // pencil
  '<path d="M3 9h18v6H3zM7 9v3M11 9v2M15 9v3M19 9v2"/>',                                 // ruler
  '<path d="M6 4l4 4 2-2 6 6-2 2-6-6-2 2zM8 12l-4 8 8-4"/>',                              // pliers-ish
  '<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2 2M16.4 16.4l2 2M18.4 5.6l-2 2M7.6 16.4l-2 2"/>', // gear
  '<path d="M5 20l7-7M12 13l-2-2 7-7 3 3z"/>',                                            // screwdriver
  '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 7h6M9 11h2M13 11h2M9 15h2M13 15h2"/>' // calculator
];
const NS = 'http://www.w3.org/2000/svg';
function spinner() {
  const wrap = document.createElement('div');
  wrap.className = 'loader-box';
  wrap.setAttribute('role', 'status');
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('viewBox', '-64 -64 128 128');
  svg.setAttribute('width', '128'); svg.setAttribute('height', '128');
  TOOLS.forEach((d, i) => {
    const a = (i / TOOLS.length) * Math.PI * 2 - Math.PI / 2;
    const g = document.createElementNS(NS, 'g');
    g.setAttribute('transform', `translate(${(Math.cos(a) * 44).toFixed(1)} ${(Math.sin(a) * 44).toFixed(1)}) scale(.95) translate(-12 -12)`);
    const inner = document.createElementNS(NS, 'g');
    inner.setAttribute('class', 'lt');
    inner.style.animationDelay = (i * 0.15).toFixed(2) + 's';
    inner.innerHTML = d;
    g.appendChild(inner); svg.appendChild(g);
  });
  const label = document.createElement('span'); label.className = 'vh'; label.textContent = 'Loading';
  wrap.append(svg, label);
  return wrap;
}

// 1) page to page
let overlay = null, timer = 0;
function show() {
  if (!overlay) { overlay = document.createElement('div'); overlay.className = 'loader'; overlay.appendChild(spinner()); document.body.appendChild(overlay); }
  overlay.classList.add('on');
}
function hide() { clearTimeout(timer); if (overlay) overlay.classList.remove('on'); }
document.addEventListener('click', (e) => {
  if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  const a = e.target.closest && e.target.closest('a[href]');
  if (!a || a.target || a.hasAttribute('download') || a.origin !== location.origin) return;
  if (a.pathname === location.pathname && a.search === location.search) return;
  clearTimeout(timer);
  timer = setTimeout(show, 200);          // quick pages never flash it
  setTimeout(hide, 25000);                // never get stuck
});
addEventListener('pageshow', hide);        // back button / cached page
addEventListener('pagehide', () => clearTimeout(timer));

// 2) tool frame
const frame = document.getElementById('toolframe');
if (frame) {
  const box = frame.parentElement;
  const s = spinner(); s.classList.add('in-box');
  box.classList.add('waiting'); box.appendChild(s);
  const done = () => { box.classList.remove('waiting'); s.remove(); };
  frame.addEventListener('load', done, { once: true });
  setTimeout(done, 30000);
}
