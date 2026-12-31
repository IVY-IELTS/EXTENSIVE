/* ===================================================================
   PRE / POST của từng unit (05 và 06)
   Nội dung: data/<unit>-pre.json, data/<unit>-post.json
   Một bài: {t: tên, sec: nhóm, b: [khối], a: [đáp án], au: [audio]}
   Khối: p đoạn văn (⟦0⟧ là ô trả lời số 0) · m trắc nghiệm · c chọn nhiều
         s chọn từ danh sách · l dòng trả lời · w viết câu · t bảng
         box khung từ · img hình · n ghi chú · th lý thuyết
   =================================================================== */
const TK_CACHE = {};
let TK = null;   // bài đang mở
function tkUnit(tid){ return tid.replace('PRE-',''); }
function tkSkill(tid){ return /^PRE-L/.test(tid) ? 'Listening' : 'Reading'; }
function tkLoad(tid, part){
  const k = tkUnit(tid)+'-'+part;
  if(!TK_CACHE[k]) TK_CACHE[k] = fetch(`data/${k}.json`,{cache:'no-cache'}).then(r=>{ if(!r.ok) throw new Error(r.status); return r.json(); }).catch(e=>{ delete TK_CACHE[k]; throw e; });
  return TK_CACHE[k];
}
function tkStore(tid, part, i, create){
  const s = state.taskAns || (state.taskAns = {});
  if(!create) return ((s[tid]||{})[part]||{})[i] || null;
  const a = s[tid] = s[tid] || {}, b = a[part] = a[part] || {};
  return b[i] = b[i] || {a:{}};
}
function tkTotal(tid, part){ return (window.EX_TASKS[tkUnit(tid)]||{})[part] || 0; }
function taskPct(tid, part){
  const n = tkTotal(tid, part); if(!n) return 0;
  return Math.round(Object.values(((state.taskAns||{})[tid]||{})[part]||{}).filter(x=>x.f).length/n*100);
}
function taskReport(tid){
  return ['pre','post'].map(part=>{
    const L = Object.values(((state.taskAns||{})[tid]||{})[part]||{}).filter(x=>x.f); if(!L.length) return '';
    const sc = L.reduce((a,x)=>a+x.f.sc,0), tot = L.reduce((a,x)=>a+x.f.tot,0);
    return `${part==='pre'?'Pre':'Post'} ${L.length}/${tkTotal(tid,part)} bài` + (tot ? `, đúng ${sc}/${tot} câu` : '');
  }).filter(Boolean).join(' · ');
}

/* ---------- so đáp án ---------- */
function tkNorm(s){
  s = String(s==null?'':s).toLowerCase().replace(/[‘’`]/g,"'").replace(/[“”]/g,'"').replace(/\bwon't\b/g,'will not').replace(/\b(can't|cannot)\b/g,'can not')
    .replace(/n't\b/g,' not').replace(/'re\b/g,' are').replace(/'ve\b/g,' have').replace(/'ll\b/g,' will').replace(/\bi'm\b/g,'i am');
  s = s.replace(/(\d),(?=\d{3}\b)/g,'$1').replace(/[£$€]/g,' ').replace(/(\d)\s*%/g,'$1').replace(/(\d)\.(\d)/g,'$1·$2').replace(/[-–—_/.,!?;:"()…]/g,' ');
  return s.replace(/\s+/g,' ').trim().replace(/iz/g,'is').replace(/yz/g,'ys').replace(/our\b/g,'or');
}
const TK_STOP = new Set('a an the of to in on at and or is are was were be been it its that this for with as by they their he she his her we our you your i'.split(' '));
function tkSame(mine, alts){ const m = tkNorm(mine); return !!m && [].concat(alts).some(x=>{ const y = tkNorm(x); return y===m || y.replace(/^(a|an|the) /,'')===m.replace(/^(a|an|the) /,'') || y.replace(/ /g,'')===m.replace(/ /g,''); }); }
function tkNear(mine, alts){
  const mt = tkNorm(mine).split(' ').filter(Boolean); if(!mt.length) return false;
  return [].concat(alts).some(x=>{
    const all = tkNorm(x).split(' ').filter(Boolean);
    if(all.every(w=>w.length===1)) return [...new Set(all)].sort().join()===[...new Set(mt)].sort().join();
    const k = [...new Set(all.filter(w=>!TK_STOP.has(w)))]; if(!k.length) return false;
    return k.filter(w=>mt.includes(w)).length/k.length >= .6;
  });
}
/* loại từng câu: m, c, s, w, g(ô chữ), gs(ô chọn) */
function tkMap(e){
  if(e._k) return e._k;
  const k = {};
  e.b.forEach(b=>{
    if(b.m!=null) k[b.m] = {k:'m', b}; else if(b.c) b.c.forEach((i,j)=> k[i] = {k:'c', b, j});
    else if(b.s!=null) k[b.s] = {k:'s', b}; else if(b.w!=null) k[b.w] = {k:'w', b}; else if(b.l!=null) k[b.l] = {k:'l', b};
    JSON.stringify(b).replace(/⟦(\d+)⟧/g, (_,i)=>{ if(!k[i]) k[i] = {k:(e.io||{})[i]?'gs':'g', b}; });
  });
  return e._k = k;
}
/* 1 đúng, 0 sai, null không chấm, 'q' tự đối chiếu */
function tkMark(e, i, st){
  const key = e.a[i], K = tkMap(e)[i], v = st.a[i];
  if(key==null) return null;
  if(K.k==='m') return v===key ? 1 : 0;
  if(K.k==='c'){ const all = K.b.c.map(x=>e.a[x]), mine = st.a[K.b.c[0]]||[]; return K.j < mine.filter(x=>all.includes(x)).length ? 1 : 0; }
  if(K.k==='s' || K.k==='gs') return v!=null && [].concat(key).includes(v) ? 1 : 0;
  if(tkSame(v, key)) return 1;
  if(e.open || K.k==='w'){
    if(!String(v||'').trim()) return 0;
    if(K.k!=='w' && tkNear(v, key)) return 1;
    return st.s && st.s[i]!=null ? st.s[i] : 'q';
  }
  return 0;
}
function tkScore(e, st){
  let sc = 0, tot = 0, q = 0;
  e.a.forEach((_,i)=>{ const r = tkMark(e, i, st); if(r===null) return; tot++; if(r===1) sc++; if(r==='q') q++; });
  return {sc, tot, q};
}

/* ---------- danh sách bài ---------- */
function tkRenderList(part){
  const tid = state.currentTopic, wrap = document.getElementById('tkWrap-'+part); if(!wrap || !tid) return;
  TK = null; tkClearOther(part);
  const sk = tkSkill(tid), name = (part==='pre'?'Pre-':'Post-')+sk;
  wrap.innerHTML = '<div class="rt-empty">Đang tải bài…</div>';
  tkLoad(tid, part).then(list=>{
    if(state.currentTopic!==tid) return;
    const done = list.filter((_,i)=>(tkStore(tid,part,i)||{}).f).length;
    const intro = part==='pre' ? `Làm <b>trước buổi học</b> để làm quen với từ vựng và kỹ năng của unit.` : `Làm <b>sau buổi học</b>. Phần Review ôn lại nội dung trên lớp, phần Further practice luyện dạng đề thi, bài có nhãn <b>Thi máy</b> mở bằng giao diện như trong Actual Test.`;
    const groups = []; list.forEach((e,i)=>{ const g = groups[groups.length-1]; if(g && g.s===(e.sec||'')) g.L.push([e,i]); else groups.push({s:e.sec||'', L:[[e,i]]}); });
    wrap.innerHTML = `<div class="rt-hero"><div class="rt-hero-ic">${sk==='Listening'?'🎧':'📖'}</div><div class="grow"><h3>${name} · ${escHtml(topicName(tid))}</h3><p>${intro}</p>
        <p class="tk-mini">Bài tự lưu khi em gõ. Nộp xong, web chấm từng câu và em xem được đáp án. Đã nộp <b>${done}/${list.length}</b> bài.</p></div></div>
      ${groups.map(g=>`${g.s?`<h3 class="tk-sec">${escHtml(g.s)}</h3>`:''}<div class="tk-list">${g.L.map(([e,i])=>{
        const st = tkStore(tid,part,i), f = st&&st.f, n = e.a.length;
        const m = e.t.match(/^((?:Topic vocabulary|Grammar|Sub-skill|Vocabulary)[^.]*?,\s*)?((?:Exercise|Task|Part)\s*\w+)\.?\s*(.*)$/);
        const [a,b] = m ? [(m[1]||'')+m[2], m[3]||''] : ['', e.t];
        const now = f ? tkScore(e, st) : null, begun = !f && st && Object.keys(st.a).length;
        return `<button class="tk-row${f?' done':''}" data-i="${i}"><span class="tk-no">${f?'✓':i+1}</span><span class="grow">${a?`<small>${escHtml(a)}</small>`:''}<b>${escHtml(b||a)}</b></span>
          ${typeof peIs==='function' && peIs(e, part)?'<span class="tk-ex">Thi máy</span>':''}<span class="tk-meta">${e.au?'🎧 ':''}${n} câu</span><span class="tk-st">${f ? (now.tot?`${st.d?now.sc:f.sc}/${now.tot}`:'Đã nộp') : begun ? 'Đang làm' : 'Làm bài'}</span></button>`; }).join('')}</div>`).join('')}`;
    wrap.querySelectorAll('.tk-row').forEach(b=> b.onclick = ()=> tkOpen(part, +b.dataset.i));
  }).catch(()=>{ wrap.innerHTML = `<div class="rt-empty">Chưa tải được bài. Em kiểm tra mạng rồi thử lại nhé.<br><br><button class="ar-btn" id="tkRetry">Thử lại</button></div>`; const r = document.getElementById('tkRetry'); if(r) r.onclick = ()=> tkRenderList(part); });
}

function tkClearOther(part){ document.getElementById('tkWrap-'+(part==='pre'?'post':'pre')).innerHTML = ''; }

/* ---------- hiển thị một bài ---------- */
function tkTxt(s){ return escHtml(s).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/⟦⟧/g,'<span class="tk-gap">______</span>'); }
function tkField(e, i){
  const st = TK.st, v = st.a[i], dis = st.d ? ' disabled' : '';
  if((e.io||{})[i]) return `<select class="tk-in" data-i="${i}" aria-label="Câu ${+i+1}"${dis}><option value="">Chọn…</option>${e.io[i].map(o=>`<option${o===v?' selected':''}>${escHtml(o)}</option>`).join('')}</select>${tkFix(e,i)}`;
  const long = e.a[i] && Math.max(...[].concat(e.a[i]).map(x=>String(x).length)) > 22;
  return `<input class="tk-in${long?' long':''}" data-i="${i}" aria-label="Câu ${+i+1}" autocomplete="off" autocapitalize="off" spellcheck="false" value="${escHtml(v||'')}"${dis}>${tkFix(e,i)}`;
}
function tkFix(e, i){     // dấu đúng sai cạnh ô, sau khi nộp
  const st = TK.st; if(!st.d) return '';
  const r = tkMark(e, i, st), key = e.a[i];
  if(r===1) return `<span class="tk-ok" title="Đúng">✓</span>`;
  if(r===null) return `<span class="tk-fix free">không chấm</span>`;
  const right = [].concat(key)[0];
  if(r==='q') return `<span class="tk-fix self">Gợi ý: <b>${escHtml(right)}</b> <button data-self="${i}" data-v="1">✓ Em đúng</button><button data-self="${i}" data-v="0">✗ Chưa đúng</button></span>`;
  return `<span class="tk-no2" title="Chưa đúng">✗</span>${TK.show ? `<span class="tk-fix">${escHtml(right)}</span>` : ''}`;
}
function tkInline(e, s){ return tkTxt(s).replace(/⟦(\d+)⟧/g, (_,i)=> tkField(e, i)); }
function tkIsHead(s){ return s.length<80 && !/⟦|^\s*(\d+|[-•a-hivx]+[.)])/.test(s) && !/[.!?:;,)]\s*$/.test(s); }
function tkBlock(e, b){
  const st = TK.st, dis = st.d ? ' disabled' : '';
  if(b.p!=null) return String(b.p).split('\n').map(x=> tkIsHead(x) ? `<p class="tk-h">${tkTxt(x)}</p>` : `<p>${tkInline(e, x)}</p>`).join('');
  if(b.n!=null) return `<div class="tk-note">${tkInline(e, b.n)}</div>`;
  if(b.box!=null){ const L = b.box.split(' / '); return `<div class="tk-box${b.box.length<420?' stick':''}${L.some(x=>x.length>45)?' col':''}">${L.map(x=>`<span>${tkTxt(x)}</span>`).join('')}</div>`; }
  if(b.img) return `<figure class="tk-img"><a href="${b.img}" target="_blank" rel="noopener"><img src="${b.img}" alt="Hình của ${escHtml(e.t)}" loading="lazy"></a></figure>`;
  if(b.th){ let ul = false, h = ''; b.th.slice(1).forEach(x=>{ const li = /^\s*[-•]\s*/.test(x); if(li&&!ul){ h+='<ul>'; ul=true; } if(!li&&ul){ h+='</ul>'; ul=false; } h += li ? `<li>${tkTxt(x.replace(/^\s*[-•]\s*/,''))}</li>` : `<p>${tkTxt(x)}</p>`; }); if(ul) h+='</ul>';
    return `<details class="tk-th" open><summary>📘 ${escHtml(b.th[0])}</summary><div>${h}</div></details>`; }
  if(b.t){ const head = !b.t[0].some(c=>/⟦\d/.test(c)) && b.t.length>1; return `<div class="tk-tbl"><table>${b.t.map((r,ri)=>`<tr>${r.map(c=>{ const T = head&&!ri?'th':'td'; return `<${T}>${String(c).split('\n').map(x=>tkInline(e,x)).join('<br>')}</${T}>`; }).join('')}</tr>`).join('')}</table></div>`; }
  const mk = (r)=> !st.d||r===null ? '' : r===1 ? ' ok' : ' no';
  if(b.m!=null || b.c){
    const multi = !!b.c, i = multi ? b.c[0] : b.m, sel = multi ? (st.a[i]||[]) : [st.a[i]], keys = multi ? b.c.map(x=>e.a[x]) : [e.a[i]];
    const r = multi ? (b.c.every(x=>tkMark(e,x,st)===1)?1:0) : tkMark(e,i,st);
    const lab = b.o.every(o=>/^[A-Ha-h][.)]\s/.test(o));
    return `<div class="tk-q${mk(r)}" data-q="${i}"><p class="tk-qt">${tkTxt(b.q||'')}</p><div class="tk-opts${b.o.every(o=>o.length<18)?' row':''}">${b.o.map((o,j)=>{
      const on = sel.includes(j); let c = on ? ' sel' : ''; if(st.d && keys[0]!=null){ if(on) c += keys.includes(j)?' right':' wrong'; else if(TK.show && keys.includes(j)) c += ' key'; }
      return `<button class="tk-opt${c}" ${multi?`data-c="${i}" data-n="${b.c.length}"`:`data-m="${i}"`} data-v="${j}" aria-pressed="${on}"${dis}>${lab?'':`<span>${'ABCDEFGHIJKLMNOP'[j]}</span>`}${tkTxt(o)}</button>`; }).join('')}</div></div>`;
  }
  if(b.s!=null){
    const v = st.a[b.s], r = tkMark(e,b.s,st), pill = b.o.length<=3 && b.o.every(o=>o.length<16);
    return `<div class="tk-q${mk(r)}"><p class="tk-qt">${tkTxt(b.q||'')}</p>${pill
      ? `<div class="tk-opts row">${b.o.map(o=>`<button class="tk-opt${o===v?' sel':''}${st.d&&e.a[b.s]!=null?(o===v?(r===1?' right':' wrong'):TK.show&&[].concat(e.a[b.s]).includes(o)?' key':''):''}" data-s="${b.s}" data-v="${escHtml(o)}" aria-pressed="${o===v}"${dis}>${tkTxt(o)}</button>`).join('')}</div>`
      : `<select class="tk-in wide" data-i="${b.s}" aria-label="Câu ${b.s+1}"${dis}><option value="">Chọn…</option>${b.o.map(o=>`<option value="${escHtml(o)}"${o===v?' selected':''}>${escHtml(o)}</option>`).join('')}</select>${tkFix(e,b.s)}`}</div>`;
  }
  if(b.w!=null) return `${b.q?`<p class="tk-qt">${tkTxt(b.q)}</p>`:''}<textarea class="tk-in area" data-i="${b.w}" rows="2" aria-label="Câu ${b.w+1}" spellcheck="false" placeholder="Viết câu của em…"${dis}>${escHtml(st.a[b.w]||'')}</textarea>${tkFix(e,b.w)}`;
  if(b.l!=null) return `<div class="tk-q${mk(tkMark(e,b.l,st))}"><p class="tk-qt">${tkInline(e,b.q||'')}</p>${tkField(e,b.l)}</div>`;
  return '';
}
function tkAudio(e){
  if(!e.au) return '';
  return `<div class="tk-audio">${e.au.map((a,i)=>{ const n = e.au.length>1 ? `Bài nghe ${i+1}` : 'Bài nghe';
    if(a.startsWith('d:')){ const id = a.slice(2); return `<div class="tk-au"><b>🎧 ${n}</b><a href="https://drive.google.com/file/d/${id}/view" target="_blank" rel="noopener">Mở trong Drive ↗</a><iframe src="https://drive.google.com/file/d/${id}/preview" title="${n}" loading="lazy" allow="autoplay"></iframe></div>`; }
    return `<div class="tk-au"><b>🎧 ${n}</b><audio controls preload="none" src="${a}"></audio></div>`; }).join('')}</div>`;
}
function tkOpen(part, i){
  const tid = state.currentTopic;
  tkLoad(tid, part).then(list=>{ TK = {tid, part, i, list, e:list[i], st: tkStore(tid, part, i, true), show:false}; tkDraw(true); });
}
function tkDraw(top){
  if(typeof peIs==='function'){ if(peIs(TK.e, TK.part)) return peOpen(); peOff(); }   /* bài dạng đề thi: js/post-exam.js */
  const {part, i, list, e, st} = TK, wrap = document.getElementById('tkWrap-'+part); tkClearOther(part);
  /* bài đọc dài đứng trước câu hỏi: chia hai cột */
  const isQ = b=> b.m!=null||b.c||b.s!=null||b.l!=null||b.w!=null||/⟦\d/.test(JSON.stringify(b));
  const fq = e.b.findIndex(isQ), lead = fq<0 ? [] : e.b.slice(0, fq);
  const len = lead.reduce((a,b)=>a+(b.p?b.p.length:0),0), split = len>900;
  const s = st.d ? tkScore(e, st) : null;
  const H = L=> L.map(b=>tkBlock(e,b)).join('');
  wrap.innerHTML = `<div class="tk-view">
    <div class="tk-bar"><button class="crumb show" id="tkBack">← Danh sách bài</button><span class="tk-pos">Bài ${i+1}/${list.length}</span></div>
    <h3 class="tk-title">${escHtml(e.t)}</h3>${tkAudio(e)}
    ${st.d ? `<div class="tk-score"><b>${s.tot?`${s.sc}/${s.tot}`:'Đã nộp'}</b><span>${s.tot?(s.q?`Còn ${s.q} câu em tự so với gợi ý.`:s.sc===s.tot?'Đúng hết, giỏi lắm! 🏆':'Xem lại những câu có dấu ✗.'):'Bài này không chấm tự động, em đối chiếu với cô trên lớp.'}${st.f&&st.f.tot&&st.n>1?` Lần nộp đầu: ${st.f.sc}/${st.f.tot}.`:''}</span></div>` : ''}
    <div class="tk-body${split?' split':''}">${split ? `<div class="tk-pass" tabindex="0">${H(lead)}</div><div class="tk-qs">${H(e.b.slice(fq))}</div>` : H(e.b)}</div>
    ${st.d && e.x ? `<div class="tk-note">${e.x.map(tkTxt).join('<br>')}</div>` : ''}
    <div class="tk-foot">${st.d
      ? `${s.tot && s.sc<s.tot ? `<button class="ar-btn ghost" id="tkShow">${TK.show?'Ẩn đáp án':'Xem đáp án'}</button>`:''}<button class="ar-btn ghost" id="tkRedo">↻ Làm lại</button>${i<list.length-1?'<button class="ar-btn" id="tkNext">Bài tiếp theo →</button>':''}`
      : `<button class="ar-btn big" id="tkSend">Nộp và chấm bài</button><span class="tk-left" id="tkLeft"></span>`}</div></div>`;
  tkBind(wrap);
  if(top) window.scrollTo({top: Math.max(0, wrap.getBoundingClientRect().top + window.scrollY - 70)});
}
function tkEmpty(){ const {e, st} = TK, K = tkMap(e); return e.a.filter((_,i)=>{ if(K[i].k==='c') return (st.a[K[i].b.c[0]]||[]).length<=K[i].j; const v = st.a[i]; return v==null || v===''; }).length; }
function tkSave(){ clearTimeout(tkSave.t); tkSave.t = setTimeout(saveProgress, 700); }
function tkBind(wrap){
  const {e, st, part, i} = TK, $ = id=> document.getElementById(id);
  $('tkBack').onclick = ()=>{ saveProgress(); tkRenderList(part); };
  wrap.querySelectorAll('.tk-in').forEach(x=> x.addEventListener(x.tagName==='SELECT'?'change':'input', ()=>{ st.a[x.dataset.i] = x.value; tkSave(); }));
  wrap.querySelectorAll('.tk-opt').forEach(b=> b.onclick = ()=>{
    if(st.d) return;
    const d = b.dataset, sib = [...b.parentElement.children];
    if(d.c!=null){ let L = (st.a[d.c]||[]).slice(); const v = +d.v; if(L.includes(v)) L = L.filter(x=>x!==v); else { L.push(v); if(L.length>+d.n) L.shift(); } st.a[d.c] = L; sib.forEach((x,j)=>{ x.classList.toggle('sel', L.includes(j)); x.setAttribute('aria-pressed', L.includes(j)); }); }
    else { st.a[d.m!=null?d.m:d.s] = d.m!=null ? +d.v : d.v; sib.forEach(x=>{ x.classList.toggle('sel', x===b); x.setAttribute('aria-pressed', x===b); }); }
    tkSave();
  });
  wrap.querySelectorAll('[data-self]').forEach(b=> b.onclick = ()=>{ (st.s = st.s||{})[b.dataset.self] = +b.dataset.v; if(st.n<=1) st.f = tkFirst(); saveProgress(); tkDraw(); updateSectionScores(); });
  if($('tkSend')) $('tkSend').onclick = ()=>{
    const n = tkEmpty(), b = $('tkSend');
    if(n && !b.dataset.sure){ b.dataset.sure = 1; b.textContent = 'Vẫn nộp bài'; $('tkLeft').textContent = `Em còn ${n} câu trống.`; return; }
    st.d = 1; st.n = (st.n||0)+1; const s = tkScore(e, st);
    if(!st.f){ st.f = tkFirst(); addXp(5 + s.sc*2); }
    saveProgress(); tkDraw(true); if(s.tot && s.sc/s.tot>=.8) fireConfetti(24);
  };
  if($('tkShow')) $('tkShow').onclick = ()=>{ TK.show = !TK.show; tkDraw(); };
  if($('tkRedo')) $('tkRedo').onclick = ()=>{ st.a = {}; delete st.s; delete st.d; TK.show = false; saveProgress(); tkDraw(true); };
  if($('tkNext')) $('tkNext').onclick = ()=> tkOpen(part, i+1);
}
function tkFirst(){ const s = tkScore(TK.e, TK.st); return {sc:s.sc, tot:s.tot, at:Date.now()}; }
