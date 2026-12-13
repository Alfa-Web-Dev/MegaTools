// Loading animation (assets/loader.gif: tools in a circle, from Pixabay, Pixabay License).
// 1) Shows over the whole screen when a visitor taps a link and the next page is slow to arrive.
// 2) Shows inside the tool box until a tool that runs in a frame has finished loading.
const SRC = (document.documentElement.dataset.root || '') + 'assets/loader.gif';
new Image().src = SRC;                     // fetch it early, so it is already there when a slow page needs it
function spinner() {
  const wrap = document.createElement('div');
  wrap.className = 'loader-box';
  wrap.setAttribute('role', 'status');
  const img = new Image();
  img.src = SRC; img.alt = ''; img.width = 150; img.height = 150; img.decoding = 'async';
  const label = document.createElement('span'); label.className = 'vh'; label.textContent = 'Loading';
  wrap.append(img, label);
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
