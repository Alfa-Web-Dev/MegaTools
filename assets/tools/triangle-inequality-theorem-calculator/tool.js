// Triangle Inequality Theorem Calculator
const N = (k, l, v, u, show) => ({ k, l, v, u, show });
const calc = (fields, run, note) => ({ t: 'calc', fields, run, note });
const triIneq = calc(
  [N('a', 'Side a', 3), N('b', 'Side b', 4), N('c', 'Side c', 5)],
  (v) => {
    const [a, b, c] = [v.a, v.b, v.c]; if ([a, b, c].some((x) => !(x > 0))) return { err: 'Sides must be positive.' };
    const ok = a + b > c && a + c > b && b + c > a;
    const rows = [['a + b > c', `${a + b} > ${c}: ${a + b > c ? 'true' : 'false'}`], ['a + c > b', `${a + c} > ${b}: ${a + c > b ? 'true' : 'false'}`], ['b + c > a', `${b + c} > ${a}: ${b + c > a ? 'true' : 'false'}`], ['Valid triangle?', ok ? 'Yes' : 'No']];
    if (ok) { const p = a + b + c, s = p / 2; const [x, y, z] = [a, b, c].sort((m, n) => m - n); const eq = Math.abs(x * x + y * y - z * z) < 1e-9 * z * z; rows.push(['Perimeter', p], ['Area (Heron)', Math.sqrt(s * (s - a) * (s - b) * (s - c))], ['Type by sides', a === b && b === c ? 'Equilateral' : a === b || b === c || a === c ? 'Isosceles' : 'Scalene'], ['Type by angles', eq ? 'Right' : x * x + y * y < z * z ? 'Obtuse' : 'Acute']); }
    return { rows };
  },
);


export default triIneq;
