// Tool runtime for "lbs-to-psi-converter" (rewritten; original bundle was not part of the mirror).
import { mount } from './mini-core.js';
import { convSpecs as specs } from './mini-conv.js';
const root = document.getElementById('tool-root');
if (root) mount(root, specs['lbs-to-psi-converter']);
