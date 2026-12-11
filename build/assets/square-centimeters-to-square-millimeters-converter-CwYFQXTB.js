// Tool runtime for "square-centimeters-to-square-millimeters-converter" (rewritten; original bundle was not part of the mirror).
import { mount } from './mini-core.js';
import { convSpecs as specs } from './mini-conv.js';
const root = document.getElementById('tool-root');
if (root) mount(root, specs['square-centimeters-to-square-millimeters-converter']);
