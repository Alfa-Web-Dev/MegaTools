// Crop Factor Calculator
const N = (k, l, v, u, show) => ({ k, l, v, u, show });
const calc = (fields, run, note) => ({ t: 'calc', fields, run, note });
const crop = calc(
  [N('w', 'Sensor width', 23.5, 'mm'), N('h', 'Sensor height', 15.6, 'mm'), N('f', 'Lens focal length', 50, 'mm'), N('n', 'Aperture (f-number)', 1.8)],
  (v) => {
    const d = Math.hypot(v.w, v.h);
    const k = Math.hypot(36, 24) / d;
    return { rows: [['Sensor diagonal', d, 'mm'], ['Crop factor', k], ['35 mm equivalent focal length', v.f * k, 'mm'], ['Equivalent f-stop (depth of field)', v.n * k]], note: 'Crop factor = full-frame diagonal (43.27 mm) ÷ sensor diagonal.' };
  },
);


export default crop;
