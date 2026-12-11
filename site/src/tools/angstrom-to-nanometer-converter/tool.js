// Angstrom to Nanometer Converter
const LEN = [['mm', 'Millimeter (mm)', 1e-3], ['cm', 'Centimeter (cm)', 1e-2], ['m', 'Meter (m)', 1], ['km', 'Kilometer (km)', 1e3], ['in', 'Inch (in)', 0.0254], ['ft', 'Foot (ft)', 0.3048], ['yd', 'Yard (yd)', 0.9144], ['mi', 'Mile (mi)', 1609.344], ['um', 'Micrometer / micron (µm)', 1e-6], ['nm', 'Nanometer (nm)', 1e-9], ['A', 'Angstrom (Å)', 1e-10], ['mil', 'Mil / thou (1/1000 in)', 2.54e-5]];
const c = (units, from, to, extra = {}) => ({ t: 'conv', units, from, to, ...extra });


export default c(LEN, 'A', 'nm', { note: '1 Å = 0.1 nm = 10⁻¹⁰ m.' });
