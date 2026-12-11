// TheSportsDB 무료 API 프록시 (Vercel Serverless + Upstash Redis 7일 캐싱 + 한글 팀명 자동 매핑)
import { translateTeamQuery, normalizeSportsDbTeam } from '../public/shared.js';

const CACHE_TTL = 60 * 60 * 24 * 7; // 7일 캐시
const memCache = new Map();

function getRedisConfig() {
  const url = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL || '';
  const token = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN || '';
  return url && token ? { url: url.replace(/\/+$/, ''), token } : null;
}

async function cacheGet(key) {
  const cfg = getRedisConfig();
  if (cfg) {
    try {
      const r = await fetch(cfg.url, {
        method: 'POST',
        headers: { Authorization: `Bearer ${cfg.token}`, 'Content-Type': 'application/json' },
        body: JSON.stringify(['GET', key]),
      });
      if (r.ok) {
        const d = await r.json();
        if (d.result) return JSON.parse(d.result);
      }
    } catch {}
  }
  const hit = memCache.get(key);
  if (hit && Date.now() - hit.ts < CACHE_TTL * 1000) return hit.val;
  return null;
}

async function cacheSet(key, val) {
  memCache.set(key, { ts: Date.now(), val });
  const cfg = getRedisConfig();
  if (cfg) {
    try {
      await fetch(cfg.url, {
        method: 'POST',
        headers: { Authorization: `Bearer ${cfg.token}`, 'Content-Type': 'application/json' },
        body: JSON.stringify(['SET', key, JSON.stringify(val), 'EX', String(CACHE_TTL)]),
      });
    } catch {}
  }
}

async function fetchJsonWithTimeout(url, ms = 6000) {
  const ac = new AbortController();
  const timer = setTimeout(() => ac.abort(), ms);
  try {
    const r = await fetch(url, {
      signal: ac.signal,
      headers: {
        Accept: 'application/json',
        'User-Agent': 'Mozilla/5.0 (compatible; FootballScoreboard/1.0)',
      },
    });
    if (!r.ok) throw new Error(`TheSportsDB HTTP ${r.status}`);
    return await r.json();
  } finally {
    clearTimeout(timer);
  }
}

export async function querySportsDb(action, param) {
  const apiKey = process.env.THESPORTSDB_API_KEY || '123';
  const base = `https://www.thesportsdb.com/api/v1/json/${encodeURIComponent(apiKey)}`;

  if (action === 'search') {
    const q = translateTeamQuery(param);
    if (!q) return { ok: true, query: '', teams: [] };
    const ck = `fsb:tsdb:search:${q.toLowerCase()}`;
    const cached = await cacheGet(ck);
    if (cached && cached.length) return { ok: true, query: q, teams: cached, cached: true };

    const j = await fetchJsonWithTimeout(`${base}/searchteams.php?t=${encodeURIComponent(q)}`);
    const rawList = Array.isArray(j.teams) ? j.teams : [];
    const teams = rawList
      .filter(t => String(t.strSport || '').toLowerCase() === 'soccer')
      .map(normalizeSportsDbTeam)
      .slice(0, 20);
    if (teams.length) await cacheSet(ck, teams);
    return { ok: true, query: q, teams };
  }

  if (action === 'league') {
    const league = String(param || '').trim();
    if (!league) return { ok: true, league: '', teams: [] };
    const ck = `fsb:tsdb:league:${league.toLowerCase()}`;
    const cached = await cacheGet(ck);
    if (cached && cached.length) return { ok: true, league, teams: cached, cached: true };

    const j = await fetchJsonWithTimeout(`${base}/search_all_teams.php?l=${encodeURIComponent(league)}`);
    const rawList = Array.isArray(j.teams) ? j.teams : [];
    const teams = rawList
      .filter(t => !t.strSport || String(t.strSport).toLowerCase() === 'soccer')
      .map(normalizeSportsDbTeam);
    if (teams.length) await cacheSet(ck, teams);
    return { ok: true, league, teams };
  }

  return { ok: false, error: 'UNKNOWN_ACTION' };
}

export default async function handler(req, res) {
  try {
    const url = new URL(req.url || '/', 'http://localhost');
    const action = url.searchParams.get('action') || 'search';
    const param = action === 'league' ? url.searchParams.get('l') : url.searchParams.get('q');
    const result = await querySportsDb(action, param);
    res.statusCode = result.ok ? 200 : 400;
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.setHeader('Cache-Control', 'public, max-age=300');
    res.end(JSON.stringify(result));
  } catch (err) {
    res.statusCode = 502;
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.end(JSON.stringify({ ok: false, error: String(err?.message || err) }));
  }
}
