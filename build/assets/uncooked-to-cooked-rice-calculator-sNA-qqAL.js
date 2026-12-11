// Tool runtime for "uncooked-to-cooked-rice-calculator" (rewritten; original bundle was not part of the mirror).
import { mount } from './mini-core.js';
import { calc2Specs as specs } from './mini-calc2.js';
const root = document.getElementById('tool-root');
if (root) mount(root, specs['uncooked-to-cooked-rice-calculator']);
