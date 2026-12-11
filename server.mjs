// 축구 입중계 스코어보드 로컬 서버 (무의존성 순수 Node.js + 방별 상태 저장 + PIN 보안 + SSE 실시간 동기화)
import http from 'node:http';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { createDefaultState } from './public/shared.js';
import { querySportsDb } from './api/sportsdb.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PUBLIC_DIR = path.join(__dirname, 'public');
const STATE_FILE = path.join(__dirname, 'rooms.json');
const PORT = Number(process.env.PORT || 3939);

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.json': 'application/json; charset=utf-8',
};

function sanitizeRoom(raw) {
  const s = String(raw || 'default').trim().replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 32);
  return s || 'default';
}

function hashPin(pin) {
  const p = String(pin || '').trim();
  if (!p) return '';
  return crypto.createHash('sha256').update(`fsb-v1:${p}`).digest('hex');
}

function loadRooms() {
  try {
    if (fs.existsSync(STATE_FILE)) {
      const parsed = JSON.parse(fs.readFileSync(STATE_FILE, 'utf8'));
      if (parsed && typeof parsed === 'object') return parsed;
    }
  } catch {}
  return {};
}

const rooms = loadRooms();
const roomClients = new Map(); // room -> Set<res>

function getRoomRecord(room) {
  if (!rooms[room] || !rooms[room].state) {
    rooms[room] = { state: createDefaultState(), pinHash: '' };
  }
  return rooms[room];
}

function persistRooms() {
  try {
    fs.writeFileSync(STATE_FILE, JSON.stringify(rooms, null, 2), 'utf8');
  } catch (err) {
    console.error('[저장 실패]', err.message);
  }
}

function broadcastRoom(room, record) {
  const set = roomClients.get(room);
  if (!set || !set.size) return;
  const payload = `data: ${JSON.stringify({
    room,
    state: record.state,
    hasPin: Boolean(record.pinHash),
    serverNow: Date.now(),
  })}\n\n`;
  for (const res of set) {
    try { res.write(payload); }
    catch { set.delete(res); }
  }
}

function getLanIps() {
  const out = [];
  for (const list of Object.values(os.networkInterfaces())) {
    for (const info of list || []) {
      if (info.family === 'IPv4' && !info.internal && !info.address.startsWith('169.254.')) {
        out.push(info.address);
      }
    }
  }
  return out;
}

function sendJson(res, status, obj) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
  res.end(JSON.stringify(obj));
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url || '/', `http://localhost:${PORT}`);
  const pathname = url.pathname;
  const room = sanitizeRoom(url.searchParams.get('room'));

  // SSE 실시간 스트림 (로컬 서버 전용)
  if (pathname === '/events' && req.method === 'GET') {
    const record = getRoomRecord(room);
    res.writeHead(200, {
      'Content-Type': 'text/event-stream; charset=utf-8',
      'Cache-Control': 'no-cache, no-transform',
      Connection: 'keep-alive',
    });
    res.write(`data: ${JSON.stringify({
      room,
      state: record.state,
      hasPin: Boolean(record.pinHash),
      serverNow: Date.now(),
    })}\n\n`);
    if (!roomClients.has(room)) roomClients.set(room, new Set());
    const set = roomClients.get(room);
    set.add(res);
    const keepAlive = setInterval(() => {
      try { res.write(': ping\n\n'); } catch { clearInterval(keepAlive); set.delete(res); }
    }, 20000);
    req.on('close', () => {
      clearInterval(keepAlive);
      set.delete(res);
    });
    return;
  }

  // TheSportsDB 프록시 (Vercel /api/sportsdb와 동일 규격)
  if (pathname === '/api/sportsdb' && req.method === 'GET') {
    const action = url.searchParams.get('action') || 'search';
    const param = action === 'league' ? url.searchParams.get('l') : url.searchParams.get('q');
    querySportsDb(action, param)
      .then(result => sendJson(res, result.ok ? 200 : 400, result))
      .catch(err => sendJson(res, 502, { ok: false, error: String(err?.message || err) }));
    return;
  }

  // 상태 조회 (Vercel API와 동일 규격)
  if (pathname === '/api/state' && req.method === 'GET') {
    const record = getRoomRecord(room);
    const since = Number(url.searchParams.get('since') || 0);
    if (since > 0 && record.state.updatedAt === since) {
      return sendJson(res, 200, {
        ok: true,
        room,
        unchanged: true,
        hasPin: Boolean(record.pinHash),
        storage: 'local',
        mode: 'local',
        serverNow: Date.now(),
      });
    }
    return sendJson(res, 200, {
      ok: true,
      room,
      state: record.state,
      hasPin: Boolean(record.pinHash),
      storage: 'local',
      mode: 'local',
      lanIps: getLanIps(),
      port: PORT,
      serverNow: Date.now(),
    });
  }

  // 상태 저장 & PIN 검증 (Vercel API와 동일 규격)
  if (pathname === '/api/state' && req.method === 'POST') {
    let raw = '';
    req.on('data', chunk => {
      raw += chunk;
      if (raw.length > 6 * 1024 * 1024) req.destroy();
    });
    req.on('end', () => {
      try {
        const body = raw ? JSON.parse(raw) : {};
        const record = getRoomRecord(room);
        const pin = String(req.headers['x-room-pin'] || body.pin || '').trim();

        if (body.action === 'verify') {
          const valid = !record.pinHash || hashPin(pin) === record.pinHash;
          return sendJson(res, valid ? 200 : 403, {
            ok: valid,
            hasPin: Boolean(record.pinHash),
            error: valid ? undefined : 'PIN_INVALID',
          });
        }

        if (record.pinHash && hashPin(pin) !== record.pinHash) {
          return sendJson(res, 403, { ok: false, hasPin: true, error: 'PIN_REQUIRED' });
        }

        if (body.action === 'set-pin') {
          const nextPin = String(body.newPin || '').trim();
          record.pinHash = nextPin ? hashPin(nextPin) : '';
          record.state.updatedAt = Date.now();
          persistRooms();
          broadcastRoom(room, record);
          return sendJson(res, 200, {
            ok: true,
            room,
            hasPin: Boolean(record.pinHash),
            storage: 'local',
            serverNow: Date.now(),
          });
        }

        const nextState = body.state || body;
        if (!nextState || !nextState.home || !nextState.away || !nextState.timer) {
          return sendJson(res, 400, { ok: false, error: 'INVALID_STATE' });
        }
        nextState.updatedAt = Date.now();
        record.state = nextState;
        persistRooms();
        broadcastRoom(room, record);
        return sendJson(res, 200, {
          ok: true,
          room,
          hasPin: Boolean(record.pinHash),
          storage: 'local',
          serverNow: Date.now(),
        });
      } catch (e) {
        return sendJson(res, 400, { ok: false, error: e.message });
      }
    });
    return;
  }

  let rel = pathname;
  if (rel === '/' || rel === '/control') rel = '/control.html';
  else if (rel === '/overlay') rel = '/overlay.html';

  const filePath = path.resolve(PUBLIC_DIR, '.' + rel);
  if (!filePath.startsWith(PUBLIC_DIR) || !fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Not Found');
    return;
  }

  const ext = path.extname(filePath).toLowerCase();
  res.writeHead(200, {
    'Content-Type': MIME[ext] || 'application/octet-stream',
    'Cache-Control': 'no-store',
  });
  fs.createReadStream(filePath).pipe(res);
});

server.listen(PORT, '0.0.0.0', () => {
  console.log('======================================================');
  console.log('  ⚽ 축구 입중계 스코어보드 서버가 실행되었습니다!');
  console.log('======================================================');
  console.log(`  📺 OBS 브라우저 소스 : http://localhost:${PORT}/overlay`);
  console.log(`  🎮 스트리머 리모컨   : http://localhost:${PORT}/control`);
  const ips = getLanIps();
  if (ips.length) {
    console.log(`  📱 스마트폰 리모컨   : http://${ips[0]}:${PORT}/control`);
  }
  console.log('  (이 창을 닫으면 스코어보드 서버가 종료됩니다)');
  console.log('======================================================');

  if (process.argv.includes('--open')) {
    const url = `http://localhost:${PORT}/control`;
    if (process.platform === 'win32') {
      spawn('cmd', ['/c', 'start', '', url], { detached: true, stdio: 'ignore' }).unref();
    } else if (process.platform === 'darwin') {
      spawn('open', [url], { detached: true, stdio: 'ignore' }).unref();
    } else {
      spawn('xdg-open', [url], { detached: true, stdio: 'ignore' }).unref();
    }
  }
});
