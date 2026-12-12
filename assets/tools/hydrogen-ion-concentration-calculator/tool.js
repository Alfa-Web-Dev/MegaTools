export default {
  t: 'calc',
  fields: [
    { k: 'mode', l: 'You know', v: 'ph', s: [['ph', 'pH'], ['poh', 'pOH'], ['h', 'Hydrogen ion concentration [H⁺]'], ['oh', 'Hydroxide concentration [OH⁻]']] },
    { k: 'x', l: 'Value', v: 7 },
  ],
  run(v) {
    let ph;
    if (v.mode === 'ph') ph = v.x;
    else if (v.mode === 'poh') ph = 14 - v.x;
    else if (v.mode === 'h') ph = -Math.log10(v.x);
    else ph = 14 + Math.log10(v.x);
    if (!Number.isFinite(ph)) return { err: 'Enter a valid positive concentration (mol/L) or a pH value.' };
    const h = Math.pow(10, -ph);
    return { rows: [['pH', ph], ['pOH', 14 - ph], ['[H⁺]', h, 'mol/L'], ['[OH⁻]', Math.pow(10, ph - 14), 'mol/L'], ['Solution is', ph < 7 ? 'Acidic' : ph > 7 ? 'Basic' : 'Neutral']], note: 'At 25 °C: pH + pOH = 14.' };
  },
};
