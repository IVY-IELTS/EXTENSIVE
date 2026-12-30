/* ===================================================================
   ACTUAL TEST: làm đề Listening và Reading như thi máy
   Đề nằm ở js/actual-data.js. Kết quả lưu ở state.actual['<đề>|<kỹ năng>'].
   =================================================================== */
const AT_LV = {
  listening:[[39,9],[37,8.5],[35,8],[32,7.5],[30,7],[26,6.5],[23,6],[18,5.5],[16,5],[13,4.5],[10,4],[8,3.5],[6,3],[4,2.5],[3,2],[1,1],[0,0]],
  reading:[[39,9],[37,8.5],[35,8],[33,7.5],[30,7],[27,6.5],[23,6],[19,5.5],[15,5],[13,4.5],[10,4],[8,3.5],[6,3],[4,2.5],[3,2],[1,1],[0,0]]
};
const AT_NAME = {listening:'Listening', reading:'Reading'};
const atBand = (sk, n)=> AT_LV[sk].find(x=> n>=x[0])[1];
const atNorm = s=> String(s||'').toLowerCase().replace(/[’‘`]/g,"'").replace(/[-–—]/g,' ').replace(/[.,;:!?]+(?=\s|$)/g,'').replace(/\s+/g,' ').trim();
function atOk(ans, keys){
  const a = atNorm(ans); if(!a) return false;
  return keys.some(k=>{ const b = atNorm(k); return a===b || (/\d/.test(b) && a.replace(/ /g,'')===b.replace(/ /g,'')); });
}
const atTime = s=> [s/3600, s/60%60, s%60].map(x=>String(Math.floor(x)).padStart(2,'0')).join(':');
const atKey = (id, sk)=> id+'|'+sk;
const atDraftKey = (id, sk)=> 'at_'+(currentStudent?currentStudent.id:'')+'_'+id+'_'+sk;

/* ---------- Trang chủ: tab Actual Test ---------- */
NAV_SKILLS.pre.push({id:'actual', label:'Actual Test', icon:'🎯'});
(function(){
  try{ const s = storage.get('nav'); if(s && s.skill==='actual') navSel = {level:'pre', skill:'actual'}; }catch(e){}
  const _nav = renderLevelNav;
  renderLevelNav = function(){
    _nav();
    const row = document.querySelector('#levelNav .nav-row'), b = row && row.querySelector('[data-skill="actual"]');
    if(!b) return;
    row.appendChild(b);
    b.querySelector('small').textContent = EX_ACTUAL.length+' đề';
    const vt = row.querySelector('[data-skill="vtest"] small'); if(vt) vt.textContent = TOPICS.length+' unit';
    if(navSel.skill!=='actual') return;
    document.getElementById('topicIntroEyebrow').textContent = 'Chọn đề';
    document.getElementById('topicIntroTitle').textContent = 'Actual Test · Listening và Reading';
    document.getElementById('topicIntroDesc').textContent = 'Làm đề như thi máy: có đồng hồ, phần Listening chỉ nghe một lần. Nộp bài xong em thấy số câu đúng, band ước tính và đáp án.';
  };
  const _grid = renderTopicGrid;
  renderTopicGrid = function(){
    const grid = document.getElementById('topicGrid'), at = navSel.skill==='actual';
    grid.classList.toggle('at-list', at);
    if(!at) return _grid();
    renderLevelNav();
    document.getElementById('reviewBanner').innerHTML = '';
    grid.innerHTML = EX_ACTUAL.map(t=>`<div class="at-card"><div class="at-card-h"><h3>${escHtml(t.title)}</h3><span>${escHtml(t.note||'')}</span></div><div class="at-pair">${
      ['listening','reading'].map(sk=>{
        const r = (state.actual||{})[atKey(t.id,sk)], d = currentStudent && storage.get(atDraftKey(t.id,sk));
        return `<div class="at-sk"><b>${sk==='listening'?'🎧':'📖'} ${AT_NAME[sk]}</b><small>40 câu · ${t[sk].min} phút</small>
          ${r ? `<p>Lần gần nhất: <b>${r.last.c}/40</b>, band <b>${r.last.b.toFixed(1)}</b>${r.n>1?`<br>Cao nhất: ${r.best.c}/40, band ${r.best.b.toFixed(1)}`:''}</p>` : `<p>${d?'Em đang làm dở.':'Em chưa làm bài này.'}</p>`}
          <div class="at-acts"><button class="pg-btn go" data-go="${t.id}|${sk}">${d?'Làm tiếp':r?'Làm lại':'Vào thi'}</button>${r?`<button class="pg-btn" data-res="${t.id}|${sk}">Xem kết quả</button>`:''}</div></div>`;
      }).join('')}</div></div>`).join('');
    grid.querySelectorAll('[data-go]').forEach(b=> b.onclick = ()=> requireLogin(()=> atOpen(...b.dataset.go.split('|'))));
    grid.querySelectorAll('[data-res]').forEach(b=> b.onclick = ()=> requireLogin(()=>{ const [id,sk] = b.dataset.res.split('|'); atResult(id, sk, state.actual[atKey(id,sk)].last); }));
  };
  /* báo cáo nộp cho cô */
  const lines = ()=> EX_ACTUAL.flatMap(t=> ['listening','reading'].map(sk=>{
    const r = (state.actual||{})[atKey(t.id,sk)];
    return r ? `${t.title} ${AT_NAME[sk]}: lần đầu ${r.first.c}/40 (band ${r.first.b.toFixed(1)}), gần nhất ${r.last.c}/40 (band ${r.last.b.toFixed(1)}), ${r.n} lượt` : null;
  })).filter(Boolean);
  const _txt = reportText;
  reportText = r=>{ const L = lines(); return _txt(r) + (L.length ? '\n— Actual Test —\n'+L.map(x=>'• '+x).join('\n') : ''); };
  const _show = showReport;
  showReport = function(){
    _show(); const L = lines(), tb = document.querySelector('#reportCard .report-table');
    if(L.length && tb && currentStudent) tb.insertAdjacentHTML('afterend', `<p class="rv-lead"><b>Actual Test</b><br>${L.map(escHtml).join('<br>')}</p>`);
  };
})();

/* ---------- Phòng thi ---------- */
let AT = null;
const atEl = s=> document.querySelector('#at '+s), atAll = s=> [...document.querySelectorAll('#at '+s)];
function atShell(){
  let el = document.getElementById('at');
  if(!el){ el = document.createElement('div'); el.id = 'at'; document.body.appendChild(el); }
  document.documentElement.classList.add('at-on');
  return el;
}
function atClose(){
  if(AT){ clearInterval(AT.tm); if(AT.au){ AT.au.onpause = null; AT.au.pause(); AT.au.removeAttribute('src'); } window.removeEventListener('keydown', atKeys); }
  AT = null;
  const el = document.getElementById('at'); if(el) el.remove();
  document.documentElement.classList.remove('at-on');
  renderTopicGrid();
}
const AT_I = {
  wifi:'<svg viewBox="0 0 24 24"><path d="M12 20 1.5 8a16 16 0 0 1 21 0z"/></svg>',
  bell:'<svg viewBox="0 0 24 24"><path d="M12 22a2.2 2.2 0 0 0 2.2-2.2H9.8A2.2 2.2 0 0 0 12 22zm7-6V11a7 7 0 0 0-5.5-6.8V3.5a1.5 1.5 0 0 0-3 0v.7A7 7 0 0 0 5 11v5l-2 2v1h18v-1z" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>',
  menu:'<svg viewBox="0 0 24 24"><path d="M3 5h18v2.4H3zm0 5.8h18v2.4H3zm0 5.8h18V19H3z"/></svg>',
  mark:'<svg viewBox="0 0 24 24"><path d="M6 3h12v18l-6-4.5L6 21z" stroke="currentColor" stroke-width="2"/></svg>',
  vol:'<svg viewBox="0 0 24 24"><path d="M3 9v6h4l5 5V4L7 9zm12-1.5v9a5 5 0 0 0 0-9zm0-4.3v2.2a7 7 0 0 1 0 13.2v2.2a9 9 0 0 0 0-17.6z"/></svg>',
  phone:'<svg viewBox="0 0 24 24"><path d="M12 3a9 9 0 0 0-9 9v7a2 2 0 0 0 2 2h4v-8H5v-1a7 7 0 0 1 14 0v1h-4v8h4a2 2 0 0 0 2-2v-7a9 9 0 0 0-9-9z"/></svg>'
};
function atOpen(id, sk){
  clearAllTimers();
  const t = EX_ACTUAL.find(x=>x.id===id), S = t[sk], d = storage.get(atDraftKey(id,sk));
  AT = {id, sk, t, S, a:(d&&d.a)||{}, mk:(d&&d.mk)||{}, left:d?d.left:S.min*60, pos:d?d.pos||0:0, part:d?d.part||0:0, cur:d?d.cur||1:1, run:false, alert:true, fs:1, fin:false};
  AT.ranges = S.parts.map(p=> [p.groups[0].r[0], p.groups[p.groups.length-1].r[1]]);
  atShell().innerHTML = `
  <header class="at-top"><div class="at-logo"><span>IVY</span>IELTS</div>
    <div class="at-ttl"><b>${AT_NAME[sk]} - ${escHtml(t.title)}</b><div>${S.audio?`<button class="at-pill" id="atVol">${AT_I.vol} Audio player</button>`:''}<span id="atLeft"></span></div></div>
    <div class="at-ic"><span id="atNet" title="Kết nối mạng">${AT_I.wifi}</span><button id="atBell" title="Nhắc khi còn 10 phút và 5 phút" aria-label="Nhắc giờ">${AT_I.bell}</button><button id="atMenu" title="Menu" aria-label="Menu">${AT_I.menu}</button></div>
    <div class="at-pop" id="atPop" hidden></div></header>
  <main class="at-main" id="atMain"></main>
  <div class="at-arr"><button id="atPrev" aria-label="Câu trước">←</button><button id="atNext" aria-label="Câu sau">→</button></div>
  <footer class="at-bot" id="atBot"></footer>
  <div class="at-over" id="atOver"></div>`;
  atEl('#atPrev').onclick = ()=> atStep(-1); atEl('#atNext').onclick = ()=> atStep(1);
  atEl('#atBell').onclick = ()=>{ AT.alert = !AT.alert; atEl('#atBell').classList.toggle('off', !AT.alert); atSay(AT.alert?'Đã bật nhắc giờ.':'Đã tắt nhắc giờ.'); };
  atEl('#atMenu').onclick = ()=> atPop('menu'); if(S.audio) atEl('#atVol').onclick = ()=> atPop('vol');
  atEl('#atMain').addEventListener('focusin', e=>{ const q = e.target.closest('[data-n]'); if(q && AT) atCur(+q.dataset.n); });
  atPart(AT.part); atTick(true);
  window.addEventListener('keydown', atKeys);
  const ov = atEl('#atOver');
  if(S.audio){
    AT.au = new Audio(S.audio); AT.au.preload = 'auto';
    ov.innerHTML = `<div>${AT_I.phone}<p>You will be listening to an audio clip during this test. You will not be permitted to pause or rewind the audio while answering the questions.</p><p>To continue, click Play</p><button id="atPlay"><i>▶</i> Play</button><button class="at-back" id="atOut">Quay lại trang chủ</button><p class="at-err" id="atErr"></p></div>`;
  } else ov.innerHTML = `<div><p>You have ${S.min} minutes to read 3 passages and answer 40 questions.</p><p>To continue, click Start</p><button id="atPlay"><i>▶</i> Start</button><button class="at-back" id="atOut">Quay lại trang chủ</button></div>`;
  atEl('#atOut').onclick = atClose;
  atEl('#atPlay').onclick = ()=>{
    const go = ()=>{ if(!AT || AT.run) return; ov.remove(); AT.run = true; AT.t0 = Date.now(); AT.l0 = AT.left; AT.tm = setInterval(atTick, 500); };
    if(!AT.au) return go();
    if(AT.pos) AT.au.currentTime = AT.pos;
    const me = AT;
    AT.au.play().then(()=>{ if(AT!==me) return; go(); me.au.onpause = ()=>{ if(AT===me && !me.fin && !me.au.ended) me.au.play().catch(()=>{}); }; })
      .catch(()=>{ const e = atEl('#atErr'); if(e) e.textContent = 'Chưa phát được audio. Em kiểm tra mạng rồi bấm Play lại nhé.'; });
  };
}
function atTick(first){
  if(!AT) return;
  if(AT.run){
    const b = AT.left; AT.left = Math.max(0, AT.l0 - (Date.now()-AT.t0)/1000);
    if(AT.alert) [10,5].forEach(m=>{ if(b>m*60 && AT.left<=m*60) atSay(`Còn ${m} phút.`); });
    if(Math.floor(b/5)!==Math.floor(AT.left/5)) atSave();
  }
  const l = atEl('#atLeft'), m = Math.ceil(AT.left/60);
  if(l){ l.textContent = AT.left<60 ? Math.ceil(AT.left)+' seconds remaining' : m+(m===1?' minute':' minutes')+' remaining'; l.classList.toggle('low', AT.left<=300); }
  const n = atEl('#atNet'); if(n) n.classList.toggle('off', navigator.onLine===false);
  if(AT.run && AT.left<=0) atSubmit();
}
function atSave(){ if(!AT || AT.fin) return; storage.set(atDraftKey(AT.id,AT.sk), {a:AT.a, mk:AT.mk, left:AT.left, pos:AT.au?AT.au.currentTime||AT.pos:0, part:AT.part, cur:AT.cur}); }
function atSay(s){ let e = atEl('.at-say'); if(e) e.remove(); e = document.createElement('div'); e.className = 'at-say'; e.setAttribute('role','status'); e.textContent = s; document.getElementById('at').appendChild(e); setTimeout(()=>e.remove(), 3500); }
function atPop(k){
  const p = atEl('#atPop'); if(!p.hidden && p.dataset.k===k){ p.hidden = true; return; }
  p.dataset.k = k; p.hidden = false; p.classList.toggle('l', k==='vol');
  if(k==='vol'){ p.innerHTML = `<label>Âm lượng<input type="range" min="0" max="1" step=".05" value="${AT.au.volume}"></label>`; p.querySelector('input').oninput = e=> AT.au.volume = +e.target.value; return; }
  p.innerHTML = `<p>Cỡ chữ</p><div class="at-fs">${[['A',1],['A',1.15],['A',1.3]].map((x,i)=>`<button data-f="${x[1]}" style="font-size:${14+i*4}px" class="${AT.fs===x[1]?'on':''}" aria-label="Cỡ chữ ${i+1}">A</button>`).join('')}</div><button data-x="1">Lưu bài và thoát</button>`;
  p.querySelectorAll('[data-f]').forEach(b=> b.onclick = ()=>{ AT.fs = +b.dataset.f; atEl('#atMain').style.setProperty('--fs', AT.fs); p.hidden = true; });
  p.querySelector('[data-x]').onclick = ()=>{ atSave(); atClose(); };
}
const atPartOf = n=> AT.ranges.findIndex(r=> n>=r[0] && n<=r[1]);
const atDone = n=> !!String(AT.a[n]||'').trim();
function atGapHtml(g, h){
  return h.replace(/\{\{(\d+)\}\}/g, (_,n)=> g.k==='drag'
    ? `<button class="at-drop" data-n="${n}" data-drop="${n}"></button>`
    : `<span class="at-gapw"><input class="at-gap" data-n="${n}" data-in="${n}" placeholder="${n}" aria-label="Câu ${n}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" value="${escHtml(AT.a[n]||'').replace(/"/g,'&quot;')}"></span>`);
}
function atGroup(g){
  const [a,b] = g.r, bm = n=> `<button class="at-bm" data-bm="${n}" aria-label="Đánh dấu câu ${n}">${AT_I.mark}</button>`;
  let h = `<section class="at-g"><h3>Questions ${b-a===1?a+' and '+b:a+'–'+b}</h3>${g.ins.map(x=>`<p>${x}</p>`).join('')}`;
  if(g.k==='gap') h += `<div class="at-text ${g.box?'box':''}">${atGapHtml(g, g.html)}</div>`;
  if(g.k==='mcq') h += g.items.map(q=>`<fieldset class="at-q" data-n="${q.n}"><legend><b class="no">${q.n}</b><span>${escHtml(q.q)}</span></legend>${bm(q.n)}${q.o.map((o,i)=>{ const v = g.val?o:'ABCDEFGHI'[i]; return `<label><input type="radio" name="at${q.n}" data-rd="${q.n}" value="${v}" ${AT.a[q.n]===v?'checked':''}><span>${escHtml(o)}</span></label>`; }).join('')}</fieldset>`).join('');
  if(g.k==='many') h += `<fieldset class="at-q" data-n="${g.n[0]}" data-many="${g.n.join(',')}"><legend><b class="no">${g.n[0]}–${g.n[g.n.length-1]}</b><span>${escHtml(g.q)}</span></legend>${bm(g.n[0])}${g.o.map((o,i)=>{ const v = 'ABCDEFGHI'[i]; return `<label><input type="checkbox" value="${v}" ${g.n.some(n=>AT.a[n]===v)?'checked':''}><span>${escHtml(o)}</span></label>`; }).join('')}</fieldset>`;
  if(g.k==='grid') h += `<div class="at-map"><img src="${g.img}" alt="Plan for questions ${a} to ${b}"><div class="at-tw"><table class="at-grid"><thead><tr><th></th>${g.cols.map(c=>`<th>${c}</th>`).join('')}</tr></thead><tbody>${g.items.map(q=>`<tr data-n="${q.n}"><th><b class="no">${q.n}</b> ${escHtml(q.q)}</th>${g.cols.map(c=>`<td><label><input type="radio" name="at${q.n}" data-rd="${q.n}" value="${c}" aria-label="${q.n} ${c}" ${AT.a[q.n]===c?'checked':''}></label></td>`).join('')}</tr>`).join('')}</tbody></table></div></div>`;
  if(g.k==='drag') h += `<div class="at-dd ${g.wide?'wide':''}"><div class="at-text ${g.box?'box':''}">${atGapHtml(g, g.html)}</div><div class="at-opts"><b>${g.title}</b><small>Kéo đáp án thả vào ô trống, hoặc bấm chọn đáp án rồi bấm vào ô trống để điền.</small><div>${g.opts.map(o=>`<button class="at-opt" draggable="true" data-o="${o[0]}">${escHtml(o[1])}</button>`).join('')}</div></div></div>`;
  return h+'</section>';
}
function atPart(i, n){
  const P = AT.S.parts[i], [a,b] = AT.ranges[i]; AT.part = i; AT.sub = false;
  if(n) AT.cur = n; else if(atPartOf(AT.cur)!==i) AT.cur = a;
  const m = atEl('#atMain'), body = P.groups.map(atGroup).join('');
  m.style.setProperty('--fs', AT.fs);
  m.innerHTML = `<div class="at-ban"><b>Part ${i+1}</b><span>${AT.sk==='listening'?'Listen':'Read the text'} and answer questions ${a}–${b}</span></div>${P.pass
    ? `<div class="at-split" id="atSplit"><article class="at-pass" id="atPass" tabindex="0"><h2>${escHtml(P.title)}</h2>${P.pass}</article><div class="at-div" id="atDiv" role="separator" aria-label="Kéo để đổi độ rộng"><i>↔</i></div><div class="at-qs" id="atQs">${body}</div></div>`
    : `<div class="at-qs one" id="atQs">${body}</div>`}`;
  atBind(P); atDrops(P); atMarks();
  if(P.pass) atDivider();
  atBot();
}
function atBind(P){
  atAll('[data-in]').forEach(i=> i.oninput = ()=> atSet(+i.dataset.in, i.value));
  atAll('[data-rd]').forEach(i=> i.onchange = ()=>{ atCur(+i.dataset.rd); atSet(+i.dataset.rd, i.value); });
  atAll('[data-many]').forEach(f=>{
    const ns = f.dataset.many.split(',').map(Number), bx = [...f.querySelectorAll('input')];
    bx.forEach(x=> x.onchange = ()=>{
      const on = bx.filter(y=>y.checked);
      if(on.length>ns.length){ x.checked = false; return atSay(`Em chỉ được chọn ${ns.length} đáp án.`); }
      ns.forEach((n,i)=> AT.a[n] = on[i] ? on[i].value : ''); atCur(ns[0]); atSet(ns[0], AT.a[ns[0]]);
    });
  });
  atAll('[data-bm]').forEach(b=> b.onclick = ()=>{ const n = b.dataset.bm; if(AT.mk[n]) delete AT.mk[n]; else AT.mk[n] = 1; atMarks(); atBot(); atSave(); });
  /* kéo thả hoặc bấm chọn */
  let pick = null, arm = 0;
  const wait = n=>{ arm = n; atAll('.at-drop').forEach(x=> x.classList.toggle('arm', +x.dataset.drop===n)); atAll('.at-opts').forEach(x=> x.classList.toggle('up', !!n)); };
  const sel = o=>{ pick = o; atAll('.at-opt').forEach(x=> x.classList.toggle('on', x.dataset.o===o)); atAll('.at-drop').forEach(x=> x.classList.toggle('wait', !!o)); };
  const put = (n,o)=>{ Object.keys(AT.a).forEach(k=>{ if(P.groups.some(g=>g.k==='drag'&&k>=g.r[0]&&k<=g.r[1]) && AT.a[k]===o) AT.a[k] = ''; }); atCur(n); atSet(n, o); sel(null); wait(0); atDrops(P); };
  atAll('.at-opt').forEach(b=>{ b.onclick = ()=> arm ? put(arm, b.dataset.o) : sel(pick===b.dataset.o?null:b.dataset.o); b.ondragstart = e=>{ e.dataTransfer.setData('text/plain', b.dataset.o); e.dataTransfer.effectAllowed = 'move'; }; });
  atAll('.at-drop').forEach(b=>{
    const n = +b.dataset.drop;
    b.onclick = ()=>{ atCur(n); if(pick) put(n, pick); else if(AT.a[n]){ atSet(n,''); atDrops(P); wait(0); } else wait(arm===n?0:n); };
    b.ondragover = e=>{ e.preventDefault(); b.classList.add('over'); }; b.ondragleave = ()=> b.classList.remove('over');
    b.ondrop = e=>{ e.preventDefault(); b.classList.remove('over'); const o = e.dataTransfer.getData('text/plain'); if(P.groups.some(g=>(g.opts||[]).some(x=>x[0]===o))) put(n, o); };
    b.draggable = true; b.ondragstart = e=>{ if(!AT.a[n]) return e.preventDefault(); e.dataTransfer.setData('text/plain', AT.a[n]); };
  });
}
function atDrops(P){
  P.groups.filter(g=>g.k==='drag').forEach(g=>{
    const used = {}; for(let n=g.r[0]; n<=g.r[1]; n++){ const o = g.opts.find(x=>x[0]===AT.a[n]), b = atEl(`[data-drop="${n}"]`); if(o) used[o[0]] = 1; b.textContent = o?o[1]:n; b.classList.toggle('full', !!o); b.setAttribute('aria-label', `Câu ${n}: ${o?o[1]+', bấm để bỏ':'trống'}`); }
    atAll('.at-opt').forEach(b=>{ if(g.opts.some(x=>x[0]===b.dataset.o)) b.classList.toggle('used', !!used[b.dataset.o]); });
  });
}
function atMarks(){ atAll('[data-bm]').forEach(b=> b.classList.toggle('on', !!AT.mk[b.dataset.bm])); }
function atSet(n, v){ AT.a[n] = v; atBot(); atSave(); }
function atCur(n){ if(AT.cur===n) return; AT.cur = n; atBot(); }
function atBot(){
  const L = AT.S.parts.map((p,i)=>{
    const [a,b] = AT.ranges[i], ns = []; for(let n=a;n<=b;n++) ns.push(n);
    return i===AT.part && !AT.sub
      ? `<div class="at-p on"><b>Part ${i+1}</b><span class="at-ns">${ns.map(n=>`<button data-j="${n}" class="${atDone(n)?'done':''} ${AT.cur===n?'cur':''} ${AT.mk[n]?'mk':''}" aria-label="Câu ${n}">${n}</button>`).join('')}</span></div>`
      : `<button class="at-p" data-p="${i}"><b>Part ${i+1}</b> <span>${ns.filter(atDone).length} of ${ns.length}</span></button>`;
  }).join('');
  atEl('#atBot').innerHTML = L+`<button class="at-ok" id="atOk" aria-label="Nộp bài">✓</button>`;
  atAll('[data-p]').forEach(b=> b.onclick = ()=> atPart(+b.dataset.p));
  atAll('[data-j]').forEach(b=> b.onclick = ()=> atJump(+b.dataset.j));
  atEl('#atOk').onclick = atEnd;
  atEl('#atPrev').disabled = !AT.sub && AT.cur<=1;
}
/* nhóm chọn nhiều đáp án tính là một chỗ */
function atHead(n){ const g = AT.S.parts[atPartOf(n)].groups.find(g=>g.k==='many' && g.n.includes(n)); return g ? g.n : [n]; }
function atJump(n){
  const p = atPartOf(n); if(p!==AT.part || AT.sub) atPart(p, n); else { AT.cur = n; atBot(); }
  const q = atEl(`#atMain [data-n="${atHead(n)[0]}"]`); if(!q) return;
  q.scrollIntoView({block:'center'}); const f = q.matches('input,button') ? q : q.querySelector('input:checked,input'); if(f) f.focus({preventScroll:true});
  AT.cur = n; atBot();
}
function atStep(d){
  if(AT.sub) return d<0 ? atJump(AT.cur) : atSubmit();
  const h = atHead(AT.cur), n = d>0 ? h[h.length-1]+1 : h[0]-1;
  if(n>40) return atEnd(); if(n<1) return;
  atJump(atHead(n)[0]);
}
function atKeys(e){ if(e.key==='Escape'){ const p = atEl('#atPop'); if(p) p.hidden = true; } }
function atEnd(){
  AT.sub = true; let left = 0; for(let n=1;n<=40;n++) if(!atDone(n)) left++;
  atEl('#atMain').innerHTML = `<div class="at-end"><span>Click next to continue</span><button id="atGo">➤ Next</button></div><p class="at-endn">${left?`Em còn ${left} câu chưa trả lời.`:'Em đã trả lời đủ 40 câu.'} Bấm Next để nộp bài, hoặc bấm một Part ở dưới để xem lại.</p>`;
  atEl('#atGo').onclick = atSubmit; atBot();
}
function atDivider(){
  const s = atEl('#atSplit'), d = atEl('#atDiv');
  if(AT.sp) s.style.setProperty('--w', AT.sp);
  d.onpointerdown = e=>{ e.preventDefault(); d.setPointerCapture(e.pointerId);
    d.onpointermove = v=>{ const r = s.getBoundingClientRect(), col = getComputedStyle(s).flexDirection==='column';
      const w = col ? (v.clientY-r.top)/r.height : (v.clientX-r.left)/r.width; AT.sp = Math.min(.75, Math.max(.25, w))*100+'%'; s.style.setProperty('--w', AT.sp); };
    d.onpointerup = d.onpointercancel = ()=>{ d.onpointermove = null; }; };
}
/* ---------- Chấm bài ---------- */
function atGrade(S, a){
  const r = {};
  S.parts.forEach(p=> p.groups.forEach(g=>{
    if(g.k==='many'){
      const keys = g.n.map(n=>S.key[n][0]), mine = g.n.map(n=>a[n]).filter(Boolean);
      const right = mine.filter(x=>keys.includes(x)), wrong = mine.filter(x=>!keys.includes(x));
      g.n.forEach((n,i)=> r[n] = i<right.length ? 1 : i<right.length+wrong.length ? 0 : -1); return;
    }
    for(let n=g.r[0]; n<=g.r[1]; n++) r[n] = !String(a[n]||'').trim() ? -1 : (g.k==='gap' ? atOk(a[n], S.key[n]) : a[n]===S.key[n][0]) ? 1 : 0;
  }));
  return r;
}
function atSubmit(){
  if(!AT || AT.fin) return; AT.fin = true;
  const {id, sk, S, a} = AT, r = atGrade(S, a), c = Object.values(r).filter(x=>x===1).length;
  const res = {c, b:atBand(sk,c), a:Object.assign({}, a), t:Math.round(S.min*60-AT.left), at:Date.now()};
  state.actual = state.actual || {};
  const o = state.actual[atKey(id,sk)] || {n:0, first:res, best:res};
  o.n++; o.last = res; if(c>o.best.c) o.best = res;
  state.actual[atKey(id,sk)] = o; saveProgress(); storage.set(atDraftKey(id,sk), null);
  clearInterval(AT.tm); if(AT.au){ AT.au.onpause = null; AT.au.pause(); }
  window.removeEventListener('keydown', atKeys);
  atResult(id, sk, res);
}
function atMsg(b){ return b>=6.5 ? 'Tuyệt vời! Em đã chạm mục tiêu đầu ra của khoá.' : b>=5.5 ? 'Tốt lắm! Xem lại các câu sai để lên 6.5 nhé.' : 'Đề IELTS không dễ đâu, mình cứ luyện đều từng chút nhé!'; }
function atResult(id, sk, res){
  const t = EX_ACTUAL.find(x=>x.id===id), S = t[sk], r = atGrade(S, res.a), V = Object.values(r);
  const ok = V.filter(x=>x===1).length, no = V.filter(x=>x===0).length, sk0 = 40-ok-no;
  const ty = {}; S.parts.forEach(p=> p.groups.forEach(g=>{ const o = ty[g.t] = ty[g.t]||[0,0,0,0]; for(let n=g.r[0];n<=g.r[1];n++){ o[0]++; o[r[n]===1?1:r[n]===0?2:3]++; } }));
  const show = (g,n,v)=>{ if(!v) return ''; if(g.k==='mcq') return g.val ? v : (()=>{ const o = g.items.find(q=>q.n===n).o['ABCDEFGHI'.indexOf(v)]; return `${v}. ${o}`; })(); if(g.k==='many') return `${v}. ${g.o['ABCDEFGHI'.indexOf(v)]}`; if(g.k==='drag') return (g.opts.find(o=>o[0]===v)||['',v])[1]; return v; };
  const ring = 2*Math.PI*52, seg = (n,off,c)=> n?`<circle cx="60" cy="60" r="52" stroke="${c}" stroke-dasharray="${ring*n/40} ${ring}" stroke-dashoffset="${-ring*off/40}"/>`:'';
  const el = atShell();
  el.innerHTML = `<div class="at-res"><div class="at-res-in">
    <div class="at-res-top"><button class="pg-btn" id="atHome">← Trang chủ</button><h1>${AT_NAME[sk]} - ${escHtml(t.title)}</h1></div>
    <div class="at-r1"><div class="at-rl"><div class="at-msg"><img src="pics/${res.b>=5.5?'trophy':'books'}.webp" alt="" onerror="this.remove()"><p>${atMsg(res.b)}</p></div>
      <div class="at-band"><span>Band Score:</span><b>${res.b.toFixed(1)}</b><small>Band ước tính theo bảng quy đổi thông dụng</small></div></div>
      <div class="at-kq"><div class="at-kqh"><h2>Kết quả làm bài</h2><p>Thời gian làm bài<b>${atTime(res.t)}</b></p></div>
        <div class="at-ring"><div class="at-rw"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="52" stroke="#e4e6ec"/>${seg(ok,0,'#1fa34a')}${seg(no,ok,'#e8453c')}</svg><p><b>${ok}/40</b>câu đúng</p></div>
        <ul><li><i style="background:#1fa34a"></i>Đúng: <b>${ok} câu</b></li><li><i style="background:#e8453c"></i>Sai: <b>${no} câu</b></li><li><i style="background:#d5d8e0"></i>Bỏ qua: <b>${sk0} câu</b></li></ul></div>
        <div class="at-acts"><button class="pg-btn go" id="atSee">Xem đáp án</button><button class="pg-btn" id="atAgain">Làm lại đề</button></div></div></div>
    <div class="at-box"><h2>Bảng dữ liệu chi tiết</h2><div class="at-tw"><table class="at-dt"><thead><tr><th>Loại câu hỏi</th><th>Số câu hỏi</th><th class="g">Đúng</th><th>Sai</th><th>Bỏ qua</th></tr></thead><tbody>${Object.entries(ty).map(([k,o])=>`<tr><th>${k}</th><td>${o[0]}</td><td><i class="g">${o[1]}</i></td><td><i class="r">${o[2]}</i></td><td><i>${o[3]}</i></td></tr>`).join('')}</tbody></table></div></div>
    <div class="at-box" id="atKeys"><h2>Đáp án</h2>${S.parts.map((p,i)=>`<h3>Part ${i+1}${p.title?' · '+escHtml(p.title):''}</h3><ol class="at-key">${p.groups.map(g=>{
      if(g.k==='many'){ const ks = g.n.map(n=>S.key[n][0]), mine = g.n.map(n=>res.a[n]).filter(Boolean).sort();
        const q = g.n.map(n=>r[n]), right = q.filter(x=>x===1).length;
        return `<li class="${right===g.n.length?'ok':mine.length?'no':'sk'}"><b>${g.n[0]}–${g.n[g.n.length-1]}</b><div><span>${mine.length?mine.map(v=>`<em class="${ks.includes(v)?'ok':'no'}">${escHtml(show(g,0,v))}</em>`).join('<br>'):'Bỏ qua'}</span><span class="k">Đáp án (thứ tự nào cũng được): ${ks.map(v=>escHtml(show(g,0,v))).join('; ')}</span></div><i>${right}/${g.n.length}</i></li>`; }
      const out = []; for(let n=g.r[0];n<=g.r[1];n++) out.push(`<li class="${r[n]===1?'ok':r[n]===0?'no':'sk'}"><b>${n}</b><div><span>${r[n]===-1?'Bỏ qua':escHtml(show(g,n,res.a[n]))}</span>${r[n]===1?'':`<span class="k">Đáp án: ${S.key[n].map(v=>escHtml(show(g,n,v))).join(' hoặc ')}</span>`}</div><i>${r[n]===1?'✓':r[n]===0?'✗':'–'}</i></li>`); return out.join(''); }).join('')}</ol>`).join('')}</div>
  </div></div>`;
  el.scrollTop = 0;
  atEl('#atHome').onclick = atClose; atEl('#atSee').onclick = ()=> atEl('#atKeys').scrollIntoView({behavior:'smooth'});
  atEl('#atAgain').onclick = ()=>{ AT = null; storage.set(atDraftKey(id,sk), null); atOpen(id, sk); };
}
