// Surface Area to Volume Ratio Calculator
const N = (k, l, v, u, show) => ({ k, l, v, u, show });
const S = (k, l, v, s, show) => ({ k, l, v, s, show });
const calc = (fields, run, note) => ({ t: 'calc', fields, run, note });
const SAV = {
  cube: [['a', 'Edge length', 2]], sphere: [['r', 'Radius', 2]], cylinder: [['r', 'Radius', 2], ['h', 'Height', 5]], cone: [['r', 'Radius', 2], ['h', 'Height', 5]], cuboid: [['a', 'Length', 2], ['b', 'Width', 3], ['h', 'Height', 4]], hemisphere: [['r', 'Radius', 2]],
};
const savCalc = calc(
  [S('shape', 'Shape', 'cube', Object.keys(SAV).map((k) => [k, k[0].toUpperCase() + k.slice(1)])), N('a', 'Edge / length', 2, '', (v) => ['cube', 'cuboid'].includes(v.shape)), N('b', 'Width', 3, '', is_shape('cuboid')), N('r', 'Radius', 2, '', (v) => ['sphere', 'cylinder', 'cone', 'hemisphere'].includes(v.shape)), N('h', 'Height', 5, '', (v) => ['cylinder', 'cone', 'cuboid'].includes(v.shape))],
  (v) => {
    let A, V;
    const { a, b, r, h } = v;
    switch (v.shape) {
      case 'cube': A = 6 * a * a; V = a ** 3; break;
      case 'sphere': A = 4 * Math.PI * r * r; V = (4 / 3) * Math.PI * r ** 3; break;
      case 'cylinder': A = 2 * Math.PI * r * (r + h); V = Math.PI * r * r * h; break;
      case 'cone': A = Math.PI * r * (r + Math.hypot(r, h)); V = (Math.PI * r * r * h) / 3; break;
      case 'cuboid': A = 2 * (a * b + a * h + b * h); V = a * b * h; break;
      default: A = 3 * Math.PI * r * r; V = (2 / 3) * Math.PI * r ** 3;
    }
    return { rows: [['Surface area', A], ['Volume', V], ['SA : V ratio', A / V]] };
  },
);
function is_shape(s) { return (v) => v.shape === s; }


export default savCalc;
