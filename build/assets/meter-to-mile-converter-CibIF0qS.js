// Tool runtime for "meter-to-mile-converter" (rewritten; original bundle was not part of the mirror).
import { mount } from './mini-core.js';
import { convSpecs as specs } from './mini-conv.js';
const root = document.getElementById('tool-root');
if (root) mount(root, specs['meter-to-mile-converter']);
