// Kruskal-Wallis Test Calculator
import { chiSqSf, mean, parseNums, sum } from '../../core/util.js';
const N = (k, l, v, u, show) => ({ k, l, v, u, show });
const A = (k, l, v, ph, show) => ({ k, l, v, ph, type: 'a', show });
const calc = (fields, run, note) => ({ t: 'calc', fields, run, note });
const kruskal = calc(
  [A('g', 'Groups — one per line, values separated by commas or spaces', '27, 2, 4, 18, 7, 9\n20, 8, 14, 36, 21, 22\n34, 31, 3, 23, 30, 6')],
  (v) => {
    const groups = v.g.split('\n').map(parseNums).filter((x) => x.length); const k = groups.length;
    if (k < 2) return { err: 'Enter at least two groups (one per line).' };
    const all = groups.flatMap((g, i) => g.map((x) => [x, i])).sort((a, b) => a[0] - b[0]); const n = all.length;
    const rank = new Array(n); let tie = 0;
    for (let i = 0; i < n;) { let j = i; while (j + 1 < n && all[j + 1][0] === all[i][0]) j++; const r = (i + j) / 2 + 1; for (let m = i; m <= j; m++) rank[m] = r; const t = j - i + 1; tie += t * t * t - t; i = j + 1; }
    const rs = new Array(k).fill(0); all.forEach((a, i) => (rs[a[1]] += rank[i]));
    let h = (12 / (n * (n + 1))) * sum(rs.map((r, i) => (r * r) / groups[i].length)) - 3 * (n + 1);
    const corr = 1 - tie / (n * n * n - n); if (corr <= 0) return { err: 'All values are identical.' }; h /= corr;
    const df = k - 1;
    return { rows: [['Groups (k)', k], ['Total observations (N)', n], ...rs.map((r, i) => [`Group ${i + 1}: n = ${groups[i].length}`, `rank sum ${r}, mean rank ${Number((r / groups[i].length).toFixed(3))}`]), ['H statistic (tie-corrected)', h], ['Degrees of freedom', df], ['p-value (chi-square approximation)', chiSqSf(h, df)], ['Conclusion at α = 0.05', chiSqSf(h, df) < 0.05 ? 'Significant difference between groups' : 'No significant difference']] };
  },
);

// ---- Matrices ----

export default kruskal;
