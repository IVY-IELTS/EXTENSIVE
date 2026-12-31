/* ===================================================================
   ACTUAL TEST: trang "Xem giải thích" sau khi nộp bài
   actual/ex/<đề>-<kỹ năng>.json = {ex:{câu: lời giải}, ev:{câu: chỗ nghe hoặc đọc ra đáp án}, tr:[phần][[người nói, câu, giây]]}
   Reading: ev = [[đoạn thứ mấy trong bài, chữ đầu, chữ cuối]]; Listening: ev = [câu thứ mấy trong lời thoại của phần đó]
   =================================================================== */
let RV = null;
const RV_I = {
  see:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 3h16a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2h-8l-5 4v-4H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="11.2" cy="9.8" r="3.2" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="m13.6 12.2 2.6 2.6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
  play:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4v16l13-8z"/></svg>',
  pause:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4h4.4v16H6zm7.6 0H18v16h-4.4z"/></svg>',
  set:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h9m5 0h2M4 17h2m5 0h9" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="15.5" cy="7" r="2.4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="8.5" cy="17" r="2.4" fill="none" stroke="currentColor" stroke-width="2"/></svg>'
};
function rvOff(){ if(RV && RV.au){ RV.au.pause(); RV.au.removeAttribute('src'); } RV = null; }
async function atReview(id, sk, res){
  if(!await atLoad(id, sk)) return;
  const t = EX_ACTUAL.find(x=>x.id===id), S = t[sk];
  if(!S.x){
    atToast('Đang mở lời giải…');
    try{ const r = await fetch(`actual/ex/${id}-${sk}.json`); if(!r.ok) throw 0; S.x = await r.json(); }
    catch(e){ atToast('Chưa mở được lời giải. Em kiểm tra mạng rồi bấm lại nhé.', 4000); return; }
    atToast('');
  }
  rvOff(); AT = null;
  const r = atGrade(S, res.a), me = RV = {id, sk, t, S, res, r, part:0, open:{}, cur:0, follow:true, fs:storage.get('rv_fs')||1, all:!!storage.get('rv_all')};
  me.ranges = S.parts.map(p=> [p.groups[0].r[0], p.groups[p.groups.length-1].r[1]]);
  const notes = res.nt||[], el = atShell(); el.classList.remove('nt','nohl');
  el.innerHTML = `<header class="ax-top"><button class="ax-x" id="rvX" aria-label="Về trang kết quả" title="Về trang kết quả">✕</button><div class="ax-tt"><b>${escHtml(atTitle(t,sk))}</b><small>Thời gian làm bài: <b>${atTime(res.t)}</b></small></div>
      <span class="ax-sc"><b>${Object.values(r).filter(x=>x===1).length}/40</b> câu đúng</span><div class="ax-tb">${notes.length?'<button id="rvNt" aria-expanded="false">Xem note</button>':''}<button id="rvSet" aria-expanded="false">${RV_I.set} Cài đặt</button></div><div class="at-pop" id="rvPop" hidden></div></header>
    <main class="at-main" id="atMain"><div class="at-split" id="atSplit"><section class="ax-l" id="rvL"></section><div class="at-div" id="atDiv" role="separator" aria-label="Kéo để đổi độ rộng"><i>↔</i></div><section class="at-qs ax-r" id="rvR"></section></div></main>
    <footer class="ax-bot" id="rvBot"></footer>`;
  const m = atEl('#atMain'), pop = atEl('#rvPop'), pops = {
    set(){ pop.innerHTML = `<p>Cỡ chữ</p><div class="at-fs">${[1,1.15,1.3].map((x,i)=>`<button data-f="${x}" style="font-size:${14+i*4}px" class="${me.fs===x?'on':''}" aria-label="Cỡ chữ ${i+1}">A</button>`).join('')}</div><button data-all>${me.all?'Ẩn bớt lời giải':'Hiện lời giải của mọi câu'}</button>`;
      pop.querySelectorAll('[data-f]').forEach(b=> b.onclick = ()=>{ storage.set('rv_fs', me.fs = +b.dataset.f); m.style.setProperty('--fs', me.fs); shut(); });
      pop.querySelector('[data-all]').onclick = ()=>{ storage.set('rv_all', me.all = !me.all); el.querySelector('#rvR').classList.toggle('all', me.all); shut(); }; },
    nt(){ pop.innerHTML = notes.map(h=>`<div class="ax-nt"><small>Part ${h.p+1} · ${escHtml(h.q)}</small><p>${escHtml(h.x)}</p></div>`).join(''); }
  };
  const shut = ()=>{ pop.hidden = true; el.querySelectorAll('.ax-tb button').forEach(b=> b.setAttribute('aria-expanded','false')); };
  const tog = (k,b)=>{ const on = pop.hidden || pop.dataset.k!==k; shut(); if(!on) return; pop.dataset.k = k; pops[k](); pop.hidden = false; b.setAttribute('aria-expanded','true'); };
  m.style.setProperty('--fs', me.fs);
  atEl('#rvX').onclick = ()=>{ rvOff(); atResult(id, sk, res); };
  atEl('#rvSet').onclick = e=> tog('set', e.currentTarget); if(notes.length) atEl('#rvNt').onclick = e=> tog('nt', e.currentTarget);
  if(S.audio) rvPlayer();
  rvDivider(); rvPart(0);
}
/* ---------- khung câu hỏi ---------- */
const rvBadge = n=> `<${RV.S.audio?`button type="button" data-play="${n}" title="Nghe từ đây" aria-label="Câu ${n}: nghe từ đây"`:'span'} class="ax-n ${RV.r[n]===1?'ok':'no'}">${RV.S.audio?RV_I.play:''}${n}</${RV.S.audio?'button':'span'}>`;
const rvSee = n=> `<button type="button" class="ax-see" data-see="${n}" title="Xem vị trí" aria-label="Câu ${n}: xem vị trí và lời giải" aria-expanded="false">${RV_I.see}</button>`;
const rvCard = ns=> `<div class="ax-card" data-card="${ns[0]}">${ns.map(n=>`<p><b>Câu ${n}.</b> <span lang="en">${escHtml(RV.S.x.ex[n]||'')}</span></p>`).join('')}${ns.some(n=>RV.S.x.ev[n])?'':'<p class="mut">Câu này không có một câu cụ thể trong bài để chỉ vào.</p>'}</div>`;
function rvFill(g, n){
  const show = v=>{ if(g.k!=='drag') return v; const o = g.opts.find(x=>x[0]===v); return o ? (o[0]===o[1]?o[1]:o[0]+'. '+o[1]) : v; };
  const mine = String(RV.res.a[n]||'').trim(), ok = RV.r[n]===1;
  return `<span class="ax-a" data-q="${n}">${rvBadge(n)}${ok?'':mine?`<s>${escHtml(show(mine))}</s><i class="ar">→</i>`:'<i class="ax-no" title="Em bỏ qua câu này">✗</i><i class="ar">→</i>'}<b>${ok && g.k==='gap' ? escHtml(mine) : RV.S.key[n].map(v=>escHtml(show(v))).join(' / ')}</b>${rvSee(n)}</span>`;
}
function rvGroup(g){
  const [a,b] = g.r, A = RV.res.a, K = RV.S.key;
  let h = `<section class="at-g"><h3>${b===a?'Question '+a:'Questions '+(b-a===1?a+' and '+b:a+'–'+b)}</h3>${g.ins.map(x=>`<p>${x}</p>`).join('')}`;
  if(g.img) h += `<div class="at-pic"><img src="${g.img}" alt="Picture for questions ${a} to ${b}"></div>`;
  const opt = (v, txt, mine, right)=> `<p class="o ${right?'good':mine?'bad':''}">${txt}${mine?' <small>Em chọn</small>':''}</p>`;
  if(g.k==='gap' || g.k==='drag'){
    if(g.k==='drag' && g.opts.some(o=>o[0]!==o[1])) h += `<details class="ax-op" ${g.opts.length<12?'open':''}><summary>${g.title||'Options'}</summary>${g.opts.map(o=>`<p><b>${o[0]}.</b> ${escHtml(o[1])}</p>`).join('')}</details>`;
    h += `<div class="at-text ${g.box?'box':''}">${g.html.replace(/\{\{(\d+)\}\}/g, (_,n)=> rvFill(g, +n))}</div>`;
  }
  if(g.k==='mcq') h += g.items.map(q=>`<div class="at-q" data-q="${q.n}"><p class="qq">${rvBadge(q.n)}<span>${escHtml(q.q)}</span>${rvSee(q.n)}</p>${q.o.map((o,i)=>{ const v = g.val?o:AT_AZ[i]; return opt(v, g.val?escHtml(o):`<b>${v}.</b> ${escHtml(o)}`, A[q.n]===v, K[q.n].includes(v)); }).join('')}${rvCard([q.n])}</div>`).join('');
  if(g.k==='many'){ const ks = g.n.map(n=>K[n][0]), me = g.n.map(n=>A[n]); h += `<div class="at-q" data-q="${g.n[0]}"><p class="qq">${g.n.map(rvBadge).join('')}<span>${escHtml(g.q)}</span>${rvSee(g.n[0])}</p>${g.o.map((o,i)=> opt(0, `<b>${AT_AZ[i]}.</b> ${escHtml(o)}`, me.includes(AT_AZ[i]), ks.includes(AT_AZ[i]))).join('')}${rvCard(g.n)}</div>`; }
  if(g.k==='grid') h += `<div class="at-tw"><table class="at-grid ax-grid"><thead><tr><th></th>${g.cols.map(c=>`<th>${c}</th>`).join('')}</tr></thead><tbody>${g.items.map(q=>`<tr data-q="${q.n}"><th>${rvBadge(q.n)}<span>${escHtml(q.q)}</span>${rvSee(q.n)}</th>${g.cols.map(c=>{ const k = K[q.n].includes(c), y = A[q.n]===c; return `<td class="${k?'good':y?'bad':''}">${k?`<b aria-label="Đáp án ${c}">✓</b>`:y?`<b aria-label="Em chọn ${c}">✗</b>`:''}</td>`; }).join('')}</tr><tr class="ax-tr"><td colspan="${g.cols.length+1}">${rvCard([q.n])}</td></tr>`).join('')}</tbody></table></div>`;
  return h+'</section>';
}
function rvPart(i){
  const P = RV.S.parts[i], L = atEl('#rvL'), R = atEl('#rvR'); RV.part = i; RV.cur = 0; RV.open = {}; RV.line = -1;
  R.innerHTML = `<p class="ax-tip">Bấm ${RV_I.see} để xem vị trí đáp án và lời giải.${RV.S.audio?' Bấm số câu để nghe từ chỗ đó.':''}</p>`+P.groups.map(rvGroup).join('');
  R.classList.toggle('all', RV.all); R.scrollTop = 0;
  /* ô điền nằm giữa câu văn: lời giải đặt ngay dưới dòng hoặc dưới bảng chứa ô đó */
  R.querySelectorAll('.at-text .ax-a').forEach(a=>{ const n = +a.dataset.q, tb = a.closest('table'), at = tb || a.closest('p,li,h4,h5,.fl') || a, d = document.createElement('div'); d.innerHTML = rvCard([n]);
    let x = at; if(at.tagName==='LI') at.append(d.firstChild); else { while(x.nextElementSibling && x.nextElementSibling.matches('.ax-card')) x = x.nextElementSibling; x.after(d.firstChild); } });
  R.querySelectorAll('[data-see]').forEach(b=> b.onclick = ()=> rvLook(+b.dataset.see));
  R.querySelectorAll('[data-play]').forEach(b=> b.onclick = ()=> rvHear(+b.dataset.play));
  const T = atEl('#rvT') || L;
  if(RV.S.audio){ let who = null;
    T.innerHTML = `<h2>${escHtml(P.name||'Part '+(i+1))}</h2>`+RV.S.x.tr[i].map((x,k)=>{ const w = x[0]!==who; who = x[0]; return `<div class="ax-s ${w&&x[0]?'w':''}"><b>${w&&x[0]?escHtml(x[0])+':':''}</b><button type="button" data-l="${k}" title="Nghe từ câu này">${escHtml(x[1])}</button></div>`; }).join('');
    T.querySelectorAll('[data-l]').forEach(b=> b.onclick = ()=> rvSeek(RV.S.x.tr[i][+b.dataset.l][2]));
  } else T.innerHTML = `<article class="at-pass" id="rvP" tabindex="0"><h2>${escHtml(P.title)}</h2>${P.pass}</article>`;
  T.scrollTop = 0; rvBot(); rvLine();
}
function rvBot(){
  atEl('#rvBot').innerHTML = RV.S.parts.map((p,i)=>{ const [a,b] = RV.ranges[i], ns = []; for(let n=a;n<=b;n++) ns.push(n);
    return i===RV.part ? `<div class="ax-p on"><b>${p.name||'Part '+(i+1)}</b><span class="ax-ns">${ns.map(n=>`<button data-j="${n}" class="${RV.r[n]===1?'ok':'no'} ${RV.cur===n?'cur':''}" aria-label="Câu ${n}, ${RV.r[n]===1?'đúng':RV.r[n]===0?'sai':'bỏ qua'}">${n}</button>`).join('')}</span></div>`
      : `<button class="ax-p" data-p="${i}"><b>${p.name||'Part '+(i+1)}</b> <span>${ns.filter(n=>RV.r[n]===1).length}/${ns.length}</span></button>`; }).join('')+'<button class="ax-oth" id="rvOth">Làm bài khác</button>';
  atEl('#rvBot').querySelectorAll('[data-p]').forEach(b=> b.onclick = ()=> rvPart(+b.dataset.p));
  atEl('#rvBot').querySelectorAll('[data-j]').forEach(b=> b.onclick = ()=> rvLook(+b.dataset.j, true));
  atEl('#rvOth').onclick = ()=>{ rvOff(); atClose(); };
}
/* cuộn trong khung, không làm trôi cả màn hình */
function rvTo(box, e, f){ const b = box.getBoundingClientRect(), x = e.getBoundingClientRect(); box.scrollTo({top:box.scrollTop+x.top-b.top-(box.clientHeight-Math.min(x.height, box.clientHeight))*(f||.4), behavior:'smooth'}); }
const rvHead = n=>{ const g = RV.S.parts[RV.part].groups.find(g=>g.k==='many' && g.n.includes(n)); return g ? g.n : [n]; };
function rvLook(n, stay){
  const ns = rvHead(n), h = ns[0], R = atEl('#rvR'), was = RV.open[h] && !stay;
  R.querySelectorAll('.ax-card.on').forEach(c=> c.classList.remove('on')); R.querySelectorAll('.ax-see[aria-expanded="true"]').forEach(b=> b.setAttribute('aria-expanded','false')); RV.open = {};
  rvMark(was?[]:ns); RV.cur = was ? 0 : n; rvBot(); if(was) return;
  RV.open[h] = 1; const c = R.querySelector(`[data-card="${h}"]`); c.classList.add('on'); R.querySelector(`[data-see="${h}"]`).setAttribute('aria-expanded','true');
  const q = R.querySelector(`[data-q="${h}"]`), b = R.getBoundingClientRect(); if(stay || c.getBoundingClientRect().bottom>b.bottom-20 || q.getBoundingClientRect().top<b.top) rvTo(R, q, .15);
}
/* tô chỗ có đáp án trong bài đọc hoặc lời thoại */
function rvMark(ns){
  const ev = ns.flatMap(n=> RV.S.x.ev[n]||[]);
  if(RV.S.audio){ const T = atEl('#rvT'); T.querySelectorAll('.ax-s.ev').forEach(x=> x.classList.remove('ev')); const L = T.querySelectorAll('.ax-s'); ev.forEach(k=> L[k] && L[k].classList.add('ev')); if(ev.length) rvTo(T, L[Math.min(...ev)]); return; }
  const P = atEl('#rvP'); P.querySelectorAll('mark.ax-m').forEach(m=>{ const p = m.parentNode; m.replaceWith(...m.childNodes); p.normalize(); });
  const ps = P.querySelectorAll('p');
  ev.forEach(([k,s,e])=>{ if(!ps[k]) return; const w = document.createTreeWalker(ps[k], NodeFilter.SHOW_TEXT), L = []; let at = 0; while(w.nextNode()) L.push([w.currentNode, at, at += w.currentNode.data.length]);
    L.forEach(([x,a,b])=>{ const i = Math.max(s,a)-a, j = Math.min(e,b)-a; if(i>=j) return; const g = document.createRange(); g.setStart(x,i); g.setEnd(x,j); const m = document.createElement('mark'); m.className = 'ax-m'; g.surroundContents(m); }); });
  const f = P.querySelector('mark.ax-m'); if(f) rvTo(P, f);
}
/* ---------- máy nghe ---------- */
const rvClock = s=> Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
function rvPlayer(){
  const me = RV, au = me.au = new Audio(RV.S.audio); au.preload = 'metadata';
  atEl('#rvL').innerHTML = `<div class="ax-fl"><span>Lời thoại</span><label><input type="checkbox" id="rvF" checked> Chạy theo lời</label></div><div class="ax-t" id="rvT" tabindex="0"></div>
    <div class="ax-pl"><div class="ax-bar"><span id="rvC">0:00</span><input type="range" id="rvS" min="0" max="1" step=".1" value="0" aria-label="Tua audio"><span id="rvD">0:00</span></div>
      <div class="ax-ct"><label class="ax-v" title="Âm lượng">${AT_I.vol}<input type="range" id="rvV" min="0" max="1" step=".05" value="1" aria-label="Âm lượng"></label><span><button id="rvB" aria-label="Lùi 5 giây">−5s</button><button id="rvG" class="go" aria-label="Phát">${RV_I.play}</button><button id="rvN" aria-label="Tới 5 giây">+5s</button></span><button id="rvK" title="Tốc độ" aria-label="Tốc độ">1x</button></div></div>`;
  const s = atEl('#rvS'), SP = [1,1.25,.75]; let drag = false;
  atEl('#rvF').onchange = e=>{ me.follow = e.target.checked; me.line = -1; rvLine(); };
  atEl('#rvG').onclick = ()=> au.paused ? rvGo() : au.pause();
  atEl('#rvB').onclick = ()=>{ au.currentTime = Math.max(0, au.currentTime-5); }; atEl('#rvN').onclick = ()=>{ au.currentTime = Math.min(au.duration||1e9, au.currentTime+5); };
  atEl('#rvV').oninput = e=> au.volume = +e.target.value;
  atEl('#rvK').onclick = e=>{ au.playbackRate = SP[(SP.indexOf(au.playbackRate)+1)%SP.length]; e.currentTarget.textContent = au.playbackRate+'x'; };
  s.oninput = ()=>{ drag = true; atEl('#rvC').textContent = rvClock(+s.value); }; s.onchange = ()=>{ drag = false; au.currentTime = +s.value; };
  au.onloadedmetadata = ()=>{ if(RV!==me) return; s.max = au.duration; atEl('#rvD').textContent = rvClock(au.duration); };
  au.ontimeupdate = ()=>{ if(RV!==me) return; if(!drag){ s.value = au.currentTime; atEl('#rvC').textContent = rvClock(au.currentTime); } rvLine(); };
  au.onplay = au.onpause = ()=>{ if(RV!==me) return; const g = atEl('#rvG'); g.innerHTML = au.paused?RV_I.play:RV_I.pause; g.setAttribute('aria-label', au.paused?'Phát':'Dừng'); };
}
function rvGo(){ const me = RV; me.au.play().catch(e=>{ if(RV===me && e.name!=='AbortError') atToast('Chưa phát được audio. Em kiểm tra mạng rồi bấm lại nhé.', 4000); }); }
function rvSeek(t){ RV.au.currentTime = Math.max(0, t-.3); RV.line = -1; rvGo(); }
function rvHear(n){ const ev = RV.S.x.ev[n]; if(!RV.open[rvHead(n)[0]]) rvLook(n, true); if(ev && ev.length) rvSeek(RV.S.x.tr[RV.part][Math.min(...ev)][2]); }
function rvLine(){
  if(!RV || !RV.au || !RV.au.currentTime) return; const t = RV.au.currentTime+.25, X = RV.S.x.tr[RV.part]; let k = -1; X.forEach((x,i)=>{ if(x[2]<=t) k = i; });
  const nx = RV.S.x.tr[RV.part+1]; if(nx && nx[0] && t>=nx[0][2]) k = -1;
  if(k===RV.line) return; RV.line = k; const T = atEl('#rvT'); T.querySelectorAll('.ax-s.now').forEach(x=> x.classList.remove('now')); const e = T.querySelectorAll('.ax-s')[k]; if(!e) return;
  e.classList.add('now'); if(RV.follow && !RV.au.paused) rvTo(T, e);
}
function rvDivider(){ const s = atEl('#atSplit'), d = atEl('#atDiv');
  d.onpointerdown = e=>{ e.preventDefault(); d.setPointerCapture(e.pointerId);
    d.onpointermove = v=>{ const r = s.getBoundingClientRect(), c = getComputedStyle(s).flexDirection==='column', w = c ? (v.clientY-r.top)/r.height : (v.clientX-r.left)/r.width; s.style.setProperty('--w', Math.min(.75, Math.max(.25, w))*100+'%'); };
    d.onpointerup = d.onpointercancel = ()=>{ d.onpointermove = null; }; };
}
