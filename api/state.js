// Vercel Serverless API: 방(room)별 스코어보드 상태 저장/조회 + PIN 보안 + Upstash Redis(무료) 연동
import crypto from 'node:crypto';
import { createDefaultState } from '../public/shared.js';

const TTL_SECONDS = 60 * 60 * 24 * 30; // 30일 보관
const memStore = new Map();

function sanitizeRoom(raw) {
  const s = String(raw || 'default').trim().replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 32);
  return s || 'default';
}

function hashPin(pin) {
  const p = String(pin || '').trim();
  if (!p) return '';
  return crypto.createHash('sha256').update(`fsb-v1:${p}`).digest('hex');
}

function getRedisConfig() {
  const url = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL || '';
  const token = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN || '';
  return url && token ? { url: url.replace(/\/+$/, ''), token } : null;
}

async function redisCmd(cfg, cmdArgs) {
  const r = await fetch(cfg.url, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${cfg.token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(cmdArgs),
  });
  if (!r.ok) throw new Error(`Redis HTTP ${r.status}`);
  const data = await r.json();
  if (data.error) throw new Error(data.error);
  return data.result;
}

async function loadRoom(room) {
  const key = `fsb:room:${room}`;
  const cfg = getRedisConfig();
  if (cfg) {
    const raw = await redisCmd(cfg, ['GET', key]);
    if (raw) {
      try {
        const parsed = typeof raw === 'string' ? JSON.parse(raw) : raw;
        if (parsed && parsed.state) return { record: parsed, storage: 'redis' };
      } catch {}
    }
    return { record: { state: createDefaultState(), pinHash: '' }, storage: 'redis' };
  }
  const existing = memStore.get(key);
  if (existing) return { record: existing, storage: 'memory' };
  const fresh = { state: createDefaultState(), pinHash: '' };
  memStore.set(key, fresh);
  return { record: fresh, storage: 'memory' };
}

async function saveRoom(room, record) {
  const key = `fsb:room:${room}`;
  const cfg = getRedisConfig();
  if (cfg) {
    await redisCmd(cfg, ['SET', key, JSON.stringify(record), 'EX', String(TTL_SECONDS)]);
    return 'redis';
  }
  memStore.set(key, record);
  return 'memory';
}

function sendJson(res, status, obj) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(obj));
}

async function readBody(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  if (typeof req.body === 'string' && req.body) return JSON.parse(req.body);
  let raw = '';
  for await (const chunk of req) {
    raw += chunk;
    if (raw.length > 4 * 1024 * 1024) throw new Error('PAYLOAD_TOO_LARGE');
  }
  return raw ? JSON.parse(raw) : {};
}

export default async function handler(req, res) {
  try {
    const url = new URL(req.url || '/', 'http://localhost');
    const room = sanitizeRoom(url.searchParams.get('room'));
    const serverNow = Date.now();

    if (req.method === 'GET') {
      const { record, storage } = await loadRoom(room);
      const since = Number(url.searchParams.get('since') || 0);
      if (since > 0 && record.state.updatedAt === since) {
        return sendJson(res, 200, {
          ok: true,
          room,
          unchanged: true,
          hasPin: Boolean(record.pinHash),
          storage,
          mode: 'vercel',
          serverNow,
        });
      }
      return sendJson(res, 200, {
        ok: true,
        room,
        state: record.state,
        hasPin: Boolean(record.pinHash),
        storage,
        mode: 'vercel',
        serverNow,
      });
    }

    if (req.method === 'POST') {
      const body = await readBody(req);
      const { record } = await loadRoom(room);
      const pin = String(req.headers['x-room-pin'] || body.pin || '').trim();

      // PIN 확인 전용 요청
      if (body.action === 'verify') {
        const valid = !record.pinHash || hashPin(pin) === record.pinHash;
        return sendJson(res, valid ? 200 : 403, {
          ok: valid,
          hasPin: Boolean(record.pinHash),
          error: valid ? undefined : 'PIN_INVALID',
        });
      }

      // 기존 PIN이 설정되어 있다면 검증 필수
      if (record.pinHash && hashPin(pin) !== record.pinHash) {
        return sendJson(res, 403, {
          ok: false,
          hasPin: true,
          error: 'PIN_REQUIRED',
        });
      }

      // PIN 설정/변경 요청
      if (body.action === 'set-pin') {
        const nextPin = String(body.newPin || '').trim();
        record.pinHash = nextPin ? hashPin(nextPin) : '';
        record.state.updatedAt = serverNow;
        const storage = await saveRoom(room, record);
        return sendJson(res, 200, {
          ok: true,
          room,
          hasPin: Boolean(record.pinHash),
          storage,
          serverNow,
        });
      }

      const nextState = body.state || body;
      if (!nextState || !nextState.home || !nextState.away || !nextState.timer) {
        return sendJson(res, 400, { ok: false, error: 'INVALID_STATE' });
      }
      nextState.updatedAt = serverNow;
      record.state = nextState;
      const storage = await saveRoom(room, record);
      return sendJson(res, 200, {
        ok: true,
        room,
        hasPin: Boolean(record.pinHash),
        storage,
        serverNow,
      });
    }

    return sendJson(res, 405, { ok: false, error: 'METHOD_NOT_ALLOWED' });
  } catch (err) {
    return sendJson(res, 500, { ok: false, error: String(err?.message || err) });
  }
}
