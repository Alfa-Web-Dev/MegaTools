// Atomic Mass Calculator
const N = (k, l, v, u, show) => ({ k, l, v, u, show });
const calc = (fields, run, note) => ({ t: 'calc', fields, run, note });
const atomic = calc(
  [N('p', 'Protons (Z)', 6), N('n', 'Neutrons', 6)],
  (v) => {
    const mp = 1.00727646688, mn = 1.00866491595, me = 0.000548579909;
    const A = v.p + v.n;
    const u = v.p * mp + v.n * mn + v.p * me;
    return { rows: [['Mass number (A)', A], ['Sum of particle masses (neutral atom)', u, 'u'], ['Molar mass (approx.)', u, 'g/mol'], ['Mass', u * 1.66053906660e-27, 'kg']], note: 'Sum of proton, neutron and electron masses; real atomic masses are slightly lower because of nuclear binding energy (mass defect).' };
  },
);


export default atomic;
