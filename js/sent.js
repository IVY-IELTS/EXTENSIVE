/* Writing Task 1: 5 bài Practice viết câu theo biểu đồ, sơ đồ, bản đồ (đưa từ web Vocab của IVY sang).
   Câu: js/sent-data.js (Unit 1, 2), js/sent-data2.js (Unit 3, 4, 5). */
const SX_SEQ = ['first','to begin with','next','then','after that','once','when','before','after','finally','while','where','which','overall','is replaced by','was replaced by','were replaced by','was converted into','were demolished','was demolished','to make way for','to make room for','unchanged','begins again','has been','have been','was built','were built','located','is made','are made'];
const SENT_TYPE_VI = {intro:'Mở bài', overview:'Overview', trend:'Xu hướng', start:'Số liệu đầu', end:'Số liệu cuối',
  peak:'Điểm cao nhất', lowest:'Điểm thấp nhất', fluctuate:'Dao động', stable:'Ổn định', change:'Thay đổi',
  compare:'So sánh', highest:'Cao nhất', lowest_cat:'Thấp nhất', rank:'Xếp hạng', times:'Gấp … lần',
  proportion:'Tỉ lệ', group:'Nhóm số liệu', contrast:'Đối lập', step:'Một bước', time:'Bước có thời gian', cycle:'Vòng lặp', same:'Không đổi', tense:'Chọn thì',
  opinion:'Nêu ý kiến', point:'P · Câu chủ đề', explain:'E · Giải thích', example:'E · Ví dụ', result:'R · Kết quả', conclusion:'Kết bài', report:'Ý người khác', runon:'Sửa run-on', parallel:'Song song'};
/* cách gọi hình của unit: biểu đồ, sơ đồ hoặc bản đồ */
const sxNoun = tid=> ({'PRE-W3':'sơ đồ','PRE-W4':'sơ đồ','PRE-W5':'bản đồ'})[tid] || 'biểu đồ';
const sxAct = (a, tid)=> Object.assign({}, a, {title:a.title.replace('biểu đồ', sxNoun(tid)), desc:a.desc.replace('biểu đồ', sxNoun(tid)).replace(sxNoun(tid)==='biểu đồ' ? /^$/ : /số liệu, xu hướng, so sánh|số liệu|\(xu hướng, mức độ, so sánh, từ nối\) /g, m=> m[0]==='(' ? '' : m==='số liệu' ? 'nội dung' : 'từng bước hoặc từng thay đổi')});
let SENT = null;
function sxProgHtml(done, total, right){
  const pc = Math.round(done/Math.max(1,total)*100);
  return `<span class="sx-prog"><i style="width:${pc}%"></i><em>Hoàn thành ${pc}% · Đúng ${done ? right : 0}%</em></span>`;
}
function sentSave(S){
  const n = S.scores.length; if(!n) return;
  const avg = Math.round(S.scores.reduce((a,b)=>a+b,0)/n);
  if(!state.sentScores) state.sentScores = {};
  state.sentScores[S.tid] = {avg, done:n, total:S.items.length, at:Date.now()};
  saveProgress(); updateSectionScores();
}
function sentHas(nt, a){
  const na = sentNorm(a); if(!na) return false;
  const esc = na.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
  const pre = /^[a-z0-9]/.test(na) ? '(^|[^a-z0-9.])' : '';
  return new RegExp(pre + esc).test(nt);
}
function sentAvailable(tid){ return (EX_SENT[tid]||[]).length > 0; }
function sentNorm(s){
  return String(s||'').toLowerCase().replace(/[’‘]/g,"'").replace(/[–—]/g,'-')
    .replace(/(\d)[,\s](?=\d{3}\b)/g,'$1').replace(/\s+/g,' ').trim();
}
(function(){
  const EXTRA = {id:'sentence', icon:'✍️', title:'Đặt câu theo biểu đồ', desc:'Viết câu mô tả số liệu, xu hướng, so sánh dựa vào biểu đồ trong bài.'};
  const _list = practiceList, _ratio = activityRatio, _launch = launchActivity;
  practiceList = function(tid){
    const base = _list(tid);
    return sentAvailable(tid) ? [sxAct(EXTRA, tid), ...base] : base;
  };
  activityRatio = function(tid, id){
    if(id==='sentence'){ const s = (state.sentScores||{})[tid]; return s ? (s.avg/100)*Math.min(1, s.done/(s.total||1)) : null; }
    return _ratio(tid, id);
  };
  launchActivity = function(id){
    if(id==='sentence'){ exerciseShell('<div id="sentArea"></div>'); return renderSentenceTask(); }
    return _launch(id);
  };
  if(typeof PR_COLORS==='object') PR_COLORS.sentence = ['#FCE4D6','#C0562B'];
})();
function renderSentenceTask(){
  const tid = state.currentTopic;
  const items = EX_SENT[tid] || [];
  const area = document.getElementById('sentArea'); if(!area) return;
  SENT = {tid, items, i:0, scores:[]};
  const best = (state.sentScores||{})[tid];
  area.innerHTML = `
    <div class="us-hero sent">
      <div class="us-ic">${picImg('1f4dd')}</div>
      <div class="grow"><h3>${'Đặt câu theo '+sxNoun(tid)}</h3>
        <p>${items.length} câu dựa trên các ${sxNoun(tid)} trong ${escHtml(topicName(tid))}. Đọc yêu cầu và số liệu, dùng mẫu câu gợi ý để viết <b>1 câu</b>, rồi bấm <b>Kiểm tra</b>: web chấm và cho em xem câu mẫu.${best ? ` Lần trước: ${best.avg}%.` : ''}</p></div>
      <div class="pr-ring" id="sRing" style="--p:${best?best.avg:0}"><span>${best?best.avg:0}%</span></div>
    </div>
    <div class="us-box" id="sentBox"></div>`;
  sentItem();
}
function sentItem(){
  const S = SENT; const box = document.getElementById('sentBox'); if(!box) return;
  if(S.i >= S.items.length) return sentFinish();
  const it = S.items[S.i];
  let tries = 0, firstPct = null;
  box.innerHTML = `
    <div class="st-top"><span class="st-count">Câu ${S.i+1}/${S.items.length}</span>${sxProgHtml(S.scores.length, S.items.length, S.scores.length ? Math.round(S.scores.reduce((a,b)=>a+b,0)/S.scores.length) : 0)}
      <span class="st-type">${escHtml(SENT_TYPE_VI[it.type]||it.type)}</span>
      <span class="st-graph">📊 ${escHtml(it.graph||'')}</span>
      <button class="st-stop" id="stStop">Dừng</button></div>
    <p class="st-task">${escHtml(it.task)}</p>
    <div class="st-data"><b>${it.img ? 'Thông tin' : 'Số liệu'}</b><ul>${(it.data||[]).map(d=>`<li>${escHtml(d)}</li>`).join('')}</ul></div>
    <div class="st-pattern"><b>Mẫu câu</b><code>${escHtml(it.pattern||'')}</code></div>
    <div class="st-hints"><b>Từ gợi ý</b> ${(it.hint||[]).map(h=>`<span class="st-chip">${escHtml(h)}</span>`).join('')}</div>
    <textarea id="stInput" class="st-input" rows="3" placeholder="Viết 1 câu tiếng Anh ở đây…" spellcheck="false"></textarea>
    <div class="ar-row"><button class="ar-btn" id="stCheck">Kiểm tra</button><button class="ar-btn ghost" id="stSkip">Xem câu mẫu</button></div>
    <div id="stRes"></div>`;
  const inp = document.getElementById('stInput');
  inp.focus();
  document.querySelectorAll('.st-chip').forEach(c=> c.onclick = ()=>{
    const v = inp.value; inp.value = v + (v && !/\s$/.test(v) ? ' ' : '') + c.textContent.replace(/\s*…\s*/g,' ').trim() + ' '; inp.focus();
  });
  document.getElementById('stStop').onclick = ()=>{ S.ended = true; sentFinish(); };
  document.getElementById('stSkip').onclick = ()=> check(true);
  document.getElementById('stCheck').onclick = ()=> check(false);
  inp.addEventListener('keydown', e=>{ if(e.key==='Enter' && (e.ctrlKey||e.metaKey)) check(false); });
  function check(giveUp){
    const txt = inp.value.trim();
    const res = document.getElementById('stRes');
    if(!giveUp && txt.split(/\s+/).filter(Boolean).length < 5){
      res.innerHTML = `<div class="st-warn">Em viết một câu đầy đủ (ít nhất 5 từ) nhé.</div>`; return;
    }
    tries++;
    const nt = sentNorm(txt);
    const rows = (it.check||[]).map(c=>({label:c.label, ok: !giveUp && (c.any||[]).some(a=> sentHas(nt, a))}));
    const badNums = giveUp ? [] : (typeof wgNumCheck==='function' ? wgNumCheck(txt, it) : []);
    const pass = rows.filter(r=>r.ok).length;
    const cPct = Math.max(0, Math.round(pass/Math.max(1,rows.length)*100) - badNums.length*10);
    const G = (!giveUp && typeof wgGrade==='function') ? wgGrade(txt, it) : null;
    const pct = G ? Math.round(cPct*0.5 + G.gScore*0.2 + G.vScore*0.15 + G.pScore*0.15) : cPct;
    if(firstPct===null){
      firstPct = pct; S.scores.push(pct); sentSave(S);
      (it.words||[]).forEach(wd=>{ const w = vocabOf(S.tid).find(x=>x.word===wd); if(w) learnCredit(w, pct>=80, 'use'); });
      sfx(pct>=80 ? 'good' : 'bad');
    }
    res.innerHTML = `
      <div class="ar-answer">
        ${giveUp ? '' : `<div class="d-score">${pct>=90?'🎉':pct>=60?'👍':'💪'} Điểm câu này: ${pct}%</div>
        ${G ? `<div class="wg-grid"><div class="wg-card"><b>Nội dung</b><span class="wg-sc">${cPct}%</span></div><div class="wg-card"><b>Ngữ pháp</b><span class="wg-sc">${G.gScore}%</span></div><div class="wg-card"><b>Từ vựng</b><span class="wg-sc">${G.vScore}%</span></div><div class="wg-card"><b>Mẫu câu</b><span class="wg-sc">${G.pScore}%</span></div></div>` : ''}
        <div class="wg-sec">🎯 Nội dung · đủ ${pass}/${rows.length} ý</div>
        <ul class="st-check">${rows.map(r=>`<li class="${r.ok?'ok':'no'}">${r.ok?'✅':'⬜'} ${escHtml(r.label)}</li>`).join('')}</ul>
        ${G ? wgHtml(G, badNums) : ''}`}
        <div class="st-models"><b>Câu mẫu</b>${(it.models||[]).map(m=>`<div class="st-model">${escHtml(m)} ${sayBtn(m,'')}</div>`).join('')}</div>
        <p class="st-note">Câu của em không cần giống hệt câu mẫu, chỉ cần đủ ý và đúng số liệu.</p>
      </div>
      <div class="ar-row" style="margin-top:10px;">
        ${giveUp ? '' : `<button class="ar-btn ghost" id="stRetry">✏️ Sửa lại câu</button>`}
        <button class="ar-btn" id="stNext">${S.i+1>=S.items.length ? 'Xem kết quả' : 'Câu tiếp theo →'}</button></div>`;
    document.getElementById('stCheck').style.display = 'none';
    document.getElementById('stSkip').style.display = 'none';
    const retry = document.getElementById('stRetry');
    if(retry) retry.onclick = ()=>{ res.innerHTML = ''; document.getElementById('stCheck').style.display = ''; inp.focus(); };
    document.getElementById('stNext').onclick = ()=>{ if(firstPct===null){ S.scores.push(0); } S.i++; sentItem(); };
  }
}
function sentFinish(){
  const S = SENT; const box = document.getElementById('sentBox'); if(!box) return;
  const n = S.scores.length;
  const avg = n ? Math.round(S.scores.reduce((a,b)=>a+b,0)/n) : 0;
  if(n){ sentSave(S); addXp(Math.round(avg/10)*n); }
  const ring = document.getElementById('sRing'); if(ring){ ring.style.setProperty('--p', avg); ring.querySelector('span').textContent = avg+'%'; }
  box.innerHTML = `<div class="ar-result">
    <h3>${avg>=85 ? 'Viết câu siêu đỉnh! ✍️🏆' : avg>=60 ? 'Viết tốt lắm! 👍' : 'Luyện thêm nhé! 💪'}</h3>
    <div class="stars">${[1,2,3].map(i=>`<span class="${(avg>=90?3:avg>=70?2:avg>=40?1:0)>=i?'':'off'}">⭐</span>`).join('')}</div>
    <p>Hoàn thành <b>${Math.round(n/Math.max(1,S.items.length)*100)}%</b> (${n}/${S.items.length} câu) · Đúng trung bình <b>${avg}%</b> yêu cầu</p>
    <div class="ar-row"><button class="ar-btn big" id="sAgain">↻ Làm lại</button></div></div>`;
  if(avg>=70) fireConfetti(26);
  document.getElementById('sAgain').onclick = renderSentenceTask;
  updateSectionScores();
}

/* ===================================================================
   WRITING TASK 1 · thêm 4 dạng luyện câu (dùng dữ liệu EX_SENT)
   🧩 Ghép câu · 🔤 Điền từ · ✅❌ Đúng hay sai? · 🔗 Nối nửa câu
   =================================================================== */
const SENT_ACTS = {
  sscramble: {id:'sscramble', icon:'🧩', title:'Ghép câu biểu đồ', desc:'Sắp xếp các cụm từ thành câu mô tả đúng số liệu.'},
  sgap:      {id:'sgap',      icon:'🔤', title:'Điền từ biểu đồ', desc:'Chọn từ đúng (xu hướng, mức độ, so sánh, từ nối) để hoàn thành câu.'},
  struefalse:{id:'struefalse',icon:'⏱️', title:'Đúng hay sai?', desc:'Game tính giờ: nhìn số liệu, câu mô tả đúng hay sai?'},
  smatch:    {id:'smatch',    icon:'🔗', title:'Nối nửa câu', desc:'Ghép nửa đầu với nửa sau của câu mô tả biểu đồ.'}
};
/* từ gần nghĩa: không đặt chung trong một câu chọn từ */
const SX_SYN = [['while','whereas','although','in contrast','on the other hand'],['rose','rise','increased','grew','increase','doubled','peaked','reach'],['fell','fall','decreased','declined'],['gradually','steadily','slightly'],['sharply','dramatically','significantly'],['account for','make up','accounted for'],['because','because of','as a result','so','if'],['drawback','benefit'],['effective','strict']];
const SWAP_PAIRS = [['rose','fell'],['increased','decreased'],['grew','declined'],['rise','fall'],['increase','decrease'],
  ['higher','lower'],['more','less'],['highest','lowest'],['largest','smallest'],['biggest','smallest'],['most','least'],
  ['upward','downward'],['doubled','halved'],['sharply','slightly'],['dramatically','slightly'],['significantly','marginally'],
  ['gradually','sharply'],['steadily','dramatically'],['increasing','decreasing'],['rising','falling'],['peak','lowest point'],
  ['similarly','in contrast']];
const TREND_POOL = ['rose','fell','increased','decreased','grew','declined','remained stable','fluctuated','peaked','doubled',
  'sharply','slightly','gradually','steadily','dramatically','significantly','higher than','lower than','twice as high as',
  'followed by','accounted for','while','whereas','in contrast','overall','respectively','approximately'];
function sxStore(tid, act, avg, done, total, xp){
  if(!state.sentX) state.sentX = {};
  if(!state.sentX[tid]) state.sentX[tid] = {};
  state.sentX[tid][act] = {avg, done, total, at:Date.now()};
  if(xp) addXp(Math.round(avg/10)*done);
  saveProgress(); updateSectionScores();
}
function sxLive(act, sc, total){ if(sc.length) sxStore(state.currentTopic, act, Math.round(sc.filter(Boolean).length/sc.length*100), sc.length, total, false); }
function sxPct(sc){ return sc.length ? Math.round(sc.filter(Boolean).length/sc.length*100) : 0; }
(function(){
  const _list = practiceList, _ratio = activityRatio, _launch = launchActivity;
  practiceList = function(tid){
    const base = _list(tid);
    if(!sentAvailable(tid)) return base;
    const i = base.findIndex(a=>a.id==='sentence');
    const extra = ['sscramble','sgap','struefalse','smatch'].map(k=> sxAct(SENT_ACTS[k], tid));
    return [...base.slice(0, i+1), ...extra, ...base.slice(i+1)];
  };
  activityRatio = function(tid, id){
    if(SENT_ACTS[id]){ const s = ((state.sentX||{})[tid]||{})[id]; return s ? (s.avg/100)*Math.min(1, s.done/(s.total||1)) : null; }
    return _ratio(tid, id);
  };
  launchActivity = function(id){
    if(SENT_ACTS[id]){ exerciseShell('<div id="sxArea"></div>'); return ({sscramble:sxScramble, sgap:sxGap, struefalse:sxTrueFalse, smatch:sxMatch})[id](); }
    return _launch(id);
  };
  if(typeof PR_COLORS==='object'){ Object.assign(PR_COLORS, {sscramble:['#FFF0C2','#C9861B'], sgap:['#DDF7E2','#2C8443'], struefalse:['#FFE0EA','#D63A68'], smatch:['#EDE5FF','#6A48CC']}); }
})();
(function(){
  const _grid = renderActivityGrid;
  renderActivityGrid = function(){
    _grid();
    const tid = state.currentTopic; if(!sentAvailable(tid)) return;
    const cands = sxGapCandidates();
    const counts = {sentence:(EX_SENT[tid]||[]).length, sgap: sxItems().filter(x=> x.gap || cands.some(c=> sxFindIn(x.models[0], c))).length};
    document.querySelectorAll('#activityGrid .activity-card').forEach(c=>{
      const id = c.dataset.id; if(id!=='sentence' && !SENT_ACTS[id]) return;
      const st = id==='sentence' ? (state.sentScores||{})[tid] : ((state.sentX||{})[tid]||{})[id];
      const total = st ? st.total : (counts[id] || (EX_SENT[tid]||[]).length);
      const line = `<div class="sx-stat"><b>${total} câu</b>${st ? ` · Hoàn thành ${Math.round(st.done/Math.max(1,st.total)*100)}% · Đúng ${st.avg}%` : ' · Chưa làm'}</div>`;
      const badge = c.querySelector('.pr-score'); if(badge) badge.remove();
      const play = c.querySelector('.pr-play'); if(play) play.insertAdjacentHTML('beforebegin', line); else c.insertAdjacentHTML('beforeend', line);
    });
  };
})();
function sxHero(act, line){
  const tid = state.currentTopic, a = sxAct(SENT_ACTS[act], state.currentTopic);
  const best = ((state.sentX||{})[tid]||{})[act];
  return `<div class="us-hero sent"><div class="us-ic" style="font-size:40px">${a.icon}</div>
    <div class="grow"><h3>${a.title}</h3><p>${line}${best ? ` Lần trước: ${best.avg}%.` : ''}</p></div>
    <div class="pr-ring" id="sxRing" style="--p:${best?best.avg:0}"><span>${best?best.avg:0}%</span></div></div>
    <div class="us-box" id="sxBox"></div>`;
}
function sxData(it){
  return `<div class="st-top"><span class="st-type">${escHtml(SENT_TYPE_VI[it.type]||it.type)}</span><span class="st-graph">📊 ${escHtml(it.graph||'')}</span></div>
    <div class="st-data"><b>${it.img ? 'Thông tin' : 'Số liệu'}</b><ul>${(it.data||[]).map(d=>`<li>${escHtml(d)}</li>`).join('')}</ul></div>`;
}
function sxResult(act, avg, n, total, again){
  const box = document.getElementById('sxBox'); if(!box) return;
  if(n) sxStore(state.currentTopic, act, avg, n, total, true);
  const ring = document.getElementById('sxRing'); if(ring){ ring.style.setProperty('--p', avg); ring.querySelector('span').textContent = avg+'%'; }
  box.innerHTML = `<div class="ar-result"><h3>${avg>=85?'Xuất sắc! 🏆':avg>=60?'Làm tốt lắm! 👍':'Luyện thêm nhé! 💪'}</h3>
    <div class="stars">${[1,2,3].map(i=>`<span class="${(avg>=90?3:avg>=70?2:avg>=40?1:0)>=i?'':'off'}">⭐</span>`).join('')}</div>
    <p>Hoàn thành <b>${Math.round(n/Math.max(1,total)*100)}%</b> (${n}/${total} câu) · Đúng <b>${avg}%</b></p><div class="ar-row"><button class="ar-btn big" id="sxAgain">↻ Làm lại</button></div></div>`;
  if(avg>=70){ fireConfetti(26); try{ sfx('win'); }catch(e){} }
  document.getElementById('sxAgain').onclick = again;
}
function sxItems(){ return (EX_SENT[state.currentTopic]||[]).filter(it=> it.models && it.models.length); }

/* ---------- 1. Ghép câu biểu đồ ---------- */
function sxChunks(s){
  const t = s.split(/\s+/); const size = t.length > 18 ? 3 : 2; const out = [];
  for(let i=0;i<t.length;i+=size) out.push(t.slice(i,i+size).join(' '));
  if(out.length>1 && out[out.length-1].split(' ').length===1){ out[out.length-2] += ' '+out.pop(); }
  return out;
}
function sxScramble(){
  const area = document.getElementById('sxArea'); if(!area) return;
  area.innerHTML = sxHero('sscramble', 'Đọc số liệu, rồi bấm các cụm từ theo đúng thứ tự để tạo thành câu mô tả biểu đồ. Bấm vào cụm đã chọn để bỏ ra.');
  const items = shuffle(sxItems().slice()); const sc = []; let i = 0;
  next();
  function next(){
    if(i>=items.length) return sxResult('sscramble', Math.round(sc.filter(Boolean).length/Math.max(1,sc.length)*100), sc.length, items.length, sxScramble);
    const it = items[i]; const model = it.models[0]; const chunks = sxChunks(model);
    let tiles = shuffle(chunks.map((c,k)=>({c,k})));
    if(tiles.every((x,j)=>x.k===j)) tiles.reverse();
    const built = []; let done = false;
    const box = document.getElementById('sxBox');
    render();
    function render(){
      box.innerHTML = `<div class="st-top"><span class="st-count">Câu ${i+1}/${items.length}</span>${sxProgHtml(sc.length, items.length, sxPct(sc))}<button class="st-stop" id="sxStop">Dừng</button></div>
        ${sxData(it)}
        <div class="sx-built" id="sxBuilt">${built.map((t,j)=>`<span class="sx-tile on" data-j="${j}">${escHtml(t.c)}</span>`).join(' ') || '<span class="sx-ph">Bấm các cụm từ bên dưới…</span>'}</div>
        <div class="sx-pool">${tiles.map((t,j)=> built.includes(t) ? '' : `<span class="sx-tile" data-p="${j}">${escHtml(t.c)}</span>`).join('')}</div>
        <div id="sxRes"></div>
        <div class="ar-row"><button class="ar-btn" id="sxCheck" ${built.length<chunks.length?'disabled':''}>Kiểm tra</button></div>`;
      document.getElementById('sxStop').onclick = ()=>{ items.length = i; next(); };
      if(done) return;
      box.querySelectorAll('.sx-pool .sx-tile').forEach(el=> el.onclick = ()=>{ built.push(tiles[+el.dataset.p]); render(); });
      box.querySelectorAll('.sx-built .sx-tile').forEach(el=> el.onclick = ()=>{ built.splice(+el.dataset.j,1); render(); });
      document.getElementById('sxCheck').onclick = check;
    }
    function check(){
      const ok = built.map(t=>t.c).join(' ') === chunks.join(' ');
      sc.push(ok); done = true; sfx(ok?'good':'bad'); sxLive('sscramble', sc, items.length); render();
      document.getElementById('sxCheck').remove();
      document.getElementById('sxRes').innerHTML = `<div class="ar-answer"><div class="d-score">${ok?'🎉 Chính xác!':'💪 Chưa đúng, câu đúng là:'}</div>
        <div class="st-model">${escHtml(model)} ${sayBtn(model,'')}</div></div>
        <div class="ar-row" style="margin-top:8px"><button class="ar-btn" id="sxNext">${i+1>=items.length?'Xem kết quả':'Câu tiếp theo →'}</button></div>`;
      document.getElementById('sxNext').onclick = ()=>{ i++; next(); };
    }
  }
}

/* ---------- 2. Điền từ biểu đồ ---------- */
function sxGapCandidates(){
  const words = vocabOf(state.currentTopic).filter(w=> w.group!=='Paraphrase' && w.word.split(/\s+/).length<=3).map(w=>w.word);
  const pool = [...new Set([...words, ...(TREND_POOL)])];
  return pool.sort((a,b)=> b.length-a.length);
}
function sxFindIn(s, term){
  const re = new RegExp('(^|[^A-Za-z])(' + term.replace(/[.*+?^${}()|[\]\\]/g,'\\$&') + ')(?![A-Za-z])', 'i');
  const m = re.exec(s); return m ? {start: m.index + m[1].length, text: m[2]} : null;
}
function sxGap(){
  const area = document.getElementById('sxArea'); if(!area) return;
  area.innerHTML = sxHero('sgap', 'Đọc số liệu và chọn từ/cụm từ đúng điền vào chỗ trống. Chú ý số liệu tăng hay giảm, nhiều hay ít!');
  const cands = sxGapCandidates();
  const qs = [];
  shuffle(sxItems().slice()).forEach(it=>{
    const s = it.models[0];
    if(it.gap){ const f = sxFindIn(s, it.gap[0]); if(f) qs.push({it, s, ans:f.text, start:f.start, opts:shuffle([f.text, ...it.gap.slice(1)])}); return; }
    const hits = cands.map(c=>({c, f:sxFindIn(s,c)})).filter(x=>x.f);
    if(!hits.length) return;
    const pick = hits[0];
    const pair = SWAP_PAIRS.find(p=> p.some(x=> x.toLowerCase()===pick.f.text.toLowerCase()));
    const opp = pair ? pair.find(x=> x.toLowerCase()!==pick.f.text.toLowerCase()) : null;
    const others = shuffle(cands.filter(c=> c.toLowerCase()!==pick.f.text.toLowerCase() && c!==opp && !tooClose(c, pick.f.text) && !sxFindIn(s,c) && !(SX_SYN.some(g=> g.includes(c.toLowerCase()) && g.includes(pick.f.text.toLowerCase())))));
    const opts = shuffle([pick.f.text, ...(opp?[opp]:[]), ...others].slice(0,4));
    if(!opts.includes(pick.f.text)) opts[0] = pick.f.text;
    qs.push({it, s, ans:pick.f.text, start:pick.f.start, opts:shuffle(opts)});
  });
  let i = 0; const sc = [];
  next();
  function next(){
    if(i>=qs.length) return sxResult('sgap', Math.round(sc.filter(Boolean).length/Math.max(1,sc.length)*100), sc.length, qs.length, sxGap);
    const q = qs[i]; const box = document.getElementById('sxBox');
    const gapped = escHtml(q.s.slice(0,q.start)) + '<span class="sx-gap">_____</span>' + escHtml(q.s.slice(q.start+q.ans.length));
    box.innerHTML = `<div class="st-top"><span class="st-count">Câu ${i+1}/${qs.length}</span>${sxProgHtml(sc.length, qs.length, sxPct(sc))}<button class="st-stop" id="sxStop">Dừng</button></div>
      ${sxData(q.it)}<p class="sx-sent">${gapped}</p>
      <div class="sx-opts">${q.opts.map(o=>`<button class="sx-opt" data-o="${escHtml(o)}">${escHtml(o)}</button>`).join('')}</div><div id="sxRes"></div>`;
    document.getElementById('sxStop').onclick = ()=>{ qs.length = i; next(); };
    box.querySelectorAll('.sx-opt').forEach(b=> b.onclick = ()=>{
      const ok = b.dataset.o.toLowerCase()===q.ans.toLowerCase();
      sc.push(ok); sfx(ok?'good':'bad'); sxLive('sgap', sc, qs.length);
      box.querySelectorAll('.sx-opt').forEach(x=>{ x.disabled = true; if(x.dataset.o.toLowerCase()===q.ans.toLowerCase()) x.classList.add('ok'); else if(x===b) x.classList.add('no'); });
      document.getElementById('sxRes').innerHTML = `<div class="ar-answer"><div class="st-model">${escHtml(q.s)} ${sayBtn(q.s,'')}</div></div>
        <div class="ar-row" style="margin-top:8px"><button class="ar-btn" id="sxNext">${i+1>=qs.length?'Xem kết quả':'Câu tiếp theo →'}</button></div>`;
      document.getElementById('sxNext').onclick = ()=>{ i++; next(); };
    });
  }
}

/* ---------- 3. Đúng hay sai? (game tính giờ) ---------- */
function sxArticle(t){
  return t.replace(/\b([Aa])n? (?=([A-Za-z]+))/g, (m, a, w)=> (/^[aeiou]/i.test(w) && !/^(one|uni|use|eu)/i.test(w) ? a+'n ' : a+' '));
}
function sxCorrupt(s, it){
  // 1) đổi từ xu hướng / so sánh sang nghĩa ngược
  const opts = [];
  SWAP_PAIRS.forEach(([a,b])=>{
    [[a,b],[b,a]].forEach(([x,y])=>{ const f = sxFindIn(s,x); if(f) opts.push({how:`“${f.text}” phải là đúng, câu sai dùng “${y}”`, out: sxArticle(s.slice(0,f.start) + (f.text[0]===f.text[0].toUpperCase() ? y[0].toUpperCase()+y.slice(1) : y) + s.slice(f.start+f.text.length))}); });
  });
  // 2) tráo hai số liệu trong câu
  const nums = [...s.matchAll(/\d+(?:[.,]\d+)*%?/g)].filter(m=> !/^(19|20)\d\d$/.test(m[0]));
  if(nums.length>=2 && nums[0][0]!==nums[1][0]){
    const [a,b] = nums; opts.push({how:'Hai số liệu bị tráo chỗ cho nhau', out: s.slice(0,a.index) + b[0] + s.slice(a.index+a[0].length, b.index) + a[0] + s.slice(b.index+b[0].length)});
  }
  // 3) tráo hai năm
  const yrs = [...s.matchAll(/\b(19|20)\d\d\b/g)];
  if(yrs.length>=2 && yrs[0][0]!==yrs[1][0]){
    const [a,b] = yrs; opts.push({how:'Hai mốc năm bị đảo ngược', out: s.slice(0,a.index) + b[0] + s.slice(a.index+4, b.index) + a[0] + s.slice(b.index+4)});
  }
  return opts.length ? opts[Math.floor(Math.random()*opts.length)] : null;
}
function sxTrueFalse(){
  const area = document.getElementById('sxArea'); if(!area) return;
  area.innerHTML = sxHero('struefalse', 'Mỗi câu có <b>20 giây</b>: nhìn số liệu và hình và bấm <b>ĐÚNG</b> nếu câu mô tả đúng, <b>SAI</b> nếu câu bị sai (sai xu hướng, sai so sánh, tráo số liệu…). Trả lời nhanh để được thêm điểm!');
  const qs = [];
  sxItems().forEach(it=>{
    const s = it.models[0]; const bad = it.bad ? {out:it.bad[0], how:it.bad[1]} : sxCorrupt(s, it);
    if(bad && Math.random()<0.55) qs.push({it, s:bad.out, truth:false, right:s, how:bad.how});
    else qs.push({it, s, truth:true, right:s});
  });
  shuffle(qs);
  let i = 0, score = 0, streak = 0; const sc = []; let timer = null;
  next();
  function next(){
    clearInterval(timer);
    if(i>=qs.length) return sxResult('struefalse', Math.round(sc.filter(Boolean).length/Math.max(1,sc.length)*100), sc.length, qs.length, sxTrueFalse);
    const q = qs[i]; const box = document.getElementById('sxBox'); if(!box) return;
    const T = 20; let left = T;
    box.innerHTML = `<div class="st-top"><span class="st-count">Câu ${i+1}/${qs.length}</span>${sxProgHtml(sc.length, qs.length, sxPct(sc))}<span class="sx-score">⭐ ${score} · 🔥 ${streak}</span><button class="st-stop" id="sxStop">Dừng</button></div>
      <div class="sx-timer"><i id="sxBar" style="width:100%"></i></div>
      ${sxData(q.it)}<p class="sx-sent big">${escHtml(q.s)}</p>
      <div class="sx-tf"><button class="sx-true" id="sxT">✅ ĐÚNG</button><button class="sx-false" id="sxF">❌ SAI</button></div><div id="sxRes"></div>`;
    document.getElementById('sxStop').onclick = ()=>{ clearInterval(timer); qs.length = i; next(); };
    document.getElementById('sxT').onclick = ()=> answer(true);
    document.getElementById('sxF').onclick = ()=> answer(false);
    timer = setInterval(()=>{ left -= 0.1; const bar = document.getElementById('sxBar'); if(!bar){ clearInterval(timer); return; } bar.style.width = Math.max(0,left/T*100)+'%'; sfxTick(left); if(left<=0) answer(null); }, 100);
    function answer(v){
      clearInterval(timer);
      const ok = v===q.truth; sc.push(ok); sxLive('struefalse', sc, qs.length);
      if(ok){ streak++; score += 10 + Math.round(left) + (streak>=3?5:0); sfx('good'); } else { streak = 0; sfx('bad'); }
      document.getElementById('sxT').disabled = document.getElementById('sxF').disabled = true;
      document.getElementById('sxRes').innerHTML = `<div class="ar-answer"><div class="d-score">${v===null?'⏰ Hết giờ!':ok?'🎉 Chính xác!':'💪 Chưa đúng!'} Câu này ${q.truth?'<b>ĐÚNG</b>':'<b>SAI</b>'}.</div>
        ${q.truth?'':`<p class="st-note">${escHtml(q.how)}. Câu đúng:</p>`}<div class="st-model">${escHtml(q.right)} ${sayBtn(q.right,'')}</div></div>
        <div class="ar-row" style="margin-top:8px"><button class="ar-btn" id="sxNext">${i+1>=qs.length?'Xem kết quả':'Câu tiếp theo →'}</button></div>`;
      document.getElementById('sxNext').onclick = ()=>{ i++; next(); };
    }
  }
}

/* ---------- 4. Nối nửa câu ---------- */
function sxSplit(s){
  const w = s.split(/\s+/); if(w.length<6) return null;
  const marks = [' while ',' whereas ',', followed by',', which ',' from ',' compared to ',' than ',', but ',', and ',' before ',' after '];
  let best = null;
  marks.forEach(m=>{ const k = s.indexOf(m); if(k>s.length*0.25 && k<s.length*0.75){ const d = Math.abs(k - s.length/2); if(!best || d<best.d) best = {k:(m[0]===','?k+1:k), d}; } });
  let k = best ? best.k : s.indexOf(' ', Math.floor(s.length/2));
  if(k<0) return null;
  return [s.slice(0,k).trim(), s.slice(k).trim()];
}
function sxMatch(){
  const area = document.getElementById('sxArea'); if(!area) return;
  area.innerHTML = sxHero('smatch', 'Bấm một nửa đầu (bên trái), rồi bấm nửa sau phù hợp (bên phải). Dựa vào số liệu và ngữ pháp để ghép cho đúng. Mỗi vòng 4 câu.');
  const pairs = shuffle(sxItems().map(it=>{ const sp = sxSplit(it.models[0]); return sp ? {it, a:sp[0], b:sp[1], s:it.models[0]} : null; }).filter(Boolean));
  const rounds = []; for(let k=0;k<pairs.length;k+=4) rounds.push(pairs.slice(k,k+4));
  if(rounds.length>1 && rounds[rounds.length-1].length<2) rounds[rounds.length-2].push(...rounds.pop());
  let r = 0, right = 0, tried = 0;
  next();
  function next(){
    if(r>=rounds.length) return sxResult('smatch', Math.round(right/Math.max(1,tried)*100), tried, pairs.length, sxMatch);
    const R = rounds[r]; const L = shuffle(R.slice()); const Rt = shuffle(R.slice());
    let sel = null; const done = new Set(); const firstTry = new Set();
    const box = document.getElementById('sxBox');
    box.innerHTML = `<div class="st-top"><span class="st-count">Vòng ${r+1}/${rounds.length} · ${pairs.length} câu</span>${sxProgHtml(tried, pairs.length, tried ? Math.round(right/tried*100) : 0)}<button class="st-stop" id="sxStop">Dừng</button></div>
      <div class="sx-match"><div class="sx-col" id="sxL">${L.map((p,j)=>`<button class="sx-half" data-l="${j}">${escHtml(p.a)} …</button>`).join('')}</div>
      <div class="sx-col" id="sxR">${Rt.map((p,j)=>`<button class="sx-half" data-r="${j}">… ${escHtml(p.b)}</button>`).join('')}</div></div><div id="sxRes"></div>`;
    document.getElementById('sxStop').onclick = ()=>{ rounds.length = r; next(); };
    box.querySelectorAll('[data-l]').forEach(b=> b.onclick = ()=>{ if(done.has(L[+b.dataset.l])) return; box.querySelectorAll('[data-l]').forEach(x=>x.classList.remove('sel')); b.classList.add('sel'); sel = L[+b.dataset.l]; });
    box.querySelectorAll('[data-r]').forEach(b=> b.onclick = ()=>{
      const p = Rt[+b.dataset.r]; if(!sel || done.has(p)) return;
      const ok = p===sel;
      if(!firstTry.has(sel)){ firstTry.add(sel); tried++; if(ok) right++; sxStore(state.currentTopic, 'smatch', Math.round(right/tried*100), tried, pairs.length, false); }
      if(ok){
        done.add(p); sfx('good');
        b.classList.add('ok'); box.querySelector(`[data-l="${L.indexOf(sel)}"]`).classList.add('ok');
        b.disabled = true; box.querySelector(`[data-l="${L.indexOf(sel)}"]`).disabled = true; sel = null;
        if(done.size===R.length){
          document.getElementById('sxRes').innerHTML = `<div class="ar-answer">${R.map(p=>`<div class="st-model">${escHtml(p.s)} ${sayBtn(p.s,'')}</div>`).join('')}</div>
            <div class="ar-row" style="margin-top:8px"><button class="ar-btn" id="sxNext">${r+1>=rounds.length?'Xem kết quả':'Vòng tiếp theo →'}</button></div>`;
          document.getElementById('sxNext').onclick = ()=>{ r++; next(); };
        }
      } else { sfx('bad'); b.classList.add('no'); setTimeout(()=> b.classList.remove('no'), 500); }
    });
  }
}

const WC_COLORS = ['#257de0','#f47230','#00b894','#f2a600','#ee7fac','#008a17','#6a4ce2','#ec4647'];
const WC_K = v => v>=1e6 ? (v/1e6).toLocaleString('en-GB',{maximumFractionDigits:1})+'m' : v>=1000 ? Math.round(v/1000).toLocaleString('en-GB')+'k' : String(v);

/* ---------- dữ liệu vẽ lại từ số liệu của từng bài ---------- */
const WC_LANG = (ch, gr, it, ar) => ({type:'line', title:'First languages in Australia, 1986–2011', ylab:'number of people', fmt:'k',
  x:['1986','1991','1996','2001','2006','2011'],
  series:[{n:'Chinese',v:ch},{n:'Arabic',v:ar},{n:'Italian',v:it},{n:'Greek',v:gr}], approx:true});
const WC_TEACOFFEE = {type:'bar', title:'Tea and coffee imports (tonnes)', fmt:'k', cats:['UK','Germany','Canada','US'],
  series:[{n:'Tea',v:[80000,41000,20000,21000]},{n:'Coffee',v:[30000,50000,39000,40000]}]};
const WC_SPORT_F = bb => ({type:'bar', title:'Females aged 16–25: watching vs playing sport, 2010 (%)', fmt:'%',
  cats:['Tennis','Basketball','Gymnastics','Golf','Horse riding & racing','Badminton'],
  series:[{n:'Watching',v:[60,bb,20,10,5,4]},{n:'Participating',v:[30,50,8,30,2,12]}]});
const WC_LANGPROF = {type:'bar', title:'Students proficient in a foreign language (%)', fmt:'%',
  cats:['China','Romania','Thailand','India','Russia','Vietnam'],
  series:[{n:'Females',v:[32,65,27,68,43,56]},{n:'Males',v:[17,42,32,56,35,39]}], approx:true};
const WC_NEWS = {type:'pie', title:'Ways of accessing news (%)', pies:[
  {t:'Canada', s:[['TV',40],['Online',36],['Print',14],['Radio',7],['Not specified',3]]},
  {t:'Australia', s:[['Online',52],['TV',37],['Print',7],['Radio',2],['Not specified',2]]}]};
const WC_WATER = {type:'pie', title:'Water use by sector in Sydney (%)', pies:[
  {t:'1997', s:[['Food industry',48],['Household',19],['Manufacturing',15],['Service industry',13],['Building industry',5]]},
  {t:'2007', s:[['Food industry',41],['Service industry',25],['Household',21],['Manufacturing',11],['Building industry',2]]}]};
const WC_SCOTLAND = {type:'line', title:'Tourists to Scotland visiting four attractions (%)', fmt:'%',
  x:['1980','1985','1990','1995','2000','2005','2010'],
  series:[{n:'Castle',v:[23,30,40,45,35,34,33]},{n:'Festival',v:[30,28,26,24,22,20,18]},{n:'Aquarium',v:[20,35,28,20,15,12,9]},{n:'Zoo',v:[10,12,9,15,11,15,20]}], approx:true};
const WC_FOOD = {type:'table', title:'Food eaten per person per week (grams)', head:['Food','1992','2002','2012'],
  rows:[['Vegetables','2,140','2,190','2,220'],['Meat','1,148','1,211','1,132'],['Wheat','837','920','977'],['Bean','532','546','590'],['Cheese','113','125','125']]};

const WC_CHARTS = {
  'Mục 3 – Ngôn ngữ thứ nhất ở Úc (line graph)': WC_LANG([100000,150000,205000,250000,300000,350000],[225000,215000,205000,195000,185000,175000],[150000,140000,130000,120000,105000,105000],[50000,70000,90000,110000,130000,150000]),
  'Mục 1 – Ví dụ: Tiếng mẹ đẻ ở Úc (line graph)': WC_LANG([110000,155000,205000,250000,300000,350000],[225000,215000,205000,197000,188000,180000],[150000,138000,126000,115000,103000,103000],[50000,70000,90000,110000,130000,150000]),
  'Ex 2.1 – Tiếng mẹ đẻ ở Úc (line graph)': WC_LANG([110000,155000,205000,250000,300000,350000],[225000,215000,205000,197000,188000,180000],[150000,138000,126000,115000,103000,103000],[50000,70000,90000,110000,130000,150000]),
  'Ex 1.2.1 – Người dùng tiếng mẹ đẻ ở Úc (line graph)': WC_LANG([110000,155000,205000,250000,300000,350000],[228000,218000,208000,198000,189000,180000],[150000,139000,128000,117000,107000,107000],[50000,70000,90000,110000,130000,150000]),
  'Ex 4.2 – Graph 1: Nhập khẩu trà & cà phê': WC_TEACOFFEE,
  'Ex 1.2 – Graph 1: Nhập khẩu trà & cà phê của 4 nước': WC_TEACOFFEE,
  'Ex 4.2 – Graph 2: Xuất khẩu kiwi của New Zealand (table)': {type:'table', title:'Value of kiwi fruit exports from New Zealand (NZ$)', head:['Country','2010','2011','2012'],
    rows:[['Japan','271.1 million','287.4 million','325.3 million'],['China','74.9 million','84.8 million','94.0 million'],['Mexico','6 million','2.4 million','3.3 million'],['Russia','–','–','≈ 2.4 million'],['Saudi Arabia','290,000','407,000','82,000']],
    note:'Ô “–”: bài không cho số liệu.'},
  'Mục 5.1 – Ví dụ: Nam & nữ chơi thể thao': {type:'bar', title:'Young males and females playing sports, 2000', fmt:'k', cats:['Football','Basketball','Swimming','Tennis'],
    series:[{n:'Males',v:[4500,3000,2500,1500]},{n:'Females',v:[1000,1500,3500,2000]}], demo:true},
  'Mục 5.1 – Ví dụ: Điện sản xuất từ ba nguồn': {type:'bar', title:'Electricity produced from three sources, 2010 (TWh)', fmt:'', cats:['Coal','Gas','Renewables'],
    series:[{n:'Electricity',v:[50,30,20]}], demo:true},
  'Mục 5.1 – Ví dụ: Nam & nữ chơi bóng đá': {type:'bar', title:'Men and women participating in soccer (%)', fmt:'%', cats:['Men','Women'],
    series:[{n:'Participants',v:[40,15]}], demo:true},
  'Ex 5 – Graph 1: Thiết bị xem TV của người 18–25 ở Canada (pie charts)': {type:'pie', title:'Devices used to watch TV, ages 18–25, Canada (%)', pies:[
    {t:'2009', s:[['Conventional TV',34],['Laptop',20],['Desktop computer',18],['Mobile phone',15],['Flat-screen TV',8],['Tablet',5]]},
    {t:'2019', s:[['Flat-screen TV',27],['Mobile phone',26],['Tablet',19],['Laptop',12],['Desktop computer',12],['Conventional TV',4]]}], approx:true},
  'Ex 5 – Graph 2: Học sinh giỏi ngoại ngữ (bar charts)': WC_LANGPROF,
  'Mục 1.2 – Học sinh thành thạo ngoại ngữ ở các nước (bar charts)': WC_LANGPROF,
  'Ex 5 – Graph 3: Chi tiêu ở một nước châu Âu (line graph)': {type:'line', title:'Spending in a European country (%)', fmt:'%', x:['1960','1970','1980','1990','2000'],
    series:[{n:'Food',v:[32,28,24,18,13]},{n:'Leisure',v:[20,18,16,14,12]},{n:'Clothing',v:[9,11,13,14,15]},{n:'Transport',v:[10,9,7,6,5]},{n:'Energy',v:[5,4,3,2,1]}], approx:true},
  'Graph 1 – Nữ 16-25 chơi/xem thể thao (bar chart)': WC_SPORT_F(56),
  'Mục 2 & Practice – Nữ 16-25 tuổi chơi và xem thể thao năm 2010 (bar chart)': WC_SPORT_F(55),
  'Graph 2 – Chi tiêu hàng tiêu dùng Pháp & Anh (bar chart)': {type:'bar', title:'Spending on consumer goods, 2010 (pounds)', fmt:'k', cats:['Cars','Computers','Books','Perfume','Cameras'],
    series:[{n:'France',v:[400000,380000,300000,200000,150000]},{n:'UK',v:[455000,350000,410000,140000,360000]}]},
  'Graph 3 – Cách tiếp cận tin tức Canada & Úc (pie charts)': WC_NEWS,
  'Mục 1.1, Ex 1.2 & Mục 3 – Cách tiếp cận tin tức ở Canada và Úc (pie charts)': WC_NEWS,
  'Ex 1.1 – Chi tiêu hộ gia đình ở Nhật Bản và Malaysia 2010 (pie charts)': {type:'pie', title:'Average household spending, 2010 (%)', pies:[
    {t:'Japan', s:[['Other goods & services',29],['Food',24],['Housing',21],['Transport',20],['Health care',6]]},
    {t:'Malaysia', s:[['Housing',34],['Food',27],['Other goods & services',26],['Transport',10],['Health care',3]]}]},
  'Ex 1 – Graph 1: Du khách đến các điểm tham quan ở Scotland (line graph)': WC_SCOTLAND,
  'Ex 1 – Graph 2: Sản lượng cà phê của 4 nước (bar chart)': {type:'bar', title:'Coffee production (million tonnes)', fmt:'', cats:['1990','1995','2000','2005','2010'],
    series:[{n:'Brazil',v:[0.7,1.0,1.5,1.7,1.9]},{n:'Colombia',v:[0.6,0.5,0.45,0.4,0.3]},{n:'Indonesia',v:[0.2,0.2,0.3,0.35,0.4]},{n:'Vietnam',v:[0.1,0.15,0.2,0.25,0.3]}], approx:true},
  'Ex 1 – Graph 3: Lượng nước dùng theo ngành ở Sydney (pie charts)': WC_WATER,
  'Ex 3.2 – Lượng nước dùng theo ngành ở Sydney (pie charts)': WC_WATER,
  'Ex 1 – Graph 4: Tiêu thụ thực phẩm mỗi tuần ở một nước châu Âu (table)': WC_FOOD,
  'Mục 1–2 – Sản xuất giấy, bột gỗ & gỗ xẻ ở Anh (line graph)': {type:'line', title:'Production of paper, wood pulp and sawn-wood in the UK (million tonnes)', fmt:'', x:['1980','1990','2000'],
    series:[{n:'Paper & packaging',v:[230,250,350]},{n:'Sawn-wood',v:[200,150,130]},{n:'Wood pulp',v:[170,150,160]}]},
  'Mục 1.1 – Ví dụ 2: Phương tiện đến trường đại học (pie charts)': {type:'pie', title:'Transport used to travel to a university (%)', pies:[
    {t:'2004', s:[['Car',51],['Bus',33],['Bicycle',9],['Walking',4],['Train',3]]},
    {t:'2009', s:[['Bus',46],['Car',28],['Bicycle',16],['Walking',6],['Train',4]]}]},
  'Ex 1.2.2 & 2.2 – Sinh viên đăng ký các ngành ở trường cao đẳng (table)': {type:'table', title:'Students enrolled in each subject', head:['Subject','2005','2010','2015'],
    rows:[['Engineering','720','870','972'],['IT','712','845','940'],['Health','928','870','708'],['Art','900','910','905'],['Fashion','804','789','770'],['Law','652','620','730']]},
  'Ex 2.1 Graph 1 & Ex 2.3 – Năng lượng tái tạo ở 4 nước (bar chart)': {type:'bar', title:'Renewable energy as a share of total energy supply (%)', fmt:'%', cats:['1997','2000','2010'],
    series:[{n:'Iceland',v:[45,59,69]},{n:'Turkey',v:[37,40,32]},{n:'Australia',v:[8.5,7,4.5]},{n:'Sweden',v:[5.5,7,8.5]}], approx:true},
  'Ex 2.1 – Graph 2: Doanh số âm nhạc theo hình thức (line graph)': {type:'line', title:'Share of total music sales by method (%)', fmt:'%', x:['2011','2012','2013','2014','2015','2016','2017','2018'],
    series:[{n:'CDs',v:[55,52,48,44,40,35,30,25]},{n:'Downloads',v:[35,38,41,43,40,37,33,30]},{n:'Streams',v:[5,8,11,15,20,27,35,42]}], approx:true},
  'Ex 3 – Xuất khẩu của Úc sang 4 nước (line graph)': {type:'line', title:'Australian exports to four countries (% of total)', fmt:'%', x:['1990','1995','2000','2005','2010','2012'],
    series:[{n:'China',v:[2,3,5,11,25,28]},{n:'Japan',v:[26,24,20,19,18,17]},{n:'US',v:[11,8,11,8,5,7]},{n:'India',v:[1,1,1,4,7,5]}], approx:true},
  'Mục 1 – Ví dụ: Doanh số online các ngành bán lẻ ở New Zealand 2003 & 2013 (pie)': {type:'pie', title:'Online sales by retail sector, New Zealand (%)', pies:[
    {t:'2003', s:[['Travel',36],['Clothes',24],['Film / music',21],['Books',19]]},
    {t:'2013', s:[['Film / music',33],['Travel',29],['Books',22],['Clothes',16]]}]},
  'Ex 1 – Chi phí của hiệu sách cũ ở Scotland, tháng 1 & tháng 12/2018 (table)': {type:'table', title:'Expenses of a used bookstore in Scotland, 2018 ($)', head:['Expense','January','December'],
    rows:[['Rent','3,222','4,909'],['Utilities','455','265'],['Marketing','263','355'],['Wages & benefits','260','226'],['Professional fees','51','132'],['Equipment','53','43'],['Maintenance','10','42'],['Other','444','599'],['Total','4,758','6,571']]},
  'Ex 2 – Lý do sinh viên chọn học tại một trường đại học ở Anh 1987 & 2007 (pie)': {type:'pie', title:'Main reasons for choosing a UK university (%)', pies:[
    {t:'1987', s:[['Suitable degree courses',35],['Quality of resources',21],['Sports & social activities',19],['Quality of teaching',15],['Close to parental home',10]]},
    {t:'2007', s:[['Suitable degree courses',37],['Close to parental home',22],['Quality of resources',17],['Quality of teaching',8],['Sports & social activities',6],['(không có số liệu)',10]]}]}
};
function wcSpecFor(it){
  if(it.img) return null;
  const g = (it.src||it.graph)||'';
  if(/Scotland & thực phẩm/.test(g)) return /Scotland|du khách|castle|lâu đài/i.test(it.task||'') ? WC_SCOTLAND : WC_FOOD;
  return WC_CHARTS[g] || null;
}

/* ---------- vẽ ---------- */
function wcFmt(v, f){ if(f==='%') return v+'%'; if(f==='k') return WC_K(v); return String(v); }
function wcNice(max){ const p = Math.pow(10, Math.floor(Math.log10(max||1))); const m = max/p; const s = m<=1?1:m<=2?2:m<=5?5:10; return s*p; }
function wcTicks(max){ const top = wcNice(max*1.08); const step = wcNice(top/5)/ (wcNice(top/5)*5>top*1.5 ? 2 : 1); const t=[]; for(let v=0; v<=top+1e-9; v+=step) t.push(+v.toFixed(6)); return {top:t[t.length-1], t}; }
function wcLegend(names){ return `<div class="wc-legend">${names.map((n,i)=>`<span><i style="background:${WC_COLORS[i%8]}"></i>${escHtml(n)}</span>`).join('')}</div>`; }
function wcLine(s){
  const W=620,H=290,L=58,R=128,T=16,B=34, all=s.series.flatMap(x=>x.v), {top,t}=wcTicks(Math.max(...all));
  const X = i => L + i*(W-L-R)/Math.max(1,s.x.length-1), Y = v => T + (H-T-B)*(1 - v/top);
  let g = t.map(v=>`<line x1="${L}" x2="${W-R}" y1="${Y(v)}" y2="${Y(v)}" class="wc-grid"/><text x="${L-6}" y="${Y(v)+4}" class="wc-ax" text-anchor="end">${wcFmt(v,s.fmt)}</text>`).join('');
  g += s.x.map((x,i)=>`<text x="${X(i)}" y="${H-12}" class="wc-ax" text-anchor="middle">${escHtml(x)}</text>`).join('');
  const ends = s.series.map((se,k)=>({k, y:Y(se.v[se.v.length-1])})).sort((a,b)=>a.y-b.y);
  for(let i=1;i<ends.length;i++) if(ends[i].y-ends[i-1].y<14) ends[i].y = ends[i-1].y+14;
  s.series.forEach((se,k)=>{
    const c = WC_COLORS[k%8];
    g += `<polyline fill="none" stroke="${c}" stroke-width="2.2" stroke-linejoin="round" points="${se.v.map((v,i)=>X(i)+','+Y(v)).join(' ')}"/>`;
    g += se.v.map((v,i)=>`<circle cx="${X(i)}" cy="${Y(v)}" r="4.5" fill="${c}" stroke="#fff" stroke-width="2"><title>${escHtml(se.n)} · ${escHtml(s.x[i])}: ${wcFmt(v,s.fmt)}</title></circle>`).join('');
    const ey = ends.find(e=>e.k===k).y;
    g += `<text x="${W-R+8}" y="${ey+4}" class="wc-lab">${escHtml(se.n.length>16 ? se.n.replace(/ & .*/,' &…') : se.n)}</text>`;
  });
  return `<svg viewBox="0 0 ${W} ${H}" class="wc-svg" role="img" aria-label="${escHtml(s.title)}">${g}</svg>${s.series.length>1?wcLegend(s.series.map(x=>x.n)):''}`;
}
function wcBar(s){
  const W=600,H=290,L=58,R=12,T=18,B=44, all=s.series.flatMap(x=>x.v), {top,t}=wcTicks(Math.max(...all));
  const Y = v => T + (H-T-B)*(1 - v/top), gw = (W-L-R)/s.cats.length, n = s.series.length;
  const bw = Math.min(34, (gw*0.78 - (n-1)*2)/n);
  let g = t.map(v=>`<line x1="${L}" x2="${W-R}" y1="${Y(v)}" y2="${Y(v)}" class="wc-grid"/><text x="${L-6}" y="${Y(v)+4}" class="wc-ax" text-anchor="end">${wcFmt(v,s.fmt)}</text>`).join('');
  s.cats.forEach((c,ci)=>{
    const x0 = L + ci*gw + (gw - (n*bw + (n-1)*2))/2;
    s.series.forEach((se,k)=>{
      const v = se.v[ci], x = x0 + k*(bw+2), y = Y(v), h = Y(0)-y, r = Math.min(4, h/2, bw/2);
      g += `<path d="M${x},${Y(0)} V${y+r} Q${x},${y} ${x+r},${y} H${x+bw-r} Q${x+bw},${y} ${x+bw},${y+r} V${Y(0)} Z" fill="${WC_COLORS[k%8]}"><title>${escHtml(se.n)} · ${escHtml(c)}: ${wcFmt(v,s.fmt)}</title></path>`;
      if(n*s.cats.length<=12) g += `<text x="${x+bw/2}" y="${y-4}" class="wc-val" text-anchor="middle">${wcFmt(v,s.fmt)}</text>`;
    });
    const lab = c.length>12 ? c.replace(/ & /,' &\n').split('\n') : [c];
    g += lab.map((l,li)=>`<text x="${L+ci*gw+gw/2}" y="${H-26+li*13}" class="wc-ax" text-anchor="middle">${escHtml(l)}</text>`).join('');
  });
  g += `<line x1="${L}" x2="${W-R}" y1="${Y(0)}" y2="${Y(0)}" class="wc-base"/>`;
  return `<svg viewBox="0 0 ${W} ${H}" class="wc-svg" role="img" aria-label="${escHtml(s.title)}">${g}</svg>${n>1?wcLegend(s.series.map(x=>x.n)):''}`;
}
function wcPie(s){
  const names = []; s.pies.forEach(p=>p.s.forEach(([n])=>{ if(!names.includes(n)) names.push(n); }));
  const col = n => n.startsWith('(') ? '#c9ced6' : WC_COLORS[names.filter(x=>!x.startsWith('(')).indexOf(n)%8];
  const one = p => {
    const tot = p.s.reduce((a,b)=>a+b[1],0); let a0 = -Math.PI/2, g = '';
    const cx=110, cy=110, r=96;
    p.s.forEach(([n,v])=>{
      const a1 = a0 + v/tot*2*Math.PI, big = a1-a0>Math.PI?1:0;
      g += `<path d="M${cx},${cy} L${cx+r*Math.cos(a0)},${cy+r*Math.sin(a0)} A${r},${r} 0 ${big} 1 ${cx+r*Math.cos(a1)},${cy+r*Math.sin(a1)} Z" fill="${col(n)}" stroke="#fff" stroke-width="2"><title>${escHtml(n)}: ${v}%</title></path>`;
      if(v>=6){ const am=(a0+a1)/2; g += `<text x="${cx+r*0.64*Math.cos(am)}" y="${cy+r*0.64*Math.sin(am)+4}" class="wc-pv" text-anchor="middle">${v}%</text>`; }
      a0 = a1;
    });
    return `<figure class="wc-pie"><svg viewBox="0 0 220 220" class="wc-svg" role="img" aria-label="${escHtml(p.t)}">${g}</svg><figcaption>${escHtml(p.t)}</figcaption>
      <ul class="wc-plist">${p.s.map(([n,v])=>`<li><i style="background:${col(n)}"></i>${escHtml(n)} <b>${v}%</b></li>`).join('')}</ul></figure>`;
  };
  return `<div class="wc-pies">${s.pies.map(one).join('')}</div>`;
}
function wcTable(s){
  return `<table class="wc-tbl"><thead><tr>${s.head.map(h=>`<th>${escHtml(h)}</th>`).join('')}</tr></thead><tbody>${s.rows.map(r=>`<tr>${r.map((c,i)=>i?`<td>${escHtml(c)}</td>`:`<th>${escHtml(c)}</th>`).join('')}</tr>`).join('')}</tbody></table>`;
}
function wChartHtml(it){
  if(it.img) return `<details class="wc-box" open><summary>🖼️ Hình của bài <span>${escHtml(it.graph)}</span></summary><div class="wc-imgs">${it.img.map(k=>`<img src="img/${k}.webp" alt="${escHtml(it.graph)}" loading="lazy">`).join('')}</div></details>`;
  const s = wcSpecFor(it); if(!s) return '';
  const body = s.type==='line' ? wcLine(s) : s.type==='bar' ? wcBar(s) : s.type==='pie' ? wcPie(s) : wcTable(s);
  const note = s.demo ? 'Biểu đồ minh họa: bài chỉ luyện câu mở bài nên số liệu là giả định.'
    : s.approx ? 'Vẽ lại từ số liệu của bài; các điểm không có trong đề là ước lượng.' : (s.note||'');
  return `<details class="wc-box" open><summary>📊 Biểu đồ <span>${escHtml(s.title)}</span></summary>${body}${note?`<p class="wc-note">${escHtml(note)}</p>`:''}</details>`;
}
(function(){
  const css = `.wc-box{background:#fff;border:1.5px solid #E4E8EE;border-radius:14px;padding:10px 14px;margin:8px 0;}
  .wc-imgs{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin-top:8px}.wc-imgs img{max-width:100%;max-height:340px;flex:0 1 auto;border-radius:10px;border:1px solid #E4E8EE}
  .wc-box summary{cursor:pointer;font-weight:700;font-size:13px;color:#7a8696;letter-spacing:.04em;text-transform:uppercase;}
  .wc-box summary span{display:block;text-transform:none;letter-spacing:0;color:#22304A;font-size:15px;margin-top:2px;}
  .wc-svg{width:100%;height:auto;display:block;margin-top:6px;font-family:inherit;}
  .wc-grid{stroke:#EEF1F5;stroke-width:1}.wc-base{stroke:#9aa5b4;stroke-width:1}
  .wc-ax{font-size:11px;fill:#6b7787}.wc-val{font-size:10.5px;fill:#33404f;font-weight:600}
  .wc-lab{font-size:12px;fill:#22304A;font-weight:600}.wc-pv{font-size:12px;fill:#fff;font-weight:700;paint-order:stroke;stroke:rgba(0,0,0,.35);stroke-width:2px}
  .wc-legend{display:flex;flex-wrap:wrap;gap:6px 14px;font-size:13px;color:#33404f;margin-top:4px}
  .wc-legend i,.wc-plist i{display:inline-block;width:11px;height:11px;border-radius:3px;margin-right:5px;vertical-align:-1px}
  .wc-pies{display:flex;flex-wrap:wrap;gap:14px;justify-content:center}.wc-pie{margin:0;flex:1 1 220px;max-width:300px}
  .wc-pie .wc-svg{max-width:200px;margin:0 auto}.wc-pie figcaption{text-align:center;font-weight:700;color:#22304A;margin:2px 0 4px}
  .wc-plist{list-style:none;padding:0;margin:0;font-size:13px;color:#33404f}.wc-plist li{margin:2px 0}.wc-plist b{float:right}
  .wc-tbl{border-collapse:collapse;width:100%;font-size:14px;margin-top:6px}.wc-tbl th,.wc-tbl td{border:1px solid #E4E8EE;padding:5px 8px;text-align:right}
  .wc-tbl thead th{background:#F6F8FB;color:#33404f}.wc-tbl tbody th{text-align:left;font-weight:600;color:#22304A}
  .wc-note{font-size:12px;color:#8a94a3;margin:6px 0 0;font-style:italic}
  .wg-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:8px;margin:8px 0}
  .wg-card{background:#F6F8FB;border-radius:12px;padding:8px 10px}.wg-card b{display:block;font-size:12px;color:#7a8696;text-transform:uppercase;letter-spacing:.05em}
  .wg-card .wg-sc{font-size:22px;font-weight:800;color:#22304A}.wg-sec{margin:8px 0 2px;font-weight:700;color:#22304A}
  .wg-list{margin:2px 0 6px;padding-left:20px;font-size:14px}.wg-list li{margin:2px 0}.wg-list .bad{color:#b4401f}.wg-list .good{color:#2c7a3f}
  .wg-fix{font-family:inherit;background:#FFF3E8;border-radius:6px;padding:0 4px}`;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
})();

/* ---------- gắn biểu đồ vào các bài luyện câu ---------- */
(function(){
  if(typeof sentItem==='function'){
    const _si = sentItem;
    sentItem = function(){
      _si.apply(this, arguments);
      const S = SENT; if(!S || S.i >= S.items.length) return;
      const task = document.querySelector('#sentBox .st-task');
      if(task) task.insertAdjacentHTML('afterend', wChartHtml(S.items[S.i]));
    };
  }
  if(typeof sxData==='function'){
    const _sd = sxData;
    sxData = function(it){ return _sd(it) + wChartHtml(it); };
  }
})();

/* ---------- chấm Ngữ pháp · Từ vựng · Mẫu câu ---------- */
const WG_MISSPELL = {dramaticly:'dramatically',dramaticaly:'dramatically',significently:'significantly',signifcantly:'significantly',gradualy:'gradually',steadyly:'steadily',
  steadly:'steadily',sharpely:'sharply',slighty:'slightly',slightely:'slightly',approximatly:'approximately',aproximately:'approximately',wheras:'whereas',
  percentange:'percentage',precentage:'percentage',propotion:'proportion',porportion:'proportion',decreace:'decrease',increace:'increase',fluctate:'fluctuate',
  fluctated:'fluctuated',flucuated:'fluctuated',illustates:'illustrates',ilustrates:'illustrates',comparision:'comparison',goverment:'government',
  rised:'rose',falled:'fell',growed:'grew',sumary:'summary',overal:'overall',untill:'until',lenght:'length',hight:'height',
  higest:'highest',lowerst:'lowest',betweeen:'between',popuation:'population',consumtion:'consumption',expenditur:'expenditure'};
const WG_ACAD = ['rose','increased','grew','climbed','soared','surged','rocketed','fell','declined','decreased','dropped','dipped','plummeted','plunged',
  'peaked','fluctuated','remained stable','remained unchanged','levelled off','leveled off','stabilised','stabilized','doubled','tripled','halved',
  'accounted for','made up','constituted','comprised','witnessed','saw','experienced','reached','hit a peak','hit a low',
  'sharply','dramatically','significantly','considerably','substantially','markedly','slightly','marginally','gradually','steadily','moderately','rapidly',
  'a sharp','a dramatic','a significant','a slight','a gradual','a steady','an upward trend','a downward trend','upward trend','downward trend',
  'proportion','percentage','share','figure','figures','majority','minority','respectively','approximately','roughly','just over','just under','nearly','almost',
  'while','whereas','in contrast','by contrast','compared with','compared to','followed by','the opposite was true','similarly','overall','it is clear that',
  'twice as','three times','times as','one fifth','one third','a quarter','half of','two thirds','the highest','the lowest','the largest','the smallest',
  'illustrates','depicts','compares','presents','gives information about','provides information about','the number of','the amount of','how many','how much'];
const WG_INFORMAL = [['went up','rose / increased'],['go up','rise / increase'],['goes up','rises / increases'],['going up','rising'],['went down','fell / declined'],
  ['go down','fall / decline'],['goes down','falls / declines'],['going down','falling'],['a lot of','a large number of / a significant amount of'],['lots of','many / a large number of'],
  ['big','large / significant'],['very high','considerably high / substantial'],['got','reached / became'],['kind of','type of'],['stuff','items / goods'],
  ['huge','substantial / considerable'],['bad','low'],['about the same','similar'],['and so on','etc. (tránh dùng trong Writing)'],['things','items / categories']];
function wgEsc(s){ return s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'); }
function wgGrade(txt, it){
  const raw = txt.trim(), low = sentNorm(raw), words = low.match(/[a-z][a-z'-]*/g) || [];
  const gram = [], vgood = [], vbad = [], pat = [];
  /* --- ngữ pháp --- */
  if(!/^[A-Z0-9“"(]/.test(raw)) gram.push(['Viết hoa chữ cái đầu câu.', raw.slice(0,1)]);
  if(!/[.!?]["”)]?$/.test(raw)) gram.push(['Kết thúc câu bằng dấu chấm.', '']);
  if(/\s[,.;:]/.test(raw)) gram.push(['Không để dấu cách trước dấu phẩy / dấu chấm.', '']);
  if(/\s{2,}/.test(raw)) gram.push(['Thừa dấu cách giữa các từ.', '']);
  words.forEach(w=>{ if(WG_MISSPELL[w]) gram.push([`Sai chính tả / sai dạng từ: “${w}” → “${WG_MISSPELL[w]}”.`, w]); });
  const yrs = (raw.match(/\b(1[89]\d\d|20[01]\d)\b/g)||[]);
  const isIntro = it.type==='intro' || it.type==='tense' || !!it.img;
  if(yrs.length && !isIntro){
    const pres = low.match(/\b(rises|rise|increases|increase|grows|grow|falls|fall|decreases|decrease|declines|decline|drops|drop|remains|remain|reaches|reach|peaks|peak|fluctuates|fluctuate|accounts for|makes up|is|are|has|have)\b/g)||[];
    const real = pres.filter(p=> !new RegExp('\\b(a|an|the|its|their|this|that)\\s+([a-z]+\\s+){0,3}'+wgEsc(p)+'\\b').test(low)
      && !new RegExp('\\b(to|will|would|can|could|did|does|do|not)\\s+'+wgEsc(p)+'\\b').test(low)
      && !(/^(is|are|has|have)$/.test(p) && /\bit is clear\b|\bit is evident\b|\bthere (is|are)\b/.test(low) && pres.length===1));
    if(real.length) gram.push([`Số liệu ở năm quá khứ (${yrs[0]}) → dùng thì quá khứ: “${real[0]}” → ${({rise:'rose',rises:'rose',increase:'increased',increases:'increased',grow:'grew',grows:'grew',fall:'fell',falls:'fell',decrease:'decreased',decreases:'decreased',decline:'declined',declines:'declined',drop:'dropped',drops:'dropped',remain:'remained',remains:'remained',reach:'reached',reaches:'reached',peak:'peaked',peaks:'peaked',fluctuate:'fluctuated',fluctuates:'fluctuated','accounts for':'accounted for','makes up':'made up',is:'was',are:'were',has:'had',have:'had'})[real[0]]||'quá khứ'}.`, real[0]]);
  }
  if(/\bbetween\s+(?:(?! and )[^,.]){1,30}?\s+to\s+/.test(low) && !/\bfrom\b/.test(low.split('between')[0].slice(-10))) gram.push(['Cấu trúc đúng: “between X and Y” hoặc “from X to Y” (không dùng “between … to”).','between']);
  if(/\bfrom\s+[a-z$]*\s?\d[\d.,%]*\s*(million|thousand|tonnes|%)?\s+and\s+\d/.test(low)) gram.push(['Dùng “from X to Y”, không dùng “from X and Y”.','from']);
  if(/\b(increas\w*|ros\w*|rise\w*|gr[eo]w\w*|climb\w*) up\b/.test(low)) gram.push(['Bỏ “up”: rose / increased đã mang nghĩa tăng.','up']);
  if(/\b(decreas\w*|fell|fall\w*|declin\w*|drop\w*) down\b/.test(low)) gram.push(['Bỏ “down”: fell / decreased đã mang nghĩa giảm.','down']);
  if(/\braised?\b|\braises\b/.test(low) && !/\braised? (the|its|their|prices?|taxes|money)\b/.test(low)) gram.push(['“raise” cần tân ngữ; khi số liệu tự tăng dùng “rise / rose”.','raise']);
  const m1 = low.match(/\bthe number of\b[^.]{0,45}?\b(are|were|have)\b/); if(m1) gram.push([`“The number of …” đi với động từ số ít: ${m1[1]==='were'?'were → was':m1[1]==='are'?'are → is':'have → has'}.`, m1[1]]);
  const m2 = low.match(/\bthe figures? for\b[^.]{0,30}?\b(was|were)\b/); if(m2){ const pl = /\bfigures\b/.test(m2[0]); if((pl && m2[1]==='was')||(!pl && m2[1]==='were')) gram.push([pl?'“The figures …” đi với “were”.':'“The figure …” đi với “was”.', m2[1]]); }
  const m3 = low.match(/\ba (increase|upward|overall|eight|e[a-z]+|a[a-z]+|i[a-z]+|o[a-z]+)\b/); if(m3 && !/^(one|use|uni|eu)/.test(m3[1])) gram.push([`Trước nguyên âm dùng “an”: a ${m3[1]} → an ${m3[1]}.`, 'a '+m3[1]]);
  if(/\b(a|an|the) (sharply|slightly|gradually|steadily|significantly|dramatically|considerably|rapidly)\b/.test(low)) gram.push(['Sau “a / an / the” cần tính từ: a sharply rise → a sharp rise.','']);
  if(/\b(rose|fell|increased|decreased|grew|declined|dropped|climbed) (sharp|slight|gradual|steady|significant|dramatic|considerable|rapid)\b/.test(low)) gram.push(['Sau động từ cần trạng từ: rose sharp → rose sharply.','']);
  if(/^overall\s+[^,]/.test(low)) gram.push(['Sau “Overall” cần dấu phẩy: “Overall, …”.','Overall']);
  if(/\b(\w+) \1\b/.test(low) && !/\bthat that\b/.test(low)) gram.push([`Lặp từ liền nhau: “${low.match(/\b(\w+) \1\b/)[0]}”.`, '']);
  if(/\bpercent of\b/.test(low) && !/\b\d+\s?percent\b/.test(low)) gram.push(['“percent” đi sau số (20 percent); khi không có số dùng “percentage”.','percent']);
  if(/\bmore (higher|lower|bigger|larger|smaller)\b/.test(low)) gram.push(['Không dùng “more” với so sánh hơn đã có -er (more higher → higher).','more']);
  /* --- từ vựng --- */
  const T2S = !!it.img; /* sơ đồ, bản đồ: tính từ của unit và từ nối trình tự */
  const used = [...new Set((T2S ? SX_SEQ.concat(vocabOf(SENT.tid).map(w=>w.word.toLowerCase())) : WG_ACAD).filter(a=> sentHas(low, a)))];
  used.forEach(u=> vgood.push(u));
  WG_INFORMAL.forEach(([w,s])=>{ if(new RegExp('\\b'+wgEsc(w)+'\\b').test(low)) vbad.push(`“${w}” hơi đời thường → dùng “${s}”.`); });
  const cw = words.filter(w=>w.length>3 && !/^(that|with|from|than|were|was|this|they|their|which|while|those|these|over|between|figure|figures|number|percentage|people)$/.test(w));
  const cnt = {}; cw.forEach(w=> cnt[w]=(cnt[w]||0)+1);
  Object.entries(cnt).filter(([,n])=>n>=3).forEach(([w])=> vbad.push(`Lặp từ “${w}” nhiều lần → thử dùng từ đồng nghĩa hoặc đại từ (it / those / the figure).`));
  /* --- mẫu câu --- */
  const hints = (it.hint||[]).map(h=>h.replace(/\s*…\s*/g,' ').trim()).filter(Boolean);
  hints.forEach(h=> pat.push([h, sentHas(low, h)]));
  const pOk = pat.filter(p=>p[1]).length;
  const modelHit = (it.models||[]).some(m=>{ const mw = sentNorm(m).match(/[a-z]+/g)||[]; const set = new Set(words); return mw.filter(w=>set.has(w)).length/Math.max(1,mw.length) >= .7; });
  /* --- điểm --- */
  const gScore = Math.max(0, 100 - gram.length*20);
  const vScore = Math.max(0, Math.min(100, 40 + used.length*15) - vbad.length*15);
  const pScore = hints.length ? Math.max(Math.round(pOk/hints.length*100), modelHit ? 80 : 0) : 100;
  return {gram, vgood:used, vbad, pat, gScore, vScore, pScore};
}
function wgNumCheck(txt, it){
  const pool = new Set(((it.data||[]).join(' ')+' '+(it.models||[]).join(' ')+' '+(it.task||'')).replace(/(\d),(\d{3})/g,'$1$2').match(/\d+(\.\d+)?/g)||[]);
  const mine = (txt.replace(/(\d),(\d{3})/g,'$1$2').match(/\d+(\.\d+)?/g)||[]);
  return mine.filter(n=> !pool.has(n) && !pool.has(String(+n)));
}
function wgHtml(G, bad){
  const card = (t,v)=>`<div class="wg-card"><b>${t}</b><span class="wg-sc">${v}%</span></div>`;
  return `<div class="wg-sec">📝 Ngữ pháp · ${G.gScore}%</div>
    <ul class="wg-list">${G.gram.length ? G.gram.map(g=>`<li class="bad">${escHtml(g[0])}</li>`).join('') : '<li class="good">Không thấy lỗi ngữ pháp, chính tả hay dấu câu thường gặp. 👍</li>'}
    ${bad.length ? `<li class="bad">Số liệu ${bad.map(escHtml).join(', ')} không có trong biểu đồ – em kiểm tra lại nhé.</li>` : ''}</ul>
    <div class="wg-sec">📚 Từ vựng · ${G.vScore}%</div>
    <ul class="wg-list">${G.vgood.length ? `<li class="good">Từ học thuật em đã dùng: ${G.vgood.map(v=>`<b>${escHtml(v)}</b>`).join(', ')}.</li>` : (SENT && sxNoun(SENT.tid)!=='biểu đồ' ? '<li class="bad">Chưa thấy từ của unit hoặc từ nối (first, once, after that, was replaced by …).</li>' : '<li class="bad">Chưa thấy từ vựng mô tả biểu đồ (rose, fell, sharply, the proportion of, while …).</li>')}
    ${G.vbad.map(v=>`<li class="bad">${escHtml(v)}</li>`).join('')}
    ${G.vgood.length<3 && !(SENT && sxNoun(SENT.tid)!=='biểu đồ') ? '<li>Gợi ý: thêm một trạng từ mức độ (sharply / slightly / steadily) hoặc từ nối (while / whereas / followed by) để câu “học thuật” hơn.</li>' : ''}</ul>
    <div class="wg-sec">🧩 Mẫu câu · ${G.pScore}%</div>
    <ul class="wg-list">${G.pat.map(([h,ok])=>`<li class="${ok?'good':'bad'}">${ok?'✅':'⬜'} ${escHtml(h)}</li>`).join('')}
    ${G.pScore<100 ? '<li>Em có thể dùng cấu trúc tương đương, nhưng thử áp dụng mẫu câu gợi ý để luyện cấu trúc mới.</li>' : ''}</ul>`;
}
