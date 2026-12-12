// "metastatic-prostate-cancer-prognosis-calculator": interactive part not included in this mirror.
import { notice } from './mini-core.js';
const root = document.getElementById('tool-root');
if (root) { let p = {}; try { p = JSON.parse(root.getAttribute('data-props') || '{}'); } catch (e) {} notice(root, p.permalink); }
