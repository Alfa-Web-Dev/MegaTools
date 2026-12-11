// Tool runtime for "50-30-20-rule-budget-calculator" (rewritten; original bundle was not part of the mirror).
import { mount } from './mini-core.js';
import { calc2Specs as specs } from './mini-calc2.js';
const root = document.getElementById('tool-root');
if (root) mount(root, specs['50-30-20-rule-budget-calculator']);
