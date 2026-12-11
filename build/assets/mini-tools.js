// Loader for tools whose original bundle is not part of this mirror.
import { mount, notice } from './mini-core.js';
import { convSpecs, ALIASES } from './mini-conv.js';
import { calcSpecs } from './mini-calc.js';
import { calc2Specs } from './mini-calc2.js';
import { miscSpecs } from './mini-misc.js';

const specs = { ...convSpecs, ...calcSpecs, ...calc2Specs, ...miscSpecs };

export function run() {
  const root = document.getElementById('tool-root');
  if (!root) return;
  let props = {};
  try { props = JSON.parse(root.getAttribute('data-props') || '{}'); } catch (e) { /* ignore */ }
  const folder = location.pathname.split('/').filter(Boolean).pop() || '';
  const slug = decodeURIComponent(folder.replace(/\.html$/, ''));
  const spec = specs[slug] || specs[ALIASES?.[slug]] || specs[props.slug] || specs[ALIASES?.[props.slug]];
  if (spec) {
    try { mount(root, spec); return; } catch (e) { console.error(e); }
  }
  notice(root, props.permalink);
}
run();
