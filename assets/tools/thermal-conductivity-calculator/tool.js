// Thermal Conductivity Calculator
const N = (k, l, v, u, show) => ({ k, l, v, u, show });
const S = (k, l, v, s, show) => ({ k, l, v, s, show });
const calc = (fields, run, note) => ({ t: 'calc', fields, run, note });
const thermCond = calc(
  [S('mode', 'Solve for', 'q', [['q', 'Heat flow (Q)'], ['k', 'Thermal conductivity (k)'], ['dT', 'Temperature difference (ΔT)'], ['L', 'Thickness (L)']]), N('k', 'Thermal conductivity', 0.8, 'W/(m·K)', (v) => v.mode !== 'k'), N('A', 'Area', 10, 'm²'), N('dT', 'Temperature difference', 20, 'K', (v) => v.mode !== 'dT'), N('L', 'Thickness', 0.2, 'm', (v) => v.mode !== 'L'), N('q', 'Heat flow', 800, 'W', (v) => v.mode !== 'q')],
  (v) => {
    switch (v.mode) {
      case 'q': { const q = (v.k * v.A * v.dT) / v.L; return { rows: [['Heat flow', q, 'W'], ['Heat flux', q / v.A, 'W/m²']] }; }
      case 'k': return { rows: [['Thermal conductivity', (v.q * v.L) / (v.A * v.dT), 'W/(m·K)']] };
      case 'dT': return { rows: [['Temperature difference', (v.q * v.L) / (v.k * v.A), 'K']] };
      default: return { rows: [['Thickness', (v.k * v.A * v.dT) / v.q, 'm']] };
    }
  },
  "Fourier's law: Q = k A ΔT / L",
);


export default thermCond;
