import http from 'http'; import fs from 'fs'; import path from 'path';
const root = path.join(path.dirname(new URL(import.meta.url).pathname), 'dist');
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.txt': 'text/plain', '.xml': 'application/xml' };
http.createServer((q, r) => { let p = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (p.endsWith('/')) p += 'index.html'; if (!p.startsWith(root) || !fs.existsSync(p)) { r.statusCode = 404; return r.end('404'); } r.setHeader('Content-Type', types[path.extname(p)] || 'application/octet-stream'); r.end(fs.readFileSync(p)); }).listen(process.env.PORT || 8080, () => console.log('http://localhost:' + (process.env.PORT || 8080)));
