/* ===================================================================
   VOCABULARY TEST
   - Bài Pre và Post nằm ở js/task.js
   - Mỗi câu có giờ riêng, hết giờ tự chuyển, không quay lại
   - Chống gian lận: rời tab/ứng dụng bị ghi lại (3 lần → tự nộp),
     cấm copy/dán/chuột phải, đảo thứ tự đáp án, tải lại trang giữa chừng
     = bỏ dở (lần đầu vẫn bị tính), lần làm đầu tiên được gửi cô
   =================================================================== */
const READTASKS = Object.fromEntries(PRE_UNITS.map(u=>[preUnitId(u), {test:u.test}]));
const RT_PARTS = {pre:{label:'Pre-Reading', icon:'📖', num:'05'}, post:{label:'Post-Reading', icon:'📝', num:'06'}, test:{label:'Vocabulary Test', icon:'🧪', num:'07'}};
const RT_ALL = ['test'];
const RT_TIME = {mcq:60, pick:40, tf:45, open:180};      // giây mỗi câu (mặc định)
const RT_MAX_VIOL = 3;
let RT = null;

function rtIsReading(tid){ return /^PRE-R\d+$/.test(tid||''); }
function rtData(tid, part){ return ((READTASKS[tid]||{})[part]) || []; }
function rtStore(tid, part, pid, create){
  if(!state.readTasks) state.readTasks = {};
  if(!create) return ((state.readTasks[tid]||{})[part]||{})[pid] || null;
  const a = state.readTasks[tid] = state.readTasks[tid] || {};
  const b = a[part] = a[part] || {};
  return b[pid] = b[pid] || {tries:0};
}
function rtItemTime(it){ return it.t || RT_TIME[it.k] || 60; }
function rtFlat(p){
  const out = [];
  p.secs.forEach(s=> s.items.forEach(it=> out.push(Object.assign({h:s.h}, it))));
  return out;
}
function rtFmt(sec){ sec = Math.max(0, Math.round(sec)); return Math.floor(sec/60) + ':' + String(sec%60).padStart(2,'0'); }
function rtShuffle(a){ a = a.slice(); for(let i=a.length-1;i>0;i--){ const j = Math.floor(Math.random()*(i+1)); [a[i],a[j]] = [a[j],a[i]]; } return a; }
function rtTen(r, p){ if(!r || !r.tot) return 0; return Math.round(r.sc/r.tot*(p&&p.scale||10)*4)/4; }
function rtHasPass(p){ return !!(p.paras && p.paras.length); }
function rtPct(r){ return r && r.tot ? Math.round(r.sc/r.tot*100) : null; }

/* ---------- khoá bài: chỉ làm được khi cô mở ---------- */
let RT_OPEN = {}, RT_OPEN_AT = 0;
function rtKey(tid, part, pid){ return `${tid}|${part}|${pid}`; }
function rtNeedsOpen(part){ return part==='pre' || part==='post'; }
function rtIsPreview(){ return typeof currentStudent!=='undefined' && currentStudent && currentStudent.id==='giao-vien__xem-thu'; }
function rtIsOpen(tid, part, pid){
  if(!rtNeedsOpen(part) || rtIsPreview()) return true;
  return !!RT_OPEN[rtKey(tid, part, pid)];
}
async function rtRefreshOpen(force){
  try{
    if(typeof CLOUD==='undefined' || !CLOUD.db || typeof currentStudent==='undefined' || !currentStudent || !currentStudent.cloud) return;
    if(!force && Date.now()-RT_OPEN_AT < 15000) return;
    const d = await CLOUD.db.collection('classes').doc(currentStudent.cls).get();
    RT_OPEN = ((d.exists && d.data()) || {}).open || {}; RT_OPEN_AT = Date.now();
  }catch(e){}
}

/* ---------- tab + panel ---------- */
function rtSetupTabs(){
  const nav = document.querySelector('nav.sections'); if(!nav || document.getElementById('panel-preread')) return;
  const after = document.getElementById('panel-review');
  RT_ALL.forEach(part=>{
    const P = RT_PARTS[part];
    const btn = document.createElement('button');
    btn.dataset.panel = part+'read'; btn.className = 'rt-tab'; btn.style.display = 'none';
    btn.innerHTML = `<span class="num">${P.num}</span>${P.label}<span class="sec-pct" id="pct-${part}read">0%</span>`;
    nav.appendChild(btn);
    const sec = document.createElement('section');
    sec.className = 'panel'; sec.id = 'panel-'+part+'read';
    sec.innerHTML = `<div class="rt-wrap" id="rtWrap-${part}"></div>`;
    after.parentNode.insertBefore(sec, after.nextSibling);
    btn.addEventListener('click', ()=>{
      clearAllTimers();
      document.querySelectorAll('nav.sections button').forEach(b=>b.classList.remove('active'));
      btn.classList.add('active');
      document.querySelectorAll('.panel').forEach(p=>p.classList.remove('active'));
      sec.classList.add('active');
      rtRenderList(part);
    });
  });
}
function rtUpdateTabs(){
  const tid = state.currentTopic;
  RT_ALL.forEach(part=>{
    const btn = document.querySelector(`nav.sections button[data-panel="${part}read"]`); if(!btn) return;
    const show = part==='test' ? rtData(tid,'test').length>0 : (rtIsReading(tid) || rtData(tid,part).length>0);
    btn.style.display = show ? '' : 'none';
    if(part==='test'){ const n = btn.querySelector('.num'); if(n) n.textContent = '07'; }
    if(!show && btn.classList.contains('active')) document.querySelector('nav.sections button[data-panel="learn"]').click();
    const el = document.getElementById('pct-'+part+'read');
    if(el){ const v = rtPartPct(tid, part); el.textContent = v==null ? '–' : v+'%'; el.classList.toggle('full', v===100); }
  });
}
function rtPartPct(tid, part){
  const ps = rtData(tid, part); if(!ps.length) return null;
  let done = 0; ps.forEach(p=>{ if(rtStore(tid, part, p.id)) done++; });
  return Math.round(done/ps.length*100);
}

/* ---------- bài bị bỏ dở (tải lại trang / tắt máy giữa chừng) ---------- */
function rtSettleAbandoned(tid, part){
  rtData(tid, part).forEach(p=>{
    const st = rtStore(tid, part, p.id);
    if(st && st.inprog && (!RT || RT.p.id!==p.id || RT.part!==part || RT.tid!==tid)){
      const rec = {sc:0, tot:st.inprog.tot||0, viol:st.inprog.viol||0, at:st.inprog.at, dur:0, end:'abandoned', ans:[]};
      st.tries = (st.tries||0) + 1;
      if(!st.first) st.first = rec;
      st.last = rec; delete st.inprog; saveProgress();
    }
  });
}

/* ---------- danh sách bài ---------- */
function rtRenderList(part){
  const w0 = document.getElementById('rtWrap-'+part);
  if(rtNeedsOpen(part) && !rtRenderList._busy){ rtRenderList._busy = true; rtRefreshOpen().then(()=>{ rtRenderList._busy = false; rtRenderList2(part); }); if(w0 && !w0.innerHTML) w0.innerHTML = '<div class="rt-empty">Đang tải…</div>'; return; }
  rtRenderList2(part);
}
function rtRenderList2(part){
  const tid = state.currentTopic, wrap = document.getElementById('rtWrap-'+part); if(!wrap) return;
  const P = RT_PARTS[part], ps = rtData(tid, part);
  rtSettleAbandoned(tid, part);
  if(!ps.length){
    wrap.innerHTML = `<div class="rt-empty">${P.icon} Cô chưa giao bài ${P.label} cho ${escHtml(topicName(tid))}.<br><small>Khi có bài, mục này sẽ hiện ra để em làm.</small></div>`;
    return;
  }
  const intro = part==='test'
    ? 'Kiểm tra từ vựng của unit: <b>điền từ vào câu</b> và <b>chọn từ đúng với định nghĩa</b>. Web tự chấm và quy ra <b>thang điểm 10</b>.'
    : (part==='pre' && typeof rtIsListen==='function' && rtIsListen(tid))
    ? 'Làm <b>trước buổi học</b> để làm quen từ khóa và kỹ năng của bài nghe. Câu có nút <b>▶ Nghe</b>: em nghe tối đa 3 lần rồi chọn hoặc gõ đáp án.'
    : (part==='post' && typeof rtIsListen==='function' && rtIsListen(tid))
    ? 'Làm <b>sau buổi học</b> để ôn từ vựng, ngữ pháp và chép chính tả cụm từ của unit.'
    : part==='pre'
    ? 'Làm <b>trước buổi học</b>. Đọc kỹ bài rồi trả lời câu hỏi. Bài đọc vẫn hiện bên cạnh để em tìm lại câu chứng minh.'
    : 'Làm <b>sau buổi học</b> để ôn lại nội dung và từ vựng. Ở phần này em <b>không xem lại bài đọc</b>.';
  wrap.innerHTML = `
    <div class="rt-hero">
      <div class="rt-hero-ic">${P.icon}</div>
      <div class="grow"><h3>${P.label} · ${escHtml(topicName(tid))}</h3><p>${intro}</p>
        <ul class="rt-rules">
          <li>⏱ Mỗi câu có <b>thời gian riêng</b>. Hết giờ, bài tự chuyển sang câu sau và <b>không quay lại</b> được.</li>
          <li>🚫 <b>Không rời khỏi trang</b> (chuyển tab, mở ứng dụng khác): mỗi lần đều bị ghi lại, rời ${RT_MAX_VIOL} lần là bài tự nộp.</li>
          <li>✋ Không copy, không dán: câu tự luận em phải <b>tự gõ</b>.</li>
          <li>📤 <b>Lần làm đầu tiên</b> được ghi vào bảng kết quả nộp cô. Các lần sau chỉ để luyện tập.</li>
          ${rtNeedsOpen(part) ? '<li>🔒 Bài có khoá: em chỉ làm được khi <b>cô mở bài</b>.</li>' : ''}
          ${part==='pre' ? '<li>🖍 Khi đọc, em <b>bôi đen một từ</b> để highlight, tra từ hoặc ghi vào sổ từ mới.</li>' : ''}
        </ul></div>
    </div>
    <div class="rt-cards">${ps.map(p=>{
      const items = rtFlat(p), st = rtStore(tid, part, p.id);
      const est = Math.round((items.reduce((a,it)=>a+rtItemTime(it),0) + (part==='pre' && rtHasPass(p) ? (p.read||300) : 0))/60);
      const f = st && st.first, pct = rtPct(f), open = rtIsOpen(tid, part, p.id);
      return `<div class="rt-card${f?' done':''}${p.test?' test':''}${open?'':' locked'}">
        <div class="rt-card-t">${escHtml(p.title)}</div>
        <div class="rt-card-m">${items.length} câu · tối đa ~${est} phút${part==='pre' && rtHasPass(p) ? ` · đọc ${Math.round((p.read||300)/60)} phút` : ''}</div>
        ${f ? `<div class="rt-card-s">Lần đầu: <b>${p.test ? rtTen(f,p)+' điểm' : f.sc+'/'+f.tot}</b>${p.test ? ` (${f.sc}/${f.tot} câu)` : pct!=null?` (${pct}%)`:''}${f.viol?` · <span class="rt-bad">rời trang ${f.viol} lần</span>`:''}${f.end==='abandoned'?' · <span class="rt-bad">bỏ dở</span>':''}${st.tries>1?` · đã làm ${st.tries} lần`:''}</div>` : '<div class="rt-card-s muted">Chưa làm</div>'}
        ${open ? `<button class="ar-btn${f?' ghost':''}" data-pid="${p.id}">${f ? '↻ Luyện lại' : '▶ Làm bài'}</button>` : `<button class="ar-btn ghost" disabled>🔒 Cô chưa mở bài</button>`}
      </div>`; }).join('')}</div>`;
  wrap.querySelectorAll('button[data-pid]').forEach(b=> b.onclick = ()=>{
    const pid = b.dataset.pid;
    const go = ()=>{ rtRefreshOpen(true).then(()=>{ if(rtIsOpen(state.currentTopic, part, pid)) rtConfirm(part, pid); else rtRenderList2(part); }); };
    if(typeof requireLogin==='function') requireLogin(go, `Đăng nhập để làm bài ${P.label}`); else go();
  });
}
function rtConfirm(part, pid){
  const tid = state.currentTopic, p = rtData(tid, part).find(x=>x.id===pid); if(!p) return;
  const st = rtStore(tid, part, pid), wrap = document.getElementById('rtWrap-'+part);
  wrap.innerHTML = `<div class="rt-confirm">
    <h3>${escHtml(p.title)}</h3>
    <p>${st && st.first ? 'Em đã làm bài này rồi. Lần này là <b>luyện tập</b>, kết quả lần đầu của em vẫn được giữ.' : 'Đây là <b>lần làm chính thức</b>: kết quả được ghi vào bảng kết quả nộp cô.'}</p>
    <ul class="rt-rules">
      ${part==='pre' && rtHasPass(p) ? `<li>📖 Em có <b>${Math.round((p.read||300)/60)} phút</b> để đọc bài trước (đọc xong sớm thì bấm "Làm câu hỏi").</li>` : ''}
      <li>⏱ Mỗi câu có đồng hồ riêng. Không quay lại câu trước.</li>
      <li>🚫 Rời trang hoặc chuyển ứng dụng sẽ bị ghi lại. Rời ${RT_MAX_VIOL} lần là bài tự nộp.</li>
      <li>🔄 Tải lại trang hoặc thoát giữa chừng thì bài <b>bị tính là bỏ dở</b>.</li>
    </ul>
    <div class="ar-row"><button class="ar-btn big" id="rtGo">Em đã hiểu, bắt đầu</button><button class="ar-btn ghost" id="rtBack">Quay lại</button></div>
  </div>`;
  document.getElementById('rtBack').onclick = ()=> rtRenderList(part);
  document.getElementById('rtGo').onclick = ()=> rtStart(part, pid);
}

/* ---------- làm bài ---------- */
function rtStart(part, pid){
  const tid = state.currentTopic, p = rtData(tid, part).find(x=>x.id===pid); if(!p) return;
  if(!rtIsOpen(tid, part, pid)){ rtRenderList(part); return; }
  const items = rtFlat(p).map(it=>{
    const x = Object.assign({}, it);
    if(x.o){ x.order = x.fixed ? x.o.map((_,i)=>i) : rtShuffle(x.o.map((_,i)=>i)); }
    return x;
  });
  const tot = items.filter(it=>it.k!=='open').length;
  const st = rtStore(tid, part, pid, true);
  st.inprog = {at:Date.now(), tot, viol:0}; saveProgress();
  RT = {tid, part, p, items, i:0, ans:[], start:Date.now(), viol:0, pasteTries:0, phase: part==='pre' && rtHasPass(p) ? 'read' : 'q', timer:null, deadline:0, lastViolAt:0, official: !st.first, tot};
  const wrap = document.getElementById('rtWrap-'+part);
  wrap.innerHTML = `<div class="rt-run${!rtHasPass(p) || part==='post' ? ' nopass' : ''}" id="rtRun">
      <div class="rt-bar"><span class="rt-title">${escHtml(p.title)}</span><span class="rt-step" id="rtStep"></span>
        <span class="rt-viol" id="rtViol" title="Số lần rời khỏi trang"></span><span class="rt-clock" id="rtClock">0:00</span></div>
      <div class="rt-timebar"><i id="rtTimeFill"></i></div>
      <div class="rt-body">
        ${part==='pre' && rtHasPass(p) ? rtPassHtml(tid, part, p) + '<div class="rt-split" id="rtSplit" title="Kéo để đổi độ rộng"></div>' : ''}
        <div class="rt-q" id="rtQ"></div>
      </div>
      <div class="rt-warn" id="rtWarn" style="display:none"></div>
    </div>`;
  rtGuard(true);
  rtViolUi();
  if(part==='pre' && rtHasPass(p)) rtToolsInit();
  if(RT.phase==='read') rtReadPhase(); else rtQuestion();
}
function rtReadPhase(){
  const R = RT, q = document.getElementById('rtQ');
  document.getElementById('rtRun').classList.add('reading');
  document.getElementById('rtStep').textContent = 'Đọc bài';
  q.innerHTML = `<div class="rt-readbox"><h4>📖 Đọc bài trước</h4>
    <p>Đọc lướt cả bài để nắm ý chính, rồi đọc kỹ từng đoạn. Hết giờ đọc, câu hỏi sẽ tự hiện ra (bài đọc vẫn ở bên cạnh).</p>
    <button class="ar-btn big" id="rtReadDone">Em đã đọc xong → Làm câu hỏi</button></div>`;
  document.getElementById('rtReadDone').onclick = ()=>{ R.phase = 'q'; rtQuestion(); };
  rtCountdown(R.p.read || 300, ()=>{ if(RT===R && R.phase==='read'){ R.phase = 'q'; rtQuestion(); } });
}
function rtQuestion(){
  const R = RT; if(!R) return;
  const run = document.getElementById('rtRun'); if(run) run.classList.remove('reading');
  if(R.i >= R.items.length) return rtFinish('done');
  const it = R.items[R.i], q = document.getElementById('rtQ');
  document.getElementById('rtStep').textContent = `Câu ${R.i+1}/${R.items.length}`;
  let body = '';
  if(it.k==='mcq' || it.k==='pick'){
    body = `<div class="rt-opts">${it.order.map((oi,j)=>`<button class="rt-opt" data-v="${oi}"><span>${'ABCDEFGHIJ'[j]}</span>${escHtml(it.o[oi])}</button>`).join('')}</div>`;
  } else if(it.k==='tf'){
    body = `<div class="rt-opts tf"><button class="rt-opt" data-v="T"><span>T</span>True</button><button class="rt-opt" data-v="F"><span>F</span>False</button></div>
      <div class="rt-fix" id="rtFixWrap" style="display:none"><label>Câu này sai. Em sửa lại cho đúng (không bắt buộc):</label><input id="rtFix" class="rt-in" autocomplete="off" spellcheck="false"></div>`;
  } else {
    body = it.short
      ? `<input id="rtText" class="rt-in" autocomplete="off" spellcheck="false" placeholder="Gõ câu trả lời…">`
      : `<textarea id="rtText" class="rt-in" rows="4" spellcheck="false" placeholder="Tự gõ câu trả lời bằng tiếng Anh…"></textarea><div class="rt-wc" id="rtWc">0 từ</div>`;
  }
  const head = it.para ? escHtml(it.q) : it.def ? `Which word or phrase matches this meaning?<div class="rt-def">${escHtml(it.q)}</div>` : (R.p.test && !/_{3,}/.test(it.q)) ? `What does <b>“${escHtml(it.q)}”</b> mean?` : it.k==='pick' ? (/Paragraph topics/.test(it.h) ? `<b>${escHtml(it.q)}</b>: main idea?` : /cause/i.test(it.h) ? `<b>${escHtml(it.q)}</b> → result?` : `What does <b>“${escHtml(it.q)}”</b> mean?`) : escHtml(it.q);
  q.innerHTML = `<div class="rt-sec">${escHtml(it.h)}</div>
    <div class="rt-qtext">${head}</div>${it.say ? '<div class="rt-say"><button class="ar-btn" id="rtSay">▶ Nghe</button><span class="muted" id="rtSayN">Em được nghe tối đa 3 lần</span></div>' : ''}${body}
    <div class="ar-row rt-next"><button class="ar-btn" id="rtNext">${R.i===R.items.length-1 ? 'Nộp bài ✓' : 'Chốt & sang câu sau →'}</button></div>`;
  let sel = null;
  if(it.say){ let n = 0; const sb = document.getElementById('rtSay'), sn = document.getElementById('rtSayN'); const play = ()=>{ if(n>=3) return; n++; rtSay(it.say); sn.textContent = `Đã nghe ${n}/3 lần`; if(n>=3) sb.disabled = true; }; sb.onclick = play; setTimeout(play, 400); }
  q.querySelectorAll('.rt-opt').forEach(b=> b.onclick = ()=>{
    q.querySelectorAll('.rt-opt').forEach(x=>x.classList.remove('sel')); b.classList.add('sel'); sel = b.dataset.v;
    if(it.k==='tf'){ const fw = document.getElementById('rtFixWrap'); fw.style.display = sel==='F' ? '' : 'none'; }
  });
  const txt = document.getElementById('rtText');
  if(txt){
    txt.focus();
    const wc = document.getElementById('rtWc');
    if(wc) txt.addEventListener('input', ()=>{ const n = (txt.value.trim().match(/\S+/g)||[]).length; wc.textContent = n + ' từ'; });
  }
  const submit = (timeout)=>{
    if(RT!==R || R.items[R.i]!==it) return;
    clearInterval(R.timer);
    let a;
    if(it.k==='open' || it.k==='type') a = (document.getElementById('rtText')||{}).value || '';
    else if(it.k==='tf') a = {v:sel, fix: sel==='F' ? ((document.getElementById('rtFix')||{}).value||'') : ''};
    else a = sel==null ? null : +sel;
    R.ans.push({a, timeout:!!timeout, ms: Date.now() - R.qStart});
    R.i++;
    rtQuestion();
  };
  document.getElementById('rtNext').onclick = ()=> submit(false);
  R.qStart = Date.now();
  if(window.innerWidth < 760) q.scrollIntoView({block:'start', behavior:'smooth'});
  rtCountdown(rtItemTime(it), ()=> submit(true));
}
function rtCountdown(sec, onEnd){
  const R = RT; clearInterval(R.timer);
  R.deadline = Date.now() + sec*1000; R.total = sec*1000;
  const tick = ()=>{
    if(RT!==R){ clearInterval(R.timer); return; }
    const left = R.deadline - Date.now();
    const c = document.getElementById('rtClock'), f = document.getElementById('rtTimeFill');
    if(c){ c.textContent = '⏱ ' + rtFmt(left/1000); c.classList.toggle('low', left < 10000); }
    if(f){ f.style.width = Math.max(0, left/R.total*100) + '%'; f.classList.toggle('low', left < 10000); }
    if(left <= 0){ clearInterval(R.timer); onEnd(); }
  };
  tick(); R.timer = setInterval(tick, 250);
}

function rtClosePop(){}

/* ---------- chống gian lận ---------- */
function rtOnLeave(){
  const R = RT; if(!R || R.phase==='done') return;
  const now = Date.now(); if(now - R.lastViolAt < 1500) return;      // blur + hidden cùng lúc chỉ tính 1 lần
  R.lastViolAt = now; R.viol++;
  const st = rtStore(R.tid, R.part, R.p.id, true); if(st.inprog){ st.inprog.viol = R.viol; saveProgress(); }
  rtViolUi();
  if(R.viol >= RT_MAX_VIOL){ rtFinish('viol'); return; }
  rtWarn(`⚠️ Em vừa rời khỏi bài (lần ${R.viol}/${RT_MAX_VIOL}). Số lần rời trang có trong bảng kết quả. Rời thêm ${RT_MAX_VIOL-R.viol} lần nữa bài sẽ tự nộp.`, 5000);
}
function rtOnVis(){ if(document.hidden) rtOnLeave(); }
function rtBlock(e){
  if(!RT || RT.phase==='done') return;
  const inInput = e.target && /^(TEXTAREA|INPUT)$/.test(e.target.tagName);
  if(e.type==='paste' || (e.type==='beforeinput' && /insertFromPaste|insertFromDrop/.test(e.inputType||''))){
    e.preventDefault(); RT.pasteTries++; rtWarn('✋ Không được dán. Em tự gõ câu trả lời nhé.', 2500); return;
  }
  if(e.type==='copy' || e.type==='cut'){ e.preventDefault(); rtWarn('✋ Không được copy nội dung bài.', 2000); return; }
  if(e.type==='contextmenu' || e.type==='dragstart'){ e.preventDefault(); return; }
  if(e.type==='selectstart' && !inInput){
    const el = e.target && (e.target.nodeType===3 ? e.target.parentElement : e.target);
    if(!(el && el.closest && (el.closest('.rt-pass') || el.closest('.rt-tools-pop')))){ e.preventDefault(); return; }
  }
  if(e.type==='keydown' && (e.ctrlKey || e.metaKey) && /^[cxpsua]$/i.test(e.key) && !(inInput && /^[a]$/i.test(e.key))){ e.preventDefault(); }
}
function rtGuard(on){
  const f = on ? 'addEventListener' : 'removeEventListener';
  document[f]('visibilitychange', rtOnVis);
  window[f]('blur', rtOnLeave);
  ['copy','cut','paste','contextmenu','dragstart','selectstart','keydown','beforeinput'].forEach(ev=> document[f](ev, rtBlock, true));
  document.body.classList.toggle('rt-lock', on);
}
function rtViolUi(){
  const el = document.getElementById('rtViol'); if(!el || !RT) return;
  el.textContent = RT.viol ? `🚫 rời trang ${RT.viol}/${RT_MAX_VIOL}` : '';
  el.style.display = RT.viol ? '' : 'none';
}
function rtWarn(msg, ms){
  const w = document.getElementById('rtWarn'); if(!w) return;
  w.textContent = msg; w.style.display = '';
  clearTimeout(rtWarn._t); rtWarn._t = setTimeout(()=>{ w.style.display = 'none'; }, ms||3000);
}

/* ---------- chấm + lưu ---------- */
function rtCorrect(it, a){
  if(it.k==='open') return null;
  if(it.k==='type') return rtTypeOk(it, a);
  if(it.k==='tf') return !!a && a.v===it.a;
  return a===it.a;
}
function rtFinish(end){
  const R = RT; if(!R || R.phase==='done') return;
  rtClosePop();
  clearInterval(R.timer); R.phase = 'done';
  while(R.ans.length < R.items.length) R.ans.push({a:null, skipped:true});
  rtGuard(false);
  let sc = 0;
  R.items.forEach((it,i)=>{ if(rtCorrect(it, R.ans[i].a)) sc++; });
  const dur = Math.round((Date.now()-R.start)/1000);
  const ans = R.items.map((it,i)=>{
    const a = R.ans[i].a;
    if(it.k==='open') return {k:'open', q:it.q, a: a||'', m:it.m};
    if(it.k==='tf') return {k:'tf', ok: rtCorrect(it,a), v: a ? a.v : null, fix: a ? a.fix : ''};
    if(it.k==='type') return {k:'type', ok: rtCorrect(it,a), a: String(a||'').slice(0,80)};
    return {k:it.k, ok: rtCorrect(it,a)};
  });
  const rec = {sc, tot:R.tot, viol:R.viol, paste:R.pasteTries, at:R.start, dur, end, ans};
  const st = rtStore(R.tid, R.part, R.p.id, true);
  delete st.inprog;
  st.tries = (st.tries||0) + 1;
  if(!st.first){ st.first = rec; if(typeof addXp==='function') addXp(sc*5); }
  st.last = rec;
  if(!st.best || sc > st.best.sc) st.best = {sc, tot:R.tot, at:R.start};
  saveProgress();
  if(typeof cloudSchedulePush==='function') cloudSchedulePush(800);
  rtUpdateTabs();
  rtResult(R, rec);
}
function rtResult(R, rec){
  const wrap = document.getElementById('rtWrap-'+R.part); if(!wrap) return;
  const pct = rtPct(rec);
  const why = rec.end==='viol' ? `<p class="rt-bad">Bài đã tự nộp vì em rời khỏi trang ${rec.viol} lần.</p>` : rec.end==='left' ? '<p class="rt-bad">Bài đã nộp vì em thoát ra giữa chừng.</p>' : '';
  const rows = R.items.map((it,i)=>{
    const a = R.ans[i].a, ok = rtCorrect(it, a), to = R.ans[i].timeout ? ' <span class="rt-to">hết giờ</span>' : '';
    if(it.k==='open') return `<li class="rt-r open"><div class="rt-rq">${i+1}. ${escHtml(it.q)}${to}</div>
      <div class="rt-ra"><b>Em viết:</b> ${a ? escHtml(a) : '<i>(bỏ trống)</i>'}</div><div class="rt-rm"><b>Gợi ý đáp án:</b> ${escHtml(it.m)}</div></li>`;
    let mine, right;
    if(it.k==='tf'){ mine = a && a.v ? (a.v==='T'?'True':'False') : '—'; right = (it.a==='T'?'True':'False') + (it.fix ? ` · ${it.fix}` : ''); }
    else if(it.k==='type'){ mine = a || '—'; right = it.a[0]; }
    else { mine = a==null ? '—' : it.o[a]; right = it.o[it.a]; }
    const q = it.k==='pick' ? `${escHtml(it.q)}` : escHtml(it.q);
    return `<li class="rt-r ${ok?'ok':'no'}"><div class="rt-rq">${ok?'✅':'❌'} ${i+1}. ${q}${to}</div>
      <div class="rt-ra">Em chọn: <b>${escHtml(mine)}</b>${ok ? '' : ` · Đáp án: <b>${escHtml(right)}</b>`}</div></li>`;
  }).join('');
  wrap.innerHTML = `<div class="rt-result">
      <h3>${pct>=80 ? 'Giỏi lắm! 🏆' : pct>=50 ? 'Làm tốt! 👍' : 'Cố gắng thêm nhé! 💪'}</h3>
      ${R.p.test ? `<div class="rt-score"><b>${rtTen(rec,R.p)} / ${R.p.scale||10}</b><span>điểm · đúng ${rec.sc}/${rec.tot} câu</span></div>` : `<div class="rt-score"><b>${rec.sc}/${rec.tot}</b><span>câu trắc nghiệm đúng${pct!=null?` · ${pct}%`:''}</span></div>`}
      <p>Thời gian: ${rtFmt(rec.dur)} · Rời trang: ${rec.viol} lần${R.official ? ' · <b>Kết quả này đã ghi vào bảng kết quả.</b> Em bấm Nộp kết quả để gửi cô.' : ' · (lần luyện tập)'}</p>${why}
      ${R.p.test ? '' : '<p class="muted">Câu tự luận cô sẽ đọc và chấm. Em so sánh với gợi ý đáp án ở dưới.</p>'}
      <ol class="rt-review">${rows}</ol>
      <div class="ar-row"><button class="ar-btn big" id="rtList">← Về danh sách bài</button></div></div>`;
  if(pct>=80 && typeof fireConfetti==='function') fireConfetti(24);
  document.getElementById('rtList').onclick = ()=>{ RT = null; rtRenderList(R.part); };
}

/* ---------- tóm tắt gửi cô (lớp học trực tuyến) ---------- */
function rtSummary(){
  const out = {};
  Object.keys(state.readTasks||{}).forEach(tid=>{
    RT_ALL.forEach(part=>{
      const b = (state.readTasks[tid]||{})[part]; if(!b) return;
      Object.keys(b).forEach(pid=>{
        const st = b[pid]; if(!st || !st.first) return;
        const p = rtData(tid, part).find(x=>x.id===pid);
        const f = st.first;
        out[`${tid}|${part}|${pid}`] = {tid, part, pid, title: p ? p.title : pid, test: !!(p && p.test), ten: p && p.test ? rtTen(f,p) : null, scale: p && p.scale || null, sc:f.sc, tot:f.tot, viol:f.viol||0, paste:f.paste||0, dur:f.dur, at:f.at, end:f.end,
          tries: st.tries||1, best: st.best ? st.best.sc : f.sc,
          open: (f.ans||[]).filter(x=>x.k==='open').map(x=>({q:String(x.q).slice(0,200), a:String(x.a||'').slice(0,800), m:String(x.m||'').slice(0,300)})),
          tf: (f.ans||[]).filter(x=>x.k==='tf' && x.fix).map(x=>x.fix.slice(0,200))};
      });
    });
  });
  return out;
}

/* ---------- mục Vocabulary Test trên trang chính, chia theo kỹ năng ---------- */
const RT_HUB_SKILLS = [{id:'listening', label:'Listening', icon:'🎧'}, {id:'reading', label:'Reading', icon:'📖'}, {id:'speaking', label:'Speaking', icon:'🎙️'}, {id:'writing', label:'Writing Task 1', icon:'📊'}];
function rtRenderHub(){
  const grid = document.getElementById('topicGrid'); if(!grid) return;
  const h = document.getElementById('topicIntroTitle'), p = document.getElementById('topicIntroDesc'), e = document.getElementById('topicIntroEyebrow');
  if(e) e.textContent = 'Kiểm tra từ vựng';
  if(h) h.textContent = 'Vocabulary Test · Extensive';
  if(p) p.textContent = 'Bài kiểm tra từ vựng của từng unit, chia theo kỹ năng. Mỗi bài có số câu bằng khoảng 80% số từ của unit, gồm điền từ vào câu và chọn từ theo định nghĩa. Mỗi câu có giờ riêng, web tự chấm theo thang điểm 10. Lần làm đầu tiên được ghi vào bảng kết quả.';
  grid.classList.add('rt-hub-grid');
  grid.innerHTML = RT_HUB_SKILLS.map(sk=>{
    const ts = TOPICS.filter(t=>t.level==='pre' && t.skill===sk.id && rtData(t.id,'test').length);
    if(!ts.length) return '';
    return `<div class="rt-hub-sec"><h3>${sk.icon} ${sk.label}</h3><div class="rt-cards">${ts.map(t=>{
      const p = rtData(t.id,'test')[0], st = rtStore(t.id,'test',p.id), f = st && st.first;
      const items = rtFlat(p), est = Math.round(items.reduce((a,it)=>a+rtItemTime(it),0)/60);
      return `<div class="rt-card test${f?' done':''}" data-tid="${t.id}">
        <div class="rt-card-t">Unit ${t.unit} · ${escHtml(t.name)}</div>
        <div class="rt-card-m">${items.length} câu · ~${est} phút</div>
        ${f ? `<div class="rt-card-s">Lần đầu: <b>${rtTen(f,p)}/10</b> (${f.sc}/${f.tot} câu)${f.viol?` · <span class="rt-bad">rời trang ${f.viol} lần</span>`:''}</div>` : '<div class="rt-card-s muted">Chưa làm</div>'}
        <button class="ar-btn${f?' ghost':''}">${f ? '↻ Luyện lại' : '▶ Làm bài'}</button></div>`; }).join('')}</div></div>`;
  }).join('');
  grid.querySelectorAll('.rt-card[data-tid]').forEach(c=> c.querySelector('button').onclick = (ev)=>{
    ev.stopPropagation();
    const tid = c.dataset.tid;
    const go = ()=>{ openTopic(tid); const b = document.querySelector('nav.sections button[data-panel="testread"]'); if(b){ b.click(); rtConfirm('test','vt'); } };
    if(typeof requireLogin==='function') requireLogin(go, 'Đăng nhập để làm bài Vocabulary Test'); else go();
  });
}

/* ---------- gắn vào web ---------- */
(function(){
  rtSetupTabs();
  if(typeof NAV_SKILLS!=='undefined' && !NAV_SKILLS.pre.some(s=>s.id==='vtest')){
    NAV_SKILLS.pre.push({id:'vtest', label:'Vocabulary Test', icon:'🧪'});
    try{ const sv = storage.get('nav'); if(sv && sv.level==='pre' && sv.skill==='vtest') navSel = sv; }catch(e){}
  }
  const _grid = renderTopicGrid;
  renderTopicGrid = function(){
    const g = document.getElementById('topicGrid'); if(g) g.classList.remove('rt-hub-grid');
    _grid();
    const chip = document.querySelector('#levelNav [data-skill="vtest"] small');
    if(chip) chip.textContent = TOPICS.filter(t=>rtData(t.id,'test').length).length + ' bài';
    if(typeof navSel!=='undefined' && navSel.skill==='vtest' && navSel.level==='pre') rtRenderHub();
  };
  const _open = openTopic;
  openTopic = function(id){ _open(id); rtUpdateTabs(); };
  const _clear = clearAllTimers;
  clearAllTimers = function(){
    if(RT && RT.phase!=='done') rtFinish('left');
    _clear();
  };
  if(typeof progressSummary==='function'){
    const _ps = progressSummary;
    progressSummary = function(){ const s = _ps(); s.reading = rtSummary(); return s; };
  }
  window.addEventListener('beforeunload', e=>{ if(RT && RT.phase!=='done'){ e.preventDefault(); e.returnValue = ''; } });
})();


/* ---------- chấm câu gõ từ ---------- */
RT_TIME.type = 50;
function rtNorm(s){ return ivyNum(String(s||'')).toLowerCase().replace(/[‘’]/g, "'").replace(/[-_.,!?;:"()]/g, ' ').replace(/\s+/g, ' ').trim(); }
function rtTypeOk(it, a){ if(a==null) return false; const v = rtNorm(a); return (it.a||[]).some(x=> rtNorm(x)===v); }
function testReport(tid){ const p = rtData(tid,'test')[0], st = p && rtStore(tid,'test',p.id), f = st && st.first; return f ? `${rtTen(f,p)}/10${f.end==='abandoned'?' (bỏ dở)':f.end==='left'?' (thoát giữa chừng)':''}${f.viol?` (rời trang ${f.viol} lần)`:''}` : ''; }
