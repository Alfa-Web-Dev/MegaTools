// Grams per cc Calculator
const DENS = [['kgm3', 'kg/m³', 1], ['gcm3', 'g/cm³', 1000], ['gml', 'g/mL', 1000], ['kgl', 'kg/L', 1000], ['lbft3', 'lb/ft³', 16.01846337], ['lbin3', 'lb/in³', 27679.9047], ['lbgal', 'lb/gal (US)', 119.826427], ['ozin3', 'oz/in³', 1729.99404]];
const c = (units, from, to, extra = {}) => ({ t: 'conv', units, from, to, ...extra });


export default c(DENS, 'gcm3', 'kgm3', { value: 1 });
