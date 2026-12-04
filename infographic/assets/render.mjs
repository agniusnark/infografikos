// Variklio atvaizdavimas į PNG per Chrome fone, be lango. Jokių npm paketų, reikia tik Node 22+ ir Chrome.
//
//   node render.mjs [--dir <aplankas su engine.html ir data.json>] [--styles 1,2,3|all]
//                   [--out shots] [--scale 1] [--url engine.html]
//
// Aplankas aptarnaujamas vietiniu serveriu (engine.html naudoja fetch('data.json')).
// Chrome kelią galima nurodyti per CHROME_PATH.
// Po kiekvieno kadro tikrinama, ar kuris nors tekstas rodomas sisteminiu šriftu vietoj pasirinktojo
// (taip nutinka, kai pasirinktas šriftas neturi raidės, pvz. Ū). Tokie atvejai išvedami kaip ĮSPĖJIMAS.
import http from 'node:http';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawn } from 'node:child_process';

const args = process.argv.slice(2);
const opt = (name, def) => { const i = args.indexOf('--' + name); return i >= 0 ? args[i + 1] : def; };
const DIR = path.resolve(opt('dir', process.cwd()));
const OUT = path.resolve(opt('out', 'shots'));
const SCALE = Number(opt('scale', '1'));
const PAGE = opt('url', 'engine.html');
const STYLES = opt('styles', 'all');
const W = 1080, H = 1350;

function findChrome() {
  const cands = [process.env.CHROME_PATH,
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Chromium.app/Contents/MacOS/Chromium',
    '/usr/bin/google-chrome', '/usr/bin/google-chrome-stable', '/usr/bin/chromium', '/usr/bin/chromium-browser',
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe'].filter(Boolean);
  const hit = cands.find(p => fs.existsSync(p));
  if (!hit) throw new Error('Chrome nerastas. Nurodyk kelią: CHROME_PATH="/kelias/iki/chrome" node render.mjs ...');
  return hit;
}

const MIME = { '.html': 'text/html; charset=utf-8', '.json': 'application/json; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.svg': 'image/svg+xml' };
const server = http.createServer((req, res) => {
  const p = path.join(DIR, decodeURIComponent(new URL(req.url, 'http://x').pathname));
  if (!p.startsWith(DIR) || !fs.existsSync(p) || fs.statSync(p).isDirectory()) { res.writeHead(404); return res.end('nerasta'); }
  res.writeHead(200, { 'content-type': MIME[path.extname(p)] || 'application/octet-stream' });
  fs.createReadStream(p).pipe(res);
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const base = `http://127.0.0.1:${server.address().port}`;

const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'infografika-'));
const chrome = spawn(findChrome(), ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${profile}`,
  '--no-first-run', '--no-default-browser-check', '--disable-gpu', '--hide-scrollbars', 'about:blank'], { stdio: 'ignore' });

const sleep = ms => new Promise(r => setTimeout(r, ms));
let wsUrl = null;
for (let i = 0; i < 100 && !wsUrl; i++) {
  await sleep(100);
  try {
    const [port, , ] = fs.readFileSync(path.join(profile, 'DevToolsActivePort'), 'utf8').split('\n');
    const v = await (await fetch(`http://127.0.0.1:${port}/json/version`)).json();
    wsUrl = v.webSocketDebuggerUrl;
  } catch {}
}
if (!wsUrl) { chrome.kill(); server.close(); throw new Error('Chrome neatsakė per 10 s'); }

const ws = new WebSocket(wsUrl);
await new Promise((ok, no) => { ws.onopen = ok; ws.onerror = no; });
let id = 0; const waiting = new Map();
ws.onmessage = m => { const d = JSON.parse(m.data); if (d.id && waiting.has(d.id)) { const { ok, no } = waiting.get(d.id); waiting.delete(d.id); d.error ? no(new Error(d.error.message)) : ok(d.result); } };
const send = (method, params = {}, sessionId) => new Promise((ok, no) => { const i = ++id; waiting.set(i, { ok, no }); ws.send(JSON.stringify({ id: i, method, params, sessionId })); });

const { targetId } = await send('Target.createTarget', { url: 'about:blank' });
const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true });
const cdp = (m, p) => send(m, p, sessionId);
const evaluate = async expr => (await cdp('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true })).result.value;

await cdp('Page.enable'); await cdp('DOM.enable'); await cdp('CSS.enable');
await cdp('Emulation.setDeviceMetricsOverride', { width: W, height: 1500, deviceScaleFactor: SCALE, mobile: false });
fs.mkdirSync(OUT, { recursive: true });

const list = STYLES === 'all' ? Array.from({ length: 15 }, (_, i) => i + 1) : STYLES.split(',').map(Number);
let warnings = 0;
for (const s of list) {
  try {
    await cdp('Page.navigate', { url: `${base}/${PAGE}?s=${s}` });
    let ready = false;
    for (let i = 0; i < 100 && !ready; i++) { await sleep(150); ready = await evaluate(`document.body && document.body.dataset.ready==='1'`); }
    if (!ready) throw new Error('puslapis nebaigė piešti (ar yra data.json?)');
    await evaluate('document.fonts.ready.then(()=>true)');
    await sleep(400);

    // Šriftų patikra: ar kuris nors tekstas rodomas sisteminiu šriftu vietoj pasirinktojo
    const { root } = await cdp('DOM.getDocument', { depth: 0 });
    const { nodeIds } = await cdp('DOM.querySelectorAll', { nodeId: root.nodeId, selector: '#card h1, #card .dek, #card .bignum, #card .unit, #card .ftxt, #card svg text' });
    const bad = new Set();
    for (const nodeId of nodeIds) {
      try {
        const { fonts } = await cdp('CSS.getPlatformFontsForNode', { nodeId });
        for (const f of fonts) if (!f.isCustomFont && f.glyphCount > 0) {
          const { outerHTML } = await cdp('DOM.getOuterHTML', { nodeId });
          bad.add(`${f.familyName} (${f.glyphCount} raidžių) in „${outerHTML.replace(/<[^>]+>/g, '').slice(0, 50)}“`);
        }
      } catch {}
    }
    for (const b of bad) { warnings++; console.warn(`ĮSPĖJIMAS s${s}: sisteminis šriftas ${b}. Greičiausiai šriftas neturi raidės arba nepasikrovė.`); }

    const r = await evaluate(`(()=>{const b=document.getElementById('card').getBoundingClientRect();return {x:b.x,y:b.y,width:b.width,height:b.height}})()`);
    const { data } = await cdp('Page.captureScreenshot', { format: 'png', clip: { ...r, scale: 1 } });
    const file = path.join(OUT, `s${String(s).padStart(2, '0')}.png`);
    fs.writeFileSync(file, Buffer.from(data, 'base64'));
    console.log('paruošta', file, `${(fs.statSync(file).size / 1024).toFixed(0)} KB`);
  } catch (e) { console.error('KLAIDA', s, e.message); process.exitCode = 1; }
}
ws.close(); chrome.kill(); server.close();
try { fs.rmSync(profile, { recursive: true, force: true }); } catch {}
console.log(warnings ? `baigta, įspėjimų: ${warnings}` : 'baigta, šriftų įspėjimų nėra');
