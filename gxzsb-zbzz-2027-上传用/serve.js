/* 本地静态服务器：双击「启动.bat」时运行，浏览器访问 http://127.0.0.1:8123/ */
const http = require('http');
const fs = require('fs');
const path = require('path');

const ROOT = __dirname;
let PORT = 8123;
const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.pdf': 'application/pdf'
};

function serve(port) {
  const server = http.createServer((req, res) => {
    let p = decodeURIComponent(req.url.split('?')[0]);
    if (p === '/' || p === '') p = '/index.html';
    const file = path.join(ROOT, p);
    if (!file.startsWith(ROOT)) { res.writeHead(403); res.end('403'); return; }
    fs.readFile(file, (err, buf) => {
      if (err) { res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' }); res.end('404 Not Found: ' + p); return; }
      res.writeHead(200, {
        'Content-Type': MIME[path.extname(file).toLowerCase()] || 'application/octet-stream',
        'Content-Length': buf.length,
        'Cache-Control': 'no-cache'
      });
      res.end(buf);
    });
  });
  server.on('error', (e) => {
    if (e.code === 'EADDRINUSE' && port < 8150) { serve(port + 1); return; }
    console.error('server error: ' + e.message);
    process.exit(1);
  });
  server.listen(port, '0.0.0.0', () => {
    console.log('');
    console.log('  广西专升本刷题站（装备制造大类）已启动');
    console.log('');
    console.log('  本机访问：  http://127.0.0.1:' + port + '/');
    const nets = require('os').networkInterfaces();
    Object.keys(nets).forEach((name) => {
      (nets[name] || []).forEach((n) => {
        if (n.family === 'IPv4' && !n.internal) {
          console.log('  局域网访问：http://' + n.address + ':' + port + '/   (' + name + ')');
        }
      });
    });
    console.log('');
    console.log('  其他人用「局域网访问」那条地址打开（同一 Wi-Fi / 同一网段）。');
    console.log('  首次可能弹 Windows 防火墙提示，勾选「专用网络」并允许。');
    console.log('  保持本窗口开着；关闭窗口即停止服务。');
    console.log('');
  });
}

serve(PORT);
