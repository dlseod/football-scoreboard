// 축구 입중계 스코어보드 공용 팀 프리셋 & 기본 상태 정의

export const TEAM_GROUPS = [
  {
    league: '프리미어리그 (EPL)',
    teams: [
      { id: 'liv', name: '리버풀', short: 'LIV', color: '#C8102E', sub: '#F6EB61', pattern: 'solid' },
      { id: 'che', name: '첼시', short: 'CHE', color: '#034694', sub: '#FFFFFF', pattern: 'solid' },
      { id: 'ars', name: '아스날', short: 'ARS', color: '#EF0107', sub: '#FFFFFF', pattern: 'split' },
      { id: 'mci', name: '맨시티', short: 'MCI', color: '#6CABDD', sub: '#1C2C5B', pattern: 'solid' },
      { id: 'mun', name: '맨유', short: 'MUN', color: '#DA291C', sub: '#FBE122', pattern: 'solid' },
      { id: 'tot', name: '토트넘', short: 'TOT', color: '#132257', sub: '#FFFFFF', pattern: 'split' },
      { id: 'new', name: '뉴캐슬', short: 'NEW', color: '#241F20', sub: '#FFFFFF', pattern: 'stripe' },
      { id: 'avl', name: '아스톤 빌라', short: 'AVL', color: '#670E36', sub: '#95BFE5', pattern: 'split' },
      { id: 'bha', name: '브라이튼', short: 'BHA', color: '#0057B8', sub: '#FFFFFF', pattern: 'stripe' },
      { id: 'whu', name: '웨스트햄', short: 'WHU', color: '#7A263A', sub: '#1BB1E7', pattern: 'split' },
      { id: 'wol', name: '울버햄튼', short: 'WOL', color: '#FDB913', sub: '#231F20', pattern: 'solid' },
      { id: 'bre', name: '브렌트포드', short: 'BRE', color: '#E30613', sub: '#FFFFFF', pattern: 'stripe' },
      { id: 'cry', name: '크리스탈 팰리스', short: 'CRY', color: '#1B458F', sub: '#C4122E', pattern: 'stripe' },
      { id: 'ful', name: '풀럼', short: 'FUL', color: '#111111', sub: '#FFFFFF', pattern: 'split' },
      { id: 'eve', name: '에버턴', short: 'EVE', color: '#003399', sub: '#FFFFFF', pattern: 'solid' },
      { id: 'nfo', name: '노팅엄', short: 'NFO', color: '#DD0000', sub: '#FFFFFF', pattern: 'solid' },
      { id: 'bou', name: '본머스', short: 'BOU', color: '#DA291C', sub: '#111111', pattern: 'stripe' },
      { id: 'lei', name: '레스터', short: 'LEI', color: '#003090', sub: '#FDBE11', pattern: 'solid' },
      { id: 'ips', name: '입스위치', short: 'IPS', color: '#3A64A3', sub: '#FFFFFF', pattern: 'solid' },
      { id: 'sou', name: '사우샘프턴', short: 'SOU', color: '#D71920', sub: '#FFFFFF', pattern: 'stripe' },
    ],
  },
  {
    league: '라리가 · 분데스 · 세리에 · 리그1',
    teams: [
      { id: 'rma', name: '레알 마드리드', short: 'RMA', color: '#1E3A8A', sub: '#FEBE10', pattern: 'sash' },
      { id: 'bar', name: '바르셀로나', short: 'BAR', color: '#A50044', sub: '#004D98', pattern: 'stripe' },
      { id: 'atm', name: 'AT 마드리드', short: 'ATM', color: '#CB3524', sub: '#FFFFFF', pattern: 'stripe' },
      { id: 'bay', name: '바이에른 뮌헨', short: 'BAY', color: '#DC052D', sub: '#FFFFFF', pattern: 'solid' },
      { id: 'bvb', name: '도르트문트', short: 'BVB', color: '#FDE100', sub: '#111111', pattern: 'solid' },
      { id: 'lev', name: '레버쿠젠', short: 'B04', color: '#E32221', sub: '#111111', pattern: 'sash' },
      { id: 'psg', name: 'PSG', short: 'PSG', color: '#004170', sub: '#DA291C', pattern: 'split' },
      { id: 'int', name: '인터 밀란', short: 'INT', color: '#010E80', sub: '#111111', pattern: 'stripe' },
      { id: 'acm', name: 'AC 밀란', short: 'ACM', color: '#FB090B', sub: '#111111', pattern: 'stripe' },
      { id: 'juv', name: '유벤투스', short: 'JUV', color: '#111111', sub: '#FFFFFF', pattern: 'stripe' },
      { id: 'nap', name: '나폴리', short: 'NAP', color: '#12A0D7', sub: '#FFFFFF', pattern: 'solid' },
    ],
  },
  {
    league: '국가대표',
    teams: [
      { id: 'kor', name: '대한민국', short: 'KOR', color: '#CD2E3A', sub: '#0047A0', pattern: 'split' },
      { id: 'eng', name: '잉글랜드', short: 'ENG', color: '#1D3557', sub: '#CF081F', pattern: 'split' },
      { id: 'jpn', name: '일본', short: 'JPN', color: '#00247D', sub: '#FFFFFF', pattern: 'solid' },
      { id: 'fra', name: '프랑스', short: 'FRA', color: '#002395', sub: '#ED2939', pattern: 'split' },
      { id: 'esp', name: '스페인', short: 'ESP', color: '#AA151B', sub: '#F1BF00', pattern: 'solid' },
      { id: 'ger', name: '독일', short: 'GER', color: '#111111', sub: '#DD0000', pattern: 'split' },
      { id: 'bra', name: '브라질', short: 'BRA', color: '#009C3B', sub: '#FFDF00', pattern: 'split' },
      { id: 'arg', name: '아르헨티나', short: 'ARG', color: '#75AADB', sub: '#FFFFFF', pattern: 'stripe' },
      { id: 'por', name: '포르투갈', short: 'POR', color: '#006600', sub: '#FF0000', pattern: 'split' },
    ],
  },
  {
    league: 'K리그',
    teams: [
      { id: 'uls', name: '울산 HD', short: 'ULS', color: '#004B9B', sub: '#FDB913', pattern: 'solid' },
      { id: 'seo', name: 'FC 서울', short: 'SEO', color: '#B6191D', sub: '#111111', pattern: 'stripe' },
      { id: 'jbh', name: '전북 현대', short: 'JBH', color: '#007A33', sub: '#FFFFFF', pattern: 'solid' },
      { id: 'poh', name: '포항 스틸러스', short: 'POH', color: '#B5121B', sub: '#111111', pattern: 'stripe' },
      { id: 'gwn', name: '강원 FC', short: 'GWN', color: '#E85D04', sub: '#111111', pattern: 'solid' },
    ],
  },
];

export const ALL_TEAMS = TEAM_GROUPS.flatMap(g => g.teams);

export function findPreset(id) {
  return ALL_TEAMS.find(t => t.id === id) || null;
}

export const PHASE_META = {
  PRE: { label: '경기 전', badge: 'PRE', baseMin: 0, capMin: null, freezeClock: true },
  '1H': { label: '전반', badge: '전반', baseMin: 0, capMin: 45, freezeClock: false },
  HT: { label: '하프타임', badge: 'HT', baseMin: 45, capMin: 45, freezeClock: true },
  '2H': { label: '후반', badge: '후반', baseMin: 45, capMin: 90, freezeClock: false },
  ET1: { label: '연장 전반', badge: '연장1', baseMin: 90, capMin: 105, freezeClock: false },
  ET2: { label: '연장 후반', badge: '연장2', baseMin: 105, capMin: 120, freezeClock: false },
  FT: { label: '경기 종료', badge: 'FT', baseMin: 90, capMin: null, freezeClock: true },
};

export function createDefaultState() {
  return {
    version: 1,
    updatedAt: Date.now(),
    home: {
      presetId: 'liv',
      name: '리버풀',
      short: 'LIV',
      color: '#C8102E',
      sub: '#F6EB61',
      pattern: 'solid',
      logo: '',
      score: 0,
      redCards: 0,
    },
    away: {
      presetId: 'che',
      name: '첼시',
      short: 'CHE',
      color: '#034694',
      sub: '#FFFFFF',
      pattern: 'solid',
      logo: '',
      score: 0,
      redCards: 0,
    },
    timer: {
      phase: '1H',
      running: false,
      accumulatedMs: 0,   // 정지 시점까지 누적된 경기 시간(ms)
      startedAt: null,    // running=true일 때 마지막 시작 시각(Unix ms)
      addedMin: 0,        // 추가시간 (+N분)
      stoppageStyle: 'cap', // 'cap' = 45:00 +3 (방송 표준), 'continuous' = 46:12 (+3)
    },
    ui: {
      showBadges: true,
      showPhase: true,
      showGoalFlash: true,
      leagueTag: '',      // 선택: 예) EPL, UCL (비워두면 깔끔하게 숨김)
      scale: 1,
    },
    goalEvent: null, // { side: 'home'|'away', teamName, color, ts }
  };
}

export function getElapsedMs(timer, now = Date.now()) {
  if (!timer) return 0;
  const base = Math.max(0, Number(timer.accumulatedMs) || 0);
  if (timer.running && typeof timer.startedAt === 'number') {
    return Math.max(0, base + Math.max(0, now - timer.startedAt));
  }
  return base;
}

export function formatClock(timer, now = Date.now()) {
  const phase = PHASE_META[timer.phase] || PHASE_META['1H'];
  if (timer.phase === 'PRE') return { main: '00:00', extra: '', phaseText: '경기 전' };
  if (timer.phase === 'HT') return { main: 'HT', extra: '', phaseText: '하프타임' };
  if (timer.phase === 'FT') return { main: 'FT', extra: '', phaseText: '경기 종료' };

  const totalSec = Math.floor(getElapsedMs(timer, now) / 1000);
  const capSec = phase.capMin ? phase.capMin * 60 : null;
  const added = Math.max(0, Number(timer.addedMin) || 0);

  if (capSec && totalSec > capSec && timer.stoppageStyle === 'cap') {
    const overSec = totalSec - capSec;
    const om = Math.floor(overSec / 60);
    const os = overSec % 60;
    const capM = String(phase.capMin).padStart(2, '0');
    return {
      main: `${capM}:00`,
      extra: `+${String(om).padStart(2, '0')}:${String(os).padStart(2, '0')}`,
      addedTag: added > 0 ? `+${added}` : '',
      phaseText: phase.badge,
    };
  }

  const mm = Math.floor(totalSec / 60);
  const ss = totalSec % 60;
  return {
    main: `${String(mm).padStart(2, '0')}:${String(ss).padStart(2, '0')}`,
    extra: '',
    addedTag: added > 0 ? `+${added}` : '',
    phaseText: phase.badge,
  };
}

// 커스텀 엠블럼이 없을 때 깔끔한 팀 컬러 방패 SVG 생성 (XSS 방지를 위해 순수 DOM/이스케이프)
function escXml(s) {
  return String(s || '').replace(/[<>&"']/g, c => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;', "'": '&#39;' }[c]));
}

function isLightHex(hex) {
  const m = String(hex || '').replace('#', '');
  if (m.length !== 6) return false;
  const r = parseInt(m.slice(0, 2), 16);
  const g = parseInt(m.slice(2, 4), 16);
  const b = parseInt(m.slice(4, 6), 16);
  return (r * 299 + g * 587 + b * 114) / 1000 > 175;
}

export function shieldSvgDataUri(team) {
  const c1 = /^#[0-9a-fA-F]{6}$/.test(team.color || '') ? team.color : '#1E293B';
  const c2 = /^#[0-9a-fA-F]{6}$/.test(team.sub || '') ? team.sub : '#FFFFFF';
  const textCol = isLightHex(c1) ? '#111827' : '#FFFFFF';
  const label = escXml((team.short || team.name || 'FC').slice(0, 3).toUpperCase());
  const pat = team.pattern || 'solid';

  let fillLayer = `<rect width="64" height="64" fill="${c1}"/>`;
  if (pat === 'stripe') {
    fillLayer = `
      <rect width="64" height="64" fill="${c1}"/>
      <rect x="13" y="0" width="11" height="64" fill="${c2}" opacity="0.92"/>
      <rect x="40" y="0" width="11" height="64" fill="${c2}" opacity="0.92"/>
      <rect x="0" y="21" width="64" height="22" fill="${c1}" opacity="0.92"/>`;
  } else if (pat === 'split') {
    fillLayer = `
      <rect width="64" height="64" fill="${c1}"/>
      <rect x="32" y="0" width="32" height="64" fill="${c2}" opacity="0.22"/>
      <rect x="0" y="45" width="64" height="19" fill="${c2}" opacity="0.9"/>`;
  } else if (pat === 'sash') {
    fillLayer = `
      <rect width="64" height="64" fill="${c1}"/>
      <polygon points="0,48 48,0 64,0 64,16 16,64 0,64" fill="${c2}" opacity="0.28"/>`;
  }

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
    <defs>
      <clipPath id="sh"><path d="M32 4 L56 12 V31 C56 46.5 45.2 56.2 32 60 C18.8 56.2 8 46.5 8 31 V12 Z"/></clipPath>
    </defs>
    <g clip-path="url(#sh)">
      ${fillLayer}
      <path d="M8 4 H56 V28 C42 22 22 22 8 28 Z" fill="#FFFFFF" opacity="0.12"/>
    </g>
    <path d="M32 4 L56 12 V31 C56 46.5 45.2 56.2 32 60 C18.8 56.2 8 46.5 8 31 V12 Z" fill="none" stroke="${c2}" stroke-width="3"/>
    <text x="32" y="37" text-anchor="middle" font-family="Arial Black,Impact,sans-serif" font-weight="900" font-size="16" fill="${textCol}" stroke="rgba(0,0,0,0.35)" stroke-width="2" paint-order="stroke">${label}</text>
  </svg>`;
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
}

// 한글 <-> TheSportsDB 영어 팀명 공용 매핑 (서버 & 브라우저 직접 조회 공용)
export const KO_TO_EN = [
  ['리버풀', 'Liverpool'], ['첼시', 'Chelsea'], ['아스날', 'Arsenal'], ['아스널', 'Arsenal'],
  ['맨시티', 'Manchester City'], ['맨체스터 시티', 'Manchester City'],
  ['맨유', 'Manchester United'], ['맨체스터 유나이티드', 'Manchester United'],
  ['토트넘', 'Tottenham Hotspur'], ['뉴캐슬', 'Newcastle United'],
  ['아스톤 빌라', 'Aston Villa'], ['빌라', 'Aston Villa'], ['브라이튼', 'Brighton'],
  ['웨스트햄', 'West Ham'], ['울버햄튼', 'Wolverhampton'], ['울브스', 'Wolverhampton'],
  ['브렌트포드', 'Brentford'], ['크리스탈 팰리스', 'Crystal Palace'], ['팰리스', 'Crystal Palace'],
  ['풀럼', 'Fulham'], ['에버턴', 'Everton'], ['에버튼', 'Everton'],
  ['노팅엄', 'Nottingham Forest'], ['본머스', 'Bournemouth'], ['레스터', 'Leicester City'],
  ['입스위치', 'Ipswich Town'], ['사우샘프턴', 'Southampton'], ['리즈', 'Leeds United'],
  ['선덜랜드', 'Sunderland'], ['번리', 'Burnley'],
  ['레알 마드리드', 'Real Madrid'], ['레알', 'Real Madrid'],
  ['바르셀로나', 'Barcelona'], ['바르사', 'Barcelona'],
  ['AT 마드리드', 'Atletico Madrid'], ['아틀레티코', 'Atletico Madrid'],
  ['세비야', 'Sevilla'], ['발렌시아', 'Valencia'], ['비야레알', 'Villarreal'],
  ['레알 소시에다드', 'Real Sociedad'], ['소시에다드', 'Real Sociedad'],
  ['빌바오', 'Athletic Bilbao'], ['지로나', 'Girona'], ['베티스', 'Real Betis'],
  ['바이에른 뮌헨', 'Bayern Munich'], ['바이에른', 'Bayern Munich'], ['뮌헨', 'Bayern Munich'],
  ['도르트문트', 'Borussia Dortmund'], ['레버쿠젠', 'Bayer Leverkusen'],
  ['라이프치히', 'RB Leipzig'], ['프랑크푸르트', 'Eintracht Frankfurt'],
  ['슈투트가르트', 'Stuttgart'], ['마인츠', 'Mainz'], ['볼프스부르크', 'Wolfsburg'],
  ['PSG', 'Paris SG'], ['파리 생제르맹', 'Paris SG'], ['파리', 'Paris SG'],
  ['마르세유', 'Marseille'], ['모나코', 'Monaco'], ['리옹', 'Lyon'], ['릴', 'Lille'],
  ['인터 밀란', 'Inter Milan'], ['인테르', 'Inter Milan'],
  ['AC 밀란', 'AC Milan'], ['밀란', 'AC Milan'], ['유벤투스', 'Juventus'],
  ['나폴리', 'Napoli'], ['로마', 'AS Roma'], ['라치오', 'Lazio'],
  ['아탈란타', 'Atalanta'], ['피오렌티나', 'Fiorentina'], ['볼로냐', 'Bologna'],
  ['아약스', 'Ajax'], ['페예노르트', 'Feyenoord'], ['PSV', 'PSV'],
  ['벤피카', 'Benfica'], ['포르투', 'FC Porto'], ['스포르팅', 'Sporting CP'],
  ['셀틱', 'Celtic'], ['레인저스', 'Rangers'],
  ['갈라타사라이', 'Galatasaray'], ['페네르바체', 'Fenerbahce'],
  ['인터 마이애미', 'Inter Miami'], ['LAFC', 'Los Angeles FC'],
  ['알힐랄', 'Al Hilal'], ['알나스르', 'Al Nassr'],
  ['울산 HD', 'Ulsan'], ['울산', 'Ulsan'], ['FC 서울', 'FC Seoul'], ['서울', 'FC Seoul'],
  ['전북 현대', 'Jeonbuk'], ['전북', 'Jeonbuk'], ['포항 스틸러스', 'Pohang'], ['포항', 'Pohang'],
  ['강원 FC', 'Gangwon'], ['강원', 'Gangwon'], ['수원', 'Suwon'], ['인천', 'Incheon'],
  ['대전', 'Daejeon'], ['광주', 'Gwangju'], ['대구', 'Daegu'], ['제주', 'Jeju'],
  ['대한민국', 'South Korea'], ['한국', 'South Korea'], ['잉글랜드', 'England'],
  ['일본', 'Japan'], ['프랑스', 'France'], ['스페인', 'Spain'], ['독일', 'Germany'],
  ['브라질', 'Brazil'], ['아르헨티나', 'Argentina'], ['포르투갈', 'Portugal'],
  ['이탈리아', 'Italy'], ['네덜란드', 'Netherlands'], ['벨기에', 'Belgium'],
  ['크로아티아', 'Croatia'], ['우루과이', 'Uruguay'], ['미국', 'USA'],
];

const EN_TO_KO = new Map();
for (const [ko, en] of KO_TO_EN) {
  const k = en.toLowerCase();
  if (!EN_TO_KO.has(k)) EN_TO_KO.set(k, ko);
}

export function translateTeamQuery(raw) {
  const q = String(raw || '').trim();
  if (!q) return '';
  const low = q.toLowerCase();
  for (const [ko, en] of KO_TO_EN) {
    if (ko.toLowerCase() === low) return en;
  }
  for (const [ko, en] of KO_TO_EN) {
    if (ko.includes(q) || q.includes(ko)) return en;
  }
  return q;
}

export function koTeamName(enName) {
  const low = String(enName || '').trim().toLowerCase();
  if (EN_TO_KO.has(low)) return EN_TO_KO.get(low);
  for (const [enKey, ko] of EN_TO_KO.entries()) {
    if (low.includes(enKey) || enKey.includes(low)) return ko;
  }
  return String(enName || '').trim();
}

export function normalizeSportsDbTeam(t) {
  const enName = String(t.strTeam || '').trim();
  const c1 = String(t.strColour1 || '').trim();
  const c2 = String(t.strColour2 || '').trim();
  return {
    id: String(t.idTeam || enName),
    name: koTeamName(enName),
    enName,
    short: String(t.strTeamShort || enName.slice(0, 3)).trim().toUpperCase().slice(0, 4),
    league: String(t.strLeague || '').trim(),
    country: String(t.strCountry || '').trim(),
    badge: String(t.strBadge || t.strTeamBadge || '').trim(),
    color: /^#[0-9a-fA-F]{6}$/.test(c1) ? c1 : '#1E293B',
    sub: /^#[0-9a-fA-F]{6}$/.test(c2) ? c2 : '#FFFFFF',
  };
}
