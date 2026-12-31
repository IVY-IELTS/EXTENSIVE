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
  domino:{t:'Domino kể chuyện', ic:'🎲', d:'Xếp các quân domino để chuyện này kéo theo chuyện kia, rồi đẩy một cái. Sai một quân là cả hàng đứng khựng lại.'},
  train:{t:'Bẻ ghi tàu', ic:'🚂', d:'Mỗi chuyến tàu chở một câu nói. Chạm vào ga nào là tàu chạy thẳng tới ga đó, nên nghĩ kỹ rồi hãy chạm. Đừng để tàu tới chỗ rẽ mà chưa chọn!'},
  board:{t:'Bảng tin làng', ic:'📌', d:'Mỗi người tới bảng tin với một chuyện riêng. Tìm giúp họ đúng tờ cần đọc trước khi họ mất kiên nhẫn. Có người chẳng tờ nào hợp cả!'},
  liar:{t:'Ai nói dối?', ic:'🕵️', d:'Ba người cùng kể lại một mẩu tin, một người nói ngược lại sự thật. Bắt đúng người. Người nói chuyện không có trong bài thì chỉ là chưa đủ bằng chứng, đừng bắt oan!'},
  fix:{t:'Soát báo', ic:'🖍️', d:'Bản tóm tắt sắp lên máy in mà có 3 chỗ sai. Chạm vào chỗ sai rồi thay bằng từ đúng, trước khi cả làng cười tờ báo.'}
};
const PX_ORDER = ['shoot','walk','order','lab','catch','domino','train','board','liar','fix'];
const pxU = tid=> (tid||state.currentTopic).replace('PRE-','');
const pxData = (tid,k)=> k==='shoot' ? (window.EX_GAMES[pxU(tid)] ? {} : null) : ((window.EX_PLAY||{})[tid||state.currentTopic]||{})[k];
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
  const f = ()=>{ if(AR.g!==g || g.dead || !u.isConnected) return clearInterval(AR.clk); const now = Date.now(), dt = (now-last)/1000; last = now; if(!document.hidden && !g.hold && !g.lock) g.left -= dt; u.style.width = Math.max(0,g.left/sec*100)+'%'; n.textContent = Math.max(0,Math.ceil(g.left)); u.parentElement.classList.toggle('low', g.left<=5); if(!g.hold && !g.lock) sfxTick(g.left); if(tick) tick(1-g.left/sec); if(g.left<=0 && !g.lock){ clearInterval(AR.clk); out(); } };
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
/* phần giải thích sau mỗi câu: không tự trôi, đọc xong bấm nút mới sang câu tiếp */
function pxMark(t, L){
  const R = []; L.forEach(([q,c,n])=>{ if(!q) return; const i = t.indexOf(q); if(i<0 || R.some(r=> i<r.b && i+q.length>r.a)) return; R.push({a:i, b:i+q.length, c, n}); });
  let o = '', p = 0; R.sort((x,y)=>x.a-y.a).forEach(r=>{ o += pxH(t.slice(p,r.a))+`<mark class="${r.c}">${r.n?`<b>${r.n}</b>`:''}${pxH(t.slice(r.a,r.b))}</mark>`; p = r.b; }); return o+pxH(t.slice(p));
}
function pxWhy(html, tip, fn, wait){
  const g = AR.g; arT(()=>{ const B = pxE('pxB'); if(AR.g!==g || g.dead || g.ended || !B) return; const last = g.n>=(g.rounds||g.tot), d = document.createElement('div'); d.className = 'px-why'; d.innerHTML = `${html}${tip?`<p class="wy-t"><b>💡 Lưu ý khi làm bài:</b> ${pxH(tip)}</p>`:''}<div class="ar-row"><button class="ar-btn big" id="wyN">${last?'Xem kết quả':'Câu tiếp theo'} ▸</button></div>`; B.appendChild(d); pxE('pxHt').disabled = true;
    pxE('wyN').onclick = ()=>{ if(AR.g!==g || g.dead) return; ttsStop(); g.lock = 0; g.hold = 0; fn(); const s = pxE('pxN'); if(s && s.scrollIntoView) s.scrollIntoView({block:'center'}); };
    d.querySelectorAll('[data-say]').forEach(b=> b.onclick = ()=> pxSay([g.L[+b.dataset.say]], false)); d.scrollIntoView({block:'start', behavior:'smooth'}); }, wait||0);
}
const pxPop = (el,c)=>{ if(!el) return; el.classList.remove(c); void el.offsetWidth; el.classList.add(c); };
const pxHero = p=> g3Hero(p||'idle');
/* thời gian theo độ dài phải đọc: khoảng 1,8 từ một giây cộng thời gian suy nghĩ */
const pxW = (...t)=> t.flat(9).join(' ').trim().split(/\s+/).length;
const pxTime = (words, think, min)=> Math.round(Math.max(min||0, words/1.8 + think));
/* hiệu ứng ngay trên một phần tử của khung chơi */
function pxFx(el, kind, n, fy){ const B = pxE('pxB'); if(!el || !B) return; const r = el.getBoundingClientRect(), b = B.getBoundingClientRect(); g3Fx(B, r.left+r.width/2-b.left+'px', r.top+r.height*(fy==null?.45:fy)-b.top+'px', kind, n); }
const pxRun = {};

/* =================== 1. ĐI THEO BẢN ĐỒ =================== */
const PX_MAP = {
  fern:{ N:{E:[300,372],C:[300,290],W:[178,290],G:[62,290],O:[178,185],T:[425,290],K:[545,290],S:[425,185],P:[300,212],L:[226,150],R:[374,150],N:[300,88],H:[150,75],B:[470,75]},
    E:'EC CW WG WO CT TK TS SB CP PL PR LN RN NH NB', wide:'EC CW CT CP',
    X:{G:['🐷','Ụt ịt! Em ngã vào chuồng lợn.'],O:['🍎','Bộp! Táo rụng trúng đầu em.'],K:['🚌','Xe buýt chạy qua, bùn bắn đầy người.'],S:['🐴','Con ngựa nhai mất mũ của em!'],R:['🦆','Đàn vịt đuổi em chạy quanh ao.'],L:['💦','Trượt chân! Em lội cả giày xuống ao.'],H:['🐝','Ong đuổi! Chạy mau!'],B:['🌾','Cả đống rơm đổ ụp lên đầu em.'],W:['🐔','Gà mổ vào chân em, cục cục!'],N:['🪿','Con ngỗng to đứng chặn đường.'],T:['🐈','Con mèo phóng qua, em ngã ngồi.'],P:['🪨','Vấp phải hòn đá to!'],C:['💨','Gió thổi bay mất bản đồ của em.'],E:['🚧','Ra tới cổng rồi mà hàng vẫn chưa giao!']},
    lb:[[300,160,'pond'],[60,200,'wheat field'],[543,214,'cow field']] },
  farley:{ N:{K:[300,375],S:[300,312],M:[300,248],A:[178,345],W:[178,215],F:[178,128],T:[238,50],X:[84,62],D:[312,128],G:[430,118],Y:[540,72],Q:[430,218],V:[528,232],R:[415,330]},
    E:'KS SM KA AW WF FT FX FD DG GY GQ QV QR RK', wide:'KA AW WF',
    X:{X:['🦉','Em lạc trong rừng, cú kêu hu hu…'],M:['🪜','Cả chục bậc thang! Em vấp ngã, thùng hàng lăn xuống.'],Y:['🦆','Tõm! Em lội xuống hồ cùng đàn vịt.'],V:['🦢','Thiên nga đuổi em chạy quanh hồ.'],S:['🐴','Ngựa hắt xì vào mặt em!'],A:['🐿️','Con sóc nhảy lên thùng hàng.'],R:['🐕','Chó giữ vườn sủa ầm lên.'],T:['🕊️','Bồ câu bay toán loạn, ị cả lên mũ em.'],D:['🚿','Vòi tưới cỏ bật lên, em ướt sũng.'],G:['🥕','Em giẫm phải luống cà rốt, bác làm vườn quát ầm.'],W:['🐈','Con mèo phóng qua, em ngã ngồi.'],F:['🪨','Vấp phải rễ cây!'],Q:['🕸️','Em vướng cả mặt vào mạng nhện.'],K:['🚗','Ô tô chạy qua, bụi mù mịt.']},
    lb:[[58,218,'woods'],[300,214,'Farley House'],[552,300,'larger lake'],[548,112,'smaller lake']] }
};
pxRun.walk = D=>{
  const legs = D.r.flatMap(M=> M.g.map((q,i)=>({M, q, i}))), g = pxOpen('walk', legs.length, 6); let M = null, cur, pos, st, bad, busy = 0;
  g.line = ()=> `Giao đúng đường ${g.ok}/${g.tot} kiện hàng`; leg();
  function draw(m){
    const P = PX_MAP[m.m]; g3PreHero(['idle','run','hurt','wet','cheer']);
    pxE('pxB').innerHTML = `<div class="wk-bar"><button class="ar-btn sm" id="wkS">🔊 Nghe lại</button><span class="px-wave" id="pxW"><i></i><i></i><i></i><i></i></span><b id="wkI"></b></div><div class="wk"><img class="wk-m" src="g3/b/map-${m.m}.webp" alt="">${P.lb.map(l=>`<span class="wk-l" style="left:${l[0]/6}%;top:${l[1]/4}%">${l[2]}</span>`).join('')}<span class="wk-c" aria-hidden="true">N</span>${Object.keys(P.N).map(k=>`<button class="wk-n" data-n="${k}" style="left:${P.N[k][0]/6}%;top:${P.N[k][1]/4}%" aria-label="Ngã rẽ ${k}"></button>`).join('')}<div class="wk-h" id="wkH">${pxHero()}<em id="wkP"></em></div><div class="wk-b" id="wkB" hidden></div></div>`;
    document.querySelectorAll('.wk-n').forEach(b=> b.onclick = ()=> step(b.dataset.n)); pxE('wkS').onclick = ()=>{ if(!busy) pxSay(cur.L, false); };
    pos = m.a; put(pos);
  }
  function put(n){ const h = pxE('wkH'), p = PX_MAP[M.m].N[n], q = PX_MAP[M.m].N[pos]; h.classList.toggle('left', p[0]<q[0]); h.style.left = p[0]/6+'%'; h.style.top = p[1]/4+'%'; pxPop(h,'go'); if(n!==pos) g3Pose(h,'run',460); }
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
      arT(()=>{ busy = 0; if(st<cur.q.p.length-1) return; g.lock = 1; ttsStop(); g.hold = 0; if(!bad){ pxAdd(g,1); } else g.rev.push(`<b>${pxH(cur.q.n)}</b>${pxTx(cur.L)}`); sfx('good'); const b = document.querySelector(`.wk-n[data-n="${n}"]`); b.innerHTML = `<i>${cur.q.k}</i><small>${pxH(cur.q.n)}</small>`; b.classList.add('found'); g3Pose(pxE('wkH'),'cheer',1500); pxE('wkP').textContent = ''; pxMsg(`${cur.q.k} Tới nơi rồi: <b>${pxH(cur.q.n)}</b>! ${bad?'':'Không lạc bước nào.'}`,'ok'); g.n++; pxGo(leg, 1700); }, 480);
    } else {
      const x = P.X[n] || ['🌀','Đường này không phải rồi.']; bad = 1; g.lock = 1; ttsStop(); g.hold = 0; put(n);
      arT(()=>{ hurt(); const B = pxE('wkB'); B.hidden = false; B.style.left = Math.min(82,Math.max(18,P.N[n][0]/6))+'%'; B.style.top = P.N[n][1]/4+'%'; B.innerHTML = `<i>${x[0]}</i>`; pxPop(pxE('wkH'),'ouch'); g3Pose(pxE('wkH'), /💦|🦆|🚿|🦢/u.test(x[0])?'wet':'hurt', 1900); pxFx(pxE('wkH'),'smoke'); pxFx(pxE('wkH'),'dizzy',1700,.05); g3Shake(document.querySelector('.wk')); pxMsg(`${x[0]} ${x[1]} Quay lại thôi!`,'no');
        arT(()=>{ B.hidden = true; const q = pos; pos = n; put(q); pos = q; if(g.hp<=0) return over(); arT(()=>{ busy = 0; g.lock = 0; near(); pxSay(cur.L.slice(-Math.min(2,cur.L.length)), false); }, 520); }, 1900); }, 520);
    }
  }
};

/* =================== 2. XƯỞNG CHẾ TẠO =================== */
pxRun.lab = D=>{
  const g = pxOpen('lab', D.r.length*2); let R, L, sel, cards, tries, T1; const key = k=> `${pxU()}-${g.n}-${k}`, url = k=> `g3/l/${key(k)}.webp`, scn = k=>{ const i = new Image(); i.src = url(k); }, pic = i=> `<img class="lb-i" src="${url(i<0?'d'+(-i):i+1)}" alt="" draggable="false">`;
  /* màn hình lớn của xưởng: chiếu cảnh đang làm */
  function scr(k, cap, c){ const S = pxE('lbO'); if(!S) return; S.className = 'lb-sc '+(c||''); S.innerHTML = k==null ? `<div class="lb-q"><b>?</b></div>` : `<img src="${url(k)}" alt="">`; const p = pxE('lbCap'); p.innerHTML = cap||''; p.hidden = !cap; }
  g.line = ()=> `${g.good||0}/${D.r.length} món ra lò đạt chuẩn`; g.rounds = D.r.length; round();
  /* từng bước nằm ở đâu trong bài nghe, bài đọc */
  function why(n, wait){
    const r = D.r[n], W = (((window.EX_WHY||{}).lab||{})['PRE-'+pxU()]||[])[n]; if(!W) return pxGo(round, 2600+wait); g.L = r.l ? r.l.map(x=>pxL(x,r.au)) : null;
    pxWhy(`<h4>${L?'Mỗi bước nằm ở đâu trong bài nghe?':'Mỗi bước nằm ở đâu trong bài đọc?'}</h4>${r.x?`<p class="wy-x">${pxMark(r.x, W.s.map((s,j)=>[s[1],'T',j+1]))}</p>`:''}<ol class="wy-s">${r.s.map((s,j)=>`<li><b>${pxH(s[1])}</b>${g.L?`<p class="wy-q"><button class="ar-btn sm" data-say="${W.s[j][0]}" aria-label="Nghe câu này">🔊</button><span>“${pxMark(g.L[W.s[j][0]].t, [[W.s[j][1],'T']])}”</span></p>`:`<p class="wy-q"><span>“${pxH(W.s[j][1])}”</span></p>`}<p>${pxH(W.s[j][2])}</p></li>`).join('')}</ol>${(r.d||[]).map((d,j)=>`<p class="wy-d"><b>✕ ${pxH(d[1])}</b> ${pxH(W.d[j])}</p>`).join('')}`, W.n, round, wait);
  }
  function round(){
    if(g.n>=D.r.length) return pxFin(g); R = D.r[g.n]; L = R.l ? R.l.map(x=>pxL(x,R.au)) : null; sel = []; tries = 0; g.lock = 0;
    cards = shuffle(R.s.map((s,i)=>({i, ic:s[0], t:s[1]})).concat((R.d||[]).map((s,i)=>({i:-1-i, ic:s[0], t:s[1]})))); T1 = L ? 60 : pxTime(pxW(R.x,cards.map(c=>c.t)),45,95); scn('f1'); R.s.forEach((x,i)=>{ scn(i+1); if(i) scn('f'+i); }); pxE('pxN').textContent = `Món ${g.n+1}/${D.r.length}`;
    pxE('pxB').innerHTML = `<div class="lb-g"><div class="lb-mc" id="lbC"><div class="lb-sc" id="lbO"></div><div class="lb-cap" id="lbCap" hidden></div><span class="lb-lt"></span></div><div class="lb-side"><div class="lb-goal"><i>${R.p}</i><span>Cần làm ra</span><b>${pxH(R.g)}</b></div>${L?`<div class="lb-say"><button class="ar-btn sm" id="lbS">🔊 Nghe lại</button><span class="px-wave" id="pxW"><i></i><i></i><i></i><i></i></span></div>`:`<p class="lb-tx">${pxH(R.x)}</p>`}</div></div>
      <div class="lb-belt" id="lbA"></div><div class="lb-pool" id="lbP"></div><div class="ar-row"><button class="ar-btn big" id="lbG" disabled>⚡ Bật máy</button></div>`; scr();
    if(L) pxE('lbS').onclick = ()=> !g.lock && pxSay(L,false); pxE('lbG').onclick = ()=> run(); draw(); pxMsg('');
    pxHint(hint); pxClock(T1, ()=> run(1)); if(L) pxSay(L,true);
  }
  function hint(){ let k = 0; while(k<sel.length && sel[k]===k) k++; if(k<sel.length){ sel = sel.slice(0,k); draw(); } const b = pxE('lbP').querySelector(`[data-i="${k}"]`); if(b) b.classList.add('tip'); pxMsg('💡 Bước tiếp theo là tấm đang sáng.'); }
  function draw(){
    const C = i=> cards.find(c=>c.i===i); pxE('lbA').innerHTML = R.s.map((_,j)=> j<sel.length ? `<button data-j="${j}">${pic(sel[j])}<em>${j+1}</em><span>${pxH(C(sel[j]).t)}</span></button>` : `<span class="e">${j+1}</span>`).join('');
    pxE('lbP').innerHTML = cards.filter(c=>!sel.includes(c.i)).map(c=>`<button data-i="${c.i}">${pic(c.i)}<span>${pxH(c.t)}</span></button>`).join(''); pxE('lbG').disabled = sel.length<R.s.length;
    pxE('lbP').querySelectorAll('button').forEach(b=> b.onclick = ()=>{ if(g.lock || sel.length>=R.s.length) return; sfx('tap'); sel.push(+b.dataset.i); draw(); pxPop(pxE('lbA').children[sel.length-1],'drop'); }); pxE('lbA').querySelectorAll('button').forEach(b=> b.onclick = ()=>{ if(g.lock) return; sfx('flip'); sel.splice(+b.dataset.j,1); draw(); });
  }
  function run(late){
    if(g.lock) return; g.lock = 1; ttsStop(); g.hold = 0; tries++; let w = sel.findIndex((x,j)=>x!==j); if(w<0 && sel.length<R.s.length) w = sel.length;
    const B = [...pxE('lbA').children], C = pxE('lbC'), nm = k=> pxH(k<0 ? R.d[-1-k][1] : R.s[k][1]), ST = 1150; C.className = 'lb-mc on'; pxE('lbG').disabled = true; const ok = w<0 ? R.s.length : w; pxE('lbC').scrollIntoView({block:'nearest',behavior:'smooth'});
    for(let j=0;j<ok;j++) arT(()=>{ if(!B[j]) return; B[j].classList.add('ok'); scr(j+1, `${j+1}. ${nm(sel[j])}`, 'in'); sfx('flip'); }, 250+j*ST);
    arT(()=>{
      C.classList.remove('on');
      if(w<0){ g.good = (g.good||0)+1; pxAdd(g, tries===1?2:1); C.classList.add('win'); scr(R.s.length, `${R.p} ${pxH(R.g)}`, 'in'); sfx('good'); pxFx(C,'star'); fireConfetti(18); pxMsg(`<b>Thành phẩm đây rồi: ${pxH(R.g)}!</b>`,'ok'); g.n++; return why(g.n-1, 1900); }
      const no = w>=sel.length, d = !no && sel[w]<0 ? R.d[-1-sel[w]] : R.s[w], tx = no ? 'Hết giờ mà băng chuyền còn trống. Máy chạy không tải!' : d[2], em = no ? '🫥' : d[3], big = d[4] && !no;
      if(B[w]) B[w].classList.add('no'); C.classList.add(big?'boom':'bad'); if(no) scr(null,'Hết giờ!','bad'); else scr(sel[w]<0?'d'+(-sel[w]):'f'+Math.min(w+1,R.s.length-1), `✕ ${nm(sel[w])}`, 'in bad');
      if(big){ sfxBoom(); pxFx(C,'boom',18); arT(()=> pxFx(C,'boom',10),260); g3Shake(pxE('arPanel')); } else { sfx('bad'); pxFx(C,'smoke'); g3Shake(C); }
      if(tries<2 && !late){ pxMsg(`${em} ${tx} <b>Làm lại nào!</b>`,'no'); pxGo(()=>{ C.className = 'lb-mc'; sel = sel.slice(0,w); draw(); scr(); pxClock(Math.round(T1*.65), ()=> run(1)); }, 4600); return; }
      g.rev.push(`<b>${pxH(R.g)}</b><p>${R.s.map(s=>s[0]+' '+pxH(s[1])).join(' → ')}</p>`); pxMsg(`${em} ${tx} <b>Xem lại quy trình đúng nhé.</b>`,'no');
      arT(()=>{ C.className = 'lb-mc'; sel = R.s.map((_,i)=>i); draw(); pxE('lbG').disabled = true; R.s.forEach((x,j)=> arT(()=>{ const b = pxE('lbA') && pxE('lbA').children[j]; if(!b) return; b.classList.add('ok'); scr(j+1, `${j+1}. ${pxH(x[1])}`, 'in'); }, j*900)); }, 2600);
      g.n++; why(g.n-1, 3300+R.s.length*900);
    }, 300+ok*ST);
  }
};

/* =================== 3. KHÁCH ĐỔI Ý =================== */
const PX_HOUSE = v=>{ const n = v[0]==null ? 0 : v[0]+2; return `<div class="hsb"><img src="${G3S(`hs-${n}-${n && v[1]!=null ? v[1]+1 : 0}`)}" alt="">${v[2]!=null?g3Img('hf-'+['statue','fountain','stairs'][v[2]]):''}</div>`; };
pxRun.order = D=>{
  const Q = D.r, g = pxOpen('order', Q.reduce((a,r)=> a+(r.s||D.s).length,0)); let R, S, L, v; const F = [0,2,6], M = [1,3,8]; g.line = ()=> D.house?`Dựng đúng ${g.ok}/${g.tot} chi tiết`:`Đúng ý khách ${g.ok}/${g.tot} món`; round();
  function round(){
    if(g.n>=Q.length) return pxFin(g); R = Q[g.n]; S = R.s || D.s.map((s,i)=>[s[0],s[1],R.a[i],R.y[i]]); L = R.l ? R.l.map(x=>pxL(x)) : null; v = S.map(()=>null); g.lock = 0;
    const who = L ? (L.filter(l=>l.v==='B').length>L.length/2 ? M : F)[g.n%3] : ''; pxE('pxN').textContent = D.house?`Công trình ${g.n+1}/${Q.length}`:`Khách ${g.n+1}/${Q.length}`;
    pxE('pxB').innerHTML = `<div class="od ${D.house?'hs':''}">${D.house?`<div class="od-hs" id="odH">${PX_HOUSE(v)}</div>`:`<div class="od-c" id="odC"><div class="od-sh"></div><div id="odF">${g3Vil(who)}</div><div class="od-ct"></div><div class="od-b"><span class="px-wave" id="pxW"><i></i><i></i><i></i><i></i></span><button class="ar-btn sm" id="odR">🔊 Nghe lại</button></div></div>`}
      <div class="od-r">${R.x?`<p class="lb-tx">${pxH(R.x)}</p>`:''}${S.map((s,i)=>`<div class="od-s"><b>${pxH(s[0])}</b><div>${s[1].map((o,j)=>`<button data-i="${i}" data-j="${j}">${pxH(o)}</button>`).join('')}</div></div>`).join('')}<div class="ar-row"><button class="ar-btn big" id="odG" disabled>${D.house?'🏗️ Khánh thành':'🛎️ Bấm chuông'}</button></div></div></div>`;
    pxE('pxB').querySelectorAll('[data-i]').forEach(b=> b.onclick = ()=>{ if(g.lock) return; sfx('tap'); v[+b.dataset.i] = +b.dataset.j; mark(); }); pxE('odG').onclick = ()=> ring(); if(L) pxE('odR').onclick = ()=> !g.lock && pxSay(L,false); pxMsg('');
    pxHint(()=>{ const i = S.findIndex((s,i)=> v[i]!==s[2]); if(i<0) return pxMsg('💡 Mọi thứ đang ổn, bấm đi em!'); const j = [0,1,2].filter(j=> j!==S[i][2])[g.n%2]; const b = pxE('pxB').querySelector(`[data-i="${i}"][data-j="${j}"]`); b.disabled = true; if(v[i]===j){ v[i] = null; mark(); } pxMsg(`💡 ${pxH(S[i][0])}: không phải “${pxH(S[i][1][j].replace(/^[^\w£]+/,''))}”.`); });
    pxClock(L?35:pxTime(pxW(R.x,S.map(s=>s[1])),35,80), ()=> ring(1), p=>{ if(!g.lock && !D.house) g3Mood(pxE('odF'), p>.75?'angry':p>.45?'meh':'happy'); }); if(L) pxSay(L,true);
  }
  function mark(){ pxE('pxB').querySelectorAll('[data-i]').forEach(b=> b.classList.toggle('on', v[+b.dataset.i]===+b.dataset.j)); pxE('odG').disabled = v.some(x=>x==null); if(D.house) pxE('odH').innerHTML = PX_HOUSE(v); }
  function ring(late){
    if(g.lock) return; g.lock = 1; ttsStop(); g.hold = 0; const W = S.filter((s,i)=> v[i]!==s[2]); pxAdd(g, S.length-W.length);
    S.forEach((s,i)=> pxE('pxB').querySelectorAll(`[data-i="${i}"]`).forEach((b,j)=>{ b.disabled = true; b.classList.add(j===s[2]?'right':j===v[i]?'wrong':'dim'); })); pxE('odG').disabled = true; g.n++; const f = pxE('odC') || pxE('odH');
    if(!W.length){ sfx('good'); pxPop(f,'hop'); pxFx(f,'star'); if(pxE('odF')) g3Mood(pxE('odF'),'joy'); else fireConfetti(14); pxMsg(D.house?'<b>Y hệt công trình thật!</b>':'<b>Đúng y những gì khách cần!</b>','ok'); return pxGo(round, 1700); }
    sfx('bad'); g3Shake(f); if(pxE('odF')) g3Mood(pxE('odF'),'angry'); else { pxFx(f,'brick',14,.6); pxFx(f,'smoke',4,.7); } const T = W.map(s=>`<b>${pxH(s[0])}: ${pxH(s[1][s[2]])}</b> <q>${pxH(s[3]).replace(/^&quot;|&quot;$/g,'')}</q>`); g.rev.push(T.join('<br>')); pxMsg(`${late?'Chờ lâu quá!':D.house?'Khác công trình thật mất rồi!':'“Tôi có nói thế đâu!”'}<br>${T.join('<br>')}`,'no'); pxGo(round, 4200+W.length*2000);
  }
};

/* =================== 4. TRẠM THU Ý =================== */
pxRun.catch = D=>{
  const g = pxOpen('catch', D.r.reduce((a,r)=>a+r.l.filter(l=>l[1].some(b=>b[1])).length+2,0)); let ri = 0, li = 0, R, L, bub, got, miss; g.line = ()=> `Bắt được ${g.ok}/${g.tot} ý`; talk();
  function talk(){ if(ri>=D.r.length) return pxFin(g); R = D.r[ri]; li = 0; bub = []; pxE('pxB').innerHTML = `<div class="ct"><div class="ct-l"><i class="ct-d" aria-hidden="true">📡</i><b>${pxH(R.t)}</b><span class="px-wave" id="pxW"><i></i><i></i><i></i><i></i></span><button class="ar-btn sm" id="ctR">🔊 Nghe lại</button></div><div class="ct-a" id="ctA"></div><ol class="ct-n" id="ctN"></ol></div>`; pxE('ctR').onclick = ()=> !g.lock && L && pxSay(L,false); pxMsg(ri?'Bài mới. Giữ vững tín hiệu nhé!':'Nghe tới đâu, bắt ý tới đó.'); rise(0); rise(1); line(); }
  function rise(i){ if(!R.l[i]) return; const A = pxE('ctA'); shuffle(R.l[i][1]).forEach(b=>{ const e = document.createElement('button'); e.className = 'ct-b'; e.style.animationDelay = (-Math.random()*3).toFixed(2)+'s'; e.innerHTML = `<span>${pxH(b[0])}</span>`; const o = {i, ok:b[1], e}; e.onclick = ()=> hit(o); bub.push(o); const K = A.children, at = K[Math.floor(Math.random()*(K.length+1))]; A.insertBefore(e, at||null); }); }
  function line(){
    if(li>=R.l.length) return big(); g.lock = 0; got = 0; miss = 0; const l = R.l[li]; L = [pxL(l[0],R.au)]; pxE('pxN').textContent = `Bài ${ri+1}/${D.r.length} · câu ${li+1}/${R.l.length}`;
    pxHint(()=>{ const w = bub.filter(o=> !o.ok && !o.x && o.i<=li+1)[0]; if(w) pop(w); pxMsg(`💡 Nghe lại nhé: ${pxH(L[0].t.split(' ').slice(0,6).join(' '))}…`); if(!g.hold) pxSay(L,false); }); pxClock(pxTime(pxW(bub.filter(o=>!o.x).map(o=>o.e.textContent)),8,16), ()=> done(1)); pxSay(L,true);
  }
  function pop(o,c){ o.x = 1; o.e.disabled = true; o.e.classList.add(c||'pop'); arT(()=> o.e.remove(), 420); }
  function hit(o){
    if(g.lock || o.x) return;
    if(o.i===li && o.ok){ pop(o,'fly'); got++; sfx('good'); note(o.e.textContent,'ok'); if(got>=R.l[li][1].filter(b=>b[1]).length){ if(!miss) pxAdd(g,1); done(); } return; }
    miss = 1; sfx('bad'); if(o.i===li){ pxFx(o.e,'splash',12); pop(o,'burst'); pxMsg('💥 Bụp! Người nói không nói vậy.','no'); } else { pxPop(o.e,'px-shake'); pxMsg('⏳ Ý này người nói chưa nhắc tới.','no'); }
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
    pxHint(()=>{ const o = O.find(o=>o.i && !o.x); o.x = 1; o.e.disabled = true; o.e.classList.add('pop'); pxMsg('💡 Nhìn lại các ý đã bắt: chúng cùng nói về điều gì?'); }); pxClock(30, ()=> end(null));
    function end(o){ if(g.lock) return; const ok = o && o.i===0; g.lock = 1; O.forEach(x=>{ x.e.disabled = true; x.e.classList.add(x.i===0?'gold':'dim'); }); if(ok){ pxAdd(g,2); sfx('good'); fireConfetti(16); pxMsg('<b>Trọn vẹn cả bài!</b>','ok'); } else { sfx('bad'); g.rev.push(`<b>${pxH(R.t)}</b>: ${pxH(R.f[0])}`); pxMsg(`Cả bài xoay quanh điều này: <b>${pxH(R.f[0])}</b>`,'no'); } ri++; pxGo(talk, ok?1800:4200); }
  }
};

/* =================== 5. DOMINO =================== */
pxRun.domino = D=>{
  const lis = pxU()[0]==='L', g = pxOpen('domino', D.r.length*5); let R, T, sel, tries, cur, TM; const sp = t=>{ const i = t.indexOf(' '); return [t.slice(0,i), t.slice(i+1)]; }; g.line = ()=> `Đổ đúng nhịp ${g.ok}/${g.tot} quân`; round();
  function round(){
    if(g.n>=D.r.length) return pxFin(g); R = D.r[g.n]; T = shuffle(R.c.map((t,i)=>({i,t})).concat(R.d.map((t,i)=>({i:-1-i,t})))); sel = []; tries = 0; cur = null; g.lock = 0; const s = sp(R.s); pxE('pxN').textContent = `Hàng ${g.n+1}/${D.r.length}`;
    pxE('pxB').innerHTML = `<div class="dm"><div class="dm-r" id="dmA"></div><p class="dm-q">${lis?'Chạm để nghe một quân, chạm lần nữa để đặt vào hàng.':'Chuyện gì xảy ra tiếp theo? Chạm để đặt vào hàng, chạm lại để lấy ra.'}</p><div class="dm-p" id="dmP"></div><div class="ar-row"><button class="ar-btn big" id="dmG" disabled>👉 Đẩy!</button></div></div>`;
    pxE('dmG').onclick = ()=> push(); draw(); pxMsg(''); pxHint(()=>{ let k = 0; while(k<sel.length && sel[k]===k) k++; if(k<sel.length){ sel = sel.slice(0,k); draw(); } const b = pxE('dmP').querySelector(`[data-i="${k}"]`); if(b) b.classList.add('tip'); pxMsg('💡 Quân tiếp theo đang sáng.'); });
    pxClock(TM = lis?130:pxTime(pxW(R.s,T.map(x=>x.t)),50,100), ()=> push(1)); if(lis) pxSay([{v:'A',t:s[1]}], true);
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
    for(let j=0;j<=n;j++) arT(()=>{ K[j].classList.add('fall'); pxFx(K[j],'smoke',2,.9); sfx('tap'); }, 250+j*240);
    arT(()=>{
      if(w<0){ pxAdd(g, tries===1?5:Math.max(g.first,3)); sfx('good'); fireConfetti(20); tell(); pxMsg('<b>Đổ trọn cả hàng!</b>','ok'); g.n++; return pxGo(round, lis?5200:2200); }
      const k = K[w+1]; if(k){ k.classList.add('stop'); pxFx(k,'brick',6); } sfx('bad');
      if(tries<2 && !late){ pxMsg(`Khựng lại ở quân số ${w+1}! Chuyện trước đó chưa dẫn tới chuyện này.`,'no'); pxGo(()=>{ sel = sel.slice(0,w); draw(); pxClock(Math.round(TM*.65), ()=> push(1)); }, 2100); return; }
      pxAdd(g, tries===1?g.first:Math.max(g.first,Math.min(3,w))); sel = [0,1,2,3,4]; draw(); tell(); pxMsg('Hàng domino đúng là thế này.','no'); g.rev.push(`<b>${pxH(R.s)}</b><p>${R.c.map(pxH).join('<br>')}</p>`); g.n++; pxGo(round, 9000);
    }, 420+(n+1)*240);
  }
  function tell(){ if(!lis) return; pxE('dmA').querySelectorAll('button.dm-t').forEach((b,j)=>{ b.classList.remove('fall'); b.innerHTML = `<i>${sp(R.c[j])[0]}</i><span>${pxH(sp(R.c[j])[1])}</span>`; }); }
};

/* =================== 6. BẢNG TIN =================== */
pxRun.board = D=>{
  const Q = shuffle(D.r), W = [0,1,2,3,4,5,6,7], NW = pxW(D.n),  g = pxOpen('board', Q.length), N = shuffle(D.n.map((n,i)=>i)); g.line = ()=> `${g.ok}/${g.tot} người ra về vui vẻ`;
  pxE('pxB').innerHTML = `<div class="bd-c" id="bdC"></div><div class="bd" id="bdN">${N.map((i,k)=>`<button data-i="${i}" style="--r:${[-1.4,1,-.6,1.5,.8,-1.2,1.3,-.8][k]}deg;--p:${['#FFF3B8','#D8F0FF','#FFE0EA','#E3F6D8'][k%4]}"><b>${pxH(D.n[i][0])}</b>${pxH(D.n[i][1])}</button>`).join('')}</div><div class="ar-row"><button class="ar-btn ghost" id="bdX" data-i="-1">🤷 Không có tờ nào phù hợp</button></div>`;
  pxE('pxB').querySelectorAll('[data-i]').forEach(b=> b.onclick = ()=> pick(+b.dataset.i)); next();
  function next(){
    if(g.n>=Q.length) return pxFin(g); g.lock = 0; pxE('pxB').querySelectorAll('[data-i]').forEach(b=>{ b.classList.remove('right','wrong','dim','torn'); b.disabled = false; }); pxE('bdC').classList.remove('away'); pxE('pxN').textContent = `Người ${g.n+1}/${Q.length}`;
    pxE('bdC').innerHTML = `<div class="bd-v">${g3Vil(W[g.n%8])}</div><p>${pxH(Q[g.n][0])}</p><span class="bd-q" aria-hidden="true">${W.slice(g.n+1, Math.min(Q.length,g.n+4)).map(i=>g3Vil(i)).join('')}</span>`; pxPop(pxE('bdC'),'in'); pxMsg('');
    pxHint(()=>{ const a = Q[g.n][1]; shuffle(N.filter(i=>i!==a)).slice(0,5).forEach(i=>{ const b = pxE('bdN').querySelector(`[data-i="${i}"]`); b.classList.add('dim'); b.disabled = true; }); pxMsg('💡 Đã gỡ bớt 5 tờ không liên quan.'); }); pxClock(g.n ? pxTime(pxW(Q[g.n][0]),45,55) : pxTime(NW,30,90), ()=> pick(-9), p=>{ if(!g.lock) g3Mood(pxE('bdC'), p>.75?'angry':p>.45?'meh':'happy'); });
  }
  function pick(i){
    if(g.lock) return; g.lock = 1; const q = Q[g.n], ok = i===q[1], B = k=> pxE('pxB') && pxE('pxB').querySelector(`[data-i="${k}"]`); if(B(i)) B(i).classList.add(ok?'right':'wrong'); B(q[1]).classList.add('right'); g3Mood(pxE('bdC'), ok?'joy':'angry'); g.n++;
    if(ok){ pxAdd(g,1); sfx('good'); pxFx(pxE('bdC').firstElementChild,'star'); pxPop(pxE('bdC').firstElementChild,'hop'); pxMsg('“Đúng thứ tôi cần, cảm ơn em!”','ok'); pxGo(next, 1500); } else { sfx('bad'); if(B(i)) B(i).classList.add('torn'); arT(()=>{ const c = pxE('bdC'); if(c) c.classList.add('away'); }, 1400); if(VG.phone()) B(q[1]).scrollIntoView({block:'nearest'}); g.rev.push(`<q>${pxH(q[0])}</q><br>→ <b>${q[1]<0?'Không có tờ nào':pxH(D.n[q[1]][0])}</b>. ${pxH(q[2])}`); pxMsg(`${i===-9?'Người ta chờ lâu quá nên bỏ đi rồi. ':''}${q[1]<0?'Không tờ nào hợp cả.':`Tờ cần tìm: <b>${pxH(D.n[q[1]][0])}</b>.`} ${pxH(q[2])}`,'no'); pxGo(next, 5500); }
  }
};

/* =================== 7. AI NÓI DỐI? =================== */
pxRun.liar = D=>{
  const g = pxOpen('liar', D.r.length), W = [[8,0,3],[1,10,2],[4,9,6],[12,3,5],[7,14,11]]; let O, two; g.line = ()=> `Bắt trúng ngay ${g.ok}/${g.tot} vụ`; next();
  function next(){
    if(g.n>=D.r.length) return pxFin(g); const R = D.r[g.n]; O = shuffle(R[1]); two = 0; g.lock = 0; pxE('pxN').textContent = `Vụ ${g.n+1}/${D.r.length}`;
    pxE('pxB').innerHTML = `<div class="lr-n">📰 ${pxH(R[0])}</div><div class="lr">${O.map((o,j)=>`<button data-j="${j}"><p>“${pxH(o[0])}”</p><div class="lr-v">${g3Vil(W[g.n%5][j])}${g3Img('jail','lr-j')}</div><em>👉 Bắt!</em></button>`).join('')}</div>`; pxE('pxB').querySelectorAll('[data-j]').forEach(b=> b.onclick = ()=> grab(+b.dataset.j)); pxMsg('');
    pxHint(()=>{ const j = O.findIndex(o=>o[1]===1), b = B(j); b.disabled = true; b.classList.add('free'); pxMsg('💡 Một người vô tội đã được về.'); }); pxClock(pxTime(pxW(R[0],O.map(o=>o[0])),35,65), ()=> grab(-1));
  }
  const B = j=> pxE('pxB') && pxE('pxB').querySelector(`[data-j="${j}"]`);
  function grab(j){
    if(g.lock) return; const k = O.findIndex(o=>o[1]===0), R = D.r[g.n];
    if(j===k){ g.lock = 1; if(!two) pxAdd(g,1); else g.rev.push(rv(R,k)); B(k).classList.add('jail'); arT(()=> pxFx(B(k),'smoke',3,.9),260); g3Mood(B(k),'sad'); sfx('good'); pxMsg('🚓 <b>Bắt được rồi!</b>','ok'); g.n++; return why(R, 1300); }
    if(j>=0){ B(j).disabled = true; B(j).classList.add('free'); sfx('bad'); g3Mood(B(j),'angry'); pxPop(B(j),'px-shake'); const t = O[j][1]===1 ? '😭 Oan quá! Bài có nói đúng như vậy.' : '🤷 Chưa đủ bằng chứng: bài không hề nhắc tới chuyện này.'; if(!two){ two = 1; return pxMsg(t+' Còn một lần nữa.','no'); } pxMsg(t,'no'); }
    g.lock = 1; sfx('bad'); B(k).classList.add('run'); g3Mood(B(k),'joy'); pxE('pxM').insertAdjacentHTML('beforeend',` Kẻ nói dối chạy mất rồi: <b>“${pxH(O[k][0])}”</b>`); g.rev.push(rv(R,k)); g.n++; why(R, 1700);
  }
  /* từng lời khai: TRUE, FALSE hay NOT GIVEN, vì chỗ nào trong bài */
  function why(R, wait){
    const W = (((window.EX_WHY||{}).liar||{})['PRE-'+pxU()]||[])[D.r.indexOf(R)]; if(!W) return pxGo(next, 4200); const V = [['F','FALSE'],['T','TRUE'],['N','NOT GIVEN']], ix = [0,1,2].sort((a,b)=> R[1][a][1]-R[1][b][1]);
    pxWhy(`<h4>Vì sao?</h4><p class="wy-x">${pxMark(R[0], ix.filter(i=>R[1][i][1]<2).map(i=>[W[i][0], V[R[1][i][1]][0]]))}</p><ul class="wy-l">${ix.map(i=>{ const v = V[R[1][i][1]]; return `<li class="${v[0]}"><em>${v[1]}</em><div><b>“${pxH(R[1][i][0])}”</b>${W[i][0]?`<p class="wy-q"><span>Bài viết: “${pxH(W[i][0])}”</span></p>`:''}<p>${pxH(W[i][1])}</p></div></li>`; }).join('')}</ul>`, W[3], next, wait);
  }
  const rv = (R,k)=> `${pxH(R[0])}<br>Nói dối: <b>“${pxH(O[k][0])}”</b> ${pxH(O[k][2])}`;
};

/* =================== 8. BẺ GHI TÀU =================== */
pxRun.train = D=>{
  const Q = shuffle(D.r), g = pxOpen('train', Q.length), Y = [52,150,248]; let q, sw, L; g.line = ()=> `${g.ok}/${g.tot} chuyến vào đúng ga`;
  const at = (x,y)=>{ const t = pxE('trT'); t.style.left = x/7.6+'%'; t.style.top = y/3+'%'; };
  const tr = j=>`M330 150C420 150 420 ${Y[j]} 520 ${Y[j]}H760`;
  pxE('pxB').innerHTML = `<p class="tr-q">${pxH(D.q)}</p><div class="tr-s" id="trS"></div><div class="tr-w"><div class="tr"><img class="tr-m" src="g3/b/map-train.webp" alt=""><svg viewBox="0 0 760 300" preserveAspectRatio="none" aria-hidden="true"><path id="trP" d="" fill="none" stroke="#F2A71B" stroke-width="9"/><circle cx="330" cy="150" r="13" fill="#BB0000" stroke="#fff" stroke-width="4"/></svg><div class="tr-t" id="trT">${g3Img('wagon')}${g3Img('loco')}</div>${Y.map((y,j)=>`<span class="tr-b b${j}" style="top:${y/3}%" aria-hidden="true">${j+1}</span>`).join('')}</div><div class="tr-gs">${D.b.map((b,j)=>`<button class="tr-g b${j}" data-j="${j}" style="top:${Y[j]/3}%"><i aria-hidden="true">${j+1}</i><span>${pxH(b)}</span></button>`).join('')}</div></div>`;
  pxE('pxB').querySelectorAll('.tr-g').forEach(b=> b.onclick = ()=>{ if(g.lock) return; sw = +b.dataset.j; g.hold = 0; sfx('flip'); show(); go(); }); next();
  function show(){ pxE('trP').setAttribute('d', sw==null?'':tr(sw)); pxE('pxB').querySelectorAll('.tr-g').forEach((b,j)=> b.classList.toggle('on', j===sw)); }
  function next(){
    if(g.n>=Q.length) return pxFin(g); q = Q[g.n]; sw = null; g.lock = 0; pxE('pxN').textContent = `Chuyến ${g.n+1}/${Q.length}`; L = D.a ? [pxL(q[0])] : null; show(); pxE('pxB').querySelectorAll('.tr-g').forEach(b=>{ b.disabled = false; b.classList.remove('right','wrong','dim'); }); pxE('trT').className = 'tr-t'; at(-30,150);
    pxE('trS').innerHTML = L ? `<span class="px-wave" id="pxW"><i></i><i></i><i></i><i></i></span><button class="ar-btn sm" id="trR">🔊 Nghe lại</button>` : `“${pxH(q[0])}”`; if(L) pxE('trR').onclick = ()=> !g.lock && pxSay(L,false); pxMsg('');
    pxHint(()=>{ const j = [0,1,2].filter(j=>j!==q[1])[g.n%2], b = pxE('pxB').querySelector(`.tr-g[data-j="${j}"]`); b.disabled = true; b.classList.add('dim'); if(sw===j){ sw = null; show(); } pxMsg('💡 Một ga đã đóng cửa.'); });
    const s = L ? 14 : pxTime(pxW(q[0]),13,18); pxClock(s, go, p=> at(-30+360*Math.max(0,p),150)); if(L) pxSay(L,true);
  }
  function go(){
    if(g.lock) return; g.lock = 1; ttsStop(); clearInterval(AR.clk); const ok = sw===q[1], t = pxE('trT'); if(sw!=null){ t.classList.add('go'); arT(()=> at(330,150), 20); arT(()=> at(425,(150+Y[sw])/2), 300); arT(()=> at(545,Y[sw]), 520); } else t.classList.add('off'); g.n++;
    arT(()=>{ const G = pxE('pxB').querySelectorAll('.tr-g'); G[q[1]].classList.add('right'); if(sw!=null && !ok) G[sw].classList.add('wrong'); const tx = q[0][1] && Array.isArray(q[0]) ? q[0][1] : ''; if(tx) pxE('trS').innerHTML = `“${pxH(tx)}”`;
      if(ok){ pxAdd(g,1); sfx('good'); pxFx(t,'star'); pxMsg(`Vào đúng ga! ${pxH(q[2])}`,'ok'); pxGo(next, 1900); } else { sfx('bad'); t.classList.remove('off'); t.classList.add('bad'); pxFx(t,'boom',10); g3Shake(document.querySelector('.tr')); g3Play('no',.8,1); g.rev.push(`“${pxH(tx||q[0])}” → <b>${pxH(D.b[q[1]])}</b>. ${pxH(q[2])}`); pxMsg(`${sw==null?'Hết giờ mà chưa chọn ga, tàu trật bánh!':'Nhầm ga! Hành khách la ầm lên.'} Ga đúng: <b>${pxH(D.b[q[1]])}</b>. ${pxH(q[2])}`,'no'); pxGo(next, 5200); } pxE('pxM').scrollIntoView({block:'nearest',behavior:'smooth'}); }, sw==null?950:820);
  }
};

/* =================== 9. SOÁT BÁO =================== */
pxRun.fix = D=>{
  const g = pxOpen('fix', D.r.length*3); let S, left, miss; g.line = ()=> `Sửa đúng ${g.ok}/${g.tot} chỗ`; next();
  function next(){
    if(g.n>=D.r.length) return pxFin(g); const R = D.r[g.n]; g.lock = 0; miss = 0; S = R[1].split('|').map(t=>{ const m = t.match(/^\{(.+?)=>(.+?)\/(.+?)\}(.*)$/); return m ? {t:m[1], a:m[2], o:m[3], p:m[4]} : {t}; }); left = S.filter(s=>s.a).length; pxE('pxN').textContent = `Bản in ${g.n+1}/${D.r.length}`;
    pxE('pxB').innerHTML = `<div class="fx"><div class="fx-s"><b>Bài gốc</b><p>${pxH(R[0])}</p></div><div class="fx-p" id="fxP"><header>THE VILLAGE NEWS</header><p>${S.map((s,i)=>`<button data-i="${i}">${pxH(s.t)}</button>${s.p||''}`).join(' ')}</p><div class="fx-o" id="fxO"></div><span class="fx-st" id="fxS"></span></div></div><div class="fx-c" id="fxC">${[0,1,4,7,10].map(i=>g3Vil(i,'meh')).join('')}</div>`;
    pxE('fxP').querySelectorAll('[data-i]').forEach(b=> b.onclick = ()=> tap(+b.dataset.i)); say(); pxHint(()=>{ const i = S.findIndex(s=>s.a && !s.d); if(i<0) return; const n = S.length, k = Math.floor(i/n*3); pxMsg(`💡 Có một chỗ sai ở ${['phần đầu','phần giữa','phần cuối'][k]} của bản in.`); S.forEach((s,j)=>{ if(Math.abs(j-i)<=1) B(j).classList.add('tip'); }); }); pxClock(pxTime(pxW(R[0])+pxW(S.map(x=>x.t)),50,110), print);
  }
  const B = i=> pxE('fxP') && pxE('fxP').querySelector(`[data-i="${i}"]`); 
  function say(){ pxMsg(`Còn <b>${left}</b> chỗ sai. Chạm vào chỗ em thấy khác bài gốc.`); }
  function tap(i){
    if(g.lock || S[i].d) return; pxE('fxP').querySelectorAll('.sel').forEach(b=>b.classList.remove('sel')); const s = S[i], O = pxE('fxO');
    if(!s.a){ sfx('bad'); pxPop(B(i),'px-shake'); g.left -= 6; O.innerHTML = ''; pxMsg(`“${pxH(s.t)}” khớp với bài gốc rồi. Mất 6 giây!`,'no'); return; }
    sfx('tap'); B(i).classList.add('sel'); O.innerHTML = `<span>✏️ Thay bằng:</span>${shuffle([s.a,s.o]).map(t=>`<button>${pxH(t)}</button>`).join('')}`; O.querySelectorAll('button').forEach(b=> b.onclick = ()=>{ if(g.lock) return; const ok = b.textContent===s.a; s.d = 1; left--; O.innerHTML = ''; B(i).className = ok?'ok':'no'; B(i).innerHTML = `<s>${pxH(s.t)}</s> ${pxH(s.a)}`; if(ok){ pxAdd(g,1); sfx('good'); } else { sfx('bad'); miss++; } if(left) { say(); if(!ok) pxMsg(`Phải là “${pxH(s.a)}”. Còn <b>${left}</b> chỗ sai.`,'no'); } else print(); });
  }
  function print(){
    if(g.lock) return; g.lock = 1; const bad = left+miss; S.forEach((s,i)=>{ if(s.a && !s.d){ B(i).className = 'no'; B(i).innerHTML = `<s>${pxH(s.t)}</s> ${pxH(s.a)}`; } }); pxE('fxO').innerHTML = ''; const st = pxE('fxS'); st.textContent = bad?'IN SAI':'ĐƯỢC IN'; st.className = 'fx-st '+(bad?'no':'ok'); g.n++; document.querySelectorAll('#fxC .g3v').forEach((v,i)=>{ g3Mood(v,'joy'); v.style.animationDelay = i*90+'ms'; v.classList.add(bad?'laugh':'hop3'); }); if(bad) pxFx(pxE('fxP'),'shard',16);
    if(bad){ sfx('bad'); g.rev.push(`${pxH(D.r[g.n-1][0])}<br>→ ${S.map(s=> s.a?`<b>${pxH(s.a)}</b>${s.p}`:pxH(s.t)).join(' ')}`); pxMsg(`${left?'Hết giờ, báo đã in mất rồi! ':''}Cả làng đang ôm bụng cười tờ báo!`,'no'); pxGo(next, 6500); } else { sfx('good'); fireConfetti(16); pxMsg('<b>Bản in sạch bong!</b>','ok'); pxGo(next, 1900); }
  }
};

/* =================== 10. BẮN BÓNG BAY =================== */
pxRun.shoot = ()=>{
  const G = window.EX_GAMES[pxU()], lis = pxU()[0]==='L', Q = shuffle([G.m1,G.m2].flatMap(m=> (m.g['4']||[]).map(b=> Object.assign({au:m.au}, b)))), g = pxOpen('shoot', Q.length); let q, O, L; g.line = ()=> `Bắn trúng ${g.ok}/${g.tot} quả`;
  pxE('pxB').innerHTML = `<div class="sh-q" id="shQ"></div><div class="sh" id="shA"><img class="sh-m" src="g3/b/shoot.webp" alt=""><div class="sh-c c1"></div><div class="sh-c c2"></div><div class="sh-g" id="shG"></div><div class="sh-h" id="shH">${pxHero()}</div><div class="sh-a" id="shW" hidden>${g3Img('arrow')}</div></div>`; g3PreHero(['act','wet','cheer']); next();
  function next(){
    if(g.n>=Q.length) return pxFin(g); q = Q[g.n]; O = shuffle(q.o.map((t,i)=>({t,i,w:q.w[i]}))); g.lock = 0; pxE('pxN').textContent = `Lượt ${g.n+1}/${Q.length}`; L = lis ? [q.at ? {v:'A',t:q.x0||q.x,at:q.at,au:q.au} : {v:'A',t:q.x}] : null;
    pxE('shQ').innerHTML = L ? `<span class="px-wave" id="pxW"><i></i><i></i><i></i><i></i></span><button class="ar-btn sm" id="shR">🔊 Nghe lại</button>` : `“${pxH(q.x)}”`; if(L) pxE('shR').onclick = ()=> !g.lock && pxSay(L,false); if(g.n) pxMsg(''); else pxMsg('Quả nào cùng ý với câu vừa '+(lis?'nghe':'đọc')+'?');
    pxE('shG').innerHTML = O.map((o,j)=>`<button class="sh-b b${j}" data-j="${j}"><span>${pxH(o.t)}</span></button>`).join(''); pxE('shG').querySelectorAll('button').forEach(b=> b.onclick = ()=> fire(+b.dataset.j)); rise(0);
    pxHint(()=>{ const j = O.findIndex(o=>o.i===2), b = pxE('shG').querySelector(`[data-j="${j}"]`); b.disabled = true; b.classList.add('pop'); sfx('flip'); pxMsg('💡 Một quả bóng nước đã tự vỡ.'); }); pxClock(lis?pxTime(pxW(q.o),8,20):pxTime(pxW(q.x,q.o),12,26), ()=> fire(-1), rise); g3Pose(pxE('shH'),'idle'); if(L) pxSay(L,true);
  }
  function rise(p){ const e = pxE('shG'); if(e && !g.lock) e.style.transform = `translateY(${(innerWidth<=760?14-Math.max(0,p)*22:38-Math.max(0,p)*58).toFixed(1)}%)`; }
  function fire(j){
    if(g.lock) return; g.lock = 1; ttsStop(); g.hold = 0; const r = O.findIndex(o=>o.i===0), ok = j===r, B = k=> pxE('shG') && pxE('shG').querySelector(`[data-j="${k}"]`); g.n++;
    if(j>=0) g3Pose(pxE('shH'),'act'); if(j>=0){ const A = pxE('shA').getBoundingClientRect(), t = B(j).getBoundingClientRect(), h = pxE('shH').getBoundingClientRect(), w = pxE('shW'), x0 = h.left+h.width/2-A.left, y0 = h.top-A.top, x1 = t.left+t.width/2-A.left, y1 = t.top+t.height/2-A.top; w.hidden = false; w.style.transition = 'none'; w.style.transform = `translate(${x0}px,${y0}px) rotate(${Math.atan2(y1-y0,x1-x0)}rad)`; void w.offsetWidth; w.style.transition = 'transform .26s linear'; w.style.transform = `translate(${x1}px,${y1}px) rotate(${Math.atan2(y1-y0,x1-x0)}rad)`; sfx('tap'); }
    arT(()=>{ pxE('shW').hidden = true; if(j>=0) B(j).classList.add(ok?'hit':'wet'); if(lis) pxE('shQ').innerHTML = `“${pxH(q.x0||q.x)}”`;
      if(j>=0) pxFx(B(j), ok?'star':'splash', 16); if(ok){ g3Pose(pxE('shH'),'cheer'); pxAdd(g,1); sfx('good'); pxMsg('Trúng phóc!','ok'); pxGo(next, 1500); } else { sfx('bad'); if(j>=0){ arT(()=> pxFx(pxE('shH'),'splash',18,.1),180); g3Play('nuoc',.7,1); arT(()=> g3Pose(pxE('shH'),'wet'),260); pxPop(pxE('shH'),'ouch'); } else g3Pose(pxE('shH'),'sad'); B(r).classList.add('gold'); const w = j>=0 && O[j].w ? ` (${pxH(O[j].w)})` : ''; g.rev.push(`“${pxH(q.x0||q.x)}”<br>→ <b>${pxH(q.o[0])}</b>`); pxMsg(`${j<0?'Bóng bay mất rồi!':'💦 Ướt hết rồi!'+w} Đúng ý là: <b>${pxH(q.o[0])}</b>`,'no'); pxGo(next, 4800); } }, j>=0?270:20);
  }
};
