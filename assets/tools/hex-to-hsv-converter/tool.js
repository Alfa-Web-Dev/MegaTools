// Hex to HSV Converter
const c = (units, from, to, extra = {}) => ({ t: 'conv', units, from, to, ...extra });

const T = (k, l, v, ph, show) => ({ k, l, v, ph, type: 't', show });
const calc = (fields, run, note) => ({ t: 'calc', fields, run, note });
const hexHsv = calc(
  [T('h', 'Hex color', '#3b82f6', '#RRGGBB or #RGB')],
  (v) => {
    let s = String(v.h).trim().replace(/^#/, ''); if (/^[0-9a-f]{3}$/i.test(s)) s = s.split('').map((c) => c + c).join('');
    if (!/^[0-9a-f]{6}$/i.test(s)) return { err: 'Enter a valid hex color like #3b82f6.' };
    const r = parseInt(s.slice(0, 2), 16) / 255, g = parseInt(s.slice(2, 4), 16) / 255, b = parseInt(s.slice(4, 6), 16) / 255;
    const mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn;
    let h = 0; if (d) h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h = (h * 60 + 360) % 360;
    const sat = mx ? d / mx : 0;
    const sw = document.createElement('span'); sw.className = 'mt-sw'; sw.style.background = '#' + s;
    return { node: sw, rows: [['RGB', `${Math.round(r * 255)}, ${Math.round(g * 255)}, ${Math.round(b * 255)}`], ['Hue', Math.round(h * 100) / 100, '°'], ['Saturation', Math.round(sat * 10000) / 100, '%'], ['Value', Math.round(mx * 10000) / 100, '%'], ['HSV', `hsv(${Math.round(h)}, ${Math.round(sat * 100)}%, ${Math.round(mx * 100)}%)`]] };
  },
);

// ---- NATO ----
const NATO = { a: 'Alfa', b: 'Bravo', c: 'Charlie', d: 'Delta', e: 'Echo', f: 'Foxtrot', g: 'Golf', h: 'Hotel', i: 'India', j: 'Juliett', k: 'Kilo', l: 'Lima', m: 'Mike', n: 'November', o: 'Oscar', p: 'Papa', q: 'Quebec', r: 'Romeo', s: 'Sierra', t: 'Tango', u: 'Uniform', v: 'Victor', w: 'Whiskey', x: 'X-ray', y: 'Yankee', z: 'Zulu', 0: 'Zero', 1: 'One', 2: 'Two', 3: 'Three', 4: 'Four', 5: 'Five', 6: 'Six', 7: 'Seven', 8: 'Eight', 9: 'Niner' };

export default hexHsv;
