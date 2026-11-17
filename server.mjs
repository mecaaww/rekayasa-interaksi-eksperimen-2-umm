import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { readFile } from 'node:fs/promises';

const root = path.resolve(fileURLToPath(new URL('./dist/', import.meta.url)));
const port = Number(process.env.PORT || 4174);
const mime = {'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.svg':'image/svg+xml'};
http.createServer(async (request,response) => {
  try {
    const pathname = decodeURIComponent(new URL(request.url,'http://localhost').pathname);
    const target = path.resolve(root,'.'+(pathname==='/'?'/index.html':pathname));
    if (!target.startsWith(root+path.sep)) { response.writeHead(403).end('Forbidden'); return; }
    const body = await readFile(target);
    response.writeHead(200,{'Content-Type':(mime[path.extname(target)]||'application/octet-stream')+'; charset=utf-8','Cache-Control':'no-store'}).end(body);
  } catch { response.writeHead(404).end('Not found'); }
}).listen(port,'127.0.0.1',()=>console.log(`Local: http://127.0.0.1:${port}`));
