// Mbps to Gbps Converter
const RATE = [['bps', 'bit/s', 1], ['kbps', 'Kbps', 1e3], ['mbps', 'Mbps', 1e6], ['gbps', 'Gbps', 1e9], ['tbps', 'Tbps', 1e12], ['kBs', 'KB/s', 8e3], ['MBs', 'MB/s', 8e6], ['GBs', 'GB/s', 8e9]];
const c = (units, from, to, extra = {}) => ({ t: 'conv', units, from, to, ...extra });


export default c(RATE, 'mbps', 'gbps', { note: 'Decimal prefixes: 1 Gbps = 1,000 Mbps; 1 byte = 8 bits.' });
