// "All tools" page: sort A-Z / Z-A and filter by name. Works on the HTML that is already on the page.
const wrap = document.getElementById('az');
const bar = document.getElementById('az-bar');
const q = document.getElementById('az-q');
const btn = document.getElementById('az-sort');
const none = document.getElementById('az-none');
let desc = false;
const secs = [...wrap.children];
const norm = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const reverse = (el) => { const k = [...el.children].reverse(); k.forEach((c) => el.appendChild(c)); };

btn.addEventListener('click', () => {
  desc = !desc;
  btn.textContent = desc ? 'Z → A' : 'A → Z';
  reverse(wrap); reverse(bar);
  wrap.querySelectorAll('.az-list').forEach(reverse);
});

let timer;
q.addEventListener('input', () => {
  clearTimeout(timer);
  timer = setTimeout(() => {
    const words = norm(q.value).split(' ').filter(Boolean);
    let total = 0;
    for (const s of secs) {
      let shown = 0;
      for (const li of s.querySelectorAll('li')) {
        const ok = !words.length || words.every((w) => (li.dataset.n ||= norm(li.textContent)).includes(w));
        li.hidden = !ok; if (ok) shown++;
      }
      s.hidden = shown === 0; total += shown;
      const n = s.querySelector('.az-n'); if (n) n.textContent = shown;
    }
    bar.hidden = words.length > 0;
    none.hidden = total > 0;
  }, 120);
});
