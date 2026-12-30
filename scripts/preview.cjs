const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const types = {'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.webp':'image/webp','.woff2':'font/woff2'};
http.createServer((req,res)=>{
 let url;
 try { url=decodeURIComponent(new URL(req.url,'http://localhost').pathname); } catch {res.writeHead(400).end();return;}
 if(url==='/'){res.writeHead(302,{Location:'/portfolio/'}).end();return;}
 if(!url.startsWith('/portfolio/')){res.writeHead(404).end();return;}
 const file=path.resolve(root,'.'+url.slice('/portfolio'.length)+(url.endsWith('/')?'index.html':''));
 if(!file.startsWith(root+path.sep) || file.includes('/.git/')){res.writeHead(403).end();return;}
 fs.readFile(file,(err,data)=>{if(err){res.writeHead(404).end('Not found');return;}res.writeHead(200,{'Content-Type':types[path.extname(file)]||'application/octet-stream','Cache-Control':'no-store'}).end(data);});
}).listen(4173,'127.0.0.1',()=>console.log('Portfolio preview: http://127.0.0.1:4173/portfolio/'));
