// Tool runtime for "square-inch-to-square-foot-converter" (rewritten; original bundle was not part of the mirror).
import { mount } from './mini-core.js';
import { convSpecs as specs } from './mini-conv.js';
const root = document.getElementById('tool-root');
if (root) mount(root, specs['square-inch-to-square-foot-converter']);
