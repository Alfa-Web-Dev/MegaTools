// RPM Calculator
const N = (k, l, v, u, show) => ({ k, l, v, u, show });
const S = (k, l, v, s, show) => ({ k, l, v, s, show });
const calc = (fields, run, note) => ({ t: 'calc', fields, run, note });
const rpmCalc = calc(
  [S('mode', 'Solve for', 'rpm', [['rpm', 'Engine RPM'], ['mph', 'Vehicle speed'], ['ratio', 'Total gear ratio'], ['tire', 'Tire diameter']]), N('rpm', 'Engine RPM', 3000, '', (v) => v.mode !== 'rpm'), N('mph', 'Vehicle speed', 60, 'mph', (v) => v.mode !== 'mph'), N('ratio', 'Total gear ratio (trans × axle)', 3.42, '', (v) => v.mode !== 'ratio'), N('tire', 'Tire diameter', 26, 'in', (v) => v.mode !== 'tire')],
  (v) => {
    const k = 5280 * 12 / (60 * Math.PI); // 336.13
    switch (v.mode) {
      case 'rpm': return { rows: [['Engine RPM', (v.mph * v.ratio * k) / v.tire]] };
      case 'mph': return { rows: [['Vehicle speed', (v.rpm * v.tire) / (v.ratio * k), 'mph'], ['Vehicle speed', ((v.rpm * v.tire) / (v.ratio * k)) * 1.609344, 'km/h']] };
      case 'ratio': return { rows: [['Total gear ratio', (v.rpm * v.tire) / (v.mph * k)]] };
      default: return { rows: [['Tire diameter', (v.mph * v.ratio * k) / v.rpm, 'in']] };
    }
  },
  'RPM = mph × gear ratio × 336.1 / tire diameter (in)',
);


export default rpmCalc;
