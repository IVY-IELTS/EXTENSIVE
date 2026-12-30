/* ===================================================================
   POST DẠNG ĐỀ THI: các bài Further practice dùng dạng câu hỏi IELTS
   mở bằng giao diện của Actual Test (js/actual.js).
   Đáp án vẫn lưu ở state.taskAns và chấm bằng tkMark trong js/task.js.
   =================================================================== */
function pxIs(e, part){
  return part==='post' && e.sec==='Further practice' && !/choose the correct words|read the definitions/i.test(e.t) && !e.open && e.a.every(x=>x!=null) && !e.b.some(b=>b.w!=null||b.l!=null||b.th);
}
const PX_RULE = /^(complete|choose|write|use|using|label|match|answer|questions?)\b[^.]*(NO MORE THAN|ONE WORD|ONE OR TWO|TWO WORDS|below|letter)/i;
const pxCap = s=> tkTxt(s).replace(/\b(NO MORE THAN [A-Z]+(?: WORDS?| NUMBERS?)?(?: AND\/OR A NUMBER)?|ONE WORD(?: ONLY)?(?: AND\/OR A NUMBER)?|ONE OR TWO WORDS|TWO|THREE|FOUR|SIX|[A-K]-[A-K])\b/g, '<b>$1</b>');
/* tên bài: bỏ "Exercise 2a." và phần lệnh đề */
function pxName(t){ return t.replace(/^Exercise\s*\w+\.\s*/i,'').replace(/(:|\?|\.)\s+(complete|match|choose|which|label)\b.*$/i, (_,c)=> c==='?'?'?':'').trim(); }

/* đổi một bài Post sang cấu trúc đề của Actual Test */
function pxBuild(tid, list, idx){
  const e = list[idx], sk = tkSkill(tid)==='Listening' ? 'listening' : 'reading', K = tkMap(e), N = e.a.length;
  const isQ = b=> b.m!=null||b.c||b.s!=null||/⟦\d/.test(JSON.stringify(b));
  const lead = L=>{ const f = L.b.findIndex(b=> isQ(b) || b.box!=null || b.img || (b.p!=null && PX_RULE.test(b.p))); let x = L.b.slice(0, f<0?0:f); return x; };
  let pass = [], rest = e.b, ins = [], box = null, img = null, title = pxName(e.t);
  if(sk==='reading'){
    const long = b=> b.p!=null && b.p.length>250;
    /* khung chọn có thể đứng trước bài đọc (matching headings) */
    const first = e.b.findIndex(b=> isQ(b)), cut = (()=>{ let k = -1; e.b.slice(0, first<0?0:first).forEach((b,i)=>{ if(long(b)) k = i; }); 
      while(k+1<first && e.b[k+1].p!=null && !PX_RULE.test(e.b[k+1].p) && /^([¹²³]|[A-K]$)/.test(e.b[k+1].p)) k++; return k; })();
    e.b.slice(0, cut+1).forEach(b=>{ if(b.p!=null) pass.push(b.p); else if(b.box!=null) box = b.box; else if(b.n!=null) ins.push(b.n); else if(b.img) pass.push(b); });
    rest = e.b.slice(cut+1);
    if(!pass.length && idx>0){ const pr = pxBuild(tid, list, idx-1); pass = pr.passRaw; title = pr.title; }   /* bài dùng chung bài đọc với bài trước */
  }
  /* số câu in sẵn trong đề */
  const lab = {}, body = [];
  const num = (s, only)=>{
    s = String(s).replace(/(^|[^\d.,])\(?(\d{1,2})\)?\.?\s*(£?)⟦(\d+)⟧/g, (_,p,n,c,i)=>{ lab[i] = +n; return `${p}${c}⟦${i}⟧`; });
    const g = [...s.matchAll(/⟦(\d+)⟧/g)], m = only && s.match(/^\s*(\d{1,2})[.)]\s+/);
    if(m && g.length && lab[g[0][1]]==null){ lab[g[0][1]] = +m[1]; s = s.slice(m[0].length); }
    return s;
  };
  const qtx = s=>{ const m = String(s||'').match(/^\s*(\d{1,2})(?:\s*[-–]\s*\d{1,2})?[.)]?\s+([\s\S]*)$/); return m ? [+m[1], m[2]] : [null, String(s||'')]; };
  rest.forEach(b=>{
    if(b.n!=null) ins.push(b.n); else if(b.box!=null) box = b.box; else if(b.img) img = b.img;
    else if(b.p!=null && PX_RULE.test(b.p) && !/⟦/.test(b.p) && !body.length) ins.push(b.p);
    else if(b.p!=null) b.p.split('\n').forEach(x=> body.push({p:num(x, true)}));
    else if(b.t) body.push({t:b.t.map(r=>r.map(c=>num(c)))});
    else { const [n,q] = qtx(b.q), i = b.m!=null ? b.m : b.c ? b.c[0] : b.s; if(n!=null) (b.c||[i]).forEach((x,j)=> lab[x] = n+j); body.push(Object.assign({}, b, {q})); }
  });
  ins = ins.flatMap(x=> x.replace(/^\(?Questions?\s*[\d]+(\s*[-–]\s*\d+)?\)?\.?\s*/i,'').replace(/\s*\(Questions[^)]*\)/i,'').split(/(?<=\.)\s+(?=[A-Z])/)).map(x=>x.trim()).filter(Boolean);
  /* số câu liên tục, ô không có số thì theo ô đứng trước */
  const known = Object.keys(lab).map(Number).sort((a,b)=>a-b), base = known.length ? Math.max(1, lab[known[0]]-known[0]) : 1, no = {}, n = i=> base+ +i;
  for(let i=0;i<N;i++) no[n(i)] = lab[i]!=null ? lab[i] : i&&known.length ? no[n(i-1)] : base+i;
  const G = []; let run = null;
  const gap = s=> tkTxt(s).replace(/⟦(\d+)⟧/g, (_,i)=> `{{${n(i)}}}`);
  const opts = ()=>{ let t = 'List of options', L = box.split(' / '); if(/^List of/i.test(L[0])) t = L.shift(); 
    const lettered = L.every(x=>/^([A-K]|[ivx]+)[.)]?\s+\S/.test(x));
    return {title:t, letters:lettered, opts:L.map(x=>{ const m = lettered && x.match(/^([A-K]|[ivx]+)[.)]?\s+([\s\S]*)$/); return m ? [m[1], m[2]] : [x, x]; })}; };
  const rep = /more than once/i.test(ins.join(' ')) || new Set(e.a.map(x=>JSON.stringify(x))).size<N;
  const flow = /flow ?chart/i.test(e.t), head = /heading/i.test(e.t) || (!!box && /^i[.)]?\s/.test(box));
  const S = body.filter(b=>b.s!=null), kindS = S.length && (box ? 'drag' : S[0].o.every(o=>/^(true|false|yes|no|not given)$/i.test(o)) ? 'tf' : 'grid');
  const texts = body.filter(b=>b.t || b.p!=null);
  /* nhóm điền vào chỗ trống */
  if(texts.some(b=>/⟦/.test(JSON.stringify(b)))){
    let h = '', first = true, box1 = !texts.some(b=>b.t);
    texts.forEach(b=>{
      if(b.t){ const W = Math.max(...b.t.map(r=>r.length)); let hd = !b.t[0].some(c=>/⟦/.test(c));
        h += `<div class="at-tw"><table>${b.t.map((r,ri)=>`<tr>${r.length===1&&W>1 ? `<th colspan="${W}">${gap(r[0])}</th>` : r.map(c=>{ const T = hd && ri===(b.t[0].length===1?1:0) ? 'th':'td'; return `<${T}>${c.split(/\n| \/ (?=●)/).map(gap).join('<br>')}</${T}>`; }).join('')}</tr>`).join('')}</table></div>`; first = false; return; }
      const hd2 = tkIsHead(b.p) && (!/:\s+\S/.test(b.p) || b.p===b.p.toUpperCase()) && !/^[-●–→]/.test(b.p.trim());
      h += hd2 ? (first ? `<h4>${gap(b.p)}</h4>` : `<h5>${gap(b.p)}</h5>`) : flow ? `<p class="fl">${gap(b.p.replace(/^→\s*/,''))}</p>` : `<p>${gap(b.p)}</p>`; first = false;
    });
    const g = {k:'gap', r:[n(0), n(N-1)], ins, html:h, box:box1&&!img?1:0, img};
    if(box) Object.assign(g, {k:'drag', rep}, opts());
    G.push(g);
  } else if(kindS==='drag'){
    const o = opts(), long = o.opts.some(x=>x[1].length>42);
    const inl = S.every(b=>/\(\d{1,2}\)/.test(b.q));
    G.push(Object.assign({k:'drag', rep, r:[n(0), n(N-1)], ins, img, wide:long?1:0,
      html: S.map(b=> inl ? `<p class="${flow?'fl':'row'}">${tkTxt(b.q).replace(/\(\d{1,2}\)/, `{{${n(b.s)}}}`)}</p>` : `<p class="row"><b>${tkTxt(b.q)}</b> {{${n(b.s)}}}</p>`).join('')}, o));
  } else body.forEach(b=>{
    const q = b.q;
    if(b.p!=null){ if(b.p.trim()) ins = ins.concat(b.p); run = null; return; }
    const k = b.m!=null ? 'mcq' : b.c ? 'many' : kindS;
    if(k==='many'){ G.push({k, n:b.c.map(n), r:[n(b.c[0]), n(b.c[b.c.length-1])], ins:ins.length?ins:[`Choose <b>${['','ONE','TWO','THREE','FOUR'][b.c.length]}</b> correct answers.`], raw:1, q, o:b.o}); ins = []; run = null; return; }
    const i = b.m!=null ? b.m : b.s, it = {n:n(i), q, o:(b.o||[]).map(x=> k==='mcq' ? x.replace(/^[A-H][.)]\s+/,'') : x)};
    if(!run || run.k!==(k==='tf'?'mcq':k)){ run = {k:k==='tf'?'mcq':k, r:[n(i), n(i)], ins, items:[]}; ins = []; if(k==='tf') run.val = 1; if(k==='grid'){ run.cols = b.o; run.img = img; } G.push(run); }
    run.items.push(it); run.r[1] = n(i);
  });
  /* lệnh đề chuẩn khi đề gốc không in */
  G.forEach(g=>{
    if(g.raw) return;
    let L = g.ins.map(pxCap);
    if(g.val){ const yn = g.items[0].o[0]==='Yes';
      L = [yn?'Do the following statements agree with the claims of the writer in the reading passage?':'Do the following statements agree with the information given in the reading passage?',
        `<b>${yn?'YES':'TRUE'}</b> if the statement agrees with the ${yn?'claims of the writer':'information'}`, `<b>${yn?'NO':'FALSE'}</b> if the statement contradicts the ${yn?'claims of the writer':'information'}`, `<b>NOT GIVEN</b> if ${yn?'it is impossible to say what the writer thinks about this':'there is no information on this'}`]; }
    else if(g.k==='mcq' && !L.length) L = ['Choose the correct answer.'];
    else if(g.k==='grid' && !g.img && !L.some(x=>/which paragraph/i.test(x))) L.unshift(/heading/i.test(e.t) ? 'Which paragraph matches each heading?' : 'Which paragraph contains the following information?');
    else if(g.k==='drag' && g.html.includes('class="row"') && !/^(match|which|what)/i.test(g.ins[0]||'') && !g.img){
      const t = head ? 'Choose the correct heading for each paragraph and move it into the gap.' : /ending/i.test(e.t) ? 'Complete each sentence with the correct ending. Move it into the gap.' : ((e.t.match(/\b(match each .+|what .+\?)$/i)||[])[1]||'Choose the correct answer for each question').replace(/^m/,'M').replace(/([^?.])$/,'$1.');
      L.unshift(tkTxt(t)); }
    if(g.k==='drag' && g.img) L.unshift('Label the map below.');
    if(g.k==='drag' && !g.html.includes('class="row"')) L = [flow?'Complete the flow chart below.':'Complete the summary below.'].concat(L.length?L:['Choose the correct answer from the list and move it into the gap.']);
    L = L.map(x=> x.replace(/^Using (.*)\.$/, 'Use $1.'));
    if(g.k==='gap' && !L.some(x=>/^(complete|label)/i.test(x))) L.unshift(/label/i.test(e.t) ? 'Label the diagram below.' : flow ? 'Complete the flow chart below.' : /table/i.test(e.t) ? 'Complete the table below.' : /summary/i.test(e.t) ? 'Complete the summary below.' : /sentence/i.test(e.t) ? 'Complete the sentences below.' : /form/i.test(e.t) ? 'Complete the form below.' : 'Complete the notes below.');
    if(g.k==='grid' && g.img && !L.some(x=>/^label/i.test(x))) L.unshift(/plan/i.test(e.t) ? 'Label the plan below.' : 'Label the map below.');
    if(head && g.k==='drag') g.title = 'List of headings';
    g.ins = L;
  });
  const P = {name:'Questions', groups:G};
  if(sk==='reading'){
    const raw = pass.slice(); if(raw.length>1 && typeof raw[0]==='string' && raw[0].length<90 && title.toLowerCase().replace(/\W/g,'')===raw[0].toLowerCase().replace(/\W/g,'')) raw.shift();
    P.title = title; const out = [];
    raw.forEach((x,i)=>{ if(x.img) return out.push(`<p><img src="${x.img}" alt="" style="max-width:100%"></p>`);
      if(/^[A-K]$/.test(x)) return; const pl = i && /^[A-K]$/.test(raw[i-1]) ? raw[i-1] : '';
      x.split('\n').forEach((y,j)=> out.push(`<p>${pl&&!j?`<b class="pl">${pl}.</b> `:''}${y.length<90 && tkIsHead(y) ? `<b>${tkTxt(y)}</b>` : tkTxt(y).replace(/^([A-K])[.)]?\s+(?=[A-Z"“'])/, (m,l)=> pl||(l==='A'&&!/^A[.)]/.test(y)) ? m : `<b class="pl">${l}.</b> `)}</p>`)); });
    P.pass = out.join('');
  }
  return {sk, S:{parts:[P]}, lab:no, n, N, title, passRaw:pass};
}
/* đáp án: kiểu lưu của Post <-> kiểu của phòng thi */
function pxIn(e, st, n){
  const K = tkMap(e), a = {};
  e.a.forEach((_,i)=>{ const v = K[i].k==='c' ? (st.a[K[i].b.c[0]]||[])[K[i].j] : st.a[i]; a[n(i)] = v==null ? '' : K[i].k==='m'||K[i].k==='c' ? 'ABCDEFGHI'[v] : String(v); });
  return a;
}
function pxOut(e, a, n){
  const K = tkMap(e), o = {};
  e.a.forEach((_,i)=>{ const v = a[n(i)];
    if(K[i].k==='c'){ if(!K[i].j) o[i] = K[i].b.c.map(x=>a[n(x)]).filter(Boolean).map(x=>'ABCDEFGHI'.indexOf(x)); }
    else if(v!=null && v!=='') o[i] = K[i].k==='m' ? 'ABCDEFGHI'.indexOf(v) : v; });
  return o;
}
function pxKey(){ return 'px_'+(currentStudent?currentStudent.id:'')+'_'+TK.tid+'_'+TK.i; }
function pxOff(){ if(AT && AT.px){ AT.px.close = ()=>{}; atClose(); } }
function pxOpen(){
  pxOff(); clearInterval(tkSave.t);
  const me = TK, {tid, part, i, list, e, st} = TK, B = pxBuild(tid, list, i), lo = B.n(0), hi = B.n(B.N-1), d = st.d ? null : storage.get(pxKey());
  const mins = B.sk==='reading' ? Math.ceil(3+B.N*1.3) : 0;
  const tidy = ()=>{ const el = document.getElementById('at'); if(el) el.remove(); document.documentElement.classList.remove('at-on'); };
  tidy();
  AT = {sk:B.sk, S:B.S, a:pxIn(e, st, B.n), mk:(d&&d.mk)||{}, hl:(d&&d.hl)||[], left:d&&d.left!=null?d.left:mins*60, part:0, cur:lo, lab:B.lab, ranges:[[lo,hi]], run:!st.d, alert:true, fs:1, fin:!!st.d, au:null,
    px:{
      save(){ if(st.d) return; st.a = pxOut(e, AT.a, B.n); storage.set(pxKey(), {mk:AT.mk, hl:AT.hl, left:AT.left}); tkSave(); },
      submit(){
        st.a = pxOut(e, AT.a, B.n); st.d = 1; st.n = (st.n||0)+1; const s = tkScore(e, st);
        if(!st.f){ st.f = tkFirst(); addXp(5 + s.sc*2); }
        storage.set(pxKey(), null); saveProgress(); updateSectionScores(); pxOpen(); if(s.tot && s.sc/s.tot>=.8) fireConfetti(24);
      },
      paint(){ pxPaint(me, B); },
      close(){ saveProgress(); tkRenderList(part); }
    }};
  if(st.d){ AT.r = {}; e.a.forEach((_,k)=>{ AT.r[B.n(k)] = tkMark(e, k, st); }); }
  const s = st.d ? tkScore(e, st) : null, el = atShell(); el.classList.remove('nt','nohl'); el.classList.add('px');
  const au = (e.au||[]).map((a,k)=> a.startsWith('d:') ? `<iframe src="https://drive.google.com/file/d/${a.slice(2)}/preview" title="Audio ${k+1}" allow="autoplay"></iframe><a href="https://drive.google.com/file/d/${a.slice(2)}/view" target="_blank" rel="noopener">Mở trong Drive ↗</a>` : `<audio controls src="${a}"></audio>`).join('');
  el.innerHTML = `
  <header class="at-top"><div class="at-logo"><span>IVY</span>IELTS</div>
    <div class="at-ttl"><b>${escHtml(`Post-${tkSkill(tid)} · ${topicName(tid)} · ${e.t}`)}</b><div><span id="atLeft">${mins?'':`${B.N} questions`}</span></div></div>
    <div class="at-ic"><button class="at-hm" id="pxList" title="Lưu bài và về danh sách bài">←<span>Danh sách bài</span></button><button class="at-hm" id="atHm" title="Lưu bài và về trang chủ">${AT_I.home}<span>Trang chủ</span></button><button id="atMenu" title="Menu" aria-label="Menu">${AT_I.menu}</button></div>
    <div class="at-pop" id="atPop" hidden></div></header>
  ${au?`<div class="px-au"><b>${AT_I.vol} Audio player</b>${au}</div>`:''}
  ${s?`<div class="px-res"><b>${s.sc}/${s.tot}</b><span>${s.sc===s.tot?'Đúng hết, giỏi lắm! 🏆':'Câu sai có dấu ✗. Em xem lại bài rồi hãy mở đáp án.'}${st.n>1&&st.f?` Lần nộp đầu: ${st.f.sc}/${st.f.tot}.`:''}</span><div>${s.sc<s.tot?`<button id="pxShow">${TK.show?'Ẩn đáp án':'Xem đáp án'}</button>`:''}<button id="pxRedo">↻ Làm lại</button>${i<list.length-1?'<button class="go" id="pxNext">Bài tiếp theo →</button>':''}</div></div>`:''}
  <main class="at-main" id="atMain"></main>
  <div class="at-arr"><button id="atPrev" aria-label="Câu trước">←</button><button id="atNext" aria-label="Câu sau">→</button></div>
  <footer class="at-bot" id="atBot"></footer>
  <aside class="at-nt" id="atNt" aria-label="Note" hidden></aside>`;
  atEl('#atPrev').onclick = ()=> atStep(-1); atEl('#atNext').onclick = ()=> atStep(1);
  atEl('#atMenu').onclick = ()=> atPop('menu'); atEl('#pxList').onclick = ()=>{ atSave(); atClose(); };
  atEl('#atHm').onclick = ()=>{ atSave(); atClose(); goHome(); };
  if(s){
    if(atEl('#pxShow')) atEl('#pxShow').onclick = ()=>{ TK.show = !TK.show; atEl('#pxShow').textContent = TK.show?'Ẩn đáp án':'Xem đáp án'; pxPaint(me, B); };
    atEl('#pxRedo').onclick = ()=>{ st.a = {}; delete st.s; delete st.d; TK.show = false; storage.set(pxKey(), null); saveProgress(); pxOpen(); };
    if(atEl('#pxNext')) atEl('#pxNext').onclick = ()=> tkOpen(part, i+1);
  }
  atHlOn(atEl('#atMain'));
  atEl('#atMain').addEventListener('focusin', ev=>{ const q = ev.target.closest('[data-n]'); if(q && AT) atCur(+q.dataset.n); });
  atPart(0); window.addEventListener('keydown', atKeys);
  if(mins && !st.d){
    const t0 = Date.now(), l0 = AT.left; let bk = 0;
    const tick = ()=>{ if(!AT) return; const was = AT.left; AT.left = Math.max(0, l0-(Date.now()-t0)/1000); const l = atEl('#atLeft'), m = Math.ceil(AT.left/60); if(!l) return;
      l.textContent = !AT.left ? 'Hết giờ. Em làm nốt rồi nộp bài nhé.' : AT.left<60 ? Math.ceil(AT.left)+' seconds remaining' : m+(m===1?' minute':' minutes')+' remaining'; l.classList.toggle('low', AT.left<=60);
      if(was>0 && !AT.left) atSay('Hết giờ. Em làm nốt rồi nộp bài nhé.'); if(++bk%10===0) storage.set(pxKey(), {mk:AT.mk, hl:AT.hl, left:AT.left}); };
    tick(); AT.tm = setInterval(tick, 500);
  }
}
/* sau khi nộp: khoá ô trả lời, hiện đúng sai và đáp án */
function pxPaint(T, B){
  if(!AT || !AT.fin) return;
  const {e, st} = T, K = tkMap(e), m = atEl('#atMain'), G = B.S.parts[0].groups;
  m.querySelectorAll('.at-ans').forEach(x=>x.remove()); m.querySelectorAll('.key').forEach(x=>x.classList.remove('key'));
  m.querySelectorAll('input,.at-drop,.at-opt').forEach(x=>{ x.disabled = true; x.draggable = false; });
  m.querySelectorAll('.at-bm').forEach(x=>x.remove());
  const seen = new Set();
  e.a.forEach((key,i)=>{
    const n = B.n(i), r = tkMark(e, i, st), k = K[i].k, show = T.show && r!==1, right = [].concat(key)[0];
    if(k==='m' || k==='c'){
      const h = k==='c' ? K[i].b.c[0] : i; if(seen.has(h)) return; seen.add(h);
      const keys = (k==='c'?K[i].b.c.map(x=>e.a[x]):[key]);
      m.querySelectorAll(`.at-q[data-n="${B.n(h)}"] label`).forEach((l,j)=>{ const on = l.querySelector('input').checked; l.classList.toggle('good', on&&keys.includes(j)); l.classList.toggle('bad', on&&!keys.includes(j)); l.classList.toggle('key', T.show&&!on&&keys.includes(j)); });
      return;
    }
    const x = m.querySelector(`input.at-gap[data-n="${n}"],.at-drop[data-n="${n}"]`);
    if(x){ x.classList.add(r===1?'good':'bad'); const g = G.find(g=>n>=g.r[0]&&n<=g.r[1]), o = g.k==='drag' && g.opts.find(o=>[].concat(key).includes(o[0]));
      x.insertAdjacentHTML('afterend', `<em class="at-ans ${r===1?'ok':'no'}">${r===1?'✓':'✗'}${show?` <b>${escHtml(o?o[1]:right)}</b>`:''}</em>`); return; }
    m.querySelectorAll(`[data-rd="${n}"]`).forEach(b=>{ const c = b.closest('.at-q label, td'); if(!c) return; const ok = [].concat(key).includes(b.value); c.classList.toggle('good', b.checked&&ok); c.classList.toggle('bad', b.checked&&!ok); c.classList.toggle('key', T.show&&!b.checked&&ok); });
  });
}
