/* ===================================================================
   TRÒ CHƠI KỸ NĂNG: đi theo bản đồ, xưởng chế tạo, khách đổi ý, bắt ý,
   domino, bảng tin, ai nói dối, bẻ ghi tàu, soát báo, bắn bóng bay.
   Nội dung ở js/play-data.js. Chạy trong khung #arStage như game từ vựng.
   Lượt nào cũng có đồng hồ và nút gợi ý; đồng hồ chờ nghe xong lần đầu.
   =================================================================== */
const PX = {
  shoot:{t:'Bắn bóng bay', ic:'🎈', d:'Một câu được nói ra, ba quả bóng bay lên. Bắn quả mang đúng ý của câu đó trước khi bóng bay mất. Bắn nhầm thì quả bóng nước vỡ ướt cả người!'},
  walk:{t:'Người đưa hàng', ic:'🧺', d:'Nghe chỉ đường rồi tự đi trên bản đồ để giao hàng. Rẽ nhầm thì em sẽ gặp lợn, ong, ao bùn… và mất một trái tim.'},
  order:{t:'Khách đổi ý', ic:'🛎️', d:'Khách vừa nói vừa đổi ý. Em lấy đúng thứ khách chốt cuối cùng rồi bấm chuông.'},
  lab:{t:'Xưởng chế tạo', ic:'⚙️', d:'Xếp các bước lên băng chuyền rồi bật máy. Đúng thứ tự thì ra thành phẩm, sai thì ra đồ hỏng, có khi nổ tung cả xưởng. Cẩn thận: bước nói trước chưa chắc đã làm trước!'},
  catch:{t:'Trạm thu ý', ic:'📡', d:'Người nói đi tới đâu, em bắt bong bóng mang ý đó. Có bong bóng nói sai, có bong bóng chưa tới lượt. Cuối cùng chọn quả to nhất: cả bài nói về điều gì?'},
  domino:{t:'Domino kể chuyện', ic:'🁫', d:'Xếp các quân domino để chuyện này kéo theo chuyện kia, rồi đẩy một cái. Sai một quân là cả hàng đứng khựng lại.'},
  train:{t:'Bẻ ghi tàu', ic:'🚂', d:'Mỗi chuyến tàu chở một câu nói. Bẻ ghi cho tàu vào đúng ga trước khi tới chỗ rẽ.'},
  board:{t:'Bảng tin làng', ic:'📌', d:'Mỗi người tới bảng tin với một chuyện riêng. Tìm giúp họ đúng tờ cần đọc trước khi họ mất kiên nhẫn. Có người chẳng tờ nào hợp cả!'},
  liar:{t:'Ai nói dối?', ic:'🕵️', d:'Ba người cùng kể lại một mẩu tin, một người nói ngược lại sự thật. Bắt đúng người. Người nói chuyện không có trong bài thì chỉ là chưa đủ bằng chứng, đừng bắt oan!'},
  fix:{t:'Soát báo', ic:'🖍️', d:'Bản tóm tắt sắp lên máy in mà có 3 chỗ sai. Chạm vào chỗ sai rồi thay bằng từ đúng, trước khi cả làng cười tờ báo.'}
};
const PX_ORDER = ['shoot','walk','order','lab','catch','domino','train','board','liar','fix'];
const pxU = tid=> (tid||state.currentTopic).replace('PRE-','');
const pxData = (tid,k)=> k==='shoot' ? {} : ((window.EX_PLAY||{})[tid||state.currentTopic]||{})[k];
const pxList = tid=> PX_ORDER.filter(k=> pxData(tid,k));
const pxBest = (tid,k)=> ((state.gameBest||{})[tid]||{})['x:'+k];
function pxInfo(k){ const D = pxData(null,k)||{}; return {t:D.t||PX[k].t, ic:PX[k].ic, d:D.ex||PX[k].d, st:pxBest(state.currentTopic,k), ar:'x:'+k, im:'x-'+(D.house?'house':D.town?'town':k)}; }

/* ---------- khung chung ---------- */
const pxE = id=> document.getElementById(id), pxH = escHtml;
/* câu thoại: chuỗi, [giọng, câu] hoặc đoạn cắt audio gốc; đoạn cắt không có chữ thì lấy lời từ bài nghe của unit */
function pxL(x, au){
  if(typeof x==='string') return {v:'A', t:x}; if(Array.isArray(x)) return {v:x[0], t:x[1]};
  let t = x.t; if(!t){ const G = window.EX_GAMES[pxU()]||{}, S = [G.m1,G.m2].filter(m=>m && m.au===au).flatMap(m=>m.s).filter(s=> s.at && s.at[0]>=x.at[0]-.1 && s.at[1]<=x.at[1]+.1); t = S.map(s=>s.t).join(' '); }
  return {v:'A', t, at:x.at, au};
}
const pxTx = L=> L.map(l=>`<p>${pxH(l.t)}</p>`).join('');
function pxOpen(k, tot, hearts){
  const g = AR.g = {k, ok:0, tot, n:0, hp:hearts||0, HP:hearts||0, hold:0, combo:0, rev:[]};
  arStage().innerHTML = `<div class="px px-${k}"><div class="ar-topbar"><span class="ar-q" id="pxN"></span>${hearts?'<span class="ar-hearts" id="pxHp"></span>':''}<span class="ar-score" id="pxS">⭐ 0</span>${arEndBtn()}</div>${AC_CLOCK}<div id="pxB"></div><div class="px-foot"><div id="pxM" aria-live="polite"></div><button class="ar-btn sun sm" id="pxHt">💡 Gợi ý</button></div></div>`;
  arBindEnd(()=> pxFin(g)); pxHp(g); return g;
}
function pxHp(g){ const e = pxE('pxHp'); if(e) e.innerHTML = '❤️'.repeat(g.hp)+`<span class="lost">${'❤️'.repeat(g.HP-g.hp)}</span>`; }
function pxAdd(g, n){ g.ok += n; if(n>0){ g.combo++; } const s = pxE('pxS'); if(s) s.textContent = '⭐ '+g.ok; }
function pxMsg(t, c){ const m = pxE('pxM'); if(m){ m.className = c||''; m.innerHTML = t||''; } }
function pxHint(fn){ const b = pxE('pxHt'); if(!b) return; b.disabled = false; b.onclick = ()=>{ if(AR.g && AR.g.lock) return; b.disabled = true; sfx('tap'); fn(); }; }
/* đồng hồ: đứng lại khi đang phát lần đầu hoặc khi đang chấm */
function pxClock(sec, out, tick){
  const u = pxE('acBar'), n = pxE('acSec'), g = AR.g; if(!u) return; clearInterval(AR.clk); g.left = sec; g.sec = sec; let last = Date.now();
  const f = ()=>{ if(AR.g!==g || g.dead || !u.isConnected) return clearInterval(AR.clk); const now = Date.now(), dt = (now-last)/1000; last = now; if(!document.hidden && !g.hold && !g.lock) g.left -= dt; u.style.width = Math.max(0,g.left/sec*100)+'%'; n.textContent = Math.max(0,Math.ceil(g.left)); u.parentElement.classList.toggle('low', g.left<=5); if(tick) tick(1-g.left/sec); if(g.left<=0 && !g.lock){ clearInterval(AR.clk); out(); } };
  f(); if(AR.g===g) AR.clk = setInterval(f, 60);
}
/* phát thoại; lần đầu thì giữ đồng hồ. Máy không đọc được thì hiện chữ. */
function pxSay(L, first, end){
  const g = AR.g; if(!g) return; if(first) g.hold = 1; const w = pxE('pxW'); if(w) w.classList.add('on');
  ttsPlay(L, {rate:.92, end:ok=>{ if(AR.g!==g || g.dead) return; g.hold = 0; if(w) w.classList.remove('on'); if(!ok) pxMsg(pxTx(L),'tx'); if(end) end(); }});
}
/* tự đi tiếp sau ms, ai đọc xong sớm thì bấm */
function pxGo(fn, ms){ const g = AR.g; let d = 0; const f = ()=>{ if(d || AR.g!==g || g.dead) return; d = 1; ttsStop(); g.lock = 0; g.hold = 0; fn(); }; const m = pxE('pxM'); if(ms>2200 && m){ const b = document.createElement('button'); b.className = 'ar-btn sm px-go'; b.style.setProperty('--ms', ms+'ms'); b.innerHTML = 'Đi tiếp ▸'; b.onclick = f; m.appendChild(b); } arT(f, ms); }
function pxFin(g){
  if(AR.g!==g || g.dead) return; ttsStop(); clearInterval(AR.clk); const R = g.rev; g.ended = 1;
  arFinish('x:'+g.k, Math.round(g.ok), g.tot, [], {line:g.line ? g.line() : undefined, title:g.title});
  const p = document.querySelector('#arStage .ar-result .ar-row'); if(p && R.length) p.insertAdjacentHTML('beforebegin', `<details class="px-rev"><summary>Xem lại (${R.length})</summary>${R.map(x=>`<div>${x}</div>`).join('')}</details>`);
}
const pxPop = (el,c)=>{ if(!el) return; el.classList.remove(c); void el.offsetWidth; el.classList.add(c); };
const pxHero = ()=> charSvg(avatarId());
const pxRun = {};

/* =================== 1. ĐI THEO BẢN ĐỒ =================== */
const PX_T = (x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><ellipse cy="15" rx="14" ry="5" fill="#0002"/><rect x="-3" y="2" width="6" height="14" rx="2" fill="#8A5A36"/><circle cy="-6" r="15" fill="#4E9E52"/><circle cx="-5" cy="-10" r="8" fill="#6DBB62"/></g>`;
const PX_HS = (x,y,w,h,c)=>`<g transform="translate(${x-w/2} ${y-h/2})"><rect y="5" width="${w}" height="${h}" rx="4" fill="#0002"/><rect width="${w}" height="${h}" rx="4" fill="${c}"/><path d="M0 ${h/2}H${w}M${w/2} 0V${h}" stroke="#0002" stroke-width="2"/></g>`;
const PX_LB = (x,y,t,c)=>`<text x="${x}" y="${y}" fill="${c||'#27506B'}" class="lb">${t}</text>`;
const PX_MAP = {
  fern:{ N:{E:[300,372],C:[300,290],W:[178,290],G:[62,290],O:[178,185],T:[425,290],K:[545,290],S:[425,185],P:[300,212],L:[226,150],R:[374,150],N:[300,88],H:[150,75],B:[470,75]},
    E:'EC CW WG WO CT TK TS SB CP PL PR LN RN NH NB', wide:'EC CW CT CP',
    X:{G:['🐷','Ụt ịt! Em ngã vào chuồng lợn.'],O:['🍎','Bộp! Táo rụng trúng đầu em.'],K:['🚌','Xe buýt chạy qua, bùn bắn đầy người.'],S:['🐴','Con ngựa nhai mất mũ của em!'],R:['🦆','Đàn vịt đuổi em chạy quanh ao.'],L:['💦','Trượt chân! Em lội cả giày xuống ao.'],H:['🐝','Ong đuổi! Chạy mau!'],B:['🌾','Cả đống rơm đổ ụp lên đầu em.'],W:['🐔','Gà mổ vào chân em, cục cục!'],N:['🪿','Con ngỗng to đứng chặn đường.'],T:['🐈','Con mèo phóng qua, em ngã ngồi.'],P:['🪨','Vấp phải hòn đá to!'],C:['💨','Gió thổi bay mất bản đồ của em.'],E:['🚧','Ra tới cổng rồi mà hàng vẫn chưa giao!']},
    d:`<ellipse cx="300" cy="150" rx="52" ry="40" fill="#8FD0EE"/><ellipse cx="292" cy="142" rx="30" ry="18" fill="#B5E3F6"/>${PX_LB(300,156,'pond')}<rect x="14" y="140" width="92" height="96" rx="12" fill="#D9C06B"/><path d="M26 150V226M44 150V226M62 150V226M80 150V226M96 150V226" stroke="#B99A3E" stroke-width="4"/>${PX_LB(60,196,'wheat field','#5B4300')}<rect x="500" y="150" width="86" height="92" rx="12" fill="#A9D08B"/>${PX_LB(543,200,'cow field','#2C5B1E')}${[[90,120],[225,250],[370,240],[380,40],[230,35],[555,60],[575,360],[480,350],[120,355],[30,360],[210,345],[395,352]].map(p=>PX_T(p[0],p[1],.85)).join('')}` },
  farley:{ N:{K:[300,375],S:[300,312],M:[300,248],A:[178,345],W:[178,215],F:[178,128],T:[238,50],X:[84,62],D:[312,128],G:[430,118],Y:[540,72],Q:[430,218],V:[528,232],R:[415,330]},
    E:'KS SM KA AW WF FT FX FD DG GY GQ QV QR RK', wide:'KA AW WF',
    X:{X:['🦉','Em lạc trong rừng, cú kêu hu hu…'],M:['🪜','Cả chục bậc thang! Em vấp ngã, thùng hàng lăn xuống.'],Y:['🦆','Tõm! Em lội xuống hồ cùng đàn vịt.'],V:['🦢','Thiên nga đuổi em chạy quanh hồ.'],S:['🐴','Ngựa hắt xì vào mặt em!'],A:['🐿️','Con sóc nhảy lên thùng hàng.'],R:['🐕','Chó giữ vườn sủa ầm lên.'],T:['🕊️','Bồ câu bay toán loạn, ị cả lên mũ em.'],D:['🚿','Vòi tưới cỏ bật lên, em ướt sũng.'],G:['🥕','Em giẫm phải luống cà rốt, bác làm vườn quát ầm.'],W:['🐈','Con mèo phóng qua, em ngã ngồi.'],F:['🪨','Vấp phải rễ cây!'],Q:['🕸️','Em vướng cả mặt vào mạng nhện.'],K:['🚗','Ô tô chạy qua, bụi mù mịt.']},
    d:`<path d="M0 0H150Q165 70 128 118Q120 210 60 222Q20 226 0 214Z" fill="#7DB46A"/>${[[28,30],[62,24],[118,28],[40,92],[122,88],[24,140],[66,140],[104,140],[36,188],[78,184]].map(p=>PX_T(p[0],p[1],.95)).join('')}${PX_LB(58,212,'woods','#123F16')}<ellipse cx="548" cy="238" rx="56" ry="74" fill="#8FD0EE"/>${PX_LB(552,290,'larger lake')}<ellipse cx="552" cy="66" rx="44" ry="28" fill="#8FD0EE"/>${PX_LB(548,110,'smaller lake')}${PX_HS(300,190,150,66,'#D98B6A')}${PX_LB(300,196,'Farley House','#fff')}${PX_HS(300,300,64,30,'#C9A06B')}${[[350,60],[490,150],[245,345],[360,345],[350,250],[238,250],[500,360],[60,330],[100,290],[30,280]].map(p=>PX_T(p[0],p[1],.8)).join('')}` }
};
pxRun.walk = D=>{
  const legs = D.r.flatMap(M=> M.g.map((q,i)=>({M, q, i}))), g = pxOpen('walk', legs.length, 6); let M = null, cur, pos, st, bad, busy = 0;
  g.line = ()=> `Giao đúng đường ${g.ok}/${g.tot} kiện hàng`; leg();
  function draw(m){
    const P = PX_MAP[m.m], pt = e=>`M${P.N[e[0]]}L${P.N[e[1]]}`, es = P.E.split(' ');
    pxE('pxB').innerHTML = `<div class="wk-bar"><button class="ar-btn sm" id="wkS">🔊 Nghe lại</button><span class="px-wave" id="pxW"><i></i><i></i><i></i><i></i></span><b id="wkI"></b></div><div class="wk"><svg viewBox="0 0 600 400" aria-hidden="true"><rect width="600" height="400" fill="#C9E4A9"/><path d="M0 60Q160 20 330 70T600 40V0H0ZM0 400V330Q180 380 330 350T600 370V400Z" fill="#BADB97"/>${P.d}<g fill="none" stroke-linecap="round"><path d="${es.map(pt).join('')}" stroke="#B9935B" stroke-width="21"/><path d="${es.map(pt).join('')}" stroke="#F0D9A8" stroke-width="15"/></g><g transform="translate(562 370)"><circle r="20" fill="#fff" stroke="#2B3A55" stroke-width="2.5"/><path d="M0-13L5 3H-5Z" fill="#BB0000"/><text y="15" class="lb" fill="#2B3A55" style="font-size:12px">N</text></g></svg>${Object.keys(P.N).map(k=>`<button class="wk-n" data-n="${k}" style="left:${P.N[k][0]/6}%;top:${P.N[k][1]/4}%" aria-label="Ngã rẽ ${k}"></button>`).join('')}<div class="wk-h" id="wkH">${pxHero()}<em id="wkP"></em></div><div class="wk-b" id="wkB" hidden></div></div>`;
    document.querySelectorAll('.wk-n').forEach(b=> b.onclick = ()=> step(b.dataset.n)); pxE('wkS').onclick = ()=>{ if(!busy) pxSay(cur.L, false); };
    pos = m.a; put(pos);
  }
  function put(n){ const h = pxE('wkH'), p = PX_MAP[M.m].N[n], q = PX_MAP[M.m].N[pos]; h.classList.toggle('left', p[0]<q[0]); h.style.left = p[0]/6+'%'; h.style.top = p[1]/4+'%'; pxPop(h,'go'); }
  function near(){ const E = PX_MAP[M.m].E.split(' '); document.querySelectorAll('.wk-n').forEach(b=>{ const on = E.some(e=> e===pos+b.dataset.n || e===b.dataset.n+pos); b.classList.toggle('on', on); b.classList.remove('tip'); }); }
  function leg(){
    if(g.n>=legs.length) return pxFin(g); const l = legs[g.n]; if(l.M!==M){ M = l.M; draw(M); pxMsg(`Hôm nay giao hàng ở <b>${pxH(M.t)}</b>. Chạm vào ngã rẽ sáng để đi.`); }
    cur = {q:l.q, L:l.q.l.map(x=>pxL(x,M.au))}; st = 0; bad = 0; busy = 0; g.lock = 0; pxE('pxN').textContent = `Kiện ${g.n+1}/${legs.length}`; pxE('wkP').textContent = l.q.i; pxE('wkI').innerHTML = `Giao ${l.q.i} tới đâu nhỉ?`; near();
    pxHint(()=> pxMsg(pxTx(cur.L),'tx')); pxClock(30, late); pxSay(cur.L, true);
  }
  function late(){ hurt(); bad = 1; pxMsg(`Hàng sắp nguội rồi! ${pxTx(cur.L)}`,'tx'); const t = document.querySelector(`.wk-n[data-n="${cur.q.p[st+1]}"]`); if(t) t.classList.add('tip'); if(g.hp>0) pxClock(30, late); else over(); }
  function hurt(){ g.hp = Math.max(0,g.hp-1); pxHp(g); sfx('bad'); }
  function over(){ g.lock = 1; arT(()=> pxFin(g), 1500); }
  function step(n){
    const E = PX_MAP[M.m].E.split(' '), P = PX_MAP[M.m]; if(busy || g.lock || !E.some(e=> e===pos+n || e===n+pos)) return; busy = 1;
    if(n===cur.q.p[st+1]){
      sfx('tap'); put(n); pos = n; st++; near();
      arT(()=>{ busy = 0; if(st<cur.q.p.length-1) return; g.lock = 1; ttsStop(); g.hold = 0; if(!bad){ pxAdd(g,1); } else g.rev.push(`<b>${pxH(cur.q.n)}</b>${pxTx(cur.L)}`); sfx('coin'); const b = document.querySelector(`.wk-n[data-n="${n}"]`); b.dataset.k = cur.q.k; b.dataset.t = cur.q.n; b.classList.add('found'); pxE('wkP').textContent = ''; pxMsg(`${cur.q.k} Tới nơi rồi: <b>${pxH(cur.q.n)}</b>! ${bad?'':'Không lạc bước nào.'}`,'ok'); g.n++; pxGo(leg, 1700); }, 480);
    } else {
      const x = P.X[n] || ['🌀','Đường này không phải rồi.']; bad = 1; g.lock = 1; ttsStop(); g.hold = 0; put(n);
      arT(()=>{ hurt(); const B = pxE('wkB'); B.hidden = false; B.style.left = Math.min(82,Math.max(18,P.N[n][0]/6))+'%'; B.style.top = P.N[n][1]/4+'%'; B.innerHTML = `<i>${x[0]}</i>`; pxPop(pxE('wkH'),'ouch'); pxMsg(`${x[0]} ${x[1]} Quay lại thôi!`,'no');
        arT(()=>{ B.hidden = true; const q = pos; pos = n; put(q); pos = q; if(g.hp<=0) return over(); arT(()=>{ busy = 0; g.lock = 0; near(); pxSay(cur.L.slice(-Math.min(2,cur.L.length)), false); }, 520); }, 1900); }, 520);
    }
  }
};

/* =================== 2. XƯỞNG CHẾ TẠO =================== */
pxRun.lab = D=>{
  const g = pxOpen('lab', D.r.length*2); let R, L, sel, cards, tries; g.line = ()=> `${g.good||0}/${D.r.length} món ra lò đạt chuẩn`; round();
  function round(){
    if(g.n>=D.r.length) return pxFin(g); R = D.r[g.n]; L = R.l ? R.l.map(x=>pxL(x,R.au)) : null; sel = []; tries = 0; g.lock = 0;
    cards = shuffle(R.s.map((s,i)=>({i, ic:s[0], t:s[1]})).concat((R.d||[]).map((s,i)=>({i:-1-i, ic:s[0], t:s[1]})))); pxE('pxN').textContent = `Món ${g.n+1}/${D.r.length}`;
    pxE('pxB').innerHTML = `<div class="lb-top"><div class="lb-goal"><i>${R.p}</i><b>${pxH(R.g)}</b></div>${L?`<div class="lb-say"><button class="ar-btn sm" id="lbS">🔊 Nghe lại</button><span class="px-wave" id="pxW"><i></i><i></i><i></i><i></i></span></div>`:`<p class="lb-tx">${pxH(R.x)}</p>`}</div>
      <div class="lb-m"><div class="lb-belt" id="lbA"></div><div class="lb-mc" id="lbC"><span class="lb-w"></span><span class="lb-w"></span><u></u><i id="lbO">?</i></div></div><div class="lb-pool" id="lbP"></div><div class="ar-row"><button class="ar-btn big" id="lbG" disabled>⚡ Bật máy</button></div>`;
    if(L) pxE('lbS').onclick = ()=> !g.lock && pxSay(L,false); pxE('lbG').onclick = ()=> run(); draw(); pxMsg('');
    pxHint(hint); pxClock(L?50:70, ()=> run(1)); if(L) pxSay(L,true);
  }
  function hint(){ let k = 0; while(k<sel.length && sel[k]===k) k++; if(k<sel.length){ sel = sel.slice(0,k); draw(); } const b = pxE('lbP').querySelector(`[data-i="${k}"]`); if(b) b.classList.add('tip'); pxMsg('💡 Bước tiếp theo là tấm đang sáng.'); }
  function draw(){
    const C = i=> cards.find(c=>c.i===i); pxE('lbA').innerHTML = R.s.map((_,j)=> j<sel.length ? `<button data-j="${j}"><i>${C(sel[j]).ic}</i><span>${pxH(C(sel[j]).t)}</span></button>` : `<span class="e">${j+1}</span>`).join('');
    pxE('lbP').innerHTML = cards.filter(c=>!sel.includes(c.i)).map(c=>`<button data-i="${c.i}"><i>${c.ic}</i><span>${pxH(c.t)}</span></button>`).join(''); pxE('lbG').disabled = sel.length<R.s.length;
    pxE('lbP').querySelectorAll('button').forEach(b=> b.onclick = ()=>{ if(g.lock || sel.length>=R.s.length) return; sfx('tap'); sel.push(+b.dataset.i); draw(); }); pxE('lbA').querySelectorAll('button').forEach(b=> b.onclick = ()=>{ if(g.lock) return; sfx('flip'); sel.splice(+b.dataset.j,1); draw(); });
  }
  function run(late){
    if(g.lock) return; g.lock = 1; ttsStop(); g.hold = 0; tries++; let w = sel.findIndex((x,j)=>x!==j); if(w<0 && sel.length<R.s.length) w = sel.length;
    const B = [...pxE('lbA').children], C = pxE('lbC'); C.className = 'lb-mc on'; pxE('lbO').textContent = '⚙️'; pxE('lbG').disabled = true; const last = w<0 ? R.s.length : w+1;
    for(let j=0;j<last;j++) arT(()=>{ if(!B[j]) return; B[j].classList.add(j===w?'no':'ok'); if(j!==w) sfx('tap'); }, 350+j*430);
    arT(()=>{
      C.classList.remove('on');
      if(w<0){ g.good = (g.good||0)+1; pxAdd(g, tries===1?2:1); C.classList.add('win'); pxE('lbO').textContent = R.p; sfx('win'); fireConfetti(18); pxMsg(`<b>Thành phẩm đây rồi: ${pxH(R.g)}!</b>`,'ok'); g.n++; return pxGo(round, 2100); }
      const d = sel[w]!=null && sel[w]<0 ? R.d[-1-sel[w]] : R.s[w], tx = w>=sel.length ? 'Hết giờ mà băng chuyền còn trống. Máy chạy không tải!' : d[2], em = w>=sel.length ? '🫥' : d[3];
      C.classList.add(d[4] && w<sel.length ? 'boom':'bad'); pxE('lbO').textContent = em; if(d[4] && w<sel.length){ sfxBoom(); pxPop(pxE('arPanel'),'px-shake'); } else sfx('bad');
      if(tries<2 && !late){ pxMsg(`${em} ${tx} <b>Làm lại nào!</b>`,'no'); pxGo(()=>{ C.className = 'lb-mc'; pxE('lbO').textContent = '?'; sel = sel.slice(0,w); draw(); pxClock(35, ()=> run(1)); }, 3600); return; }
      g.rev.push(`<b>${pxH(R.g)}</b><p>${R.s.map(s=>s[0]+' '+pxH(s[1])).join(' → ')}</p>`); pxMsg(`${em} ${tx}<br>Thứ tự đúng: <b>${R.s.map(s=>s[0]+' '+pxH(s[1])).join(' → ')}</b>`,'no'); g.n++; pxGo(round, 8000);
    }, 500+last*430);
  }
};

/* =================== 3. KHÁCH ĐỔI Ý =================== */
const PX_HOUSE = v=>{ const n = v[0]==null?0:v[0]+2, h = 38, top = 226-n*h; let s = `<svg viewBox="0 0 300 260" role="img" aria-label="Toà nhà em đang dựng"><rect width="300" height="260" rx="16" fill="#CFEBFA"/><circle cx="252" cy="42" r="20" fill="#FFE08A"/><rect y="226" width="300" height="34" fill="#A9D08B"/>`;
  if(!n) s += `<rect x="75" y="150" width="150" height="76" rx="4" fill="none" stroke="#7A6A55" stroke-width="3" stroke-dasharray="9 8"/><text x="150" y="196" class="lb" fill="#7A6A55" style="font-size:26px">?</text>`;
  for(let i=0;i<n;i++) s += `<rect x="75" y="${226-(i+1)*h}" width="150" height="${h}" fill="${i%2?'#F0CFA0':'#E8BE86'}"/>${[90,122,164,196].map(x=>`<rect x="${x}" y="${234-(i+1)*h}" width="15" height="22" rx="7" fill="#5C7F9E"/>`).join('')}`;
  if(n && v[1]===0) s += `<rect x="68" y="${top-10}" width="164" height="11" fill="#9C5B3C"/>`; if(n && v[1]===1) s += `<path d="M95 ${top}A55 50 0 0 1 205 ${top}Z" fill="#5FA8A0"/><rect x="147" y="${top-62}" width="6" height="14" fill="#D9A21C"/>`; if(n && v[1]===2) s += `<path d="M128 ${top}L150 ${top-68}L172 ${top}Z" fill="#6F5A8E"/>`;
  if(v[2]===0) s += `<rect x="30" y="206" width="28" height="22" fill="#9A93A5"/><circle cx="44" cy="180" r="7" fill="#C9C4D2"/><path d="M35 206Q35 187 44 187T53 206Z" fill="#C9C4D2"/>`; if(v[2]===1) s += `<ellipse cx="44" cy="226" rx="28" ry="8" fill="#6FB9DD"/><path d="M44 224V188M44 192Q28 188 26 214M44 192Q60 188 62 214" stroke="#fff" stroke-width="4" fill="none"/>`; if(v[2]===2) s += `<path d="M118 240H182V233H174V226H126V233H118Z" fill="#C9C4D2" stroke="#8C8597" stroke-width="2"/>`; return s+'</svg>'; };
pxRun.order = D=>{
  const Q = D.r, g = pxOpen('order', Q.reduce((a,r)=> a+(r.s||D.s).length,0)); let R, S, L, v; const F = ['👩','👵','👩‍🦰'], M = ['👨','👴','🧔']; g.line = ()=> D.house?`Dựng đúng ${g.ok}/${g.tot} chi tiết`:`Đúng ý khách ${g.ok}/${g.tot} món`; round();
  function round(){
    if(g.n>=Q.length) return pxFin(g); R = Q[g.n]; S = R.s || D.s.map((s,i)=>[s[0],s[1],R.a[i],R.y[i]]); L = R.l ? R.l.map(x=>pxL(x)) : null; v = S.map(()=>null); g.lock = 0;
    const who = L ? (L.filter(l=>l.v==='B').length>L.length/2 ? M : F)[g.n%3] : ''; pxE('pxN').textContent = D.house?`Công trình ${g.n+1}/${Q.length}`:`Khách ${g.n+1}/${Q.length}`;
    pxE('pxB').innerHTML = `<div class="od ${D.house?'hs':''}">${D.house?`<div class="od-hs" id="odH">${PX_HOUSE(v)}</div>`:`<div class="od-c" id="odC"><i id="odF">${who}</i><div class="od-b"><span class="px-wave" id="pxW"><i></i><i></i><i></i><i></i></span><button class="ar-btn sm" id="odR">🔊 Nghe lại</button></div></div>`}
      <div class="od-r">${R.x?`<p class="lb-tx">${pxH(R.x)}</p>`:''}${S.map((s,i)=>`<div class="od-s"><b>${pxH(s[0])}</b><div>${s[1].map((o,j)=>`<button data-i="${i}" data-j="${j}">${pxH(o)}</button>`).join('')}</div></div>`).join('')}<div class="ar-row"><button class="ar-btn big" id="odG" disabled>${D.house?'🏗️ Khánh thành':'🛎️ Bấm chuông'}</button></div></div></div>`;
    pxE('pxB').querySelectorAll('[data-i]').forEach(b=> b.onclick = ()=>{ if(g.lock) return; sfx('tap'); v[+b.dataset.i] = +b.dataset.j; mark(); }); pxE('odG').onclick = ()=> ring(); if(L) pxE('odR').onclick = ()=> !g.lock && pxSay(L,false); pxMsg('');
    pxHint(()=>{ const i = S.findIndex((s,i)=> v[i]!==s[2]); if(i<0) return pxMsg('💡 Mọi thứ đang ổn, bấm đi em!'); const j = [0,1,2].filter(j=> j!==S[i][2])[g.n%2]; const b = pxE('pxB').querySelector(`[data-i="${i}"][data-j="${j}"]`); b.disabled = true; if(v[i]===j){ v[i] = null; mark(); } pxMsg(`💡 ${pxH(S[i][0])}: không phải “${pxH(S[i][1][j].replace(/^[^\w£]+/,''))}”.`); });
    pxClock(L?25:50, ()=> ring(1)); if(L) pxSay(L,true);
  }
  function mark(){ pxE('pxB').querySelectorAll('[data-i]').forEach(b=> b.classList.toggle('on', v[+b.dataset.i]===+b.dataset.j)); pxE('odG').disabled = v.some(x=>x==null); if(D.house) pxE('odH').innerHTML = PX_HOUSE(v); }
  function ring(late){
    if(g.lock) return; g.lock = 1; ttsStop(); g.hold = 0; const W = S.filter((s,i)=> v[i]!==s[2]); pxAdd(g, S.length-W.length);
    S.forEach((s,i)=> pxE('pxB').querySelectorAll(`[data-i="${i}"]`).forEach((b,j)=>{ b.disabled = true; b.classList.add(j===s[2]?'right':j===v[i]?'wrong':'dim'); })); pxE('odG').disabled = true; g.n++; const f = pxE('odC') || pxE('odH');
    if(!W.length){ sfx('coin'); pxPop(f,'hop'); if(pxE('odF')) pxE('odF').insertAdjacentHTML('afterend','<em class="od-m">😍</em>'); pxMsg(D.house?'<b>Y hệt công trình thật!</b>':'<b>Đúng y những gì khách cần!</b>','ok'); return pxGo(round, 1700); }
    sfx('bad'); pxPop(f,'px-shake'); if(pxE('odF')) pxE('odF').insertAdjacentHTML('afterend','<em class="od-m">😤</em>'); const T = W.map(s=>`<b>${pxH(s[0])}: ${pxH(s[1][s[2]])}</b> <q>${pxH(s[3]).replace(/^&quot;|&quot;$/g,'')}</q>`); g.rev.push(T.join('<br>')); pxMsg(`${late?'Chờ lâu quá!':D.house?'Khác công trình thật mất rồi!':'“Tôi có nói thế đâu!”'}<br>${T.join('<br>')}`,'no'); pxGo(round, 4200+W.length*2000);
  }
};

/* =================== 4. TRẠM THU Ý =================== */
pxRun.catch = D=>{
  const g = pxOpen('catch', D.r.reduce((a,r)=>a+r.l.filter(l=>l[1].some(b=>b[1])).length+2,0)); let ri = 0, li = 0, R, L, bub, got, miss; g.line = ()=> `Bắt được ${g.ok}/${g.tot} ý`; talk();
  function talk(){ if(ri>=D.r.length) return pxFin(g); R = D.r[ri]; li = 0; bub = []; pxE('pxB').innerHTML = `<div class="ct"><div class="ct-l"><i class="ct-d" aria-hidden="true">📡</i><b>${pxH(R.t)}</b><span class="px-wave" id="pxW"><i></i><i></i><i></i><i></i></span><button class="ar-btn sm" id="ctR">🔊 Nghe lại</button></div><div class="ct-a" id="ctA"></div><ol class="ct-n" id="ctN"></ol></div>`; pxE('ctR').onclick = ()=> !g.lock && L && pxSay(L,false); pxMsg(ri?'Bài mới. Giữ vững tín hiệu nhé!':'Nghe tới đâu, bắt ý tới đó.'); rise(0); rise(1); line(); }
  function rise(i){ if(!R.l[i]) return; const A = pxE('ctA'); shuffle(R.l[i][1]).forEach(b=>{ const e = document.createElement('button'); e.className = 'ct-b'; e.style.animationDelay = (-Math.random()*3).toFixed(2)+'s'; e.innerHTML = `<span>${pxH(b[0])}</span>`; const o = {i, ok:b[1], e}; e.onclick = ()=> hit(o); bub.push(o); const K = A.children, at = K[Math.floor(Math.random()*(K.length+1))]; A.insertBefore(e, at||null); }); }
  function line(){
    if(li>=R.l.length) return big(); g.lock = 0; got = 0; miss = 0; const l = R.l[li]; L = [pxL(l[0],R.au)]; pxE('pxN').textContent = `Bài ${ri+1}/${D.r.length} · câu ${li+1}/${R.l.length}`;
    pxHint(()=>{ const w = bub.filter(o=> !o.ok && !o.x && o.i<=li+1)[0]; if(w) pop(w); pxMsg(`💡 Nghe lại nhé: ${pxH(L[0].t.split(' ').slice(0,6).join(' '))}…`); if(!g.hold) pxSay(L,false); }); pxClock(12, ()=> done(1)); pxSay(L,true);
  }
  function pop(o,c){ o.x = 1; o.e.disabled = true; o.e.classList.add(c||'pop'); arT(()=> o.e.remove(), 420); }
  function hit(o){
    if(g.lock || o.x) return;
    if(o.i===li && o.ok){ pop(o,'fly'); got++; sfx('coin'); note(o.e.textContent,'ok'); if(got>=R.l[li][1].filter(b=>b[1]).length){ if(!miss) pxAdd(g,1); done(); } return; }
    miss = 1; sfx('bad'); if(o.i===li){ pop(o,'burst'); pxMsg('💥 Bụp! Người nói không nói vậy.','no'); } else { pxPop(o.e,'px-shake'); pxMsg('⏳ Ý này người nói chưa nhắc tới.','no'); }
  }
  function note(t,c){ pxE('ctN').insertAdjacentHTML('beforeend',`<li class="${c}">${pxH(t)}</li>`); }
  function done(late){
    g.lock = 1; const T = R.l[li][1].filter(b=>b[1]).map(b=>b[0]); if(late){ bub.filter(o=>o.i===li && o.ok && !o.x).forEach(o=> note(o.e.textContent,'no')); sfx('bad'); } if(late || miss) g.rev.push(`<q>${pxH(L.map(x=>x.t).join(' '))}</q><br>→ ${pxH(T.join('; '))}`);
    if(!miss && !late) pxMsg('✨ Bắt trúng!','ok'); else if(late) pxMsg(`Ý vừa trôi qua: <b>${pxH(T.join('; '))}</b>`,'no');
    const go = ()=>{ bub.filter(o=>o.i===li && !o.x).forEach(o=>pop(o)); li++; rise(li+1); arT(line, 450); }; const w = ()=>{ if(AR.g!==g || g.dead) return; if(TTS.on && !late) return arT(w, 200); g.hold = 0; arT(go, late?2300:500); }; w();
  }
  function big(){
    g.lock = 0; L = null; bub = []; const A = pxE('ctA'); A.className = 'ct-a big'; A.innerHTML = ''; pxE('pxN').textContent = `Bài ${ri+1}/${D.r.length} · quả to nhất`; pxMsg('<b>Quả nào ôm trọn cả bài?</b>'); let w = 0;
    const O = shuffle(R.f.map((t,i)=>({t,i}))); O.forEach(o=>{ const e = document.createElement('button'); e.className = 'ct-b'; e.style.animationDelay = (-Math.random()*3).toFixed(2)+'s'; e.innerHTML = `<span>${pxH(o.t)}</span>`; o.e = e; A.appendChild(e); e.onclick = ()=> end(o); });
    pxHint(()=>{ const o = O.find(o=>o.i && !o.x); o.x = 1; o.e.disabled = true; o.e.classList.add('pop'); pxMsg('💡 Nhìn lại các ý đã bắt: chúng cùng nói về điều gì?'); }); pxClock(20, ()=> end(null));
    function end(o){ if(g.lock) return; const ok = o && o.i===0; g.lock = 1; O.forEach(x=>{ x.e.disabled = true; x.e.classList.add(x.i===0?'gold':'dim'); }); if(ok){ pxAdd(g,2); sfx('win'); pxMsg('<b>Trọn vẹn cả bài!</b>','ok'); } else { sfx('bad'); g.rev.push(`<b>${pxH(R.t)}</b>: ${pxH(R.f[0])}`); pxMsg(`Cả bài xoay quanh điều này: <b>${pxH(R.f[0])}</b>`,'no'); } ri++; pxGo(talk, ok?1800:4200); }
  }
};

/* =================== 5. DOMINO =================== */
pxRun.domino = D=>{
  const lis = pxU()[0]==='L', g = pxOpen('domino', D.r.length*5); let R, T, sel, tries, cur; const sp = t=>{ const i = t.indexOf(' '); return [t.slice(0,i), t.slice(i+1)]; }; g.line = ()=> `Đổ đúng nhịp ${g.ok}/${g.tot} quân`; round();
  function round(){
    if(g.n>=D.r.length) return pxFin(g); R = D.r[g.n]; T = shuffle(R.c.map((t,i)=>({i,t})).concat(R.d.map((t,i)=>({i:-1-i,t})))); sel = []; tries = 0; cur = null; g.lock = 0; const s = sp(R.s); pxE('pxN').textContent = `Hàng ${g.n+1}/${D.r.length}`;
    pxE('pxB').innerHTML = `<div class="dm"><div class="dm-r" id="dmA"></div><p class="dm-q">${lis?'Chạm để nghe một quân, chạm lần nữa để đặt vào hàng.':'Chuyện gì xảy ra tiếp theo? Chạm để đặt vào hàng, chạm lại để lấy ra.'}</p><div class="dm-p" id="dmP"></div><div class="ar-row"><button class="ar-btn big" id="dmG" disabled>👉 Đẩy!</button></div></div>`;
    pxE('dmG').onclick = ()=> push(); draw(); pxMsg(''); pxHint(()=>{ let k = 0; while(k<sel.length && sel[k]===k) k++; if(k<sel.length){ sel = sel.slice(0,k); draw(); } const b = pxE('dmP').querySelector(`[data-i="${k}"]`); if(b) b.classList.add('tip'); pxMsg('💡 Quân tiếp theo đang sáng.'); });
    pxClock(lis?110:80, ()=> push(1)); if(lis) pxSay([{v:'A',t:s[1]}], true);
  }
  const say = t=> pxSay([{v:'A',t:sp(t)[1]}], false);
  function draw(){
    const s = sp(R.s), of = i=> i>=0 ? R.c[i] : R.d[-1-i];
    pxE('dmA').innerHTML = `<div class="dm-t s"><i>${s[0]}</i><span>${pxH(s[1])}</span></div>`+[0,1,2,3,4].map(j=> j<sel.length ? `<button class="dm-t" data-j="${j}"><i>${sp(of(sel[j]))[0]}</i>${lis?'':`<span>${pxH(sp(of(sel[j]))[1])}</span>`}</button>` : `<div class="dm-t e">${j+1}</div>`).join('');
    pxE('dmP').innerHTML = T.filter(x=>!sel.includes(x.i)).map(x=>{ const p = sp(x.t); return `<button class="dm-c ${lis?'au':''} ${cur===x.i?'on':''}" data-i="${x.i}"><i>${p[0]}</i>${lis?`<span>${cur===x.i?'Đặt vào ⤴':'🔊'}</span>`:`<span>${pxH(p[1])}</span>`}</button>`; }).join(''); pxE('dmG').disabled = sel.length<5;
    pxE('dmP').querySelectorAll('button').forEach(b=> b.onclick = ()=>{ if(g.lock) return; const i = +b.dataset.i; if(lis && cur!==i){ cur = i; g.hold = 0; draw(); say(of(i)); return; } if(sel.length>=5) return; sfx('tap'); sel.push(i); cur = null; draw(); });
    pxE('dmA').querySelectorAll('button').forEach(b=> b.onclick = ()=>{ if(g.lock) return; const j = +b.dataset.j; if(lis) say(of(sel[j])); else sfx('flip'); sel.splice(j,1); draw(); });
  }
  function push(late){
    if(g.lock) return; g.lock = 1; ttsStop(); g.hold = 0; tries++; let w = sel.findIndex((x,j)=>x!==j); if(w<0 && sel.length<5) w = sel.length; const n = w<0?5:w, K = [...pxE('dmA').children]; pxE('dmG').disabled = true; if(tries===1){ g.first = n; }
    for(let j=0;j<=n;j++) arT(()=>{ K[j].classList.add('fall'); sfx('tap'); }, 250+j*240);
    arT(()=>{
      if(w<0){ pxAdd(g, tries===1?5:Math.max(g.first,3)); sfx('win'); tell(); pxMsg('<b>Đổ trọn cả hàng!</b>','ok'); g.n++; return pxGo(round, lis?5200:2200); }
      const k = K[w+1]; if(k) k.classList.add('stop'); sfx('bad');
      if(tries<2 && !late){ pxMsg(`Khựng lại ở quân số ${w+1}! Chuyện trước đó chưa dẫn tới chuyện này.`,'no'); pxGo(()=>{ sel = sel.slice(0,w); draw(); pxClock(lis?70:45, ()=> push(1)); }, 2100); return; }
      pxAdd(g, tries===1?g.first:Math.max(g.first,Math.min(3,w))); sel = [0,1,2,3,4]; draw(); tell(); pxMsg('Hàng domino đúng là thế này.','no'); g.rev.push(`<b>${pxH(R.s)}</b><p>${R.c.map(pxH).join('<br>')}</p>`); g.n++; pxGo(round, 9000);
    }, 420+(n+1)*240);
  }
  function tell(){ if(!lis) return; pxE('dmA').querySelectorAll('button.dm-t').forEach((b,j)=>{ b.innerHTML = `<i>${sp(R.c[j])[0]}</i><span>${pxH(sp(R.c[j])[1])}</span>`; }); }
};

/* =================== 6. BẢNG TIN =================== */
pxRun.board = D=>{
  const Q = shuffle(D.r), W = ['👩','👨‍🦱','👵','🧑‍🎓','👨‍🍳','👩‍🦰','🧔','👴'], g = pxOpen('board', Q.length), N = shuffle(D.n.map((n,i)=>i)); g.line = ()=> `${g.ok}/${g.tot} người ra về vui vẻ`;
  pxE('pxB').innerHTML = `<div class="bd-c" id="bdC"></div><div class="bd" id="bdN">${N.map((i,k)=>`<button data-i="${i}" style="--r:${[-1.4,1,-.6,1.5,.8,-1.2,1.3,-.8][k]}deg;--p:${['#FFF3B8','#D8F0FF','#FFE0EA','#E3F6D8'][k%4]}"><b>${pxH(D.n[i][0])}</b>${pxH(D.n[i][1])}</button>`).join('')}</div><div class="ar-row"><button class="ar-btn ghost" id="bdX" data-i="-1">🤷 Không có tờ nào phù hợp</button></div>`;
  pxE('pxB').querySelectorAll('[data-i]').forEach(b=> b.onclick = ()=> pick(+b.dataset.i)); next();
  function next(){
    if(g.n>=Q.length) return pxFin(g); g.lock = 0; pxE('pxB').querySelectorAll('[data-i]').forEach(b=>{ b.classList.remove('right','wrong','dim'); b.disabled = false; }); pxE('pxN').textContent = `Người ${g.n+1}/${Q.length}`;
    pxE('bdC').innerHTML = `<i>${W[g.n%8]}</i><p>${pxH(Q[g.n][0])}</p><span class="bd-q" aria-hidden="true">${W.slice(g.n+1, Math.min(Q.length,g.n+4)).join('')}</span>`; pxPop(pxE('bdC'),'in'); pxMsg('');
    pxHint(()=>{ const a = Q[g.n][1]; shuffle(N.filter(i=>i!==a)).slice(0,5).forEach(i=>{ const b = pxE('bdN').querySelector(`[data-i="${i}"]`); b.classList.add('dim'); b.disabled = true; }); pxMsg('💡 Đã gỡ bớt 5 tờ không liên quan.'); }); pxClock(30, ()=> pick(-9), p=>{ const e = pxE('bdC'); if(e && !g.lock) e.dataset.m = p>.66?'😠':p>.33?'😐':'🙂'; });
  }
  function pick(i){
    if(g.lock) return; g.lock = 1; const q = Q[g.n], ok = i===q[1], B = k=> pxE('pxB').querySelector(`[data-i="${k}"]`); if(B(i)) B(i).classList.add(ok?'right':'wrong'); B(q[1]).classList.add('right'); pxE('bdC').dataset.m = ok?'😍':'😡'; g.n++;
    if(ok){ pxAdd(g,1); sfx('coin'); pxMsg('“Đúng thứ tôi cần, cảm ơn em!”','ok'); pxGo(next, 1500); } else { sfx('bad'); if(VG.phone()) B(q[1]).scrollIntoView({block:'nearest'}); g.rev.push(`<q>${pxH(q[0])}</q><br>→ <b>${q[1]<0?'Không có tờ nào':pxH(D.n[q[1]][0])}</b>. ${pxH(q[2])}`); pxMsg(`${i===-9?'Người ta chờ lâu quá nên bỏ đi rồi. ':''}${q[1]<0?'Không tờ nào hợp cả.':`Tờ cần tìm: <b>${pxH(D.n[q[1]][0])}</b>.`} ${pxH(q[2])}`,'no'); pxGo(next, 5500); }
  }
};

/* =================== 7. AI NÓI DỐI? =================== */
pxRun.liar = D=>{
  const g = pxOpen('liar', D.r.length), W = [['🧔','👩‍🦰','👴'],['👩','🤵','👵'],['👨‍🍳','👩‍🎤','🧑‍🌾'],['👨‍🦱','👩‍🏫','🧑‍🎨'],['👮‍♀️','👨‍🎓','👩‍🍳']]; let O, two; g.line = ()=> `Bắt trúng ngay ${g.ok}/${g.tot} vụ`; next();
  function next(){
    if(g.n>=D.r.length) return pxFin(g); const R = D.r[g.n]; O = shuffle(R[1]); two = 0; g.lock = 0; pxE('pxN').textContent = `Vụ ${g.n+1}/${D.r.length}`;
    pxE('pxB').innerHTML = `<div class="lr-n">📰 ${pxH(R[0])}</div><div class="lr">${O.map((o,j)=>`<button data-j="${j}"><p>“${pxH(o[0])}”</p><i>${W[g.n%5][j]}</i><em>👉 Bắt!</em></button>`).join('')}</div>`; pxE('pxB').querySelectorAll('[data-j]').forEach(b=> b.onclick = ()=> grab(+b.dataset.j)); pxMsg('');
    pxHint(()=>{ const j = O.findIndex(o=>o[1]===1), b = B(j); b.disabled = true; b.classList.add('free'); pxMsg('💡 Một người vô tội đã được về.'); }); pxClock(40, ()=> grab(-1));
  }
  const B = j=> pxE('pxB').querySelector(`[data-j="${j}"]`);
  function grab(j){
    if(g.lock) return; const k = O.findIndex(o=>o[1]===0), R = D.r[g.n];
    if(j===k){ g.lock = 1; if(!two) pxAdd(g,1); else g.rev.push(rv(R,k)); B(k).classList.add('jail'); sfx('win'); pxMsg(`🚓 <b>Bắt được rồi!</b> ${pxH(O[k][2])}`,'ok'); g.n++; return pxGo(next, 3200); }
    if(j>=0){ B(j).disabled = true; B(j).classList.add('free'); sfx('bad'); pxPop(B(j),'px-shake'); const t = O[j][1]===1 ? '😭 Oan quá! Bài có nói đúng như vậy.' : '🤷 Chưa đủ bằng chứng: bài không hề nhắc tới chuyện này.'; if(!two){ two = 1; return pxMsg(t+' Còn một lần nữa.','no'); } pxMsg(t,'no'); }
    g.lock = 1; sfx('bad'); B(k).classList.add('run'); pxE('pxM').insertAdjacentHTML('beforeend',` Kẻ nói dối chạy mất rồi: <b>“${pxH(O[k][0])}”</b> ${pxH(O[k][2])}`); g.rev.push(rv(R,k)); g.n++; pxGo(next, 6000);
  }
  const rv = (R,k)=> `${pxH(R[0])}<br>Nói dối: <b>“${pxH(O[k][0])}”</b> ${pxH(O[k][2])}`;
};

/* =================== 8. BẺ GHI TÀU =================== */
pxRun.train = D=>{
  const Q = shuffle(D.r), g = pxOpen('train', Q.length), Y = [52,150,248]; let q, sw, L; g.line = ()=> `${g.ok}/${g.tot} chuyến vào đúng ga`;
  const at = (x,y)=>{ const t = pxE('trT'); t.style.left = x/7.6+'%'; t.style.top = y/3+'%'; };
  const tr = j=>`M330 150C420 150 420 ${Y[j]} 520 ${Y[j]}H760`;
  pxE('pxB').innerHTML = `<p class="tr-q">${pxH(D.q)}</p><div class="tr-s" id="trS"></div><div class="tr"><svg viewBox="0 0 760 300" preserveAspectRatio="none" aria-hidden="true"><rect width="760" height="300" fill="#CBE6B0"/><path d="M0 150H330${[0,1,2].map(j=>tr(j)).join('')}" fill="none" stroke="#9A7B52" stroke-width="20" stroke-dasharray="6 9"/><path d="M0 150H330${[0,1,2].map(j=>tr(j)).join('')}" fill="none" stroke="#6B6474" stroke-width="5"/><path id="trP" d="" fill="none" stroke="#F2A71B" stroke-width="9"/><circle cx="330" cy="150" r="13" fill="#BB0000" stroke="#fff" stroke-width="4"/></svg><div class="tr-t" id="trT">🚂<i>🚃</i></div>${D.b.map((b,j)=>`<button class="tr-g" data-j="${j}" style="top:${Y[j]/3}%">${pxH(b)}</button>`).join('')}</div>`;
  pxE('pxB').querySelectorAll('.tr-g').forEach(b=> b.onclick = ()=>{ if(g.lock) return; const j = +b.dataset.j; if(sw===j && !g.hold){ g.left = Math.min(g.left,.4); return; } sw = j; sfx('flip'); show(); }); next();
  function show(){ pxE('trP').setAttribute('d', sw==null?'':tr(sw)); pxE('pxB').querySelectorAll('.tr-g').forEach((b,j)=> b.classList.toggle('on', j===sw)); }
  function next(){
    if(g.n>=Q.length) return pxFin(g); q = Q[g.n]; sw = null; g.lock = 0; pxE('pxN').textContent = `Chuyến ${g.n+1}/${Q.length}`; L = D.a ? [pxL(q[0])] : null; show(); pxE('pxB').querySelectorAll('.tr-g').forEach(b=>{ b.disabled = false; b.classList.remove('right','wrong','dim'); }); pxE('trT').className = 'tr-t'; at(-30,150);
    pxE('trS').innerHTML = L ? `<span class="px-wave" id="pxW"><i></i><i></i><i></i><i></i></span><button class="ar-btn sm" id="trR">🔊 Nghe lại</button>` : `“${pxH(q[0])}”`; if(L) pxE('trR').onclick = ()=> !g.lock && pxSay(L,false); if(!g.n) pxMsg('Chọn ga để bẻ ghi. Chạm lại lần nữa thì tàu tăng tốc.'); else pxMsg('');
    pxHint(()=>{ const j = [0,1,2].filter(j=>j!==q[1])[g.n%2], b = pxE('pxB').querySelector(`.tr-g[data-j="${j}"]`); b.disabled = true; b.classList.add('dim'); if(sw===j){ sw = null; show(); } pxMsg('💡 Một ga đã đóng cửa.'); });
    const s = L ? 9 : 14 + Math.max(0,(q[0].length-60)/14); pxClock(Math.round(s-Math.min(3,g.n*.3)), go, p=> at(-30+360*Math.max(0,p),150)); if(L) pxSay(L,true);
  }
  function go(){
    if(g.lock) return; g.lock = 1; ttsStop(); const ok = sw===q[1], t = pxE('trT'); if(sw!=null){ t.classList.add('go'); arT(()=> at(425,(150+Y[sw])/2), 20); arT(()=> at(545,Y[sw]), 420); } else t.classList.add('off'); g.n++;
    arT(()=>{ const G = pxE('pxB').querySelectorAll('.tr-g'); G[q[1]].classList.add('right'); if(sw!=null && !ok) G[sw].classList.add('wrong'); const tx = q[0][1] && Array.isArray(q[0]) ? q[0][1] : ''; if(tx) pxE('trS').innerHTML = `“${pxH(tx)}”`;
      if(ok){ pxAdd(g,1); sfx('coin'); pxMsg(`Vào đúng ga! ${pxH(q[2])}`,'ok'); pxGo(next, 1900); } else { sfx('bad'); t.classList.add('bad'); g.rev.push(`“${pxH(tx||q[0])}” → <b>${pxH(D.b[q[1]])}</b>. ${pxH(q[2])}`); pxMsg(`${sw==null?'Không ai bẻ ghi, tàu trật bánh!':'Nhầm ga! Hành khách la ầm lên.'} Ga đúng: <b>${pxH(D.b[q[1]])}</b>. ${pxH(q[2])}`,'no'); pxGo(next, 5200); } }, 950);
  }
};

/* =================== 9. SOÁT BÁO =================== */
pxRun.fix = D=>{
  const g = pxOpen('fix', D.r.length*3); let S, left, miss; g.line = ()=> `Sửa đúng ${g.ok}/${g.tot} chỗ`; next();
  function next(){
    if(g.n>=D.r.length) return pxFin(g); const R = D.r[g.n]; g.lock = 0; miss = 0; S = R[1].split('|').map(t=>{ const m = t.match(/^\{(.+?)=>(.+?)\/(.+?)\}(.*)$/); return m ? {t:m[1], a:m[2], o:m[3], p:m[4]} : {t}; }); left = S.filter(s=>s.a).length; pxE('pxN').textContent = `Bản in ${g.n+1}/${D.r.length}`;
    pxE('pxB').innerHTML = `<div class="fx"><div class="fx-s"><b>Bài gốc</b><p>${pxH(R[0])}</p></div><div class="fx-p" id="fxP"><header>THE VILLAGE NEWS</header><p>${S.map((s,i)=>`<button data-i="${i}">${pxH(s.t)}</button>${s.p||''}`).join(' ')}</p><div class="fx-o" id="fxO"></div><span class="fx-st" id="fxS"></span></div></div>`;
    pxE('fxP').querySelectorAll('[data-i]').forEach(b=> b.onclick = ()=> tap(+b.dataset.i)); say(); pxHint(()=>{ const i = S.findIndex(s=>s.a && !s.d); if(i<0) return; const n = S.length, k = Math.floor(i/n*3); pxMsg(`💡 Có một chỗ sai ở ${['phần đầu','phần giữa','phần cuối'][k]} của bản in.`); S.forEach((s,j)=>{ if(Math.abs(j-i)<=1) B(j).classList.add('tip'); }); }); pxClock(75, print);
  }
  const B = i=> pxE('fxP').querySelector(`[data-i="${i}"]`); 
  function say(){ pxMsg(`Còn <b>${left}</b> chỗ sai. Chạm vào chỗ em thấy khác bài gốc.`); }
  function tap(i){
    if(g.lock || S[i].d) return; pxE('fxP').querySelectorAll('.sel').forEach(b=>b.classList.remove('sel')); const s = S[i], O = pxE('fxO');
    if(!s.a){ sfx('bad'); pxPop(B(i),'px-shake'); g.left -= 6; O.innerHTML = ''; pxMsg(`“${pxH(s.t)}” khớp với bài gốc rồi. Mất 6 giây!`,'no'); return; }
    sfx('tap'); B(i).classList.add('sel'); O.innerHTML = `<span>✏️ Thay bằng:</span>${shuffle([s.a,s.o]).map(t=>`<button>${pxH(t)}</button>`).join('')}`; O.querySelectorAll('button').forEach(b=> b.onclick = ()=>{ if(g.lock) return; const ok = b.textContent===s.a; s.d = 1; left--; O.innerHTML = ''; B(i).className = ok?'ok':'no'; B(i).innerHTML = `<s>${pxH(s.t)}</s> ${pxH(s.a)}`; if(ok){ pxAdd(g,1); sfx('good'); } else { sfx('bad'); miss++; } if(left) { say(); if(!ok) pxMsg(`Phải là “${pxH(s.a)}”. Còn <b>${left}</b> chỗ sai.`,'no'); } else print(); });
  }
  function print(){
    if(g.lock) return; g.lock = 1; const bad = left+miss; S.forEach((s,i)=>{ if(s.a && !s.d){ B(i).className = 'no'; B(i).innerHTML = `<s>${pxH(s.t)}</s> ${pxH(s.a)}`; } }); pxE('fxO').innerHTML = ''; const st = pxE('fxS'); st.textContent = bad?'IN SAI':'ĐƯỢC IN'; st.className = 'fx-st '+(bad?'no':'ok'); g.n++;
    if(bad){ sfx('bad'); g.rev.push(`${pxH(D.r[g.n-1][0])}<br>→ ${S.map(s=> s.a?`<b>${pxH(s.a)}</b>${s.p}`:pxH(s.t)).join(' ')}`); pxMsg(`${left?'Hết giờ, báo đã in mất rồi! ':''}Cả làng đang cười tờ báo: 😂😂😂`,'no'); pxGo(next, 6500); } else { sfx('win'); pxMsg('<b>Bản in sạch bong!</b>','ok'); pxGo(next, 1900); }
  }
};

/* =================== 10. BẮN BÓNG BAY =================== */
pxRun.shoot = ()=>{
  const G = window.EX_GAMES[pxU()], lis = pxU()[0]==='L', Q = shuffle([G.m1,G.m2].flatMap(m=> (m.g['4']||[]).map(b=> Object.assign({au:m.au}, b)))), g = pxOpen('shoot', Q.length); let q, O, L; g.line = ()=> `Bắn trúng ${g.ok}/${g.tot} quả`;
  pxE('pxB').innerHTML = `<div class="sh-q" id="shQ"></div><div class="sh" id="shA"><div class="sh-c c1"></div><div class="sh-c c2"></div><div class="sh-g" id="shG"></div><div class="sh-h" id="shH">${pxHero()}</div><div class="sh-a" id="shW" hidden></div></div>`; next();
  function next(){
    if(g.n>=Q.length) return pxFin(g); q = Q[g.n]; O = shuffle(q.o.map((t,i)=>({t,i,w:q.w[i]}))); g.lock = 0; pxE('pxN').textContent = `Lượt ${g.n+1}/${Q.length}`; L = lis ? [q.at ? {v:'A',t:q.x0||q.x,at:q.at,au:q.au} : {v:'A',t:q.x}] : null;
    pxE('shQ').innerHTML = L ? `<span class="px-wave" id="pxW"><i></i><i></i><i></i><i></i></span><button class="ar-btn sm" id="shR">🔊 Nghe lại</button>` : `“${pxH(q.x)}”`; if(L) pxE('shR').onclick = ()=> !g.lock && pxSay(L,false); if(g.n) pxMsg(''); else pxMsg('Quả nào cùng ý với câu vừa '+(lis?'nghe':'đọc')+'?');
    pxE('shG').innerHTML = O.map((o,j)=>`<button class="sh-b b${j}" data-j="${j}"><span>${pxH(o.t)}</span></button>`).join(''); pxE('shG').querySelectorAll('button').forEach(b=> b.onclick = ()=> fire(+b.dataset.j)); rise(0);
    pxHint(()=>{ const j = O.findIndex(o=>o.i===2), b = pxE('shG').querySelector(`[data-j="${j}"]`); b.disabled = true; b.classList.add('pop'); sfx('flip'); pxMsg('💡 Một quả bóng nước đã tự vỡ.'); }); pxClock(lis?16:20, ()=> fire(-1), rise); if(L) pxSay(L,true);
  }
  function rise(p){ const e = pxE('shG'); if(e && !g.lock) e.style.transform = `translateY(${(38-Math.max(0,p)*58).toFixed(1)}%)`; }
  function fire(j){
    if(g.lock) return; g.lock = 1; ttsStop(); g.hold = 0; const r = O.findIndex(o=>o.i===0), ok = j===r, B = k=> pxE('shG').querySelector(`[data-j="${k}"]`); g.n++;
    if(j>=0){ const A = pxE('shA').getBoundingClientRect(), t = B(j).getBoundingClientRect(), h = pxE('shH').getBoundingClientRect(), w = pxE('shW'), x0 = h.left+h.width/2-A.left, y0 = h.top-A.top, x1 = t.left+t.width/2-A.left, y1 = t.top+t.height/2-A.top; w.hidden = false; w.style.transition = 'none'; w.style.transform = `translate(${x0}px,${y0}px) rotate(${Math.atan2(y1-y0,x1-x0)}rad)`; void w.offsetWidth; w.style.transition = 'transform .26s linear'; w.style.transform = `translate(${x1}px,${y1}px) rotate(${Math.atan2(y1-y0,x1-x0)}rad)`; sfx('tap'); }
    arT(()=>{ pxE('shW').hidden = true; if(j>=0) B(j).classList.add(ok?'hit':'wet'); if(lis) pxE('shQ').innerHTML = `“${pxH(q.x0||q.x)}”`;
      if(ok){ pxAdd(g,1); sfx('coin'); pxMsg('Trúng phóc!','ok'); pxGo(next, 1500); } else { sfx('bad'); if(j>=0) pxPop(pxE('shH'),'ouch'); B(r).classList.add('gold'); const w = j>=0 && O[j].w ? ` (${pxH(O[j].w)})` : ''; g.rev.push(`“${pxH(q.x0||q.x)}”<br>→ <b>${pxH(q.o[0])}</b>`); pxMsg(`${j<0?'Bóng bay mất rồi!':'💦 Ướt hết rồi!'+w} Đúng ý là: <b>${pxH(q.o[0])}</b>`,'no'); pxGo(next, 4800); } }, j>=0?270:20);
  }
};
