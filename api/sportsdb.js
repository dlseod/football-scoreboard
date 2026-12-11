// TheSportsDB 무료 API 프록시 (Vercel Serverless + Upstash Redis 7일 캐싱 + 한글 팀명 자동 매핑)

const CACHE_TTL = 60 * 60 * 24 * 7; // 7일 캐시
const memCache = new Map();

// 자주 검색하는 한글 팀명 <-> TheSportsDB 영어 팀명 양방향 매핑
const KO_TO_EN = [
  ['리버풀', 'Liverpool'],
  ['첼시', 'Chelsea'],
  ['아스날', 'Arsenal'],
  ['아스널', 'Arsenal'],
  ['맨시티', 'Manchester City'],
  ['맨체스터 시티', 'Manchester City'],
  ['맨유', 'Manchester United'],
  ['맨체스터 유나이티드', 'Manchester United'],
  ['토트넘', 'Tottenham Hotspur'],
  ['뉴캐슬', 'Newcastle United'],
  ['아스톤 빌라', 'Aston Villa'],
  ['빌라', 'Aston Villa'],
  ['브라이튼', 'Brighton'],
  ['웨스트햄', 'West Ham'],
  ['울버햄튼', 'Wolverhampton'],
  ['울브스', 'Wolverhampton'],
  ['브렌트포드', 'Brentford'],
  ['크리스탈 팰리스', 'Crystal Palace'],
  ['팰리스', 'Crystal Palace'],
  ['풀럼', 'Fulham'],
  ['에버턴', 'Everton'],
  ['에버튼', 'Everton'],
  ['노팅엄', 'Nottingham Forest'],
  ['본머스', 'Bournemouth'],
  ['레스터', 'Leicester City'],
  ['입스위치', 'Ipswich Town'],
  ['사우샘프턴', 'Southampton'],
  ['리즈', 'Leeds United'],
  ['선덜랜드', 'Sunderland'],
  ['번리', 'Burnley'],
  ['레알', 'Real Madrid'],
  ['레알 마드리드', 'Real Madrid'],
  ['바르셀로나', 'Barcelona'],
  ['바르사', 'Barcelona'],
  ['아틀레티코', 'Atletico Madrid'],
  ['AT 마드리드', 'Atletico Madrid'],
  ['세비야', 'Sevilla'],
  ['발렌시아', 'Valencia'],
  ['비야레알', 'Villarreal'],
  ['레알 소시에다드', 'Real Sociedad'],
  ['소시에다드', 'Real Sociedad'],
  ['빌바오', 'Athletic Bilbao'],
  ['지로나', 'Girona'],
  ['베티스', 'Real Betis'],
  ['바이에른', 'Bayern Munich'],
  ['뮌헨', 'Bayern Munich'],
  ['바이에른 뮌헨', 'Bayern Munich'],
  ['도르트문트', 'Borussia Dortmund'],
  ['레버쿠젠', 'Bayer Leverkusen'],
  ['라이프치히', 'RB Leipzig'],
  ['프랑크푸르트', 'Eintracht Frankfurt'],
  ['슈투트가르트', 'Stuttgart'],
  ['마인츠', 'Mainz'],
  ['볼프스부르크', 'Wolfsburg'],
  ['파리', 'Paris SG'],
  ['파리 생제르맹', 'Paris SG'],
  ['PSG', 'Paris SG'],
  ['마르세유', 'Marseille'],
  ['모나코', 'Monaco'],
  ['리옹', 'Lyon'],
  ['릴', 'Lille'],
  ['인터 밀란', 'Inter Milan'],
  ['인테르', 'Inter Milan'],
  ['AC 밀란', 'AC Milan'],
  ['밀란', 'AC Milan'],
  ['유벤투스', 'Juventus'],
  ['나폴리', 'Napoli'],
  ['로마', 'AS Roma'],
  ['라치오', 'Lazio'],
  ['아탈란타', 'Atalanta'],
  ['피오렌티나', 'Fiorentina'],
  ['볼로냐', 'Bologna'],
  ['아약스', 'Ajax'],
  ['페예노르트', 'Feyenoord'],
  ['PSV', 'PSV'],
  ['벤피카', 'Benfica'],
  ['포르투', 'FC Porto'],
  ['스포르팅', 'Sporting CP'],
  ['셀틱', 'Celtic'],
  ['레인저스', 'Rangers'],
  ['갈라타사라이', 'Galatasaray'],
  ['페네르바체', 'Fenerbahce'],
  ['인터 마이애미', 'Inter Miami'],
  ['LAFC', 'Los Angeles FC'],
  ['알힐랄', 'Al Hilal'],
  ['알나스르', 'Al Nassr'],
  ['울산', 'Ulsan'],
  ['서울', 'FC Seoul'],
  ['전북', 'Jeonbuk'],
  ['포항', 'Pohang'],
  ['강원', 'Gangwon'],
  ['수원', 'Suwon'],
  ['인천', 'Incheon'],
  ['대전', 'Daejeon'],
  ['광주', 'Gwangju'],
  ['대구', 'Daegu'],
  ['제주', 'Jeju'],
  ['대한민국', 'South Korea'],
  ['한국', 'South Korea'],
  ['잉글랜드', 'England'],
  ['일본', 'Japan'],
  ['프랑스', 'France'],
  ['스페인', 'Spain'],
  ['독일', 'Germany'],
  ['브라질', 'Brazil'],
  ['아르헨티나', 'Argentina'],
  ['포르투갈', 'Portugal'],
  ['이탈리아', 'Italy'],
  ['네덜란드', 'Netherlands'],
  ['벨기에', 'Belgium'],
  ['크로아티아', 'Croatia'],
  ['우루과이', 'Uruguay'],
  ['미국', 'USA'],
];

const EN_TO_KO = new Map();
for (const [ko, en] of KO_TO_EN) {
  const key = en.toLowerCase();
  if (!EN_TO_KO.has(key)) EN_TO_KO.set(key, ko);
}

export const SUPPORTED_LEAGUES = [
  { id: 'English Premier League', label: '프리미어리그 (EPL)', tag: 'EPL' },
  { id: 'Spanish La Liga', label: '라리가 (La Liga)', tag: 'LaLiga' },
  { id: 'German Bundesliga', label: '분데스리가 (Bundesliga)', tag: 'Bundesliga' },
  { id: 'Italian Serie A', label: '세리에A (Serie A)', tag: 'Serie A' },
  { id: 'French Ligue 1', label: '리그1 (Ligue 1)', tag: 'Ligue 1' },
  { id: 'Dutch Eredivisie', label: '에레디비시 (Eredivisie)', tag: 'Eredivisie' },
  { id: 'Portuguese Primeira Liga', label: '프리메이라리가', tag: 'Liga PT' },
  { id: 'Scottish Premier League', label: '스코틀랜드 프리미어십', tag: 'SPL' },
  { id: 'American Major League Soccer', label: 'MLS (미국)', tag: 'MLS' },
  { id: 'South Korean K League 1', label: 'K리그 1', tag: 'K LEAGUE' },
  { id: 'Saudi-Arabian Pro League', label: '사우디 프로리그', tag: 'SPL' },
];

function translateQuery(raw) {
  const q = String(raw || '').trim();
  if (!q) return '';
  const low = q.toLowerCase();
  // 정확 일치 우선
  for (const [ko, en] of KO_TO_EN) {
    if (ko.toLowerCase() === low) return en;
  }
  // 부분 일치
  for (const [ko, en] of KO_TO_EN) {
    if (ko.includes(q) || q.includes(ko)) return en;
  }
  return q;
}

function koNameFor(enName) {
  const low = String(enName || '').trim().toLowerCase();
  if (EN_TO_KO.has(low)) return EN_TO_KO.get(low);
  for (const [enKey, ko] of EN_TO_KO.entries()) {
    if (low.includes(enKey) || enKey.includes(low)) return ko;
  }
  return String(enName || '').trim();
}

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

function normalizeColor(c, fallback) {
  const s = String(c || '').trim();
  return /^#[0-9a-fA-F]{6}$/.test(s) ? s : fallback;
}

function normalizeTeam(t) {
  const enName = String(t.strTeam || '').trim();
  return {
    id: String(t.idTeam || enName),
    name: koNameFor(enName),
    enName,
    short: String(t.strTeamShort || enName.slice(0, 3)).trim().toUpperCase().slice(0, 4),
    league: String(t.strLeague || '').trim(),
    country: String(t.strCountry || '').trim(),
    badge: String(t.strBadge || t.strTeamBadge || '').trim(),
    color: normalizeColor(t.strColour1, '#1E293B'),
    sub: normalizeColor(t.strColour2, '#FFFFFF'),
  };
}

export async function querySportsDb(action, param) {
  const apiKey = process.env.THESPORTSDB_API_KEY || '123';
  const base = `https://www.thesportsdb.com/api/v1/json/${encodeURIComponent(apiKey)}`;

  if (action === 'leagues') {
    return { ok: true, leagues: SUPPORTED_LEAGUES };
  }

  if (action === 'search') {
    const q = translateQuery(param);
    if (!q) return { ok: true, query: '', teams: [] };
    const ck = `fsb:tsdb:search:${q.toLowerCase()}`;
    const cached = await cacheGet(ck);
    if (cached) return { ok: true, query: q, teams: cached, cached: true };

    const r = await fetch(`${base}/searchteams.php?t=${encodeURIComponent(q)}`);
    if (!r.ok) throw new Error(`TheSportsDB HTTP ${r.status}`);
    const j = await r.json();
    const rawList = Array.isArray(j.teams) ? j.teams : [];
    const teams = rawList
      .filter(t => String(t.strSport || '').toLowerCase() === 'soccer')
      .map(normalizeTeam)
      .slice(0, 20);
    await cacheSet(ck, teams);
    return { ok: true, query: q, teams };
  }

  if (action === 'league') {
    const league = String(param || '').trim();
    if (!league) return { ok: true, league: '', teams: [] };
    const ck = `fsb:tsdb:league:${league.toLowerCase()}`;
    const cached = await cacheGet(ck);
    if (cached) return { ok: true, league, teams: cached, cached: true };

    const r = await fetch(`${base}/search_all_teams.php?l=${encodeURIComponent(league)}`);
    if (!r.ok) throw new Error(`TheSportsDB HTTP ${r.status}`);
    const j = await r.json();
    const rawList = Array.isArray(j.teams) ? j.teams : [];
    const teams = rawList
      .filter(t => !t.strSport || String(t.strSport).toLowerCase() === 'soccer')
      .map(normalizeTeam);
    await cacheSet(ck, teams);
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
