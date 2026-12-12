// Tool runtime for "polynomial-division-calculator" (rewritten; original bundle was not part of the mirror).
import { mount } from './mini-core.js';
import { miscSpecs as specs } from './mini-misc.js';
const root = document.getElementById('tool-root');
if (root) mount(root, specs['polynomial-division-calculator']);
