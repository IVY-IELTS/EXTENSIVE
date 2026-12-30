/* Bộ máy học từ vựng: lấy nguyên từ web mẫu Vocab (IVY Word Quest), đổi dữ liệu và tên khoá */
/* ===================== MASCOTS (one per topic) ===================== */
const MASCOTS = {
  Environment: `<svg viewBox="0 0 100 100"><circle cx="50" cy="55" r="34" fill="#6FCF97"/><circle cx="38" cy="46" r="5" fill="#2B2438"/><circle cx="62" cy="46" r="5" fill="#2B2438"/><path d="M38 65 Q50 75 62 65" stroke="#2B2438" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M50 18 Q42 10 34 18 Q42 22 50 18 Q58 10 66 18 Q58 22 50 18" fill="#3FA7D6"/><ellipse cx="30" cy="60" rx="6" ry="10" fill="#6FCF97"/><ellipse cx="70" cy="60" rx="6" ry="10" fill="#6FCF97"/></svg>`,
  Education: `<svg viewBox="0 0 100 100"><circle cx="50" cy="55" r="34" fill="#FFC93C"/><circle cx="38" cy="48" r="5" fill="#2B2438"/><circle cx="62" cy="48" r="5" fill="#2B2438"/><path d="M40 66 Q50 72 60 66" stroke="#2B2438" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M22 28 L50 16 L78 28 L50 40 Z" fill="#2B2438"/><rect x="46" y="36" width="8" height="14" fill="#2B2438"/></svg>`,
  Health: `<svg viewBox="0 0 100 100"><circle cx="50" cy="55" r="34" fill="#FF6F91"/><circle cx="38" cy="48" r="5" fill="#2B2438"/><circle cx="62" cy="48" r="5" fill="#2B2438"/><path d="M40 64 Q50 70 60 64" stroke="#2B2438" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M30 25 Q50 5 70 25 Q60 35 50 28 Q40 35 30 25 Z" fill="#fff" opacity="0.85"/><rect x="45" y="14" width="10" height="22" fill="#FF6F91"/><rect x="38" y="21" width="24" height="8" fill="#FF6F91"/></svg>`,
  Technology: `<svg viewBox="0 0 100 100"><rect x="20" y="25" width="60" height="50" rx="8" fill="#3FA7D6"/><circle cx="38" cy="48" r="5" fill="#fff"/><circle cx="62" cy="48" r="5" fill="#fff"/><path d="M40 62 Q50 68 60 62" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/><rect x="42" y="12" width="16" height="10" rx="3" fill="#2B2438"/><circle cx="50" cy="10" r="3" fill="#FFC93C"/></svg>`,
  Society: `<svg viewBox="0 0 100 100"><circle cx="50" cy="55" r="34" fill="#9B7EDE"/><circle cx="38" cy="48" r="5" fill="#2B2438"/><circle cx="62" cy="48" r="5" fill="#2B2438"/><path d="M38 64 Q50 72 62 64" stroke="#2B2438" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="25" cy="60" r="12" fill="#9B7EDE" opacity="0.6"/><circle cx="75" cy="60" r="12" fill="#9B7EDE" opacity="0.6"/></svg>`,
  Family: `<svg viewBox="0 0 100 100"><circle cx="50" cy="55" r="34" fill="#F0926B"/><circle cx="38" cy="48" r="5" fill="#2B2438"/><circle cx="62" cy="48" r="5" fill="#2B2438"/><path d="M38 64 Q50 74 62 64" stroke="#2B2438" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M50 24 C44 16 32 18 32 28 C32 37 50 47 50 47 C50 47 68 37 68 28 C68 18 56 16 50 24 Z" fill="#FF6F91"/><circle cx="44" cy="40" r="4" fill="#fff" opacity="0.7"/></svg>`
};

/* ===================== WORD ICONS ===================== */
const ICONS = {
  leaf: `<svg viewBox="0 0 100 100"><path d="M50 90 C20 70 15 35 50 12 C85 35 80 70 50 90 Z" fill="#5C7A5E"/><path d="M50 88 L50 18" stroke="#3a5240" stroke-width="3" fill="none"/><path d="M50 35 L35 25 M50 50 L33 42 M50 65 L35 60" stroke="#3a5240" stroke-width="2.5" fill="none"/><path d="M50 35 L65 25 M50 50 L67 42 M50 65 L65 60" stroke="#3a5240" stroke-width="2.5" fill="none"/></svg>`,
  smoke: `<svg viewBox="0 0 100 100"><rect x="35" y="55" width="30" height="35" fill="#8a8478"/><rect x="44" y="35" width="12" height="22" fill="#8a8478"/><ellipse cx="50" cy="28" rx="9" ry="7" fill="#C9C3B6"/><ellipse cx="58" cy="16" rx="11" ry="8" fill="#D8D2C6"/><ellipse cx="44" cy="10" rx="9" ry="7" fill="#E3DED3"/></svg>`,
  windmill: `<svg viewBox="0 0 100 100"><rect x="46" y="40" width="6" height="55" fill="#7C8FA6"/><circle cx="49" cy="38" r="4" fill="#C99A3D"/><path d="M49 38 L20 20 Q15 35 35 42 Z" fill="#D9E3D5" stroke="#5C7A5E" stroke-width="1.5"/><path d="M49 38 L78 25 Q85 40 60 46 Z" fill="#D9E3D5" stroke="#5C7A5E" stroke-width="1.5"/><path d="M49 38 L46 70 Q60 72 56 50 Z" fill="#D9E3D5" stroke="#5C7A5E" stroke-width="1.5"/><circle cx="78" cy="70" r="10" fill="#C99A3D"/><rect x="75" y="58" width="6" height="14" fill="#3a2a06"/></svg>`,
  globe: `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="38" fill="#3FA7D6"/><ellipse cx="50" cy="50" rx="38" ry="16" fill="none" stroke="#1F2B3A" stroke-width="2"/><ellipse cx="50" cy="50" rx="16" ry="38" fill="none" stroke="#1F2B3A" stroke-width="2"/><path d="M30 30 Q40 38 35 50 Q45 55 40 68" fill="#6FCF97" stroke="none"/></svg>`,
  species: `<svg viewBox="0 0 100 100"><ellipse cx="50" cy="58" rx="30" ry="20" fill="#C99A3D"/><circle cx="78" cy="48" r="10" fill="#C99A3D"/><circle cx="82" cy="44" r="2.5" fill="#2B2438"/><path d="M20 55 L8 48 M20 62 L8 64" stroke="#C99A3D" stroke-width="5" stroke-linecap="round"/></svg>`,
  drought: `<svg viewBox="0 0 100 100"><circle cx="50" cy="25" r="14" fill="#FFC93C"/><path d="M10 75 Q30 60 50 75 Q70 90 90 75 L90 95 L10 95 Z" fill="#C99A3D"/><path d="M30 60 L25 75 M50 55 L48 75 M70 60 L72 75" stroke="#8a6a20" stroke-width="2"/></svg>`,
  curriculum: `<svg viewBox="0 0 100 100"><rect x="20" y="20" width="60" height="65" rx="4" fill="#fff" stroke="#2B2438" stroke-width="2"/><line x1="30" y1="35" x2="70" y2="35" stroke="#FFC93C" stroke-width="4"/><line x1="30" y1="48" x2="70" y2="48" stroke="#3FA7D6" stroke-width="4"/><line x1="30" y1="61" x2="55" y2="61" stroke="#FF6F91" stroke-width="4"/></svg>`,
  graduate: `<svg viewBox="0 0 100 100"><circle cx="50" cy="45" r="20" fill="#E8C9B4"/><path x="50" d="M22 38 L50 25 L78 38 L50 51 Z" fill="#2B2438"/><rect x="46" y="48" width="8" height="12" fill="#2B2438"/><rect x="35" y="68" width="30" height="22" fill="#3FA7D6"/></svg>`,
  literacy: `<svg viewBox="0 0 100 100"><rect x="15" y="30" width="32" height="45" rx="3" fill="#FF6F91"/><rect x="53" y="30" width="32" height="45" rx="3" fill="#3FA7D6"/><line x1="50" y1="30" x2="50" y2="75" stroke="#2B2438" stroke-width="2"/></svg>`,
  motivation: `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="35" fill="none" stroke="#FFC93C" stroke-width="6"/><path d="M50 25 L58 45 L80 45 L62 58 L68 80 L50 67 L32 80 L38 58 L20 45 L42 45 Z" fill="#FFC93C"/></svg>`,
  assessment: `<svg viewBox="0 0 100 100"><rect x="22" y="15" width="56" height="70" rx="4" fill="#fff" stroke="#2B2438" stroke-width="2"/><path d="M32 45 L42 55 L62 35" stroke="#6FCF97" stroke-width="5" fill="none" stroke-linecap="round"/><line x1="32" y1="68" x2="68" y2="68" stroke="#D8D0BC" stroke-width="3"/></svg>`,
  nutrition: `<svg viewBox="0 0 100 100"><circle cx="40" cy="55" r="22" fill="#FF6F91"/><circle cx="65" cy="50" r="16" fill="#6FCF97"/><circle cx="55" cy="70" r="13" fill="#FFC93C"/></svg>`,
  immune: `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="32" fill="#FF6F91" opacity="0.85"/><path d="M50 25 L72 35 L72 55 Q72 75 50 82 Q28 75 28 55 L28 35 Z" fill="#fff"/><path d="M40 55 L48 63 L62 45" stroke="#FF6F91" stroke-width="5" fill="none" stroke-linecap="round"/></svg>`,
  epidemic: `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="20" fill="#FF6F91"/><circle cx="50" cy="50" r="5" fill="#fff"/><line x1="50" y1="50" x2="50" y2="20" stroke="#FF6F91" stroke-width="4"/><line x1="50" y1="50" x2="76" y2="34" stroke="#FF6F91" stroke-width="4"/><line x1="50" y1="50" x2="76" y2="66" stroke="#FF6F91" stroke-width="4"/><line x1="50" y1="50" x2="50" y2="80" stroke="#FF6F91" stroke-width="4"/><line x1="50" y1="50" x2="24" y2="66" stroke="#FF6F91" stroke-width="4"/><line x1="50" y1="50" x2="24" y2="34" stroke="#FF6F91" stroke-width="4"/><circle cx="50" cy="20" r="5" fill="#FF6F91"/><circle cx="76" cy="34" r="5" fill="#FF6F91"/><circle cx="76" cy="66" r="5" fill="#FF6F91"/><circle cx="50" cy="80" r="5" fill="#FF6F91"/><circle cx="24" cy="66" r="5" fill="#FF6F91"/><circle cx="24" cy="34" r="5" fill="#FF6F91"/></svg>`,
  wellbeing: `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="30" fill="#FFC93C"/><circle cx="40" cy="44" r="4" fill="#2B2438"/><circle cx="60" cy="44" r="4" fill="#2B2438"/><path d="M36 58 Q50 70 64 58" stroke="#2B2438" stroke-width="4" fill="none" stroke-linecap="round"/></svg>`,
  exercise: `<svg viewBox="0 0 100 100"><circle cx="30" cy="35" r="8" fill="#3FA7D6"/><circle cx="70" cy="35" r="8" fill="#3FA7D6"/><rect x="20" y="33" width="20" height="4" fill="#2B2438"/><rect x="60" y="33" width="20" height="4" fill="#2B2438"/><rect x="38" y="33" width="24" height="5" fill="#2B2438"/></svg>`,
  automation: `<svg viewBox="0 0 100 100"><rect x="30" y="30" width="40" height="45" rx="6" fill="#3FA7D6"/><circle cx="42" cy="48" r="5" fill="#fff"/><circle cx="58" cy="48" r="5" fill="#fff"/><rect x="40" y="60" width="20" height="6" fill="#fff"/><rect x="44" y="14" width="12" height="18" fill="#2B2438"/><circle cx="50" cy="12" r="4" fill="#FFC93C"/></svg>`,
  algorithm: `<svg viewBox="0 0 100 100"><circle cx="25" cy="25" r="9" fill="#9B7EDE"/><circle cx="75" cy="25" r="9" fill="#9B7EDE"/><circle cx="50" cy="55" r="9" fill="#9B7EDE"/><circle cx="25" cy="85" r="9" fill="#9B7EDE"/><circle cx="75" cy="85" r="9" fill="#9B7EDE"/><line x1="25" y1="25" x2="50" y2="55" stroke="#2B2438" stroke-width="3"/><line x1="75" y1="25" x2="50" y2="55" stroke="#2B2438" stroke-width="3"/><line x1="50" y1="55" x2="25" y2="85" stroke="#2B2438" stroke-width="3"/><line x1="50" y1="55" x2="75" y2="85" stroke="#2B2438" stroke-width="3"/></svg>`,
  innovation: `<svg viewBox="0 0 100 100"><circle cx="50" cy="42" r="22" fill="#FFC93C"/><rect x="42" y="62" width="16" height="14" fill="#C9C3B6"/><rect x="44" y="76" width="12" height="6" fill="#8a8478"/><path d="M50 20 L50 10 M30 30 L22 22 M70 30 L78 22" stroke="#FFC93C" stroke-width="3" stroke-linecap="round"/></svg>`,
  cybersecurity: `<svg viewBox="0 0 100 100"><path d="M50 12 L82 25 L82 52 Q82 78 50 90 Q18 78 18 52 L18 25 Z" fill="#3FA7D6"/><path d="M38 50 L48 60 L66 38" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round"/></svg>`,
  bandwidth: `<svg viewBox="0 0 100 100"><rect x="15" y="60" width="12" height="25" fill="#3FA7D6"/><rect x="32" y="48" width="12" height="37" fill="#3FA7D6"/><rect x="49" y="34" width="12" height="51" fill="#3FA7D6"/><rect x="66" y="20" width="12" height="65" fill="#3FA7D6"/></svg>`,
  connectivity: `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="6" fill="#2B2438"/><circle cx="50" cy="20" r="10" fill="none" stroke="#3FA7D6" stroke-width="3"/><circle cx="50" cy="20" r="20" fill="none" stroke="#3FA7D6" stroke-width="3"/><circle cx="50" cy="20" r="30" fill="none" stroke="#3FA7D6" stroke-width="3"/></svg>`,
  diversity: `<svg viewBox="0 0 100 100"><circle cx="32" cy="55" r="16" fill="#FF6F91"/><circle cx="68" cy="55" r="16" fill="#3FA7D6"/><circle cx="50" cy="32" r="16" fill="#FFC93C"/></svg>`,
  migration: `<svg viewBox="0 0 100 100"><path d="M20 60 Q35 40 50 55 Q65 40 80 60" stroke="#9B7EDE" stroke-width="4" fill="none"/><path d="M15 58 L25 55 L25 65 Z" fill="#9B7EDE"/><path d="M45 53 L55 50 L55 60 Z" fill="#9B7EDE"/><path d="M75 58 L85 55 L85 65 Z" fill="#9B7EDE"/></svg>`,
  community: `<svg viewBox="0 0 100 100"><circle cx="30" cy="40" r="12" fill="#FF6F91"/><circle cx="70" cy="40" r="12" fill="#3FA7D6"/><circle cx="50" cy="35" r="12" fill="#FFC93C"/><ellipse cx="30" cy="70" rx="16" ry="14" fill="#FF6F91"/><ellipse cx="70" cy="70" rx="16" ry="14" fill="#3FA7D6"/><ellipse cx="50" cy="65" rx="16" ry="14" fill="#FFC93C"/></svg>`,
  generation: `<svg viewBox="0 0 100 100"><circle cx="25" cy="50" r="14" fill="#9B7EDE"/><circle cx="50" cy="50" r="18" fill="#9B7EDE"/><circle cx="78" cy="50" r="11" fill="#9B7EDE"/></svg>`,
  poverty: `<svg viewBox="0 0 100 100"><rect x="25" y="55" width="50" height="35" fill="#8a8478"/><path d="M25 55 L50 30 L75 55 Z" fill="#5C7A5E"/><rect x="44" y="68" width="12" height="22" fill="#3a2a06"/></svg>`,
  legislation: `<svg viewBox="0 0 100 100"><rect x="45" y="15" width="10" height="60" fill="#7C8FA6"/><path d="M20 35 L45 35 L32 60 Z" fill="none" stroke="#2B2438" stroke-width="3"/><path d="M55 35 L80 35 L67 60 Z" fill="none" stroke="#2B2438" stroke-width="3"/><rect x="30" y="78" width="40" height="8" fill="#2B2438"/><rect x="20" y="30" width="60" height="6" fill="#C99A3D"/></svg>`,
  family: `<svg viewBox="0 0 100 100"><circle cx="32" cy="38" r="13" fill="#FF6F91"/><circle cx="68" cy="38" r="13" fill="#3FA7D6"/><circle cx="50" cy="65" r="10" fill="#FFC93C"/><path d="M20 90 Q20 65 32 60 Q44 65 44 90 Z" fill="#FF6F91"/><path d="M56 90 Q56 65 68 60 Q80 65 80 90 Z" fill="#3FA7D6"/><path d="M38 90 Q38 78 50 76 Q62 78 62 90 Z" fill="#FFC93C"/></svg>`,
  household: `<svg viewBox="0 0 100 100"><path d="M50 15 L85 42 L85 88 L15 88 L15 42 Z" fill="#C99A3D"/><path d="M50 15 L85 42 L15 42 Z" fill="#5C7A5E"/><rect x="42" y="60" width="16" height="28" fill="#3a2a06"/><rect x="22" y="55" width="14" height="14" fill="#fff"/><rect x="64" y="55" width="14" height="14" fill="#fff"/></svg>`,
  marry: `<svg viewBox="0 0 100 100"><circle cx="36" cy="50" r="20" fill="none" stroke="#C99A3D" stroke-width="5"/><circle cx="64" cy="50" r="20" fill="none" stroke="#C99A3D" stroke-width="5"/><circle cx="36" cy="42" r="3" fill="#FF6F91"/><circle cx="64" cy="42" r="3" fill="#FF6F91"/></svg>`,
  brokenheart: `<svg viewBox="0 0 100 100"><path d="M50 85 C20 65 12 35 32 22 C42 16 50 25 50 25 L42 50 L58 58 L50 85 Z" fill="#FF6F91"/><path d="M50 85 C80 65 88 35 68 22 C58 16 50 25 50 25 L58 50 L42 58 L50 85 Z" fill="#FF6F91" opacity="0.7"/></svg>`,
  elderly: `<svg viewBox="0 0 100 100"><circle cx="50" cy="35" r="18" fill="#E8C9B4"/><path d="M32 35 Q32 18 50 18 Q68 18 68 35" fill="#C9C3B6"/><path d="M30 95 Q30 60 50 56 Q70 60 70 95 Z" fill="#7C8FA6"/><path d="M40 75 L36 88 M60 75 L64 88" stroke="#7C8FA6" stroke-width="5" stroke-linecap="round"/></svg>`,
  siblings: `<svg viewBox="0 0 100 100"><circle cx="35" cy="32" r="13" fill="#FF6F91"/><circle cx="65" cy="40" r="10" fill="#3FA7D6"/><path d="M22 90 Q22 60 35 56 Q48 60 48 90 Z" fill="#FF6F91"/><path d="M52 90 Q52 68 65 65 Q78 68 78 90 Z" fill="#3FA7D6"/></svg>`,
  inlaw: `<svg viewBox="0 0 100 100"><circle cx="30" cy="35" r="12" fill="#9B7EDE"/><circle cx="70" cy="35" r="12" fill="#FFC93C"/><path d="M18 75 Q18 55 30 50 Q42 55 42 75 Z" fill="#9B7EDE"/><path d="M58 75 Q58 55 70 50 Q82 55 82 75 Z" fill="#FFC93C"/><path d="M42 62 L58 62" stroke="#2B2438" stroke-width="3" stroke-dasharray="4,3"/></svg>`,
  ancestor: `<svg viewBox="0 0 100 100"><circle cx="50" cy="30" r="14" fill="#C99A3D"/><circle cx="28" cy="60" r="11" fill="#C99A3D" opacity="0.7"/><circle cx="72" cy="60" r="11" fill="#C99A3D" opacity="0.7"/><circle cx="50" cy="80" r="9" fill="#C99A3D" opacity="0.5"/><line x1="50" y1="44" x2="28" y2="49" stroke="#8a6a20" stroke-width="2"/><line x1="50" y1="44" x2="72" y2="49" stroke="#8a6a20" stroke-width="2"/><line x1="50" y1="44" x2="50" y2="71" stroke="#8a6a20" stroke-width="2"/></svg>`,
  scale: `<svg viewBox="0 0 100 100"><rect x="47" y="15" width="6" height="65" fill="#7C8FA6"/><line x1="25" y1="32" x2="75" y2="32" stroke="#2B2438" stroke-width="3"/><path d="M15 32 Q15 50 25 50 Q35 50 35 32 Z" fill="none" stroke="#2B2438" stroke-width="3"/><path d="M65 32 Q65 50 75 50 Q85 50 85 32 Z" fill="none" stroke="#2B2438" stroke-width="3"/><rect x="32" y="80" width="36" height="8" fill="#2B2438"/></svg>`,
  building: `<svg viewBox="0 0 100 100"><rect x="20" y="35" width="60" height="55" fill="#7C8FA6"/><path d="M15 35 L50 12 L85 35 Z" fill="#5C7A5E"/><rect x="32" y="50" width="10" height="14" fill="#fff"/><rect x="58" y="50" width="10" height="14" fill="#fff"/><rect x="45" y="70" width="10" height="20" fill="#3a2a06"/></svg>`,
  city: `<svg viewBox="0 0 100 100"><rect x="10" y="50" width="20" height="40" fill="#7C8FA6"/><rect x="35" y="30" width="22" height="60" fill="#9B7EDE"/><rect x="62" y="42" width="20" height="48" fill="#3FA7D6"/><rect x="40" y="40" width="6" height="6" fill="#fff"/><rect x="50" y="40" width="6" height="6" fill="#fff"/><rect x="40" y="55" width="6" height="6" fill="#fff"/><rect x="50" y="55" width="6" height="6" fill="#fff"/></svg>`,
  balance: `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="38" fill="none" stroke="#FFC93C" stroke-width="5"/><path d="M50 12 A38 38 0 0 1 50 88 Z" fill="#FFC93C"/></svg>`,
  heartbond: `<svg viewBox="0 0 100 100"><path d="M50 85 C15 62 10 28 35 18 C45 14 50 24 50 24 C50 24 55 14 65 18 C90 28 85 62 50 85 Z" fill="#FF6F91"/><circle cx="38" cy="38" r="4" fill="#fff" opacity="0.6"/></svg>`
};
function iconSvg(name){ return ICONS[name] || ICONS.leaf; }
function mascotSvg(topic){ const t = (typeof TOPICS!=="undefined") && TOPICS.find(x=>x.id===topic); return MASCOTS[topic] || (t && MASCOTS[t.mascot]) || MASCOTS.Environment; }

/* ===================== TOPICS ===================== */
const TOPICS = [];

/* ===================== PRE-IELTS UNITS (Listening + Reading) ===================== */
const PRE_UNITS = window.EX_UNITS;
function preUnitId(u){ return 'PRE-' + ({listening:'L', reading:'R', part1:'P', speaking:'S', writing:'W'}[u.skill]||'X') + u.unit; }
const PRE_PALETTE = {
  writing:   [["#3B6FB6","#D3E0F3"],["#C0567A","#F5D6E1"],["#2E9E8F","#CDEDE8"],["#D98B2B","#F8E3C8"],["#6E5BC9","#E0DAF6"]],
  speaking:  [["#E8618C","#FAD3E0"],["#F2994A","#FCE3CC"],["#9B51E0","#E6D5F7"],["#2D9CDB","#D1EAF8"],["#27AE60","#D2EFDD"]],
  part1:     [["#F2994A","#FCE3CC"],["#EB5757","#FAD4D4"],["#27AE60","#D2EFDD"],["#2D9CDB","#D1EAF8"],["#9B51E0","#E6D5F7"]],
  listening: [["#3FA7D6","#CDE8F4"],["#5B8DEF","#D6E2FB"],["#2EB5A5","#CCEDE9"],["#7A6FE0","#DEDAF8"],["#3D9BC2","#CFE6F0"]],
  reading:   [["#6FCF97","#D9E3D5"],["#F2A541","#FCE6C7"],["#E86A6A","#F9D6D6"],["#9B7EDE","#E3DAF5"],["#C99A3D","#F2E4C4"]]
};
const MASCOT_CYCLE = ["Technology","Education","Environment","Health","Society","Family"];
TOPICS.forEach(t=>{ t.level='ielts'; t.skill='reading'; t.name=t.id; t.mascot=t.id; });
PRE_UNITS.forEach((u,i)=>{
  const pal = PRE_PALETTE[u.skill][(u.unit-1) % 5];
  TOPICS.push({
    id: preUnitId(u),
    level:'pre', skill:u.skill, unit:u.unit, name:u.title,
    color:pal[0], colorSoft:pal[1], desc:u.desc, words:u.words,
    mascot: MASCOT_CYCLE[(u.unit-1) % MASCOT_CYCLE.length]
  });
});
function topicById(id){ return TOPICS.find(t=>t.id===id); }
function topicName(id){
  const t = topicById(id);
  if(!t) return id || '';
  if(t.skill==='part1') return t.name;
  return t.level==='pre' ? `Unit ${t.unit} · ${t.name}` : t.name;
}
function topicLongName(id){
  const t = topicById(id);
  if(!t) return id || '';
  if(t.skill==='part1') return `Listening Part 1 · ${t.name}`;
  return t.level==='pre'
    ? `Extensive ${t.skill==='listening'?'Listening':t.skill==='speaking'?'Speaking':t.skill==='writing'?'Writing Task 1':'Reading'} · Unit ${t.unit} ${t.name}`
    : `IELTS Reading · ${t.name}`;
}


/* ===================== STATE ===================== */
const state = {
  currentTopic: null,
  // Journey state (per current topic, while inside a word station)
  journey: null, // {wordIdx, stepIdx, starsThisWord, mistakesThisWord, results:[]}
  status:{}, // "Topic::word" -> 'new' | 'reviewing' | 'mastered'
  wordStars:{}, // "Topic::word" -> 0..3 (best star rating achieved)
  score:0,
  xp:0,
  level:1,
  badges:{}, // badgeId -> true
  battle:null,
  battleBest:0,
  practiceTargetWord:null,
  practiceScores:{}, // { [topicId]: { [activityId]: {correct, total} } }
  practiceSeenWords:{}, // { [topicId]: { [activityId]: [word strings already covered] } }
  pendingTimeout:null
};
TOPICS.forEach(t=> t.words.forEach(w=>{
  state.status[t.id+'::'+w.word]='new';
  state.wordStars[t.id+'::'+w.word]=0;
}));

function vocabOf(topicId){
  return TOPICS.find(t=>t.id===topicId).words;
}
function statusKey(topicId, word){ return topicId+'::'+word; }

/* ===================== XP / LEVEL SYSTEM ===================== */
// XP needed to reach level N (cumulative threshold for level N+1)
function xpForLevel(level){ return 50 + (level-1)*40; }
function addXp(amount){
  state.xp += amount;
  state.score += amount;
  onXpGain(amount);
  let leveledUp = false;
  while(state.xp >= xpForLevel(state.level)){
    state.xp -= xpForLevel(state.level);
    state.level++;
    leveledUp = true;
  }
  updateHeaderStats();
  if(leveledUp) showLevelUp();
  checkBadges();
}

function showLevelUp(){
  document.getElementById('levelupTitle').textContent = `Lên Level ${state.level}!`;
  const messages = [
    "Bạn đang học rất tốt, tiếp tục phát huy nhé!",
    "Vốn từ vựng của bạn đang lớn lên mỗi ngày!",
    "Kiên trì như vậy, IELTS sẽ không còn là nỗi lo!",
    "Bạn vừa mở khóa thêm năng lượng học tập mới!"
  ];
  document.getElementById('levelupDesc').textContent = messages[Math.floor(Math.random()*messages.length)];
  document.getElementById('levelupOverlay').classList.add('show');
  fireConfetti(36);
}
document.getElementById('levelupClose').addEventListener('click', ()=>{
  document.getElementById('levelupOverlay').classList.remove('show');
});

/* ===================== BADGES ===================== */
const BADGE_DEFS = [
  {id:'first-word', icon:'🌱', title:'Bước đầu tiên', desc:'Hoàn thành 1 từ vựng đầu tiên', check:()=> masteredOrDoneCountAll()>=1},
  {id:'ten-words', icon:'📚', title:'Mọt sách', desc:'Hoàn thành 10 từ vựng', check:()=> masteredOrDoneCountAll()>=10},
  {id:'all-words', icon:'🧠', title:'Bậc thầy từ vựng', desc:'Hoàn thành tất cả từ vựng', check:()=> masteredOrDoneCountAll()>=totalWordsAll()},
  {id:'one-topic', icon:'🏆', title:'Chinh phục chủ đề', desc:'Hoàn thành toàn bộ 1 chủ đề', check:()=> TOPICS.some(t=>topicProgress(t.id).done===t.words.length)},
  {id:'all-topics', icon:'👑', title:'Vua từ vựng IELTS', desc:'Hoàn thành tất cả các chủ đề', check:()=> TOPICS.every(t=>topicProgress(t.id).done===t.words.length)},
  {id:'perfect-word', icon:'⭐', title:'Hoàn hảo', desc:'Đạt 3 sao cho 1 từ vựng', check:()=> Object.values(state.wordStars).some(s=>s===3)},
  {id:'star-collector', icon:'🌟', title:'Bộ sưu tập sao', desc:'Đạt tổng cộng 30 sao', check:()=> totalStars()>=30},
  {id:'streak-keeper', icon:'🔥', title:'Chăm chỉ mỗi ngày', desc:'Duy trì streak 4 ngày liên tiếp', check:()=> currentStreak()>=4},
  {id:'level-5', icon:'🚀', title:'Lên hạng', desc:'Đạt Level 5', check:()=> state.level>=5}
];
function totalStars(){ return Object.values(state.wordStars).reduce((a,b)=>a+b,0); }
function masteredOrDoneCountAll(){ return Object.keys(state.wordStars).filter(k=>state.wordStars[k]>0).length; }
function checkBadges(){
  BADGE_DEFS.forEach(b=>{
    if(!state.badges[b.id] && b.check()){
      state.badges[b.id] = true;
      showBadgeToast(b);
    }
  });
}
function showBadgeToast(badge){
  const el = document.createElement('div');
  el.className = 'badge-toast';
  el.innerHTML = `<div class="b-ic">${badge.icon}</div><div><div class="b-title">Huy hiệu mới: ${badge.title}</div><div class="b-desc">${badge.desc}</div></div>`;
  document.body.appendChild(el);
  requestAnimationFrame(()=> el.classList.add('show'));
  setTimeout(()=>{
    el.classList.remove('show');
    setTimeout(()=> el.remove(), 450);
  }, 3200);
}
function renderBadgeShelf(){
  const wrap = document.getElementById('badgeShelf');
  if(!wrap) return;
  wrap.innerHTML = BADGE_DEFS.map(b=>{
    const unlocked = !!state.badges[b.id];
    return `<div class="badge-item ${unlocked?'unlocked':'locked'}" title="${b.desc}">
      <div class="ic">${unlocked?b.icon:'❔'}</div>${b.title}
    </div>`;
  }).join('');
}

/* ===================== HEADER STATS ===================== */
function totalWordsAll(){ return TOPICS.reduce((a,t)=>a+t.words.length,0); }
function masteredAll(){ return Object.values(state.status).filter(s=>s==='mastered').length; }
function updateHeaderStats(){
  document.getElementById('totalWords').textContent = totalWordsAll();
  document.getElementById('masteredCount').textContent = masteredAll();
  document.getElementById('totalScore').textContent = state.score;
  document.getElementById('levelNum').textContent = state.level;
  document.getElementById('streakCount').textContent = currentStreak();
  const pct = Math.min(100, Math.round(state.xp / xpForLevel(state.level) * 100));
  document.getElementById('xpMiniFill').style.width = pct+'%';
}

/* ===================== UTIL ===================== */
function shuffle(arr){
  const a = [...arr];
  for(let i=a.length-1;i>0;i--){
    const j = Math.floor(Math.random()*(i+1));
    [a[i],a[j]]=[a[j],a[i]];
  }
  return a;
}
function speak(text){
  if('speechSynthesis' in window){
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'en-GB'; u.rate = 0.85;
    speechSynthesis.cancel();
    speechSynthesis.speak(u);
  }
}
function toggleRec(btn){
  const on = !btn.classList.contains('recording');
  btn.classList.toggle('recording', on);
  btn.textContent = on ? "■ Đang ghi..." : "● Ghi âm";
}

/* ===================== REAL MICROPHONE RECORDING ===================== */
// Wraps getUserMedia + MediaRecorder so steps can capture and play back the student's own voice.
// Falls back gracefully (calls onUnavailable) if the API is missing, blocked, or denied —
// e.g. when the file is opened directly from disk (file://) instead of https:// or localhost.
const micState = { stream:null, recorder:null, chunks:[], lastBlobUrl:null };

function micRecordingSupported(){
  return !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);
}

async function startVoiceRecording(onStarted, onStopped, onUnavailable){
  if(!micRecordingSupported()){
    onUnavailable && onUnavailable('not-supported');
    return;
  }
  try{
    const stream = await navigator.mediaDevices.getUserMedia({audio:true});
    micState.stream = stream;
    micState.chunks = [];
    const recorder = new MediaRecorder(stream);
    micState.recorder = recorder;
    recorder.ondataavailable = (e)=>{ if(e.data && e.data.size>0) micState.chunks.push(e.data); };
    recorder.onstop = ()=>{
      if(micState.lastBlobUrl) URL.revokeObjectURL(micState.lastBlobUrl);
      const blob = new Blob(micState.chunks, {type:'audio/webm'});
      micState.lastBlobUrl = URL.createObjectURL(blob);
      stream.getTracks().forEach(t=>t.stop());
      micState.stream = null;
      onStopped && onStopped(micState.lastBlobUrl);
    };
    recorder.start();
    onStarted && onStarted();
  } catch(err){
    onUnavailable && onUnavailable(err && err.name === 'NotAllowedError' ? 'denied' : 'error');
  }
}
function stopVoiceRecording(){
  if(micState.recorder && micState.recorder.state === 'recording'){
    micState.recorder.stop();
  }
}
function playLastRecording(){
  if(!micState.lastBlobUrl) return false;
  const audio = new Audio(micState.lastBlobUrl);
  audio.play().catch(()=>{});
  return true;
}

function bounceMascot(zoneId){
  const el = document.getElementById(zoneId);
  if(!el) return;
  el.classList.remove('bounce','sad');
  void el.offsetWidth;
  el.classList.add('bounce');
}
function sadMascot(zoneId){
  const el = document.getElementById(zoneId);
  if(!el) return;
  el.classList.remove('bounce','sad');
  void el.offsetWidth;
  el.classList.add('sad');
}
function currentMascotSvg(){ return mascotSvg(state.currentTopic); }

/* confetti burst */
function fireConfetti(count){
  const colors = ['#FF6F91','#3FA7D6','#FFC93C','#6FCF97','#9B7EDE'];
  for(let i=0;i<count;i++){
    const el = document.createElement('div');
    el.className = 'confetti-piece';
    el.style.left = Math.random()*100+'vw';
    el.style.background = colors[Math.floor(Math.random()*colors.length)];
    el.style.transform = `rotate(${Math.random()*360}deg)`;
    document.body.appendChild(el);
    const duration = 1400 + Math.random()*900;
    const drift = (Math.random()-0.5)*120;
    el.animate([
      {transform:`translate(0,0) rotate(0deg)`, opacity:1},
      {transform:`translate(${drift}px, 100vh) rotate(${360+Math.random()*360}deg)`, opacity:0.9}
    ], {duration, easing:'cubic-bezier(.3,.6,.7,1)'});
    setTimeout(()=> el.remove(), duration+50);
  }
}

/* ===================== TOPIC SELECTION SCREEN ===================== */
function topicProgress(topicId){
  const words = vocabOf(topicId);
  const mastered = words.filter(w=>state.status[statusKey(topicId,w.word)]==='mastered').length;
  const done = words.filter(w=>state.wordStars[statusKey(topicId,w.word)]>0).length;
  const stars = words.reduce((a,w)=>a+state.wordStars[statusKey(topicId,w.word)],0);
  return {mastered, total: words.length, pct: Math.round(mastered/words.length*100), done, stars, maxStars: words.length*3};
}

// Learn % = words that finished the full 10-step chain at least once, out of all words in the topic.
function learnProgressPct(topicId){
  const p = topicProgress(topicId);
  return p.total ? Math.round(p.done / p.total * 100) : 0;
}

// Practice scoring: each activity reports its own {correct, total} for the topic upon completion.
// Replaying an activity OVERWRITES its previous result (not cumulative), per the "làm lại cả bài" rule.
function recordActivityResult(activityId, correct, total){
  if(!state.practiceScores[state.currentTopic]) state.practiceScores[state.currentTopic] = {};
  const prev = state.practiceScores[state.currentTopic][activityId];
  state.practiceScores[state.currentTopic][activityId] = {correct, total, n: ((prev&&prev.n)||(prev?1:0)) + 1, at: Date.now()};
  renderPracticeScoreBar();
  saveProgress();
}
// Practice % = sum of correct answers across all attempted activities / sum of total questions in those activities.
// Activities never attempted simply don't contribute to the denominator (can't be "wrong" if never tried).
function practiceProgressPct(topicId){
  const scores = state.practiceScores[topicId] || {};
  let correct = 0, total = 0;
  Object.values(scores).forEach(s=>{ correct += s.correct; total += s.total; });
  return total ? Math.round(correct / total * 100) : 0;
}
function renderPracticeScoreBar(){
  const el = document.getElementById('practiceScoreBar');
  if(!el) return;
  const pct = practiceProgressPct(state.currentTopic);
  el.textContent = `Điểm Luyện tập: ${pct}%`;
  renderPracticeHero();
}

// Round-robin word picker: prioritizes words this activity type hasn't covered yet for the topic,
// so that across replays every word eventually gets seen by every activity (per the "mỗi từ phải gặp
// ít nhất 1-2 dạng bài" requirement). Once all words have been seen at least once, the "unseen" pool
// resets so the cycle continues rather than running dry.
function pickRoundRobinWords(activityId, count, wordPool){
  const topicId = state.currentTopic;
  const allWords = wordPool || vocabOf(topicId);
  if(!state.practiceSeenWords[topicId]) state.practiceSeenWords[topicId] = {};
  if(!state.practiceSeenWords[topicId][activityId]) state.practiceSeenWords[topicId][activityId] = [];
  const seen = new Set(state.practiceSeenWords[topicId][activityId]);

  let unseen = allWords.filter(w=>!seen.has(w.word));
  if(unseen.length === 0){
    // Everyone's been seen at least once — reset the cycle so replay keeps rotating through all words.
    state.practiceSeenWords[topicId][activityId] = [];
    unseen = allWords.slice();
  }
  const picked = shuffle(unseen).slice(0, Math.min(count, allWords.length));
  // Mark these as seen for next time (append, dedupe via Set semantics on next read).
  state.practiceSeenWords[topicId][activityId] = [...new Set([...state.practiceSeenWords[topicId][activityId], ...picked.map(w=>w.word)])];
  return picked;
}
function renderLearnScoreBar(){
  const el = document.getElementById('learnScoreBar');
  if(!el) return;
  const pct = learnProgressPct(state.currentTopic);
  el.textContent = `Tiến độ Học: ${pct}%`;
}

function renderTopicGrid(){
  const grid = document.getElementById('topicGrid');
  renderLevelNav();
  grid.innerHTML = topicsInSel().map(t=>{
    const p = topicProgress(t.id);
    return `
    <div class="topic-card" data-topic="${t.id}" style="border-color:${t.color}55;">
      <span class="star-row">${p.stars>0 ? '★'.repeat(Math.min(3,Math.round(p.stars/Math.max(1,p.maxStars)*3))) : ''}</span>
      <span class="word-count">${t.words.length} từ</span>
      <div class="mascot">${mascotSvg(t.id)}</div>
      ${t.level==='pre' ? `<span class="unit-tag">${t.skill==='part1' ? 'Listening Part 1' : `Unit ${t.unit} · ${t.skill==='listening'?'Listening':t.skill==='speaking'?'Speaking':t.skill==='writing'?'Writing Task 1':'Reading'}`}</span>` : ''}
      <h3>${t.name}</h3>
      <p>${t.desc}</p>
      <div class="progress-track"><div class="progress-fill" style="width:${Math.round(p.done/p.total*100)}%;background:${t.color};"></div></div>
      <div class="progress-label">${p.done}/${p.total} đã học · ${p.mastered} đã thuộc</div>
      <div class="sec-chips">${secChips(t.id)}</div>
    </div>`;
  }).join('');
  grid.querySelectorAll('.topic-card').forEach(card=>{
    card.addEventListener('click', ()=> openTopic(card.dataset.topic));
  });
  renderReviewBanner();
}

function openTopic(topicId){
  clearAllTimers();
  state.currentTopic = topicId;
  state.journey = null;
  const topic = TOPICS.find(t=>t.id===topicId);
  document.getElementById('topicScreen').style.display = 'none';
  document.getElementById('topicWorkspace').style.display = 'block';
  document.getElementById('topicHeaderMascot').innerHTML = mascotSvg(topicId);
  document.getElementById('topicHeaderTitle').textContent = topicName(topicId);
  document.getElementById('topicHeaderDesc').textContent = topic.desc;

  // reset to Learn tab
  document.querySelectorAll('nav.sections button').forEach(b=>b.classList.remove('active'));
  document.querySelector('nav.sections button[data-panel="learn"]').classList.add('active');
  document.querySelectorAll('.panel').forEach(p=>p.classList.remove('active'));
  document.getElementById('panel-learn').classList.add('active');

  showLearn();
  renderActivityGrid();
  renderPracticeScoreBar();
  document.getElementById('exerciseArea').innerHTML = '';
  updateSectionScores();
}

document.getElementById('backToTopics').addEventListener('click', ()=>{
  clearAllTimers();
  document.getElementById('topicWorkspace').style.display = 'none';
  document.getElementById('topicScreen').style.display = 'block';
  renderTopicGrid();
});

/* ===================== NAV TABS (Learn/Practice/Use/Review) ===================== */
document.querySelectorAll('nav.sections button').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    clearAllTimers();
    document.querySelectorAll('nav.sections button').forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    document.querySelectorAll('.panel').forEach(p=>p.classList.remove('active'));
    document.getElementById('panel-'+btn.dataset.panel).classList.add('active');
    if(btn.dataset.panel==='review') renderReview();
    if(btn.dataset.panel==='learn') showLearn();
    if(btn.dataset.panel==='game') showGame();
    if(btn.dataset.panel==='dictation') renderDictation();
    if(btn.dataset.panel==='use') renderUseTask();
    if(btn.dataset.panel==='practice'){ document.getElementById('exerciseArea').innerHTML = ''; renderActivityGrid(); }
  });
});

function clearAllTimers(){
  arStop();
  if(state.battle && state.battle.timer){
    clearInterval(state.battle.timer);
    state.battle.timer = null;
  }
  if(state.pendingTimeout){
    clearTimeout(state.pendingTimeout);
    state.pendingTimeout = null;
  }
}

function renderTopicGridIfVisible(){
  if(document.getElementById('topicScreen').style.display!=='none'){
    renderTopicGrid();
  }
}

/* ===================================================================
   WORD JOURNEY ENGINE
   Each word goes through a fixed chain of 5 stations:
     0. Discover (multi-sensory intro, no scoring pressure)
     1. Listen & Repeat (pronunciation practice)
     2. Picture Match (recognize meaning via image)
     3. Letter Builder (spelling)
     4. Sentence Fit (use in context)
   Finishing station 4 auto-advances to the next word in the topic.
   Finishing the last word shows a topic celebration screen.
   =================================================================== */

const JOURNEY_STEPS = [
  {id:'discover', title:'Khám phá từ mới', kicker:'Bước 1 / 5 · Khám phá'},
  {id:'quick-true-false', title:'Chọn nghĩa nhanh', kicker:'Bước 2 / 5 · Chọn nghĩa nhanh'},
  {id:'listen-guess-meaning', title:'Nghe đoán nghĩa', kicker:'Bước 3 / 5 · Nghe đoán nghĩa'},
  {id:'letter-builder', title:'Ghép chữ', kicker:'Bước 4 / 5 · Ghép chữ'},
  {id:'sentence-fit', title:'Điền từ vào câu', kicker:'Bước 5 / 5 · Dùng trong câu'}
];

const COMPANION_LINES = [
  "Tuyệt vời! Mình tự hào về bạn quá!",
  "Đúng rồi đó! Tiếp tục như vậy nhé!",
  "Bạn học nhanh thật đấy!",
  "Một từ mới nữa đã nằm trong đầu bạn rồi!",
  "Cố lên, sắp xong chủ đề này rồi!",
  "Mình thích cách bạn học từ vựng đó!"
];
const COMPANION_LINES_ENCOURAGE = [
  "Không sao đâu, thử lại lần nữa nhé!",
  "Gần đúng rồi, mình tin bạn làm được!",
  "Học từ sai cũng là một cách nhớ lâu hơn đó!",
  "Bình tĩnh, nhìn kỹ lại rồi chọn lại nhé!"
];

function showJourneyMap(){
  document.getElementById('journeyStationView').style.display = 'none';
  document.getElementById('journeyStationView').innerHTML = '';
  document.getElementById('journeyMapView').style.display = 'block';
  state.journey = null;
  renderJourneyMap();
}

function renderJourneyMap(){
  const list = vocabOf(state.currentTopic);
  document.getElementById('journeyMascot').innerHTML = currentMascotSvg();
  const p = topicProgress(state.currentTopic);
  document.getElementById('journeyStarsTotal').textContent = `★ ${p.stars} / ${p.maxStars}`;
  renderLearnScoreBar();
  const allDone = p.done === list.length;
  document.getElementById('journeySpeech').textContent = allDone
    ? "Bạn đã hoàn thành toàn bộ chủ đề này! Có thể học lại để lấy thêm sao nhé."
    : "Chào bạn! Cùng đi theo từng bước trên hành trình từ vựng này nhé!";

  const track = document.getElementById('journeyTrack');
  let currentNodeIdx = -1; // first unlocked-but-not-done node, for "jump to current" button
  track.innerHTML = list.map((w,i)=>{
    const key = statusKey(state.currentTopic, w.word);
    const stars = state.wordStars[key] || 0;
    const isDone = stars > 0;
    const isUnlocked = true;
    const isBoss = i === list.length-1;
    let cls = 'j-node';
    if(!isUnlocked) cls += ' locked';
    else if(isDone) cls += ' done';
    else { cls += ' current'; if(currentNodeIdx===-1) currentNodeIdx = i; }
    if(isBoss) cls += ' boss';
    const circleContent = isBoss && !isDone ? '' : (isDone ? '✓' : (i+1));
    const groupHeader = w.groupLabel ? `<div class="j-group-label" data-group-idx="${i}"><span>${w.groupLabel}</span></div>` : '';
    return `${groupHeader}<div class="${cls}" data-idx="${i}" data-unlocked="${isUnlocked?'1':'0'}">
      <div class="j-circle">${circleContent}</div>
      <div class="j-stars">${[1,2,3].map(n=>`<span class="${n<=stars?'':'off'}">★</span>`).join('')}</div>
      <div class="j-label">${w.word.split(' ')[0]}</div>
    </div>`;
  }).join('');

  track.querySelectorAll('.j-node').forEach(node=>{
    node.addEventListener('click', ()=>{
      if(node.dataset.unlocked!=='1') return;
      startWordStation(Number(node.dataset.idx));
    });
  });

  const bonusBtn = document.getElementById('mapBonusBtn');
  if(bonusBtn){
    bonusBtn.onclick = ()=>{
      document.getElementById('journeyMapView').style.display = 'none';
      document.getElementById('journeyStationView').style.display = 'block';
      showBonusPicker();
    };
  }

  // "Jump to current position" floating button — only useful for long maps
  let jumpBtn = document.getElementById('jumpToCurrentBtn');
  if(list.length > 12){
    if(!jumpBtn){
      jumpBtn = document.createElement('button');
      jumpBtn.id = 'jumpToCurrentBtn';
      jumpBtn.className = 'jump-current-btn';
      jumpBtn.innerHTML = '↓ Vị trí hiện tại';
      document.getElementById('journeyMapView').appendChild(jumpBtn);
    }
    jumpBtn.style.display = (currentNodeIdx===-1) ? 'none' : 'flex';
    jumpBtn.onclick = ()=>{
      const target = track.querySelector(`.j-node[data-idx="${currentNodeIdx===-1 ? list.length-1 : currentNodeIdx}"]`);
      if(target) target.scrollIntoView({behavior:'smooth', block:'center'});
    };
  } else if(jumpBtn){
    jumpBtn.style.display = 'none';
  }
}

function startWordStation(wordIdx){
  clearAllTimers();
  const list = vocabOf(state.currentTopic);
  if(wordIdx>=list.length) return;
  state.journey = {
    wordIdx,
    stepIdx: 0,
    mistakesThisWord: 0,
    usedHintThisWord: false
  };
  document.getElementById('journeyMapView').style.display = 'none';
  document.getElementById('journeyStationView').style.display = 'block';
  renderStationStep();
}

function exitToMap(){
  clearAllTimers();
  showJourneyMap();
}

function currentJourneyWord(){
  const list = vocabOf(state.currentTopic);
  return list[state.journey.wordIdx];
}

function stationShell(stepIdx, innerHtml){
  if(stepIdx === undefined || stepIdx === null) stepIdx = state.journey.stepIdx;
  const v = currentJourneyWord();
  const step = JOURNEY_STEPS[stepIdx];
  const bars = JOURNEY_STEPS.map((s,i)=>{
    const cls = i<stepIdx ? 'done' : (i===stepIdx ? 'current' : '');
    return `<div class="seg ${cls}"><div class="fill"></div></div>`;
  }).join('');
  document.getElementById('journeyStationView').innerHTML = `
    <div class="step-shell">
      <div class="step-progress-bar">${bars}</div>
      <div class="step-top-row">
        <button class="step-exit" id="stepExitBtn">← Quay lại bản đồ</button>
        <span class="step-word-chip">${v.word}</span>
        <span class="step-skips"><button class="step-skip" id="stepSkipStep" title="Bỏ qua bước này">Bỏ qua bước ›</button><button class="step-skip known" id="stepSkipWord" title="Em đã thuộc từ này">⏭ Đã thuộc, bỏ qua từ</button></span>
      </div>
      <div class="step-body">
        <div class="step-inner">
          <div class="step-kicker">${step.kicker}</div>
          ${innerHtml}
        </div>
      </div>
    </div>`;
  document.getElementById('stepExitBtn').addEventListener('click', exitToMap);
  document.getElementById('stepSkipStep').addEventListener('click', ()=>{ clearAllTimers(); advanceStep(); });
  document.getElementById('stepSkipWord').addEventListener('click', skipKnownWord);
}
function skipKnownWord(){
  clearAllTimers();
  const v = currentJourneyWord();
  const key = statusKey(state.currentTopic, v.word);
  state.wordStars[key] = Math.max(state.wordStars[key]||0, 2);
  state.status[key] = 'mastered';
  srsAfterJourney(key, 2);
  addXp(10);
  renderTopicGridIfVisible();
  const list = vocabOf(state.currentTopic);
  const next = list.findIndex((w,i)=> i>state.journey.wordIdx && !(state.wordStars[statusKey(state.currentTopic, w.word)]>0));
  if(next>=0) startWordStation(next);
  else if(state.journey.wordIdx+1 < list.length) startWordStation(state.journey.wordIdx+1);
  else showJourneyMap();
}

function advanceStep(){
  state.journey.stepIdx++;
  if(state.journey.stepIdx >= JOURNEY_STEPS.length){
    finishWordStation();
  } else {
    renderStationStep();
  }
}

function renderStationStep(){
  const step = JOURNEY_STEPS[state.journey.stepIdx];
  if(step.id==='discover') return renderDiscoverStep();
  if(step.id==='flashcard-flip') return renderFlashcardFlipStep();
  if(step.id==='mnemonic-board') return renderMnemonicStep();
  if(step.id==='listen-repeat') return renderListenRepeatStep();
  if(step.id==='quick-true-false') return renderQuickTrueFalseStep();
  if(step.id==='sentence-shadow') return renderSentenceShadowStep();
  if(step.id==='context-explorer') return renderContextExplorerStep();
  if(step.id==='letter-builder') return renderLetterBuilderStep();
  if(step.id==='listen-guess-meaning') return renderListenGuessMeaningStep();
  if(step.id==='sentence-fit') return renderSentenceFitStep();
}

function finishWordStation(){
  const v = currentJourneyWord();
  const key = statusKey(state.currentTopic, v.word);
  const mistakes = state.journey.mistakesThisWord;
  let stars = 3;
  if(mistakes>=1 && mistakes<=2) stars = 2;
  if(mistakes>=3) stars = 1;
  const prevStars = state.wordStars[key] || 0;
  state.wordStars[key] = Math.max(prevStars, stars);
  state.status[key] = stars>=2 ? 'mastered' : 'reviewing';
  srsAfterJourney(key, stars);
  const xpEarned = 20 + stars*10;
  addXp(xpEarned);
  fireConfetti(stars>=3 ? 26 : 14);
  renderTopicGridIfVisible();

  const list = vocabOf(state.currentTopic);
  const isLastWord = state.journey.wordIdx === list.length-1;
  const nextIdx = state.journey.wordIdx+1;

  document.getElementById('journeyStationView').innerHTML = `
    <div class="step-shell">
      <div class="step-body">
        <div class="step-inner word-done-screen">
          <div class="mascot-reaction" id="doneM">${currentMascotSvg()}</div>
          <div class="big-stars">${[1,2,3].map(n=>`<span class="${n<=stars?'on':'off'}">★</span>`).join('')}</div>
          <h3>Hoàn thành "${v.word}"!</h3>
          <p class="xp-line">+${xpEarned} XP</p>
          <div class="pg-actions" style="margin-top:18px;">
            ${isLastWord
              ? `<button class="pg-btn go" id="toCelebrate">Xem tổng kết chủ đề 🎉</button>`
              : `<button class="pg-btn go" id="toNextWord">Từ tiếp theo →</button>`}
            <button class="pg-btn alt" id="toMapFromDone">Về bản đồ</button>
          </div>
        </div>
      </div>
    </div>`;
  bounceMascot('doneM');
  if(!isLastWord){
    document.getElementById('toNextWord').addEventListener('click', ()=> startWordStation(nextIdx));
  } else {
    document.getElementById('toCelebrate').addEventListener('click', renderTopicCelebration);
  }
  document.getElementById('toMapFromDone').addEventListener('click', showJourneyMap);
}

function renderTopicCelebration(){
  const p = topicProgress(state.currentTopic);
  document.getElementById('journeyStationView').innerHTML = `
    <div class="step-shell">
      <div class="step-body">
        <div class="step-inner celebrate-screen">
          <div class="trophy">🏆</div>
          <h2>Hoàn thành ${topicName(state.currentTopic)}!</h2>
          <p>Bạn đã đi qua toàn bộ ${p.total} từ vựng trong chủ đề này.</p>
          <div class="celebrate-stats">
            <div><div class="num">${p.stars}/${p.maxStars}</div><div class="lbl">Tổng sao</div></div>
            <div><div class="num">${p.mastered}</div><div class="lbl">Đã thuộc</div></div>
            <div><div class="num">Lv.${state.level}</div><div class="lbl">Cấp độ hiện tại</div></div>
          </div>
          <div class="pg-actions">
            <button class="pg-btn go" id="celebrateToBonus">🎮 Chơi trò chơi thưởng</button>
            <button class="pg-btn alt" id="celebrateToMap">Về bản đồ</button>
            <button class="pg-btn alt" id="celebrateToPractice">Sang phần Luyện tập →</button>
          </div>
        </div>
      </div>
    </div>`;
  fireConfetti(50);
  document.getElementById('celebrateToBonus').addEventListener('click', showBonusPicker);
  document.getElementById('celebrateToMap').addEventListener('click', showJourneyMap);
  document.getElementById('celebrateToPractice').addEventListener('click', ()=>{
    document.querySelector('nav.sections button[data-panel="practice"]').click();
  });
}

/* ---- Station 0: Discover — multi-sensory intro, no right/wrong pressure ---- */
function renderDiscoverStep(){
  const v = currentJourneyWord();
  stationShell(undefined, `
    <div class="pic-frame sm">${wordPic(v)}</div>
    <div class="intro-word-card">
      <span class="word">${v.word}</span><span class="pos">${v.pos}</span>
      <div class="ipa">${v.ipa}</div>
    </div>
    <div class="audio-row">
      <button class="pg-btn" id="discPlay">▶ Nghe phát âm</button>
    </div>
    <div class="intro-meaning-block">
      <div class="vc-label">Meaning</div>
      <p>${v.meaning}</p>
      <div class="vc-label">Nghĩa tiếng Việt</div>
      <p class="vi">${v.viet}</p>
      <div class="vc-label">Example</div>
      <p class="ex">${v.example.replace(new RegExp(v.word,'i'), `<b>${v.word}</b>`)} ${sayBtn(v.example)}</p>
    </div>
    <div class="pg-actions" style="margin-top:18px;">
      <button class="pg-btn go" id="discNext">Mình đã hiểu, tiếp theo →</button>
    </div>
  `);
  document.getElementById('discPlay').addEventListener('click', ()=>speak(v.word));
  document.getElementById('discNext').addEventListener('click', advanceStep);
  speak(v.word);
  state.pendingTimeout = setTimeout(()=>speakRate(v.example), 1300);
}

/* ---- Step: Flashcard Flip (Glenn Doman style) — pure repeated exposure, no scoring ---- */
function renderFlashcardFlipStep(){
  const v = currentJourneyWord();
  let flipped = false;
  let viewCount = 0;

  function render(){
    stationShell(undefined, `
      <p class="pg-prompt" style="font-size:14px;opacity:.7;text-align:center;">Bấm vào thẻ để lật xem nghĩa — xem lại bao nhiêu lần cũng được!</p>
      <div class="fc-card-zone">
        <div class="fc-card ${flipped?'flipped':''}" id="fcCard">
          <div class="fc-face fc-front">
            <div class="fc-icon">${wordPic(v)}</div>
            <div class="fc-word">${v.word}</div>
            <div class="fc-ipa">${v.ipa}</div>
          </div>
          <div class="fc-face fc-back">
            <div class="fc-back-label">Nghĩa</div>
            <div class="fc-back-viet">${v.viet}</div>
            <div class="fc-back-en">${v.meaning}</div>
          </div>
        </div>
      </div>
      <div class="audio-row">
        <button class="pg-btn alt" id="fcPlay">▶ Nghe từ</button>
      </div>
      <div class="pg-actions" style="margin-top:16px;">
        <button class="pg-btn go" id="fcNext">Tiếp theo →</button>
      </div>
    `);
    document.getElementById('fcCard').addEventListener('click', ()=>{
      flipped = !flipped;
      viewCount++;
      render();
    });
    document.getElementById('fcPlay').addEventListener('click', (e)=>{
      e.stopPropagation();
      speak(v.word);
    });
    document.getElementById('fcNext').addEventListener('click', advanceStep);
  }
  render();
  speak(v.word);
}

/* ---- Step: Mnemonic Board (Bảng liên tưởng) — visual/sound association, no scoring ---- */
function renderMnemonicStep(){
  const v = currentJourneyWord();
  const mn = v.mnemonic || {type:'image', text:'Hãy tự nghĩ ra một hình ảnh hoặc câu chuyện để nhớ từ này nhé!'};
  const typeLabel = '🧩 Cụm từ hay gặp';
  stationShell(undefined, `
    <div class="pic-frame sm">${wordPic(v)}</div>
    <p class="pg-prompt" style="font-family:'Fraunces',serif;font-size:24px;">${v.word}</p>
    <div class="mnemonic-card">
      <div class="mnemonic-type-tag">${typeLabel}</div>
      <p class="mnemonic-text">${mn.text}</p>
    </div>
    <div class="audio-row">
      <button class="pg-btn alt" id="mnPlay">▶ Nghe từ</button>
    </div>
    <div class="pg-actions" style="margin-top:16px;">
      <button class="pg-btn go" id="mnNext">Tiếp theo →</button>
    </div>
  `);
  document.getElementById('mnPlay').addEventListener('click', ()=>speak(v.word));
  document.getElementById('mnNext').addEventListener('click', advanceStep);
}

/* ---- Station 1: Listen & Repeat — pronunciation practice ---- */
function stressHint(word){
  const syl = word.split(/[\s-]/)[0];
  if(syl.length<=4) return syl.toUpperCase();
  const mid = Math.floor(syl.length/2);
  return syl.slice(0,mid).toLowerCase()+'-'+syl.slice(mid).toUpperCase();
}

function renderListenRepeatStep(){
  const v = currentJourneyWord();
  stationShell(undefined, `
    <div class="pg-mascot-zone" id="mz-lr">${currentMascotSvg()}</div>
    <p class="pg-prompt" style="font-family:'Fraunces',serif;font-size:26px;">${v.word}</p>
    <p style="position:relative;z-index:1;text-align:center;font-family:'IBM Plex Mono',monospace;font-size:13px;color:var(--ink-soft);margin:-8px 0 14px;">${v.ipa}</p>
    <div class="audio-row">
      <button class="pg-btn" id="lrPlay">▶ Nghe mẫu</button>
      <button class="pg-btn alt" id="lrRec">● Bấm để nói lại</button>
      <button class="pg-btn alt" id="lrPlayback" style="display:none;">🔊 Nghe lại giọng mình</button>
    </div>
    <div id="lrResult" style="position:relative;z-index:1;text-align:center;margin-top:2px;font-family:'Baloo 2',sans-serif;font-weight:600;min-height:24px;"></div>
    <div class="pg-actions" style="margin-top:16px;">
      <button class="pg-btn go" id="lrNext" disabled>Tiếp theo →</button>
    </div>
  `);
  let succeeded = false;
  document.getElementById('lrPlay').addEventListener('click', ()=>speak(v.word));
  document.getElementById('lrPlayback').addEventListener('click', ()=>playLastRecording());
  document.getElementById('lrRec').addEventListener('click', (e)=>{
    const btn = e.target;
    const resultEl = document.getElementById('lrResult');
    if(btn.classList.contains('recording')){
      // currently recording -> stop now
      stopVoiceRecording();
      return;
    }
    resultEl.innerHTML = '';
    startVoiceRecording(
      ()=>{ // onStarted
        btn.classList.add('recording');
        btn.textContent = "■ Đang ghi... (bấm để dừng)";
      },
      ()=>{ // onStopped(blobUrl)
        btn.classList.remove('recording');
        btn.textContent = "● Bấm để nói lại";
        document.getElementById('lrPlayback').style.display = 'inline-flex';
        const good = Math.random() > 0.25; // pronunciation feedback still simulated; only capture/playback is real
        if(good){
          resultEl.innerHTML = `<span style="color:var(--candy-green);">Phát âm tốt! 🎉</span>`;
          bounceMascot('mz-lr');
        } else {
          resultEl.innerHTML = `<span style="color:var(--candy-yellow);">Chú ý nhấn trọng âm: ${stressHint(v.word)}</span>`;
          sadMascot('mz-lr');
          noteJourneyMistake();
        }
        if(!succeeded){ succeeded = true; document.getElementById('lrNext').disabled = false; }
      },
      (reason)=>{ // onUnavailable
        const msg = reason === 'denied'
          ? 'Bạn chưa cho phép truy cập microphone. Hãy cho phép trong trình duyệt để ghi âm.'
          : 'Trình duyệt này chưa hỗ trợ ghi âm (cần mở qua https:// hoặc localhost).';
        resultEl.innerHTML = `<span style="color:var(--candy-pink);">${msg}</span>`;
        if(!succeeded){ succeeded = true; document.getElementById('lrNext').disabled = false; }
      }
    );
  });
  document.getElementById('lrNext').addEventListener('click', advanceStep);
  speak(v.word);
}

/* ---- Step: Quick True/False meaning check — rapid active-recall repetition ---- */
function renderQuickTrueFalseStep(){
  const v = currentJourneyWord();
  const list = vocabOf(state.currentTopic);
  const others = shuffle(list.filter(x=>x.word!==v.word));

  // 3 rapid-fire rounds, each a 4-option multiple choice: correct meaning + 3 distractors
  const rounds = [];
  for(let r=0; r<3; r++){
    const distractors = others.slice(r*3, r*3+3).map(o=>o.viet);
    // If not enough distinct distractors (small topic), pad by reusing/shuffling pool
    while(distractors.length < 3){
      const fallback = others[Math.floor(Math.random()*others.length)];
      if(fallback && !distractors.includes(fallback.viet)) distractors.push(fallback.viet);
      else break;
    }
    const options = shuffle([v.viet, ...distractors]);
    rounds.push({options, answer: v.viet});
  }

  let roundIdx = 0;
  let correctCount = 0;

  function renderRound(){
    if(roundIdx >= rounds.length){
      stationShell(undefined, `
        <div class="qtf-done">
          <p class="pg-prompt" style="text-align:center;">Bạn trả lời đúng ${correctCount}/${rounds.length} câu! 🎯</p>
          <div class="pg-actions" style="margin-top:16px;justify-content:center;">
            <button class="pg-btn go" id="qtfNext">Tiếp theo →</button>
          </div>
        </div>
      `);
      document.getElementById('qtfNext').addEventListener('click', advanceStep);
      return;
    }
    const r = rounds[roundIdx];
    stationShell(undefined, `
      <div class="qtf-progress">Câu ${roundIdx+1}/${rounds.length}</div>
      <p class="pg-prompt" style="font-family:'Fraunces',serif;font-size:26px;text-align:center;">${v.word}</p>
      <p class="qtf-statement">nghĩa là gì?</p>
      <div class="pg-choice-grid" id="qtfChoices"></div>
      <div id="qtfFb" class="qtf-feedback"></div>
    `);
    document.getElementById('qtfChoices').innerHTML = r.options.map(o=>
      `<button class="pg-choice" data-opt="${o}">${o}</button>`).join('');
    let answered = false;
    document.querySelectorAll('#qtfChoices .pg-choice').forEach(btn=>{
      btn.addEventListener('click', ()=>{
        if(answered) return;
        answered = true;
        document.querySelectorAll('#qtfChoices .pg-choice').forEach(b=>b.disabled=true);
        const isCorrect = (btn.dataset.opt === r.answer);
        const fb = document.getElementById('qtfFb');
        if(isCorrect){
          correctCount++;
          btn.classList.add('correct');
          fb.innerHTML = `<span style="color:var(--candy-green);">Chính xác! 🎉</span>`;
        } else {
          btn.classList.add('wrong');
          document.querySelector(`#qtfChoices [data-opt="${r.answer}"]`)?.classList.add('correct');
          fb.innerHTML = `<span style="color:var(--candy-pink);">Chưa đúng — nghĩa đúng là "${r.answer}"</span>`;
          noteJourneyMistake();
        }
        state.pendingTimeout = setTimeout(()=>{ roundIdx++; renderRound(); }, 1300);
      });
    });
  }
  renderRound();
}

/* ---- Step: Sentence Shadowing — hear the full example sentence, then repeat it back ---- */
function renderSentenceShadowStep(){
  const v = currentJourneyWord();
  let hasListened = false;
  let hasRepeated = false;

  function render(){
    stationShell(undefined, `
      <div class="pg-mascot-zone" id="mz-shadow">${currentMascotSvg()}</div>
      <p class="shadow-sentence">${v.example.replace(new RegExp(v.word,'i'), `<b>${v.word}</b>`)}</p>
      <div class="audio-row">
        <button class="pg-btn" id="shadowPlay">▶ Nghe cả câu</button>
        <button class="pg-btn alt" id="shadowRec">● Lặp lại câu này</button>
        <button class="pg-btn alt" id="shadowPlayback" style="display:none;">🔊 Nghe lại giọng mình</button>
      </div>
      <div id="shadowResult" class="shadow-result"></div>
      <div class="pg-actions" style="margin-top:16px;">
        <button class="pg-btn go" id="shadowNext" ${hasRepeated?'':'disabled'}>Tiếp theo →</button>
      </div>
    `);
    document.getElementById('shadowPlay').addEventListener('click', ()=>{
      hasListened = true;
      speak(v.example);
    });
    document.getElementById('shadowPlayback').addEventListener('click', ()=>playLastRecording());
    document.getElementById('shadowRec').addEventListener('click', (e)=>{
      const btn = e.target;
      const resultEl = document.getElementById('shadowResult');
      if(btn.classList.contains('recording')){
        stopVoiceRecording();
        return;
      }
      resultEl.innerHTML = '';
      startVoiceRecording(
        ()=>{
          btn.classList.add('recording');
          btn.textContent = '■ Đang ghi... (bấm để dừng)';
        },
        ()=>{
          btn.classList.remove('recording');
          btn.textContent = '● Lặp lại câu này';
          document.getElementById('shadowPlayback').style.display = 'inline-flex';
          resultEl.innerHTML = `<span style="color:var(--candy-green);">Tốt lắm! Câu này đã quen hơn rồi đó 🎉</span>`;
          bounceMascot('mz-shadow');
          if(!hasRepeated){
            hasRepeated = true;
            const nextBtn = document.getElementById('shadowNext');
            if(nextBtn) nextBtn.disabled = false;
          }
        },
        (reason)=>{
          const msg = reason === 'denied'
            ? 'Bạn chưa cho phép truy cập microphone. Hãy cho phép trong trình duyệt để ghi âm.'
            : 'Trình duyệt này chưa hỗ trợ ghi âm (cần mở qua https:// hoặc localhost).';
          resultEl.innerHTML = `<span style="color:var(--candy-pink);">${msg}</span>`;
          if(!hasRepeated){
            hasRepeated = true;
            const nextBtn = document.getElementById('shadowNext');
            if(nextBtn) nextBtn.disabled = false;
          }
        }
      );
    });
    document.getElementById('shadowNext').addEventListener('click', advanceStep);
  }
  render();
  speak(v.example);
}

/* ---- Step: Context Explorer (Ngữ cảnh mở rộng) — browse multiple example sentences, no scoring ---- */
function renderContextExplorerStep(){
  const v = currentJourneyWord();
  const allExamples = [v.example, ...(v.examples || [])];
  let idx = 0;

  function highlight(sentence){
    return sentence.replace(new RegExp(v.word,'i'), `<b>${v.word}</b>`);
  }

  function render(){
    stationShell(undefined, `
      <div class="pg-mascot-zone" id="mz-context">${currentMascotSvg()}</div>
      <div class="ctx-progress">Câu ${idx+1}/${allExamples.length}</div>
      <p class="shadow-sentence ctx-sentence">${highlight(allExamples[idx])}</p>
      <div class="audio-row">
        <button class="pg-btn" id="ctxPlay">▶ Nghe câu này</button>
      </div>
      <div class="ctx-nav-row">
        <button class="pg-btn alt" id="ctxPrev" ${idx===0?'disabled':''}>← Câu trước</button>
        <button class="pg-btn alt" id="ctxNextSentence" ${idx===allExamples.length-1?'disabled':''}>Câu khác →</button>
      </div>
      <div class="pg-actions" style="margin-top:16px;">
        <button class="pg-btn go" id="ctxDone">Tiếp theo →</button>
      </div>
    `);
    document.getElementById('ctxPlay').addEventListener('click', ()=>speak(allExamples[idx]));
    document.getElementById('ctxPrev').addEventListener('click', ()=>{ if(idx>0){ idx--; bounceMascot('mz-context'); render(); } });
    document.getElementById('ctxNextSentence').addEventListener('click', ()=>{ if(idx<allExamples.length-1){ idx++; bounceMascot('mz-context'); render(); } });
    document.getElementById('ctxDone').addEventListener('click', advanceStep);
  }
  render();
  speak(allExamples[0]);
}

/* ---- Station 3: Letter Builder — spelling practice (word hidden; per-letter delete) ---- */
function renderLetterBuilderStep(){
  const v = currentJourneyWord();
  const isLong = v.word.trim().split(/\s+/).length > 3;
  const units = isLong ? v.word.trim().toLowerCase().split(/\s+/) : v.word.replace(/\s/g,'').toLowerCase().split('');
  const cleanWord = { length: units.length };
  const target = units.join(isLong ? ' ' : '');
  const letters = shuffle(units.slice());
  const up = x => isLong ? x : x.toUpperCase();
  const wide = isLong ? ' style="width:auto;min-width:44px;padding:0 10px;font-size:15px;text-transform:none;"' : '';
  // built: array of tile-indices (into `letters`) in the order placed, same length as filled slots
  let built = [];
  let firstWrongCounted = false;

  function usedSet(){ return new Set(built); }

  function render(){
    const used = usedSet();
    stationShell(undefined, `
      <div class="pic-frame sm">${wordPic(v)}</div>
      <p class="pg-prompt" style="font-size:16px;">${isLong ? 'Sắp xếp các từ để tạo thành cụm đúng' : 'Ghép các chữ cái để tạo thành từ đúng'} (${v.viet})</p>
      <div class="letter-slots" id="slots"></div>
      <div class="letter-tiles" id="tiles"></div>
      <div class="pg-feedback" id="lbFb"></div>
      <div class="pg-actions">
        <button class="pg-btn alt" id="backspaceBtn" ${built.length===0?'disabled':''}>⌫ Xóa 1 chữ</button>
        <button class="pg-btn" id="checkSpell" ${built.length<cleanWord.length?'disabled':''}>Kiểm tra</button>
      </div>
    `);
    document.getElementById('slots').innerHTML = units.map((_,slotPos)=>{
      const tileIdx = built[slotPos];
      const hasLetter = tileIdx !== undefined;
      return `<div class="letter-slot ${hasLetter?'filled':''}" data-slot="${slotPos}"${wide}>${hasLetter ? escHtml(up(letters[tileIdx])) : ''}</div>`;
    }).join('');
    document.getElementById('tiles').innerHTML = letters.map((l,i)=>
      `<div class="letter-tile ${used.has(i)?'used':''}" data-idx="${i}"${wide}>${escHtml(up(l))}</div>`).join('');

    // Tap an available tile to place it in the next empty slot
    document.querySelectorAll('.letter-tile').forEach(t=>{
      const idx = Number(t.dataset.idx);
      if(used.has(idx)) return;
      t.addEventListener('click', ()=>{
        if(built.length>=cleanWord.length) return;
        built.push(idx);
        render();
      });
    });
    // Tap a FILLED slot to remove just that one letter (shifts later letters back to tiles)
    document.querySelectorAll('.letter-slot.filled').forEach(s=>{
      s.addEventListener('click', ()=>{
        const slotPos = Number(s.dataset.slot);
        built.splice(slotPos, 1);
        render();
      });
    });
    document.getElementById('backspaceBtn').addEventListener('click', ()=>{
      if(built.length===0) return;
      built.pop();
      render();
    });
    document.getElementById('checkSpell').addEventListener('click', ()=>{
      if(built.length<cleanWord.length) return;
      const attempt = built.map(i=>letters[i]).join(isLong ? ' ' : '');
      const fb = document.getElementById('lbFb');
      fb.classList.add('show');
      if(attempt===target){
        fb.classList.add('ok'); fb.textContent = `Chính xác! "${v.word}" — ${v.viet}.`;
        state.pendingTimeout = setTimeout(advanceStep, 1200);
      } else {
        fb.classList.remove('ok'); fb.classList.add('bad');
        fb.innerHTML = `Chưa đúng — đáp án là <b>${v.word}</b> (${v.viet}). Không sao, mình học tiếp nhé!`;
        if(!firstWrongCounted){ firstWrongCounted = true; noteJourneyMistake(); }
        speak(v.word);
        document.getElementById('checkSpell').style.display = 'none';
        document.getElementById('backspaceBtn').style.display = 'none';
        document.querySelectorAll('.letter-tile,.letter-slot').forEach(x=> x.style.pointerEvents = 'none');
        fb.insertAdjacentHTML('afterend', `<div class="pg-actions" style="margin-top:8px;"><button class="pg-btn go" id="lbContinue">Tiếp tục →</button></div>`);
        document.getElementById('lbContinue').addEventListener('click', advanceStep);
      }
    });
  }
  render();
}

/* ---- Step: Listen & Guess Meaning — audio only, no text, pick the correct Vietnamese meaning ---- */
function renderListenGuessMeaningStep(){
  const v = currentJourneyWord();
  const list = vocabOf(state.currentTopic);
  const distractor = shuffle(list.filter(x=>x.word!==v.word))[0];
  const options = shuffle([v.viet, distractor.viet]);
  let playCount = 0;

  function render(){
    stationShell(undefined, `
      <p class="pg-prompt" style="text-align:center;">Nghe kỹ rồi chọn đúng nghĩa của từ:</p>
      <div class="audio-row" style="margin:14px 0 22px;">
        <button class="pg-btn lgm-play" id="lgmPlay">🔊 Nghe lại</button>
      </div>
      <div class="pg-choice-grid" id="lgmChoices"></div>
      <div class="pg-feedback" id="lgmFb"></div>
    `);
    document.getElementById('lgmChoices').innerHTML = options.map(o=>
      `<button class="pg-choice" data-opt="${o}">${o}</button>`).join('');
    document.getElementById('lgmPlay').addEventListener('click', ()=>{ playCount++; speak(v.word); });
    document.querySelectorAll('#lgmChoices .pg-choice').forEach(btn=>{
      btn.addEventListener('click', ()=>{
        document.querySelectorAll('#lgmChoices .pg-choice').forEach(b=>b.disabled=true);
        const fb = document.getElementById('lgmFb');
        fb.classList.add('show');
        if(btn.dataset.opt===v.viet){
          btn.classList.add('correct');
          fb.classList.add('ok'); fb.textContent = `Đúng rồi! "${v.word}" nghĩa là "${v.viet}".`;
        } else {
          btn.classList.add('wrong');
          document.querySelector(`#lgmChoices [data-opt="${v.viet}"]`).classList.add('correct');
          fb.classList.add('bad'); fb.textContent = `Chưa đúng. Đáp án: "${v.viet}".`;
          noteJourneyMistake();
        }
        state.pendingTimeout = setTimeout(advanceStep, 1400);
      });
    });
  }
  render();
  speak(v.word);
}

/* ---- Station 4: Sentence Fit — use the word in context ---- */
function renderSentenceFitStep(){
  const v = currentJourneyWord();
  const list = vocabOf(state.currentTopic);
  const blanked = v.example.replace(new RegExp(v.word, 'i'), '__________');
  const distractors = shuffle(list.filter(x=>x.word!==v.word)).slice(0,3).map(x=>x.word);
  const options = shuffle([v.word, ...distractors]);
  stationShell(undefined, `
    <p class="pg-prompt">${blanked} ${sayBtn(v.example)}</p>
    <div class="pg-choice-grid" id="sfChoices"></div>
    <div class="pg-feedback" id="sfFb"></div>
  `);
  state.pendingTimeout = setTimeout(()=>speakRate(v.example), 400);
  document.getElementById('sfChoices').innerHTML = options.map(o=>
    `<button class="pg-choice" data-opt="${o}">${o}</button>`).join('');
  document.querySelectorAll('#sfChoices .pg-choice').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      document.querySelectorAll('#sfChoices .pg-choice').forEach(b=>b.disabled=true);
      const fb = document.getElementById('sfFb');
      fb.classList.add('show');
      if(btn.dataset.opt===v.word){
        btn.classList.add('correct');
        fb.classList.add('ok'); fb.textContent = "Đúng! Từ này dùng tự nhiên trong câu này.";
      } else {
        btn.classList.add('wrong');
        document.querySelector(`#sfChoices [data-opt="${v.word}"]`).classList.add('correct');
        fb.classList.add('bad'); fb.textContent = `Chưa đúng. Đáp án: "${v.word}".`;
        noteJourneyMistake();
      }
      state.pendingTimeout = setTimeout(advanceStep, 1400);
    });
  });
}
/* ===================== PRACTICE ===================== */
const ACTIVITIES = [
  {id:'guess', icon:'🔍', title:'Guess the Word', desc:'Đoán từ qua 3 gợi ý, đoán sớm được nhiều điểm hơn.'},
  {id:'match-def', icon:'🔗', title:'Match Definition', desc:'Nối từ vựng với định nghĩa tiếng Anh.'},
  {id:'collocation', icon:'🧩', title:'Collocation Builder', desc:'Ghép hai phần thành cụm từ hay gặp.'},
  {id:'word-family', icon:'🌳', title:'Word Family', desc:'Chọn đúng dạng từ (verb/noun/adj) trong câu.'},
  {id:'error', icon:'🛠️', title:'Error Correction', desc:'Tìm và chọn cách sửa lỗi collocation sai.'},
  {id:'sorting', icon:'📂', title:'Topic Sorting', desc:'Phân loại từ vựng đa-chủ đề vào đúng nhóm.'}
];

const PR_COLORS = {guess:['#D8ECFF','#2A8FC8'], 'match-def':['#DDF7E2','#2C8443'], collocation:['#FFF0C2','#D9A21C'], 'word-family':['#EDE5FF','#6A48CC'], error:['#FFE0EA','#D63A68'], sorting:['#E3F4F1','#1F8C7E']};
function renderPracticeHero(){
  const el = document.getElementById('practiceHero');
  if(!el || !state.currentTopic) return;
  const sc = state.practiceScores[state.currentTopic] || {};
  const played = Object.keys(sc).length;
  const pct = practiceProgressPct(state.currentTopic);
  el.innerHTML = `
    <div class="pr-ic">${picImg('Video game') || '🎮'}</div>
    <div class="grow"><h3>${played ? (pct>=80 ? 'Phong độ đỉnh cao! 🔥' : 'Luyện thêm để lên điểm nhé!') : 'Sẵn sàng luyện tập chưa?'}</h3>
      <p>${ACTIVITIES.length} dạng bài · em đã chơi ${played}/${ACTIVITIES.length} · mỗi lượt đi hết ${vocabOf(state.currentTopic).length} từ của unit</p></div>
    <div class="pr-ring" style="--p:${pct}"><span>${pct}%</span></div>`;
}
function renderActivityGrid(){
  renderPracticeHero();
  const sc = state.practiceScores[state.currentTopic] || {};
  document.getElementById('activityGrid').style.display = '';
  document.getElementById('activityGrid').innerHTML = ACTIVITIES.map(a=>{
    const c = PR_COLORS[a.id] || ['#D8ECFF','#2A8FC8'];
    const s = sc[a.id];
    return `
    <div class="activity-card" data-id="${a.id}" style="--ac:${c[0]};--ac2:${c[1]}">
      ${s ? `<span class="pr-score">${Math.round(s.correct/Math.max(1,s.total)*100)}%</span>` : ''}
      <div class="ic">${a.icon}</div>
      <h3>${a.title}</h3>
      <p>${a.desc}</p>
      <span class="pr-play">${s ? '↻ Chơi lại' : '▶ Chơi'}</span>
    </div>`; }).join('');
  document.querySelectorAll('.activity-card').forEach(c=>{
    c.addEventListener('click', ()=>launchActivity(c.dataset.id));
  });
}
function exerciseShell(innerHtml){
  document.getElementById('activityGrid').style.display = 'none';
  document.getElementById('exerciseArea').innerHTML = `
    <div class="exercise-box">
      <button class="back-link" id="backToGrid">← Quay lại danh sách</button>
      ${innerHtml}
    </div>`;
  document.getElementById('backToGrid').addEventListener('click', ()=>{
    document.getElementById('exerciseArea').innerHTML = '';
    renderActivityGrid();
  });
}
function launchActivity(id){
  if(id==='guess') return runGuessWord();
  if(id==='match-def') return runMatchDef();
  if(id==='collocation') return runCollocation();
  if(id==='word-family') return runWordFamily();
  if(id==='error') return runErrorCorrection();
  if(id==='sorting') return runSorting();
}

/* ---- Guess the Word ---- */
function runGuessWord(){
  const QUESTIONS_PER_ROUND = vocabOf(state.currentTopic).length;
  const words = state.practiceTargetWord
    ? [state.practiceTargetWord]
    : pickRoundRobinWords('guess', QUESTIONS_PER_ROUND);
  let qIdx = 0;
  let correctCount = 0;

  function renderQuestion(){
    if(qIdx >= words.length){
      recordActivityResult('guess', correctCount, words.length);
      exerciseShell(`
        <div class="q-progress">GUESS THE WORD — HOÀN THÀNH</div>
        <p class="q-prompt">Bạn đã đoán đúng ${correctCount}/${words.length} từ trong lượt này! 🎯</p>
        <button class="next-btn" id="guessAgain">Làm lượt mới</button>
      `);
      document.getElementById('guessAgain').addEventListener('click', runGuessWord);
      return;
    }
    const v = words[qIdx];
    const clues = [
      `This word is related to "${topicById(state.currentTopic).name}".`,
      `Meaning: ${v.meaning}.`,
      `It often appears in: "${v.example.replace(new RegExp(v.word,'i'), '_____')}"`
    ];
    let clueIdx = 0;
    let answered = false;
    const points = [100,70,50];
    function render(){
      exerciseShell(`
        <div class="q-progress">GUESS THE WORD · Câu ${qIdx+1}/${words.length}</div>
        <p class="q-prompt">Đoán từ vựng dựa trên các gợi ý:</p>
        <div id="cluesList" style="margin-bottom:16px;font-size:14.5px;color:var(--ink-soft);line-height:1.8;"></div>
        <input id="guessInput" placeholder="Nhập từ bạn đoán..." style="width:100%;padding:10px 12px;border:1.5px solid var(--rule);border-radius:8px;font-size:15px;margin-bottom:12px;">
        <div style="display:flex;gap:10px;">
          <button class="next-btn" id="submitGuess">Kiểm tra</button>
          <button class="next-btn" id="moreClue" style="background:var(--ink-soft);">+ Gợi ý khác</button>
        </div>
        <div class="feedback" id="guessFeedback"></div>
      `);
      document.getElementById('cluesList').innerHTML = clues.slice(0,clueIdx+1).map((c,i)=>`<div>Clue ${i+1}: ${c}</div>`).join('');
      document.getElementById('moreClue').style.display = (clueIdx>=2 || answered) ? 'none' : 'inline-block';
      document.getElementById('moreClue').addEventListener('click', ()=>{ clueIdx++; render(); });
      document.getElementById('submitGuess').addEventListener('click', ()=>{
        if(answered) return;
        const guess = document.getElementById('guessInput').value.trim().toLowerCase();
        const fb = document.getElementById('guessFeedback');
        fb.classList.add('show');
        const isCorrect = guess === v.word.toLowerCase();
        if(isCorrect){
          const earned = points[clueIdx];
          addXp(earned);
          correctCount++;
          fb.classList.add('ok');
          fb.textContent = `Chính xác! "${v.word}" — bạn được +${earned} điểm.`;
        } else {
          fb.classList.remove('ok');
          fb.textContent = `Chưa đúng. Đáp án là "${v.word}".`;
        }
        answered = true;
        document.getElementById('submitGuess').disabled = true;
        document.getElementById('moreClue').style.display = 'none';
        state.pendingTimeout = setTimeout(()=>{ qIdx++; renderQuestion(); }, 1400);
      });
    }
    render();
  }
  renderQuestion();
}

/* ---- Match Definition ---- */
function runMatchDef(){
  const BATCH_SIZE = 8;
  let pool;
  if(state.practiceTargetWord){
    const allWords = vocabOf(state.currentTopic);
    const others = shuffle(allWords.filter(w=>w.word!==state.practiceTargetWord.word)).slice(0,BATCH_SIZE-1);
    pool = shuffle([state.practiceTargetWord, ...others]);
  } else {
    pool = pickRoundRobinWords('match-def', BATCH_SIZE);
  }
  const words = [...pool];
  const defs = shuffle([...pool]);
  let selectedWord = null;
  let matched = new Set();
  let mistakes = 0;
  let recorded = false;
  function render(){
    exerciseShell(`
      <div class="q-progress">MATCH WORD WITH DEFINITION · ${pool.length} từ</div>
      <p class="q-prompt">Chọn một từ, sau đó chọn định nghĩa tương ứng.</p>
      <div class="match-grid">
        <div class="match-col"><h4>Words</h4><div id="wordCol"></div></div>
        <div class="match-col"><h4>Definitions</h4><div id="defCol"></div></div>
      </div>
      <div class="feedback show ok" id="matchStatus"></div>
    `);
    const wordCol = document.getElementById('wordCol');
    const defCol = document.getElementById('defCol');
    wordCol.innerHTML = words.map(w=>`<div class="drag-item" data-word="${w.word}" style="${matched.has(w.word)?'opacity:.35;cursor:default;background:var(--moss-soft);':''}">${w.word} ${sayBtn(w.word)}</div>`).join('');
    defCol.innerHTML = defs.map(d=>`<div class="drag-item" data-defword="${d.word}" style="${matched.has(d.word)?'opacity:.35;cursor:default;background:var(--moss-soft);':''}">${d.meaning} ${sayBtn(d.meaning)}</div>`).join('');
    wordCol.querySelectorAll('.drag-item').forEach(el=>{
      if(matched.has(el.dataset.word)) return;
      el.addEventListener('click', ()=>{
        wordCol.querySelectorAll('.drag-item').forEach(x=>x.style.borderColor='var(--navy)');
        selectedWord = el.dataset.word;
        el.style.borderColor = 'var(--rust)';
      });
    });
    defCol.querySelectorAll('.drag-item').forEach(el=>{
      if(matched.has(el.dataset.defword)) return;
      el.addEventListener('click', ()=>{
        if(!selectedWord) return;
        if(selectedWord === el.dataset.defword){
          matched.add(selectedWord); addXp(20);
          selectedWord = null; render();
          if(matched.size===pool.length && !recorded){
            recorded = true;
            recordActivityResult('match-def', pool.length, pool.length + mistakes);
          }
        } else {
          mistakes++;
          el.style.borderColor = 'var(--danger)';
          setTimeout(()=>{ el.style.borderColor='var(--navy)'; },400);
        }
      });
    });
    document.getElementById('matchStatus').innerHTML = matched.size===pool.length
      ? `Hoàn thành! Bạn đã ghép đúng tất cả ${pool.length} từ. <button class="next-btn" id="matchAgain" style="margin-left:10px;">Làm lượt mới</button>`
      : `Đã ghép: ${matched.size}/${pool.length}`;
    if(matched.size===pool.length){
      document.getElementById('matchAgain').addEventListener('click', runMatchDef);
    }
  }
  render();
}

/* ---- Collocation Builder ---- */
const COLLO_PAIRS_REF = {};
function runCollocation(){
  /* mỗi lượt 8 cặp, ưu tiên cặp chưa gặp */
  const _all = COLLO_PAIRS_REF[state.currentTopic], _k = state.currentTopic, _seen = runCollocation.seen = runCollocation.seen || {};
  let _new = _all.filter(p=>!(_seen[_k]||[]).includes(p.l)); if(_new.length < 8){ _seen[_k] = []; _new = _all; }
  const pairs = shuffle([..._new]).slice(0, 8); _seen[_k] = [...(_seen[_k]||[]), ...pairs.map(p=>p.l)];
  let selectedLeft = null;
  let matched = new Set();
  let mistakes = 0;
  let recorded = false;
  const rightShuffled = shuffle([...pairs]);
  function render(){
    exerciseShell(`
      <div class="q-progress">COLLOCATION BUILDER</div>
      <p class="q-prompt">Ghép phần đầu ở cột trái với phần sau ở cột phải để thành cụm từ đúng.</p>
      <div class="match-grid">
        <div class="match-col"><h4>Phần đầu</h4><div id="leftCol"></div></div>
        <div class="match-col"><h4>Phần sau</h4><div id="rightCol"></div></div>
      </div>
      <div class="feedback show ok" id="colloStatus"></div>
    `);
    const leftCol = document.getElementById('leftCol');
    const rightCol = document.getElementById('rightCol');
    leftCol.innerHTML = pairs.map(p=>`<div class="drag-item" data-left="${p.l}" style="${matched.has(p.l)?'opacity:.35;cursor:default;background:var(--moss-soft);':''}">${p.l}</div>`).join('');
    rightCol.innerHTML = rightShuffled.map(p=>`<div class="drag-item" data-right="${p.l}" style="${matched.has(p.l)?'opacity:.35;cursor:default;background:var(--moss-soft);':''}">${p.r}</div>`).join('');
    leftCol.querySelectorAll('.drag-item').forEach(el=>{
      if(matched.has(el.dataset.left)) return;
      el.addEventListener('click', ()=>{
        leftCol.querySelectorAll('.drag-item').forEach(x=>x.style.borderColor='var(--navy)');
        selectedLeft = el.dataset.left;
        el.style.borderColor='var(--rust)';
      });
    });
    rightCol.querySelectorAll('.drag-item').forEach(el=>{
      if(matched.has(el.dataset.right)) return;
      el.addEventListener('click', ()=>{
        if(!selectedLeft) return;
        if(selectedLeft === el.dataset.right){
          matched.add(selectedLeft); addXp(20);
          const pair = pairs.find(p=>p.l===el.dataset.right);
          selectedLeft = null; render();
          const statusEl = document.getElementById('colloStatus');
          let msg = `Đã ghép ${matched.size}/${pairs.length}. Cụm từ: <i>${pair.l} ${pair.r}</i>`;
          if(matched.size===pairs.length){
            if(!recorded){ recorded = true; recordActivityResult('collocation', pairs.length, pairs.length + mistakes); }
            msg += ` <button class="next-btn" id="colloAgain" style="margin-left:10px;">Làm lượt mới</button>`;
          }
          statusEl.innerHTML = msg;
          const againBtn = document.getElementById('colloAgain');
          if(againBtn) againBtn.addEventListener('click', runCollocation);
        } else {
          mistakes++;
          el.style.borderColor='var(--danger)';
          setTimeout(()=>{el.style.borderColor='var(--navy)';},400);
        }
      });
    });
    if(!document.getElementById('colloStatus').innerHTML) document.getElementById('colloStatus').textContent = `Đã ghép ${matched.size}/${pairs.length}`;
  }
  render();
}

/* ---- Word Family ---- */
// Dynamically build a "choose the correct word form" question from any word object that has
// at least 2 distinct usable forms in its family{verb,noun,adj}. Returns null if not usable.
function buildWordFamilyQuestion(v){
  const forms = [v.family.verb, v.family.noun, v.family.adj].filter(f=>f && f!=='—');
  const distinct = [...new Set(forms.map(f=>f.toLowerCase()))];
  if(distinct.length < 2 || /\s/.test(v.word)) return null;
  // The sentence uses v.word verbatim (every example contains it), so that's our guaranteed-correct answer.
  const answer = v.word;
  const sentence = v.example.replace(new RegExp(v.word.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),'i'), '__________');
  // Build distractor options from the OTHER distinct forms (excluding the answer itself).
  let distractors = [v.family.verb, v.family.noun, v.family.adj]
    .filter(f=>f && f!=='—' && f.toLowerCase()!==answer.toLowerCase());
  distractors = [...new Set(distractors)];
  // Need at least 3 options total; pad with a simple suffix variant if short on real distractors.
  while(distractors.length < 3){
    { const base = answer.replace(/e$/,''); const cand = [base+'ment', base+'ive', base+'ness', base+'ful', base+'ish']; const nx = cand.find(c=> c!==answer && !distractors.includes(c)); distractors.push(nx || (answer+'ness')); }
  }
  const options = shuffle([answer, ...distractors.slice(0,3)]);
  return {root: v.family.verb!=='—' ? v.family.verb : (v.family.noun!=='—' ? v.family.noun : answer),
          verb: v.family.verb, noun: v.family.noun, adj: v.family.adj,
          sentence, options, answer, word: v.word};
}

function runWordFamily(){
  const QUESTIONS_PER_ROUND = vocabOf(state.currentTopic).length;
  const usableWords = vocabOf(state.currentTopic).filter(w=>buildWordFamilyQuestion(w)!==null);
  const words = state.practiceTargetWord && buildWordFamilyQuestion(state.practiceTargetWord)
    ? [state.practiceTargetWord]
    : pickRoundRobinWords('word-family', QUESTIONS_PER_ROUND, usableWords);
  let qIdx = 0;
  let correctCount = 0;

  function renderQuestion(){
    if(qIdx >= words.length){
      recordActivityResult('word-family', correctCount, words.length);
      exerciseShell(`
        <div class="q-progress">WORD FAMILY — HOÀN THÀNH</div>
        <p class="q-prompt">Bạn trả lời đúng ${correctCount}/${words.length} câu trong lượt này! 🌳</p>
        <button class="next-btn" id="wfAgain">Làm lượt mới</button>
      `);
      document.getElementById('wfAgain').addEventListener('click', runWordFamily);
      return;
    }
    const q = buildWordFamilyQuestion(words[qIdx]);
    exerciseShell(`
      <div class="q-progress">WORD FAMILY · Câu ${qIdx+1}/${words.length} · ROOT: "${q.root}"</div>
      <p class="q-prompt">Hoàn thành cây từ vựng, sau đó chọn dạng đúng trong câu.</p>
      <div class="family-row" style="margin-bottom:18px;font-size:14px;">
        <div><b>Verb</b>${q.verb}</div><div><b>Noun</b>${q.noun}</div><div><b>Adjective</b>${q.adj}</div>
      </div>
      <p class="q-prompt" style="font-size:17px;">${q.sentence} ${sayBtn(words[qIdx].example)}</p>
      <div class="choice-list" id="choiceListWF"></div>
      <div class="feedback" id="fbWF"></div>
    `);
    sayLater(words[qIdx].example, 350);
    const letters=['A','B','C','D'];
    document.getElementById('choiceListWF').innerHTML = q.options.map((o,i)=>
      `<button class="choice" data-opt="${o}"><span class="letter">${letters[i]}</span>${o}</button>`).join('');
    document.querySelectorAll('#choiceListWF .choice').forEach(btn=>{
      btn.addEventListener('click', ()=>{
        document.querySelectorAll('#choiceListWF .choice').forEach(b=>b.disabled=true);
        const fb = document.getElementById('fbWF');
        fb.classList.add('show');
        const isCorrect = btn.dataset.opt===q.answer;
        if(isCorrect){
          btn.classList.add('correct'); addXp(15); correctCount++;
          fb.classList.add('ok'); fb.textContent = `Đúng! Dạng đúng trong câu này là "${q.answer}".`;
        } else {
          btn.classList.add('wrong');
          document.querySelector(`#choiceListWF [data-opt="${q.answer}"]`)?.classList.add('correct');
          fb.textContent = `Chưa đúng. Đáp án: "${q.answer}".`;
        }
        state.pendingTimeout = setTimeout(()=>{ qIdx++; renderQuestion(); }, 1400);
      });
    });
  }
  renderQuestion();
}

/* ---- Error Correction ---- */
// Dynamically build an "error correction" question: show the example sentence with a WRONG word-form
// substituted in, then ask the student to pick the grammatically correct full sentence.
function buildErrorCorrectionQuestion(v){
  const wfq = buildWordFamilyQuestion(v);
  if(!wfq) return null;
  const wrongForm = wfq.options.find(o=>o.toLowerCase()!==wfq.answer.toLowerCase());
  if(!wrongForm) return null;
  const wrongSentence = v.example.replace(new RegExp(v.word.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),'i'), wrongForm);
  const correctSentence = v.example;
  // Build 2 more plausible-wrong full sentences using the other distractor forms (if available)
  const otherWrongForms = wfq.options.filter(o=>o.toLowerCase()!==wfq.answer.toLowerCase() && o!==wrongForm);
  const extraWrongSentences = otherWrongForms.slice(0,2).map(f=>v.example.replace(new RegExp(v.word.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),'i'), f));
  const options = shuffle([correctSentence, wrongSentence, ...extraWrongSentences].filter((s,i,arr)=>arr.indexOf(s)===i)).slice(0,4);
  if(!options.includes(correctSentence)) options[0] = correctSentence; // safety: never lose the right answer
  return {wrong: wrongSentence, options, answer: correctSentence,
          note: `Dạng đúng trong câu này là "${wfq.answer}".`};
}

function runErrorCorrection(){
  const QUESTIONS_PER_ROUND = vocabOf(state.currentTopic).length;
  const usableWords = vocabOf(state.currentTopic).filter(w=>buildErrorCorrectionQuestion(w)!==null);
  const words = state.practiceTargetWord && buildErrorCorrectionQuestion(state.practiceTargetWord)
    ? [state.practiceTargetWord]
    : pickRoundRobinWords('error', QUESTIONS_PER_ROUND, usableWords);
  let qIdx = 0;
  let correctCount = 0;

  function renderQuestion(){
    if(qIdx >= words.length){
      recordActivityResult('error', correctCount, words.length);
      exerciseShell(`
        <div class="q-progress">ERROR CORRECTION — HOÀN THÀNH</div>
        <p class="q-prompt">Bạn trả lời đúng ${correctCount}/${words.length} câu trong lượt này! 🛠️</p>
        <button class="next-btn" id="errAgain">Làm lượt mới</button>
      `);
      document.getElementById('errAgain').addEventListener('click', runErrorCorrection);
      return;
    }
    const q = buildErrorCorrectionQuestion(words[qIdx]);
    exerciseShell(`
      <div class="q-progress">ERROR CORRECTION · Câu ${qIdx+1}/${words.length}</div>
      <p class="q-prompt">Câu này dùng sai dạng từ: <span class="hl">"${q.wrong}"</span><br><span style="font-size:14px;color:var(--ink-soft);font-family:'Inter',sans-serif;">Chọn câu đã sửa đúng:</span></p>
      <div class="choice-list" id="choiceListE"></div>
      <div class="feedback" id="fbE"></div>
    `);
    const letters=['A','B','C','D'];
    document.getElementById('choiceListE').innerHTML = q.options.map((o,i)=>
      `<button class="choice" data-opt="${o.replace(/"/g,'&quot;')}"><span class="letter">${letters[i]}</span>${o} ${sayBtn(o)}</button>`).join('');
    document.querySelectorAll('#choiceListE .choice').forEach(btn=>{
      btn.addEventListener('click', ()=>{
        document.querySelectorAll('#choiceListE .choice').forEach(b=>b.disabled=true);
        const fb = document.getElementById('fbE');
        fb.classList.add('show');
        const isCorrect = btn.dataset.opt===q.answer;
        speakRate(q.answer);
        if(isCorrect){
          btn.classList.add('correct'); addXp(15); correctCount++;
          fb.classList.add('ok'); fb.textContent = `Đúng! ${q.note}`;
        } else {
          btn.classList.add('wrong');
          document.querySelector(`#choiceListE [data-opt="${q.answer.replace(/"/g,'&quot;')}"]`)?.classList.add('correct');
          fb.textContent = `Chưa đúng. ${q.note}`;
        }
        state.pendingTimeout = setTimeout(()=>{ qIdx++; renderQuestion(); }, 1400);
      });
    });
  }
  renderQuestion();
}

/* ---- Topic Sorting (cross-topic) ---- */
function runSorting(){
  const CURRENT_TOPIC_WORDS = 6; // prioritize covering the current topic's vocabulary
  const words = [];
  const wordTopic = {};
  if(state.practiceTargetWord){
    words.push(state.practiceTargetWord.word);
    wordTopic[state.practiceTargetWord.word] = state.currentTopic;
    const others = pickRoundRobinWords('sorting', CURRENT_TOPIC_WORDS-1).filter(w=>w.word!==state.practiceTargetWord.word);
    others.forEach(item=>{ words.push(item.word); wordTopic[item.word]=state.currentTopic; });
  } else {
    const currentWords = pickRoundRobinWords('sorting', CURRENT_TOPIC_WORDS);
    currentWords.forEach(item=>{ words.push(item.word); wordTopic[item.word]=state.currentTopic; });
  }
  // Add a couple of filler words from OTHER topics so the sorting task still makes sense (needs >1 topic to sort into).
  const curT = topicById(state.currentTopic);
  shuffle(TOPICS.filter(t=>t.id!==curT.id && t.level===curT.level && t.skill===curT.skill)).slice(0,3).forEach(t=>{
    const filler = shuffle(t.words).slice(0,1);
    filler.forEach(item=>{ words.push(item.word); wordTopic[item.word]=t.id; });
  });
  const topicIds = shuffle([...new Set(Object.values(wordTopic))]);
  let placed = {};
  let selected = null;
  let mistakes = 0;
  let recorded = false;
  function render(){
    exerciseShell(`
      <div class="q-progress">TOPIC SORTING · ${words.length} từ</div>
      <p class="q-prompt">Chọn một từ, sau đó bấm vào đúng chủ đề.</p>
      <div id="wordsPool" style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:18px;"></div>
      <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:12px;" id="topicBoxes"></div>
      <div class="feedback show ok" id="sortStatus" style="margin-top:14px;"></div>
    `);
    const pool = document.getElementById('wordsPool');
    pool.innerHTML = words.filter(w=>!placed[w]).map(w=>
      `<div class="drag-item" data-w="${w}" style="display:inline-block;">${w}</div>`).join('');
    pool.querySelectorAll('.drag-item').forEach(el=>{
      el.addEventListener('click', ()=>{
        pool.querySelectorAll('.drag-item').forEach(x=>x.style.borderColor='var(--navy)');
        selected = el.dataset.w;
        el.style.borderColor='var(--rust)';
      });
    });
    const boxes = document.getElementById('topicBoxes');
    boxes.innerHTML = topicIds.map(t=>`
      <div class="drop-target" data-topic="${t}" style="min-height:80px;">
        <b style="display:block;font-family:'IBM Plex Mono',monospace;font-size:11px;text-transform:uppercase;margin-bottom:6px;">${topicName(t)}</b>
        ${Object.keys(placed).filter(w=>placed[w]===t).join(', ')}
      </div>`).join('');
    boxes.querySelectorAll('.drop-target').forEach(el=>{
      el.addEventListener('click', ()=>{
        if(!selected) return;
        if(wordTopic[selected]===el.dataset.topic){
          placed[selected]=el.dataset.topic; addXp(10);
          selected=null; render();
          const statusEl = document.getElementById('sortStatus');
          const allDone = Object.keys(placed).length===words.length;
          statusEl.innerHTML = allDone
            ? `Hoàn thành! Đã phân loại đúng tất cả ${words.length} từ. <button class="next-btn" id="sortAgain" style="margin-left:10px;">Làm lượt mới</button>`
            : `Đã xếp ${Object.keys(placed).length}/${words.length}`;
          if(allDone && !recorded){
            recorded = true;
            // Score reflects only the CURRENT topic's words (filler words from other topics aren't this topic's content).
            const currentTopicWords = Object.keys(wordTopic).filter(w=>wordTopic[w]===state.currentTopic);
            recordActivityResult('sorting', currentTopicWords.length, currentTopicWords.length + mistakes);
            const againBtn = document.getElementById('sortAgain');
            if(againBtn) againBtn.addEventListener('click', runSorting);
          }
        } else {
          mistakes++;
          el.style.borderColor='var(--danger)';
          setTimeout(()=>{el.style.borderColor='var(--rule)';},400);
        }
      });
    });
    document.getElementById('sortStatus').textContent = `Đã xếp ${Object.keys(placed).length}/${words.length}`;
  }
  render();
}

/* ===================== USE ===================== */
/* ===================== USE ===================== */
const USE_TASKS = {};
function renderUseTask(){
  const task = USE_TASKS[state.currentTopic] || USE_TASKS.Environment;
  document.getElementById('useArea').innerHTML = `
    <div class="use-task">
      <div class="q-progress">READING MINI PASSAGE · TOPIC: ${topicById(state.currentTopic).name.toUpperCase()}</div>
      <p class="vc-example" style="font-size:15px;">${task.passage}</p>
      <div class="vc-label" style="margin-top:18px;">Writing task</div>
      <p class="q-prompt" style="font-size:18px;">${task.prompt}</p>
      <div class="vc-label">Target words — hãy dùng ít nhất 3 từ</div>
      <div class="target-words">${task.targets.map(t=>`<span>${t}</span>`).join('')}</div>
      <textarea id="writingInput" placeholder="Viết đoạn văn của bạn ở đây..."></textarea>
      <button class="submit-btn" id="checkWriting">Kiểm tra đoạn văn</button>
      <div class="checklist" id="writingChecklist">
        <div class="item"><span class="check-icon pending">?</span> Đã dùng ít nhất 3 từ mục tiêu</div>
        <div class="item"><span class="check-icon pending">?</span> Đủ độ dài (4–5 câu)</div>
        <div class="item"><span class="check-icon pending">?</span> Không lặp lại nguyên câu trong đoạn đọc</div>
      </div>
    </div>`;
  document.getElementById('checkWriting').addEventListener('click', ()=>{
    const text = document.getElementById('writingInput').value;
    const usedCount = task.targets.filter(t=>text.toLowerCase().includes(t)).length;
    const sentenceCount = (text.match(/[.!?]+/g)||[]).length;
    const copiedPassage = text.length>30 && task.passage.toLowerCase().includes(text.trim().toLowerCase().slice(0,30));
    const items = document.querySelectorAll('#writingChecklist .item .check-icon');
    items[0].className = 'check-icon ' + (usedCount>=3 ? 'good':'bad'); items[0].textContent = usedCount>=3?'✓':'✕';
    items[1].className = 'check-icon ' + (sentenceCount>=4 ? 'good':'bad'); items[1].textContent = sentenceCount>=4?'✓':'✕';
    items[2].className = 'check-icon ' + (!copiedPassage ? 'good':'bad'); items[2].textContent = !copiedPassage?'✓':'✕';
    const passed = usedCount>=3 && sentenceCount>=4 && !copiedPassage;
    const prevW = state.writings[state.currentTopic];
    state.writings[state.currentTopic] = {passed: passed || !!(prevW&&prevW.passed), used: usedCount, words: text.trim().split(/\s+/).filter(Boolean).length, at: Date.now()};
    if(passed && !(prevW&&prevW.passed)){ addXp(50); } else { saveProgress(); }
  });
}

/* ===================== REVIEW ===================== */
function renderReview(){
  const words = vocabOf(state.currentTopic);
  const newC = words.filter(w=>state.status[statusKey(state.currentTopic,w.word)]==='new').length;
  const revC = words.filter(w=>state.status[statusKey(state.currentTopic,w.word)]==='reviewing').length;
  const masC = words.filter(w=>state.status[statusKey(state.currentTopic,w.word)]==='mastered').length;
  document.getElementById('newTile').textContent = newC;
  document.getElementById('reviewTile').textContent = revC;
  document.getElementById('masterTile').textContent = masC;
  document.getElementById('notebookList').innerHTML = words.map(w=>{
    const key = statusKey(state.currentTopic,w.word);
    const st = state.status[key];
    const stars = state.wordStars[key] || 0;
    const starsHtml = stars>0 ? `<span class="stars-mini">${'★'.repeat(stars)}${'☆'.repeat(3-stars)}</span>` : '';
    return `<div class="notebook-row"><span class="w">${w.word}${starsHtml}</span><span class="right">${reviewMetaHtml(key)}<span class="status-tag ${st}">${st}</span></span></div>`;
  }).join('');
  renderBadgeShelf();
  renderTopicReviewCta();
}


/* ===================================================================
   UPGRADE v8 — Học sinh đăng nhập · Lưu tiến độ · Streak thật ·
   Ôn tập thông minh (lặp lại cách quãng) · Nộp kết quả cho cô
   =================================================================== */

/* (Tuỳ chọn) Dán link Google Apps Script Web App của cô vào đây để học sinh
   bấm "Gửi lên bảng điểm" là kết quả tự ghi vào Google Sheet.
   Để trống '' thì học sinh vẫn sao chép kết quả và gửi qua Zalo được. */
const SHEET_URL = '';

const STORE_PREFIX = 'ivy_extensive_lr_';
const SRS_DAYS = {1:1, 2:3, 3:7, 4:14, 5:30};   // hộp Leitner -> số ngày tới lần ôn sau
const DAY_MS = 24*60*60*1000;

state.srs = {};          // "Topic::word" -> {box, due, wrong, right}
state.streak = {count:0, last:''};
state.writings = {};     // topicId -> {passed, used, words, at}
state.reviewLog = [];    // [{at, scope, correct, total}]
let currentStudent = null;   // {id, name, cls}

/* ---------- tiện ích ---------- */
function escHtml(s){
  return String(s==null?'':s).replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}
function localDateStr(d){
  d = d || new Date();
  return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
}
function fmtDateTime(ts){
  const d = new Date(ts);
  return String(d.getDate()).padStart(2,'0')+'/'+String(d.getMonth()+1).padStart(2,'0')+'/'+d.getFullYear()+' '+
         String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0');
}
function wordByKey(key){
  const [topicId, word] = key.split('::');
  const t = TOPICS.find(x=>x.id===topicId);
  if(!t) return null;
  const w = t.words.find(x=>x.word===word);
  return w ? {topicId, w} : null;
}
/* Số viết bằng chữ số ↔ bằng chữ: "25" = "twenty-five", "1st" = "first", "9:30" = "nine thirty", "50%" = "fifty percent".
   Dùng khi chấm nói (máy nghe ra chữ hoặc số) và khi chấm điền đáp án nghe. */
const IVY_N1 = ['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen'];
const IVY_N10 = ['','','twenty','thirty','forty','fifty','sixty','seventy','eighty','ninety'];
const IVY_ORD = {one:'first',two:'second',three:'third',five:'fifth',eight:'eighth',nine:'ninth',twelve:'twelfth'};
function ivyNumW(n){
  n = Math.floor(n);
  if(n < 20) return IVY_N1[n];
  if(n < 100) return IVY_N10[Math.floor(n/10)] + (n%10 ? ' ' + IVY_N1[n%10] : '');
  if(n < 1000) return IVY_N1[Math.floor(n/100)] + ' hundred' + (n%100 ? ' ' + ivyNumW(n%100) : '');
  if(n < 1e6) return ivyNumW(Math.floor(n/1000)) + ' thousand' + (n%1000 ? ' ' + ivyNumW(n%1000) : '');
  if(n < 1e9) return ivyNumW(Math.floor(n/1e6)) + ' million' + (n%1e6 ? ' ' + ivyNumW(n%1e6) : '');
  return String(n);
}
function ivyYearW(n){ if(n>=2000 && n<2010) return ivyNumW(n); if(n%100===0) return ivyNumW(n/100) + ' hundred'; return ivyNumW(Math.floor(n/100)) + ' ' + (n%100<10 ? 'oh ' + IVY_N1[n%100] : ivyNumW(n%100)); }
function ivyOrdW(n){ const w = ivyNumW(n).split(' '), l = w.pop(); return w.concat(IVY_ORD[l] || (l.endsWith('y') ? l.slice(0,-1)+'ieth' : l+'th')).join(' '); }
function ivyNum(s){
  return String(s==null?'':s)
    .replace(/(\d),(?=\d{3}\b)/g, '$1')
    .replace(/(\d+)\s*%/g, '$1 percent')
    .replace(/[£$€]\s*(?=\d)/g, '')
    .replace(/\b(\d{1,2}):(\d{2})\b/g, (m,h,mi)=> ivyNumW(+h) + ' ' + (+mi===0 ? "o'clock" : +mi<10 ? 'oh ' + IVY_N1[+mi] : ivyNumW(+mi)))
    .replace(/\b(\d+)(st|nd|rd|th)\b/gi, (m,d)=> ivyOrdW(+d))
    .replace(/\b(\d+)\.(\d+)\b/g, (m,a,b)=> ivyNumW(+a) + ' point ' + b.split('').map(c=>IVY_N1[+c]).join(' '))
    .replace(/\b\d+\b/g, m=>{ const n = +m; if(m.length>1 && m[0]==='0') return m.split('').map(c=> c==='0' ? 'oh' : IVY_N1[+c]).join(' '); return (n>=1100 && n<=2099 && m.length===4) ? ivyYearW(n) : ivyNumW(n); })
    .replace(/\b(twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety)-(one|two|three|four|five|six|seven|eight|nine|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)\b/gi, '$1 $2')
    .replace(/\b(hundred|thousand)\s+and\s+/gi, '$1 ')
    .replace(/\ba hundred\b/gi, 'one hundred').replace(/\ba thousand\b/gi, 'one thousand')
    .replace(/\bper cent\b/gi, 'percent');
}
function normAnswer(s){ return String(s||'').toLowerCase().replace(/[‐-―]/g,'-').replace(/\s+/g,' ').trim(); }

/* ---------- lưu trữ ---------- */
const storage = (()=>{
  try{
    const k = STORE_PREFIX+'__test';
    localStorage.setItem(k,'1'); localStorage.removeItem(k);
    return {
      ok:true,
      get(k){ try{ const v = localStorage.getItem(STORE_PREFIX+k); return v ? JSON.parse(v) : null; }catch(e){ return null; } },
      set(k,v){ try{ localStorage.setItem(STORE_PREFIX+k, JSON.stringify(v)); return true; }catch(e){ return false; } }
    };
  }catch(e){
    const mem = {};
    return { ok:false, get(k){ return mem[k] ? JSON.parse(mem[k]) : null; }, set(k,v){ mem[k] = JSON.stringify(v); return true; } };
  }
})();

const PERSIST_KEYS = ['taskAns','skillGames','topicLog','status','wordStars','score','xp','level','badges','battleBest','practiceScores','practiceSeenWords','srs','streak','writings','reviewLog','learnHits','gameLog','gameBest','avatar','boat','useScores','dictScores','flashKnown','journeyDone','gameWords','sentScores','sentX','readTasks','readHL','readNotes','dayLog','shadowScores'];

const LP_CORE = ['status','wordStars','score','xp','level','badges','battleBest','practiceScores','practiceSeenWords','srs','streak','writings','reviewLog','learnHits','gameLog','gameBest','avatar','boat','useScores','dictScores','flashKnown','journeyDone','gameWords','sentScores','sentX','readTasks','readHL','readNotes','dayLog','shadowScores'];
function saveProgress(){
  if(!currentStudent) return;
  try{ updateSectionScores(); }catch(e){}
  /* giữ cả các phần chưa nạp xong (Writing, Pre-Writing, Speaking AI…) để không bao giờ ghi đè mất bài */
  const old = storage.get('p_'+currentStudent.id) || {};
  const data = Object.assign({}, old, {savedAt: Date.now(), student: currentStudent});
  PERSIST_KEYS.forEach(k=>{ if(state[k]!==undefined) data[k] = state[k]; });
  storage.set('p_'+currentStudent.id, data);
  const list = storage.get('students') || [];
  const i = list.findIndex(s=>s.id===currentStudent.id);
  const entry = {...currentStudent, lastSeen: Date.now(), score: state.score, level: state.level};
  if(i>=0) list[i] = entry; else list.push(entry);
  storage.set('students', list);
}

function resetStateDefaults(){
  state.status = {}; state.wordStars = {};
  TOPICS.forEach(t=> t.words.forEach(w=>{
    state.status[t.id+'::'+w.word] = 'new';
    state.wordStars[t.id+'::'+w.word] = 0;
  }));
  state.score = 0; state.xp = 0; state.level = 1; state.badges = {}; state.battleBest = 0;
  state.practiceScores = {}; state.practiceSeenWords = {};
  state.srs = {}; state.streak = {count:0, last:''}; state.writings = {}; state.reviewLog = [];
  state.learnHits = {}; state.gameLog = []; state.gameBest = {}; state.avatar = null; state.boat = null; state.useScores = {}; state.dictScores = {}; state.flashKnown = {}; state.journeyDone = {}; state.gameWords = {}; state.sentScores = {}; state.sentX = {}; state.readTasks = {}; state.readHL = {}; state.readNotes = {}; state.dayLog = {}; state.topicLog = {}; state.camRes = {}; state.rw = null; state.shadowScores = {};
}

function loadProgress(student){
  PERSIST_KEYS.forEach(k=>{ if(!LP_CORE.includes(k)) delete state[k]; });
  resetStateDefaults();
  const data = storage.get('p_'+student.id);
  if(!data) return;
  /* khôi phục MỌI phần đã lưu (kể cả phần do các mục khác thêm vào) */
  Object.keys(data).forEach(k=>{ if(!LP_CORE.includes(k) && k!=='savedAt' && k!=='student' && data[k]!==undefined && data[k]!==null) state[k] = data[k]; });
  // status / wordStars: gộp lên mặc định để từ mới thêm sau này vẫn có giá trị
  Object.keys(data.status||{}).forEach(k=>{ if(k in state.status) state.status[k] = data.status[k]; });
  Object.keys(data.wordStars||{}).forEach(k=>{ if(k in state.wordStars) state.wordStars[k] = data.wordStars[k]; });
  ['score','xp','level','badges','battleBest','practiceScores','practiceSeenWords','srs','streak','writings','reviewLog','learnHits','gameLog','gameBest','avatar','boat','useScores','dictScores','flashKnown','journeyDone','gameWords','sentScores','sentX','readTasks','readHL','readNotes','dayLog','shadowScores','topicLog','camRes','rw'].forEach(k=>{
    if(data[k] !== undefined && data[k] !== null) state[k] = data[k];
  });
}

window.addEventListener('pagehide', saveProgress);
document.addEventListener('visibilitychange', ()=>{ if(document.visibilityState==='hidden') saveProgress(); });
setInterval(saveProgress, 15000);

/* ---------- streak thật theo ngày ---------- */
function touchStreak(){
  const today = localDateStr();
  const s = state.streak || (state.streak = {count:0,last:''});
  if(s.last === today) return;
  const yesterday = localDateStr(new Date(Date.now()-DAY_MS));
  s.count = (s.last === yesterday) ? (s.count||0)+1 : 1;
  s.last = today;
}
function currentStreak(){
  const s = state.streak || {};
  const today = localDateStr(), yesterday = localDateStr(new Date(Date.now()-DAY_MS));
  return (s.last===today || s.last===yesterday) ? (s.count||0) : 0;
}
function onXpGain(){
  touchStreak();
  saveProgress();
}

/* ---------- lặp lại cách quãng (SRS) ---------- */
function srsEntry(key){
  if(!state.srs[key]) state.srs[key] = {box:0, due:0, wrong:0, right:0};
  return state.srs[key];
}
function noteJourneyMistake(){
  state.journey.mistakesThisWord++;
  const v = currentJourneyWord();
  if(v) srsEntry(statusKey(state.currentTopic, v.word)).wrong++;
}
function srsAfterJourney(key, stars){
  if(!state.journeyDone) state.journeyDone = {};
  state.journeyDone[key] = true;
  const e = srsEntry(key);
  e.box = Math.max(e.box, stars>=3 ? 2 : 1);
  e.due = Date.now() + SRS_DAYS[e.box]*DAY_MS;
  saveProgress();
}
function srsAnswer(key, correct){
  const e = srsEntry(key);
  if(correct){
    e.right++;
    e.box = Math.min(5, Math.max(1, e.box+1));
    e.due = Date.now() + SRS_DAYS[e.box]*DAY_MS;
    if(e.box>=3) state.status[key] = 'mastered';
    else if(state.status[key]==='new') state.status[key] = 'reviewing';
  } else {
    e.wrong++;
    e.box = 1;
    e.due = Date.now();                 // sai thì còn đến hạn để ôn lại ngay
    state.status[key] = 'reviewing';
  }
}
function dueKeys(topicId){
  const now = Date.now();
  return Object.keys(state.srs).filter(k=>{
    const e = state.srs[k];
    return e.box>=1 && e.due<=now && (!topicId || k.startsWith(topicId+'::')) && wordByKey(k);
  }).sort((a,b)=> state.srs[a].due - state.srs[b].due);
}
function weakKeys(topicId){
  return Object.keys(state.srs).filter(k=> state.srs[k].wrong>=2 && (!topicId || k.startsWith(topicId+'::')) && wordByKey(k))
    .sort((a,b)=> state.srs[b].wrong - state.srs[a].wrong);
}
function learnedKeys(topicId){
  return Object.keys(state.wordStars).filter(k=> state.wordStars[k]>0 && (!topicId || k.startsWith(topicId+'::')));
}

/* ---------- phiên ôn tập ---------- */
const REVIEW_MAX = 10;
let rv = null;

function buildReviewKeys(topicId, onlyKeys){
  if(onlyKeys) return shuffle(onlyKeys).slice(0, REVIEW_MAX);
  const picked = [];
  const add = k=>{ if(picked.length<REVIEW_MAX && !picked.includes(k)) picked.push(k); };
  dueKeys(topicId).forEach(add);
  weakKeys(topicId).forEach(add);
  if(picked.length < 6) shuffle(learnedKeys(topicId)).forEach(add);
  if(picked.length < 4 && topicId){
    shuffle(vocabOf(topicId).map(w=>statusKey(topicId,w.word))).forEach(add);
  }
  return shuffle(picked);
}

function gapSentence(w){
  const pool = [w.example, ...(w.examples||[])].filter(Boolean);
  const esc = w.word.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
  const re = new RegExp('\\b'+esc+'\\b','i');
  const s = shuffle(pool).find(x=> re.test(x));
  return s ? s.replace(re, '<span class="gap">______</span>') + (typeof sayBtn==='function' ? sayBtn(s) : '') : null;
}

function makeQuestion(key){
  const {topicId, w} = wordByKey(key);
  const box = (state.srs[key]||{}).box || 0;
  let types = box>=2 ? ['listen','gap','mean','word'] : ['mean','word','listen'];
  let type = types[Math.floor(Math.random()*types.length)];
  let gap = null;
  if(type==='gap'){ gap = gapSentence(w); if(!gap) type = 'listen'; }
  const sameTopic = vocabOf(topicId).filter(x=>x.word!==w.word);
  const others = sameTopic.length>=3 ? sameTopic : TOPICS.flatMap(t=>t.words).filter(x=>x.word!==w.word);
  const distract = shuffle(others).slice(0,3);
  return {key, topicId, w, type, gap, options: shuffle([w, ...distract])};
}

function openReviewSession(topicId, onlyKeys){
  clearAllTimers();
  const keys = buildReviewKeys(topicId, onlyKeys);
  const ov = document.getElementById('reviewOverlay');
  ov.classList.add('show');
  if(!keys.length){
    document.getElementById('reviewCard').innerHTML = `
      <button class="rv-close" id="rvClose">✕</button>
      <h2>Chưa có từ để ôn</h2>
      <p class="rv-lead">Em hãy chọn một chủ đề và đi qua vài từ trong <b>Word Journey</b> trước nhé. Những từ đã học sẽ tự động xuất hiện ở đây đúng ngày cần ôn lại.</p>
      <div class="pg-actions"><button class="pg-btn go" id="rvOk">Đã hiểu</button></div>`;
    document.getElementById('rvClose').onclick = closeReview;
    document.getElementById('rvOk').onclick = closeReview;
    return;
  }
  rv = {topicId: topicId||null, questions: keys.map(makeQuestion), idx:0, correct:0, wrongKeys:[]};
  renderReviewQuestion();
}
function closeReview(){
  clearAllTimers();
  document.getElementById('reviewOverlay').classList.remove('show');
  rv = null;
  refreshUpgradeUi();
}

function reviewShell(inner){
  const total = rv.questions.length;
  document.getElementById('reviewCard').innerHTML = `
    <button class="rv-close" id="rvClose" title="Đóng">✕</button>
    <div class="rv-meta"><span>Ôn tập ${rv.topicId ? '· '+escHtml(topicName(rv.topicId)) : '· tất cả chủ đề'}</span><span>Câu ${Math.min(rv.idx+1,total)}/${total} · Đúng ${rv.correct}</span></div>
    <div class="rv-progress"><div style="width:${Math.round(rv.idx/total*100)}%"></div></div>
    ${inner}`;
  document.getElementById('rvClose').onclick = ()=>{
    if(rv && rv.idx>0 && rv.idx<rv.questions.length) finishReview(true); else closeReview();
  };
}

function renderReviewQuestion(){
  if(rv.idx >= rv.questions.length){ finishReview(false); return; }
  const q = rv.questions[rv.idx];
  const w = q.w;
  if(q.type==='mean'){
    reviewShell(`
      <div style="width:96px;height:96px;margin:0 auto;">${typeof wordPic==='function' ? wordPic(w) : ''}</div>
      <div class="rv-word">${escHtml(w.word)}</div>
      <div class="rv-ipa">${escHtml(w.pos)} ${escHtml(w.ipa)} <button class="pg-btn alt" id="rvSpeak" style="padding:4px 12px;margin-left:6px;">🔊</button></div>
      <p class="rv-q">Nghĩa tiếng Việt là gì?</p>
      <div class="pg-choice-grid" id="rvChoices">${q.options.map((o,i)=>`<button class="pg-choice" data-i="${i}">${escHtml(o.viet)}</button>`).join('')}</div>
      <div class="pg-feedback" id="rvFb"></div>`);
    speak(w.word);
    bindChoices(q, o=>o.viet);
  } else if(q.type==='word'){
    reviewShell(`
      <div style="width:96px;height:96px;margin:10px auto 0;">${typeof wordPic==='function' ? wordPic(w) : ''}</div>
      <p class="rv-q" style="margin-top:6px;">Từ nào có nghĩa là<span class="viet">${escHtml(w.viet)}</span><span class="def">${escHtml(w.meaning)}</span></p>
      <div class="pg-choice-grid" id="rvChoices">${q.options.map((o,i)=>`<button class="pg-choice" data-i="${i}">${escHtml(o.word)}</button>`).join('')}</div>
      <div class="pg-feedback" id="rvFb"></div>`);
    bindChoices(q, o=>o.word);
  } else if(q.type==='listen'){
    reviewShell(`
      <p class="rv-q" style="margin-top:14px;">Nghe và gõ lại từ em nghe được<span class="def"> (${escHtml(w.viet)})</span></p>
      <div class="pg-actions" style="margin-bottom:14px;"><button class="pg-btn" id="rvSpeak">🔊 Nghe lại</button></div>
      <div class="rv-hint">${hintPattern(w.word)}</div>
      ${typeRow()}`);
    speak(w.word);
    bindTyping(q);
  } else {
    reviewShell(`
      <p class="rv-q" style="margin-top:14px;">Điền từ còn thiếu vào câu<span class="def"> (${escHtml(w.viet)})</span></p>
      <div class="rv-sentence">${q.gap}</div>
      <div class="rv-hint">${hintPattern(w.word)}</div>
      ${typeRow()}`);
    bindTyping(q);
  }
  const sp = document.getElementById('rvSpeak');
  if(sp) sp.onclick = ()=> speak(w.word);
}
function hintPattern(word){
  return escHtml(word.split('').map((c,i)=> i===0 ? c : (/[a-z]/i.test(c) ? '_' : c)).join(' '));
}
function typeRow(){
  return `<div class="rv-input-row">
      <input class="rv-input" id="rvInput" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Gõ từ ở đây...">
      <button class="pg-btn" id="rvCheck">Kiểm tra</button>
    </div>
    <div class="pg-feedback" id="rvFb"></div>
    <div class="pg-actions"><button class="pg-btn alt" id="rvSkip">Em không nhớ</button></div>`;
}
function bindChoices(q, labelOf){
  let answered = false;
  document.querySelectorAll('#rvChoices .pg-choice').forEach(btn=>{
    btn.onclick = ()=>{
      if(answered) return; answered = true;
      document.querySelectorAll('#rvChoices .pg-choice').forEach(b=> b.disabled = true);
      const chosen = q.options[+btn.dataset.i];
      const ok = chosen.word === q.w.word;
      if(ok){ btn.classList.add('correct'); }
      else {
        btn.classList.add('wrong');
        const ci = q.options.findIndex(o=>o.word===q.w.word);
        document.querySelector(`#rvChoices [data-i="${ci}"]`).classList.add('correct');
      }
      afterAnswer(q, ok, ok ? 'Chính xác! 🎉' : `Đáp án: <b>${escHtml(labelOf(q.w))}</b>`);
    };
  });
}
function bindTyping(q){
  const inp = document.getElementById('rvInput');
  let answered = false;
  const check = (giveUp)=>{
    if(answered) return;
    if(!giveUp && !inp.value.trim()){ inp.focus(); return; }
    answered = true;
    const ok = !giveUp && normAnswer(inp.value) === normAnswer(q.w.word);
    inp.disabled = true; inp.classList.add(ok?'ok':'bad');
    document.getElementById('rvCheck').disabled = true;
    document.getElementById('rvSkip').parentElement.style.display = 'none';
    if(q.type==='gap'){
      const g = document.querySelector('.rv-sentence .gap');
      if(g) g.textContent = q.w.word;
    }
    speak(q.w.word);
    afterAnswer(q, ok, ok ? 'Chính xác! 🎉' : `Đáp án đúng: <b>${escHtml(q.w.word)}</b>`, !ok);
  };
  document.getElementById('rvCheck').onclick = ()=> check(false);
  document.getElementById('rvSkip').onclick = ()=> check(true);
  inp.addEventListener('keydown', e=>{ if(e.key==='Enter') check(false); });
  setTimeout(()=> inp.focus(), 50);
}
function afterAnswer(q, ok, msg, needContinue){
  srsAnswer(q.key, ok);
  if(ok) rv.correct++; else rv.wrongKeys.push(q.key);
  const fb = document.getElementById('rvFb');
  fb.className = 'pg-feedback show '+(ok?'ok':'bad');
  fb.innerHTML = msg;
  if(ok){
    state.pendingTimeout = setTimeout(()=>{ rv.idx++; renderReviewQuestion(); }, 1000);
  } else {
    // sai: cho em xem đáp án rồi tự bấm tiếp
    fb.insertAdjacentHTML('afterend', `<div class="pg-actions" id="rvContRow" style="margin-top:6px;"><button class="pg-btn go" id="rvCont">Tiếp tục →</button></div>`);
    const go = ()=>{ rv.idx++; renderReviewQuestion(); };
    document.getElementById('rvCont').onclick = go;
    document.getElementById('rvCont').focus();
  }
}
function finishReview(early){
  const answeredCount = early ? rv.idx : rv.questions.length;
  if(answeredCount>0){
    state.reviewLog.push({at: Date.now(), scope: rv.topicId || 'all', correct: rv.correct, total: answeredCount});
    if(state.reviewLog.length>60) state.reviewLog = state.reviewLog.slice(-60);
    if(rv.correct>0) addXp(rv.correct*5); else saveProgress();
  }
  if(early){ closeReview(); return; }
  const total = rv.questions.length;
  const pct = Math.round(rv.correct/total*100);
  const wrongUnique = [...new Set(rv.wrongKeys)];
  document.getElementById('reviewCard').innerHTML = `
    <button class="rv-close" id="rvClose">✕</button>
    <h2 style="text-align:center;">${pct>=80 ? 'Xuất sắc! 🏆' : pct>=50 ? 'Làm tốt lắm! 💪' : 'Cố lên nhé! 🌱'}</h2>
    <div class="rv-result-big">${rv.correct}/${total}</div>
    <p class="rv-lead" style="text-align:center;">+${rv.correct*5} XP · Những từ đúng sẽ hẹn ôn lại sau vài ngày, từ sai sẽ quay lại sớm hơn.</p>
    ${wrongUnique.length ? `<div class="rv-wrong-list">${wrongUnique.map(k=>{ const {w}=wordByKey(k); return `<div class="row"><b>${escHtml(w.word)}</b><span>${escHtml(w.viet)}</span></div>`; }).join('')}</div>` : ''}
    <div class="pg-actions">
      ${wrongUnique.length ? `<button class="pg-btn go" id="rvRetry">Ôn lại ${wrongUnique.length} từ sai</button>` : ''}
      <button class="pg-btn alt" id="rvDone">Xong</button>
    </div>`;
  if(pct>=80) fireConfetti(30);
  const tid = rv.topicId;
  document.getElementById('rvClose').onclick = closeReview;
  document.getElementById('rvDone').onclick = closeReview;
  const rb = document.getElementById('rvRetry');
  if(rb) rb.onclick = ()=> openReviewSession(tid, wrongUnique);
}

/* ---------- banner & nút ôn tập ---------- */
function renderReviewBanner(){
  const el = document.getElementById('reviewBanner');
  if(!el) return;
  const due = dueKeys().length, weak = weakKeys().length, learned = learnedKeys().length;
  if(!learned){ el.innerHTML = ''; return; }
  el.innerHTML = `
    <div class="review-banner">
      <div class="rb-ic">📅</div>
      <div class="rb-text">
        <div class="rb-title">${due ? `Hôm nay em có ${due} từ cần ôn` : 'Em đã ôn hết từ đến hạn hôm nay 🎉'}</div>
        <div class="rb-sub">Đã học ${learned} từ · ${weak} từ hay sai · ôn đều mỗi ngày để giữ streak 🔥</div>
      </div>
      <button class="pg-btn" id="bannerReviewBtn">${due ? 'Ôn tập ngay →' : 'Luyện thêm →'}</button>
    </div>`;
  document.getElementById('bannerReviewBtn').onclick = ()=> openReviewSession(null);
}
function renderTopicReviewCta(){
  const el = document.getElementById('topicReviewCta');
  if(!el || !state.currentTopic) return;
  const due = dueKeys(state.currentTopic).length, weak = weakKeys(state.currentTopic).length;
  el.innerHTML = `
    <div class="topic-review-cta">
      <p><b>Ôn tập thông minh:</b> ${due} từ đến hạn · ${weak} từ hay sai trong ${topicById(state.currentTopic).level==='pre'?'unit':'chủ đề'} này.</p>
      <div class="pg-actions">
        <button class="pg-btn go" id="topicReviewBtn">Ôn tập ${topicById(state.currentTopic).level==='pre'?'unit':'chủ đề'} này</button>
        ${weak ? `<button class="pg-btn alt" id="topicWeakBtn">Chỉ luyện từ hay sai</button>` : ''}
      </div>
    </div>`;
  document.getElementById('topicReviewBtn').onclick = ()=> openReviewSession(state.currentTopic);
  const wb = document.getElementById('topicWeakBtn');
  if(wb) wb.onclick = ()=> openReviewSession(state.currentTopic, weakKeys(state.currentTopic));
}
function reviewMetaHtml(key){
  const e = state.srs[key];
  if(!e || !e.box) return '';
  const days = Math.ceil((e.due - Date.now())/DAY_MS);
  const dueTxt = days<=0 ? 'cần ôn hôm nay' : `ôn lại sau ${days} ngày`;
  const wrongTxt = e.wrong ? ` · sai ${e.wrong} lần` : '';
  return `<span class="nb-meta ${days<=0||e.wrong>=2?'warn':''}">${dueTxt}${wrongTxt}</span>`;
}
function refreshUpgradeUi(){
  updateHeaderStats();
  const due = dueKeys().length;
  const b = document.getElementById('dueBadge');
  if(b) b.textContent = due ? due : '';
  renderTopicGridIfVisible();
  if(document.getElementById('panel-review').classList.contains('active') &&
     document.getElementById('topicWorkspace').style.display!=='none') renderReview();
}

/* ---------- đăng nhập học sinh ---------- */
function studentIdOf(name, cls){
  return (name+'__'+cls).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/đ/g,'d')
    .replace(/[^a-z0-9_]+/g,'-').replace(/^-+|-+$/g,'');
}
function showLogin(){
  clearAllTimers();
  const list = (storage.get('students')||[]).sort((a,b)=>(b.lastSeen||0)-(a.lastSeen||0));
  const ov = document.getElementById('loginOverlay');
  document.getElementById('loginCard').innerHTML = `
    <button class="rv-close" id="loginClose" title="Đóng">✕</button>
    <h2>Chào em! 👋</h2>
    <p class="rv-lead">Chào mừng em đến với <b>IVY IELTS Extensive</b>! Nhập họ tên và lớp để bắt đầu. Tiến độ học sẽ được lưu lại trên máy này, lần sau mở lại là học tiếp được.</p>
    ${storage.ok ? '' : `<div class="storage-warn">⚠️ Trình duyệt này đang chặn lưu dữ liệu, tiến độ sẽ mất khi tải lại trang. Em nhớ bấm <b>Nộp kết quả</b> trước khi đóng nhé.</div>`}
    <label class="login-field"><span>Họ và tên</span><input id="loginName" maxlength="40" placeholder="VD: Nguyễn Minh Anh" autocomplete="name"></label>
    <label class="login-field"><span>Lớp</span><input id="loginClass" maxlength="20" placeholder="VD: Extensive – Tối 2-4-6"></label>
    <div class="login-err" id="loginErr"></div>
    <div class="pg-actions">
      <button class="pg-btn go" id="loginGo" style="font-size:15px;padding:12px 28px;">Bắt đầu học →</button>
      <button class="pg-btn alt" id="loginTeacher" style="font-size:14px;padding:11px 20px;">👩‍🏫 Giáo viên xem thử</button>
    </div>
    ${list.length ? `<div class="saved-students"><h4>Học tiếp với tài khoản đã lưu trên máy này</h4>
      ${list.map(s=>`<button class="saved-student" data-id="${escHtml(s.id)}"><span><b>${escHtml(s.name)}</b> · ${escHtml(s.cls)}</span><small>Level ${s.level||1} · ${s.score||0} điểm</small></button>`).join('')}
    </div>` : ''}`;
  ov.classList.add('show');
  const go = ()=>{
    const name = document.getElementById('loginName').value.trim().replace(/\s+/g,' ');
    const cls = document.getElementById('loginClass').value.trim().replace(/\s+/g,' ');
    if(name.length<2){ document.getElementById('loginErr').textContent = 'Em nhập họ tên đầy đủ giúp cô nhé.'; return; }
    if(!cls){ document.getElementById('loginErr').textContent = 'Em nhập tên lớp để cô biết em học lớp nào nhé.'; return; }
    loginAs({id: studentIdOf(name, cls), name, cls});
  };
  document.getElementById('loginGo').onclick = go;
  document.getElementById('loginTeacher').onclick = ()=> loginAs({id:'giao-vien__xem-thu', name:'Giáo viên', cls:'Xem thử'});
  const lc = document.getElementById('loginClose');
  if(lc) lc.onclick = ()=> ov.classList.remove('show');
  ['loginName','loginClass'].forEach(id=> document.getElementById(id).addEventListener('keydown', e=>{ if(e.key==='Enter') go(); }));
  document.querySelectorAll('.saved-student').forEach(btn=>{
    btn.onclick = ()=>{ const s = list.find(x=>x.id===btn.dataset.id); if(s) loginAs({id:s.id, name:s.name, cls:s.cls}); };
  });
  setTimeout(()=> document.getElementById('loginName').focus(), 50);
}
function loginAs(student){
  if(currentStudent) saveProgress();
  currentStudent = student;
  loadProgress(student);
  storage.set('last', student.id);
  saveProgress();
  document.getElementById('loginOverlay').classList.remove('show');
  document.getElementById('studentChip').innerHTML = `👤 ${escHtml(student.name)} · ${escHtml(student.cls)}`;
  // về màn chọn chủ đề
  document.getElementById('topicWorkspace').style.display = 'none';
  document.getElementById('topicScreen').style.display = 'block';
  state.currentTopic = null; state.journey = null;
  renderTopicGrid();
  renderBadgeShelf();
  refreshUpgradeUi();
}

/* ---------- nộp kết quả cho cô ---------- */
function buildReport(){
  const topics = TOPICS.map(t=>{
    const p = topicProgress(t.id);
    const scores = state.practiceScores[t.id] || {};
    const tried = Object.keys(scores).length;
    const wr = state.writings[t.id];
    const us = (state.useScores||{})[t.id], ds = (state.dictScores||{})[t.id];
    return {topic:topicLongName(t.id), learned:p.done, total:p.total, mastered:p.mastered, stars:p.stars,
            practice: tried ? practiceProgressPct(t.id) : null, practiceActivities: tried,
            writing: us ? `${us.correct}/${us.total} câu` : (wr ? (wr.passed ? 'viết đạt' : 'viết chưa đạt') : '—'),
            dictation: ds ? `${ds.avg}% (${ds.done} câu)` : '—',
            sec: sectionScores(t.id), task: taskReport(t.id), vt: testReport(t.id), sg: sgReport(t.id)};
  }).filter(t=> t.learned>0 || t.practice!==null || t.writing!=='—' || t.dictation!=='—' || t.sec.learn || t.sec.game || t.sec.practice || t.sec.pre || t.sec.post || t.sec.test);
  const log = state.reviewLog || [];
  const last = log[log.length-1];
  const weak = weakKeys().slice(0,8).map(k=>{ const {w}=wordByKey(k); return `${w.word} (${state.srs[k].wrong})`; });
  return {
    name: currentStudent.name, cls: currentStudent.cls, time: fmtDateTime(Date.now()),
    level: state.level, score: state.score, streak: currentStreak(),
    learned: learnedKeys().length, mastered: masteredAll(), total: totalWordsAll(), stars: totalStars(),
    reviewSessions: log.length, lastReview: last ? `${last.correct}/${last.total} (${fmtDateTime(last.at)})` : '—',
    dueNow: dueKeys().length, weakWords: weak, topics,
    games: (state.gameLog||[]).length,
    gameAcc: (()=>{ const L = state.gameLog||[]; const c = L.reduce((a,x)=>a+x.correct,0), t = L.reduce((a,x)=>a+x.total,0); return t ? Math.round(c/t*100) : null; })()
  };
}
function reportText(r){
  const lines = [
    '📘 KẾT QUẢ HỌC TẬP — IVY IELTS Extensive',
    `Học sinh: ${r.name} — Lớp: ${r.cls}`,
    `Thời gian nộp: ${r.time}`,
    `Level ${r.level} · ${r.score} điểm · Streak ${r.streak} ngày`,
    `Đã học ${r.learned}/${r.total} từ · Đã thuộc ${r.mastered} · ${r.stars}★`,
    '— Theo unit / chủ đề —'
  ];
  r.topics.forEach(t=>{
    lines.push(`• ${t.topic}: Learn ${t.sec.learn}% · Game ${t.sec.game}% · Practice ${t.sec.practice}% · Review ${t.sec.review}% · Pre ${t.sec.pre}% · Post ${t.sec.post}% · Vocabulary Test ${t.vt||'chưa làm'}`);
    if(t.task) lines.push('   Pre và Post, lần nộp đầu: ' + t.task);
    if(t.sg) lines.push('   Game kỹ năng, lần đầu: ' + t.sg);
    lines.push(`   (học ${t.learned}/${t.total}, thuộc ${t.mastered}` +
      (t.practice!==null ? `, luyện tập ${t.practice}% (${t.practiceActivities} dạng bài)` : '') +
      (t.writing!=='—' ? `, sắp xếp câu ${t.writing}` : '') +
      (t.dictation!=='—' ? `, dictation ${t.dictation}` : '') + ')');
  });
  if(lines[lines.length-1]==='— Theo unit / chủ đề —') lines.push('(chưa học chủ đề nào)');
  if(r.games) lines.push(`Game phần Learn: ${r.games} lượt chơi · trả lời đúng ${r.gameAcc}%`);
  lines.push(`Ôn tập: ${r.reviewSessions} lượt · gần nhất ${r.lastReview} · còn ${r.dueNow} từ đến hạn`);
  if(r.weakWords.length) lines.push(`Từ hay sai: ${r.weakWords.join(', ')}`);
  return lines.join('\n');
}
function showReport(){
  if(!currentStudent){ showLogin(); return; }
  clearAllTimers();
  saveProgress();
  const r = buildReport();
  const text = reportText(r);
  document.getElementById('reportCard').innerHTML = `
    <button class="rv-close" id="repClose">✕</button>
    <h2>Nộp kết quả cho cô</h2>
    <p class="rv-lead"><b>${escHtml(r.name)}</b> · ${escHtml(r.cls)} · ${r.time}</p>
    <div class="report-kpis">
      <div><b>${r.learned}/${r.total}</b><span>Từ đã học</span></div>
      <div><b>${r.mastered}</b><span>Đã thuộc</span></div>
      <div><b>${r.score}</b><span>Điểm · Lv ${r.level}</span></div>
      <div><b>${r.streak}🔥</b><span>Streak (ngày)</span></div>
    </div>
    <table class="report-table">
      <tr><th>Unit / chủ đề</th><th>Learn</th><th>Game</th><th>Practice</th><th>Review</th><th>Pre</th><th>Post</th><th>Vocab Test</th></tr>
      ${r.topics.length ? '' : '<tr><td colspan="8">Em chưa học unit nào.</td></tr>'}
      ${r.topics.map(t=>`<tr><td>${escHtml(t.topic)}</td><td>${t.sec.learn}%</td><td>${t.sec.game}%</td><td>${t.sec.practice}%</td><td>${t.sec.review}%</td><td>${t.sec.pre}%</td><td>${t.sec.post}%</td><td>${t.vt||"—"}</td></tr>${t.task||t.sg?`<tr><td colspan="8" class="rep-sub">${t.task?"Pre và Post, lần nộp đầu: "+escHtml(t.task):""}${t.task&&t.sg?"<br>":""}${t.sg?"Game kỹ năng, lần đầu: "+escHtml(t.sg):""}</td></tr>`:""}`).join('')}
    </table>
    <p class="rv-lead" style="margin-bottom:12px;">${r.games ? `Game phần Learn: ${r.games} lượt · đúng ${r.gameAcc}%<br>` : ''}Ôn tập: ${r.reviewSessions} lượt · gần nhất ${r.lastReview}${r.weakWords.length ? `<br>Từ hay sai: ${escHtml(r.weakWords.join(', '))}` : ''}</p>
    <div class="pg-actions">
      <button class="pg-btn go" id="repCopy">📋 Sao chép để gửi Zalo cho cô</button>
      ${SHEET_URL ? `<button class="pg-btn" id="repSend">📤 Gửi lên bảng điểm lớp</button>` : ''}
    </div>
    <div class="report-status" id="repStatus"></div>`;
  document.getElementById('reportOverlay').classList.add('show');
  document.getElementById('repClose').onclick = ()=> document.getElementById('reportOverlay').classList.remove('show');
  document.getElementById('repCopy').onclick = ()=> copyText(text).then(ok=>{
    const st = document.getElementById('repStatus');
    st.style.color = ok ? 'var(--moss)' : 'var(--danger)';
    st.textContent = ok ? 'Đã sao chép! Em mở Zalo, dán vào tin nhắn gửi cô nhé.' : 'Chưa sao chép được, em chụp màn hình bảng này gửi cô nhé.';
  });
  const sb = document.getElementById('repSend');
  if(sb) sb.onclick = ()=> sendToSheet(r, text, sb);
}
function copyText(text){
  if(navigator.clipboard && window.isSecureContext){
    return navigator.clipboard.writeText(text).then(()=>true).catch(()=>legacyCopy(text));
  }
  return Promise.resolve(legacyCopy(text));
}
function legacyCopy(text){
  try{
    const ta = document.createElement('textarea');
    ta.value = text; ta.style.position='fixed'; ta.style.opacity='0';
    document.body.appendChild(ta); ta.select();
    const ok = document.execCommand('copy'); ta.remove(); return ok;
  }catch(e){ return false; }
}
function sendToSheet(r, text, btn){
  const st = document.getElementById('repStatus');
  btn.disabled = true; st.style.color='var(--ink-soft)'; st.textContent = 'Đang gửi...';
  const payload = {...r, topics: JSON.stringify(r.topics), weakWords: r.weakWords.join(', '), summary: text};
  fetch(SHEET_URL, {method:'POST', mode:'no-cors', headers:{'Content-Type':'text/plain;charset=utf-8'}, body: JSON.stringify(payload)})
    .then(()=>{ st.style.color='var(--moss)'; st.textContent = 'Đã gửi lên bảng điểm của cô ✅'; })
    .catch(()=>{ st.style.color='var(--danger)'; st.textContent = 'Gửi chưa được (mạng lỗi). Em bấm Sao chép rồi gửi Zalo cho cô nhé.'; btn.disabled = false; });
}

/* ---------- gắn sự kiện header ---------- */
document.getElementById('studentChip').onclick = ()=>{ saveProgress(); showLogin(); };
document.getElementById('btnReviewToday').onclick = ()=>{ if(currentStudent) openReviewSession(null); else showLogin(); };
document.getElementById('btnReport').onclick = showReport;

/* INIT moved to end of script */

/* ===================== BONUS GAMES: Chant + Speed Round ===================== */
const CHANTS = {};

// Entry point shown on the topic-celebration screen
function showBonusPicker(){
  document.getElementById('journeyStationView').innerHTML = `
    <div class="step-shell">
      <div class="step-body">
        <div class="step-inner bonus-picker">
          <div class="trophy">🎮</div>
          <h2>Trò chơi thưởng</h2>
          <p>Ôn lại từ vựng ${topicName(state.currentTopic)} theo cách vui hơn — không bắt buộc, chỉ để cộng thêm điểm!</p>
          <div class="bonus-cards">
            <div class="bonus-card" id="bonusCardChant">
              <div class="bc-icon">🎵</div>
              <div class="bc-title">Chant / hội thoại</div>
              <div class="bc-desc">Nghe và đọc theo một đoạn chant ngắn chứa các từ vựng vừa học.</div>
            </div>
            <div class="bonus-card" id="bonusCardBattle">
              <div class="bc-icon">⚡</div>
              <div class="bc-title">Speed Round</div>
              <div class="bc-desc">Trả lời nhanh trong thời gian giới hạn, ghi điểm và phá kỷ lục của chính bạn.</div>
            </div>
          </div>
          <div class="bonus-skip">
            <button id="bonusSkip">Bỏ qua, về bản đồ →</button>
          </div>
        </div>
      </div>
    </div>`;
  document.getElementById('bonusCardChant').addEventListener('click', runChant);
  document.getElementById('bonusCardBattle').addEventListener('click', runSpeedRound);
  document.getElementById('bonusSkip').addEventListener('click', showJourneyMap);
}

/* ---- Chant / hội thoại ngắn theo từng topic ---- */
function runChant(){
  const list = CHANTS[state.currentTopic];
  const chant = list[Math.floor(Math.random()*list.length)];
  document.getElementById('journeyStationView').innerHTML = `
    <div class="step-shell">
      <div class="step-top-row">
        <button class="step-exit" id="stepExitBtn">← Quay lại bản đồ</button>
        <span class="step-word-chip">🎵 Chant</span>
      </div>
      <div class="step-body">
        <div class="step-inner chant-box">
          <div class="vc-label" style="text-align:center;margin-bottom:10px;">${chant.title}</div>
          <div id="chantLines"></div>
          <div class="audio-row" style="margin-top:14px;justify-content:center;display:flex;">
            <button class="pg-btn" id="chantPlay">▶ Nghe và đọc theo</button>
          </div>
          <div class="chant-targets">
            ${chant.targets.map(t=>`<span>${t}</span>`).join('')}
          </div>
          <div class="chant-reward-note" id="chantRewardNote">Nghe hết bài chant để nhận +10 điểm.</div>
        </div>
      </div>
    </div>`;
  document.getElementById('stepExitBtn').addEventListener('click', showJourneyMap);
  document.getElementById('chantLines').innerHTML = chant.lines.map((l,i)=>{
    let highlighted = l;
    chant.targets.forEach(t=>{
      const re = new RegExp(t, 'i');
      highlighted = highlighted.replace(re, `<b>${t}</b>`);
    });
    return `<div class="chant-line" id="cline-${i}">${highlighted}</div>`;
  }).join('');
  let rewarded = false;
  document.getElementById('chantPlay').addEventListener('click', ()=>{
    chant.lines.forEach((l,i)=>{
      setTimeout(()=>{
        document.querySelectorAll('.chant-line').forEach(el=>el.classList.remove('active'));
        const el = document.getElementById('cline-'+i);
        if(el) el.classList.add('active');
        speak(l.replace(/[,.!]/g,''));
      }, i*1900);
    });
    setTimeout(()=>{
      if(!rewarded){
        rewarded = true;
        addXp(10);
        const note = document.getElementById('chantRewardNote');
        if(note) note.textContent = '+10 điểm! Bạn có thể nghe lại hoặc quay về bản đồ.';
      }
    }, chant.lines.length*1900);
  });
}

/* ---- Speed Round (bản 1 người chơi của buzzer battle gốc) ---- */
function runSpeedRound(){
  state.battle = {round:0, totalRounds:6, score:0, best: state.battleBest || 0, timeLeft:8, timer:null};
  renderSpeedRoundQuestion();
}
function renderSpeedRoundQuestion(){
  if(state.battle.round >= state.battle.totalRounds){
    return finishSpeedRound();
  }
  const list = vocabOf(state.currentTopic);
  const v = list[Math.floor(Math.random()*list.length)];
  const distractors = shuffle(list.filter(x=>x.word!==v.word)).slice(0,3);
  const options = shuffle([v, ...distractors]);
  if(state.battle.timer) clearInterval(state.battle.timer);
  state.battle.timeLeft = 8;
  document.getElementById('journeyStationView').innerHTML = `
    <div class="step-shell">
      <div class="step-top-row">
        <button class="step-exit" id="stepExitBtn">← Quay lại bản đồ</button>
        <span class="step-word-chip">⚡ Speed Round</span>
      </div>
      <div class="step-body">
        <div class="step-inner">
          <div class="battle-vs">
            <div class="battle-side"><div>ĐIỂM</div><div class="pts">${state.battle.score}</div></div>
            <div class="battle-side best"><div>KỶ LỤC</div><div class="pts">${state.battle.best}</div></div>
          </div>
          <div class="battle-round-counter">Câu ${state.battle.round+1}/${state.battle.totalRounds}</div>
          <div class="battle-timer">Còn <span id="timeLeft">8</span>s</div>
          <div class="battle-bar"><div class="battle-bar-fill" id="barFill"></div></div>
          <p class="pg-prompt" style="text-align:center;">Nghĩa tiếng Việt: <span class="hl">${v.viet}</span></p>
          <div class="pg-choice-grid" id="battleChoices"></div>
        </div>
      </div>
    </div>`;
  document.getElementById('stepExitBtn').addEventListener('click', showJourneyMap);
  document.getElementById('battleChoices').innerHTML = options.map(o=>
    `<button class="pg-choice" data-w="${o.word}">${o.word}</button>`).join('');
  state.battle.timer = setInterval(()=>{
    state.battle.timeLeft--;
    const tl = document.getElementById('timeLeft');
    const bar = document.getElementById('barFill');
    if(tl) tl.textContent = state.battle.timeLeft;
    if(bar) bar.style.width = (state.battle.timeLeft/8*100)+'%';
    if(state.battle.timeLeft<=0){
      clearInterval(state.battle.timer);
      document.querySelectorAll('#battleChoices .pg-choice').forEach(b=>b.disabled=true);
      const correctBtn = document.querySelector(`#battleChoices [data-w="${v.word}"]`);
      if(correctBtn) correctBtn.classList.add('correct');
      state.battle.round++;
      state.pendingTimeout = setTimeout(renderSpeedRoundQuestion, 1100);
    }
  },1000);
  document.querySelectorAll('#battleChoices .pg-choice').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      clearInterval(state.battle.timer);
      document.querySelectorAll('#battleChoices .pg-choice').forEach(b=>b.disabled=true);
      if(btn.dataset.w===v.word){
        btn.classList.add('correct');
        state.battle.score += 10;
      } else {
        btn.classList.add('wrong');
        const correctBtn = document.querySelector(`#battleChoices [data-w="${v.word}"]`);
        if(correctBtn) correctBtn.classList.add('correct');
      }
      state.battle.round++;
      state.pendingTimeout = setTimeout(renderSpeedRoundQuestion, 1100);
    });
  });
}
function finishSpeedRound(){
  const finalScore = state.battle.score;
  const isNewBest = finalScore > (state.battleBest || 0);
  if(isNewBest) state.battleBest = finalScore;
  document.getElementById('journeyStationView').innerHTML = `
    <div class="step-shell">
      <div class="step-body">
        <div class="step-inner battle-result-screen">
          <div class="emoji">${isNewBest ? '🏆' : '⚡'}</div>
          <h3>${isNewBest ? 'Kỷ lục mới!' : 'Hoàn thành Speed Round!'}</h3>
          <p>Bạn đạt ${finalScore} điểm trong vòng này${isNewBest ? ' — đây là kỷ lục mới của bạn!' : ` (kỷ lục hiện tại: ${state.battleBest||0} điểm)`}.</p>
          <div class="pg-actions">
            <button class="pg-btn go" id="speedAgain">Chơi lại</button>
            <button class="pg-btn alt" id="speedToMap">Về bản đồ</button>
          </div>
        </div>
      </div>
    </div>`;
  if(finalScore>0) addXp(finalScore);
  fireConfetti(isNewBest ? 40 : 20);
  document.getElementById('speedAgain').addEventListener('click', runSpeedRound);
  document.getElementById('speedToMap').addEventListener('click', showJourneyMap);
}


/* ===================================================================
   NHÂN VẬT GỐC phong cách anime (vẽ bằng SVG, không dùng nhân vật có bản quyền)
   =================================================================== */
const HERO_DEFS = {
  loivan:   {name:'Lôi Vân',    role:'Kiếm sĩ',   skin:'#F6D2B8', skinS:'#E2AE90', hair:'#1F5F6B', hairL:'#3E98A6', eye:'#E2B03B', outfit:'#2F4A7A', outfitL:'#5C7FB8', trim:'#E9C46A', style:'spiky',  acc:'scarf', accC:'#3A86C8', weapon:'sword',  wc:'#FFD84D', fx:'High voltage'},
  havy:     {name:'Hạ Vy',      role:'Xạ thủ',    skin:'#F8DCC6', skinS:'#E8B89C', hair:'#5B3A8C', hairL:'#8F6AC8', eye:'#3FAE6A', outfit:'#2F6B45', outfitL:'#4F9A68', trim:'#D9C38A', style:'bob',    acc:'hood',  accC:'#245A3A', weapon:'bow',    wc:'#9C6B3A', fx:'Bow and arrow'},
  viemlong: {name:'Viêm Long',  role:'Pháp sư',   skin:'#F2CDB0', skinS:'#DCA486', hair:'#B3262E', hairL:'#E2513F', eye:'#F08A24', outfit:'#5A1E2A', outfitL:'#8C2F3E', trim:'#F2B84B', style:'swept',  acc:'collar',accC:'#2A1418', weapon:'orb',    wc:'#FF7A1A', fx:'Fire'},
  nguyetanh:{name:'Nguyệt Ảnh', role:'Sát thủ',   skin:'#EFD0BC', skinS:'#D6A98E', hair:'#1E2A55', hairL:'#3B4F94', eye:'#B04BD6', outfit:'#2B2140', outfitL:'#4A3A6E', trim:'#A58BD6', style:'ponytail',acc:'mask', accC:'#1A1528', weapon:'daggers',wc:'#C9D3E8', fx:'Dagger'},
  bangtam:  {name:'Băng Tâm',   role:'Thương thủ',skin:'#F9E0D0', skinS:'#E9BEA6', hair:'#7FC8E8', hairL:'#BDE6F7', eye:'#2F7FD8', outfit:'#C9D6E6', outfitL:'#EEF3F9', trim:'#4C8ED9', style:'long',   acc:'cape',  accC:'#2F6FB8', weapon:'spear',  wc:'#9FE3FF', fx:'Sparkles'},
  thachho:  {name:'Thạch Hổ',   role:'Hộ vệ',     skin:'#B57A55', skinS:'#93603F', hair:'#1B1B22', hairL:'#3A3A48', eye:'#C9832E', outfit:'#8A6A1E', outfitL:'#D1A93A', trim:'#F3DC8A', style:'short',  acc:'pauldron',accC:'#6B4F12', weapon:'shield', wc:'#C93A3A', fx:'Collision'}
};
const FOE_DEFS = {
  shadow1: {skin:'#6B6F86', skinS:'#4E5268', hair:'#18151F', hairL:'#2C2838', eye:'#FF3B3B', outfit:'#2A2733', outfitL:'#47425A', trim:'#8E2A3A', style:'spiky', acc:'helm', accC:'#3A3646', weapon:'sword', wc:'#B33A4A', foe:true},
  shadow2: {skin:'#7A6F86', skinS:'#5A5068', hair:'#2A0F1F', hairL:'#4A1D36', eye:'#FF5A1F', outfit:'#331B2B', outfitL:'#56304A', trim:'#C2602F', style:'swept', acc:'mask', accC:'#1E0F18', weapon:'daggers', wc:'#D27A3A', foe:true},
  shadow3: {skin:'#5F7A80', skinS:'#46595E', hair:'#0F1E22', hairL:'#24434A', eye:'#3BFFB0', outfit:'#1D2E33', outfitL:'#355157', trim:'#3BBF8F', style:'long', acc:'hood', accC:'#16252A', weapon:'orb', wc:'#3BFFB0', foe:true},
  warlord: {skin:'#6E5A7A', skinS:'#52425C', hair:'#E8E0F0', hairL:'#FFFFFF', eye:'#FF2A55', outfit:'#2B1030', outfitL:'#4D1E55', trim:'#E0B04A', style:'swept', acc:'horns', accC:'#1A0A1E', weapon:'sword', wc:'#FF2A55', foe:true, boss:true}
};

function heroSvg(id){
  const d = HERO_DEFS[id] || FOE_DEFS[id] || HERO_DEFS.loivan;
  const u = 'h'+id;
  const eyes = (x, flip)=>{
    const s = flip ? -1 : 1;
    return `<g transform="translate(${x} 100) scale(${s} 1)">
      <path d="M-12 -1 Q0 -7 11 -3 L10 9 Q0 12 -10 8 Z" fill="#fff"/>
      <ellipse cx="0.5" cy="3.5" rx="6.8" ry="8.4" fill="url(#${u}iris)"/>
      <ellipse cx="0.5" cy="5" rx="3" ry="4.2" fill="#140F1C"/>
      <circle cx="-2.4" cy="0" r="2.3" fill="#fff"/><circle cx="3.2" cy="8" r="1.1" fill="#fff" opacity=".85"/>
      <path d="M-13 -1 Q-1 -9 12 -4 L15 -6" stroke="#1A1420" stroke-width="3.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M-9 10 Q0 12 9 9" stroke="#1A1420" stroke-width="1" fill="none" opacity=".5"/>
      <path d="M-12 -17 Q0 ${d.foe?-14:-20} 13 -16" stroke="${d.hair}" stroke-width="2.4" fill="none" stroke-linecap="round"/>
    </g>`;
  };
  // tóc sau
  const backHair = {
    spiky:   `<path d="M52 92 Q48 40 100 30 Q152 40 148 92 L150 120 L132 104 L138 132 L116 112 L100 140 L84 112 L62 132 L68 104 L50 120 Z" fill="${d.hair}"/>`,
    bob:     `<path d="M50 95 Q46 38 100 32 Q154 38 150 95 L152 132 Q140 140 130 128 L70 128 Q60 140 48 132 Z" fill="${d.hair}"/>`,
    swept:   `<path d="M52 96 Q46 36 104 28 Q160 38 150 96 L156 128 L138 112 L132 134 L68 134 L62 112 L46 126 Z" fill="${d.hair}"/>`,
    ponytail:`<path d="M52 96 Q48 38 100 32 Q152 38 148 96 L146 120 L54 120 Z" fill="${d.hair}"/><path d="M140 52 Q186 60 176 120 Q170 160 150 190 Q166 140 150 96 Z" fill="${d.hair}"/>`,
    long:    `<path d="M50 96 Q46 36 100 30 Q154 36 150 96 L160 200 Q130 186 128 150 L72 150 Q70 186 40 200 Z" fill="${d.hair}"/>`,
    short:   `<path d="M56 92 Q52 42 100 36 Q148 42 144 92 L142 104 L58 104 Z" fill="${d.hair}"/>`
  }[d.style];
  const fringe = {
    spiky:   `<path d="M56 86 Q60 46 100 42 Q140 46 146 86 L132 70 L130 92 L116 66 L108 90 L98 62 L88 90 L80 66 L70 92 L68 70 Z" fill="url(#${u}hair)"/>`,
    bob:     `<path d="M54 92 Q56 46 100 42 Q144 46 148 92 L138 76 Q126 70 120 84 L114 62 Q100 76 84 64 Q78 80 66 74 Z" fill="url(#${u}hair)"/>`,
    swept:   `<path d="M54 90 Q58 42 106 40 Q146 46 148 88 Q132 62 112 70 Q120 82 100 92 Q104 74 86 68 Q70 74 66 94 Z" fill="url(#${u}hair)"/>`,
    ponytail:`<path d="M56 90 Q58 44 100 42 Q142 44 146 90 L136 74 L126 86 L120 62 Q106 82 94 64 L86 84 L76 66 L66 86 Z" fill="url(#${u}hair)"/>`,
    long:    `<path d="M54 94 Q56 44 100 40 Q144 44 146 94 L140 74 Q130 64 118 82 L112 60 Q100 78 88 60 L80 82 Q70 68 60 76 Z" fill="url(#${u}hair)"/><path d="M56 96 Q52 130 60 160 L66 120 Z M144 96 Q148 130 140 160 L134 120 Z" fill="url(#${u}hair)"/>`,
    short:   `<path d="M58 86 Q60 48 100 44 Q140 48 142 86 L134 72 L126 80 L118 64 L106 76 L96 62 L86 76 L76 66 L68 80 Z" fill="url(#${u}hair)"/>`
  }[d.style];
  const weapon = {
    sword:  `<g transform="translate(14 -6) rotate(-16 150 170)"><rect x="146" y="40" width="9" height="120" rx="2" fill="${d.wc}"/><rect x="149" y="40" width="3" height="120" fill="#fff" opacity=".55"/><path d="M146 40 L150.5 26 L155 40 Z" fill="${d.wc}"/><rect x="134" y="158" width="33" height="7" rx="3" fill="${d.trim}"/><rect x="147" y="165" width="7" height="22" rx="2" fill="#3A2A20"/></g>`,
    bow:    `<path d="M30 40 Q-6 130 36 214" stroke="${d.wc}" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M30 40 L36 214" stroke="#EDE6D6" stroke-width="1.6"/><path d="M28 120 L72 112" stroke="#6B4A2A" stroke-width="3"/><path d="M72 112 l-8 -4 l2 8 Z" fill="#C9D3E8"/>`,
    orb:    `<circle cx="160" cy="176" r="20" fill="${d.wc}" opacity=".35"/><circle cx="160" cy="176" r="13" fill="${d.wc}"/><circle cx="155" cy="171" r="4" fill="#fff" opacity=".8"/><path d="M150 168 Q160 140 170 168" fill="none" stroke="#FFD27A" stroke-width="2" opacity=".8"/>`,
    daggers:`<g transform="rotate(30 40 180)"><path d="M36 128 L44 128 L42 186 L38 186 Z" fill="${d.wc}"/><rect x="31" y="186" width="18" height="5" rx="2" fill="${d.trim}"/><rect x="37" y="191" width="6" height="16" fill="#2A1E30"/></g><g transform="rotate(-30 160 180)"><path d="M156 128 L164 128 L162 186 L158 186 Z" fill="${d.wc}"/><rect x="151" y="186" width="18" height="5" rx="2" fill="${d.trim}"/><rect x="157" y="191" width="6" height="16" fill="#2A1E30"/></g>`,
    spear:  `<path d="M168 20 L176 220" stroke="#5B6E88" stroke-width="6" stroke-linecap="round"/><path d="M164 22 L170 -4 L178 20 Q172 30 164 22 Z" fill="${d.wc}"/><path d="M162 40 Q172 34 182 40" stroke="${d.trim}" stroke-width="4" fill="none"/>`,
    shield: `<path d="M18 132 Q18 116 46 112 Q74 116 74 132 L70 178 Q60 204 46 212 Q32 204 22 178 Z" fill="${d.wc}" stroke="${d.trim}" stroke-width="5"/><path d="M46 126 L54 150 L46 176 L38 150 Z" fill="${d.trim}"/>`
  }[d.weapon];
  const acc = {
    scarf:   `<path d="M68 150 Q100 166 132 150 L136 166 Q100 184 64 166 Z" fill="${d.accC}"/><path d="M118 164 L132 210 L118 206 L110 172 Z" fill="${d.accC}"/>`,
    hood:    `<path d="M40 110 Q38 26 100 20 Q162 26 160 110 L150 104 Q150 46 100 40 Q50 46 50 104 Z" fill="${d.accC}"/>`,
    collar:  `<path d="M60 146 L72 120 L100 156 L128 120 L140 146 L100 172 Z" fill="${d.accC}"/><path d="M72 120 L100 156 L128 120" stroke="${d.trim}" stroke-width="2.5" fill="none"/>`,
    mask:    `<path d="M70 112 Q100 104 130 112 L128 132 Q100 146 72 132 Z" fill="${d.accC}"/><path d="M72 114 Q100 108 128 114" stroke="${d.trim}" stroke-width="1.6" fill="none"/>`,
    cape:    `<path d="M40 160 Q30 210 26 230 L174 230 Q170 210 160 160 Z" fill="${d.accC}"/><circle cx="66" cy="160" r="6" fill="${d.trim}"/><circle cx="134" cy="160" r="6" fill="${d.trim}"/>`,
    pauldron:`<path d="M36 170 Q40 140 74 144 L78 178 Q56 186 36 182 Z" fill="${d.outfitL}" stroke="${d.trim}" stroke-width="3"/><path d="M164 170 Q160 140 126 144 L122 178 Q144 186 164 182 Z" fill="${d.outfitL}" stroke="${d.trim}" stroke-width="3"/>`,
    helm:    `<path d="M50 92 Q48 30 100 26 Q152 30 150 92 L140 90 Q138 50 100 46 Q62 50 60 90 Z" fill="${d.accC}"/><path d="M96 20 L100 4 L104 20 Z" fill="${d.trim}"/>`,
    horns:   `<path d="M66 54 Q40 30 48 6 Q60 36 80 46 Z M134 54 Q160 30 152 6 Q140 36 120 46 Z" fill="${d.accC}"/>`
  }[d.acc] || '';
  const capeBehind = d.acc==='cape' ? acc : '';
  const accFront = d.acc==='cape' ? '' : acc;
  const mouth = d.acc==='mask' ? '' : `<path d="M93 128 Q100 ${d.foe?126:131} 107 128" stroke="#7A3B3B" stroke-width="2.2" fill="none" stroke-linecap="round"/>`;
  return `<svg viewBox="-10 -10 220 240" xmlns="http://www.w3.org/2000/svg" class="hero-svg">
    <defs>
      <radialGradient id="${u}iris" cx="45%" cy="35%" r="70%"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset=".35" stop-color="${d.eye}"/><stop offset="1" stop-color="#140F1C"/></radialGradient>
      <linearGradient id="${u}hair" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${d.hairL}"/><stop offset=".6" stop-color="${d.hair}"/></linearGradient>
      <linearGradient id="${u}cloth" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${d.outfitL}"/><stop offset="1" stop-color="${d.outfit}"/></linearGradient>
      <linearGradient id="${u}skin" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${d.skin}"/><stop offset="1" stop-color="${d.skinS}"/></linearGradient>
    </defs>
    ${['sword','daggers','spear'].includes(d.weapon) ? weapon : ''}
    ${capeBehind}
    ${backHair}
    <path d="M86 132 L86 156 Q100 166 114 156 L114 132 Z" fill="${d.skinS}"/>
    <path d="M34 230 Q36 170 76 154 Q100 170 124 154 Q164 170 166 230 Z" fill="url(#${u}cloth)"/>
    <path d="M76 154 Q100 176 124 154" stroke="${d.trim}" stroke-width="4" fill="none"/>
    <path d="M100 172 L100 230" stroke="${d.trim}" stroke-width="3" opacity=".7"/>
    <path d="M60 72 Q58 116 76 136 Q90 150 100 153 Q110 150 124 136 Q142 116 140 72 Q100 52 60 72 Z" fill="url(#${u}skin)"/>
    <path d="M86 146 Q100 156 114 146" stroke="${d.skinS}" stroke-width="2" fill="none" opacity=".6"/>
    <ellipse cx="57" cy="104" rx="6" ry="10" fill="${d.skinS}"/><ellipse cx="143" cy="104" rx="6" ry="10" fill="${d.skinS}"/>
    ${eyes(80,false)}${eyes(120,true)}
    <path d="M101 104 L98 116 L102 117" stroke="${d.skinS}" stroke-width="2" fill="none" stroke-linecap="round"/>
    ${mouth}
    ${d.foe ? '' : `<ellipse cx="74" cy="118" rx="7" ry="3.5" fill="#FF8FA3" opacity=".25"/><ellipse cx="126" cy="118" rx="7" ry="3.5" fill="#FF8FA3" opacity=".25"/>`}
    ${fringe}
    <path d="M78 56 Q92 48 108 50" stroke="#fff" stroke-width="3" opacity=".35" fill="none" stroke-linecap="round"/>
    ${accFront}
    ${['sword','daggers','spear'].includes(d.weapon) ? '' : weapon}
    ${d.foe ? `<g opacity=".9"><circle cx="80" cy="101" r="9" fill="${d.eye}" opacity=".25"/><circle cx="120" cy="101" r="9" fill="${d.eye}" opacity=".25"/></g>` : ''}
  </svg>`;
}


/* ===================================================================
   ÂM THANH GAME: nhạc nền, reo hò, vỗ tay, kèn chiến thắng (tạo bằng Web Audio)
   =================================================================== */
const SND = {ctx:null, master:null, musicGain:null, timer:null, step:0, next:0, theme:null,
  on: (()=>{ try{ const v = storage.get('soundOn'); return v===null ? true : !!v; }catch(e){ return true; } })()};
function sndCtx(){
  try{
    if(!SND.ctx){
      SND.ctx = new (window.AudioContext||window.webkitAudioContext)();
      SND.master = SND.ctx.createGain(); SND.master.gain.value = SND.on ? 0.9 : 0; SND.master.connect(SND.ctx.destination);
    }
    if(SND.ctx.state==='suspended') SND.ctx.resume();
    return SND.ctx;
  }catch(e){ return null; }
}
let SND_NOISE = null;
function noiseBuf(c){
  if(SND_NOISE) return SND_NOISE;
  const b = c.createBuffer(1, c.sampleRate*1, c.sampleRate), d = b.getChannelData(0);
  for(let i=0;i<d.length;i++) d[i] = Math.random()*2-1;
  return SND_NOISE = b;
}
function env(g, t, a, peak, dcy){ g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(peak, t+a); g.gain.exponentialRampToValueAtTime(0.0001, t+a+dcy); }
function osc(type, f, t, dur, peak, dest, f2){
  const c = SND.ctx, o = c.createOscillator(), g = c.createGain();
  o.type = type; o.frequency.setValueAtTime(f, t); if(f2) o.frequency.exponentialRampToValueAtTime(f2, t+dur);
  env(g, t, 0.01, peak, dur); o.connect(g); g.connect(dest||SND.master); o.start(t); o.stop(t+dur+0.05);
}
function noise(t, dur, peak, type, freq, q, dest){
  const c = SND.ctx, s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
  s.buffer = noiseBuf(c); f.type = type||'bandpass'; f.frequency.value = freq||1500; f.Q.value = q||1;
  env(g, t, 0.004, peak, dur); s.connect(f); f.connect(g); g.connect(dest||SND.master);
  s.start(t, Math.random()*0.5); s.stop(t+dur+0.05);
}

/* ---------- nhạc nền ---------- */
const NOTE = n=> 440*Math.pow(2,(n-69)/12);
const THEMES = {
  action:{bpm:126, prog:[[57,60,64],[53,57,60],[48,52,55],[55,59,62]], drums:true, lead:[0,2,1,2,0,2,1,3]},
  quiz:  {bpm:112, prog:[[48,52,55],[55,59,62],[57,60,64],[53,57,60]], drums:true, lead:[0,1,2,1,2,1,0,1]},
  epic:  {bpm:100, prog:[[50,53,57],[46,50,53],[48,52,55],[45,49,52]], drums:true, lead:[0,2,0,1,0,2,1,2]}
};
function musicStart(theme){
  musicStop();
  if(!SND.on) { SND.theme = theme; return; }
  const c = sndCtx(); if(!c) return;
  SND.theme = theme; SND.step = 0; SND.next = c.currentTime + 0.08;
  SND.musicGain = c.createGain(); SND.musicGain.gain.value = 0.0001; SND.musicGain.connect(SND.master);
  SND.musicGain.gain.exponentialRampToValueAtTime(0.32, c.currentTime+1.2);
  const th = THEMES[theme] || THEMES.action, spb = 60/th.bpm/4;
  SND.timer = setInterval(()=>{
    while(SND.next < c.currentTime + 0.15){
      const st = SND.step, t = SND.next, bar = Math.floor(st/16)%th.prog.length, s16 = st%16, ch = th.prog[bar], mg = SND.musicGain;
      if(th.drums){
        if(s16%4===0) osc('sine', 120, t, 0.18, 0.55, mg, 45);
        if(s16===4||s16===12) noise(t, 0.12, 0.22, 'highpass', 1800, 0.7, mg);
        if(s16%2===0) noise(t, 0.03, 0.06, 'highpass', 7000, 0.7, mg);
      }
      if(s16===0||s16===8||s16===10) osc('sawtooth', NOTE(ch[0]-12), t, spb*3, 0.10, mg);
      if(s16===0){ ch.forEach(n=> osc('triangle', NOTE(n), t, spb*15, 0.035, mg)); }
      if(s16%2===0){ const n = ch[th.lead[(s16/2)%th.lead.length]%3] + 12; osc('square', NOTE(n), t, spb*1.4, 0.022, mg); }
      SND.step++; SND.next += spb;
    }
  }, 30);
}
function musicStop(){
  if(SND.timer){ clearInterval(SND.timer); SND.timer = null; }
  if(SND.musicGain && SND.ctx){ const g = SND.musicGain; try{ g.gain.cancelScheduledValues(SND.ctx.currentTime); g.gain.setTargetAtTime(0.0001, SND.ctx.currentTime, 0.15); }catch(e){} setTimeout(()=>{ try{ g.disconnect(); }catch(e){} }, 800); }
  SND.musicGain = null;
}

/* ---------- hiệu ứng ---------- */
function sfxApplause(sec, strength){
  const c = sndCtx(); if(!c || !SND.on) return;
  const t0 = c.currentTime, n = Math.round((sec||2.5)*45*(strength||1));
  for(let i=0;i<n;i++){
    const t = t0 + Math.random()*(sec||2.5)*(0.6+0.4*Math.random());
    noise(t, 0.025+Math.random()*0.03, 0.10+Math.random()*0.12, 'bandpass', 900+Math.random()*2400, 1.2);
  }
}
function sfxCheer(){
  const c = sndCtx(); if(!c || !SND.on) return;
  const t = c.currentTime;
  for(let k=0;k<7;k++){
    const base = 260 + Math.random()*260, d = 1.3+Math.random()*0.6, st = t + Math.random()*0.25;
    const o = c.createOscillator(), f = c.createBiquadFilter(), g = c.createGain();
    o.type = 'sawtooth'; o.frequency.setValueAtTime(base, st); o.frequency.linearRampToValueAtTime(base*1.5, st+0.35); o.frequency.linearRampToValueAtTime(base*1.2, st+d);
    f.type = 'bandpass'; f.frequency.value = 900+Math.random()*500; f.Q.value = 3;
    g.gain.setValueAtTime(0.0001, st); g.gain.exponentialRampToValueAtTime(0.045, st+0.2); g.gain.exponentialRampToValueAtTime(0.0001, st+d);
    o.connect(f); f.connect(g); g.connect(SND.master); o.start(st); o.stop(st+d+0.05);
  }
  noise(t, 1.6, 0.08, 'bandpass', 1200, 0.6);
}
function sfxFanfare(){
  const c = sndCtx(); if(!c || !SND.on) return;
  const t = c.currentTime;
  [[60,0,.16],[64,.16,.16],[67,.32,.16],[72,.48,.5],[67,.98,.14],[72,1.12,.7]].forEach(([n,dt,d])=>{
    osc('sawtooth', NOTE(n), t+dt, d, 0.09); osc('square', NOTE(n+12), t+dt, d, 0.03); osc('triangle', NOTE(n-12), t+dt, d, 0.08);
  });
}
function sfxFail(){
  const c = sndCtx(); if(!c || !SND.on) return;
  const t = c.currentTime;
  [[55,0],[54,.32],[53,.64]].forEach(([n,dt])=> osc('sawtooth', NOTE(n), t+dt, 0.3, 0.07));
  osc('sawtooth', NOTE(52), t+0.96, 0.9, 0.08, null, NOTE(47));
}
function sfxBoom(){ const c = sndCtx(); if(!c || !SND.on) return; const t = c.currentTime; noise(t, 0.45, 0.5, 'lowpass', 900, 0.8); osc('sine', 150, t, 0.4, 0.4, null, 40); }
function sfxLaser(){ const c = sndCtx(); if(!c || !SND.on) return; osc('square', 1400, c.currentTime, 0.18, 0.06, null, 180); }
function sfxWhoosh(){ const c = sndCtx(); if(!c || !SND.on) return; noise(c.currentTime, 0.3, 0.15, 'bandpass', 700, 0.5); }
function sfxBuzz(){ const c = sndCtx(); if(!c || !SND.on) return; osc('sawtooth', 110, c.currentTime, 0.5, 0.12); osc('square', 116, c.currentTime, 0.5, 0.06); }
function sfxDing(){ const c = sndCtx(); if(!c || !SND.on) return; const t = c.currentTime; osc('sine', 1318, t, 0.5, 0.15); osc('sine', 1760, t+0.08, 0.6, 0.12); }
function sfxCelebrate(stars){
  if(stars>=3){ sfxFanfare(); setTimeout(()=>{ sfxApplause(3.2, 1.3); sfxCheer(); }, 500); }
  else if(stars===2){ sfxFanfare(); setTimeout(()=> sfxApplause(2.4, 1), 500); }
  else if(stars===1){ sfxApplause(1.6, 0.6); }
  else sfxFail();
}
function soundToggle(){
  SND.on = !SND.on;
  try{ storage.set('soundOn', SND.on); }catch(e){}
  const c = sndCtx();
  if(c) SND.master.gain.setTargetAtTime(SND.on ? 0.9 : 0, c.currentTime, 0.05);
  if(SND.on && SND.theme && !SND.timer && AR && AR.g) musicStart(SND.theme);
  if(!SND.on) musicStop();
  const b = document.getElementById('btnSound'); if(b) b.textContent = SND.on ? '🔊 Âm thanh' : '🔇 Tắt tiếng';
}
setTimeout(()=>{ const b = document.getElementById('btnSound'); if(b) b.textContent = SND.on ? '🔊 Âm thanh' : '🔇 Tắt tiếng'; }, 0);


/* ===================================================================
   LEARN ARCADE — phần Learn dạng game:
   Thẻ lật · Word Dash · Đua vịt · Lật thẻ ghép đôi · Spelling Bee · Hành trình từ
   =================================================================== */
const AR = {mode:null, timers:[], raf:null, key:null, g:null};
const AR_MODES = [
  {id:'flash', group:'learn',   icon:'🃏', title:'Thẻ lật',        sub:'Xem & nghe từ mới',     c:'#D8ECFF', c2:'#2A8FC8'},
  {id:'dash', group:'game',    icon:'🏃', title:'Word Dash',      sub:'Chạy vào đúng nghĩa',   c:'#DDF7E2', c2:'#2C8443'},
  {id:'race', group:'game',    icon:'🚤', title:'Đua thuyền',      sub:'Vượt đá, về nhất!',     c:'#FFF0C2', c2:'#D9A21C'},
  {id:'memory', group:'game',  icon:'🧩', title:'Lật thẻ ghép đôi',sub:'Từ ↔ nghĩa',            c:'#EDE5FF', c2:'#6A48CC'},
  {id:'bee', group:'game',     icon:'🐝', title:'Spelling Bee',   sub:'Nghe & viết đúng chính tả', c:'#FFE0EA', c2:'#D63A68'},
  {id:'meteor', group:'game', icon:'☄️', title:'Mưa thiên thạch', sub:'Gõ từ để bắn hạ', c:'#DCE3FF', c2:'#2B3A8C'},
  {id:'whack', group:'game', icon:'🔨', title:'Đập chuột từ', sub:'Đập trúng từ đúng', c:'#FFE6CC', c2:'#B8621B'},
  {id:'show', group:'game', icon:'🎤', title:'Đố vui truyền hình', sub:'15 giây · trợ giúp 50:50', c:'#FFE0F0', c2:'#B0246A'},
  {id:'arena', group:'game',   icon:'⚔️', title:'Đấu trường',      sub:'Chọn tướng, hạ quái!',  c:'#E4DDFF', c2:'#3B2A86'},
  {id:'journey', group:'learn', icon:'🗺️', title:'Học kỹ từng từ', sub:'5 bước · bỏ qua từ đã thuộc',    c:'#F2E8DA', c2:'#7A6553'}
];
const AR_CHARS = Object.entries(HERO_DEFS).map(([id,d])=>({id, name:d.name, role:d.role, fx:d.fx}));
const AR_BOATS = [
  {id:'Speedboat', name:'Ca nô'}, {id:'Sailboat', name:'Thuyền buồm'}, {id:'Canoe', name:'Xuồng'}
];
function avatarId(){ return AR_CHARS.some(c=>c.id===state.avatar) ? state.avatar : 'loivan'; }
function heroInfo(){ return AR_CHARS.find(c=>c.id===avatarId()); }
function boatId(){ return AR_BOATS.some(c=>c.id===state.boat) ? state.boat : 'Speedboat'; }

/* ---------- nhân vật SVG ---------- */
function charSvg(id){
  if(id && (HERO_DEFS[id] || FOE_DEFS[id])) return heroSvg(id);
  if(id && typeof PICS!=='undefined' && PICS[id]) return picImg(id);
  if(id==='frog') return `<svg viewBox="0 0 120 120"><ellipse cx="60" cy="112" rx="34" ry="6" fill="rgba(0,0,0,.12)"/>
    <ellipse cx="60" cy="74" rx="42" ry="34" fill="#5CC86B"/><ellipse cx="60" cy="86" rx="26" ry="18" fill="#C9F2B8"/>
    <circle cx="38" cy="40" r="17" fill="#5CC86B"/><circle cx="82" cy="40" r="17" fill="#5CC86B"/>
    <circle cx="38" cy="40" r="11" fill="#fff"/><circle cx="82" cy="40" r="11" fill="#fff"/>
    <circle cx="40" cy="42" r="6" fill="#2B2438"/><circle cx="84" cy="42" r="6" fill="#2B2438"/><circle cx="42" cy="40" r="2" fill="#fff"/><circle cx="86" cy="40" r="2" fill="#fff"/>
    <path d="M40 66 Q60 82 80 66" stroke="#2B2438" stroke-width="4" fill="none" stroke-linecap="round"/>
    <circle cx="30" cy="66" r="6" fill="#FF8FB0" opacity=".7"/><circle cx="90" cy="66" r="6" fill="#FF8FB0" opacity=".7"/>
    <ellipse cx="32" cy="104" rx="12" ry="6" fill="#4AB35A"/><ellipse cx="88" cy="104" rx="12" ry="6" fill="#4AB35A"/></svg>`;
  if(id==='cat') return `<svg viewBox="0 0 120 120"><ellipse cx="60" cy="112" rx="32" ry="6" fill="rgba(0,0,0,.12)"/>
    <ellipse cx="60" cy="90" rx="30" ry="22" fill="#FFA24C"/><ellipse cx="60" cy="96" rx="16" ry="12" fill="#FFE2C2"/>
    <path d="M24 30 L34 62 L50 44 Z" fill="#FFA24C"/><path d="M96 30 L86 62 L70 44 Z" fill="#FFA24C"/>
    <path d="M29 38 L36 56 L44 46 Z" fill="#FFC6D6"/><path d="M91 38 L84 56 L76 46 Z" fill="#FFC6D6"/>
    <circle cx="60" cy="58" r="32" fill="#FFA24C"/>
    <path d="M44 36 l4 10 M60 30 l0 10 M76 36 l-4 10" stroke="#E07B22" stroke-width="4" stroke-linecap="round"/>
    <circle cx="47" cy="58" r="6" fill="#2B2438"/><circle cx="73" cy="58" r="6" fill="#2B2438"/><circle cx="49" cy="56" r="2" fill="#fff"/><circle cx="75" cy="56" r="2" fill="#fff"/>
    <path d="M56 68 L64 68 L60 73 Z" fill="#E0567A"/><path d="M60 73 Q55 79 50 76 M60 73 Q65 79 70 76" stroke="#2B2438" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    <path d="M36 68 L22 66 M36 73 L22 76 M84 68 L98 66 M84 73 L98 76" stroke="#7a4a20" stroke-width="2" stroke-linecap="round"/>
    <circle cx="38" cy="70" r="5" fill="#FF8FB0" opacity=".6"/><circle cx="82" cy="70" r="5" fill="#FF8FB0" opacity=".6"/>
    <path d="M88 96 Q112 90 104 66" stroke="#FFA24C" stroke-width="9" fill="none" stroke-linecap="round"/></svg>`;
  return `<svg viewBox="0 0 120 120"><ellipse cx="60" cy="112" rx="32" ry="6" fill="rgba(0,0,0,.12)"/>
    <path d="M58 14 q6 -10 10 0 q8 -8 8 4" stroke="#F2B705" stroke-width="5" fill="none" stroke-linecap="round"/>
    <ellipse cx="60" cy="86" rx="34" ry="24" fill="#FFD43B"/><circle cx="60" cy="52" r="32" fill="#FFD43B"/>
    <ellipse cx="34" cy="86" rx="10" ry="16" fill="#F7C21C" transform="rotate(20 34 86)"/><ellipse cx="86" cy="86" rx="10" ry="16" fill="#F7C21C" transform="rotate(-20 86 86)"/>
    <circle cx="48" cy="50" r="6" fill="#2B2438"/><circle cx="72" cy="50" r="6" fill="#2B2438"/><circle cx="50" cy="48" r="2" fill="#fff"/><circle cx="74" cy="48" r="2" fill="#fff"/>
    <ellipse cx="60" cy="64" rx="14" ry="7" fill="#FF9F1C"/><path d="M47 64 Q60 70 73 64" stroke="#E07B00" stroke-width="2" fill="none"/>
    <circle cx="38" cy="62" r="6" fill="#FF8FB0" opacity=".75"/><circle cx="82" cy="62" r="6" fill="#FF8FB0" opacity=".75"/>
    <path d="M48 108 l-6 4 l12 0 Z M72 108 l-6 4 l12 0 Z" fill="#FF9F1C"/></svg>`;
}
function botSvg(i){ const others = AR_BOATS.map(b=>b.id).filter(b=>b!==boatId()); return picImg(others[i%others.length]); }

/* ---------- âm thanh hiệu ứng ---------- */
let arAudio = null;
function sfx(kind){
  try{
    if(!arAudio) arAudio = new (window.AudioContext||window.webkitAudioContext)();
    if(arAudio.state==='suspended') arAudio.resume();
    const seq = {good:[[660,.09],[880,.12]], bad:[[220,.16],[160,.2]], coin:[[988,.06],[1319,.12]], win:[[523,.1],[659,.1],[784,.1],[1047,.22]], tap:[[440,.04]], flip:[[600,.05]]}[kind] || [[500,.08]];
    let t = arAudio.currentTime;
    seq.forEach(([f,d])=>{
      const o = arAudio.createOscillator(), g = arAudio.createGain();
      o.type = kind==='bad' ? 'sawtooth' : 'triangle'; o.frequency.value = f;
      g.gain.setValueAtTime(.0001,t); g.gain.exponentialRampToValueAtTime(kind==='tap'?.05:.16, t+.015); g.gain.exponentialRampToValueAtTime(.0001, t+d);
      o.connect(g); g.connect(arAudio.destination); o.start(t); o.stop(t+d+.02); t += d*.9;
    });
  }catch(e){}
}

/* ---------- tiện ích ---------- */
function arT(fn, ms){ const id = setTimeout(fn, ms); AR.timers.push(id); return id; }
function arStop(){
  try{ musicStop(); }catch(e){}
  AR.timers.forEach(clearTimeout); AR.timers = [];
  if(AR.raf){ cancelAnimationFrame(AR.raf); AR.raf = null; }
  AR.key = null;
  if(AR.g) AR.g.dead = true;
  AR.g = null;
}
function arStage(){ return document.getElementById('arStage'); }
function arWords(){ return vocabOf(state.currentTopic); }
function arKey(w){ return statusKey(state.currentTopic, w.word); }
function arDefaultKind(){ const t = topicById(state.currentTopic); return t && (t.skill==='listening' || t.skill==='part1') ? 'hear2en' : 'vi2en'; }
function arAutoSpeak(q){ return q.kind==='listen' || q.kind==='hear2en' || q.kind==='en2vi'; }

function arSpellable(w){ return w.word.trim().split(/\s+/).length <= 3; }
function learnPick(n){
  const words = arWords();
  const scored = shuffle(words).map(w=>{
    const k = arKey(w), st = state.wordStars[k]||0, e = (state.srs||{})[k];
    return {w, s: st*10 - (e ? e.wrong*3 : 0) + Math.random()*6};
  }).sort((a,b)=>a.s-b.s);
  return shuffle(scored.slice(0, Math.min(n, words.length)).map(x=>x.w));
}
function arOptions(w, field, n){
  const pool = shuffle(arWords().filter(x=>x.word!==w.word && x[field]!==w[field]));
  const seen = new Set([String(w[field]).toLowerCase()]);
  const out = [w];
  for(const x of pool){ const v = String(x[field]).toLowerCase(); if(seen.has(v)) continue; seen.add(v); out.push(x); if(out.length>=n) break; }
  return shuffle(out);
}
function arSimilarOptions(w, n){
  const lw = w.word.toLowerCase();
  const pref = (a,b)=>{ let i=0; while(i<a.length && i<b.length && a[i]===b[i]) i++; return i; };
  const pool = arWords().filter(x=>x.word.toLowerCase()!==lw).map(x=>{
    const xw = x.word.toLowerCase();
    return {x, s: pref(xw,lw)*3 - Math.abs(xw.length-lw.length) + (xw[xw.length-1]===lw[lw.length-1]?1:0) + Math.random()*3};
  }).sort((a,b)=>b.s-a.s).slice(0, 6);
  return shuffle([w, ...shuffle(pool).slice(0, n-1).map(p=>p.x)]);
}
function arQuestion(w, kind, n){
  if(kind==='hear2en') return {w, kind, field:'word', opts: arSimilarOptions(w,n), prompt:`<span class="txt">Nghe và chọn đúng từ<small>bấm 🔊 để nghe lại</small></span>`};
  if(kind==='listen') return {w, kind, field:'viet', opts: arOptions(w,'viet',n), prompt:`<span class="txt">Nghe và chọn nghĩa<small>bấm 🔊 để nghe lại</small></span>`};
  if(kind==='en2vi') return {w, kind, field:'viet', opts: arOptions(w,'viet',n), prompt:`<span class="txt">${escHtml(w.word)}<small>${escHtml(w.ipa||'')}</small></span>`};
  return {w, kind:'vi2en', field:'word', opts: arOptions(w,'word',n), prompt:`<span class="txt">${escHtml(w.viet)}<small>${escHtml(w.meaning||'')}</small></span>`};
}

/* ---------- ghi nhận tiến độ từ game ---------- */
function learnCredit(w, correct, src){
  const k = arKey(w);
  if(!state.learnHits) state.learnHits = {};
  if(correct && (src||'game')==='game'){ if(!state.gameWords) state.gameWords = {}; state.gameWords[k] = true; }
  if(correct){
    state.learnHits[k] = (state.learnHits[k]||0) + 1;
    const h = state.learnHits[k];
    const stars = h>=5 ? 3 : h>=3 ? 2 : 1;
    const before = state.wordStars[k]||0;
    if(stars > before) state.wordStars[k] = stars;
  }
  srsAnswer(k, correct);
  if(correct && (state.srs[k].box||0) < 1){ state.srs[k].box = 1; state.srs[k].due = Date.now()+DAY_MS; }
  try{ updateSectionScores(); }catch(e){}
}
function arFinish(game, correct, total, missWords, opts){
  opts = opts || {};
  const acc = total ? correct/total : 0;
  const stars = opts.stars!=null ? opts.stars : (acc>=0.9 ? 3 : acc>=0.7 ? 2 : acc>=0.4 ? 1 : 0);
  const xp = correct*5 + stars*5;
  if(!state.gameLog) state.gameLog = [];
  state.gameLog.push({at:Date.now(), topic:state.currentTopic, game, correct, total});
  if(state.gameLog.length>200) state.gameLog = state.gameLog.slice(-200);
  if(!state.gameBest) state.gameBest = {};
  const gb = state.gameBest[state.currentTopic] || (state.gameBest[state.currentTopic] = {});
  gb[game] = Math.max(gb[game]||0, stars);
  if(xp>0) addXp(xp); else saveProgress();
  checkBadges();
  const uniqMiss = [...new Map((missWords||[]).map(w=>[w.word,w])).values()];
  const title = opts.title || (stars===3 ? 'Xuất sắc! 🏆' : stars===2 ? 'Giỏi lắm! 🎉' : stars===1 ? 'Cố lên nào! 💪' : 'Thử lại nhé! 🌱');
  arStage().innerHTML = `
    <div class="ar-result">
      <div style="width:120px;margin:0 auto;animation:arBob 1.4s ease-in-out infinite;">${charSvg(avatarId())}</div>
      <h3>${title}</h3>
      <div class="stars">${[1,2,3].map(i=>`<span class="${i<=stars?'':'off'}">⭐</span>`).join('')}</div>
      <p>${opts.line || `Đúng ${correct}/${total}`} · +${xp} XP</p>
      ${uniqMiss.length ? `<div class="ar-miss"><div style="justify-content:center;color:var(--ar-muted);">Những từ cần xem lại</div>${uniqMiss.map(w=>`<div><b>${escHtml(w.word)}</b><span>${escHtml(w.viet)}</span></div>`).join('')}</div>` : ''}
      <div class="ar-row">
        <button class="ar-btn big" id="arAgain">↻ Chơi lại</button>
        <button class="ar-btn ghost" id="arOther">Game khác</button>
      </div>
    </div>`;
  try{ musicStop(); }catch(e){}
  if(stars>=2) fireConfetti(stars===3?40:22);
  sfxCelebrate(stars);
  document.getElementById('arAgain').onclick = ()=> startArMode(game);
  document.getElementById('arOther').onclick = ()=>{ const i = AR_MODES.findIndex(m=>m.id===game); const games = AR_MODES.filter(m=>m.group==='game'); const j = games.findIndex(m=>m.id===game); startArMode(games[(j+1)%games.length].id); };
  arRenderHero();
}

/* ---------- khung Learn ---------- */
function showLearn(){ showArcade('learn'); }
function showGame(){ showArcade('game'); }
function showArcade(group){
  arStop();
  AR.group = group;
  const root = document.getElementById(group==='learn' ? 'arcadeRoot' : 'gameRoot');
  const other = document.getElementById(group==='learn' ? 'gameRoot' : 'arcadeRoot');
  if(other) other.innerHTML = '';
  const ja = document.getElementById('journeyArea'); if(ja) ja.style.display = 'none';
  if(!root || !state.currentTopic) return;
  root.innerHTML = `
    <div class="ar-wrap">
      <div class="ar-hero" id="arHero"></div>
      <div class="ar-modes" id="arModes"></div>
      <div class="ar-panel" id="arPanel"><div id="arStage"></div></div>
    </div>`;
  arRenderHero();
  let mode = null;
  try{ mode = storage.get('arMode_'+group); }catch(e){}
  if(!AR_MODES.some(m=>m.id===mode && m.group===group) || mode==='journey') mode = group==='learn' ? 'flash' : 'dash';
  startArMode(mode);
}
function arRenderHero(){
  const el = document.getElementById('arHero');
  if(!el) return;
  const p = topicProgress(state.currentTopic);
  const sc = sectionScores(state.currentTopic);
  const isGame = AR.group==='game';
  const pct = isGame ? sc.game : sc.learn;
  el.innerHTML = `
    <div class="ar-buddy">${charSvg(avatarId())}</div>
    <div class="ar-hello">
      <h3>${isGame ? (pct>=100 ? 'Em đã chinh phục hết các từ trong game! 🏆' : 'Chơi game để ghi nhớ từ nào!') : (pct>=100 ? 'Em đã học hết unit này! 🎉' : pct>0 ? 'Học tiếp nào, em sắp xong rồi!' : 'Chào em! Lật thẻ để làm quen từ mới nhé')}</h3>
      <p>${topicName(state.currentTopic)} · ${p.total} từ · ${isGame ? 'Hoàn thành Game' : 'Hoàn thành Learn'}: <b>${pct}%</b></p>
      <div class="ar-bar"><div style="width:${pct}%"></div></div>
    </div>
    <div class="ar-hero-stats">
      <span class="ar-pill">📚 Đã học <span class="pct">${p.done}/${p.total}</span></span>
      <span class="ar-pill">⭐ ${p.stars}/${p.maxStars}</span>
      <span class="ar-pill">🔥 ${currentStreak()} ngày</span>
    </div>`;
  renderLearnScoreBar();
}
function arRenderModes(){
  const el = document.getElementById('arModes');
  if(!el) return;
  const gb = (state.gameBest||{})[state.currentTopic] || {};
  el.innerHTML = AR_MODES.filter(m=>m.group===AR.group).map(m=>`
    <button class="ar-mode ${AR.mode===m.id?'active':''}" data-m="${m.id}" style="--c:${m.c};--c2:${m.c2}">
      ${gb[m.id] ? `<span class="best">${'⭐'.repeat(gb[m.id])}</span>` : ''}
      <span class="ic">${m.icon}</span><span><b>${m.title}</b><small>${m.sub}</small></span>
    </button>`).join('');
  el.querySelectorAll('.ar-mode').forEach(b=> b.onclick = ()=>{ sfx('tap'); startArMode(b.dataset.m); });
}
function startArMode(mode){
  arStop();
  if(typeof speechSynthesis!=='undefined') try{ speechSynthesis.cancel(); }catch(e){}
  AR.mode = mode;
  const mg = (AR_MODES.find(m=>m.id===mode)||{}).group;
  if(mg && mg!==AR.group){ const tab = document.querySelector(`nav.sections button[data-panel="${mg}"]`); if(tab){ tab.click(); return startArMode(mode); } }
  try{ storage.set('arMode_'+AR.group, mode); }catch(e){}
  arRenderModes();
  const panel = document.getElementById('arPanel'), journey = document.getElementById('journeyArea');
  if(mode==='journey'){
    panel.style.display = 'none'; journey.style.display = 'block';
    showJourneyMap();
    return;
  }
  panel.style.display = ''; journey.style.display = 'none';
  state.journey = null;
  const THEME = {dash:'action', race:'action', memory:'quiz', bee:'quiz', arena:'epic', meteor:'epic', whack:'action', show:'quiz'};
  if(THEME[mode]) musicStart(THEME[mode]);
  ({flash:arFlash, dash:arDash, race:arRace, memory:arMemory, bee:arBee, arena:arArena, meteor:arMeteor, whack:arWhack, show:arShow})[mode]();
}

/* ---------- chọn nhân vật ---------- */
function arPickChar(title, onGo, goLabel, list, field){
  list = list || AR_CHARS; field = field || 'avatar';
  const sel = field==='boat' ? boatId() : avatarId();
  arStage().innerHTML = `
    <p class="ar-title">${title}</p>
    <div class="ar-pick">${list.map(c=>`<button data-c="${c.id}" class="${c.id===sel?'sel':''}">${charSvg(c.id)}${c.name}${c.role?`<small class="role">${c.role}</small>`:''}</button>`).join('')}</div>
    <div class="ar-row" style="margin-top:18px;"><button class="ar-btn big" id="arGo">${goLabel||'Bắt đầu!'}</button></div>`;
  arStage().querySelectorAll('.ar-pick button').forEach(b=> b.onclick = ()=>{
    state[field] = b.dataset.c; saveProgress(); sfx('tap');
    arStage().querySelectorAll('.ar-pick button').forEach(x=>x.classList.toggle('sel', x===b));
    arRenderHero();
  });
  document.getElementById('arGo').onclick = ()=>{ sfx('coin'); onGo(); };
}
function arEndBtn(onEnd){
  return `<button class="ar-btn ghost sm" id="arEnd" title="Dừng và xem kết quả">⏹ Kết thúc</button>`;
}
function arBindEnd(onEnd){ const b = document.getElementById('arEnd'); if(b) b.onclick = onEnd; }

/* =================== 1. THẺ LẬT =================== */
function arFlash(){
  const words = arWords();
  const g = AR.g = {i:0, flipped:false, known:new Set()};
  function exHtml(w){
    const re = new RegExp('\\b'+w.word.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'\\b','i');
    return escHtml(w.example).replace(re, m=>`<b>${m}</b>`);
  }
  function render(){
    if(g.dead) return;
    const w = words[g.i];
    const pal = ['#4DB6F0,#2A8FC8','#3FAE5A,#2C8443','#FF5C8A,#D63A68','#8E6CEF,#6A48CC','#FFB020,#D98A00'][g.i%5].split(',');
    arStage().innerHTML = `
      <p class="ar-howto">Bấm vào thẻ để lật. <b>Mặt trước:</b> từ tiếng Anh · <b>mặt sau:</b> nghĩa và ví dụ. Dùng phím ← → hoặc nút bên dưới để chuyển thẻ.</p>
      <div class="ar-fc-stage">
        <div class="ar-fc ${g.flipped?'flip':''}" id="arFc" style="--fcc:${pal[0]};--fcc2:${pal[1]}">
          <div class="face front">
            <span class="tag">English</span><button class="ar-spk" id="arSpk1" title="Nghe">🔊</button>
            <div class="pic">${wordPic(w)}</div>
            <div class="w">${escHtml(w.word)}</div>
            <div class="ipa">${escHtml(w.pos||'')} ${escHtml(w.ipa||'')}</div>
          </div>
          <div class="face back">
            <span class="tag">Tiếng Việt</span><button class="ar-spk" id="arSpk2" title="Nghe">🔊</button>
            <div class="vi">${escHtml(w.viet)}</div>
            <div class="def">${escHtml(w.meaning||'')}</div>
            <div class="ex">${exHtml(w)}</div>
          </div>
        </div>
      </div>
      <div class="ar-fc-count">${g.i+1} / ${words.length} · em đã nhớ ${g.known.size} từ</div>
      <div class="ar-row">
        <button class="ar-btn ghost sm" id="arPrev" ${g.i===0?'disabled':''}>← Trước</button>
        <button class="ar-btn berry" id="arAgainCard">↻ Chưa nhớ</button>
        <button class="ar-btn" id="arKnow">✓ Nhớ rồi</button>
        <button class="ar-btn ghost sm" id="arNext">Sau →</button>
      </div>
      <div class="ar-row" style="margin-top:14px;"><button class="ar-btn sun sm" id="arToGame">🎮 Học xong? Sang phần Game</button></div>`;
    const fc = document.getElementById('arFc');
    fc.onclick = (e)=>{ if(e.target.closest('.ar-spk')) return; g.flipped = !g.flipped; fc.classList.toggle('flip', g.flipped); sfx('flip'); };
    document.getElementById('arSpk1').onclick = ()=> speak(w.word);
    document.getElementById('arSpk2').onclick = ()=> speak(w.example);
    document.getElementById('arPrev').onclick = ()=> go(-1);
    document.getElementById('arNext').onclick = ()=> go(1);
    document.getElementById('arKnow').onclick = ()=>{ g.known.add(w.word); markFlash(w, true); sfx('good'); go(1, true); };
    document.getElementById('arAgainCard').onclick = ()=>{ g.known.delete(w.word); markFlash(w, false); sfx('tap'); go(1, true); };
    document.getElementById('arToGame').onclick = ()=> startArMode('dash');
    if(!g.flipped) arT(()=>speak(w.word), 250);
  }
  function go(d, fromMark){
    if(g.i+d >= words.length){
      if(fromMark){ addXp(Math.min(20, g.known.size*2)); }
      arStage().innerHTML = `<div class="ar-result">
        <div style="width:120px;margin:0 auto;animation:arBob 1.4s ease-in-out infinite;">${charSvg(avatarId())}</div>
        <h3>Xem hết ${words.length} thẻ rồi! 🎉</h3><p>Em đánh dấu đã nhớ ${g.known.size}/${words.length} từ. Giờ chơi game để kiểm tra trí nhớ nhé!</p>
        <div class="ar-row"><button class="ar-btn big" id="arG1">🏃 Word Dash</button><button class="ar-btn sun" id="arG2">🦆 Đua vịt</button><button class="ar-btn ghost" id="arG3">↻ Xem lại thẻ</button></div></div>`;
      fireConfetti(20);
      document.getElementById('arG1').onclick = ()=> startArMode('dash');
      document.getElementById('arG2').onclick = ()=> startArMode('race');
      document.getElementById('arG3').onclick = ()=> startArMode('flash');
      return;
    }
    g.i = Math.max(0, g.i+d); g.flipped = false; render();
  }
  AR.key = (e)=>{
    if(e.key==='ArrowRight') go(1); else if(e.key==='ArrowLeft') go(-1);
    else if(e.key===' '||e.key==='Enter'){ e.preventDefault(); const fc = document.getElementById('arFc'); if(fc){ g.flipped=!g.flipped; fc.classList.toggle('flip', g.flipped); } }
  };
  render();
}

/* =================== 2. WORD DASH =================== */
function arDash(){
  let kind0 = null;
  try{ kind0 = storage.get('dashKind'); }catch(e){}
  if(!['hear2en','listen','vi2en','en2vi'].includes(kind0)) kind0 = arDefaultKind();
  arStage().innerHTML = '';
  intro();
  function intro(){
    arPickChar('Chọn bạn chạy cùng em', ()=> start(kind0), '🏃 Chạy!');
    arStage().insertAdjacentHTML('afterbegin', `<p class="ar-howto"><b>Cách chơi:</b> ${kind0==='hear2en' ? 'nghe giọng đọc' : kind0==='listen' ? 'nghe từ' : kind0==='en2vi' ? 'đọc và nghe từ tiếng Anh' : 'đọc nghĩa tiếng Việt'}, rồi chạy vào <b>cổng có đáp án đúng</b> trước khi cổng chạm tới em. Bấm vào cổng, chạm vào làn đường hoặc dùng phím ← →. Đúng thì được xu và chạy nhanh hơn; sai mất 1 ❤️. Có 3 ❤️.</p>
      <div class="ar-row" style="margin-bottom:12px;"><span class="ar-toggle"><button data-k="hear2en" class="${kind0==='hear2en'?'on':''}">🎧 Nghe → chọn từ</button><button data-k="listen" class="${kind0==='listen'?'on':''}">🎧 Nghe → chọn nghĩa</button><button data-k="en2vi" class="${kind0==='en2vi'?'on':''}">🔤 Từ → nghĩa</button><button data-k="vi2en" class="${kind0==='vi2en'?'on':''}">👀 Nghĩa → từ</button></span></div>`);
    arStage().querySelectorAll('.ar-toggle button').forEach(b=> b.onclick = ()=>{ try{ storage.set('dashKind', b.dataset.k); }catch(e){} sfx('tap'); arDash(); });
  }
  function start(kind){
    const words = learnPick(arWords().length);
    const g = AR.g = {kind, qs: words.map(w=>arQuestion(w, kind, 3)), i:0, lane:1, hearts:3, deaths:0, score:0, correct:0, streak:0, miss:[], busy:false};
    arStage().innerHTML = `
      <div class="ar-topbar"><span class="ar-hearts" id="dHearts"></span><span class="ar-q" id="dQ"></span><span class="ar-score" id="dScore">🪙 0</span>${arEndBtn()}</div>
      <div class="ar-prompt" id="dPrompt"></div>
      <div class="ar-dash" id="dStage">
        <div class="grass"></div>
        <span class="tree" style="left:2%;animation-delay:0s">🌳</span><span class="tree" style="left:3%;animation-delay:-1.2s">🌼</span>
        <span class="tree" style="right:2%;animation-delay:-.6s">🌲</span><span class="tree" style="right:3%;animation-delay:-1.8s">🌷</span>
        <div class="road"></div>
        <div class="lane-line" style="left:calc(13% + 74%/3 - 3px)"></div><div class="lane-line" style="left:calc(13% + 74%*2/3 - 3px)"></div>
        ${[0,1,2].map(l=>`<div class="lane-tap" data-l="${l}" style="left:calc(13% + 74%/3*${l})"></div>`).join('')}
        <div class="gate-row" id="dGates"></div>
        <div class="runner" id="dRunner" style="--lane:1">${charSvg(avatarId())}</div>
      </div>
      <div class="ar-lane-btns"><button class="ar-btn ghost" id="dL">⬅</button><button class="ar-btn sun" id="dGo">⬆ Chọn</button><button class="ar-btn ghost" id="dR">➡</button></div>`;
    const setLane = l=>{ g.lane = Math.max(0, Math.min(2, l)); document.getElementById('dRunner').style.setProperty('--lane', g.lane); };
    arStage().querySelectorAll('.lane-tap').forEach(t=> t.onclick = ()=> setLane(+t.dataset.l));
    document.getElementById('dL').onclick = ()=> setLane(g.lane-1);
    document.getElementById('dR').onclick = ()=> setLane(g.lane+1);
    document.getElementById('dGo').onclick = ()=> rush();
    let sx = null;
    const st = document.getElementById('dStage');
    st.addEventListener('touchstart', e=>{ sx = e.touches[0].clientX; }, {passive:true});
    st.addEventListener('touchend', e=>{ if(sx==null) return; const dx = e.changedTouches[0].clientX - sx; if(Math.abs(dx)>40) setLane(g.lane + (dx>0?1:-1)); sx = null; });
    AR.key = (e)=>{
      if(e.key==='ArrowLeft'){ e.preventDefault(); setLane(g.lane-1); }
      else if(e.key==='ArrowRight'){ e.preventDefault(); setLane(g.lane+1); }
      else if(e.key==='ArrowUp'||e.key===' '||e.key==='Enter'){ e.preventDefault(); rush(); }
    };
    g.setLane = setLane;
    arBindEnd(()=>{ g.i = g.qs.length; g.ended = true; clearTimeout(g.tm); g.tm = null; next(); });
    hud(); next();
  }
  function hud(){
    const g = AR.g; if(!g || g.dead) return;
    document.getElementById('dHearts').innerHTML = [0,1,2].map(i=>`<span class="${i<g.hearts?'':'lost'}">❤️</span>`).join('');
    document.getElementById('dQ').textContent = `Câu ${Math.min(g.i+1,g.qs.length)}/${g.qs.length}`;
    document.getElementById('dScore').textContent = `🪙 ${g.score}`;
  }
  function next(){
    const g = AR.g; if(!g || g.dead) return;
    if(g.i>=g.qs.length){
      const answered = g.answered || 0;
      return arFinish('dash', g.correct, Math.max(answered,1), g.miss, {line:`Đúng ${g.correct}/${answered} từ${g.ended ? ` (dừng ở ${answered}/${g.qs.length})` : ''} · ${g.score} xu${g.deaths ? ` · hồi sinh ${g.deaths} lần` : ''}`});
    }
    if(g.hearts<=0){
      g.deaths++; g.hearts = 3;
      const st = document.getElementById('dStage');
      st.insertAdjacentHTML('beforeend', `<div class="ar-reveal" id="dRevive">😵 Hết ❤️ — hồi sinh!<small>Chạy tiếp để học hết các từ nhé</small></div>`);
      hud();
      return arT(()=>{ const x = document.getElementById('dRevive'); if(x) x.remove(); next(); }, 1500);
    }
    const q = g.qs[g.i];
    g.busy = false;
    hud();
    document.getElementById('dPrompt').innerHTML = `<button class="ar-spk" id="dSpk">🔊</button>${q.prompt}`;
    document.getElementById('dSpk').onclick = ()=> speak(q.w.word);
    if(arAutoSpeak(q)) arT(()=>speak(q.w.word), 200);
    const gates = document.getElementById('dGates');
    const cols = [['#4DB6F0','#2A8FC8'],['#FFB020','#D98A00'],['#8E6CEF','#6A48CC']];
    gates.style.transition = 'none'; gates.style.top = '-24%';
    gates.innerHTML = q.opts.map((o,i)=>`<div class="gate" data-i="${i}" style="--gc:${cols[i][0]};--gc2:${cols[i][1]}">${escHtml(o[q.field])}</div>`).join('');
    gates.querySelectorAll('.gate').forEach(el=> el.onclick = ()=>{ g.setLane(+el.dataset.i); rush(); });
    void gates.offsetHeight;
    const T = Math.max(3.6, 6.4 - g.i*0.1) + (q.kind==='listen'||q.kind==='hear2en' ? 0.6 : 0);
    gates.style.transition = `top ${T}s linear`; gates.style.top = '58%';
    g.arrive = Date.now() + T*1000;
    g.tm = arT(resolve, T*1000);
  }
  function rush(){
    const g = AR.g; if(!g || g.dead || g.busy || !g.tm) return;
    clearTimeout(g.tm);
    const gates = document.getElementById('dGates');
    const cur = getComputedStyle(gates).top;
    gates.style.transition = 'none'; gates.style.top = cur; void gates.offsetHeight;
    gates.style.transition = 'top .35s ease-in'; gates.style.top = '58%';
    g.tm = arT(resolve, 360);
  }
  function resolve(){
    const g = AR.g; if(!g || g.dead || g.busy) return;
    g.busy = true; g.tm = null;
    const q = g.qs[g.i];
    const chosen = q.opts[g.lane];
    const ok = chosen.word === q.w.word;
    const gates = document.querySelectorAll('#dGates .gate');
    const ri = q.opts.findIndex(o=>o.word===q.w.word);
    gates[ri].classList.add('right');
    if(!ok) gates[g.lane].classList.add('wrong');
    const runner = document.getElementById('dRunner'), stage = document.getElementById('dStage');
    learnCredit(q.w, ok); g.answered = (g.answered||0) + 1;
    if(ok){
      g.correct++; g.streak++; const add = 10 + Math.min(g.streak-1, 5)*2; g.score += add;
      sfx('coin'); runner.classList.remove('win'); void runner.offsetWidth; runner.classList.add('win');
      stage.insertAdjacentHTML('beforeend', `<div class="ar-float" style="left:${18+g.lane*30}%;bottom:30%;">+${add} 🪙</div>`);
      stage.insertAdjacentHTML('beforeend', `<div class="ar-reveal ok" id="dRev">${escHtml(q.w.word)}<small>${escHtml(q.w.viet)}</small></div>`);
      if(!arAutoSpeak(q)) speak(q.w.word);
    } else {
      g.hearts--; g.streak = 0; g.miss.push(q.w);
      sfx('bad'); runner.classList.remove('stun'); void runner.offsetWidth; runner.classList.add('stun');
      stage.insertAdjacentHTML('beforeend', `<div class="ar-reveal" id="dRev">${escHtml(q.w.word)} = ${escHtml(q.w.viet)}<small>Nhớ từ này nhé!</small></div>`);
      speak(q.w.word);
    }
    hud();
    arT(()=>{ document.querySelectorAll('#dStage .ar-float,#dRev').forEach(x=>x.remove()); g.i++; next(); }, ok ? 1100 : 2100);
  }
}

/* =================== 3. ĐUA VỊT =================== */
function arRace(){
  arPickChar('Chọn thuyền đua của em', go, '🏁 Vào vạch xuất phát', AR_BOATS, 'boat');
  arStage().insertAdjacentHTML('afterbegin', `<p class="ar-howto"><b>Cách chơi:</b> bấm nút <b>Lướt!</b> thật nhanh (hoặc phím cách / chạm vào dòng sông) để vượt lên. Mỗi <b>tảng đá 🪨</b> là một từ trong unit: trả lời đúng thì lướt qua, sai thì thuyền bị choáng một lúc và các bạn khác vượt lên.</p>`);
  function go(){
    const words = learnPick(arWords().length);
    const gap = 84/(words.length+1);
    const rocks = words.map((_,i)=> 8 + gap*(i+1));
    const kinds = shuffle(['hear2en','listen','en2vi','vi2en','hear2en','en2vi']);
    const g = AR.g = {me:2, gap, bots:[0,0], botSp:[4.6+Math.random()*.4, 3.8+Math.random()*.4], rocks, qi:0, words, kinds,
      stuns:0, correct:0, answered:0, miss:[], q:null, stunUntil:0, started:false, done:false, finishOrder:[], last:0};
    arStage().innerHTML = `
      <div class="ar-topbar"><span class="ar-hearts" id="rLives"></span><span class="ar-q" id="rInfo"></span><span class="ar-score" id="rRock"></span></div>
      <div class="ar-race" id="rStage">
        <span class="sun">☀️</span><span class="cloud" style="animation-delay:-4s">☁️</span><span class="cloud" style="animation-delay:-14s;top:9%">☁️</span>
        ${[0,1,2].map(l=>`<div class="lane" style="top:${16+l*28}%"></div>`).join('')}
        <div class="finish"></div><span class="flag">🏁</span>
        ${rocks.map((r,i)=>`<span class="rock" id="rk${i}" style="left:${rpos(r)}%;top:${16+28+6}%;font-size:${words.length>20?'clamp(14px,2.4vw,22px)':''}">🪨</span>`).join('')}
        <div class="swimmer" id="b0" style="top:${16+3}%">${botSvg(0)}</div>
        <div class="swimmer me" id="me" style="top:${16+28+3}%">${picImg(boatId())}</div>
        <div class="swimmer" id="b1" style="top:${16+56+3}%">${botSvg(1)}</div>
        <div class="ar-count" id="rCount">3</div>
      </div>
      <div class="ar-race-ctrl"><button class="ar-swim-btn" id="rSwim" disabled>Lướt!</button></div>`;
    const swim = ()=>{
      if(!g.started || g.done || g.q || Date.now()<g.stunUntil) return;
      g.me = Math.min(100, g.me + 1.7); sfx('tap'); place();
      const nr = g.rocks[g.qi];
      const stopAt = nr - Math.min(4, g.gap*0.45);
      if(nr!=null && g.me >= stopAt){ g.me = stopAt; place(); ask(); }
      if(g.me>=100) finish();
    };
    document.getElementById('rSwim').onclick = swim;
    document.getElementById('rStage').onclick = (e)=>{ if(!e.target.closest('.qbox')) swim(); };
    AR.key = (e)=>{ if(e.key===' '||e.key==='ArrowRight'){ e.preventDefault(); swim(); } else if(g.q && /^[1-3]$/.test(e.key)){ const b = document.querySelectorAll('#rQ .ar-opt')[+e.key-1]; if(b) b.click(); } };
    hud(); place();
    let c = 3;
    const tick = ()=>{
      if(g.dead) return;
      const el = document.getElementById('rCount');
      if(c>0){ el.textContent = c; sfx('tap'); c--; arT(tick, 700); }
      else { el.textContent = 'Đi!'; sfx('coin'); arT(()=>{ const e2 = document.getElementById('rCount'); if(e2) e2.remove(); }, 500);
        g.started = true; document.getElementById('rSwim').disabled = false; g.last = performance.now(); AR.raf = requestAnimationFrame(loop); }
    };
    tick();
    function loop(t){
      if(g.dead || g.done) return;
      const dt = Math.min(0.1, (t - g.last)/1000); g.last = t;
      if(!g.q){
        g.bots = g.bots.map((p,i)=>{
          if(p>=100) return 100;
          const np = Math.min(100, p + g.botSp[i]*dt*(0.85+Math.random()*0.3));
          if(np>=100 && !g.finishOrder.includes('b'+i)) g.finishOrder.push('b'+i);
          return np;
        });
        place();
      }
      AR.raf = requestAnimationFrame(loop);
    }
  }
  function rpos(p){ return 6 + p*0.86; }
  function place(){
    const g = AR.g; if(!g || g.dead) return;
    const me = document.getElementById('me'); if(!me) return;
    me.style.left = rpos(g.me)+'%';
    document.getElementById('b0').style.left = rpos(g.bots[0])+'%';
    document.getElementById('b1').style.left = rpos(g.bots[1])+'%';
  }
  function hud(){
    const g = AR.g; if(!g || g.dead) return;
    document.getElementById('rLives').innerHTML = `<span style="font-size:17px;font-family:var(--ar-display);font-weight:800;">💫 Va đá: ${g.stuns}</span>`;
    document.getElementById('rInfo').textContent = `Đúng ${g.correct}/${g.answered}`;
    document.getElementById('rRock').textContent = `🪨 còn ${g.rocks.length - g.qi}/${g.rocks.length}`;
  }
  function ask(){
    const g = AR.g;
    const w = g.words[g.qi];
    const q = g.q = arQuestion(w, g.kinds[g.qi % g.kinds.length], 3);
    const stage = document.getElementById('rStage');
    stage.insertAdjacentHTML('beforeend', `<div class="qbox" id="rQ">
      <div class="ar-row" style="align-items:center;gap:10px;"><button class="ar-spk" id="rSpk">🔊</button><div class="qt">${q.kind==='hear2en' ? 'Nghe và chọn đúng từ' : q.kind==='listen' ? 'Nghe và chọn nghĩa đúng' : q.kind==='en2vi' ? `${escHtml(w.word)}<small>nghĩa là gì?</small>` : `${escHtml(w.viet)}<small>từ tiếng Anh nào?</small>`}</div></div>
      <div class="ar-opts">${q.opts.map((o,i)=>`<button class="ar-opt" data-i="${i}">${escHtml(o[q.field])}</button>`).join('')}</div></div>`);
    document.getElementById('rSpk').onclick = (e)=>{ e.stopPropagation(); speak(w.word); };
    if(arAutoSpeak(q)) arT(()=>speak(w.word), 150);
    document.getElementById('rSwim').disabled = true;
    stage.querySelectorAll('#rQ .ar-opt').forEach(b=> b.onclick = (e)=>{
      e.stopPropagation();
      if(g.answering) return; g.answering = true;
      const o = q.opts[+b.dataset.i], ok = o.word===w.word;
      const ri = q.opts.findIndex(x=>x.word===w.word);
      stage.querySelectorAll('#rQ .ar-opt')[ri].classList.add('right');
      if(!ok) b.classList.add('wrong');
      learnCredit(w, ok); g.answered++;
      if(ok){ g.correct++; sfx('good'); if(!arAutoSpeak(q)) speak(w.word); } else { g.stuns++; g.miss.push(w); sfx('bad'); speak(w.word); }
      hud();
      arT(()=>{
        const qb = document.getElementById('rQ'); if(qb) qb.remove();
        g.q = null; g.answering = false;
        document.getElementById('rk'+g.qi).classList.add('gone');
        g.qi++; hud();
        const me = document.getElementById('me');
        const past = g.rocks[g.qi-1] + Math.min(2, g.gap*0.3);
        if(ok){ g.me = past; me.classList.remove('hop'); void me.offsetWidth; me.classList.add('hop'); place(); }
        else {
          g.stunUntil = Date.now()+1600; me.classList.add('stun');
          arT(()=>{ me.classList.remove('stun'); g.me = past; place(); }, 1600);
        }
        document.getElementById('rSwim').disabled = false;
      }, ok ? 700 : 1500);
    });
  }
  function finish(){
    const g = AR.g; if(g.done) return; g.done = true;
    const place = g.finishOrder.length + 1;
    const medal = ['🥇 Về nhất!','🥈 Về nhì!','🥉 Về ba!'][place-1];
    const accStars = g.answered ? (g.correct/g.answered>=0.9?3:g.correct/g.answered>=0.6?2:1) : 1;
    const stars = Math.max(1, Math.min(accStars, 4-place));
    g.place = place;
    arT(()=> arFinish('race', g.correct, g.answered, g.miss, {stars, title: medal, line:`Trả lời đúng ${g.correct}/${g.answered} câu hỏi tảng đá`}), 500);
  }
  function lose(){
    const g = AR.g; g.done = true;
    arFinish('race', g.correct, g.answered, g.miss, {stars:0, title:'Ôi, thuyền va đá 3 lần rồi! 😵', line:`Trả lời đúng ${g.correct}/${g.answered} câu`});
  }
}

/* =================== 4. LẬT THẺ GHÉP ĐÔI =================== */
function arMemory(){
  // chia toàn bộ từ của unit thành nhiều màn, mỗi màn tối đa 6 cặp (không trùng nghĩa trong một màn)
  const boards = [];
  for(const w of learnPick(arWords().length)){
    const v = w.viet.toLowerCase();
    let b = boards.find(bd=> bd.length<6 && !bd.some(x=>x.viet.toLowerCase()===v));
    if(!b){ b = []; boards.push(b); }
    b.push(w);
  }
  const tot = {moves:0, pairs:0, t0:Date.now()};
  playBoard(0);
  function playBoard(bi){
  const pool = boards[bi];
  const cards = shuffle(pool.flatMap((w,i)=>[{id:i, side:'en', text:w.word, w},{id:i, side:'vi', text:w.viet, w}]));
  const g = AR.g = {open:[], done:new Set(), moves:0, t0:tot.t0, lock:false, mistakes:{}};
  arStage().innerHTML = `
    <p class="ar-howto"><b>Cách chơi:</b> lật 2 thẻ một lượt, tìm cặp <b>từ tiếng Anh ↔ nghĩa tiếng Việt</b>. Có ${boards.length} màn để đi hết các từ của unit. Càng ít lượt càng nhiều sao!</p>
    <div class="ar-topbar"><span class="ar-q">Màn ${bi+1}/${boards.length}</span><span class="ar-q" id="mMoves">Lượt: 0</span><span class="ar-score" id="mTime">⏱ 0s</span><span class="ar-q" id="mPairs">Cặp: 0/${pool.length}</span>${arEndBtn()}</div>
    <div class="ar-mem" id="mGrid">${cards.map((c,i)=>`<div class="ar-mc" data-i="${i}"><div class="in"><div class="f">?</div><div class="b ${c.side==='vi'?'vi':''}">${c.side==='en' ? `<span class="mpic">${wordPic(c.w)}</span>` : ''}${escHtml(c.text)}</div></div></div>`).join('')}</div>`;
  arBindEnd(()=> endAll(true));
  const tick = ()=>{ if(g.dead) return; const el = document.getElementById('mTime'); if(el){ el.textContent = `⏱ ${Math.round((Date.now()-g.t0)/1000)}s`; arT(tick, 1000); } };
  tick();
  document.querySelectorAll('#mGrid .ar-mc').forEach(el=> el.onclick = ()=>{
    const i = +el.dataset.i, c = cards[i];
    if(g.lock || g.done.has(c.id) || g.open.includes(i)) return;
    el.classList.add('open'); sfx('flip');
    if(c.side==='en') speak(c.w.word);
    g.open.push(i);
    if(g.open.length<2) return;
    g.moves++; document.getElementById('mMoves').textContent = `Lượt: ${g.moves}`;
    const [a,b] = g.open.map(x=>cards[x]);
    const els = g.open.map(x=>document.querySelector(`#mGrid .ar-mc[data-i="${x}"]`));
    if(a.id===b.id){
      g.done.add(a.id); g.open = []; sfx('good');
      els.forEach(e=>{ e.classList.remove('open'); e.classList.add('done'); });
      learnCredit(a.w, true);
      document.getElementById('mPairs').textContent = `Cặp: ${g.done.size}/${pool.length}`;
      if(g.done.size===pool.length){
        tot.moves += g.moves; tot.pairs += pool.length;
        if(bi+1 < boards.length){
          sfx('win'); sfxApplause(1.2, 0.6);
          arT(()=>{ arStage().insertAdjacentHTML('afterbegin', ''); playBoard(bi+1); }, 800);
        } else arT(()=> endAll(false), 700);
      }
    } else {
      g.lock = true;
      els.forEach(e=> e.classList.add('bad'));
      arT(()=>{ els.forEach(e=>{ e.classList.remove('open','bad'); }); g.open = []; g.lock = false; }, 900);
    }
  });
  }
  function endAll(early){
    const g = AR.g; if(early && g){ tot.moves += g.moves; tot.pairs += g.done.size; }
    const total = early ? tot.pairs : arWords().length;
    const ratio = tot.pairs ? tot.moves/tot.pairs : 9;
    const stars = !tot.pairs ? 0 : ratio<=1.6 ? 3 : ratio<=2.3 ? 2 : 1;
    arFinish('memory', tot.pairs, Math.max(total,1), [], {stars, line:`Ghép đúng ${tot.pairs}/${arWords().length} cặp · ${tot.moves} lượt · ${Math.round((Date.now()-tot.t0)/1000)} giây`});
  }
}

/* =================== 5. SPELLING BEE =================== */
function arBee(){
  const words = learnPick(arWords().length).filter(arSpellable);
  const g = AR.g = {words, i:0, correct:0, miss:[], streak:0};
  arStage().innerHTML = `<p class="ar-howto"><b>Cách chơi:</b> nghe từ rồi ghép chữ (bấm chữ hoặc gõ bàn phím). Mỗi từ được <b>kiểm tra 1 lần</b>: sai thì em xem đáp án rồi <b>chơi tiếp từ khác</b>. Dùng 💡 nếu cần gợi ý.</p><div id="beeBox"></div>`;
  word();
  function word(){
    if(g.dead) return;
    if(g.i>=words.length || g.ended) return arFinish('bee', g.correct, Math.max(g.i,1), g.miss, {line:`Viết đúng ${g.correct}/${g.i} từ${g.ended ? ` (dừng ở ${g.i}/${words.length})` : ''}`});
    const w = words[g.i];
    const target = w.word.toLowerCase();
    const chars = target.split('');
    const fillIdx = chars.map((c,i)=> /[a-z]/.test(c) ? i : -1).filter(i=>i>=0);
    const letters = fillIdx.map(i=>chars[i]);
    const decoys = letters.length<=8 ? shuffle('aeioulnrst'.split('').filter(c=>!letters.includes(c))).slice(0,2) : [];
    const tiles = shuffle([...letters, ...decoys]).map((ch,ti)=>({ch, ti, used:false}));
    const s = {typed:[], hints:new Set(), checked:false};
    function render(){
      const box = document.getElementById('beeBox'); if(!box) return;
      let k = 0;
      const slots = chars.map((c,i)=>{
        if(!/[a-z]/.test(c)) return `<div class="ar-slot fixed">${c===' ' ? '&nbsp;&nbsp;' : escHtml(c)}</div>`;
        const pos = k++; const t = s.typed[pos];
        let cls = 'ar-slot';
        if(s.checked) cls += (t && t.ch===c) ? ' ok' : ' no';
        else if(pos===s.typed.length) cls += ' cur';
        if(t && t.hint) cls += ' hint';
        return `<div class="${cls}">${t ? t.ch : ''}</div>`;
      }).join('');
      box.innerHTML = `
        <div class="ar-topbar"><span class="ar-q">Từ ${g.i+1}/${words.length}</span><span class="ar-score">🍯 ${g.correct}</span><span class="ar-q">${g.streak>=2 ? '🔥 x'+g.streak : ''}</span>${arEndBtn()}</div>
        <div class="ar-bee-stage">
          <div class="ar-bee-top"><span class="bee-pic" id="beeSvg">${wordPic(w)}</span>
            <button class="ar-spk" id="bSpk">🔊</button>
            <div class="ar-prompt" style="margin:0;"><span class="txt">${escHtml(w.viet)}<small>${escHtml(w.pos||'')} · ${letters.length} chữ cái</small></span></div></div>
          <div class="ar-slots">${slots}</div>
          ${s.checked ? '' : `<div class="ar-tiles">${tiles.map(t=>`<button class="ar-tile ${t.used?'used':''}" data-t="${t.ti}">${t.ch}</button>`).join('')}</div>
          <div class="ar-row"><button class="ar-btn ghost sm" id="bDel">⌫ Xoá</button><button class="ar-btn sun sm" id="bHint">💡 Gợi ý</button><button class="ar-btn" id="bCheck" ${s.typed.length<letters.length?'disabled':''}>Kiểm tra</button></div>`}
          <div id="bRes"></div>
        </div>`;
      document.getElementById('bSpk').onclick = ()=> speak(w.word);
      arBindEnd(()=>{ if(s.checked) g.i++; g.ended = true; word(); });
      if(s.checked) return;
      box.querySelectorAll('.ar-tile').forEach(b=> b.onclick = ()=> type(tiles.find(t=>t.ti===+b.dataset.t)));
      document.getElementById('bDel').onclick = del;
      document.getElementById('bHint').onclick = hint;
      document.getElementById('bCheck').onclick = check;
    }
    function type(tile, isHint){
      if(s.checked || s.typed.length>=letters.length || !tile) return;
      tile.used = true; s.typed.push({ch:tile.ch, ti:tile.ti, hint:!!isHint}); sfx('tap'); render();
      if(s.typed.length===letters.length) arT(()=>{ const b = document.getElementById('bCheck'); if(b) b.focus(); }, 30);
    }
    function typeChar(ch){
      if(s.checked) return;
      const tile = tiles.find(t=>!t.used && t.ch===ch);
      if(tile) return type(tile);
      if(s.typed.length>=letters.length) return;
      s.typed.push({ch, ti:-1}); sfx('tap'); render();
    }
    function del(){
      if(s.checked || !s.typed.length) return;
      const t = s.typed[s.typed.length-1]; if(t.hint) return;
      s.typed.pop(); const tile = tiles.find(x=>x.ti===t.ti); if(tile) tile.used = false; render();
    }
    function hint(){
      if(s.checked) return;
      // xoá các chữ sai phía sau vị trí đúng cuối cùng, rồi điền chữ tiếp theo
      while(s.typed.length && s.typed[s.typed.length-1].ch !== letters[s.typed.length-1]) del();
      if(s.typed.length>=letters.length) return;
      const need = letters[s.typed.length];
      const tile = tiles.find(t=>!t.used && t.ch===need) || {ch:need, ti:-2};
      s.hints.add(s.typed.length); type(tile, true);
    }
    function check(){
      if(s.checked || s.typed.length<letters.length) return;
      s.checked = true;
      const ok = s.typed.map(t=>t.ch).join('') === letters.join('');
      learnCredit(w, ok);
      if(ok){ g.correct++; g.streak++; sfx('good'); } else { g.streak = 0; g.miss.push(w); sfx('bad'); }
      render();
      speak(w.word);
      const res = document.getElementById('bRes');
      res.innerHTML = `<div class="ar-answer">${ok ? '🎉 Chính xác!' : '😅 Chưa đúng — đáp án là:'}<div class="big">${escHtml(w.word)}</div><span style="color:var(--ar-muted)">${escHtml(w.ipa||'')} · ${escHtml(w.viet)}</span></div>
        <div class="ar-row" style="margin-top:10px;"><button class="ar-btn ${ok?'':'sky'}" id="bNext">${g.i+1>=words.length ? 'Xem kết quả' : 'Từ tiếp theo →'}</button></div>`;
      if(ok){ const b = document.getElementById('beeSvg'); if(b){ b.classList.add('bee-fly'); } }
      document.getElementById('bNext').onclick = ()=>{ g.i++; word(); };
      document.getElementById('bNext').focus();
    }
    AR.key = (e)=>{
      if(e.target && /input|textarea/i.test(e.target.tagName)) return;
      if(s.checked){ if(e.key==='Enter'){ e.preventDefault(); g.i++; word(); } return; }
      if(e.key==='Backspace'){ e.preventDefault(); del(); }
      else if(e.key==='Enter'){ e.preventDefault(); check(); }
      else if(/^[a-zA-Z]$/.test(e.key)){ typeChar(e.key.toLowerCase()); }
    };
    render();
    arT(()=>speak(w.word), 250);
  }
}

/* ---------- phím tắt cho game ---------- */
document.addEventListener('keydown', (e)=>{
  if(!AR.key) return;
  if(document.querySelector('.rv-overlay.show, .levelup-overlay.show')) return;
  const ws = document.getElementById('topicWorkspace');
  if(!ws || ws.style.display==='none' || !document.getElementById('panel-learn').classList.contains('active')) return;
  if(e.target && /input|textarea|select/i.test(e.target.tagName)) return;
  if(e.target && e.target.tagName==='BUTTON' && (e.key===' '||e.key==='Enter') && AR.mode!=='race' && AR.mode!=='dash') return;
  AR.key(e);
});

/* =================== 6. ĐẤU TRƯỜNG (game nhập vai chiến thuật, nhân vật gốc) =================== */
function arArena(){
  arPickChar('Chọn tướng của em', start, '⚔️ Vào trận');
  arStage().insertAdjacentHTML('afterbegin', `<p class="ar-howto"><b>Cách chơi:</b> đội quân bóng tối lần lượt tiến về phía tướng của em, mỗi tên mang một từ trong unit. Chọn đúng đáp án bằng <b>3 kỹ năng Q · W · E</b> (bấm nút hoặc phím) để tung chiêu hạ quái. Sai hoặc chậm thì bị đánh mất máu. Đúng liên tiếp sẽ nạp <b>tuyệt chiêu R</b>: làm chậm quái và nhân đôi vàng. Phá trụ cuối cùng để chiến thắng!</p>`);
  function start(){
    const words = learnPick(arWords().length);
    const kinds = ['hear2en','en2vi','vi2en','listen'];
    const def = arDefaultKind();
    const g = AR.g = {words, i:0, hp:5, deaths:0, gold:0, combo:0, best:0, ult:0, ultLeft:0, correct:0, answered:0, miss:[], busy:false,
      qs: words.map((w,i)=> arQuestion(w, i%2===0 ? def : kinds[(i>>1)%kinds.length], 3))};
    const hero = heroInfo();
    const foes = ['shadow1','shadow2','shadow3'];
    arStage().innerHTML = `
      <div class="ar-topbar"><span class="ar-q" id="aWave"></span><span class="ar-score" id="aGold">🪙 0</span>${arEndBtn()}</div>
      <div class="ar-arena" id="aStage">
        <div class="moon"></div><div class="stars"></div>
        <div class="lane"></div>
        <div class="tower"><div class="hpbar"><div id="aTowerHp" style="width:100%"></div></div>${picImg('Castle')}</div>
        <div class="hero" id="aHero"><div class="hpbar"><div id="aHeroHp" style="width:100%"></div></div>${charSvg(hero.id)}<div class="name">${escHtml(hero.name)}</div></div>
        <div class="foe" id="aFoe"></div>
        <div class="banner" id="aBanner"></div>
      </div>
      <div class="ar-prompt" id="aPrompt" style="margin-top:12px;"></div>
      <div class="ar-skills" id="aSkills"></div>
      <div class="ar-ult-row"><div class="ar-ult-bar"><div id="aUlt"></div></div><button class="ar-skill ult" id="aUltBtn" disabled><kbd>R</kbd>Tuyệt chiêu</button></div>`;
    arBindEnd(()=>{ g.ended = true; finish(); });
    document.getElementById('aUltBtn').onclick = ult;
    AR.key = (e)=>{
      const k = e.key.toLowerCase();
      const idx = {q:0,w:1,e:2,'1':0,'2':1,'3':2}[k];
      if(idx!=null){ e.preventDefault(); pick(idx); }
      else if(k==='r'){ e.preventDefault(); ult(); }
    };
    g.foes = foes;
    hud(); next();
  }
  function hud(){
    const g = AR.g; if(!g || g.dead) return;
    const n = g.words.length;
    document.getElementById('aWave').textContent = `Địch ${Math.min(g.i+1,n)}/${n} · Combo ${g.combo}`;
    document.getElementById('aGold').textContent = `🪙 ${g.gold}`;
    document.getElementById('aHeroHp').style.width = (g.hp/5*100)+'%';
    document.getElementById('aTowerHp').style.width = ((n-g.i)/n*100)+'%';
    document.getElementById('aUlt').style.width = Math.min(100,g.ult)+'%';
    const ub = document.getElementById('aUltBtn');
    ub.disabled = g.ult<100 || g.ultLeft>0; ub.classList.toggle('ready', g.ult>=100 && !g.ultLeft);
  }
  function banner(t, cls){
    const b = document.getElementById('aBanner'); if(!b) return;
    b.className = 'banner show '+(cls||''); b.innerHTML = t;
    arT(()=>{ const x = document.getElementById('aBanner'); if(x) x.className = 'banner'; }, 1100);
  }
  function next(){
    const g = AR.g; if(!g || g.dead) return;
    if(g.i>=g.words.length) return finish();
    if(g.hp<=0){
      g.deaths++; g.hp = 5; hud();
      banner('😵 Tướng gục ngã — hồi sinh!', 'bad');
      return arT(next, 1500);
    }
    g.busy = false;
    const q = g.qs[g.i];
    const last = g.i===g.words.length-1, boss = last || (g.i+1)%8===0;
    const foe = document.getElementById('aFoe');
    foe.className = 'foe' + (boss ? ' boss' : '');
    foe.innerHTML = `${last ? picImg('Dragon') : heroSvg(boss ? 'warlord' : g.foes[g.i % g.foes.length])}<div class="tag">${boss ? (last ? 'BOSS RỒNG' : 'Chúa tể bóng tối') : 'Hắc binh'}</div>`;
    foe.style.transition = 'none'; foe.style.left = '84%'; void foe.offsetWidth;
    let T = Math.max(5, 9 - g.i*0.08) + (q.kind==='listen'||q.kind==='hear2en' ? 1 : 0);
    if(g.ultLeft>0) T *= 1.6;
    foe.style.transition = `left ${T}s linear`; foe.style.left = '30%';
    document.getElementById('aPrompt').innerHTML = `<button class="ar-spk" id="aSpk">🔊</button>${q.prompt}`;
    document.getElementById('aSpk').onclick = ()=> speak(q.w.word);
    if(arAutoSpeak(q)) arT(()=>speak(q.w.word), 250);
    document.getElementById('aSkills').innerHTML = q.opts.map((o,i)=>`<button class="ar-skill" data-i="${i}"><kbd>${'QWE'[i]}</kbd>${escHtml(o[q.field])}</button>`).join('');
    document.querySelectorAll('#aSkills .ar-skill').forEach(b=> b.onclick = ()=> pick(+b.dataset.i));
    hud();
    g.tm = arT(()=> resolve(-1), T*1000);
  }
  function pick(i){
    const g = AR.g; if(!g || g.dead || g.busy || !g.qs[g.i]) return;
    clearTimeout(g.tm); resolve(i);
  }
  function resolve(i){
    const g = AR.g; if(!g || g.dead || g.busy) return;
    g.busy = true;
    const q = g.qs[g.i];
    const ri = q.opts.findIndex(o=>o.word===q.w.word);
    const ok = i===ri;
    const btns = document.querySelectorAll('#aSkills .ar-skill');
    btns.forEach(b=> b.disabled = true);
    if(btns[ri]) btns[ri].classList.add('right');
    if(i>=0 && !ok) btns[i].classList.add('wrong');
    const foe = document.getElementById('aFoe'), stage = document.getElementById('aStage'), heroEl = document.getElementById('aHero');
    const cur = getComputedStyle(foe).left; foe.style.transition = 'none'; foe.style.left = cur;
    learnCredit(q.w, ok); g.answered++;
    if(ok){
      g.correct++; g.combo++; g.best = Math.max(g.best, g.combo);
      g.ult = Math.min(100, g.ult + 20);
      const gain = (10 + Math.min(g.combo-1,4)*3) * (g.ultLeft>0 ? 2 : 1); g.gold += gain;
      if(g.ultLeft>0) g.ultLeft--;
      heroEl.classList.remove('cast'); void heroEl.offsetWidth; heroEl.classList.add('cast'); sfxLaser();
      const fx = document.createElement('div'); fx.className = 'fx'; fx.innerHTML = picImg(heroInfo().fx);
      fx.style.left = '20%'; stage.appendChild(fx); void fx.offsetWidth; fx.style.left = foe.style.left;
      sfx('coin');
      arT(()=>{
        fx.remove(); foe.classList.add('hit');
        stage.insertAdjacentHTML('beforeend', `<div class="boom" style="left:${foe.style.left}">${picImg('Collision')}</div>`);
        const names = {2:'Double kill!',3:'Triple kill!',4:'Quadra kill!',5:'Huyền thoại!'};
        sfxBoom();
        banner(`${escHtml(q.w.word)} <small>${escHtml(q.w.viet)}</small>${g.combo>=2 ? `<em>${names[Math.min(g.combo,5)]}</em>` : ''}`, 'ok');
        if(!arAutoSpeak(q)) speak(q.w.word);
      }, 380);
      stage.insertAdjacentHTML('beforeend', `<div class="ar-float" style="left:60%;top:20%;">+${gain} 🪙</div>`);
    } else {
      g.combo = 0; g.hp--; g.miss.push(q.w);
      foe.style.transition = 'left .25s ease-in'; foe.style.left = '24%';
      arT(()=>{ heroEl.classList.add('hurt'); stage.classList.add('shake'); sfx('bad'); }, 240);
      banner(`${escHtml(q.w.word)} = ${escHtml(q.w.viet)} <small>${i<0 ? 'Chậm mất rồi!' : 'Sai rồi, nhớ từ này nhé!'}</small>`, 'bad');
      speak(q.w.word);
    }
    hud();
    arT(()=>{
      document.querySelectorAll('#aStage .boom,#aStage .ar-float').forEach(x=>x.remove());
      const f = document.getElementById('aFoe'); if(f) f.classList.remove('hit');
      const h = document.getElementById('aHero'); if(h) h.classList.remove('hurt','cast');
      const st = document.getElementById('aStage'); if(st) st.classList.remove('shake');
      g.i++; next();
    }, ok ? 1300 : 2300);
  }
  function ult(){
    const g = AR.g; if(!g || g.dead || g.ult<100 || g.ultLeft>0) return;
    g.ult = 0; g.ultLeft = 3; sfx('win'); sfxCheer();
    banner('✨ TUYỆT CHIÊU! Quái chậm lại, vàng x2 trong 3 lượt', 'ult');
    const foe = document.getElementById('aFoe');
    if(!g.busy && g.tm){
      clearTimeout(g.tm);
      const cur = getComputedStyle(foe).left; foe.style.transition = 'none'; foe.style.left = cur; void foe.offsetWidth;
      const remain = Math.max(3, 7);
      foe.style.transition = `left ${remain}s linear`; foe.style.left = '30%';
      g.tm = arT(()=> resolve(-1), remain*1000);
    }
    hud();
  }
  function finish(){
    const g = AR.g; if(!g || g.done) return; g.done = true;
    clearTimeout(g.tm);
    const all = g.i>=g.words.length && !g.ended;
    arFinish('arena', g.correct, Math.max(g.answered,1), g.miss, {
      title: all ? '🏆 CHIẾN THẮNG! Trụ đã bị phá' : 'Tạm dừng trận đấu',
      line: `Hạ ${g.correct}/${g.answered} địch${g.ended ? ` (dừng ở ${g.answered}/${g.words.length})` : ''} · combo cao nhất ${g.best} · ${g.gold} vàng${g.deaths ? ` · hồi sinh ${g.deaths} lần` : ''}`});
  }
}

function markFlash(w, known){
  if(!state.flashKnown) state.flashKnown = {};
  const k = arKey(w);
  if(known) state.flashKnown[k] = true; else delete state.flashKnown[k];
  saveProgress();
  arRenderHero();
}

/* =================== 7. MƯA THIÊN THẠCH (gõ từ, kiểu "Gravity") =================== */
function arMeteor(){
  let kind = 'vi';
  try{ const k = storage.get('meteorKind'); if(k==='hear'||k==='vi') kind = k; }catch(e){}
  arStage().innerHTML = `
    <p class="ar-howto"><b>Cách chơi:</b> thiên thạch mang ${kind==='hear' ? '<b>giọng đọc</b> của một từ' : '<b>nghĩa tiếng Việt</b>'} lao xuống hành tinh. Gõ đúng <b>từ tiếng Anh</b> rồi bấm Enter để bắn hạ. Nếu thiên thạch rơi trúng hoặc em gõ sai, em phải <b>gõ lại từ đúng</b> một lần để ghi nhớ rồi mới chơi tiếp. Hành tinh có 5 lớp khiên 🛡️.</p>
    <div class="ar-row" style="margin-bottom:14px;"><span class="ar-toggle"><button data-k="vi" class="${kind==='vi'?'on':''}">👀 Xem nghĩa → gõ từ</button><button data-k="hear" class="${kind==='hear'?'on':''}">🎧 Nghe → gõ từ</button></span></div>
    <div class="ar-center" style="margin:6px 0 10px;width:160px;margin-left:auto;margin-right:auto;">${charSvg(avatarId())}</div>
    <div class="ar-row"><button class="ar-btn big" id="arGo">🚀 Bảo vệ hành tinh!</button></div>`;
  arStage().querySelectorAll('.ar-toggle button').forEach(b=> b.onclick = ()=>{ try{ storage.set('meteorKind', b.dataset.k); }catch(e){} arMeteor(); });
  document.getElementById('arGo').onclick = start;
  function start(){
    const words = learnPick(arWords().length).filter(arSpellable);
    const g = AR.g = {words, i:0, shield:5, falls:0, score:0, correct:0, answered:0, miss:[], retype:false, kind};
    arStage().innerHTML = `
      <div class="ar-topbar"><span class="ar-hearts" id="mtShield"></span><span class="ar-q" id="mtQ"></span><span class="ar-score" id="mtScore">⭐ 0</span>${arEndBtn()}</div>
      <div class="ar-space" id="mtStage">
        <div class="stars"></div><div class="stars s2"></div>
        <div class="planet"></div>
        <div class="cannon">${charSvg(avatarId())}</div>
        <div class="meteor" id="mtRock"></div>
        <div class="banner" id="mtBanner"></div>
      </div>
      <div class="mt-input-row"><input id="mtInput" class="mt-input" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Gõ từ tiếng Anh rồi Enter…"><button class="ar-btn" id="mtFire">🔫 Bắn</button></div>
      <div class="mt-hint" id="mtHint"></div>`;
    arBindEnd(()=>{ g.ended = true; finish(); });
    const inp = document.getElementById('mtInput');
    inp.addEventListener('keydown', e=>{ if(e.key==='Enter'){ e.preventDefault(); fire(); } });
    document.getElementById('mtFire').onclick = fire;
    hud(); next();
  }
  function hud(){
    const g = AR.g; if(!g || g.dead) return;
    document.getElementById('mtShield').innerHTML = [0,1,2,3,4].map(i=>`<span class="${i<g.shield?'':'lost'}">🛡️</span>`).join('');
    document.getElementById('mtQ').textContent = `Thiên thạch ${Math.min(g.i+1,g.words.length)}/${g.words.length}`;
    document.getElementById('mtScore').textContent = `⭐ ${g.score}`;
  }
  function banner(t, cls){ const b = document.getElementById('mtBanner'); if(!b) return; b.className = 'banner show '+(cls||''); b.innerHTML = t; arT(()=>{ const x = document.getElementById('mtBanner'); if(x) x.className = 'banner'; }, 1300); }
  function next(){
    const g = AR.g; if(!g || g.dead) return;
    if(g.i>=g.words.length) return finish();
    if(g.shield<=0){ g.falls++; g.shield = 5; hud(); banner('🛡️ Khiên được nạp lại!', 'ok'); }
    const w = g.words[g.i]; g.retype = false; g.busy = false;
    const rock = document.getElementById('mtRock');
    rock.className = 'meteor';
    rock.innerHTML = `<span>${g.kind==='hear' ? '🔊' : escHtml(w.viet)}</span>`;
    rock.style.transition = 'none'; rock.style.top = '-18%'; rock.style.left = (12 + Math.random()*58)+'%'; void rock.offsetWidth;
    const T = Math.max(7, 13 - g.i*0.15) + (g.kind==='hear' ? 2 : 0) + Math.min(4, w.word.length*0.15);
    rock.style.transition = `top ${T}s linear`; rock.style.top = '64%';
    const inp = document.getElementById('mtInput'); inp.value = ''; inp.disabled = false; inp.classList.remove('retype'); inp.placeholder = 'Gõ từ tiếng Anh rồi Enter…'; inp.focus();
    document.getElementById('mtHint').innerHTML = `${escHtml(w.pos||'')} · ${w.word.replace(/[^ \-]/g,'').length ? 'cụm từ · ' : ''}${w.word.length} ký tự <button type="button" class="say-btn" id="mtSay">🔊 Nghe</button>`;
    document.getElementById('mtSay').onclick = (e)=>{ e.stopPropagation(); speak(w.word); };
    if(g.kind==='hear') arT(()=>speak(w.word), 300);
    g.tm = arT(()=> hit(), T*1000);
  }
  function fire(){
    const g = AR.g; if(!g || g.dead || g.busy) return;
    const w = g.words[g.i]; const inp = document.getElementById('mtInput');
    const ok = normAnswer(inp.value) === normAnswer(w.word);
    if(g.retype){
      if(ok){ sfx('good'); g.busy = true; arT(()=>{ g.i++; next(); }, 400); }
      else { sfx('bad'); inp.classList.remove('shake'); void inp.offsetWidth; inp.classList.add('shake'); }
      return;
    }
    if(!inp.value.trim()) return;
    clearTimeout(g.tm);
    g.answered++;
    const rock = document.getElementById('mtRock'), cur = getComputedStyle(rock).top;
    rock.style.transition = 'none'; rock.style.top = cur;
    if(ok){
      learnCredit(w, true); g.correct++; g.busy = true;
      const pts = 10 + Math.round(parseFloat(cur)/document.getElementById('mtStage').clientHeight < .35 ? 10 : 0); g.score += pts;
      sfxLaser();
      const st = document.getElementById('mtStage');
      st.insertAdjacentHTML('beforeend', `<div class="beam" style="left:calc(${rock.style.left} + 40px)"></div>`);
      arT(()=>{ rock.classList.add('boom'); sfxBoom(); document.querySelectorAll('#mtStage .beam').forEach(x=>x.remove()); }, 180);
      banner(`💥 ${escHtml(w.word)} <small>${escHtml(w.viet)}</small>`, 'ok'); speak(w.word);
      hud(); arT(()=>{ g.i++; next(); }, 1100);
    } else wrongPath(w, 'Sai rồi!');
  }
  function hit(){
    const g = AR.g; if(!g || g.dead || g.done || g.busy || g.retype || !document.getElementById('mtRock')) return;
    g.answered++;
    const rock = document.getElementById('mtRock'); rock.classList.add('impact'); sfxBoom();
    document.getElementById('mtStage').classList.add('shake'); arT(()=>{ const s = document.getElementById('mtStage'); if(s) s.classList.remove('shake'); }, 400);
    wrongPath(g.words[g.i], 'Thiên thạch rơi trúng hành tinh!');
  }
  function wrongPath(w, why){
    const g = AR.g;
    learnCredit(w, false); g.miss.push(w); g.shield--; sfx('bad'); hud();
    banner(`${why} <small>Từ đúng: <b>${escHtml(w.word)}</b> — gõ lại để tiếp tục</small>`, 'bad'); speak(w.word);
    g.retype = true;
    const inp = document.getElementById('mtInput'); inp.value = ''; inp.classList.add('retype'); inp.placeholder = `Gõ lại: ${w.word}`; inp.focus();
  }
  function finish(){
    const g = AR.g; if(!g || g.done) return; g.done = true; clearTimeout(g.tm);
    arFinish('meteor', g.correct, Math.max(g.answered,1), g.miss, {title: g.ended ? 'Tạm dừng' : '🌍 Hành tinh đã an toàn!', line:`Bắn hạ ${g.correct}/${g.answered} thiên thạch${g.ended ? ` (dừng ở ${g.answered}/${g.words.length})` : ''} · ${g.score} điểm${g.falls ? ` · nạp khiên ${g.falls} lần` : ''}`});
  }
}

/* =================== 8. ĐẬP CHUỘT TỪ (kiểu Whack-a-mole) =================== */
function arWhack(){
  let kind = arDefaultKind()==='hear2en' ? 'hear' : 'vi';
  try{ const k = storage.get('whackKind'); if(k==='hear'||k==='vi') kind = k; }catch(e){}
  arStage().innerHTML = `
    <p class="ar-howto"><b>Cách chơi:</b> nhìn ${kind==='hear' ? '<b>nghe từ</b>' : '<b>nghĩa tiếng Việt</b>'} ở trên, các từ tiếng Anh sẽ trồi lên từ các hang. <b>Đập trúng từ đúng</b> trước khi nó lặn mất! Đập nhầm bị trừ điểm. Mỗi lượt có 6 giây.</p>
    <div class="ar-row" style="margin-bottom:14px;"><span class="ar-toggle"><button data-k="vi" class="${kind==='vi'?'on':''}">👀 Xem nghĩa</button><button data-k="hear" class="${kind==='hear'?'on':''}">🎧 Nghe từ</button></span></div>
    <div class="ar-row"><button class="ar-btn big" id="arGo">🔨 Bắt đầu đập!</button></div>`;
  arStage().querySelectorAll('.ar-toggle button').forEach(b=> b.onclick = ()=>{ try{ storage.set('whackKind', b.dataset.k); }catch(e){} arWhack(); });
  document.getElementById('arGo').onclick = start;
  function start(){
    const words = learnPick(arWords().length);
    const g = AR.g = {words, i:0, score:0, correct:0, answered:0, miss:[], kind, combo:0};
    arStage().innerHTML = `
      <div class="ar-topbar"><span class="ar-q" id="whQ"></span><span class="ar-score" id="whScore">🏆 0</span>${arEndBtn()}</div>
      <div class="ar-prompt" id="whPrompt"></div>
      <div class="wh-timer"><div id="whTime"></div></div>
      <div class="wh-field" id="whField">${[0,1,2,3,4,5].map(i=>`<div class="wh-hole" data-h="${i}"><div class="wh-mole" id="wm${i}"></div><div class="wh-dirt"></div></div>`).join('')}</div>`;
    arBindEnd(()=>{ g.ended = true; finish(); });
    document.querySelectorAll('.wh-mole').forEach(m=> m.addEventListener('pointerdown', ()=> whack(m)));
    AR.key = (e)=>{ const n = +e.key; if(n>=1 && n<=6){ const m = document.getElementById('wm'+(n-1)); if(m && m.classList.contains('up')) whack(m); } };
    round();
  }
  function round(){
    const g = AR.g; if(!g || g.dead) return;
    if(g.i>=g.words.length) return finish();
    const w = g.words[g.i];
    g.found = false; g.over = false;
    document.getElementById('whQ').textContent = `Từ ${g.i+1}/${g.words.length}${g.combo>=2 ? ' · 🔥 x'+g.combo : ''}`;
    document.getElementById('whScore').textContent = `🏆 ${g.score}`;
    document.getElementById('whPrompt').innerHTML = `<button class="ar-spk" id="whSpk">🔊</button><span class="txt">${g.kind==='hear' ? 'Nghe và đập đúng từ' : escHtml(w.viet)}<small>${g.kind==='hear' ? 'bấm 🔊 để nghe lại' : escHtml(w.meaning||'')}</small></span>`;
    document.getElementById('whSpk').onclick = ()=> speak(w.word);
    if(g.kind==='hear') arT(()=>speak(w.word), 200);
    const opts = arSimilarOptions(w, 4);
    const D = 6000; g.t0 = Date.now();
    const bar = document.getElementById('whTime'); bar.style.transition = 'none'; bar.style.width = '100%'; void bar.offsetWidth; bar.style.transition = `width ${D}ms linear`; bar.style.width = '0%';
    // lịch trồi lên: từ đúng xuất hiện 2–3 lần, từ sai xen kẽ
    const seq = shuffle([w, w, ...opts.filter(o=>o.word!==w.word), w, ...shuffle(opts.filter(o=>o.word!==w.word)).slice(0,2)]);
    let k = 0;
    const pop = ()=>{
      if(g.dead || g.done || g.over || g.i>=g.words.length || !document.getElementById('wm0')) return;
      const free = [0,1,2,3,4,5].filter(h=> !document.getElementById('wm'+h).classList.contains('up'));
      if(free.length && k<seq.length){
        const h = free[Math.floor(Math.random()*free.length)], m = document.getElementById('wm'+h), o = seq[k++];
        m.dataset.word = o.word; m.className = 'wh-mole up'; m.innerHTML = `<span>${escHtml(o.word)}</span>`;
        sfx('tap');
        arT(()=>{ if(m.dataset.word===o.word) m.classList.remove('up'); }, 1500);
      }
      if(Date.now()-g.t0 < D-700) arT(pop, 520);
    };
    pop();
    g.tm = arT(()=> endRound(false), D);
  }
  function whack(m){
    const g = AR.g; if(!g || g.dead || g.over || !m.classList.contains('up')) return;
    const w = g.words[g.i];
    m.classList.add('hit'); arT(()=> m.classList.remove('up','hit'), 260);
    if(m.dataset.word===w.word){
      sfxBoom(); g.combo++; g.score += 10 + Math.min(g.combo-1,5)*2 + Math.max(0, Math.round((6000-(Date.now()-g.t0))/600));
      endRound(true);
    } else {
      sfx('bad'); g.score = Math.max(0, g.score-5); g.combo = 0;
      m.classList.add('wrong');
      document.getElementById('whScore').textContent = `🏆 ${g.score}`;
    }
  }
  function endRound(ok){
    const g = AR.g; if(!g || g.over) return; g.over = true; clearTimeout(g.tm);
    const w = g.words[g.i];
    g.answered++; learnCredit(w, ok);
    if(ok){ g.correct++; sfx('coin'); } else { g.combo = 0; g.miss.push(w); sfxBuzz(); }
    document.querySelectorAll('.wh-mole').forEach(m=> m.classList.remove('up'));
    const p = document.getElementById('whPrompt');
    p.insertAdjacentHTML('beforeend', `<span class="wh-ans ${ok?'ok':'no'}">${ok ? '✔' : '✖'} ${escHtml(w.word)}</span>`);
    speak(w.word);
    arT(()=>{ g.i++; round(); }, ok ? 900 : 1700);
  }
  function finish(){
    const g = AR.g; if(!g || g.done) return; g.done = true; clearTimeout(g.tm);
    arFinish('whack', g.correct, Math.max(g.answered,1), g.miss, {line:`Đập trúng ${g.correct}/${g.answered} từ${g.ended ? ` (dừng ở ${g.answered}/${g.words.length})` : ''} · ${g.score} điểm`});
  }
}

/* =================== 9. ĐỐ VUI TRUYỀN HÌNH (Gameshow quiz) =================== */
function arShow(){
  arStage().innerHTML = `
    <div class="sh-intro">
      <div class="sh-host">${charSvg(avatarId())}</div>
      <div><h3>🎤 Chào mừng đến với “Vua Từ Vựng”!</h3>
      <p>Mỗi câu có <b>15 giây</b>. Trả lời nhanh được thưởng nhiều điểm hơn. Em có 2 quyền trợ giúp <b>50:50</b> và 2 quyền <b>Nghe gợi ý</b>. Khán giả trường quay sẽ cổ vũ em!</p></div>
    </div>
    <div class="ar-row"><button class="ar-btn big berry" id="arGo">🎬 Bắt đầu chương trình</button></div>`;
  document.getElementById('arGo').onclick = start;
  function start(){
    const words = learnPick(arWords().length);
    const kinds = ['en2vi','vi2en','hear2en','gap'];
    const g = AR.g = {words, i:0, score:0, correct:0, answered:0, miss:[], ff:2, hint:2, streak:0,
      qs: words.map((w,i)=>{ let k = kinds[i%kinds.length]; if(k==='gap' && !gapSentence(w)) k = 'en2vi'; const q = arQuestion(w, k==='gap' ? 'vi2en' : k, 4); q.kind2 = k; if(k==='gap') q.gap = gapSentence(w); return q; })};
    arStage().innerHTML = `
      <div class="ar-topbar"><span class="ar-q" id="shQ"></span><span class="ar-score" id="shScore">💰 0</span>${arEndBtn()}</div>
      <div class="sh-stage">
        <div class="sh-lights"></div>
        <div class="sh-clock"><svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="17" class="bg"/><circle cx="20" cy="20" r="17" class="fg" id="shArc"/></svg><span id="shSec">15</span></div>
        <div class="sh-q" id="shQText"></div>
        <div class="sh-opts" id="shOpts"></div>
        <div class="ar-row sh-life"><button class="ar-btn ghost sm" id="sh50">½ 50:50 (<span id="sh50n">2</span>)</button><button class="ar-btn ghost sm" id="shHint">🔊 Nghe gợi ý (<span id="shHn">2</span>)</button></div>
        <div class="sh-msg" id="shMsg"></div>
      </div>`;
    arBindEnd(()=>{ g.ended = true; finish(); });
    document.getElementById('sh50').onclick = fifty;
    document.getElementById('shHint').onclick = hint;
    AR.key = (e)=>{ const idx = {a:0,b:1,c:2,d:3,'1':0,'2':1,'3':2,'4':3}[e.key.toLowerCase()]; if(idx!=null){ const b = document.querySelectorAll('#shOpts .sh-opt')[idx]; if(b && !b.disabled) b.click(); } };
    ask();
  }
  function ask(){
    const g = AR.g; if(!g || g.dead) return;
    if(g.i>=g.qs.length) return finish();
    const q = g.qs[g.i];
    g.busy = false;
    document.getElementById('shQ').textContent = `Câu ${g.i+1}/${g.qs.length}`;
    document.getElementById('shScore').textContent = `💰 ${g.score}`;
    document.getElementById('sh50n').textContent = g.ff; document.getElementById('shHn').textContent = g.hint;
    document.getElementById('sh50').disabled = g.ff<=0; document.getElementById('shHint').disabled = g.hint<=0;
    const t = q.kind2==='gap' ? `Chọn từ điền vào chỗ trống:<div class="sh-gap">${q.gap.replace(/<button[\s\S]*$/,'')}</div>`
      : q.kind2==='hear2en' ? `🎧 Nghe và chọn đúng từ em nghe được`
      : q.kind2==='en2vi' ? `“<b>${escHtml(q.w.word)}</b>” nghĩa là gì?`
      : `Từ tiếng Anh nào có nghĩa là “<b>${escHtml(q.w.viet)}</b>”?`;
    document.getElementById('shQText').innerHTML = t;
    document.getElementById('shOpts').innerHTML = q.opts.map((o,i)=>`<button class="sh-opt" data-i="${i}"><b>${'ABCD'[i]}</b>${escHtml(o[q.field])}</button>`).join('');
    document.querySelectorAll('#shOpts .sh-opt').forEach(b=> b.onclick = ()=> answer(+b.dataset.i));
    document.getElementById('shMsg').textContent = '';
    if(q.kind2==='hear2en' || q.kind2==='en2vi') arT(()=>speak(q.w.word), 300);
    g.left = 15; tick();
  }
  function tick(){
    const g = AR.g; if(!g || g.dead || g.busy || g.done) return;
    const s = document.getElementById('shSec'), arc = document.getElementById('shArc'); if(!s || !arc) return;
    s.textContent = g.left; arc.style.strokeDashoffset = (107*(1-g.left/15)).toFixed(1);
    arc.classList.toggle('warn', g.left<=5);
    if(g.left<=5 && g.left>0) sfx('tap');
    if(g.left<=0) return answer(-1);
    g.left--; g.tm = arT(tick, 1000);
  }
  function fifty(){
    const g = AR.g; if(!g || g.busy || g.ff<=0) return;
    g.ff--; document.getElementById('sh50n').textContent = g.ff; document.getElementById('sh50').disabled = g.ff<=0;
    const q = g.qs[g.i], ri = q.opts.findIndex(o=>o.word===q.w.word);
    shuffle([0,1,2,3].filter(i=>i!==ri)).slice(0,2).forEach(i=>{ const b = document.querySelectorAll('#shOpts .sh-opt')[i]; if(b){ b.disabled = true; b.classList.add('gone'); } });
    sfxWhoosh();
  }
  function hint(){
    const g = AR.g; if(!g || g.busy || g.hint<=0) return;
    g.hint--; document.getElementById('shHn').textContent = g.hint; document.getElementById('shHint').disabled = g.hint<=0;
    const q = g.qs[g.i]; speakRate(q.w.example || q.w.word);
  }
  function answer(i){
    const g = AR.g; if(!g || g.busy) return; g.busy = true; clearTimeout(g.tm);
    const q = g.qs[g.i], ri = q.opts.findIndex(o=>o.word===q.w.word), ok = i===ri;
    const btns = document.querySelectorAll('#shOpts .sh-opt');
    btns.forEach(b=> b.disabled = true);
    if(i>=0) btns[i].classList.add('picked');
    arT(()=>{
      btns[ri].classList.add('right'); if(i>=0 && !ok) btns[i].classList.add('wrong');
      g.answered++; learnCredit(q.w, ok);
      const msg = document.getElementById('shMsg');
      if(ok){ g.correct++; g.streak++; const pts = 100 + g.left*10 + (g.streak>=3 ? 50 : 0); g.score += pts; sfxDing(); sfxApplause(1.1, 0.5); if(g.streak>=3) sfxCheer(); msg.innerHTML = `🎉 Chính xác! +${pts} điểm${g.streak>=3 ? ' · chuỗi '+g.streak+' câu đúng!' : ''}`; msg.className = 'sh-msg ok'; }
      else { g.streak = 0; g.miss.push(q.w); sfxBuzz(); msg.innerHTML = `${i<0 ? '⏰ Hết giờ!' : '❌ Chưa đúng!'} Đáp án: <b>${escHtml(q.w.word)}</b> — ${escHtml(q.w.viet)}`; msg.className = 'sh-msg bad'; }
      document.getElementById('shScore').textContent = `💰 ${g.score}`;
      speak(q.w.word);
      arT(()=>{ g.i++; ask(); }, ok ? 1500 : 2300);
    }, 600);
  }
  function finish(){
    const g = AR.g; if(!g || g.done) return; g.done = true; clearTimeout(g.tm);
    arFinish('show', g.correct, Math.max(g.answered,1), g.miss, {title: g.ended ? 'Chương trình tạm dừng' : '🏆 Kết thúc chương trình!', line:`Trả lời đúng ${g.correct}/${g.answered} câu${g.ended ? ` (dừng ở ${g.answered}/${g.qs.length})` : ''} · ${g.score} điểm thưởng`});
  }
}


/* ===================== Level → Skill → Unit navigation ===================== */
const NAV_LEVELS = [
  {id:'pre', label:'Extensive', icon:'🎓'}
];
const NAV_SKILLS = {
  pre: [{id:'listening', label:'Listening', icon:'🎧'}, {id:'reading', label:'Reading', icon:'📖'}]
};
let navSel = (function(){
  let s = null;
  try{ s = storage.get('nav'); }catch(e){}
  return (s && NAV_SKILLS[s.level] && NAV_SKILLS[s.level].some(k=>k.id===s.skill)) ? s : {level:'pre', skill:'listening'};
})();
function topicsInSel(){ return TOPICS.filter(t=>t.level===navSel.level && t.skill===navSel.skill); }
function renderLevelNav(){
  const el = document.getElementById('levelNav');
  if(!el) return;
  const count = sk=> TOPICS.filter(t=>t.skill===sk).length;
  el.innerHTML = `
    <div class="nav-row"><span class="nav-label">Kỹ năng</span>
      ${NAV_SKILLS.pre.map(s=>`<button class="nav-chip ${navSel.skill===s.id?'active':''}" data-skill="${s.id}">${s.icon} ${s.label} <small>${count(s.id)} unit</small></button>`).join('')}
      <a class="nav-chip" href="writing.html#w1">📊 Writing Task 1 <small>5 unit</small></a>
      <a class="nav-chip" href="writing.html#w2">✍️ Writing Task 2 <small>6 unit</small></a>
    </div>`;
  el.querySelectorAll('[data-skill]').forEach(b=> b.onclick = ()=>{
    navSel = {level:'pre', skill:b.dataset.skill};
    storage.set('nav', navSel); renderTopicGrid();
  });
  const L = navSel.skill==='listening';
  document.getElementById('topicIntroEyebrow').textContent = 'Chọn unit';
  document.getElementById('topicIntroTitle').textContent = L ? 'IELTS Extensive · Listening' : 'IELTS Extensive · Reading';
  document.getElementById('topicIntroDesc').textContent = L
    ? 'Mỗi unit có từ vựng, game, bài luyện, bài Pre-Listening làm trước buổi học và Post-Listening làm sau buổi học. Chú ý nghe phát âm và luyện chính tả, vì bài nghe IELTS chấm sai nếu viết sai chính tả.'
    : 'Mỗi unit có từ vựng, game, bài luyện, bài Pre-Reading làm trước buổi học và Post-Reading làm sau buổi học. Học từ trước, em sẽ đọc bài nhanh và hiểu hơn.';
}
/* Gắn dữ liệu bài viết / chant / collocation cho các unit Extensive */
PRE_UNITS.forEach(u=>{
  const id = preUnitId(u);
  if(u.use) USE_TASKS[id] = u.use;
  if(u.collo) COLLO_PAIRS_REF[id] = u.collo;
  if(u.chant) CHANTS[id] = [u.chant];
});


/* ===================== Hình minh hoạ từ vựng (Fluent Emoji 3D, Microsoft, MIT) ===================== */
const PICS = window.EX_PICS;
const WORD_PIC = {};
TOPICS.forEach(t=> t.words.forEach(w=>{ const n = (WORD_PIC[t.id]||{})[w.word]; if(n && PICS[n]) w.pic = n; }));
function picImg(name, cls){
  return PICS[name] ? `<img class="wpic ${cls||''}" src="${PICS[name]}" alt="${escHtml(name)}" draggable="false">` : '';
}
function wordPic(v){
  return (v && v.pic && PICS[v.pic]) ? picImg(v.pic) : iconSvg(v && v.icon);
}


/* ===================================================================
   NGHE CÂU · USE (sắp xếp câu) · DICTATION (Listening units)
   =================================================================== */
/* Dictation: chép câu ví dụ chứa từ mới, chỉ có ở Listening */
const DICTATION = Object.fromEntries(PRE_UNITS.filter(u=>u.skill==='listening').map(u=>[preUnitId(u), u.dict]));

function speakRate(text, rate){
  if(!('speechSynthesis' in window)) return;
  try{
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'en-GB'; u.rate = rate || 0.9;
    speechSynthesis.cancel(); speechSynthesis.speak(u);
  }catch(e){}
}
function sayBtn(text, label, rate){
  return `<button type="button" class="say-btn" data-say="${escHtml(text)}"${rate?` data-rate="${rate}"`:''} title="Nghe câu">🔊${label ? ' '+label : ''}</button>`;
}
document.addEventListener('click', (e)=>{
  const b = e.target.closest && e.target.closest('[data-say]');
  if(!b) return;
  e.preventDefault(); e.stopPropagation();
  speakRate(b.dataset.say, b.dataset.rate ? +b.dataset.rate : 0.9);
  b.classList.remove('playing'); void b.offsetWidth; b.classList.add('playing');
}, true);
function sayLater(text, ms){ setTimeout(()=>{ if(document.visibilityState!=='hidden') speakRate(text); }, ms||600); }

/* ---------- tách câu thành các thẻ từ ---------- */
function sentenceTokens(s){
  const m = s.trim().match(/^(.*?)([.!?]+)?$/);
  const body = m[1], end = m[2] || '';
  return {tokens: body.split(/\s+/).filter(Boolean), end};
}
function normTok(t){
  return String(t).toLowerCase().replace(/[’‘]/g,"'").replace(/[“”"]/g,'').replace(/^[^a-z0-9']+|[^a-z0-9']+$/g,'').replace(/\.(?=\S)/g,'');
}
function useSentenceFor(w){
  const esc = w.word.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
  const re = new RegExp('\\b'+esc+'\\b','i');
  const pool = [w.example, ...(w.examples||[])].filter(s=> s && re.test(s));
  const scored = pool.map(s=>({s, n:s.split(/\s+/).length})).sort((a,b)=> Math.abs(a.n-11)-Math.abs(b.n-11));
  return scored.length ? scored[0].s : w.example;
}

/* =================== USE: sắp xếp từ thành câu =================== */
let USE = null;
function renderUseTask(){
  const tid = state.currentTopic;
  const task = USE_TASKS[tid] || null;
  const words = shuffle(vocabOf(tid));
  USE = {tid, items: words.map(w=>({w, s: useSentenceFor(w)})), i:0, correct:0, miss:[], ended:false};
  const area = document.getElementById('useArea');
  if(!area){ return; }
  area.innerHTML = `
    <div class="us-hero">
      <div class="us-ic">${picImg('Puzzle piece') || '🧩'}</div>
      <div class="grow"><h3>Sắp xếp từ thành câu hoàn chỉnh</h3>
        <p>${USE.items.length} câu · mỗi câu chứa một từ mới của ${topicById(tid).level==='pre'?'unit':'chủ đề'} · làm xong mỗi câu sẽ được nghe lại câu đúng</p></div>
      <div class="pr-ring" id="usRing" style="--p:0"><span>0%</span></div>
    </div>
    ${task ? `<details class="us-passage"><summary>📖 Bài đọc ngắn của ${escHtml(topicName(tid))} ${sayBtn(task.passage,'Nghe cả đoạn')}</summary><p>${escHtml(task.passage)}</p></details>` : ''}
    <div class="us-box" id="usBox"></div>`;
  useItem();
}
function useItem(){
  const U = USE; if(!U) return;
  const box = document.getElementById('usBox'); if(!box) return;
  if(U.i>=U.items.length || U.ended) return useFinish();
  const it = U.items[U.i];
  const {tokens, end} = sentenceTokens(it.s);
  const tiles = shuffle(tokens.map((t,k)=>({t,k})));
  // tránh trường hợp xáo trộn ra đúng thứ tự gốc
  if(tiles.length>2 && tiles.every((x,j)=>x.k===j)) tiles.reverse();
  const st = {built:[], checked:false};
  function render(){
    box.innerHTML = `
      <div class="ar-topbar"><span class="ar-q">Câu ${U.i+1}/${U.items.length}</span><span class="ar-score">✅ ${U.correct}</span>${`<button class="ar-btn ghost sm" id="usEnd">⏹ Kết thúc</button>`}</div>
      <div class="us-target"><span class="us-pic">${wordPic(it.w)}</span><span><b>${escHtml(it.w.word)}</b><small>${escHtml(it.w.viet)}</small></span></div>
      <div class="us-answer ${st.checked ? (st.ok?'ok':'no') : ''}" id="usAnswer">
        ${st.built.length ? st.built.map((x,j)=>`<button class="us-tile in" data-j="${j}" ${st.checked?'disabled':''}>${escHtml(x.t)}</button>`).join('') : '<span class="us-ph">Bấm các từ bên dưới theo đúng thứ tự…</span>'}
        <span class="us-end">${escHtml(end)}</span>
      </div>
      ${st.checked ? '' : `<div class="us-pool">${tiles.map((x,j)=>`<button class="us-tile ${st.built.includes(x)?'used':''}" data-p="${j}">${escHtml(x.t)}</button>`).join('')}</div>
      <div class="ar-row"><button class="ar-btn ghost sm" id="usUndo">⌫ Bỏ từ cuối</button><button class="ar-btn ghost sm" id="usClear">↺ Làm lại</button><button class="ar-btn" id="usCheck" ${st.built.length<tokens.length?'disabled':''}>Kiểm tra</button></div>`}
      <div id="usRes"></div>`;
    document.getElementById('usEnd').onclick = ()=>{ U.ended = true; useFinish(); };
    if(st.checked) return showRes();
    box.querySelectorAll('.us-pool .us-tile').forEach(b=> b.onclick = ()=>{ const x = tiles[+b.dataset.p]; if(st.built.includes(x)) return; st.built.push(x); sfx('tap'); render(); });
    box.querySelectorAll('.us-answer .us-tile').forEach(b=> b.onclick = ()=>{ st.built.splice(+b.dataset.j,1); render(); });
    document.getElementById('usUndo').onclick = ()=>{ st.built.pop(); render(); };
    document.getElementById('usClear').onclick = ()=>{ st.built = []; render(); };
    document.getElementById('usCheck').onclick = check;
  }
  function check(){
    if(st.checked || st.built.length<tokens.length) return;
    st.checked = true;
    st.ok = st.built.map(x=>normTok(x.t)).join(' ') === tokens.map(normTok).join(' ');
    U.answered = (U.answered||0)+1;
    learnCredit(it.w, st.ok, 'use');
    if(st.ok){ U.correct++; sfx('good'); } else { U.miss.push(it.w); sfx('bad'); }
    render();
    speakRate(it.s);
  }
  function showRes(){
    document.getElementById('usRes').innerHTML = `
      <div class="ar-answer">${st.ok ? '🎉 Chính xác!' : '😅 Chưa đúng — câu đúng là:'}<div class="us-correct">${escHtml(it.s)}</div><div class="ar-row" style="margin-top:6px;">${sayBtn(it.s,'Nghe lại')}${sayBtn(it.s,'Chậm',0.6)}</div></div>
      <div class="ar-row" style="margin-top:10px;"><button class="ar-btn ${st.ok?'':'sky'}" id="usNext">${U.i+1>=U.items.length ? 'Xem kết quả' : 'Câu tiếp theo →'}</button></div>`;
    document.getElementById('usNext').onclick = ()=>{ U.i++; useItem(); };
    document.getElementById('usNext').focus();
    updRing();
  }
  function updRing(){
    const r = document.getElementById('usRing'); if(!r) return;
    const p = Math.round(U.correct/Math.max(1,U.answered||1)*100);
    r.style.setProperty('--p', p); r.querySelector('span').textContent = p+'%';
  }
  render();
}
function useFinish(){
  const U = USE; if(!U) return;
  const box = document.getElementById('usBox'); if(!box) return;
  const done = U.answered||0;
  if(!state.useScores) state.useScores = {};
  if(done){
    state.useScores[U.tid] = {correct:U.correct, total:done, all:U.items.length, at:Date.now()};
    if(U.correct) addXp(U.correct*5); else saveProgress();
  }
  const pct = done ? Math.round(U.correct/done*100) : 0;
  const uniq = [...new Map(U.miss.map(w=>[w.word,w])).values()];
  box.innerHTML = `<div class="ar-result">
    <h3>${pct>=80 ? 'Xuất sắc! 🏆' : pct>=50 ? 'Làm tốt lắm! 💪' : 'Cố lên nhé! 🌱'}</h3>
    <div class="stars">${[1,2,3].map(i=>`<span class="${(pct>=90?3:pct>=70?2:pct>=40?1:0)>=i?'':'off'}">⭐</span>`).join('')}</div>
    <p>Sắp xếp đúng ${U.correct}/${done} câu${U.ended && done<U.items.length ? ` (dừng ở ${done}/${U.items.length})` : ''}</p>
    ${uniq.length ? `<div class="ar-miss"><div style="justify-content:center;color:var(--ar-muted);">Câu có từ cần xem lại</div>${uniq.map(w=>`<div><b>${escHtml(w.word)}</b><span>${escHtml(w.viet)}</span></div>`).join('')}</div>` : ''}
    <div class="ar-row"><button class="ar-btn big" id="usAgain">↻ Làm lại</button></div></div>`;
  if(pct>=70) fireConfetti(26);
  document.getElementById('usAgain').onclick = renderUseTask;
}

/* =================== DICTATION (chỉ unit Listening) =================== */
let DICT = null;
function dictAvailable(tid){ return (DICTATION[tid]||[]).length>0; }
function renderDictation(){
  const tid = state.currentTopic;
  const list = DICTATION[tid] || [];
  const area = document.getElementById('dictArea'); if(!area) return;
  DICT = {tid, items:list, i:0, scores:[], ended:false};
  const best = (state.dictScores||{})[tid];
  area.innerHTML = `
    <div class="us-hero dict">
      <div class="us-ic">${picImg('Headphone') || '🎧'}</div>
      <div class="grow"><h3>Dictation · nghe và chép lại câu</h3>
        <p>${list.length} câu chứa từ mới của ${escHtml(topicName(tid))}, mỗi câu có từ mới. Nghe bao nhiêu lần cũng được, bấm 🐢 để nghe chậm.${best ? ` Lần trước: đúng ${best.avg}% số từ.` : ''}</p></div>
      <div class="pr-ring" id="dRing" style="--p:${best?best.avg:0}"><span>${best?best.avg:0}%</span></div>
    </div>
    <div class="us-box" id="dictBox"></div>`;
  dictItem();
}
function lcsAlign(a, b){
  const n=a.length, m=b.length, dp=Array.from({length:n+1},()=>new Array(m+1).fill(0));
  for(let i=n-1;i>=0;i--) for(let j=m-1;j>=0;j--) dp[i][j] = a[i]===b[j] ? dp[i+1][j+1]+1 : Math.max(dp[i+1][j], dp[i][j+1]);
  const okA = new Array(n).fill(false), okB = new Array(m).fill(false);
  let i=0,j=0;
  while(i<n && j<m){ if(a[i]===b[j]){ okA[i]=okB[j]=true; i++; j++; } else if(dp[i+1][j]>=dp[i][j+1]) i++; else j++; }
  return {okA, okB, n:dp[0][0]};
}
function dictSegments(s){
  // chia câu thành các đoạn ngắn theo dấu câu, đoạn dài quá 6 từ thì chia nhỏ tiếp
  const parts = s.split(/(?<=[,;:])\s+/).filter(Boolean);
  const out = [];
  parts.forEach(p=>{
    const w = p.split(/\s+/);
    if(w.length<=7) out.push(p);
    else { const n = Math.ceil(w.length/5), size = Math.ceil(w.length/n); for(let i=0;i<w.length;i+=size) out.push(w.slice(i,i+size).join(' ')); }
  });
  // gộp đoạn quá ngắn (1 từ) vào đoạn trước
  const merged = [];
  out.forEach(p=>{ if(merged.length && p.split(/\s+/).length<2) merged[merged.length-1] += ' '+p; else merged.push(p); });
  return merged.length ? merged : [s];
}
function dictItem(){
  const D = DICT; if(!D) return;
  const box = document.getElementById('dictBox'); if(!box) return;
  if(D.i>=D.items.length || D.ended) return dictFinish();
  const it = D.items[D.i];
  const words = it.s.split(/\s+/).filter(Boolean);
  let plays = 0, checked = false, seg = 0, rate = 0.85;
  const segs = dictSegments(it.s);
  box.innerHTML = `
    <div class="ar-topbar"><span class="ar-q">Câu ${D.i+1}/${D.items.length}</span><span class="ar-score">🎯 ${D.scores.length ? Math.round(D.scores.reduce((a,b)=>a+b,0)/D.scores.length) : 0}%</span><button class="ar-btn ghost sm" id="dEnd">⏹ Kết thúc</button></div>
    <div class="d-player">
      <button class="d-play" id="dPlay" title="Nghe cả câu">▶</button>
      <div><b>Nghe cả câu</b><small id="dPlays">Câu có ${words.length} từ · chia thành ${segs.length} đoạn</small></div>
      <div class="d-speed" id="dSpeed">${[[0.6,'🐢 Chậm'],[0.85,'Vừa'],[1,'Nhanh']].map(([r,l])=>`<button data-r="${r}" class="${r===0.85?'on':''}">${l}</button>`).join('')}</div>
    </div>
    <div class="d-seg-box">
      <div class="d-seg-title">Tua từng đoạn</div>
      <div class="d-segs" id="dSegs">${segs.map((x,k)=>`<button class="d-seg ${k===0?'cur':''}" data-k="${k}">Đoạn ${k+1}<small>${x.split(/\s+/).length} từ</small></button>`).join('')}</div>
      <div class="ar-row">
        <button class="ar-btn ghost sm" id="dPrev">⏮ Đoạn trước</button>
        <button class="ar-btn sun sm" id="dRep">🔁 Nghe lại đoạn này</button>
        <button class="ar-btn ghost sm" id="dNextSeg">Đoạn sau ⏭</button>
      </div>
      <div class="d-keys">Phím tắt khi đang gõ: <kbd>Ctrl</kbd>+<kbd>Space</kbd> nghe lại đoạn · <kbd>Ctrl</kbd>+<kbd>.</kbd> đoạn sau · <kbd>Ctrl</kbd>+<kbd>,</kbd> đoạn trước · <kbd>Ctrl</kbd>+<kbd>/</kbd> cả câu</div>
    </div>
    <div class="d-hint">Từ mới trong câu: ${it.words.map(w=>`<span>${escHtml(w)}</span>`).join(' ')}</div>
    <textarea class="d-input" id="dInput" rows="2" placeholder="Gõ lại câu em nghe được…" autocomplete="off" autocapitalize="off" spellcheck="false"></textarea>
    <div class="ar-row"><button class="ar-btn" id="dCheck">Kiểm tra</button></div>
    <div id="dRes"></div>`;
  const status = (t)=>{ const el = document.getElementById('dPlays'); if(el) el.textContent = t; };
  const markSeg = ()=> document.querySelectorAll('#dSegs .d-seg').forEach((b,k)=>{ b.classList.toggle('cur', k===seg); });
  const play = ()=>{ plays++; speakRate(it.s, rate); status(`Đã nghe ${plays} lần · cả câu · ${words.length} từ`); };
  const playSeg = (k)=>{
    seg = Math.max(0, Math.min(segs.length-1, k)); markSeg(); plays++;
    speakRate(segs[seg], rate);
    status(`Đang nghe đoạn ${seg+1}/${segs.length} · đã nghe ${plays} lần`);
    const b = document.querySelectorAll('#dSegs .d-seg')[seg]; if(b){ b.classList.remove('playing'); void b.offsetWidth; b.classList.add('playing'); }
  };
  document.getElementById('dPlay').onclick = play;
  document.querySelectorAll('#dSpeed button').forEach(b=> b.onclick = ()=>{ rate = +b.dataset.r; document.querySelectorAll('#dSpeed button').forEach(x=>x.classList.toggle('on', x===b)); });
  document.querySelectorAll('#dSegs .d-seg').forEach(b=> b.onclick = ()=> playSeg(+b.dataset.k));
  document.getElementById('dPrev').onclick = ()=> playSeg(seg-1);
  document.getElementById('dNextSeg').onclick = ()=> playSeg(seg+1);
  document.getElementById('dRep').onclick = ()=> playSeg(seg);
  document.getElementById('dEnd').onclick = ()=>{ D.ended = true; dictFinish(); };
  const inp = document.getElementById('dInput');
  inp.addEventListener('keydown', e=>{
    if(e.ctrlKey || e.metaKey){
      if(e.key===' '){ e.preventDefault(); return playSeg(seg); }
      if(e.key==='.'){ e.preventDefault(); return playSeg(seg+1); }
      if(e.key===','){ e.preventDefault(); return playSeg(seg-1); }
      if(e.key==='/'){ e.preventDefault(); return play(); }
    }
    if(e.key==='Enter' && !e.shiftKey){ e.preventDefault(); if(!checked) check(); else { D.i++; dictItem(); } }
  });
  document.getElementById('dCheck').onclick = check;
  setTimeout(()=>{ if(document.getElementById('dInput')===inp){ play(); inp.focus(); } }, 400);
  function check(){
    if(checked) return;
    if(!inp.value.trim()){ inp.focus(); return; }
    checked = true;
    const target = words.map(normTok).filter(Boolean);
    const typed = inp.value.split(/\s+/).map(normTok).filter(Boolean);
    const al = lcsAlign(target, typed);
    const pct = Math.round(al.n/Math.max(1,target.length)*100);
    D.scores.push(pct);
    const newRe = it.words.map(w=>w.toLowerCase());
    let ti = 0;
    const shown = words.map(wd=>{
      const nt = normTok(wd); if(!nt) return escHtml(wd);
      const ok = al.okA[ti++];
      const isNew = newRe.some(nw=> nw.split(/\s+/).some(p=> nt.startsWith(p.slice(0, Math.max(3,p.length-1)))));
      return `<span class="${ok?'d-ok':'d-miss'}${isNew?' d-new':''}">${escHtml(wd)}</span>`;
    }).join(' ');
    const extra = typed.filter((t,j)=>!al.okB[j]);
    inp.disabled = true; document.getElementById('dCheck').style.display = 'none';
    // ghi nhận từ mới: đúng nếu em viết đúng các từ mới trong câu
    it.words.forEach(wd=>{
      const w = vocabOf(D.tid).find(x=>x.word===wd); if(!w) return;
      const parts = wd.toLowerCase().split(/\s+/);
      const ok = parts.every(p=> typed.some(t=> t===p || t.startsWith(p.slice(0, Math.max(3,p.length-1)))));
      learnCredit(w, ok, 'dict');
    });
    sfx(pct>=80 ? 'good' : 'bad');
    document.getElementById('dRes').innerHTML = `
      <div class="ar-answer"><div class="d-score">${pct>=90?'🎉':pct>=60?'👍':'💪'} Đúng ${al.n}/${target.length} từ (${pct}%)</div>
        <div class="d-shown">${shown}</div>
        ${extra.length ? `<div class="d-extra">Từ thừa / viết sai: ${extra.map(t=>`<s>${escHtml(t)}</s>`).join(' ')}</div>` : ''}
        <div class="ar-row" style="margin-top:8px;">${sayBtn(it.s,'Nghe lại')}${sayBtn(it.s,'Chậm',0.6)}</div></div>
      <div class="ar-row" style="margin-top:10px;"><button class="ar-btn" id="dNext">${D.i+1>=D.items.length ? 'Xem kết quả' : 'Câu tiếp theo →'}</button></div>`;
    document.getElementById('dNext').onclick = ()=>{ D.i++; dictItem(); };
    document.getElementById('dNext').focus();
  }
}
function dictFinish(){
  const D = DICT; if(!D) return;
  const box = document.getElementById('dictBox'); if(!box) return;
  const n = D.scores.length;
  const avg = n ? Math.round(D.scores.reduce((a,b)=>a+b,0)/n) : 0;
  if(n){
    if(!state.dictScores) state.dictScores = {};
    state.dictScores[D.tid] = {avg, done:n, total:D.items.length, at:Date.now()};
    addXp(Math.round(avg/10)*n);
  }
  const ring = document.getElementById('dRing'); if(ring){ ring.style.setProperty('--p', avg); ring.querySelector('span').textContent = avg+'%'; }
  box.innerHTML = `<div class="ar-result">
    <h3>${avg>=85 ? 'Tai nghe siêu đỉnh! 🎧🏆' : avg>=60 ? 'Nghe tốt lắm! 👍' : 'Luyện thêm nhé! 💪'}</h3>
    <div class="stars">${[1,2,3].map(i=>`<span class="${(avg>=90?3:avg>=70?2:avg>=40?1:0)>=i?'':'off'}">⭐</span>`).join('')}</div>
    <p>Em chép đúng trung bình ${avg}% số từ trong ${n} câu${D.ended && n<D.items.length ? ` (dừng ở ${n}/${D.items.length})` : ''}</p>
    <div class="ar-row"><button class="ar-btn big" id="dAgain">↻ Làm lại</button></div></div>`;
  if(avg>=70) fireConfetti(26);
  document.getElementById('dAgain').onclick = renderDictation;
}
function updateDictTab(){
  const btn = document.querySelector('nav.sections button[data-panel="dictation"]');
  if(!btn) return;
  const show = dictAvailable(state.currentTopic);
  btn.style.display = show ? '' : 'none';
  if(!show && btn.classList.contains('active')) document.querySelector('nav.sections button[data-panel="learn"]').click();
}


/* ===================================================================
   ĐIỂM HOÀN THÀNH TỪNG MỤC: Learn · Game · Practice · Review
   =================================================================== */
const EXTRA_ACTIVITIES = {
  use: {id:'use', icon:'🧩', title:'Sắp xếp câu', desc:'Sắp xếp các từ thành câu hoàn chỉnh có chứa từ mới.'},
  dictation: {id:'dictation', icon:'🎧', title:'Dictation', desc:'Nghe câu có từ mới và chép lại.'}
};
function practiceList(tid){
  return [...ACTIVITIES, EXTRA_ACTIVITIES.use, ...(dictAvailable(tid) ? [EXTRA_ACTIVITIES.dictation] : [])];
}
function activityRatio(tid, id){
  const n = (topicById(tid)||{words:[]}).words.length || 1;
  if(id==='use'){ const u = (state.useScores||{})[tid]; return u ? Math.min(1, u.correct/(u.all||n)) : null; }
  if(id==='dictation'){ const d = (state.dictScores||{})[tid]; return d ? (d.avg/100)*Math.min(1, d.done/(d.total||1)) : null; }
  const s = (state.practiceScores[tid]||{})[id];
  return s ? s.correct/Math.max(1, s.total) : null;
}
function sectionScores(tid){
  const t = topicById(tid);
  if(!t || !t.words.length) return {learn:0, game:0, practice:0, review:0, pre:0, post:0, test:0};
  const n = t.words.length, key = w=> tid+'::'+w.word;
  const fk = state.flashKnown||{}, jd = state.journeyDone||{}, gw = state.gameWords||{};
  const learn = Math.round(t.words.filter(w=> fk[key(w)] || jd[key(w)]).length/n*100);
  /* Game: một nửa là game từ vựng, một nửa là game kỹ năng */
  const game = Math.round(t.words.filter(w=> gw[key(w)]).length/n*50 + sgRatio(tid)*50);
  const acts = practiceList(tid);
  const practice = Math.round(acts.reduce((a,x)=> a + (activityRatio(tid, x.id)||0), 0)/acts.length*100);
  const review = Math.round(t.words.filter(w=> state.status[key(w)]==='mastered').length/n*100);
  return {learn, game, practice, review, pre:taskPct(tid,'pre'), post:taskPct(tid,'post'), test:rtPartPct(tid,'test')||0};
}
function secChips(tid){
  const s = sectionScores(tid);
  const L = topicById(tid).skill==='listening' ? 'Listening' : 'Reading';
  return [['learn','Learn'],['game','Game'],['practice','Practice'],['review','Review'],['pre','Pre-'+L],['post','Post-'+L],['test','Vocab Test']].map(([k,l])=>
    `<span class="sec-chip ${s[k]>=100?'full':''}"><i style="width:${s[k]}%"></i><b>${l}</b>${s[k]}%</span>`).join('');
}
function updateSectionScores(){
  if(!state.currentTopic) return;
  const sc = sectionScores(state.currentTopic);
  ['learn','game','practice','review','pre','post'].forEach(k=>{
    const el = document.getElementById('pct-'+k);
    if(el){ el.textContent = sc[k]+'%'; el.classList.toggle('full', sc[k]>=100); }
  });
}

/* ---------- Practice: thêm Sắp xếp câu + Dictation ---------- */
function renderPracticeHero(){
  const el = document.getElementById('practiceHero');
  if(!el || !state.currentTopic) return;
  const list = practiceList(state.currentTopic);
  const played = list.filter(a=> activityRatio(state.currentTopic, a.id)!==null).length;
  const pct = sectionScores(state.currentTopic).practice;
  el.innerHTML = `
    <div class="pr-ic">${picImg('Video game') || '🎮'}</div>
    <div class="grow"><h3>${played ? (pct>=80 ? 'Phong độ đỉnh cao! 🔥' : 'Luyện thêm để lên điểm nhé!') : 'Sẵn sàng luyện tập chưa?'}</h3>
      <p>${list.length} dạng bài · em đã làm ${played}/${list.length} · Hoàn thành Practice: <b>${pct}%</b></p></div>
    <div class="pr-ring" style="--p:${pct}"><span>${pct}%</span></div>`;
  updateSectionScores();
}
function renderActivityGrid(){
  renderPracticeHero();
  const tid = state.currentTopic;
  const grid = document.getElementById('activityGrid');
  grid.style.display = '';
  const COLORS = Object.assign({}, PR_COLORS, {use:['#FFF0C2','#C9861B'], dictation:['#D8F5E1','#2C8443']});
  grid.innerHTML = practiceList(tid).map(a=>{
    const c = COLORS[a.id] || ['#D8ECFF','#2A8FC8'];
    const r = activityRatio(tid, a.id);
    return `
    <div class="activity-card" data-id="${a.id}" style="--ac:${c[0]};--ac2:${c[1]}">
      ${r!==null ? `<span class="pr-score">${Math.round(r*100)}%</span>` : ''}
      <div class="ic">${a.icon}</div>
      <h3>${a.title}</h3>
      <p>${a.desc}</p>
      <span class="pr-play">${r!==null ? '↻ Làm lại' : '▶ Làm bài'}</span>
    </div>`; }).join('');
  grid.querySelectorAll('.activity-card').forEach(c=> c.addEventListener('click', ()=> launchActivity(c.dataset.id)));
}
function launchActivity(id){
  if(id==='guess') return runGuessWord();
  if(id==='match-def') return runMatchDef();
  if(id==='collocation') return runCollocation();
  if(id==='word-family') return runWordFamily();
  if(id==='error') return runErrorCorrection();
  if(id==='sorting') return runSorting();
  if(id==='use'){ exerciseShell('<div id="useArea"></div>'); return renderUseTask(); }
  if(id==='dictation'){ exerciseShell('<div id="dictArea"></div>'); return renderDictation(); }
}

