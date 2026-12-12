// Tool runtime for "process-capability-index-calculator" (rewritten; original bundle was not part of the mirror).
import { mount } from './mini-core.js';
import { calcSpecs as specs } from './mini-calc.js';
const root = document.getElementById('tool-root');
if (root) mount(root, specs['process-capability-index-calculator']);
