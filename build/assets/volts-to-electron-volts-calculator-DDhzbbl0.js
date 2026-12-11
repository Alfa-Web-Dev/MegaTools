// Tool runtime for "volts-to-electron-volts-calculator" (rewritten; original bundle was not part of the mirror).
import { mount } from './mini-core.js';
import { calcSpecs as specs } from './mini-calc.js';
const root = document.getElementById('tool-root');
if (root) mount(root, specs['volts-to-electron-volts-calculator']);
