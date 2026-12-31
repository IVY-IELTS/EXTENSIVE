/* ===================================================================
   GAME: mỗi unit có một đường chơi (road map), mỗi chặng là một game
   - Nội dung ở js/games-data.js. Một lượt chơi trộn câu hỏi từ các bài m1 và m2.
   - Câu nghe có mốc at thì phát audio gốc (audio/goc), còn lại đọc bằng giọng máy.
   - Kết quả lần đầu được giữ riêng; câu bằng chứng chấm riêng (ev/et).
   - Cảnh 3D ở js/stage.js (hình dựng sẵn, máy yếu vẫn chạy).
   =================================================================== */
PERSIST_KEYS.push('vg','actual');
const SG = {
  L: {
    1:{t:'Sound & Meaning Match', ic:'🛡️', sc:'battle', c:'#4DB6F0', d:'Quái vật kéo tới cổng làng. Chúng chỉ sợ người nghe đúng từ. Nghe và chọn đúng để đánh lui từng con.'},
    3:{t:'Decode the Speech', ic:'🌉', sc:'bridge', c:'#2EB5A5', d:'Mỗi câu nghe rõ là một tấm ván bắc qua sông. Bắt cho được từ vựng của unit khi người ta nói thật nhanh.'},
    6:{t:'Prediction Challenge', ic:'⚽', sc:'goal', c:'#D63A68', d:'Đoán xem chỗ trống điền được gì rồi sút vào đúng góc khung thành. Sau đó nghe để điền câu trả lời thật.'}
  },
  R: {
    1:{t:'Word Vault', ic:'🛡️', sc:'battle', c:'#4DB6F0', d:'Quái vật kéo tới cổng làng. Mỗi từ em nhớ đúng là một đòn đánh.'},
    2:{t:'Context Detective', ic:'🏮', sc:'lantern', c:'#2EB5A5', d:'Một từ lạ giữa phố tối. Đoán nghĩa, tìm manh mối, và mỗi lần đúng một ngọn đèn sẽ sáng.'}
  }
};
SG.W = {1:SG.R[1]};
SG.L.G = SG.R.G = SG.W.G = {t:'Công phá lâu đài', ic:'💣', sc:'castle', c:'#B5523B', d:'Trả lời đúng, em ném lựu đạn sang lâu đài đối thủ. Trả lời sai, lựu đạn bị dội ngược lại lâu đài của em.'};
const SG_AR = {   // game chơi nhanh
  race:{ic:'🚤', d:'Bấm nút Bơi thật nhanh. Gặp chướng ngại vật thì trả lời đúng để vượt qua, sai thì thuyền đâm thủng.'}, memory:{ic:'🧩', d:'Hai thẻ lật ra cùng lúc. Chúng có khớp nghĩa không? Bấm ✗ hoặc ✓.'}, bee:{ic:'🍯', d:'Nghe từ rồi hái từng chữ cái trên tổ ong. Hái sai thì gấu sẽ tỉnh giấc.'},
  meteor:{ic:'☄️', d:'Gõ từ thật nhanh để bắn hạ thiên thạch.'}, show:{ic:'🎤', d:'Đố vui trên sân khấu làng, có trợ giúp 50:50.'}, arena:{ic:'⚔️', d:'Chọn tướng và hạ trùm bằng từ vựng và từ đồng nghĩa.'}
};
let SGX = null;                                       // lượt chơi hiện tại
const sgS = tid=> tid.replace('PRE-','')[0];
const sgAll = tid=> window.EX_GAMES[tid.replace('PRE-','')] || {m1:{g:{},s:[]}, m2:{g:{},s:[]}};
const sgU = (tid,m)=> sgAll(tid)['m'+(m||1)];
function sgList(tid){ const A = sgAll(tid); return ['1', ...new Set(Object.keys(A.m1.g).concat(Object.keys(A.m2.g)))].filter(k=> SG[sgS(tid)][k]).sort((x,y)=>x-y); }
function sgRec(tid, id){ return ((state.skillGames||{})[tid]||{})[id] || null; }
function sgRatio(tid){ const L = sgList(tid), Q = pxList(tid); return (L.filter(id=>sgRec(tid,id)).length + Q.filter(k=> pxBest(tid,k)!=null).length)/(L.length+Q.length); }
function sgPct(r){ return r && r.tot ? Math.round(r.sc/r.tot*100) : 0; }
const sgStarOf = p=> p>=90?3:p>=70?2:p>=40?1:0;
function sgReport(tid){
  const L = sgList(tid).filter(id=>sgRec(tid,id)), Q = pxList(tid).filter(k=> pxBest(tid,k)!=null); if(!L.length && !Q.length) return '';
  return `${L.length+Q.length}/${sgList(tid).length+pxList(tid).length} game (${L.map(id=>`${SG[sgS(tid)][id].t} ${sgPct(sgRec(tid,id).first)}%`).concat(Q.map(k=>`${(pxData(tid,k)||{}).t||PX[k].t} ${pxBest(tid,k)} sao`)).join(', ')})`;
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
const RM_ORDER = ['a:memory','1','a:race','a:bee','a:meteor','G','a:show','a:arena','2','3','x:shoot','x:walk','6','x:order','x:lab','x:catch','x:domino','x:train','x:board','x:liar','x:fix'];
const RM_COL = ['#3FA4E8','#6F7FB5','#EC6699','#2F9E54','#8CBF2C','#E3A233','#1F6FD0','#8E5BD6','#E0603A','#1FA39A'];
function vgStations(tid){ const have = sgList(tid); return RM_ORDER.filter(id=> id==='G' || id.startsWith('a:') || (id.startsWith('x:') ? pxData(tid,id.slice(2)) : have.includes(id))).map(id=>({id})); }
function vgInfo(id){ const tid = state.currentTopic, S = sgS(tid);
  if(id==='G') return Object.assign({}, SG[S].G, {st:(vgS().gd||{})[tid], im:'castle'});
  if(id.startsWith('x:')) return pxInfo(id.slice(2));
  if(id.startsWith('a:')){ const k = id.slice(2), m = AR_MODES.find(x=>x.id===k), a = SG_AR[k]; return {t:m.title, ic:a.ic, d:a.d, st:((state.gameBest||{})[tid]||{})[k], ar:k, im:'a-'+k}; }
  const g = SG[S][id], r = sgRec(tid,id); return Object.assign({}, g, {st: r ? sgStarOf(sgPct(r.best)) : undefined, r, im:(S==='W'?'R':S)+id}); }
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
  const DE = ['tree','house','pine','windmill','sunflower','tent','tree','fountain','hut','hay','pine'], put = []; for(let i=0;i<260 && put.length<(ph?7:13);i++){ const x = 34+rnd()*(W-68), y = 40+rnd()*(H-70); if(far(x,y-12,ph?46:58) && Math.hypot((fx||e.x+D*.62)+10-x,e.y-50-y)>85 && P.every(p=> Math.hypot(p.x-x,p.y+18-y)>D*.5+52) && put.every(q=> Math.hypot(q[0]-x,q[1]-y)>(ph?120:150))){ const k = DE[put.length%DE.length]; put.push([x,y]); de += `<img class="rm-de" src="g3/s/d-${k}.webp" alt="" style="left:${x}px;top:${y}px">`; } }
  const flag = `<div class="rm-flag" style="left:${fx||e.x+D*.62}px;top:${e.y-(fx?46:D*.72)}px" aria-hidden="true"></div>`;
  M.style.height = H+'px';
  M.innerHTML = `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" aria-hidden="true"><g fill="none" stroke-width="2.4" stroke-linecap="round">${gr}</g><path d="${d}" fill="none" stroke="#AFA3D0" stroke-width="${ph?37:47}" stroke-linecap="round" transform="translate(0 4)"/><path d="${d}" fill="none" stroke="#C6BDE2" stroke-width="${ph?37:47}" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#fff" stroke-width="4.5" stroke-dasharray="15 15" stroke-linecap="round"/></svg>${de}${flag}${P.map((p,i)=>{ const f = vgInfo(p.id), now = nx && nx.id===p.id; return `<button class="rm-n ${f.st!=null?'done':''} ${now?'now':''}" data-id="${p.id}" style="left:${p.x}px;top:${p.y}px;--c:${RM_COL[i%RM_COL.length]};--d:${D}px"><span class="rm-c"><img src="img/game/${f.im}.webp" alt="" loading="lazy"></span><b class="rm-no">${i+1}</b><span class="rm-t">${f.t}</span>${f.st!=null?vgStars(f.st):now?'<em>Chơi thôi!</em>':''}</button>`; }).join('')}`;
  M.querySelectorAll('.rm-n').forEach(b=> b.onclick = ()=>{ sfx('tap'); vgIntro(b.dataset.id); }); M.dataset.w = W;
}
addEventListener('resize', ()=>{ const M = sgEl('rmMap'); if(M && M.clientWidth && Math.abs(M.clientWidth-M.dataset.w)>8) rmDraw(); });
/* khung của một game: cảnh 3D + bảng câu hỏi */
function vgShell(){
  sgEl('gameRoot').innerHTML = `<div class="vg" id="vg"><div class="vg-3d" id="vg3d"><div class="vg-lay" id="vgLay"></div></div>
    <div class="vg-hud" id="vgHud"></div><div class="vg-pic" id="vgPic" hidden></div><div class="vg-q" id="vgQ" hidden></div><div class="vg-sheet" id="vgSheet" hidden></div></div>`;
  if(VG.phone()) vgFull(true); else sgEl('vg').scrollIntoView({block:'nearest'});
  vgMount();
}
function vgLeave(){ if(Village.ok) Village.unmount(); document.body.classList.remove('vg-lock'); const v = sgEl('vg'); if(v) v.classList.remove('full'); }
function vgFull(on){ const v = sgEl('vg'); if(!v) return; v.classList.toggle('full', on); document.body.classList.toggle('vg-lock', on); vgHud(); }
function vgDue(w){ const e = (state.srs||{})[arKey(w)]; return !!(e && e.due && e.due<=Date.now()); }
function vgMount(){
  if(!Village.ok || !Village.mount(sgEl('vg3d'), {phone:VG.phone()})) sgEl('vg3d').innerHTML = '<div class="vg-lay" id="vgLay"></div><div class="vg-flat"></div>';
}
function vgHud(){
  const h = sgEl('vgHud'); if(!h) return; const s = vgS(), road = !!sgEl('rmMap'), me = `<div class="vg-me"><span class="vg-av">${charSvg(avatarId())}</span><div><b>Cấp ${state.level||1}</b><i><u style="width:${sgEl('xpMiniFill')?sgEl('xpMiniFill').style.width||'0%':'0%'}"></u></i></div></div><span class="vg-coin" id="vgCoin">🪙 <b>${s.coins}</b></span>`;
  if(road){ const L = vgStations(state.currentTopic).map(x=>vgInfo(x.id).st), n = L.filter(x=>x!=null).length;
    h.innerHTML = `${me}<span class="vg-coin" title="Số sao của unit">⭐ <b>${L.reduce((a,x)=>a+(x||0),0)}/${L.length*3}</b></span><span class="vg-coin">🏁 <b>${n}/${L.length}</b></span><span class="grow"></span>${[['quest','📜','Nhiệm vụ',vgQuest],['shop','🛒','Cửa hàng',vgShop],['hero','🎒','Nhân vật',vgHero]].map(x=>`<button class="rm-b" data-p="${x[0]}"><i>${x[1]}</i>${x[2]}</button>`).join('')}`;
    h.querySelectorAll('[data-p]').forEach(b=> b.onclick = ()=>{ sfx('tap'); ({quest:vgQuest, shop:vgShop, hero:vgHero})[b.dataset.p](); }); return; }
  const full = sgEl('vg').classList.contains('full');
  h.innerHTML = `${me}<span class="grow"></span>${VG.phone()?'':`<button class="vg-ib" id="vgFs" aria-label="${full?'Thu nhỏ':'Toàn màn hình'}">${full?'↙':'⛶'}</button>`}<button class="vg-ib" id="vgHm" aria-label="Về trang chủ">🏠</button><button class="vg-ib quit" id="vgOut">✕ Thoát</button>`;
  if(sgEl('vgFs')) sgEl('vgFs').onclick = ()=> vgFull(!full); sgEl('vgOut').onclick = vgHome; sgEl('vgHm').onclick = ()=> goHome();
}
function vgCoins(n){ const s = vgS(); s.coins += n; const c = sgEl('vgCoin'); if(c){ c.querySelector('b').textContent = s.coins; c.classList.remove('up'); void c.offsetWidth; c.classList.add('up'); } }
/* về lại đường chơi, đưa chặng vừa chơi vào giữa màn hình */
function vgHome(){ const id = SGX && SGX.id; showGame(); const b = id && document.querySelector(`.rm-n[data-id="${id}"]`); if(b) b.scrollIntoView({block:'center'}); }

/* ---------- bảng nổi ---------- */
function vgSheet(title, html, cls){ const s = sgEl('vgSheet'); s.hidden = false; s.className = 'vg-sheet '+(cls||''); s.innerHTML = `<div class="vg-card" role="dialog" aria-label="${title.replace(/<[^>]+>/g,'')}"><header><h3>${title}</h3><button class="vg-x vg-hm" data-home aria-label="Về trang chủ">🏠</button><button class="vg-x" data-close aria-label="Đóng">✕</button></header><div class="vg-cb">${html}</div></div>`; s.onclick = e=>{ if(e.target.closest('[data-home]')) return goHome(); if((e.target===s && !s.dataset.ar) || e.target.closest('[data-close]')) vgClose(); }; return s; }
function vgClose(){ const s = sgEl('vgSheet'); if(!s || s.hidden) return; const ar = s.dataset.ar; if(ar){ delete s.dataset.ar; arStop(); ttsStop(); try{ speechSynthesis.cancel(); }catch(e){} } s.hidden = true; s.innerHTML = ''; if(ar && sgEl('rmMap')){ vgHud(); rmDraw(); } }
function vgToast(t){ const d = document.createElement('div'); d.className = 'vg-toast'; d.innerHTML = t; const v = sgEl('vg'); if(!v) return; v.appendChild(d); setTimeout(()=> d.remove(), 3200); }
const VG_Q = [['play','Chơi 3 game',3,20],['ok','Trả lời đúng 25 câu',25,20],['castle','Công phá lâu đài 1 lần',1,15]];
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
function vgHero(){ const S = vgSheet('🎒 Nhân vật của em', `<div class="ar-pick vg-pick">${AR_CHARS.map(c=>`<button data-c="${c.id}" class="${c.id===avatarId()?'sel':''}">${charSvg(c.id)}${c.name}<small class="role">${c.role}</small></button>`).join('')}</div><p class="vg-sub">Mũ và thú cưng mua ở 🛒 Cửa hàng.</p>`); S.querySelectorAll('[data-c]').forEach(b=> b.onclick = ()=>{ state.avatar = b.dataset.c; saveProgress(); sfx('tap'); vgHud(); vgHero(); }); }

/* ---------- thẻ giới thiệu trước khi chơi ---------- */
function vgIntro(id){
  const f = vgInfo(id), L = sgS(state.currentTopic)==='L', pic = `<div class="rm-hero"><img src="img/game/${f.im}.webp" alt=""></div>`;
  const noTts = !f.ar && L && !('speechSynthesis' in window);
  const S = vgSheet(f.t, `${pic}<p>${f.d}</p>${f.st!=null?`<p>${vgStars(f.st)}</p>`:''}${noTts?'<p class="rt-bad">Trình duyệt này không đọc được thành tiếng. Em mở bằng Chrome, Edge hoặc Safari nhé.</p>':''}
    <div class="vg-go"><button class="ar-btn big" data-c="0">▶ Chơi</button>${f.ar?'':'<button class="ar-btn ghost" data-c="1">🎯 Thử thách</button>'}</div>${f.ar?'':`<p class="mut">Thử thách: ít thời gian hơn${L?', mỗi đoạn nghe tối đa 2 lần':''}, câu nào không cần gợi ý thì được gấp đôi xu.</p>`}`);
  S.querySelectorAll('[data-c]').forEach(b=> b.onclick = ()=> f.ar ? vgArcade(f.ar) : sgStart(id, b.dataset.c==='1'?'check':'practice'));
}
function vgArcade(k){
  const s = vgSheet(k.startsWith('x:') ? vgInfo(k).t : (AR_MODES.find(x=>x.id===k)||{}).title, `<div class="ar-wrap"><div class="ar-panel" id="arPanel"><div id="arStage"></div></div></div>`, 'wide'); s.dataset.ar = 1; AR.group = 'game'; startArMode(k);
}
(function(){ const _l = showLevelUp; showLevelUp = function(){ if(sgEl('vg') && sgEl('panel-game').classList.contains('active')) return vgToast(`🎉 Lên cấp ${state.level}!`); return _l.apply(this,arguments); };
  const _f = arFinish; arFinish = function(game, correct, total, miss, opts){ _f(game, correct, total, miss, opts); const b = ((state.gameBest||{})[state.currentTopic]||{})[game]||0, c = correct*2+b*3; if(AR.group==='game' && sgEl('vgSheet')){ vgCoins(c); vgDay('play',1); vgDay('ok',correct); const o = sgEl('arOther'), p = document.querySelector('#arStage .ar-result p'); if(p) p.insertAdjacentHTML('beforeend', ` · +${c} xu 🪙`); if(o){ o.textContent = 'Về đường chơi'; o.onclick = vgClose; } saveProgress(); } };
  const _s = startArMode; startArMode = function(m){ if(m.startsWith('x:')){ if(!sgEl('arStage')) return; arStop(); AR.mode = m; return pxRun[m.slice(2)](pxData(null,m.slice(2))); } const g = (AR_MODES.find(x=>x.id===m)||{}).group; if(AR.group==='game' && g==='game' && !sgEl('arStage')){ if(!sgEl('vg')) return; return vgArcade(m); } return _s(m); }; })();

/* =================== MỘT LƯỢT CHƠI =================== */
function sgStart(id, mode){
  const tid = state.currentTopic, S = sgS(tid); if(SGX) clearInterval(SGX.tm);
  ttsStop(); vgClose(); if(!sgEl('vg3d')) vgShell();
  const X = SGX = {tid, id, S, U:{s:[]}, L:[], Us:[], mode, i:0, hints:0, combo:0, best:0, done:false, g:SG[S][id]};
  X.beats = sgMix(X); X.U = {s:[]};
  if(Village.ok) Village.V.onPick = i=>{ const b = document.querySelector(`#vgQ [data-v="${i}"]`); if(b) b.click(); };
  sgScene(X.beats); vgHud(); sgStep();
}
function sgScene(B){
  const X = SGX, pic = sgEl('vgPic'); pic.hidden = true; pic.innerHTML = '';
  X.sc = Village.ok && Village.V.r ? Village.play(X.g.sc, {n:B.length}) : {good(){},bad(){},end(){}};
}
/* sang bài nghe hoặc bài đọc khác trong cùng một game */
function sgTurn(b){ const X = SGX; X.U = b.U; X.L = sgLines(b.U); ttsStop(); }
/* báo cho cảnh 3D biết bảng câu hỏi cao bao nhiêu */
function vgFit(){ const q = sgEl('vgQ'), v = sgEl('vg'); if(v && q) v.style.setProperty('--qh', q.offsetHeight+'px'); }
function sgParas(U){ const P = []; U.s.forEach((s,i)=>{ if(s.p || !P.length) P.push([]); P[P.length-1].push(i); }); return P; }
function sgScript(U, S){
  if(S==='R') return sgParas(U).map(p=>`<p>${p.map(i=>escHtml(U.s[i].t)).join(' ')}</p>`).join('');
  return sgLines(U).map(s=>`<p>${U.sp.length>1?`<b>${escHtml(U.sp['ABC'.indexOf(s.v)]||'')}:</b> `:''}${escHtml(s.t)} ${sgSaySrc(s)}</p>`).join('');
}
/* thanh nghe: mỗi câu hỏi chỉ phát đúng đoạn ngắn của nó */
function sgRadio(b){ return b.say ? `<div class="vg-rad"><button class="ar-btn" id="rdGo">🔊 Nghe</button>${SGX.mode==='check'?'':'<button class="ar-btn ghost" id="rdSlow">🐢 Chậm</button>'}<small id="rdMsg"></small></div>` : ''; }
function sgRadioBind(b){
  const X = SGX, ck = X.mode==='check', go = sgEl('rdGo'); if(!go) return; b.pl = b.pl||0;
  const play = slow=>{ if(ck && b.pl>=2) return; b.pl++; if(ck){ sgEl('rdMsg').textContent = `Đã nghe ${b.pl}/2 lần`; go.disabled = b.pl>=2; } b.wait = b.pl===1; ttsPlay([].concat(b.say), {rate: slow?.65:.92, end:()=>{ b.wait = false; }}); };
  b.play = play; go.onclick = ()=> play(); if(sgEl('rdSlow')) sgEl('rdSlow').onclick = ()=> play(1);
}
/* thời gian cho mỗi câu: 20 giây, cộng thêm khi phải gõ, xếp hoặc đọc đoạn dài. Đồng hồ đợi phát xong lần nghe đầu. */
function sgTime(b){ const n = (b.rd||0)/2.2 + (b.quote ? pxW(String(b.quote).replace(/<[^>]+>/g,' '), (b.o||[]).map(o=>o.t))/2 : 0); return Math.round(({ty:30,gp:45,or:45,ev:22}[b.k]||20) + n) * (SGX.mode==='check'?.7:1); }
/* câu nào cũng có gợi ý: lời nhắc riêng, hoặc loại bớt một đáp án sai */
function sgHintGo(b){
  const X = SGX; X.hints++; b.hu = 1; let t = typeof b.hint==='function' ? b.hint() : b.hint;
  if(!t){ const w = b.k==='ch' ? b.o.map((x,j)=>j).filter(j=>!b.o[j].ok) : []; if(w.length>1){ const j = w[Math.floor(Math.random()*w.length)], e = document.querySelector(`#sgBody .vg-o[data-v="${j}"]`); if(e){ e.disabled = true; e.classList.add('dim'); } t = `Đáp án ${b.lab?b.lab[j]:'ABCDEFGH'[j]} không đúng.`; } else t = 'Đọc lại câu hỏi thật chậm nhé.'; }
  sgEl('sgFb').innerHTML = `<p class="hint">💡 ${t}</p>`; vgFit();
}
function sgStep(){
  const X = SGX, b = X.beats[X.i]; if(!b) return sgFinish(); if(b.U && b.U!==X.U) sgTurn(b);
  clearInterval(X.tm); ttsStop(); const q = sgEl('vgQ'); q.hidden = false; q.className = 'vg-q k-'+b.k; b.t = b.t || sgTime(b);
  q.innerHTML = `<div class="vg-seg">${X.beats.map((r,j)=>`<i class="${r.r?(r.r.good?'ok':'no'):j===X.i?'now':''}"></i>`).join('')}</div><div class="vg-tm"><u id="vgTm"></u></div>
    <div class="vg-qh"><span class="vg-gn">${X.g.ic} ${X.g.t}</span>${X.combo>1?`<span class="vg-cb2">🔥 ${X.combo}</span>`:''}<span class="grow"></span><span class="vg-sec" id="vgSec">⏱ ${Math.ceil(b.t)}</span><button class="vg-mini" id="qHt">💡 Gợi ý</button></div>
    ${sgRadio(b)}<div class="vg-qb" id="sgBody">${b.quote?`<blockquote>${b.quote}</blockquote>`:''}<p class="vg-qt">${b.q}</p>${SG_UI[b.k].html(b)}</div><div id="sgFb" aria-live="polite"></div>`;
  if(X.sc.step) X.sc.step(X.i);
  if(X.sc.opts && b.slot!==0) X.sc.opts(b.k==='ch' ? b.o.map((_,j)=> b.lab?b.lab[j]:'ABCDEFGH'[j]) : []);
  sgEl('qHt').onclick = ()=>{ sgEl('qHt').disabled = true; sgHintGo(b); };
  vgFit(); sgRadioBind(b); SG_UI[b.k].bind(b, r=> sgJudge(b, r)); q.scrollTop = 0;
  if(b.say){ b.wait = true; setTimeout(()=>{ if(SGX===X && X.beats[X.i]===b && b.play && !b.r && !b.pl) b.play(); }, 420); }
  let left = b.t; const u = sgEl('vgTm'), sec = sgEl('vgSec');
  X.tm = setInterval(()=>{ if(document.hidden || b.wait || !u.isConnected) return; left -= .1; u.style.width = Math.max(0,left/b.t*100)+'%'; const n = Math.max(0,Math.ceil(left)); sec.textContent = '⏱ '+n; sfxTick(left); sec.classList.toggle('low', n<=5); if(left<=0){ clearInterval(X.tm); if(!b.r) sgJudge(b, {sc:0, tot:1, mine:'(hết giờ)', right:SG_UI[b.k].key?SG_UI[b.k].key(b):'', v:null, out:1}); } }, 100);
}
/* chấm một nhịp: r = {sc, tot, mine, right, v} */
function sgJudge(b, r){
  const X = SGX; if(!X || b.r) return; clearInterval(X.tm);
  r.good = r.sc===r.tot; r.q = b.rq || b.q; r.why = [r.w||'', b.why||''].filter(Boolean).join(' '); r.ev = b.ev; b.r = r;
  if(b.words) b.words.forEach(w=> learnCredit(w, r.good, 'game'));
  X.combo = r.good ? X.combo+1 : 0; X.best = Math.max(X.best, X.combo);
  if(r.good){ sfx('good'); X.sc.good(X.combo, r.v); { const c = X.mode==='check' && !b.hu ? 2 : 1; vgCoins(c); X.earn = (X.earn||0)+c; } vgDay('ok',1); } else { sfx('bad'); X.sc.bad(r.v); }
  SG_UI[b.k].lock(b, r); const body = sgEl('sgBody'); body.querySelectorAll('button:not([data-say]):not([data-clip]),input').forEach(z=> z.disabled = true); if(sgEl('qHt')) sgEl('qHt').remove();
  const last = X.i>=X.beats.length-1;
  sgEl('sgFb').innerHTML = `<div class="fb ${r.good?'ok':r.sc?'half':'no'}"><div><b>${r.good?(X.combo>=3?`Tuyệt! ${X.combo} câu liên tiếp`:'Đúng rồi!'):r.sc?`Đúng ${r.sc}/${r.tot}`:r.out?'Hết giờ rồi':'Chưa đúng'}</b>${!r.good&&r.right?` Đáp án: <b class="in">${r.right}</b>`:''}${r.why?`<div>${r.why}</div>`:''}</div><button class="ar-btn big" id="sgOk">${last?'Xem kết quả':'Tiếp →'}</button></div>`;
  const n = sgEl('sgOk'); n.onclick = ()=>{ if(SGX!==X) return; X.i++; sgStep(); }; n.focus({preventScroll:true}); if(r.good && !last) setTimeout(()=>{ if(SGX===X && n.isConnected && !TTS.on) n.click(); }, b.aft?4200:r.why?2600:1400); sgEl('vgQ').scrollTop = sgEl('vgQ').scrollHeight; vgFit(); ttsStop(); if(b.aft) ttsPlay([].concat(b.aft));
}
/* các kiểu trả lời */
const SG_UI = {
  ch:{ html:b=> `<div class="vg-op n${b.o.length} ${b.o.some(x=>x.t.length>60)?'long':''}">${b.o.map((x,j)=>`<button class="vg-o c${j%4}" data-v="${j}"><i>${b.lab?b.lab[j]:'ABCDEFGH'[j]}</i><span>${x.h||escHtml(x.t)}</span></button>`).join('')}</div>`,
    bind(b, go){ document.querySelectorAll('#sgBody .vg-o').forEach(x=> x.onclick = ()=>{ const v = +x.dataset.v, o = b.o[v]; go({sc:o.ok?1:0, tot:1, v, mine:escHtml(o.t), right:escHtml(b.o.find(z=>z.ok).t), w:!o.ok&&o.w?escHtml(o.w)+'.':''}); }); },
    key:b=> escHtml(b.o.find(z=>z.ok).t),
    lock(b, r){ document.querySelectorAll('#sgBody .vg-o').forEach((x,j)=>{ if(b.o[j].ok) x.classList.add('right'); else if(j===r.v) x.classList.add('wrong'); else x.classList.add('dim'); }); } },
  ty:{ html:b=> `<div class="vg-ty">${b.line?`<p class="sg-line">${b.line.replace('___','<input class="tk-in" id="tyI" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Câu trả lời">')}</p>`:'<input class="tk-in wide" id="tyI" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Câu trả lời">'}<button class="ar-btn big" id="tyG">Gửi</button></div>`,
    bind(b, go){ const i = sgEl('tyI'), f = ()=>{ const v = i.value.trim(); if(!v){ sgEl('sgFb').innerHTML = '<p class="hint">Em gõ thử nhé.</p>'; return; } const A1 = [].concat(b.a), ok = A1.some(a=> tkSame(v,a) || sgNorm(v)===sgNorm(a)), pl = x=> sgNorm(x).replace(/ies$/,'y').replace(/(ch|sh|x|ss)es$/,'$1').replace(/s$/,''), post = !ok && A1.find(a=> /[a-z]/i.test(a) && pl(a)===pl(v)); if(post) return go({sc:0, tot:1, mine:escHtml(v), right:escHtml(post), w:`<b>Bóng trúng cột dọc!</b> Đúng từ rồi, nhưng ${sgNorm(post).length>sgNorm(v).length?'thiếu':'thừa'} đuôi số nhiều.`}); go({sc:ok?1:0, tot:1, mine:escHtml(v), right:escHtml([].concat(b.a)[0]), w:!ok&&b.diff?`<span class="sg-diff">${sgDiff(v,[].concat(b.a)[0])}</span>`:''}); }; sgEl('tyG').onclick = f; i.onkeydown = e=>{ if(e.key==='Enter'){ e.preventDefault(); e.stopPropagation(); f(); } }; if(!VG.phone()) i.focus({preventScroll:true}); },
    key:b=> escHtml([].concat(b.a)[0]), lock(b, r){ sgEl('tyI').classList.add(r.good?'good':'bad'); } },
  gp:{ html:b=> `<div class="vg-ty"><p class="sg-line">${b.tk.map((x,i)=> b.ix.includes(i)?`<input class="tk-in xs" data-g="${i}" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Từ thứ ${i+1}">${escHtml(x.replace(/^[A-Za-z']+/,''))}`:escHtml(x)).join(' ')}</p><button class="ar-btn big" id="tyG">Đặt ván</button></div>`,
    bind(b, go){ const I = [...document.querySelectorAll('#sgBody [data-g]')], f = ()=>{ if(I.every(x=>!x.value.trim())){ sgEl('sgFb').innerHTML = '<p class="hint">Em nghe và điền thử nhé.</p>'; return; } go({sc:I.filter(x=> sgCl(x.value)===sgCl(b.tk[+x.dataset.g])).length, tot:I.length, mine:I.map(x=>escHtml(x.value||'…')).join(' / '), right:b.ix.map(i=>sgCl(b.tk[i])).join(' / ')}); }; sgEl('tyG').onclick = f; I.forEach((x,j)=> x.onkeydown = e=>{ if(e.key==='Enter'){ e.preventDefault(); if(I[j+1]) I[j+1].focus(); else f(); } }); if(!VG.phone()&&I[0]) I[0].focus({preventScroll:true}); },
    key:b=> b.ix.map(i=>sgCl(b.tk[i])).join(' / '), lock(b){ document.querySelectorAll('#sgBody [data-g]').forEach(x=> x.classList.add(sgCl(x.value)===sgCl(b.tk[+x.dataset.g])?'good':'bad')); } },
  or:{ html:b=> `<div class="sg-seq ${b.ic?'st':''}" id="sqA"></div><div class="sg-pool ${b.ic?'st':''}" id="sqB"></div>`, key:b=> escHtml(b.c.join(b.ic?' → ':' ')),
    bind(b, go){ const L = shuffle(b.c.map((t,i)=>({t,i}))), sel = [], sep = b.ic?' → ':' ', card = x=> b.ic?`<i>${b.ic[x.i]}</i>${escHtml(x.t)}`:escHtml(x.t); if(L.every((x,j)=>x.i===j)) L.reverse(); const draw = ()=>{ sgEl('sqA').innerHTML = sel.length?sel.map((k,j)=>`<button data-u="${j}">${card(L[k])}</button>`).join(''):`<small>${b.ic?'Bấm từng bước theo thứ tự em nghe được.':'Bấm từng cụm theo thứ tự em nghe được.'} Bấm lại để bỏ ra.</small>`; sgEl('sqB').innerHTML = L.map((x,k)=> sel.includes(k)?'':`<button data-k="${k}" data-t="${escHtml(x.t)}">${card(x)}</button>`).join('') + (sel.length===L.length?`<button class="ar-btn big" id="sqG">${b.go||'Đặt ván'}</button>`:''); sgEl('sqB').querySelectorAll('[data-k]').forEach(z=> z.onclick = ()=>{ sfx('tap'); sel.push(+z.dataset.k); draw(); }); sgEl('sqA').querySelectorAll('[data-u]').forEach(z=> z.onclick = ()=>{ sel.splice(+z.dataset.u,1); draw(); }); if(sgEl('sqG')) sgEl('sqG').onclick = ()=>{ b.sel = sel.map(k=>L[k].t); const ok = b.sel.every((t,j)=> t===b.c[j]); go({sc:ok?1:0, tot:1, mine:escHtml(b.sel.join(sep)), right:escHtml(b.c.join(sep))}); }; }; draw(); },
    lock(b){ sgEl('sqA').querySelectorAll('button').forEach((z,j)=> z.classList.add((b.sel||[])[j]===b.c[j]?'ok':'no')); } }
};
function sgFinish(){
  const X = SGX, R = X.beats.filter(b=>b.r).map(b=>b.r), sum = (k,e)=> R.filter(r=>!!r.ev===e).reduce((a,r)=>a+r[k],0); let sc = sum('sc',false), tot = sum('tot',false), ev = sum('sc',true), et = X.beats.filter(b=>b.ev).length;
  ttsStop(); clearInterval(X.tm); X.done = true; const acc = tot?sc/tot:0, st = sgStarOf(Math.round(acc*100)), garden = X.id==='G';
  const rec = {sc, tot, ev, et, mode:X.mode, hints:X.hints, at:Date.now()}; let first = false, r = null;
  if(!garden){ const T = (state.skillGames = state.skillGames||{})[X.tid] = (state.skillGames||{})[X.tid]||{}; r = T[X.id]; first = !r; if(first) r = T[X.id] = {n:1, first:rec, best:rec, last:rec}; else { r.n++; r.last = rec; if(acc > sgPct(r.best)/100) r.best = rec; } } else { const s = vgS(); s.gd = s.gd||{}; s.gd[X.tid] = Math.max(s.gd[X.tid]||0, st); }
  const xp = Math.round(sc*3+ev*2)+(first?10:0), bonus = st*5*(X.mode==='check'?2:1)+(first?10:0), s = vgS(); if(xp) addXp(xp); vgCoins(bonus); X.earn = (X.earn||0)+bonus; vgDay(garden?'castle':'play',1);
  let chest = ''; if(first){ s.n = (s.n||0)+1; if(s.n%3===0){ const c = 25+Math.floor(Math.random()*4)*5; vgCoins(c); X.earn += c; chest = `<p class="vg-chest">🎁 Rương thưởng sau 3 game mới: +${c} xu</p>`; } }
  saveProgress(); updateSectionScores(); X.sc.end(acc>=.5); sfxCelebrate(st||1); if(st>=2) fireConfetti(st===3?40:22);
  const q = sgEl('vgQ'); q.className = 'vg-q end'; vgHud(); const go = vgNext();
  q.innerHTML = `<div class="vg-end"><h3>${garden?(acc>=.5?'Lâu đài địch đã sập!':'Lâu đài địch vẫn đứng vững. Thử lại nhé!'):st===3?'Xuất sắc!':st===2?'Giỏi lắm!':st===1?'Cố thêm chút nữa!':'Xem chữa bài rồi thử lại nhé!'}</h3><div class="vg-big">${vgStars(st)}</div>
    <div class="sg-kpi"><div><b>${sc}/${tot}</b><span>Trả lời đúng</span></div>${et?`<div><b>${ev}/${et}</b><span>${X.id==='6'&&X.S==='L'?'Đoán trước đúng':'Bằng chứng đúng'}</span></div>`:''}<div><b>${X.best}</b><span>Chuỗi đúng dài nhất</span></div><div><b>+${X.earn}</b><span>Xu</span></div><div><b>+${xp}</b><span>XP</span></div></div>${chest}
    ${garden?'':`<p class="mut">${first?`Đây là kết quả lần đầu${X.hints?`, em dùng ${X.hints} gợi ý`:''}.`:`Lần đầu em đạt ${sgPct(r.first)}%, tốt nhất ${sgPct(r.best)}%.`}</p>`}
    <div class="vg-go c">${go?`<button class="ar-btn big" id="enN">Tiếp: ${vgInfo(go.id).t} →</button>`:''}<button class="ar-btn" id="enA">↻ Chơi lại</button><button class="ar-btn ghost" id="enH">Về đường chơi</button></div>
    <details class="vg-rv" ${st<3?'open':''}><summary>Chữa bài (${R.filter(x=>!x.good).length} câu sai)</summary><ol class="sg-rev">${R.map(x=>`<li class="${x.good?'ok':'no'}"><b>${x.q}</b><div>Em trả lời: ${x.mine}${x.good||!x.right?'':` · Đáp án: <b>${x.right}</b>`}</div>${x.why?`<div class="why">${x.why}</div>`:''}</li>`).join('')}</ol></details>
    ${X.Us.length?`<details class="vg-rv"><summary>${X.S==='L'?'Xem lời bài nghe':'Xem lại bài đọc'}</summary>${X.Us.map(U=>`<h4>${escHtml(U.title)}</h4>${sgScript(U,X.S)}`).join('')}</details>`:''}</div>`;
  sgEl('enA').onclick = ()=> sgStart(X.id,X.mode); sgEl('enH').onclick = vgHome; if(sgEl('enN')) sgEl('enN').onclick = ()=>{ vgHome(); vgIntro(go.id); }; q.scrollTop = 0; vgFit();
}

/* =================== DỰNG CÂU HỎI =================== */
const sgCl = x=> x.toLowerCase().replace(/[’]/g,"'").replace(/[^a-z']/g,'');
function sgWords(n){ const L = vocabOf(SGX.tid), k = w=>{ const e = state.srs[statusKey(SGX.tid,w.word)]; return (e?e.box:0)-(vgDue(w)?3:0); }; return shuffle(L.slice()).sort((a,b)=>k(a)-k(b)).slice(0,n); }
function sgOthers(w, n, f){ const L = shuffle(vocabOf(SGX.tid).filter(x=>x!==w && x.viet!==w.viet && x.meaning!==w.meaning && !tooClose(x.word,w.word))); return L.filter(x=>x.pos===w.pos).concat(L.filter(x=>x.pos!==w.pos)).slice(0,n).map(f); }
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
const qType = w=>({k:'ty', say:{t:w.word}, a:w.word, diff:1, q:`Gõ từ em nghe được <small>(${escHtml(w.viet)})</small>`, rq:escHtml(w.viet), words:[w], why:sgWordWhy(w), hint:()=>`${/ /.test(w.word)?`Gồm ${w.word.split(' ').length} từ`:`Từ có ${w.word.length} chữ cái`}, bắt đầu bằng “${w.word[0]}”.`});
function qCollo(w){ const full = (w.mnemonic||{}).text||'', gap = full.replace(new RegExp(w.word.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+"(e?s|ed|d)?\\b",'i'),'______'); if(!full || gap===full) return qDef(w); return wB(w,{o:wOp(w,'word'), q:`Hoàn thành cụm từ: “${escHtml(gap)}” <small>(${escHtml(w.viet)})</small>`, rq:gap, aft:{t:full}, why:`Cụm từ: <b class="in">${escHtml(full)}</b>. `+sgWordWhy(w), hint:()=>`Từ bắt đầu bằng “${w.word[0]}”.`}); }
function qExam(w){ const ex = gapEx(w), gap = ex.replace(new RegExp('\\b'+w.word.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+"(e?s|ed|d)?\\b",'i'),'______'); if(gap===ex) return qViet(w); return wB(w,{o:wOp(w,'word'), q:`“${escHtml(gap)}”`, rq:gap, aft:{t:ex}, hint:()=>`Nghĩa: ${escHtml(w.viet)}`}); }
/* từ đồng nghĩa: đáp án đúng đứng đầu trong dữ liệu */
function qSyn(w){ const y = (sgAll(SGX.tid).syn||{})[w.word]; return y ? wB(w,{o:sgOpts(y), q:`Từ hoặc cụm nào gần nghĩa nhất với <b class="big">${escHtml(w.word)}</b>?`, rq:`Đồng nghĩa với ${w.word}`, hint:()=>`Nghĩa: ${escHtml(w.viet)}`}) : qMean(w); }
/* chỗ trống là từ vựng của unit có trong câu (tối đa 2 từ), kể cả khi từ đó đổi đuôi */
const SG_IRR = {undertake:'undertook|undertaken',withdraw:'withdrew|withdrawn',sow:'sown',found:'founded',proliferate:'proliferat\\w*'};
function vocSpans(t, first){
  const tk = t.split(' ').map(sgCl), stem = x=>{ const c = sgCl(x).replace(/[^a-z']/g,''); return c.length>4 ? c.replace(/(e|y)$/,'') : c; }, out = [];
  const L = vocabOf(SGX.tid), W = first ? [first, ...L.filter(w=>w!==first)] : L;
  W.slice().sort((x,y)=> (y===first)-(x===first) || y.word.length-x.word.length).forEach(w=>{ if(out.length>1) return; const p = w.word.toLowerCase().split(' ').flatMap(x=> x.split('-').length>1 ? [x] : [x]);
    for(let i=0;i+p.length<=tk.length;i++){ const ok = p.every((x,j)=>{ const a = tk[i+j], b = sgCl(x); return a===b || (b.length>3 && new RegExp('^'+stem(x)+'(e|y|es|ed|s|d|ing|ies|ied|er|ers|ned|ning)?$').test(a)) || (SG_IRR[x] && new RegExp('^('+SG_IRR[x]+')$').test(a)); }); if(ok && !out.some(o=> i<o.i+o.n && o.i<i+p.length)){ out.push({i, n:p.length, w}); break; } } });
  return out;
}
function qVoc(t, say, first){
  const sp = vocSpans(t, first), tk = t.split(' '); if(!sp.length) return null; const ix = sp.flatMap(o=> Array.from({length:o.n},(_,j)=>o.i+j)).sort((a,b)=>a-b);
  return {k:'gp', say, tk, ix, words:sp.map(o=>o.w), q:'Nghe rồi điền từ còn thiếu', rq:escHtml(t), hint:()=> sp.map(o=>`${escHtml(o.w.viet)}: ${tk.slice(o.i,o.i+o.n).map(x=> sgCl(x).slice(0,2)+'…').join(' ')}`).join(' ; '), why:sp.map(o=>sgWordWhy(o.w)).join('<br>')};
}
function qChunk(t, say, w){ const tk = t.split(' '), n = Math.min(6, Math.max(3, Math.round(tk.length/2.6))), c = []; let i = 0; for(let k=0;k<n;k++){ const m = Math.round((tk.length-i)/(n-k)); c.push(tk.slice(i,i+m).join(' ')); i += m; } return {k:'or', say, c, words:w?[w]:null, q:'Nghe rồi xếp các cụm theo đúng thứ tự', rq:'Xếp câu theo thứ tự nghe được', why:`${sgSaySrc(say)} Người nói ngắt hơi theo cụm, không đọc rời từng từ.`, hint:`Bắt đầu bằng: “${escHtml(c[0])}”`}; }
const sgQuote = e=> e && e.length ? e.slice(0,2).map(i=>`<q>${escHtml(SGX.U.s[i].t)}</q>${SGX.S==='L'?' '+sgSaySrc(SGX.L[i]):''}`).join(' ') : '';
const sgCut = r=> SGX.L.slice(r[0], r[1]+1);
/* một lượt chơi: trộn câu của các bài trong unit */
function sgMix(X){
  const {id, tid} = X, A = sgAll(tid), P = [A.m1, A.m2].filter(U=> ((U.g||{})[id]||[]).length);
  if(id==='G' || id==='1' || id==='3') return sgBuild(X);
  const Q = shuffle(shuffle(P).flatMap(U=> U.g[id].map((it,i)=>({U,it,i})))).slice(0, id==='6'?6:5); if(id==='6') Q.sort((a,b)=> P.indexOf(a.U)-P.indexOf(b.U) || a.i-b.i);
  const out = Q.flatMap(q=>{ X.U = q.U; X.L = sgLines(q.U); if(id==='6' && !X.Us.includes(q.U)) X.Us.push(q.U); return SG_MK[q.it.k](q.it, X).map(b=> Object.assign(b, {U:q.U})); });
  X.L = []; return out;
}
function sgBuild(X){
  const {S, id} = X, L = S==='L';
  if(id==='G') return sgWords(10).map((w,j)=> Object.assign(j%5===0 ? qSyn(w) : j%5===1 ? qExam(w) : j%5===2 ? (L?qHear(w):qDef(w)) : j%5===3 ? qCollo(w) : qType(w), {t:j%5===4?30:20}));
  if(id==='1') return sgWords(10).map((w,j)=> Object.assign(L ? (j%3===1?qSound(w):j%3===2?qViet(w):qHear(w)) : (j%3===1?qCollo(w):j%3===2?qExam(w):qDef(w)), {t:20}));
  /* Decode the Speech: ưu tiên đoạn audio gốc có từ vựng của unit, thiếu thì đọc câu ví dụ trên flashcard; thêm 2 câu xếp cụm */
  const m = sgAll(X.tid).m1, used = new Set(), D = [], len = t=> t.split(' ').length;
  shuffle(m.s.filter(q=> q.at && len(q.t)>=5 && len(q.t)<=26)).forEach(q=>{ if(D.length>=4) return; const b = qVoc(q.t,{t:q.t, at:q.at, au:m.au}); if(b && !b.words.some(w=>used.has(w))){ b.words.forEach(w=>used.add(w)); D.push(b); } });
  sgWords(40).forEach(w=>{ if(D.length>=6 || used.has(w)) return; const t = len(w.example)<=20 ? w.example : gapEx(w), b = qVoc(t,{t},w); if(b && !b.words.some(x=>used.has(x))){ b.words.forEach(x=>used.add(x)); D.push(b); } });
  const C = shuffle((m.g['3']||[]).filter(d=> len(d.t)<16)).slice(0,2).map(d=> qChunk(d.t,{t:d.t, at:d.at, au:m.au})); return shuffle(D.concat(C));
}
const SG_MK = {
  /* Context Detective: đoán nghĩa, rồi chọn cụm ngắn quyết định nghĩa đó. it.c = [cụm đúng, 3 chi tiết không nói gì về nghĩa] */
  ctx:it=>{ const st = it.w.split(' ')[0], esc = x=> x.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'), has = it.x.toLowerCase().includes(it.w.toLowerCase());
    const hl = escHtml(it.x).replace(new RegExp(has ? esc(it.w)+'\\w*' : '\\b'+esc(st.slice(0,Math.max(3,st.length-2)))+'\\w*','i'), m=>`<b class="hl">${m}</b>`);
    return [{k:'ch', o:sgOpts(it.o), quote:hl, q:`<b class="in">${escHtml(it.w)}</b> ở đây có nghĩa gì?`, rq:`${escHtml(it.w)}: <i>${escHtml(it.x)}</i>`, hint:'Đọc kỹ câu có từ này và câu ngay sau nó.'},
      {k:'ch', slot:0, quote:hl, o:sgOpts(it.c), q:'Chi tiết nào khiến em chắc chắn về nghĩa đó?', rq:`Manh mối của “${escHtml(it.w)}”`, why:`Manh mối: <q>${escHtml(it.c[0])}</q>`, hint:'Thử bỏ từng chi tiết khỏi đoạn: bỏ chi tiết nào thì em không đoán được nghĩa nữa?'}]; },
  pred:it=>{ const gap = escHtml(it.q).replace('___','<u class="gap">&emsp;?&emsp;</u>'), a = [].concat(it.a)[0]; return [{k:'ch', ev:1, quote:gap, q:'Chỗ trống này có thể điền được gì?', rq:`Đoán trước: ${escHtml(it.q)}`, o:sgOpts(it.o,it.w), why:escHtml(it.h), hint:it.n||'Nhìn những từ đứng ngay trước và sau chỗ trống.'}, {k:'ty', a:it.a, line:escHtml(it.q), say:sgCut(it.r), q:'Giờ nghe đoạn ngắn này và điền thông tin thật.', rq:escHtml(it.q), why:`${escHtml(it.y||'')} ${sgQuote(it.e)}`, hint:/\d/.test(a)?`Bắt đầu bằng số ${a[0]}.`:`Bắt đầu bằng chữ “${a[0]}”, có ${a.length} chữ cái.`}]; }
};
addEventListener('keydown', e=>{ if(!SGX || SGX.done || /INPUT|TEXTAREA|SELECT/.test((e.target||{}).tagName||'')) return; const i = '12345678'.indexOf(e.key); if(i<0) return; const b = document.querySelectorAll('#sgBody .vg-o')[i]; if(b && !b.disabled) b.click(); });
