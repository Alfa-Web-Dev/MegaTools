// "Request a tool" form. A static site has no server, so the form posts to a form service
// (set "requestEndpoint" in config.json, e.g. a Formspree or Web3Forms URL), or opens the visitor's email app
// if only "contactEmail" is set. With neither set it offers the public GitHub issue form as a fallback.
const f = document.getElementById('req');
const msg = document.getElementById('req-msg');
const say = (t, ok) => { msg.hidden = false; msg.textContent = t; msg.className = 'req-msg ' + (ok ? 'ok' : 'err'); };
f.addEventListener('submit', async (e) => {
  e.preventDefault();
  const d = Object.fromEntries(new FormData(f));
  if (d.website) return; // spam trap
  if (!d.details || d.details.trim().length < 5) { say('Please write a few words about what you need.', false); return; }
  const { endpoint, email, github } = f.dataset;
  const text = `${d.type}\nTool/page: ${d.tool || '-'}\n\n${d.details}\n\nReply to: ${d.email || '-'}`;
  const btn = f.querySelector('button'); btn.disabled = true;
  try {
    if (endpoint) {
      const r = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ type: d.type, tool: d.tool, message: d.details, email: d.email, _subject: 'MegaTools: ' + d.type }) });
      if (!r.ok) throw new Error('bad');
      f.reset(); say('Thank you! Your request was sent.', true);
    } else if (email) {
      location.href = 'mailto:' + email + '?subject=' + encodeURIComponent('MegaTools: ' + d.type) + '&body=' + encodeURIComponent(text);
      say('Your email app should open. Press send there to finish.', true);
    } else {
      msg.hidden = false; msg.className = 'req-msg err';
      msg.innerHTML = 'The request form is not connected yet. You can <a href="' + github + '" rel="noopener">send it on GitHub</a> for now.';
    }
  } catch (err) { say('Sorry, that did not send. Please try again in a moment.', false); }
  btn.disabled = false;
});
