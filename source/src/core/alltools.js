// All tools page: the whole list is already in the page. Here we also fetch every icon in the background
// (a few at a time, top of the list first) so scrolling never shows empty icon boxes, even with thousands of cards.
const srcs = [...document.querySelectorAll('.all-grid img')].map((i) => i.currentSrc || i.src);
let next = 0;
function pump() {
  if (next >= srcs.length) return;
  const im = new Image();
  im.decoding = 'async';
  im.onload = im.onerror = pump;
  im.src = srcs[next++];
}
const start = () => { for (let k = 0; k < 12; k++) pump(); };
if (document.readyState === 'complete') setTimeout(start, 200); else addEventListener('load', () => setTimeout(start, 200));
