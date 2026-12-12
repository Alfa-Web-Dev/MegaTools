// Surface Area of a Rectangular Pyramid Calculator
const N = (k, l, v, u, show) => ({ k, l, v, u, show });
const calc = (fields, run, note) => ({ t: 'calc', fields, run, note });
const pyramid = calc(
  [N('l', 'Base length', 6), N('w', 'Base width', 4), N('h', 'Height', 5)],
  (v) => {
    const sl = Math.hypot(v.h, v.w / 2), sw = Math.hypot(v.h, v.l / 2);
    const lateral = v.l * sl + v.w * sw;
    return { rows: [['Base area', v.l * v.w], ['Slant height (on length sides)', sl], ['Slant height (on width sides)', sw], ['Lateral surface area', lateral], ['Total surface area', v.l * v.w + lateral], ['Volume', (v.l * v.w * v.h) / 3]] };
  },
);


export default pyramid;
