// Venn Diagram Calculator
const A = (k, l, v, ph, show) => ({ k, l, v, ph, type: 'a', show });
const calc = (fields, run, note) => ({ t: 'calc', fields, run, note });
const venn = calc(
  [A('a', 'Set A (comma separated)', '1, 2, 3, 4, 5'), A('b', 'Set B (comma separated)', '4, 5, 6, 7'), A('u', 'Universal set (optional)', '1, 2, 3, 4, 5, 6, 7, 8, 9, 10')],
  (v) => {
    const p = (s) => [...new Set(String(s).split(/[,;\n]+/).map((x) => x.trim()).filter(Boolean))]; const A_ = p(v.a), B = p(v.b), U = p(v.u);
    const a = new Set(A_), b = new Set(B); const u = new Set([...A_, ...B, ...U]);
    const L = (s) => (s.length ? `{${s.join(', ')}}` : '∅');
    const un = [...u].filter((x) => a.has(x) || b.has(x));
    return { rows: [['A ∪ B (union)', L(un)], ['A ∩ B (intersection)', L(A_.filter((x) => b.has(x)))], ['A − B', L(A_.filter((x) => !b.has(x)))], ['B − A', L(B.filter((x) => !a.has(x)))], ['A △ B (symmetric difference)', L(un.filter((x) => a.has(x) !== b.has(x)))], ['A′ (complement of A)', L([...u].filter((x) => !a.has(x)))], ['B′ (complement of B)', L([...u].filter((x) => !b.has(x)))], ['|A|, |B|, |A ∪ B|, |A ∩ B|', `${A_.length}, ${B.length}, ${un.length}, ${A_.filter((x) => b.has(x)).length}`]] };
  },
);


export default venn;
