/* ===================================================================
   GAME: mỗi unit có một đường chơi (road map), mỗi chặng là một game
   - Nội dung ở js/games-data.js. Một lượt chơi trộn câu hỏi từ các bài m1 và m2.
   - Câu nghe có mốc at thì phát audio gốc (audio/goc), còn lại đọc bằng giọng máy.
   - Kết quả lần đầu được giữ riêng; câu bằng chứng chấm riêng (ev/et).
   - Cảnh 3D ở js/village.js. Máy không chạy được 3D vẫn chơi được phần câu hỏi.
   =================================================================== */
PERSIST_KEYS.push('vg','actual');
const SG = {
  L: {
    1:{t:'Sound & Meaning Match', ic:'🛡️', sc:'battle', c:'#4DB6F0', d:'Quái vật kéo tới cổng làng. Chúng chỉ sợ người nghe đúng từ. Nghe và chọn đúng để đánh lui từng con.'},
    2:{t:'Sound to Word', ic:'📡', sc:'office', npc:'boy', c:'#8E6CEF', d:'Tin nhắn truyền về bằng giọng nói. Em gõ lại từng từ cho đúng chính tả để gửi đi.'},
    3:{t:'Decode the Speech', ic:'🌉', sc:'bridge', c:'#2EB5A5', d:'Mỗi câu nghe rõ là một tấm ván. Bắt cho được những từ nhỏ bị đọc lướt để bắc cầu qua sông.'},
    4:{t:'Paraphrase Matcher', ic:'💌', sc:'houses', c:'#F2994A', d:'Mỗi lá thư là một câu. Nghe rồi mang thư đến đúng căn nhà có câu cùng nghĩa.'},
    5:{t:"What's the Main Idea?", ic:'📰', sc:'office', npc:'boss', c:'#D9A21C', d:'Báo sắp in. Em nghe cả bài rồi chọn ý chính để lên trang nhất.'},
    6:{t:'Prediction Challenge', ic:'🛎️', sc:'office', npc:'granny', c:'#D63A68', d:'Tờ phiếu còn nhiều chỗ trống. Đoán xem chỗ nào cần loại thông tin gì, rồi nghe để điền.'},
    7:{t:'Follow the Speaker', ic:'🧭', sc:'train', c:'#2C8443', d:'Đi theo lời người nói: đúng từng bước, đúng từng chỗ.'},
    8:{t:'Smart Note-taker', ic:'🧺', sc:'baskets', c:'#2A8FC8', d:'Ghi chú rơi lung tung như trái cây. Nghe rồi thả từng ý vào đúng giỏ.'},
    9:{t:'Distractor Detective', ic:'🗝️', sc:'chests', c:'#BB0000', d:'Ba chiếc rương, chỉ một chiếc thật. Người nói hay đổi ý, đừng mở nhầm rương bẫy.'},
    10:{t:'Read the Speaker', ic:'🫖', sc:'talk', npc:'lady', c:'#9B51E0', d:'Người ta không phải lúc nào cũng nói thẳng. Nghe giọng và lời để hiểu họ thật sự nghĩ gì.'},
    11:{t:'Connect the Ideas', ic:'⚙️', sc:'gears', c:'#3D9BC2', d:'Mỗi ý là một cánh quạt. Đặt đúng vai trò thì cối xay mới quay.'},
    12:{t:'Prove Your Answer', ic:'⚖️', sc:'court', c:'#6A48CC', d:'Trước toà, nói thôi chưa đủ. Chọn câu trả lời rồi đưa ra câu chứng minh.'}
  },
  R: {
    1:{t:'Word Vault', ic:'🛡️', sc:'battle', c:'#4DB6F0', d:'Quái vật kéo tới cổng làng. Mỗi từ em nhớ đúng là một đòn đánh.'},
    2:{t:'Context Detective', ic:'🏮', sc:'lantern', c:'#2EB5A5', d:'Một từ lạ giữa phố tối. Đoán nghĩa, tìm manh mối, và mỗi lần đúng một ngọn đèn sẽ sáng.'},
    3:{t:'Sentence X-Ray', ic:'🚂', sc:'train', c:'#8E6CEF', d:'Câu dài như đoàn tàu. Nhận ra vai trò của từng phần để nối toa cho đúng.'},
    4:{t:'Meaning Matcher', ic:'💌', sc:'houses', c:'#F2994A', d:'Mỗi lá thư là một câu. Mang thư đến căn nhà có câu cùng nghĩa.'},
    5:{t:'Information Locator', ic:'⛏️', sc:'dig', c:'#2C8443', d:'Kho báu nằm ngay trong bài đọc. Tìm đúng câu chứa thông tin rồi đào.'},
    6:{t:'Heading Architect', ic:'🏗️', sc:'tower', c:'#D9A21C', d:'Mỗi đoạn văn là một tầng nhà. Chọn đúng tiêu đề thì tầng mới đứng vững.'},
    7:{t:'Text to Map', ic:'🛠️', sc:'train', c:'#2A8FC8', d:'Lắp lại quy trình trong bài theo đúng trình tự, bước này nối bước kia.'},
    8:{t:'Claim Lab', ic:'🧪', sc:'cauldron', c:'#BB0000', d:'Ba chiếc vạc: đúng, sai và bài không nói tới. Đổ mỗi nhận định vào đúng vạc.'},
    9:{t:"Author's Voice", ic:'🫖', sc:'talk', npc:'old', c:'#9B51E0', d:'Tác giả bài báo ngồi ngay trước mặt. Em có hiểu đúng điều họ nghĩ không?'},
    10:{t:'Argument Mapper', ic:'⚙️', sc:'gears', c:'#3D9BC2', d:'Mỗi ý là một cánh quạt. Đặt đúng vai trò thì lập luận mới chạy.'},
    11:{t:'Evidence Court', ic:'⚖️', sc:'court', c:'#6A48CC', d:'Trước toà, nói thôi chưa đủ. Chọn câu trả lời rồi chỉ ra câu chứng minh trong bài.'},
    12:{t:'Summary Auditor', ic:'🖊️', sc:'office', npc:'boss', c:'#D63A68', d:'Bản tóm tắt sắp lên báo nhưng có chỗ sai. Em soát và sửa trước giờ in.'}
  }
};
SG.L.T = SG.R.T = {t:'Real Talk', ic:'💬', sc:'talk', c:'#E0567A', d:'Có người cần em giúp ngay. Dùng điều em vừa học để trả lời cho đúng ý và lịch sự.'};
const SG_AR = {   // game chơi nhanh
  dash:{ic:'🏃', d:'Chạy vào đúng nghĩa của từ trước khi hết đường.'}, race:{ic:'🚤', d:'Trả lời đúng để thuyền vượt đá và về nhất.'}, memory:{ic:'🧩', d:'Lật thẻ, ghép từ với nghĩa.'}, bee:{ic:'🐝', d:'Nghe và viết đúng chính tả để lấy mật.'},
  meteor:{ic:'☄️', d:'Gõ từ thật nhanh để bắn hạ thiên thạch.'}, whack:{ic:'🔨', d:'Chuột đồng phá vườn. Đập trúng con mang từ đúng.'}, show:{ic:'🎤', d:'Đố vui trên sân khấu làng, có trợ giúp 50:50.'}, arena:{ic:'⚔️', d:'Chọn tướng và hạ trùm bằng từ vựng.'}
};
const SG_EV = {L:['10','12'], R:['8','9','11']};      // game hỏi thêm câu bằng chứng
let SGX = null;                                       // lượt chơi hiện tại
const sgS = tid=> tid.replace('PRE-','')[0];
const sgAll = tid=> window.EX_GAMES[tid.replace('PRE-','')] || {m1:{g:{},s:[]}, m2:{g:{},s:[]}};
const sgU = (tid,m)=> sgAll(tid)['m'+(m||1)];
function sgList(tid){ const a = sgS(tid)==='L' ? ['1','2','3','4'] : ['1','2','3','4']; const U = sgAll(tid); return a.concat(Object.keys(U.m1.g).filter(x=>+x>4).sort((x,y)=>x-y), U.m1.talk?['T']:[]); }
function sgRec(tid, id){ return ((state.skillGames||{})[tid]||{})[id] || null; }
function sgRatio(tid){ const L = sgList(tid); return L.length ? L.filter(id=>sgRec(tid,id)).length/L.length : 0; }
function sgPct(r){ return r && r.tot ? Math.round(r.sc/r.tot*100) : 0; }
const sgStarOf = p=> p>=90?3:p>=70?2:p>=40?1:0;
function sgReport(tid){
  const L = sgList(tid).filter(id=>sgRec(tid,id)); if(!L.length) return '';
  return `${L.length}/${sgList(tid).length} game (${L.map(id=>`${SG[sgS(tid)][id].t} ${sgPct(sgRec(tid,id).first)}%`).join(', ')})`;
}
const vgS = ()=>{ const s = state.vg = state.vg||{}; s.coins = s.coins||0; s.own = s.own||[]; s.decos = s.decos||[]; return s; };

/* ---------- trộn, phím, chữ ---------- */
const sgEl = id=> document.getElementById(id);
function sgOpts(o, w){ return shuffle(o.map((t,i)=>({t, ok:i===0, w:(w||[])[i]||''}))); }
function sgNorm(s){ return tkNorm(ivyNum(String(s||''))); }

/* ---------- giọng đọc và audio gốc ---------- */
const TTS = {v:null, on:false, tok:0, au:null};
function ttsVoices(){
  if(!('speechSynthesis' in window)) return [];
  const all = speechSynthesis.getVoices().filter(v=>/^en/i.test(v.lang)), gb = all.filter(v=>/en[-_]GB/i.test(v.lang)), ok = gb.concat(all.filter(v=>!gb.includes(v)));
  const fe = v=> /female|amy|emma|libby|sonia|hazel|susan|kate|serena|martha|samantha|zira|aria|jenny/i.test(v.name), a = ok.find(fe) || ok[0], b = ok.find(v=>v!==a && !fe(v)) || ok.find(v=>v!==a) || a;
  return [a, b];
}
try{ speechSynthesis.getVoices(); }catch(e){}
function ttsStop(){ TTS.tok++; TTS.on = false; try{ speechSynthesis.cancel(); }catch(e){} if(TTS.au){ try{ TTS.au.pause(); }catch(e){} } }
/* phát lần lượt các câu: câu có mốc thời gian thì phát audio gốc, còn lại đọc bằng giọng máy */
function ttsPlay(lines, o){
  o = o||{}; ttsStop(); const tok = TTS.tok, V = ttsVoices(); TTS.on = true; let i = 0;
  const fin = ok=>{ TTS.on = false; if(o.end) o.end(ok); };
  const next = ()=>{
    if(tok!==TTS.tok) return; if(i>=lines.length) return fin(true);
    const L = lines[i]; if(o.line) o.line(i); i++;
    if(L.at && L.au){
      const A = TTS.au = TTS.au || new Audio(), end = L.at[1]; if(A.dataset.f!==L.au){ A.dataset.f = L.au; A.src = L.au; A.preload = 'auto'; } A.playbackRate = o.rate && o.rate<.8 ? .8 : 1;
      const go = ()=>{ if(tok!==TTS.tok) return; const sk = A.seekable;
        /* máy chủ không cho tua: tải cả file về rồi phát */
        if(L.at[0]>.5 && !(sk.length && sk.end(sk.length-1)>=L.at[0]) && !A.src.startsWith('blob:')){ fetch(L.au).then(r=>r.blob()).then(q=>{ if(tok!==TTS.tok) return; A.onloadedmetadata = ()=>{ A.onloadedmetadata = null; go(); }; A.src = URL.createObjectURL(q); A.dataset.f = L.au; A.load(); }).catch(()=>{ if(tok===TTS.tok) say(L); }); return; }
        let done = false; const stop = ()=>{ if(done) return; done = true; clearInterval(t); A.removeEventListener('ended',stop); if(tok!==TTS.tok) return; const n = lines[i]; if(!(n && n.at && Math.abs(n.at[0]-end)<.35)) A.pause(); next(); }; if(A.paused || Math.abs(A.currentTime-L.at[0])>.5) A.currentTime = L.at[0]; const t = setInterval(()=>{ if(tok!==TTS.tok){ clearInterval(t); return; } if(A.currentTime>=end-.03) stop(); }, 40); A.addEventListener('ended',stop); const p = A.play(); if(p && p.catch) p.catch(()=>{ clearInterval(t); done = true; if(tok===TTS.tok) say(L); }); };
      if(A.readyState>=1) go(); else { let k = 0; A.onloadedmetadata = ()=>{ if(!k){ k = 1; go(); } }; A.onerror = ()=>{ if(!k && tok===TTS.tok){ k = 1; say(L); } }; A.load(); } return;
    }
    say(L);
  };
  const say = L=>{
    if(!('speechSynthesis' in window)) return fin(false);
    const u = new SpeechSynthesisUtterance(L.t), b = L.v==='B'; u.lang = 'en-GB'; const v = V[b?1:0]; if(v) u.voice = v; u.rate = o.rate || .95; if(b && V[0]===V[1]) u.pitch = .75; if(L.v==='C') u.pitch = 1.3;
    let done = false; const go = ()=>{ if(done) return; done = true; clearTimeout(t); setTimeout(next, 240); }, t = setTimeout(go, 3000 + L.t.length*140/u.rate); u.onend = go; u.onerror = go; speechSynthesis.speak(u);
  };
  setTimeout(next, 40);
}
function sgStop(){ ttsStop(); if(SGX) clearInterval(SGX.tm); if(Village.ok && Village.V.r && !(sgEl('panel-game')||{classList:{contains:()=>0}}).classList.contains('active')) vgLeave(); }
const sgSaySrc = l=> l.at ? `<button type="button" class="say-btn" data-clip="${l.au},${l.at[0]},${l.at[1]}" title="Nghe lại">🔊</button>` : sayBtn(l.t);
document.addEventListener('click', e=>{ const b = e.target.closest && e.target.closest('[data-clip]'); if(!b) return; e.preventDefault(); e.stopPropagation(); const [au,a,z] = b.dataset.clip.split(','); ttsPlay([{t:'',au,at:[+a,+z]}]); }, true);
function sgLines(U){ return U.s.map(s=> s.at ? Object.assign({au:U.au}, s) : s); }

/* =================== ĐƯỜNG CHƠI (road map) =================== */
const VG = {phone:()=> window.innerWidth<760};
/* thứ tự các chặng trên đường; id có trong unit mới hiện */
const RM_ORDER = {
  L:['a:memory','1','a:dash','a:whack','a:race','a:bee','2','a:meteor','G','a:show','a:arena','3','4','5','6','7','8','9','10','11','12','T'],
  R:['a:memory','1','a:dash','a:whack','a:race','a:bee','a:meteor','G','a:show','a:arena','2','3','4','5','6','7','8','9','10','11','12','T']
};
const RM_COL = ['#3FA4E8','#6F7FB5','#EC6699','#2F9E54','#8CBF2C','#E3A233','#1F6FD0','#8E5BD6','#E0603A','#1FA39A'];
function vgStations(tid){ const S = sgS(tid), have = sgList(tid); return RM_ORDER[S].filter(id=> id==='G' || id.startsWith('a:') || have.includes(id)).map(id=>({id})); }
function vgInfo(id){ const tid = state.currentTopic, S = sgS(tid);
  if(id==='G') return {t:'Vườn từ', ic:'🌱', d:'Mỗi từ là một cái cây. Trả lời đúng là tưới nước, cây lớn dần đến khi nở hoa.', st:(vgS().gd||{})[tid], im:'garden'};
  if(id.startsWith('a:')){ const k = id.slice(2), m = AR_MODES.find(x=>x.id===k), a = SG_AR[k]; return {t:m.title, ic:a.ic, d:a.d, st:((state.gameBest||{})[tid]||{})[k], ar:k, im:'a-'+k}; }
  const g = SG[S][id], r = sgRec(tid,id); return Object.assign({}, g, {st: r ? sgStarOf(sgPct(r.best)) : undefined, r, im:S+id}); }
const vgStars = n=> n==null ? '' : `<span class="vg-st" aria-label="${n} sao">${[1,2,3].map(i=>`<i class="${i<=n?'on':''}">★</i>`).join('')}</span>`;
function vgNext(){ return vgStations(state.currentTopic).find(s=> vgInfo(s.id).st==null); }
showGame = function(){
  const tid = state.currentTopic, root = sgEl('gameRoot'); if(!root || !tid) return;
  arStop(); ttsStop(); if(SGX) clearInterval(SGX.tm); SGX = null; if(sgEl('arcadeRoot')) sgEl('arcadeRoot').innerHTML = '';
  if(Village.ok) Village.unmount(); document.body.classList.remove('vg-lock');
  root.innerHTML = `<div class="rm" id="vg"><div class="rm-top" id="vgHud"></div><div class="rm-map" id="rmMap"></div><div class="vg-sheet" id="vgSheet" hidden></div></div>`;
  vgHud(); rmDraw();
};
function rmDraw(){
  const M = sgEl('rmMap'); if(!M) return; const W = M.clientWidth || 900, L = vgStations(state.currentTopic), nx = vgNext(), ph = W<620;
  const per = W<620?2:W<860?3:W<1080?4:5, D = ph?104:124, mx = ph?W*.25:D/2+70, rowH = ph?204:236, top = D/2+36, wave = ph?14:26;
  const P = L.map((s,i)=>{ const r = Math.floor(i/per), k = i%per, c = r%2 ? per-1-k : k; return {id:s.id, r, x: mx + (W-2*mx)*c/(per-1), y: top + r*rowH + (c%2? wave : -wave) + wave}; });
  const H = P[P.length-1].y + D/2 + 84;
  /* con đường: qua tâm từng chặng, cuối hàng vòng xuống */
  const pts = [[Math.max(26, P[0].x-D*.95), P[0].y+6]]; P.forEach((p,i)=>{ pts.push([p.x,p.y]); const q = P[i+1]; if(q && q.r!==p.r){ const s = p.r%2?-1:1, bx = p.x + s*Math.min(mx-30, ph?W*.17:92); pts.push([bx,(p.y+q.y)/2]); } });
  const e = P[P.length-1], es = e.r%2?-1:1, room = es>0 ? W-e.x : e.x, fx = room>D*1.15 ? e.x+es*D*.95 : null; if(fx) pts.push([fx,e.y+8]);
  let d = `M${pts[0]}`; for(let i=0;i<pts.length-1;i++){ const a = pts[i-1]||pts[i], b = pts[i], c = pts[i+1], g = pts[i+2]||c, t = .17; d += `C${(b[0]+(c[0]-a[0])*t).toFixed(1)},${(b[1]+(c[1]-a[1])*t).toFixed(1)} ${(c[0]-(g[0]-b[0])*t).toFixed(1)},${(c[1]-(g[1]-b[1])*t).toFixed(1)} ${c[0].toFixed(1)},${c[1].toFixed(1)}`; }
  /* cỏ cây rải ở chỗ trống */
  let sd = 7; const rnd = ()=> (sd = (sd*16807)%2147483647)/2147483647, far = (x,y,r)=> pts.every((p,i)=>{ const q = pts[i+1]||p; return [0,.25,.5,.75,1].every(t=> Math.hypot(p[0]+(q[0]-p[0])*t-x, p[1]+(q[1]-p[1])*t-y)>r); }) && P.every(p=> Math.abs(p.x-x)>D*.62 || y<p.y-D*.6 || y>p.y+D*.5+66);
  let gr = '', de = ''; for(let i=0;i<W*H/7500;i++){ const x = 12+rnd()*(W-24), y = 12+rnd()*(H-24); if(far(x,y,34)) gr += `<path d="M${x-5},${y-9}l3,9M${x},${y-11}v11M${x+5},${y-9}l-3,9" stroke="${rnd()<.5?'#9CCB74':'#B9DA9A'}"/>`; }
  const DE = ['tree','house','pine','sunflower','tent','tree','hut','pine'], put = []; for(let i=0;i<260 && put.length<(ph?7:13);i++){ const x = 34+rnd()*(W-68), y = 40+rnd()*(H-70); if(far(x,y-12,ph?46:58) && Math.hypot((fx||e.x+D*.62)+10-x,e.y-50-y)>85 && P.every(p=> Math.hypot(p.x-x,p.y+18-y)>D*.5+52) && put.every(q=> Math.hypot(q[0]-x,q[1]-y)>(ph?120:150))){ const k = DE[put.length%DE.length]; put.push([x,y]); de += `<img class="rm-de" src="img/game/d-${k}.webp" alt="" style="left:${x}px;top:${y}px">`; } }
  const flag = `<div class="rm-flag" style="left:${fx||e.x+D*.62}px;top:${e.y-(fx?46:D*.72)}px" aria-hidden="true"></div>`;
  M.style.height = H+'px';
  M.innerHTML = `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" aria-hidden="true"><g fill="none" stroke-width="2.4" stroke-linecap="round">${gr}</g><path d="${d}" fill="none" stroke="#AFA3D0" stroke-width="${ph?37:47}" stroke-linecap="round" transform="translate(0 4)"/><path d="${d}" fill="none" stroke="#C6BDE2" stroke-width="${ph?37:47}" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#fff" stroke-width="4.5" stroke-dasharray="15 15" stroke-linecap="round"/></svg>${de}${flag}${P.map((p,i)=>{ const f = vgInfo(p.id), now = nx && nx.id===p.id; return `<button class="rm-n ${f.st!=null?'done':''} ${now?'now':''}" data-id="${p.id}" style="left:${p.x}px;top:${p.y}px;--c:${RM_COL[i%RM_COL.length]};--d:${D}px"><span class="rm-c"><img src="img/game/${f.im}.webp" alt="" loading="lazy"></span><b class="rm-no">${i+1}</b><span class="rm-t">${f.t}</span>${f.st!=null?vgStars(f.st):now?'<em>Chơi thôi!</em>':''}</button>`; }).join('')}`;
  M.querySelectorAll('.rm-n').forEach(b=> b.onclick = ()=>{ sfx('tap'); vgIntro(b.dataset.id); }); M.dataset.w = W;
}
addEventListener('resize', ()=>{ const M = sgEl('rmMap'); if(M && M.clientWidth && Math.abs(M.clientWidth-M.dataset.w)>8) rmDraw(); });
/* khung của một game: cảnh 3D + bảng câu hỏi */
function vgShell(){
  sgEl('gameRoot').innerHTML = `<div class="vg" id="vg"><div class="vg-3d" id="vg3d"><div class="vg-lay" id="vgLay"></div></div>
    <div class="vg-hud" id="vgHud"></div><div class="vg-pass" id="vgPass" hidden></div><div class="vg-q" id="vgQ" hidden></div><div class="vg-sheet" id="vgSheet" hidden></div></div>`;
  if(VG.phone()) vgFull(true); else sgEl('vg').scrollIntoView({block:'nearest'});
  vgMount();
}
function vgLeave(){ if(Village.ok) Village.unmount(); document.body.classList.remove('vg-lock'); const v = sgEl('vg'); if(v) v.classList.remove('full'); }
function vgFull(on){ const v = sgEl('vg'); if(!v) return; v.classList.toggle('full', on); document.body.classList.toggle('vg-lock', on); vgHud(); }
function vgGrow(w){ const k = arKey(w), e = (state.srs||{})[k], h = (state.learnHits||{})[k]||0; if(!e && !h && !(state.wordStars||{})[k]) return 0; return Math.min(4, Math.max(1, (e?e.box:0), Math.min(3,h))); }
function vgDue(w){ const e = (state.srs||{})[arKey(w)]; return !!(e && e.due && e.due<=Date.now()); }
function vgHeroDef(){ const d = HERO_DEFS[avatarId()], st = {spiky:'spiky',swept:'swept',bob:'bob',ponytail:'ponytail',long:'long',short:'short'}[d.style]||'short', wp = {sword:'sword',daggers:'sword',spear:'sword',bow:'bow',orb:'orb',shield:'shield'}[d.weapon]; return {skin:d.skin, hair:d.hair, outfit:d.outfitL||d.outfit, trim:d.trim, style:st, weapon:wp, wc:d.wc, hat:vgS().hat||''}; }
function vgMount(){
  const none = ()=>'', s = vgS();
  if(!Village.ok || !Village.mount(sgEl('vg3d'), {layer:sgEl('vgLay'), phone:VG.phone(), hero:vgHeroDef, pet:s.pet, decos:[], animals:[], stations:[], words:[], label:none, gardenLabel:none, onStation:none, onGarden:none, onPen:none})) sgEl('vg3d').innerHTML = '<div class="vg-lay" id="vgLay"></div><div class="vg-flat"></div>';
}
function vgHud(){
  const h = sgEl('vgHud'); if(!h) return; const s = vgS(), road = !!sgEl('rmMap'), me = `<div class="vg-me"><span class="vg-av">${charSvg(avatarId())}</span><div><b>Cấp ${state.level||1}</b><i><u style="width:${sgEl('xpMiniFill')?sgEl('xpMiniFill').style.width||'0%':'0%'}"></u></i></div></div><span class="vg-coin" id="vgCoin">🪙 <b>${s.coins}</b></span>`;
  if(road){ const L = vgStations(state.currentTopic).map(x=>vgInfo(x.id).st), n = L.filter(x=>x!=null).length;
    h.innerHTML = `${me}<span class="vg-coin" title="Số sao của unit">⭐ <b>${L.reduce((a,x)=>a+(x||0),0)}/${L.length*3}</b></span><span class="vg-coin">🏁 <b>${n}/${L.length}</b></span><span class="grow"></span>${[['quest','📜','Nhiệm vụ',vgQuest],['shop','🛒','Cửa hàng',vgShop],['hero','🎒','Nhân vật',vgHero]].map(x=>`<button class="rm-b" data-p="${x[0]}"><i>${x[1]}</i>${x[2]}</button>`).join('')}`;
    h.querySelectorAll('[data-p]').forEach(b=> b.onclick = ()=>{ sfx('tap'); ({quest:vgQuest, shop:vgShop, hero:vgHero})[b.dataset.p](); }); return; }
  const full = sgEl('vg').classList.contains('full');
  h.innerHTML = `${me}<span class="grow"></span>${VG.phone()?'':`<button class="vg-ib" id="vgFs" aria-label="${full?'Thu nhỏ':'Toàn màn hình'}">${full?'↙':'⛶'}</button>`}<button class="vg-ib quit" id="vgOut">✕ Thoát</button>`;
  if(sgEl('vgFs')) sgEl('vgFs').onclick = ()=> vgFull(!full); sgEl('vgOut').onclick = vgHome;
}
function vgCoins(n){ const s = vgS(); s.coins += n; const c = sgEl('vgCoin'); if(c){ c.querySelector('b').textContent = s.coins; c.classList.remove('up'); void c.offsetWidth; c.classList.add('up'); } }
/* về lại đường chơi, đưa chặng vừa chơi vào giữa màn hình */
function vgHome(){ const id = SGX && SGX.id; showGame(); const b = id && document.querySelector(`.rm-n[data-id="${id}"]`); if(b) b.scrollIntoView({block:'center'}); }

/* ---------- bảng nổi ---------- */
function vgSheet(title, html, cls){ const s = sgEl('vgSheet'); s.hidden = false; s.className = 'vg-sheet '+(cls||''); s.innerHTML = `<div class="vg-card" role="dialog" aria-label="${title.replace(/<[^>]+>/g,'')}"><header><h3>${title}</h3><button class="vg-x" data-close aria-label="Đóng">✕</button></header><div class="vg-cb">${html}</div></div>`; s.onclick = e=>{ if((e.target===s && !s.dataset.ar) || e.target.closest('[data-close]')) vgClose(); }; return s; }
function vgClose(){ const s = sgEl('vgSheet'); if(!s || s.hidden) return; const ar = s.dataset.ar; if(ar){ delete s.dataset.ar; arStop(); try{ speechSynthesis.cancel(); }catch(e){} } s.hidden = true; s.innerHTML = ''; if(ar && sgEl('rmMap')){ vgHud(); rmDraw(); } }
function vgToast(t){ const d = document.createElement('div'); d.className = 'vg-toast'; d.innerHTML = t; const v = sgEl('vg'); if(!v) return; v.appendChild(d); setTimeout(()=> d.remove(), 3200); }
const VG_Q = [['play','Chơi 3 game',3,20],['ok','Trả lời đúng 25 câu',25,20],['water','Tưới Vườn từ 1 lần',1,15]];
function vgDay(k,n){ const s = vgS(), d = localDateStr(); if(!s.day || s.day.d!==d) s.day = {d}; if(k){ const q = VG_Q.find(x=>x[0]===k), b = s.day[k]||0; s.day[k] = b+n; if(b<q[2] && b+n>=q[2]){ vgCoins(q[3]); vgToast(`Xong nhiệm vụ hôm nay: ${q[1]} · +${q[3]} xu 🪙`); } } return s.day; }
function vgQuest(){ const D = vgDay();
  vgSheet('📜 Nhiệm vụ hôm nay', `<div class="vg-day">${VG_Q.map(q=>{ const v = Math.min(q[2],D[q[0]]||0); return `<div class="${v>=q[2]?'ok':''}"><b>${q[1]}</b><i><u style="width:${v/q[2]*100}%"></u></i><span>${v>=q[2]?'✓ Đã nhận':`${v}/${q[2]}`} · ${q[3]} xu</span></div>`; }).join('')}</div>`); }
const VG_SHOP = [['pet','cat','Mèo','🐱',60],['pet','dog','Cún','🐶',80],['pet','rabbit','Thỏ','🐰',100],['pet','fox','Cáo','🦊',150],['pet','panda','Gấu trúc','🐼',220],['pet','unicorn','Kỳ lân','🦄',400],
  ['hat','straw','Mũ rơm','👒',30],['hat','cap','Mũ lưỡi trai','🧢',40],['hat','flower','Vòng hoa','🌸',60],['hat','wizard','Mũ phù thuỷ','🧙',90],['hat','crown','Vương miện','👑',220]];
function vgShop(){
  const s = vgS(), N = {pet:'Thú cưng đi theo em', hat:'Mũ'};
  const S = vgSheet(`🛒 Cửa hàng <span class="vg-coin">🪙 <b>${s.coins}</b></span>`, Object.keys(N).map(g=>`<p class="vg-sub">${N[g]}</p><div class="vg-shop">${VG_SHOP.filter(x=>x[0]===g).map(x=>{ const k = x[0]+':'+x[1], own = s.own.includes(k), on = s[g]===x[1]; return `<button data-k="${k}" class="${own?'own':''} ${on?'on':''}" ${!own&&s.coins<x[4]?'aria-disabled="true"':''}><i>${x[3]}</i><b>${x[2]}</b><span>${own?(on?'Đang dùng':'Dùng'):`🪙 ${x[4]}`}</span></button>`; }).join('')}</div>`).join(''));
  S.querySelectorAll('[data-k]').forEach(b=> b.onclick = ()=>{ const [g,k] = b.dataset.k.split(':'), x = VG_SHOP.find(q=>q[0]===g&&q[1]===k), own = s.own.includes(b.dataset.k);
    if(!own){ if(s.coins<x[4]){ sfx('bad'); vgToast(`Em cần thêm ${x[4]-s.coins} xu nữa. Chơi thêm một game nhé!`); return; } vgCoins(-x[4]); s.own.push(b.dataset.k); sfx('win'); }
    s[g] = own && s[g]===k ? '' : k; saveProgress(); vgHud(); vgShop(); });
}
function vgHero(){ const S = vgSheet('🎒 Nhân vật của em', `<div class="ar-pick vg-pick">${AR_CHARS.map(c=>`<button data-c="${c.id}" class="${c.id===avatarId()?'sel':''}">${charSvg(c.id)}${c.name}<small class="role">${c.role}</small></button>`).join('')}</div><p class="vg-sub">Mũ và thú cưng mua ở 🛒 Cửa hàng.</p>`); S.querySelectorAll('[data-c]').forEach(b=> b.onclick = ()=>{ state.avatar = b.dataset.c; saveProgress(); sfx('coin'); vgHud(); vgHero(); }); }

/* ---------- thẻ giới thiệu trước khi chơi ---------- */
function vgIntro(id){
  const f = vgInfo(id), L = sgS(state.currentTopic)==='L', pic = `<div class="rm-hero"><img src="img/game/${f.im}.webp" alt=""></div>`;
  if(id==='G') return vgGardenIntro(pic);
  const noTts = !f.ar && L && !('speechSynthesis' in window);
  const S = vgSheet(f.t, `${pic}<p>${f.d}</p>${f.st!=null?`<p>${vgStars(f.st)}</p>`:''}${noTts?'<p class="rt-bad">Trình duyệt này không đọc được thành tiếng. Em mở bằng Chrome, Edge hoặc Safari nhé.</p>':''}
    <div class="vg-go"><button class="ar-btn big" data-c="0">▶ Chơi</button>${f.ar?'':'<button class="ar-btn ghost" data-c="1">🎯 Thử thách</button>'}</div>${f.ar?'':`<p class="mut">Thử thách: không có gợi ý${L?', mỗi bài nghe tối đa 2 lần':''}, xu nhân đôi.</p>`}`);
  S.querySelectorAll('[data-c]').forEach(b=> b.onclick = ()=> f.ar ? vgArcade(f.ar) : sgStart(id, b.dataset.c==='1'?'check':'practice'));
}
function vgArcade(k){
  const s = vgSheet((AR_MODES.find(x=>x.id===k)||{}).title, `<div class="ar-wrap"><div class="ar-panel" id="arPanel"><div id="arStage"></div></div></div>`, 'wide'); s.dataset.ar = 1; AR.group = 'game'; startArMode(k);
}
(function(){ const _l = showLevelUp; showLevelUp = function(){ if(sgEl('vg') && sgEl('panel-game').classList.contains('active')) return vgToast(`🎉 Lên cấp ${state.level}!`); return _l.apply(this,arguments); };
  const _f = arFinish; arFinish = function(game, correct, total, miss, opts){ _f(game, correct, total, miss, opts); const b = ((state.gameBest||{})[state.currentTopic]||{})[game]||0, c = correct*2+b*3; if(AR.group==='game' && sgEl('vgSheet')){ vgCoins(c); vgDay('play',1); vgDay('ok',correct); const o = sgEl('arOther'), p = document.querySelector('#arStage .ar-result p'); if(p) p.insertAdjacentHTML('beforeend', ` · +${c} xu 🪙`); if(o){ o.textContent = 'Về đường chơi'; o.onclick = vgClose; } saveProgress(); } };
  const _s = startArMode; startArMode = function(m){ const g = (AR_MODES.find(x=>x.id===m)||{}).group; if(AR.group==='game' && g==='game' && !sgEl('arStage')){ if(!sgEl('vg')) return; return vgArcade(m); } return _s(m); }; })();

/* =================== MỘT LƯỢT CHƠI =================== */
function sgStart(id, mode){
  const tid = state.currentTopic, S = sgS(tid); if(SGX) clearInterval(SGX.tm);
  ttsStop(); vgClose(); if(!sgEl('vg3d')) vgShell();
  const X = SGX = {tid, id, S, U:{s:[]}, L:[], Us:[], mode, i:0, res:[], hints:0, combo:0, best:0, done:false, lis:0, g: id==='G' ? {t:'Vườn từ', ic:'🌱', sc:'garden', c:'#3FAE5A'} : SG[S][id]};
  X.full = +id>4; X.beats = sgMix(X);
  if(Village.ok) Village.V.onPick = i=>{ const b = document.querySelector(`#vgQ [data-v="${i}"]`); if(b) b.click(); };
  if(Village.ok) Village.V.hh = .035; sgPassHide(); sgScene(id==='7' ? X.beats.filter(b=>b.U===X.beats[0].U) : X.beats); vgHud(); sgStep();
}
function sgScene(B){
  const X = SGX, id = X.id, U = (B[0]||{}).U||X.U, so = {n:B.filter(b=>!b.free).length, npc:X.g.npc}; let sc = X.g.sc;
  const mp = (U.g && id==='7') ? (U.g['7']||[]).find(x=>x.k==='map') : null; if(mp){ sc = 'route'; so.map = SG_MAPS[mp.m||'fernhill']; }
  if(id==='T') so.npc = vgNpc(sgAll(X.tid).m1.talk.n); if(id==='G') so.g = X.words.map(vgGrow);
  X.sc = Village.ok && Village.V.r ? Village.play(sc, so) : {good(){},bad(){},end(){}};
}
/* sang bài nghe hoặc bài đọc khác trong cùng một game */
function sgTurn(b){
  const X = SGX, was = X.U; X.U = b.U; X.L = sgLines(b.U); X.lis = 0; X.heard = 0; ttsStop();
  if(X.S==='R') sgPassShow(true); if(X.id==='7' && was.g) sgScene(X.beats.filter(z=>z.U===b.U));
}
/* báo cho cảnh 3D biết bảng câu hỏi cao bao nhiêu */
function vgFit(){ const q = sgEl('vgQ'), v = sgEl('vg'); if(Village.ok && q && v && !q.hidden) Village.V.qh = Math.min(.68, (q.offsetHeight+12)/v.clientHeight); }
const vgNpc = n=> /Bà|Cô/.test(n)?'granny':/Trưởng|Ông|Bác|Tổng|Giám/.test(n)?'old':/Bé/.test(n)?'kid':/Lan|My/.test(n)?'girl':/Huy|Chú/.test(n)?'boy':'lady';
/* bài đọc nằm ở bảng bên cạnh; điện thoại thì mở bằng nút */
function sgParas(U){ const P = []; U.s.forEach((s,i)=>{ if(s.p || !P.length) P.push([]); P[P.length-1].push(i); }); return P; }
function sgPassShow(first){
  const U = SGX.U, lab = SGX.id==='6', p = sgEl('vgPass'); p.hidden = false;
  if(first) p.innerHTML = `<header><h4>${escHtml(U.title)}</h4><button class="vg-ib" id="psX" aria-label="Đóng bài đọc">✕</button></header>${sgParas(U).map((q,k)=>`<p data-k="${k}">${lab?`<b class="pl">Đoạn ${k+1}</b> `:''}${q.map(i=>`<span class="sg-s" data-i="${i}">${escHtml(U.s[i].t)}</span>`).join(' ')}</p>`).join('')}`;
  sgEl('vg').classList.add('hasp'); if(sgEl('psX')) sgEl('psX').onclick = ()=> sgEl('vg').classList.remove('openp');
}
function sgPassHide(){ const v = sgEl('vg'); v.classList.remove('hasp','openp'); sgEl('vgPass').hidden = true; sgEl('vgPass').innerHTML = ''; }
function sgScript(U, S){
  if(S==='R') return sgParas(U).map(p=>`<p>${p.map(i=>escHtml(U.s[i].t)).join(' ')}</p>`).join('');
  return sgLines(U).map(s=>`<p>${U.sp.length>1?`<b>${escHtml(U.sp['ABC'.indexOf(s.v)]||'')}:</b> `:''}${escHtml(s.t)} ${sgSaySrc(s)}</p>`).join('');
}
/* thanh nghe: cả bài hoặc một câu */
function sgRadio(b){
  const X = SGX, ck = X.mode==='check';
  if(b.say) return `<div class="vg-rad"><button class="ar-btn" id="rdGo">▶ Nghe</button>${ck?'':'<button class="ar-btn ghost" id="rdSlow">🐢 Chậm</button>'}<small id="rdMsg"></small></div>`;
  if(X.S==='L' && X.full && !b.noAu) return `<div class="vg-rad"><button class="ar-btn" id="rdGo">${TTS.on?'⏹ Dừng':'▶ Nghe bài'}</button>${ck?'':'<label><input type="checkbox" id="rdSl"> Chậm</label>'}<span class="sg-seg" id="rdSeg">${X.L.map((_,i)=> ck?`<i data-i="${i}"></i>`:`<button data-keep data-i="${i}" title="Nghe từ câu ${i+1}">${i+1}</button>`).join('')}</span><small id="rdMsg">${ck?`Đã nghe ${X.lis}/2 lần`:''}</small></div>`;
  return '';
}
function sgRadioBind(b){
  const X = SGX, ck = X.mode==='check', go = sgEl('rdGo'); if(!go) return;
  if(b.say){ b.pl = b.pl||0; const play = slow=>{ if(ck && b.pl>=2) return; b.pl++; if(ck){ sgEl('rdMsg').textContent = `Đã nghe ${b.pl}/2 lần`; go.disabled = b.pl>=2; } ttsPlay([].concat(b.say), {rate: slow?.65:.92}); }; b.play = play; go.onclick = ()=> play(); if(sgEl('rdSlow')) sgEl('rdSlow').onclick = ()=> play(1); return; }
  const seg = i=> document.querySelectorAll('#rdSeg [data-i]').forEach((q,j)=> q.classList.toggle('on', j===i));
  const play = from=>{ if(ck && X.lis>=2) return; if(ck){ X.lis++; } const n = X.sc.npc; if(n) n.st = 'talk'; ttsPlay(X.L.slice(from), {rate: sgEl('rdSl')&&sgEl('rdSl').checked?.75:.95, line:i=> seg(from+i), end:()=>{ if(SGX!==X) return; seg(-1); const g = sgEl('rdGo'); if(g){ g.textContent = '▶ Nghe lại'; g.disabled = ck && X.lis>=2; } X.heard = 1; }}); const g = sgEl('rdGo'); g.textContent = ck?'🔊 Đang phát':'⏹ Dừng'; if(ck){ g.disabled = true; sgEl('rdMsg').textContent = `Đã nghe ${X.lis}/2 lần`; } };
  if(ck && X.lis>=2 && !TTS.on) go.disabled = true; if(ck && TTS.on){ go.disabled = true; go.textContent = '🔊 Đang phát'; }
  go.onclick = ()=>{ if(!ck && TTS.on){ ttsStop(); seg(-1); go.textContent = '▶ Nghe bài'; return; } play(0); }; X.playAll = play;
  if(!ck) document.querySelectorAll('#rdSeg button').forEach(q=> q.onclick = ()=> play(+q.dataset.i));
}
function sgStep(){
  const X = SGX; let b = X.beats[X.i]; while(b && b.skip && b.skip()) b = X.beats[++X.i]; if(!b) return sgFinish(); if(b.U && b.U!==X.U) sgTurn(b);
  clearInterval(X.tm); if(!(X.S==='L' && X.full)) ttsStop();
  const q = sgEl('vgQ'), v = sgEl('vg'); q.hidden = false; v.classList.toggle('openp', !!b.ev && X.S==='R'); q.className = 'vg-q k-'+b.k;
  document.querySelectorAll('#vgPass .sg-s').forEach(s=>{ s.className = 'sg-s'; s.onclick = null; s.removeAttribute('role'); s.tabIndex = -1; }); document.querySelectorAll('#vgPass p').forEach(p=> p.classList.remove('hi'));
  if(b.hi!=null){ const p = document.querySelector(`#vgPass p[data-k="${b.hi}"]`); if(p){ p.classList.add('hi'); p.scrollIntoView({block:'nearest'}); } }
  const real = X.beats.filter(x=>!x.free), at = real.indexOf(b);
  q.innerHTML = `<div class="vg-seg">${real.map((r,j)=>`<i class="${r.r?(r.r.good?'ok':'no'):j===at?'now':''}"></i>`).join('')}</div>${b.t?'<div class="vg-tm"><u id="vgTm"></u></div>':''}
    <div class="vg-qh"><span class="vg-gn">${X.g.ic} ${X.g.t}</span>${X.combo>1?`<span class="vg-cb2">🔥 ${X.combo}</span>`:''}<span class="grow"></span>${X.S==='R'&&X.full?'<button class="vg-mini only-m" id="qPs">📖 Bài đọc</button>':''}${X.mode==='practice'&&b.hint?'<button class="vg-mini" id="qHt">💡 Gợi ý</button>':''}</div>
    ${sgRadio(b)}<div class="vg-qb" id="sgBody">${b.quote?`<blockquote>${b.quote}</blockquote>`:''}<p class="vg-qt">${b.q}</p>${SG_UI[b.k].html(b)}</div><div id="sgFb" aria-live="polite"></div>`;
  if(X.sc.opts && (b.k==='ch') && b.slot!==0) X.sc.opts(b.o.map((_,j)=> b.lab?b.lab[j]:'ABCDEFGH'[j]));
  if(b.npc && Village.ok && Village.V.r && X.sc.npc) Village.bubble(X.sc.npc, escHtml(b.npc), 0, 2.2);
  if(sgEl('qPs')) sgEl('qPs').onclick = ()=> v.classList.toggle('openp'); if(sgEl('qHt')) sgEl('qHt').onclick = ()=>{ X.hints++; sgEl('sgFb').innerHTML = `<p class="hint">💡 ${typeof b.hint==='function'?b.hint():b.hint}</p>`; sgEl('qHt').disabled = true; };
  vgFit(); sgRadioBind(b); SG_UI[b.k].bind(b, r=> sgJudge(b, r));
  if(b.say && b.auto!==0) setTimeout(()=>{ if(SGX===X && X.beats[X.i]===b && b.play && !b.r) b.play(); }, 420);
  if(b.t){ let left = b.t; const u = sgEl('vgTm'); X.tm = setInterval(()=>{ if(document.hidden) return; left -= .1; u.style.width = Math.max(0,left/b.t*100)+'%'; if(left<=0){ clearInterval(X.tm); if(!b.r) sgJudge(b, {sc:0, tot:1, mine:'(hết giờ)', v:null}); } }, 100); }
}
/* chấm một nhịp: r = {sc, tot, mine, right, v} */
function sgJudge(b, r){
  const X = SGX; if(!X || b.r) return; clearInterval(X.tm);
  if(b.free){ b.r = r; X.i++; return sgStep(); }
  r.good = r.sc===r.tot; r.q = b.rq || b.q; r.why = [r.w||'', b.why||''].filter(Boolean).join(' '); r.ev = b.ev && b.sco!==1; b.r = r;
  if(b.words) b.words.forEach(w=> learnCredit(w, r.good, 'game'));
  X.combo = r.good ? X.combo+1 : 0; X.best = Math.max(X.best, X.combo);
  if(r.good){ sfx(X.combo>=3?'coin':'good'); X.sc.good(X.combo, r.v); vgCoins(X.mode==='check'?2:1); X.earn = (X.earn||0)+(X.mode==='check'?2:1); vgDay('ok',1); } else { sfx('bad'); X.sc.bad(r.v); }
  SG_UI[b.k].lock(b, r); const body = sgEl('sgBody'); body.querySelectorAll('button:not([data-say]):not([data-clip]),input').forEach(z=> z.disabled = true); if(sgEl('qHt')) sgEl('qHt').remove();
  const last = !X.beats.slice(X.i+1).some(z=>!(z.skip&&z.skip()));
  sgEl('sgFb').innerHTML = `<div class="fb ${r.good?'ok':r.sc?'half':'no'}"><div><b>${r.good?(X.combo>=3?`Tuyệt! ${X.combo} câu liên tiếp`:'Đúng rồi!'):r.sc?`Đúng ${r.sc}/${r.tot}`:'Chưa đúng'}</b>${!r.good&&r.right?` Đáp án: <b class="in">${r.right}</b>`:''}${X.mode==='practice'&&r.why?`<div>${r.why}</div>`:''}</div><button class="ar-btn big" id="sgOk">${last?'Xem kết quả':'Tiếp →'}</button></div>`;
  const n = sgEl('sgOk'); n.onclick = ()=>{ if(SGX!==X) return; X.i++; sgStep(); }; n.focus({preventScroll:true}); sgEl('vgQ').scrollTop = sgEl('vgQ').scrollHeight; vgFit();
}
/* các kiểu trả lời */
const SG_UI = {
  ch:{ html:b=> `<div class="vg-op n${b.o.length} ${b.o.some(x=>x.t.length>60)?'long':''}">${b.o.map((x,j)=>`<button class="vg-o c${j%4}" data-v="${j}"><i>${b.lab?b.lab[j]:'ABCDEFGH'[j]}</i><span>${x.h||escHtml(x.t)}</span></button>`).join('')}</div>`,
    bind(b, go){ document.querySelectorAll('#sgBody .vg-o').forEach(x=> x.onclick = ()=>{ const v = +x.dataset.v, o = b.o[v]; go({sc:o.ok?1:0, tot:1, v, mine:escHtml(o.t), right:escHtml(b.o.find(z=>z.ok).t), w:!o.ok&&o.w?escHtml(o.w)+'.':''}); }); },
    lock(b, r){ document.querySelectorAll('#sgBody .vg-o').forEach((x,j)=>{ if(b.o[j].ok) x.classList.add('right'); else if(j===r.v) x.classList.add('wrong'); else x.classList.add('dim'); }); } },
  ty:{ html:b=> `<div class="vg-ty">${b.line?`<p class="sg-line">${b.line.replace('___','<input class="tk-in" id="tyI" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Câu trả lời">')}</p>`:'<input class="tk-in wide" id="tyI" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Câu trả lời">'}<button class="ar-btn big" id="tyG">Gửi</button></div>`,
    bind(b, go){ const i = sgEl('tyI'), f = ()=>{ const v = i.value.trim(); if(!v){ sgEl('sgFb').innerHTML = '<p class="hint">Em gõ thử nhé.</p>'; return; } const ok = [].concat(b.a).some(a=> tkSame(v,a) || sgNorm(v)===sgNorm(a)); go({sc:ok?1:0, tot:1, mine:escHtml(v), right:escHtml([].concat(b.a)[0]), w:!ok&&b.diff?`<span class="sg-diff">${sgDiff(v,[].concat(b.a)[0])}</span>`:''}); }; sgEl('tyG').onclick = f; i.onkeydown = e=>{ if(e.key==='Enter'){ e.preventDefault(); e.stopPropagation(); f(); } }; if(!VG.phone()) i.focus({preventScroll:true}); },
    lock(b, r){ sgEl('tyI').classList.add(r.good?'good':'bad'); } },
  gp:{ html:b=> `<div class="vg-ty"><p class="sg-line">${b.tk.map((x,i)=> b.ix.includes(i)?`<input class="tk-in xs" data-g="${i}" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Từ thứ ${i+1}">${escHtml(x.replace(/^[A-Za-z']+/,''))}`:escHtml(x)).join(' ')}</p><button class="ar-btn big" id="tyG">Đặt ván</button></div>`,
    bind(b, go){ const I = [...document.querySelectorAll('#sgBody [data-g]')], f = ()=>{ if(I.every(x=>!x.value.trim())){ sgEl('sgFb').innerHTML = '<p class="hint">Em nghe và điền thử nhé.</p>'; return; } go({sc:I.filter(x=> sgCl(x.value)===sgCl(b.tk[+x.dataset.g])).length, tot:I.length, mine:I.map(x=>escHtml(x.value||'…')).join(' / '), right:b.ix.map(i=>sgCl(b.tk[i])).join(' / ')}); }; sgEl('tyG').onclick = f; I.forEach((x,j)=> x.onkeydown = e=>{ if(e.key==='Enter'){ e.preventDefault(); if(I[j+1]) I[j+1].focus(); else f(); } }); if(!VG.phone()&&I[0]) I[0].focus({preventScroll:true}); },
    lock(b){ document.querySelectorAll('#sgBody [data-g]').forEach(x=> x.classList.add(sgCl(x.value)===sgCl(b.tk[+x.dataset.g])?'good':'bad')); } },
  or:{ html:()=> '<div class="sg-seq" id="sqA"></div><div class="sg-pool" id="sqB"></div>',
    bind(b, go){ const L = shuffle(b.c.map((t,i)=>({t,i}))), sel = []; if(L.every((x,j)=>x.i===j)) L.reverse(); const draw = ()=>{ sgEl('sqA').innerHTML = sel.length?sel.map((k,j)=>`<button data-u="${j}">${escHtml(L[k].t)}</button>`).join(''):'<small>Bấm từng cụm theo thứ tự em nghe được. Bấm lại để bỏ ra.</small>'; sgEl('sqB').innerHTML = L.map((x,k)=> sel.includes(k)?'':`<button data-k="${k}">${escHtml(x.t)}</button>`).join('') + (sel.length===L.length?'<button class="ar-btn big" id="sqG">Đặt ván</button>':''); sgEl('sqB').querySelectorAll('[data-k]').forEach(z=> z.onclick = ()=>{ sfx('tap'); sel.push(+z.dataset.k); draw(); }); sgEl('sqA').querySelectorAll('[data-u]').forEach(z=> z.onclick = ()=>{ sel.splice(+z.dataset.u,1); draw(); }); if(sgEl('sqG')) sgEl('sqG').onclick = ()=>{ const ok = sel.every((k,j)=> L[k].t===b.c[j]); go({sc:ok?1:0, tot:1, mine:escHtml(sel.map(k=>L[k].t).join(' ')), right:escHtml(b.c.join(' '))}); }; }; draw(); }, lock(b, r){ sgEl('sqA').querySelectorAll('button').forEach((z,j)=> z.classList.add(z.textContent===b.c[j]?'ok':'no')); } },
  ev:{ html:b=> SGX.S==='R' ? '<p class="vg-tip">Bấm vào câu đó trong bài đọc.</p>' : `<div class="vg-op long n3">${(b.cand = b.cand || shuffle([b.e[0], ...shuffle(SGX.U.s.map((_,i)=>i).filter(i=>!b.e.includes(i) && SGX.U.s[i].t.length>25)).slice(0,2)])).map((i,j)=>`<button class="vg-o c${j}" data-v="${j}"><i>${j+1}</i><span>${escHtml(SGX.U.s[i].t)}</span></button>`).join('')}</div>`,
    bind(b, go){ const U = SGX.U, fin = i=>{ const ok = b.e.includes(i); go({sc:ok?1:0, tot:1, pk:i, mine:escHtml(U.s[i].t), right:escHtml(U.s[b.e[0]].t)}); }; if(SGX.S==='L'){ document.querySelectorAll('#sgBody .vg-o').forEach(x=> x.onclick = ()=> fin(b.cand[+x.dataset.v])); return; }
      document.querySelectorAll('#vgPass .sg-s').forEach(x=>{ x.setAttribute('role','button'); x.tabIndex = 0; x.onclick = ()=> fin(+x.dataset.i); x.onkeydown = e=>{ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); x.onclick && x.onclick(); } }; }); },
    lock(b, r){ if(SGX.S==='L'){ document.querySelectorAll('#sgBody .vg-o').forEach((x,j)=>{ if(b.e.includes(b.cand[j])) x.classList.add('right'); else if(b.cand[j]===r.pk) x.classList.add('wrong'); }); return; } document.querySelectorAll('#vgPass .sg-s').forEach(x=>{ x.onclick = null; const i = +x.dataset.i; if(b.e.includes(i)) x.classList.add('key'); else if(i===r.pk) x.classList.add('bad'); }); const k = document.querySelector('#vgPass .key'); if(k) k.scrollIntoView({block:'nearest'}); } },
  rd:{ html:()=> `<div class="vg-ty"><button class="ar-btn ghost only-m" id="rdP">📖 Mở bài đọc</button><button class="ar-btn big" id="liN">Vào câu hỏi →</button></div>`,
    bind(b, go){ sgEl('rdP').onclick = ()=> sgEl('vg').classList.add('openp'); sgEl('liN').onclick = ()=> go({}); }, lock(){} },
  li:{ html:()=> `<div class="vg-ty"><button class="ar-btn big" id="liG">▶ Mở bài nghe</button><button class="ar-btn ghost" id="liN">Vào phần trả lời →</button></div>`,
    bind(b, go){ sgEl('liG').onclick = ()=>{ if(TTS.on) return; SGX.playAll(0); sgEl('liG').disabled = true; }; sgEl('liN').onclick = ()=> go({}); }, lock(){} }
};
function sgFinish(){
  const X = SGX, R = X.beats.filter(b=>b.r&&!b.free).map(b=>b.r), sum = (k,e)=> R.filter(r=>!!r.ev===e).reduce((a,r)=>a+r[k],0); let sc = sum('sc',false), tot = sum('tot',false), ev = sum('sc',true), et = X.beats.filter(b=>b.ev&&b.sco!==1).length;
  ttsStop(); clearInterval(X.tm); X.done = true; const acc = tot?sc/tot:0, st = sgStarOf(Math.round(acc*100)), garden = X.id==='G';
  const rec = {sc, tot, ev, et, mode:X.mode, hints:X.hints, at:Date.now()}; let first = false, r = null;
  if(!garden){ const T = (state.skillGames = state.skillGames||{})[X.tid] = (state.skillGames||{})[X.tid]||{}; r = T[X.id]; first = !r; if(first) r = T[X.id] = {n:1, first:rec, best:rec, last:rec}; else { r.n++; r.last = rec; if(acc > sgPct(r.best)/100) r.best = rec; } } else { const s = vgS(); s.gd = s.gd||{}; s.gd[X.tid] = Math.max(s.gd[X.tid]||0, st); }
  const xp = Math.round(sc*3+ev*2)+(first?10:0), bonus = st*5*(X.mode==='check'?2:1)+(first?10:0), s = vgS(); if(xp) addXp(xp); vgCoins(bonus); X.earn = (X.earn||0)+bonus; vgDay(garden?'water':'play',1);
  let chest = ''; if(first){ s.n = (s.n||0)+1; if(s.n%3===0){ const c = 25+Math.floor(Math.random()*4)*5; vgCoins(c); X.earn += c; chest = `<p class="vg-chest">🎁 Rương thưởng sau 3 game mới: +${c} xu</p>`; } }
  saveProgress(); updateSectionScores(); X.sc.end(acc>=.5); sfxCelebrate(st||1); if(st>=2) fireConfetti(st===3?40:22); sgPassHide();
  const q = sgEl('vgQ'); q.className = 'vg-q end'; vgHud(); const go = vgNext();
  q.innerHTML = `<div class="vg-end"><h3>${garden?'Vườn đã được tưới!':st===3?'Xuất sắc!':st===2?'Giỏi lắm!':st===1?'Cố thêm chút nữa!':'Xem chữa bài rồi thử lại nhé!'}</h3><div class="vg-big">${vgStars(st)}</div>
    <div class="sg-kpi"><div><b>${sc}/${tot}</b><span>Trả lời đúng</span></div>${et?`<div><b>${ev}/${et}</b><span>${X.id==='6'&&X.S==='L'?'Đoán đúng loại thông tin':'Bằng chứng đúng'}</span></div>`:''}<div><b>${X.best}</b><span>Chuỗi đúng dài nhất</span></div><div><b>+${X.earn}</b><span>Xu</span></div><div><b>+${xp}</b><span>XP</span></div></div>${chest}
    ${garden?'':`<p class="mut">${first?`Đây là kết quả lần đầu${X.hints?`, em dùng ${X.hints} gợi ý`:''}.`:`Lần đầu em đạt ${sgPct(r.first)}%, tốt nhất ${sgPct(r.best)}%.`}</p>`}
    <div class="vg-go c">${go?`<button class="ar-btn big" id="enN">Tiếp: ${vgInfo(go.id).t} →</button>`:''}<button class="ar-btn" id="enA">↻ Chơi lại</button><button class="ar-btn ghost" id="enH">Về đường chơi</button></div>
    <details class="vg-rv" ${st<3?'open':''}><summary>Chữa bài (${R.filter(x=>!x.good).length} câu sai)</summary><ol class="sg-rev">${R.map(x=>`<li class="${x.good?'ok':'no'}"><b>${x.q}</b><div>Em trả lời: ${x.mine}${x.good||!x.right?'':` · Đáp án: <b>${x.right}</b>`}</div>${x.why?`<div class="why">${x.why}</div>`:''}</li>`).join('')}</ol></details>
    ${X.full?`<details class="vg-rv"><summary>${X.S==='L'?'Xem lời bài nghe':'Xem lại bài đọc'}</summary>${X.Us.map(U=>`<h4>${escHtml(U.title)}</h4>${sgScript(U,X.S)}`).join('')}</details>`:''}</div>`;
  sgEl('enA').onclick = ()=> sgStart(X.id,X.mode); sgEl('enH').onclick = vgHome; if(sgEl('enN')) sgEl('enN').onclick = ()=>{ vgHome(); vgIntro(go.id); }; q.scrollTop = 0; vgFit();
}

/* ---------- vườn từ: tưới những từ đến hạn trước, rồi tới từ mới ---------- */
function vgGardenIntro(pic){
  const W = vocabOf(state.currentTopic), d = W.filter(vgDue).length, g = [0,1,2,3,4].map(k=> W.filter(w=>vgGrow(w)===k).length);
  vgSheet('Vườn từ', `${pic||''}<p>Mỗi luống đất là một từ của unit. Trả lời đúng là tưới nước, cây lớn dần từ hạt mầm đến khi nở hoa. Từ khó sẽ quay lại sau 1, 3, 7, 14 rồi 30 ngày.</p><div class="vg-kq"><div><b>${g[0]}</b>chưa gieo</div><div><b>${g[1]+g[2]}</b>đang lớn</div><div><b>${g[3]}</b>có nụ</div><div><b>${g[4]}</b>nở hoa</div><div class="${d?'due':''}"><b>${d}</b>💧 cần tưới</div></div><button class="ar-btn big" id="vgWt">💧 Tưới 8 cây</button>`); sgEl('vgWt').onclick = vgWater;
}
function vgWater(){ sgStart('G','practice'); }

/* =================== DỰNG CÂU HỎI =================== */
const SG_WEAK = {of:'/əv/',to:'/tə/',for:'/fə/',and:'/ən/',a:'/ə/',an:'/ən/',the:'/ðə/',have:'/əv/',has:'/əz/',was:'/wəz/',were:'/wə/',can:'/kən/',that:'/ðət/',from:'/frəm/',at:'/ət/',as:'/əz/',are:'/ə/',been:'/bɪn/',you:'/jə/',your:'/jə/',but:'/bət/',them:'/ðəm/',than:'/ðən/',should:'/ʃəd/',some:'/səm/',is:'/z/, /s/',in:'/ɪn/, dính vào âm trước',on:'/ɒn/, dính vào âm trước',with:'/wɪð/',by:'/baɪ/',will:'/l/',had:'/əd/',their:'/ðeə/',or:'/ə/',would:'/wəd/',could:'/kəd/',this:'/ðɪs/',it:'/ɪt/',its:'/ɪts/',which:'/wɪtʃ/'};
const sgCl = x=> x.toLowerCase().replace(/[’]/g,"'").replace(/[^a-z']/g,'');
function sgWords(n){ const L = vocabOf(SGX.tid), k = w=>{ const e = state.srs[statusKey(SGX.tid,w.word)]; return (e?e.box:0)-(vgDue(w)?3:0); }; return shuffle(L.slice()).sort((a,b)=>k(a)-k(b)).slice(0,n); }
function sgOthers(w, n, f){ const L = shuffle(vocabOf(SGX.tid).filter(x=>x!==w && x.viet!==w.viet && x.meaning!==w.meaning)); return L.filter(x=>x.pos===w.pos).concat(L.filter(x=>x.pos!==w.pos)).slice(0,n).map(f); }
const sgWordWhy = w=> `<b class="in">${escHtml(w.word)}</b> <span class="ipa">${escHtml(w.ipa)}</span> ${sayBtn(w.word)} ${escHtml(w.viet)}. <i>${escHtml(w.example)}</i> ${sayBtn(w.example)}`;
function sgDiff(mine, right){   // chữ nào sai được tô
  const a = [...mine.toLowerCase()], b = [...right.toLowerCase()], m = a.length, n = b.length, D = Array.from({length:m+1},()=>Array(n+1).fill(0));
  for(let i=m-1;i>=0;i--) for(let j=n-1;j>=0;j--) D[i][j] = a[i]===b[j] ? D[i+1][j+1]+1 : Math.max(D[i+1][j], D[i][j+1]);
  let i = 0, j = 0, h = ''; while(j<n){ if(i<m && a[i]===b[j]){ h += escHtml(right[j]); i++; j++; } else if(i<m && D[i+1][j]>=D[i][j+1]) i++; else { h += `<mark>${right[j]===' '?'␣':escHtml(right[j])}</mark>`; j++; } }
  return h;
}
const wOp = (w,f,n=3)=> shuffle([{t:w[f], ok:true}, ...sgOthers(w,n,x=>({t:x[f]}))]);
const wB = (w,b)=> Object.assign({k:'ch', words:[w], why:sgWordWhy(w), rq:escHtml(b.rq||w.word)}, b);
const qHear = w=> wB(w,{say:{t:w.word}, o:wOp(w,'viet'), q:'Từ em vừa nghe có nghĩa là gì?', hint:()=>{ ttsPlay([{t:w.example}]); return 'Nghe từ này trong một câu.'; }});
const qSound = w=>{ const o = arSimilarOptions(w,4).map(x=>({t:x.word, ok:x.word===w.word})); return wB(w,{say:{t:w.word}, o, q:'Em vừa nghe từ nào?', hint:()=>`Nghĩa: ${escHtml(w.viet)}`}); };
const qDef = w=> wB(w,{o:wOp(w,'word'), q:`“${escHtml(w.meaning)}”`, rq:w.meaning, hint:()=>`Nghĩa tiếng Việt: ${escHtml(w.viet)}`});
const qViet = w=> wB(w,{o:wOp(w,'word'), q:`Từ nào có nghĩa là “${escHtml(w.viet)}”?`, rq:w.viet, hint:()=>`Bắt đầu bằng “${w.word[0]}”.`});
const qMean = w=> wB(w,{o:wOp(w,'viet'), q:`<b class="big">${escHtml(w.word)}</b> ${sayBtn(w.word)} có nghĩa là gì?`, hint:()=> escHtml(w.meaning)});
const qType = w=>({k:'ty', say:{t:w.word}, a:w.word, diff:1, q:`Gõ từ em nghe được <small>(${escHtml(w.viet)})</small>`, rq:escHtml(w.viet), words:[w], why:sgWordWhy(w), hint:()=>`Từ có ${w.word.replace(/ /g,'').length} chữ cái${/ /.test(w.word)?`, gồm ${w.word.split(' ').length} từ`:''}, bắt đầu bằng “${w.word[0]}”.`});
function qCollo(w){ const full = (w.mnemonic||{}).text||'', gap = full.replace(new RegExp(w.word.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+"(e?s|ed|d)?\\b",'i'),'______'); if(!full || gap===full) return qDef(w); return wB(w,{o:wOp(w,'word'), q:`Hoàn thành cụm từ: “${escHtml(gap)}” <small>(${escHtml(w.viet)})</small>`, rq:gap, why:`Cụm từ: <b class="in">${escHtml(full)}</b>. `+sgWordWhy(w), hint:()=>`Từ bắt đầu bằng “${w.word[0]}”.`}); }
function qExam(w){ const ex = w.example, gap = ex.replace(new RegExp('\\b'+w.word.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+"(e?s|ed|d)?\\b",'i'),'______'); if(gap===ex) return qViet(w); return wB(w,{o:wOp(w,'word'), q:`“${escHtml(gap)}”`, rq:gap, hint:()=>`Nghĩa: ${escHtml(w.viet)}`}); }
function qWeak(t, say, w){
  const tk = t.split(' '); let ix = shuffle(tk.map((x,i)=>i).filter(i=> i>0 && SG_WEAK[sgCl(tk[i])])).slice(0,3).sort((a,b)=>a-b); if(ix.length<2) return qChunk(t, say, w);
  return {k:'gp', say, tk, ix, words:w?[w]:null, q:'Điền những từ nhỏ bị đọc lướt', rq:escHtml(t), hint:()=>`Các từ có dạng yếu: ${shuffle(ix.map(i=>SG_WEAK[sgCl(tk[i])])).join(' ; ')}`, why:`${sgSaySrc(say)} Đọc nhanh: ${[...new Set(ix.map(i=>sgCl(tk[i])))].map(x=>`<b class="in">${x}</b> ${SG_WEAK[x]}`).join(', ')}`};
}
function qChunk(t, say, w){ const tk = t.split(' '), n = Math.min(6, Math.max(3, Math.round(tk.length/2.6))), c = []; let i = 0; for(let k=0;k<n;k++){ const m = Math.round((tk.length-i)/(n-k)); c.push(tk.slice(i,i+m).join(' ')); i += m; } return {k:'or', say, c, words:w?[w]:null, q:'Nghe rồi xếp các cụm theo đúng thứ tự', rq:'Xếp câu theo thứ tự nghe được', why:`${sgSaySrc(say)} Người nói ngắt hơi theo cụm, không đọc rời từng từ.`, hint:`Bắt đầu bằng: “${escHtml(c[0])}”`}; }
const sgQuote = e=> e && e.length ? e.slice(0,2).map(i=>`<q>${escHtml(SGX.U.s[i].t)}</q>${SGX.S==='L'?' '+sgSaySrc(SGX.L[i]):''}`).join(' ') : '';
const sgHintAt = e=> ()=> SGX.S==='L' ? `Nghe kỹ lại câu số ${e[0]+1}.` : `Đọc kỹ lại đoạn ${sgParas(SGX.U).findIndex(p=>p.includes(e[0]))+1}.`;

/* một lượt chơi: game câu lẻ thì trộn câu của các bài; game theo bài thì đi lần lượt từng bài, mỗi bài một phần câu */
function sgMix(X){
  const {id, S, tid} = X, A = sgAll(tid), P = [A.m1, A.m2].filter(U=> ((U.g||{})[id]||[]).length);
  if(id==='G' || id==='T' || id==='1' || (S==='L' && (id==='2' || id==='3'))) return sgBuild(X);
  if(!X.full){ const Q = P.flatMap(U=> U.g[id].map(it=>({U,it}))); return shuffle(Q).slice(0, id==='3'?4:6).flatMap(q=>{ X.U = q.U; X.G = [q.it]; const o = sgBuild(X); X.U = {s:[]}; return o; }); }
  const out = shuffle(P.slice()).flatMap(U=>{ let G = U.g[id]; const cap = P.length>1 ? 3 : 6; if(G.length>cap){ const k = shuffle(G.map((_,i)=>i)).slice(0,cap).sort((a,b)=>a-b); G = k.map(i=>G[i]); }
    X.U = U; X.L = sgLines(U); X.G = G; X.Us.push(U); return sgBuild(X).map(b=> Object.assign(b, {U})); });
  X.U = {s:[]}; X.L = []; return out;
}
function sgBuild(X){
  const {S, id, U} = X, G = X.G || (U.g||{})[id] || [], L = S==='L', out = [];
  if(id==='G'){ X.words = sgWords(8); return X.words.map((w,j)=>{ const g = vgGrow(w); return g===0 ? qMean(w) : g===1 ? (L?qHear(w):qDef(w)) : g===2 ? qExam(w) : L||j%2 ? qType(w) : qCollo(w); }); }
  if(id==='1'){ const W = sgWords(10), t = X.mode==='check'?(L?14:16):0; return W.map((w,j)=> Object.assign(L ? (j%3===1?qSound(w):j%3===2?qViet(w):qHear(w)) : (j%3===1?qCollo(w):j%3===2?qExam(w):qDef(w)), {t})); }
  if(L && id==='2') return sgWords(8).map(qType);
  if(L && id==='3'){ const D = shuffle((sgAll(X.tid).m1.g['3']||[]).slice()).slice(0,4).map((d,j)=>{ const say = {t:d.t, at:d.at, au:sgAll(X.tid).m1.au}; return j%3===2 && d.t.split(' ').length<16 ? qChunk(d.t,say) : qWeak(d.t,say); }); return shuffle(D.concat(sgWords(4).map((w,j)=> j%2 ? qChunk(w.example,{t:w.example},w) : qWeak(w.example,{t:w.example},w)))); }
  if(id==='T'){ const t = sgAll(X.tid).m1.talk; t.t.forEach((q,i)=> out.push({k:'ch', npc:L&&X.mode==='check'?'🔊 …':q.q, say:{t:q.q, v:/Bà|Cô|Lan|My|Bé/.test(t.n)?'A':'B'}, quote:L&&X.mode==='check'?null:`<b>${escHtml(t.n)}:</b> ${escHtml(q.q)}`, why:L&&X.mode==='check'?`<q>${escHtml(q.q)}</q>`:'', q:'Em trả lời thế nào?', rq:escHtml(q.q), o:sgOpts(q.o,q.w), hint:'Trả lời đúng điều người kia lo, và đúng với thông tin trong bài.'})); return out; }
  const list = L && X.full && !G.some(i=>i.k==='pred');
  if(!L && X.full) out.push({k:'rd', free:1, q:`${escHtml(U.ct||'')} <b class="in">Em đọc bài trước nhé.</b>`});
  if(list) out.push({k:'li', free:1, q:`${escHtml(U.ct||'')} <b class="in">Nghe cả bài một lượt trước nhé.</b>`});
  G.forEach(it=>{
    const F = SG_MK[it.k]; if(F && it.k!=='pred' && it.k!=='audit') out.push(...F(it, X));
  });
  const pr = G.filter(i=>i.k==='pred'); if(pr.length) out.unshift(...sgPred(pr, U));
  const au = G.filter(i=>i.k==='audit'); if(au.length) out.splice(1, 0, ...au.flatMap((i,j)=> sgAudit(i,j,au.length)));
  return out;
}
const SG_MK = {
  mc:(it,X)=>{ const o = sgOpts(it.o,it.w), L = X.S==='L'; if(it.miss) return [{k:'ch', o, q:escHtml(it.x), hint:'Hỏi mình: thiếu ý này thì người đọc có hiểu sai cả bài không?'}]; const say = L ? {t:it.x0||it.x, at:it.at, au:X.U.au} : null;
    return [{k:'ch', o, say, quote:L?null:escHtml(it.x), q:L?'Lá thư này thuộc về nhà nào? Chọn câu cùng nghĩa với câu em nghe.':'Lá thư này thuộc về nhà nào? Chọn câu cùng nghĩa.', rq:escHtml(it.x0||it.x), hint:'Để ý từ chỉ mức độ (some, all, only), thời gian, khả năng (may, will), và ai làm gì.', why:`${L?`Câu gốc: <i>${escHtml(it.x0||it.x)}</i> ${sgSaySrc(say)} `:''}`}]; },
  ctx:it=>{ const o = sgOpts(it.o), wd = new RegExp('('+it.w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+')','i'), hl = escHtml(it.x).replace(wd,'<b class="hl">$1</b>'), parts = it.x.match(/[^.,;:!?]+[.,;:!?]*\s*/g)||[it.x], c0 = it.x.indexOf(it.c), c1 = c0+it.c.length; let p0 = 0, best = -1, bi = 0; const P = parts.map((p,i)=>{ const a = p0; p0 += p.length; const ov = Math.min(p0,c1)-Math.max(a,c0); if(ov>best){ best = ov; bi = i; } return {t:p.trim(), ov}; });
    const out = [{k:'ch', o, quote:hl, q:`<b class="in">${escHtml(it.w)}</b> ở đây có nghĩa gì?`, rq:`${escHtml(it.w)}: <i>${escHtml(it.x)}</i>`, hint:'Tìm phần mô tả nguyên nhân, kết quả hoặc ví dụ của từ này.'}]; if(P.length>1) out.push({k:'ch', slot:0, quote:hl, o:P.map((p,i)=>({t:p.t, ok: i===bi})).map((x,i)=> P[i].ov>3 && i!==bi ? Object.assign(x,{ok:true}) : x), q:'Vế nào giúp em đoán ra nghĩa đó?', rq:`Manh mối của “${escHtml(it.w)}”`, why:`Manh mối: <q>${escHtml(it.c)}</q>`}); return out; },
  xray:it=>{ const roles = [...new Set(it.seg.map(s=>s[1]))], nice = s=> s.replace(/^[,\s]+|[,\s]+$/g,''), full = j=> it.seg.map((s,k)=> k===j?`<b class="hl">${escHtml(s[0])}</b>`:escHtml(s[0])).join(' ').replace(/ ,/g,','), why = `Khung câu: ${it.seg.map(s=>`<b class="in">${escHtml(nice(s[0]))}</b> <span class="mut">(${escHtml(s[1])})</span>`).join(' + ')}`;
    return it.seg.slice(0,-1).map((s,j)=>({k:'ch', quote:full(j), q:'Phần được tô làm nhiệm vụ gì trong câu?', rq:`<i>${escHtml(nice(s[0]))}</i>`, o:shuffle([{t:s[1],ok:true}, ...shuffle(roles.filter(r=>r!==s[1])).slice(0,3).map(t=>({t}))]), hint:'Tìm động từ chính trước: phần nằm sau who, which, that thường không phải động từ chính.'})).concat({k:'ch', quote:full(-1), q:escHtml(it.q), o:sgOpts(it.o), why}); },
  mce:(it,X)=>{ const need = SG_EV[X.S].includes(X.id) && it.e && it.e.length, b = {k:'ch', o:sgOpts(it.o,it.w), q:escHtml(it.q), hint:sgHintAt(it.e||[0]), why:(it.y?escHtml(it.y)+' ':'')+(need?'':sgQuote(it.e))}; return need ? [b, {k:'ev', ev:1, e:it.e, q:X.S==='L'?'Câu nào trong bài nghe chứng minh điều đó?':'Câu nào trong bài chứng minh điều đó?', rq:`Bằng chứng: ${escHtml(it.q)}`, hint:sgHintAt(it.e)}] : [b]; },
  span:it=> [{k:'ev', ev:1, sco:1, e:it.e, q:escHtml(it.q), hint:sgHintAt(it.e), why:escHtml(it.y||'')}],
  claim:it=>{ const N = it.yn?['Yes','No','Not Given']:['True','False','Not Given'], key = it.a==='Y'||it.a==='T' ? 0 : it.a==='G'||(!it.yn&&it.a==='N') ? 2 : 1, b = {k:'ch', lab:['✓','✗','?'], o:N.map((t,i)=>({t,ok:i===key})), quote:escHtml(it.q), q:it.yn?'Nhận định này có khớp với quan điểm của tác giả không?':'Nhận định này có khớp với thông tin trong bài không?', rq:escHtml(it.q), why:escHtml(it.y||''), hint:'Tách nhận định thành từng ý nhỏ: ai, làm gì, khi nào, mức độ nào. Sai một ý là False/No. Bài không nói tới là Not Given.'};
    return key===2 ? [b] : [b, {k:'ev', ev:1, e:it.e, quote:escHtml(it.q), q:'Câu nào trong bài cho em biết điều đó?', rq:`Bằng chứng: ${escHtml(it.q)}`, hint:sgHintAt(it.e), skip:()=> !(b.r&&b.r.good)}]; },
  sort:(it,X)=>{ const cats = it.cats || shuffle([...new Set(it.it.map(x=>x.c))]); return shuffle(it.it.slice()).map(x=>{ const t = x.t || x.e.map(i=>X.U.s[i].t).join(' '); return {k:'ch', quote:escHtml(t), q:X.g.sc==='baskets'?'Ghi chú này thả vào giỏ nào?':'Ý này giữ vai trò gì?', rq:escHtml(t), o:cats.map(c=>({t:c, ok:c===x.c}))}; }); },
  order:it=>{ const R = it.it; return R.slice(0,-1).map((s,i)=>({k:'ch', q:i?`Tiếp theo bước “${escHtml(R[i-1])}” là gì?`:'Bước đầu tiên là gì?', rq:`Bước ${i+1}`, o:shuffle([{t:s,ok:true}, ...shuffle(R.slice(i+1)).slice(0,3).map(t=>({t}))]), hint:'Để ý các từ chỉ trình tự như first, then, after that, once, before.'})); },
  fill:it=> it.it.map((x,j)=>{ const a = x.match(/\[(.+?)\]/)[1]; return {k:'ty', a, line:escHtml(x).replace(/\[.+?\]/,'___'), q:escHtml(it.q), rq:escHtml(x.replace(/\[.+?\]/,'___')), hint:`Chữ cái đầu: ${a[0]}`}; }),
  head:it=>{ const all = [...it.h, ...it.d]; return it.h.map((h,j)=>({k:'ch', hi:j, q:`Đoạn ${j+1} nên mang tiêu đề nào?`, rq:`Đoạn ${j+1}`, o:shuffle([{t:h,ok:true}, ...shuffle(all.filter(x=>x!==h)).slice(0,3).map(t=>({t}))]), hint:'Tiêu đề phải bao quát cả đoạn. Tiêu đề chỉ khớp một chi tiết là bẫy.'})); },
  map:(it,X)=>{ const L = Object.keys(SG_MAPS[it.m||'fernhill'].L); return it.it.map(x=>{ const e = x[2].split(',').map(n=>+n-1); return {k:'ch', lab:L, o:L.map(k=>({t:k, h:' ', ok:k===x[1]})), q:`<b class="in">${escHtml(x[0])}</b> nằm ở biển nào? Bấm biển trên bản đồ hoặc chữ cái bên dưới.`, rq:escHtml(x[0]), why:sgQuote(e), hint:sgHintAt(e)}; }); },
  dis:it=>{ const a = it.it.find(x=>x.c==='đáp án đúng'), d = it.it.find(x=>x.c==='thông tin gây nhiễu'), n = it.it.find(x=>x!==a&&x!==d), why = `${escHtml(it.y||'')} ${sgQuote(it.e)}`; return [{k:'ch', q:`<b class="in">${escHtml(it.q)}</b>: rương nào chứa thông tin đúng?`, rq:escHtml(it.q), o:shuffle([{t:a.t,ok:true},{t:d.t,w:'Có được nhắc tới, nhưng rồi bị sửa hoặc bỏ'},{t:n.t,w:'Bài nghe không nói như vậy'}]), why, hint:'Nghe các từ báo hiệu đổi ý: but, actually, sorry, I mean, instead, used to…'}, {k:'ch', q:`Còn thông tin nào được nhắc tới để gây nhiễu cho “${escHtml(it.q)}”?`, rq:`Bẫy trong “${escHtml(it.q)}”`, o:shuffle([{t:d.t,ok:true},{t:n.t}])}]; }
};
function sgPred(L, U){
  const types = [...new Set([...L.map(x=>x.ty),'tên người','số tiền','địa điểm','ngày tháng'])];
  return [...L.map(x=>({k:'ch', ev:1, noAu:1, quote:escHtml(x.q).replace('___','<u class="gap">&emsp;?&emsp;</u>'), q:'Chưa nghe vội. Theo em, chỗ trống này cần loại thông tin gì?', rq:`Loại thông tin: ${escHtml(x.q)}`, o:shuffle([{t:x.ty,ok:true}, ...shuffle(types.filter(t=>t!==x.ty)).slice(0,3).map(t=>({t}))]), hint:'Nhìn từ đứng ngay trước và sau chỗ trống.'})), {k:'li', free:1, q:`${escHtml(U.ct||'')} <b class="in">Giờ thì mở bài nghe và chú ý những chỗ trống vừa đoán.</b>`},
    ...L.map(x=>({k:'ty', a:x.a, line:escHtml(x.q), q:'Điền thông tin em nghe được', rq:escHtml(x.q), why:`${escHtml(x.y||'')} ${sgQuote(x.e)}`, hint:sgHintAt(x.e)}))];
}
function sgAudit(it, j, n){ const b = {k:'ch', lab:['✓','✗'], quote:escHtml(it.t), q:`Câu ${j+1}/${n} của bản tóm tắt có khớp với bài không?`, rq:escHtml(it.t), o:[{t:'Khớp, cho in',ok:!!it.ok},{t:'Sai, phải sửa',ok:!it.ok}], why:it.ok?'':escHtml(it.y||''), hint:'Kiểm tra từ chỉ mức độ, thời gian và ai là người làm.'}; return it.ok ? [b] : [b, {k:'ch', quote:`<s>${escHtml(it.t)}</s>`, q:'Sửa lại thế nào cho đúng với bài?', rq:`Sửa: ${escHtml(it.t)}`, o:sgOpts(it.o)}]; }

/* bản đồ cho game đi theo lời chỉ đường: toạ độ 0-100 (ngang) và 0-72 (dọc, 72 là phía nam) */
const SG_MAPS = {
  fernhill:{start:[50,66], L:{A:[15,44],B:[32,51],C:[68,37],D:[68,51],E:[88,44],F:[18,10],G:[50,10],H:[84,10]}, water:[[50,26,6,4]], paths:[[[50,66],[50,44]],[[50,44],[15,44]],[[50,44],[88,44]],[[50,44],[50,33]],[[50,33],[41,30],[41,22],[50,19]],[[50,33],[59,30],[59,22],[50,19]],[[50,19],[34,18],[18,12]],[[50,19],[66,18],[84,12]]], trees:[[8,24],[28,30,1],[72,24],[92,26,1],[8,62],[24,64],[76,63],[94,60,1],[34,8]], names:[[50,70,'Entrance'],[50,26,'Pond'],[95,70,'▲ N']]},
  farley:{start:[46,67], L:{A:[62,60],B:[36,45.5],C:[54,51],D:[37,30],E:[47,17.5],F:[78,24],G:[63,14],H:[22,4]}, water:[[82,38,9,10],[72,8,5,3.500]], build:[[41,47,.62,0,'#7A5BC7'],[48,49,.5,0,'#7A5BC7'],[47,26,1,0,'#3F8EDB']], paths:[[[46,67],[46,54]],[[46,58],[30,56],[28,40],[28,22]],[[28,22],[22,6]],[[28,22],[10,14],[4,10]],[[46,58],[62,54],[70,40],[72,28],[78,25]]], trees:[[13,8,1],[11,3,1],[16,14,1],[8,19,1],[12,22,1],[6,28],[94,12],[95,58,1],[90,64],[10,62],[16,50],[60,36]], names:[[46,71,'Car park'],[82,38,'Larger lake'],[72,8,'Smaller lake'],[47,25,'House',1.7],[43,46,'Stables',1.2],[95,70,'▲ N']]}
};
addEventListener('keydown', e=>{ if(!SGX || SGX.done || /INPUT|TEXTAREA|SELECT/.test((e.target||{}).tagName||'')) return; const i = '1234'.indexOf(e.key); if(i<0) return; const b = document.querySelectorAll('#sgBody .vg-o')[i]; if(b && !b.disabled) b.click(); });
