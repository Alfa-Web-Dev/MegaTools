// Battery Capacity Calculator
const N = (k, l, v, u, show) => ({ k, l, v, u, show });
const calc = (fields, run, note) => ({ t: 'calc', fields, run, note });
const battery = calc(
  [N('v', 'Battery voltage', 12, 'V'), N('i', 'Load current', 2, 'A'), N('h', 'Desired runtime', 10, 'hours'), N('dod', 'Usable depth of discharge', 80, '%')],
  (v) => {
    const ah = v.i * v.h;
    const need = ah / (v.dod / 100);
    return { rows: [['Energy needed', ah * v.v, 'Wh'], ['Capacity needed (at 100% DoD)', ah, 'Ah'], ['Battery capacity to buy', need, 'Ah'], ['Battery capacity to buy', (need * v.v) / 1000, 'kWh']], note: 'Ah = A × h, Wh = Ah × V. Divide by the depth of discharge to size the battery.' };
  },
);


export default battery;
