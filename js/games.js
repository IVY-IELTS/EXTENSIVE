/* ===================================================================
   GAME KỸ NĂNG: 12 game Listening + 12 game Reading theo hai file đề xuất
   Nội dung ở js/games-data.js. Bài nghe đọc bằng giọng máy của trình duyệt.
   - Luyện tập: nghe lại tuỳ ý, có gợi ý, chữa ngay sau mỗi câu
   - Kiểm tra: nghe tối đa 2 lần, không gợi ý, chữa ở cuối
   - Kết quả lần đầu được giữ riêng; đáp án và bằng chứng chấm riêng
   =================================================================== */
const SG = {
  L: {
    1:{t:'Sound & Meaning Match', ic:'🔔', lv:'Remember', d:'Nghe từ, chọn nghĩa. Đọc nghĩa, chọn đúng âm.', sk:'Nhận ra từ khi nghe', c:'#4DB6F0'},
    2:{t:'Sound to Word', ic:'⌨️', lv:'Remember', d:'Nghe rồi gõ đúng từ, đúng chính tả.', sk:'Chính tả', c:'#8E6CEF'},
    3:{t:'Decode the Speech', ic:'🌊', lv:'Understand', d:'Bắt những từ nhỏ bị đọc lướt, xếp lại cụm từ.', sk:'Nghe âm yếu, âm nối', c:'#2EB5A5'},
    4:{t:'Paraphrase Matcher', ic:'🔁', lv:'Understand', d:'Nghe một câu, chọn câu cùng nghĩa.', sk:'Paraphrase', c:'#F2994A'},
    5:{t:"What's the Main Idea?", ic:'💡', lv:'Understand', d:'Nghe cả bài, chọn ý chính.', sk:'Ý chính', c:'#D9A21C'},
    6:{t:'Prediction Challenge', ic:'🔮', lv:'Apply', d:'Đoán loại thông tin của chỗ trống, rồi nghe để điền.', sk:'Dự đoán và bắt chi tiết', c:'#D63A68'},
    7:{t:'Follow the Speaker', ic:'🧭', lv:'Apply', d:'Theo người nói trên bản đồ hoặc quy trình.', sk:'Theo trình tự, chỉ đường', c:'#2C8443'},
    8:{t:'Smart Note-taker', ic:'📝', lv:'Apply', d:'Xếp ghi chú vào đúng nhóm ý.', sk:'Ghi chú', c:'#2A8FC8'},
    9:{t:'Distractor Detective', ic:'🕵️', lv:'Analyze', d:'Tìm đáp án thật giữa những thông tin gây nhiễu.', sk:'Thông tin gây nhiễu', c:'#BB0000'},
    10:{t:'Read the Speaker', ic:'🎭', lv:'Analyze', d:'Nhận ra thái độ và điều người nói ngụ ý.', sk:'Thái độ, hàm ý', c:'#9B51E0'},
    11:{t:'Connect the Ideas', ic:'🔗', lv:'Analyze', d:'Nối nguyên nhân, kết quả, ví dụ và kết luận.', sk:'Quan hệ giữa các ý', c:'#3D9BC2'},
    12:{t:'Prove Your Answer', ic:'⚖️', lv:'Evaluate', d:'Chọn đáp án và chỉ ra câu chứng minh.', sk:'Bằng chứng', c:'#6A48CC'}
  },
  R: {
    1:{t:'Word Vault', ic:'🗝️', lv:'Remember', d:'Ghép từ với định nghĩa tiếng Anh và cụm từ.', sk:'Từ vựng', c:'#4DB6F0'},
    2:{t:'Context Detective', ic:'🔎', lv:'Understand', d:'Đoán nghĩa từ theo ngữ cảnh và chỉ ra manh mối.', sk:'Nghĩa theo ngữ cảnh', c:'#2EB5A5'},
    3:{t:'Sentence X-Ray', ic:'🩻', lv:'Understand', d:'Tách câu dài thành từng phần rồi hiểu ý chính.', sk:'Cấu trúc câu dài', c:'#8E6CEF'},
    4:{t:'Meaning Matcher', ic:'🔁', lv:'Understand', d:'Chọn câu giữ nguyên nghĩa, tránh câu đổi ý.', sk:'Paraphrase', c:'#F2994A'},
    5:{t:'Information Locator', ic:'📍', lv:'Apply', d:'Tìm đúng câu chứa thông tin trong bài.', sk:'Tìm thông tin', c:'#2C8443'},
    6:{t:'Heading Architect', ic:'🏗️', lv:'Apply', d:'Chọn tiêu đề cho đoạn, phân biệt ý chính và chi tiết.', sk:'Ý chính của đoạn', c:'#D9A21C'},
    7:{t:'Text to Map', ic:'🗺️', lv:'Apply', d:'Biến bài đọc thành quy trình và ghi chú.', sk:'Quy trình, ghi chú', c:'#2A8FC8'},
    8:{t:'Claim Lab', ic:'🧪', lv:'Analyze', d:'Đúng, sai hay không đủ thông tin? Kèm bằng chứng.', sk:'T/F/NG và Y/N/NG', c:'#BB0000'},
    9:{t:"Author's Voice", ic:'🗣️', lv:'Analyze', d:'Nhận ra thái độ và mục đích của tác giả.', sk:'Thái độ tác giả', c:'#9B51E0'},
    10:{t:'Argument Mapper', ic:'🧩', lv:'Analyze', d:'Xếp vai trò của từng ý trong lập luận.', sk:'Lập luận', c:'#3D9BC2'},
    11:{t:'Evidence Court', ic:'⚖️', lv:'Evaluate', d:'Chọn đáp án, rồi đưa ra câu chứng minh.', sk:'Bằng chứng', c:'#6A48CC'},
    12:{t:'Summary Auditor', ic:'📋', lv:'Evaluate', d:'Tìm và sửa chỗ sai trong bản tóm tắt.', sk:'Tóm tắt', c:'#D63A68'}
  }
};
const SG_LV = ['Remember','Understand','Apply','Analyze','Evaluate'];
const SG_EV = {L:['10','12'], R:['8','9','11']};      // game chấm thêm câu bằng chứng
let SGX = null;                                       // lượt chơi hiện tại
function sgS(tid){ return tid.replace('PRE-','')[0]; }
function sgU(tid){ return window.EX_GAMES[tid.replace('PRE-','')] || {g:{}, s:[]}; }
function sgList(tid){ const a = sgS(tid)==='L' ? ['1','2','3'] : ['1']; return a.concat(Object.keys(sgU(tid).g)).sort((x,y)=>x-y); }
function sgRec(tid, id){ return ((state.skillGames||{})[tid]||{})[id] || null; }
function sgRatio(tid){ const L = sgList(tid); return L.length ? L.filter(id=>sgRec(tid,id)).length/L.length : 0; }
function sgPct(r){ return r && r.tot ? Math.round(r.sc/r.tot*100) : 0; }
function sgReport(tid){
  const L = sgList(tid).filter(id=>sgRec(tid,id)); if(!L.length) return '';
  return `${L.length}/${sgList(tid).length} game (${L.map(id=>`${SG[sgS(tid)][id].t} ${sgPct(sgRec(tid,id).first)}%`).join(', ')})`;
}

/* ---------- trộn, phím, chữ ---------- */
const sgEl = id=> document.getElementById(id);
function sgOpts(o, w){ return shuffle(o.map((t,i)=>({t, ok:i===0, w:(w||[])[i]||''}))); }
function sgNorm(s){ return tkNorm(ivyNum(String(s||''))); }
const SG_PIC = g=> `<span class="sg-ic" style="--c:${g.c}">${g.ic}</span>`;

/* ---------- giọng đọc ---------- */
const TTS = {v:null, on:false, tok:0};
function ttsVoices(){
  if(!('speechSynthesis' in window)) return [];
  const all = speechSynthesis.getVoices().filter(v=>/^en/i.test(v.lang)), gb = all.filter(v=>/en[-_]GB/i.test(v.lang)), ok = gb.concat(all.filter(v=>!gb.includes(v)));
  const fe = v=> /female|amy|emma|libby|sonia|hazel|susan|kate|serena|martha|samantha|zira|aria|jenny/i.test(v.name), a = ok.find(fe) || ok[0], b = ok.find(v=>v!==a && !fe(v)) || ok.find(v=>v!==a) || a;
  return [a, b];
}
try{ speechSynthesis.getVoices(); }catch(e){}
function ttsStop(){ TTS.tok++; TTS.on = false; try{ speechSynthesis.cancel(); }catch(e){} }
/* đọc lần lượt các câu; mỗi người nói một giọng */
function ttsPlay(lines, o){
  o = o||{}; ttsStop(); if(!('speechSynthesis' in window)){ if(o.end) o.end(false); return; }
  const tok = TTS.tok, V = ttsVoices(); TTS.on = true; let i = 0;
  const next = ()=>{
    if(tok!==TTS.tok) return;
    if(i>=lines.length){ TTS.on = false; if(o.end) o.end(true); return; }
    const L = lines[i], u = new SpeechSynthesisUtterance(L.t), b = L.v==='B';
    u.lang = 'en-GB'; const v = V[b?1:0]; if(v) u.voice = v;
    u.rate = o.rate || .95; if(b && V[0]===V[1]) u.pitch = .75;
    if(o.line) o.line(i); i++;
    let done = false; const go = ()=>{ if(done) return; done = true; clearTimeout(t); setTimeout(next, 260); };
    const t = setTimeout(go, 3000 + L.t.length*140/u.rate); u.onend = go; u.onerror = go; speechSynthesis.speak(u);
  };
  setTimeout(next, 60);
}
function sgStop(){ ttsStop(); if(SGX && !SGX.done) SGX = null; }

/* ---------- mục Game: hai nhóm ---------- */
showGame = function(){
  const tid = state.currentTopic, root = sgEl('gameRoot'); if(!root || !tid) return;
  const m = storage.get('gameTab') || 'skill';
  if(m==='word') showArcade('game'); else { arStop(); sgEl('arcadeRoot').innerHTML = ''; root.innerHTML = '<div id="sgRoot"></div>'; sgHub(); }
  sgTabs(m);
};
function sgTabs(m){
  const root = sgEl('gameRoot'), d = document.createElement('div'); d.className = 'sg-tabs'; d.setAttribute('role','tablist');
  d.innerHTML = `<button class="${m==='skill'?'on':''}" data-g="skill">🎯 Game kỹ năng ${sgS(state.currentTopic)==='L'?'Listening':'Reading'}</button><button class="${m==='word'?'on':''}" data-g="word">🎮 Game từ vựng</button>`;
  root.prepend(d); d.querySelectorAll('button').forEach(b=> b.onclick = ()=>{ clearAllTimers(); storage.set('gameTab', b.dataset.g); showGame(); });
}
function sgHub(){
  SGX = null; ttsStop();
  const tid = state.currentTopic, S = sgS(tid), U = sgU(tid), L = sgList(tid), box = sgEl('sgRoot'); if(!box) return;
  const done = L.filter(id=>sgRec(tid,id)), weak = done.slice().sort((a,b)=>sgPct(sgRec(tid,a).first)-sgPct(sgRec(tid,b).first))[0], next = L.find(id=>!sgRec(tid,id));
  const tip = next ? `Tiếp theo: <b>${SG[S][next].t}</b>` : weak && sgPct(sgRec(tid,weak).first)<80 ? `Nên luyện lại: <b>${SG[S][weak].t}</b> (${SG[S][weak].sk.toLowerCase()})` : 'Em đã chơi hết các game của unit này.';
  box.innerHTML = `
    <div class="sg-top"><div class="grow"><h3>${S==='L'?'Tai thính, đầu nhanh':'Đọc kỹ, nghĩ sâu'}</h3>
      <p>Đã chơi ${done.length}/${L.length} game của unit. ${tip}</p></div><div class="pr-ring" style="--p:${Math.round(done.length/L.length*100)}"><span>${Math.round(done.length/L.length*100)}%</span></div></div>
    ${SG_LV.map(lv=>{ const G = L.filter(id=>SG[S][id].lv===lv); if(!G.length) return ''; return `<h4 class="sg-lv">${lv}<small>${{Remember:'Nhớ',Understand:'Hiểu',Apply:'Vận dụng',Analyze:'Phân tích',Evaluate:'Đánh giá'}[lv]}</small></h4><div class="sg-grid">${G.map(id=>{
      const g = SG[S][id], r = sgRec(tid,id);
      return `<button class="sg-card" data-id="${id}" style="--c:${g.c}">${SG_PIC(g)}<span class="grow"><b>${g.t}</b><small>${g.d}</small>${r?`<em>Lần đầu ${sgPct(r.first)}% · Tốt nhất ${sgPct(r.best)}%</em>`:''}</span><span class="sg-go">${r?'↻':'▶'}</span></button>`; }).join('')}</div>`; }).join('')}
    ${sgProfile(S)}
    <p class="sg-src">${S==='L'?'Bài nghe':'Bài đọc'} trong game (“${escHtml(U.title||'')}”) do web tự soạn để luyện thêm, không lấy từ giáo trình.${S==='L'?' Âm thanh là giọng máy của trình duyệt.':''}</p>`;
  box.querySelectorAll('.sg-card').forEach(b=> b.onclick = ()=> sgIntro(b.dataset.id));
}
function sgProfile(S){   // độ chính xác lần đầu theo từng kỹ năng, gộp mọi unit
  const A = {};
  TOPICS.filter(t=>sgS(t.id)===S).forEach(t=> Object.entries((state.skillGames||{})[t.id]||{}).forEach(([id,r])=>{ const a = A[id] = A[id]||{sc:0,tot:0}; a.sc += r.first.sc; a.tot += r.first.tot; }));
  const L = Object.entries(A).filter(x=>x[1].tot).map(([id,a])=>({id, p:Math.round(a.sc/a.tot*100)})).sort((a,b)=>a.p-b.p); if(!L.length) return '';
  return `<details class="sg-prof"><summary>Kỹ năng của em (tính theo lần chơi đầu, mọi unit)</summary>${L.map(x=>`<div class="sg-pr"><span>${SG[S][x.id].sk}</span><i><b style="width:${x.p}%"></b></i><em>${x.p}%</em></div>`).join('')}<p>Đây là kết quả game, không phải điểm IELTS.</p></details>`;
}
function sgIntro(id){
  const tid = state.currentTopic, S = sgS(tid), g = SG[S][id], box = sgEl('sgRoot'), noTts = S==='L' && !('speechSynthesis' in window);
  const G = {L:{6:'Đọc các chỗ trống trước. Chọn loại thông tin em nghĩ sẽ nghe được, rồi mới mở bài nghe.',9:'Mỗi mục có ba thông tin. Một là đáp án, một là thông tin gây nhiễu, một không được nói như vậy.',7:'Nghe theo thứ tự và đặt từng mục vào đúng chỗ.',12:'Chọn đáp án, rồi chọn câu trong bài nghe chứng minh cho đáp án đó. Hai phần chấm riêng.',10:'Chú ý những lời nói lảng, nói giảm và chỗ đổi ý. Sau đó chọn câu cho thấy điều đó.'},
    R:{5:'Đọc câu hỏi rồi bấm vào câu trong bài chứa thông tin.',8:'Chọn nhận định, rồi bấm vào câu chứng minh trong bài. Hai phần chấm riêng.',9:'Chọn đáp án, rồi bấm vào câu cho thấy điều đó.',11:'Chọn đáp án, rồi bấm vào câu chứng minh. Hai phần chấm riêng.',3:'Chọn vai trò cho từng phần của câu, rồi trả lời câu hỏi về ý.',2:'Chọn nghĩa của từ, rồi bấm vào vế câu giúp em đoán ra nghĩa đó.'}}[S][id] || g.d;
  box.innerHTML = `<div class="sg-play"><button class="crumb show" id="sgBack">← Chọn game khác</button>
    <div class="sg-intro">${SG_PIC(g)}<h3>${g.t}</h3><p>${G}</p>${noTts?'<p class="rt-bad">Trình duyệt này không đọc được thành tiếng. Em mở bằng Chrome, Edge hoặc Safari nhé.</p>':''}
      <div class="sg-modes"><button data-m="practice"><b>🌱 Luyện tập</b><small>${S==='L'?'Nghe lại thoải mái, nghe chậm được, có gợi ý. ':'Có gợi ý. '}Chữa ngay sau mỗi câu.</small></button>
      <button data-m="check"><b>🎯 Kiểm tra</b><small>${S==='L'?'Nghe tối đa 2 lần, không gợi ý. ':'Không gợi ý. '}Xem chữa bài ở cuối.</small></button></div></div></div>`;
  sgEl('sgBack').onclick = sgHub;
  box.querySelectorAll('[data-m]').forEach(b=> b.onclick = ()=> sgStart(id, b.dataset.m));
}

/* ---------- chạy một lượt ---------- */
function sgStart(id, mode){
  const tid = state.currentTopic, S = sgS(tid), U = sgU(tid);
  ttsStop();
  SGX = {tid, id, S, U, mode, i:0, res:[], plays:{}, hints:0, done:false};
  SGX.steps = sgBuild(SGX);
  sgStep();
}
function sgNeedText(){ const {S,id} = SGX; return !( (S==='L' && +id<=4) || (S==='R' && +id<=4) ); }
function sgStep(){
  const X = SGX, st = X.steps[X.i], g = SG[X.S][X.id], full = sgNeedText();
  if(!full) ttsStop();
  const old = full && sgEl('sgMat') && sgEl('sgMat').dataset.k===X.id+X.mode;
  if(!old){
    sgEl('sgRoot').innerHTML = `<div class="sg-play"><div class="tk-bar"><button class="crumb show" id="sgBack">← Dừng chơi</button><span class="tk-pos" id="sgPos"></span></div>
      <div class="sg-h" style="--c:${g.c}">${SG_PIC(g)}<b>${g.t}</b><span class="sg-mode">${X.mode==='check'?'🎯 Kiểm tra':'🌱 Luyện tập'}</span></div>
      <div class="sg-dots" id="sgDots"></div>
      <div class="${full?(X.S==='R'?'sg-two':'sg-one'):'sg-one'}">${full?`<div id="sgMat" data-k="${X.id+X.mode}">${X.S==='R'?sgPassage():sgPlayer()}</div>`:''}<div class="sg-q" id="sgQ"></div></div></div>`;
    sgEl('sgBack').onclick = sgHub;
    if(full && X.S==='L') sgPlayerBind();
  }
  sgEl('sgPos').textContent = X.steps.length>1 ? `Câu ${X.i+1}/${X.steps.length}` : '';
  sgEl('sgDots').innerHTML = X.steps.length>1 ? X.steps.map((_,j)=>`<i class="${j<X.i?(X.mode==='check'?'past':X.res[j]&&X.res[j].sc===X.res[j].tot?'ok':'no'):j===X.i?'now':''}"></i>`).join('') : '';
  document.querySelectorAll('#sgMat .sg-s').forEach(x=> x.classList.remove('pick','key','bad'));
  const q = sgEl('sgQ');
  q.innerHTML = `<div id="sgBody">${st.html()}</div><div class="sg-fb" id="sgFb" aria-live="polite"></div><div class="tk-foot">${X.mode==='practice'&&st.hint?'<button class="ar-btn ghost" id="sgHint">💡 Gợi ý</button>':''}<button class="ar-btn big" id="sgOk">${X.mode==='check'?(X.i===X.steps.length-1?'Nộp bài':'Chốt, sang câu sau'):'Kiểm tra'}</button></div>`;
  if(st.bind) st.bind(sgEl('sgBody'));
  if(sgEl('sgHint')) sgEl('sgHint').onclick = ()=>{ X.hints++; sgEl('sgFb').innerHTML = `<p class="hint">💡 ${typeof st.hint==='function'?st.hint():st.hint}</p>`; sgEl('sgHint').disabled = true; };
  sgEl('sgOk').onclick = ()=>{
    const r = st.read();
    if(r.miss){ sgEl('sgFb').innerHTML = `<p class="hint">${r.miss}</p>`; return; }
    X.res[X.i] = r; if(r.words) r.words.forEach(([w,ok])=> learnCredit(w, ok, 'sg'));
    if(X.mode==='check') return sgNext();
    if(st.lock) st.lock(r);
    sgEl('sgBody').querySelectorAll('button:not([data-say]):not([data-keep]),select,input').forEach(b=> b.disabled = true);
    const good = r.sc===r.tot && (!r.et || r.ev===r.et);
    sgEl('sgFb').innerHTML = `<div class="fb ${good?'ok':r.sc?'half':'no'}"><b>${good?'✓ Đúng rồi!':r.tot===1?(r.sc?'Đáp án đúng, bằng chứng chưa đúng.':'✗ Chưa đúng.'):`Đúng ${r.sc}/${r.tot}.`}</b>${r.why?`<div>${r.why}</div>`:''}</div>`;
    const b = sgEl('sgOk'); if(sgEl('sgHint')) sgEl('sgHint').remove(); b.textContent = X.i===X.steps.length-1 ? 'Xem kết quả' : 'Câu tiếp theo →'; b.onclick = sgNext; b.focus({preventScroll:true});
  };
  if(st.auto && !(X.mode==='check' && false)) setTimeout(()=>{ if(SGX===X && X.steps[X.i]===st) st.auto(); }, 450);
}
function sgNext(){ SGX.i++; if(SGX.i<SGX.steps.length) sgStep(); else sgFinish(); }
function sgFinish(){
  const X = SGX, sum = k=> X.res.reduce((a,r)=>a+(r[k]||0),0), sc = sum('sc'), tot = sum('tot'), ev = sum('ev'), et = sum('et');
  ttsStop(); X.done = true;
  const rec = {sc, tot, ev, et, mode:X.mode, hints:X.hints, at:Date.now()};
  const T = (state.skillGames = state.skillGames||{})[X.tid] = (state.skillGames||{})[X.tid]||{}, r = T[X.id], first = !r;
  if(first) T[X.id] = {n:1, first:rec, best:rec, last:rec}; else { r.n++; r.last = rec; if(sc/Math.max(1,tot) > sgPct(r.best)/100) r.best = rec; }
  const acc = tot?sc/tot:0, xp = Math.round(sc*3 + ev*2) + (first?10:0); if(xp) addXp(xp); saveProgress(); updateSectionScores(); sfxCelebrate(acc>=.9?3:acc>=.7?2:1); if(acc>=.7) fireConfetti(acc>=.9?40:22);
  const L = sgList(X.tid), nx = L.find(id=>!sgRec(X.tid,id));
  sgEl('sgRoot').innerHTML = `<div class="sg-play"><div class="ar-result"><h3>${acc>=.9?'Xuất sắc! 🏆':acc>=.7?'Giỏi lắm! 🎉':acc>=.4?'Cố thêm chút nữa! 💪':'Xem chữa bài rồi thử lại nhé! 🌱'}</h3>
      <div class="sg-kpi"><div><b>${sc}/${tot}</b><span>Trả lời đúng</span></div>${et?`<div><b>${ev}/${et}</b><span>${X.id==='6'&&X.S==='L'?'Đoán đúng loại thông tin':'Bằng chứng đúng'}</span></div>`:''}<div><b>+${xp}</b><span>XP</span></div></div>
      <p>${first?`Đây là kết quả lần đầu${X.hints?`, em dùng ${X.hints} gợi ý`:''}.`:`Lần đầu em đạt ${sgPct(T[X.id].first)}%, tốt nhất ${sgPct(T[X.id].best)}%.`}</p></div>
    <div class="tk-foot center"><button class="ar-btn" id="sgAgain">↻ Chơi lại</button>${nx?`<button class="ar-btn" id="sgNx">Tiếp: ${SG[X.S][nx].t} →</button>`:''}<button class="ar-btn ghost" id="sgAll">Chọn game khác</button></div>
    <h4 class="sg-lv">Chữa bài</h4><ol class="sg-rev">${X.res.map((r,i)=>`<li class="${r.sc===r.tot?'ok':'no'}"><b>${r.q||''}</b>${r.mine!=null?`<div>Em trả lời: ${r.mine||'(bỏ trống)'}${r.sc===r.tot||r.right==null?'':` · Đáp án: <b>${r.right}</b>`}</div>`:''}${r.why?`<div class="why">${r.why}</div>`:''}</li>`).join('')}</ol>
    ${sgNeedTextOf(X)?`<details class="sg-tr"><summary>${X.S==='L'?'Xem lời bài nghe':'Xem lại bài đọc'}</summary>${sgScript(X.U, X.S)}</details>`:''}</div>`;
  sgEl('sgAgain').onclick = ()=> sgStart(X.id, X.mode); sgEl('sgAll').onclick = sgHub; if(nx) sgEl('sgNx').onclick = ()=> sgIntro(nx);
  sgEl('sgRoot').scrollIntoView({block:'start', behavior:'smooth'});
}
function sgNeedTextOf(X){ return +X.id>4; }

/* ---------- bài đọc, bài nghe ---------- */
function sgParas(U){ const P = []; U.s.forEach((s,i)=>{ if(s.p || !P.length) P.push([]); P[P.length-1].push(i); }); return P; }
function sgPassage(){
  const U = SGX.U, P = sgParas(U), lab = SGX.id==='6';
  return `<div class="tk-pass sg-pass" tabindex="0"><h4>${escHtml(U.title)}</h4>${P.map((p,k)=>`<p>${lab?`<b class="pl">Đoạn ${k+1}</b> `:''}${p.map(i=>`<span class="sg-s" data-i="${i}">${escHtml(U.s[i].t)}</span>`).join(' ')}</p>`).join('')}</div>`;
}
function sgScript(U, S){
  if(S==='R') return sgParas(U).map(p=>`<p>${p.map(i=>escHtml(U.s[i].t)).join(' ')}</p>`).join('');
  return U.s.map(s=>`<p>${U.sp.length>1?`<b>${escHtml(U.sp[s.v==='B'?1:0])}:</b> `:''}${escHtml(s.t)} ${sayBtn(s.t)}</p>`).join('');
}
function sgPlayer(){
  const X = SGX, n = X.U.s.length, ck = X.mode==='check';
  return `<div class="sg-player"><button class="ar-btn big" id="plGo">▶ Nghe bài</button>${ck?'':'<label><input type="checkbox" id="plSlow"> Nghe chậm</label>'}
    <span class="sg-seg" id="plSeg">${X.U.s.map((_,i)=> ck?`<i data-i="${i}"></i>`:`<button data-keep data-i="${i}" title="Nghe từ câu ${i+1}">${i+1}</button>`).join('')}</span><small id="plMsg">${ck?'Nghe tối đa 2 lần':escHtml(X.U.title)+(X.U.sp.length>1?` · ${X.U.sp.join(' và ')}`:'')}</small></div>`;
}
function sgPlayerBind(){
  const X = SGX, go = sgEl('plGo'), ck = X.mode==='check'; X.n = 0;
  const seg = i=> document.querySelectorAll('#plSeg [data-i]').forEach((b,j)=>{ b.classList.toggle('on', j===i); });
  const play = from=>{
    go.textContent = ck ? '🔊 Đang phát…' : '⏹ Dừng'; if(ck) go.disabled = true;
    ttsPlay(X.U.s.slice(from), {rate: sgEl('plSlow')&&sgEl('plSlow').checked ? .75 : .95, line:i=> seg(from+i), end:()=>{ if(!sgEl('plGo')) return; seg(-1); sgEl('plGo').textContent = '▶ Nghe lại'; if(ck) sgEl('plGo').disabled = X.n>=2; }});
  };
  go.onclick = ()=>{
    if(X.gate && X.gate()) return;
    if(!ck && TTS.on){ ttsStop(); seg(-1); go.textContent = '▶ Nghe bài'; return; }
    X.n++; if(ck) sgEl('plMsg').textContent = `Đã nghe ${X.n}/2 lần`; play(0);
  };
  if(!ck) document.querySelectorAll('#plSeg button').forEach(b=> b.onclick = ()=>{ if(X.gate && X.gate()) return; play(+b.dataset.i); });
}
/* một câu ngắn: nút nghe có giới hạn khi kiểm tra */
function sgSayHtml(){ return `<div class="sg-player small"><button class="ar-btn" id="syGo">▶ Nghe</button>${SGX.mode==='check'?'':'<button class="ar-btn ghost" id="sySlow">🐢 Chậm</button>'}<small id="syMsg"></small></div>`; }
function sgSay(text, v){
  const X = SGX, k = X.i, ck = X.mode==='check'; X.plays[k] = X.plays[k]||0; if(ck && X.plays[k]>=2) return; X.plays[k]++;
  if(ck && sgEl('syMsg')){ sgEl('syMsg').textContent = `Đã nghe ${X.plays[k]}/2 lần`; if(X.plays[k]>=2) sgEl('syGo').disabled = true; }
  ttsPlay([{t:text, v:v||'A'}], {rate: sgSay.slow ? .65 : .92}); sgSay.slow = false;
}
function sgSayBind(text){ sgEl('syGo').onclick = ()=> sgSay(text); if(sgEl('sySlow')) sgEl('sySlow').onclick = ()=>{ sgSay.slow = true; sgSay(text); }; }

/* ---------- mảnh ghép dùng chung ---------- */
function sgPick(o, name){ return `<div class="tk-opts" data-pick="${name||'a'}">${o.map((x,j)=>`<button class="tk-opt" data-v="${j}" aria-pressed="false"><span>${'ABCDEF'[j]}</span>${escHtml(x.t)}</button>`).join('')}</div>`; }
function sgPickBind(box, cb){ box.querySelectorAll('[data-pick]').forEach(g=> g.querySelectorAll('.tk-opt').forEach(b=> b.addEventListener('click', ()=>{ g.querySelectorAll('.tk-opt').forEach(x=>{ x.classList.toggle('sel', x===b); x.setAttribute('aria-pressed', x===b); }); g.dataset.v = b.dataset.v; if(cb) cb(+b.dataset.v, g); }))); }
function sgPicked(name){ const g = document.querySelector(`#sgBody [data-pick="${name||'a'}"]`); return g && g.dataset.v!=null ? +g.dataset.v : null; }
function sgPickLock(name, okIdx){ const g = document.querySelector(`#sgBody [data-pick="${name||'a'}"]`); g.querySelectorAll('.tk-opt').forEach((b,j)=>{ if(j===okIdx) b.classList.add('right'); else if(b.classList.contains('sel')) b.classList.add('wrong'); }); }
function sgSel(opts, attr){ return `<select class="tk-in" ${attr}><option value="">Chọn…</option>${opts.map(o=>`<option>${escHtml(o)}</option>`).join('')}</select>`; }
function sgMarkSel(x, ok, right){ x.classList.add(ok?'good':'bad'); if(!ok) x.insertAdjacentHTML('afterend', `<span class="tk-fix">${escHtml(right)}</span>`); }
function sgQuote(e){ const {U,S} = SGX; return e && e.length ? e.slice(0,2).map(i=>`<q>${escHtml(U.s[i].t)}</q>${S==='L'?' '+sayBtn(U.s[i].t):''}`).join(' ') : ''; }
function sgWrongWhy(o, v){ return v!=null && !o[v].ok && o[v].w ? `Phương án em chọn: ${escHtml(o[v].w)}. ` : ''; }

/* ---------- dựng câu hỏi cho từng game ---------- */
const SG_WEAK = {of:'/əv/',to:'/tə/',for:'/fə/',and:'/ən/',a:'/ə/',an:'/ən/',the:'/ðə/',have:'/əv/',has:'/əz/',was:'/wəz/',were:'/wə/',can:'/kən/',that:'/ðət/',from:'/frəm/',at:'/ət/',as:'/əz/',are:'/ə/',been:'/bɪn/',you:'/jə/',your:'/jə/',but:'/bət/',them:'/ðəm/',than:'/ðən/',should:'/ʃəd/',some:'/səm/',is:'/z/, /s/',in:'/ɪn/, dính vào âm trước',on:'/ɒn/, dính vào âm trước',with:'/wɪð/',by:'/baɪ/',will:'/l/',had:'/əd/',their:'/ðeə/'};
function sgWords(n){ const L = vocabOf(SGX.tid), k = w=> ((state.srs[statusKey(SGX.tid,w.word)]||{}).box)||0; return shuffle(L.slice()).sort((a,b)=>k(a)-k(b)).slice(0, n); }
function sgOthers(w, n, f){ const L = shuffle(vocabOf(SGX.tid).filter(x=>x!==w && x.viet!==w.viet && x.meaning!==w.meaning)); return L.filter(x=>x.pos===w.pos).concat(L.filter(x=>x.pos!==w.pos)).slice(0,n).map(f); }
function sgBuild(X){
  const {S, id, U} = X, G = U.g[id] || [];
  if(S==='L' && id==='1') return sgWords(8).map((w,j)=> j%2 ? sgMeanToSound(w) : sgSoundToMean(w));
  if(S==='L' && id==='2') return sgWords(8).map(sgType);
  if(S==='L' && id==='3') return sgWords(6).map((w,j)=> j%2 ? sgChunks(w) : sgWeakGap(w));
  if(S==='R' && id==='1') return sgWords(10).map((w,j)=> j%2 ? sgCollo(w) : sgDef(w));
  const out = [];
  G.forEach(it=>{
    if(it.k==='mc') out.push(sgMc(it)); else if(it.k==='ctx') out.push(sgCtx(it)); else if(it.k==='xray') out.push(sgXray(it));
    else if(it.k==='mce') out.push(sgMce(it)); else if(it.k==='span') out.push(sgSpan(it)); else if(it.k==='sort') out.push(sgSort(it)); else if(it.k==='order') out.push(sgOrder(it));
    else if(it.k==='fill') out.push(sgFill(it)); else if(it.k==='head') out.push(sgHead(it)); else if(it.k==='map') out.push(sgMap(it)); else if(it.k==='claim') out.push(sgClaim(it)); else if(it.k==='dis') out.push(sgDis(it));
  });
  const pr = G.filter(i=>i.k==='pred'); if(pr.length) out.unshift(sgPred(pr));
  const au = G.filter(i=>i.k==='audit'); if(au.length){ const bad = au.filter(i=>!i.ok); out.unshift(sgAudit(au), ...bad.map(sgFixSum)); }
  return out;
}
const sgWordWhy = w=> `<b>${escHtml(w.word)}</b> <span class="ipa">${escHtml(w.ipa)}</span> ${sayBtn(w.word)} ${escHtml(w.viet)}<br><i>${escHtml(w.example)}</i> ${sayBtn(w.example)}`;
function sgChoice(o, q, extra){ return Object.assign({ html:()=> `<p class="tk-qt">${q}</p>${sgPick(o)}`, bind: b=> sgPickBind(b), lock:()=> sgPickLock('a', o.findIndex(x=>x.ok)) }, extra); }
function sgReadPick(o, q, why, words){ const v = sgPicked(); if(v==null) return {miss:'Em chọn một phương án nhé.'}; const ok = o[v].ok; return {sc:ok?1:0, tot:1, q, mine:escHtml(o[v].t), right:escHtml(o.find(x=>x.ok).t), why:(ok?'':sgWrongWhy(o,v))+why, words:words&&words.map(w=>[w,ok])}; }
function sgSoundToMean(w){
  const o = shuffle([{t:w.viet, ok:true}, ...sgOthers(w,3,x=>({t:x.viet}))]);
  return sgChoice(o, 'Từ em vừa nghe có nghĩa là gì?', { html:()=> `${sgSayHtml()}<p class="tk-qt">Từ em vừa nghe có nghĩa là gì?</p>${sgPick(o)}`, bind:b=>{ sgPickBind(b); sgSayBind(w.word); }, auto:()=> sgSay(w.word), hint:()=>{ ttsPlay([{t:w.example}]); return 'Nghe từ này trong một câu.'; }, read:()=> sgReadPick(o, escHtml(w.word), sgWordWhy(w), [w]) });
}
function sgMeanToSound(w){
  const o = shuffle([{t:w.word, ok:true}, ...sgOthers(w,2,x=>({t:x.word}))]);
  return { html:()=> `<p class="tk-qt">Âm nào có nghĩa là “${escHtml(w.viet)}”?</p><div class="tk-opts sg-snd" data-pick="a">${o.map((x,j)=>`<button class="tk-opt" data-v="${j}" aria-pressed="false" aria-label="Âm ${j+1}"><span>${j+1}</span>🔊 <em>Bấm để nghe</em></button>`).join('')}</div>`,
    bind:b=> sgPickBind(b, v=> ttsPlay([{t:o[v].t}], {rate:.9})), hint:()=> `Nghĩa tiếng Anh: ${escHtml(w.meaning)}`,
    read:()=>{ const r = sgReadPick(o, `“${escHtml(w.viet)}”`, sgWordWhy(w), [w]); if(r.miss) r.miss = 'Em bấm nghe rồi chọn một âm nhé.'; return r; },
    lock:()=>{ sgPickLock('a', o.findIndex(x=>x.ok)); document.querySelectorAll('.sg-snd em').forEach((e,j)=> e.textContent = o[j].t); } };
}
function sgDiff(mine, right){   // chữ nào sai được tô
  const a = [...mine.toLowerCase()], b = [...right.toLowerCase()], m = a.length, n = b.length, D = Array.from({length:m+1},()=>Array(n+1).fill(0));
  for(let i=m-1;i>=0;i--) for(let j=n-1;j>=0;j--) D[i][j] = a[i]===b[j] ? D[i+1][j+1]+1 : Math.max(D[i+1][j], D[i][j+1]);
  let i = 0, j = 0, h = ''; while(j<n){ if(i<m && a[i]===b[j]){ h += escHtml(right[j]); i++; j++; } else if(i<m && D[i+1][j]>=D[i][j+1]) i++; else { h += `<mark>${right[j]===' '?'␣':escHtml(right[j])}</mark>`; j++; } }
  return h;
}
function sgType(w){
  return { html:()=> `${sgSayHtml()}<p class="tk-qt">Gõ từ em nghe được <small>(${escHtml(w.viet)})</small></p><input class="tk-in wide" id="sgT" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Từ em nghe được">`,
    bind:()=>{ sgSayBind(w.word); const t = sgEl('sgT'); t.onkeydown = e=>{ if(e.key==='Enter') sgEl('sgOk').click(); }; t.focus({preventScroll:true}); }, auto:()=> sgSay(w.word),
    hint:()=> `Từ có ${w.word.replace(/ /g,'').length} chữ cái${/ /.test(w.word)?`, gồm ${w.word.split(' ').length} từ`:''}, bắt đầu bằng “${w.word[0]}”.`,
    read:()=>{ const v = sgEl('sgT').value.trim(); if(!v && SGX.mode==='practice') return {miss:'Em gõ thử theo âm nghe được nhé.'}; const ok = tkSame(v, w.word); const plural = !ok && (v.toLowerCase()+'s'===w.word.toLowerCase() || v.toLowerCase()===w.word.toLowerCase()+'s');
      return {sc:ok?1:0, tot:1, q:escHtml(w.viet), mine:escHtml(v), right:escHtml(w.word), why:(ok?'':`Chính tả đúng: <span class="sg-diff">${sgDiff(v, w.word)}</span>${plural?' (nghe kỹ âm /s/ ở cuối)':''}<br>`)+sgWordWhy(w), words:[[w,ok]]}; } };
}
function sgWeakGap(w){
  const t = w.example.split(' '), clean = x=> x.toLowerCase().replace(/[^a-z']/g,'');
  let idx = shuffle(t.map((x,i)=>i).filter(i=> SG_WEAK[clean(t[i])] && i>0)).slice(0,3).sort((a,b)=>a-b); if(!idx.length) return sgChunks(w);
  return { html:()=> `${sgSayHtml()}<p class="tk-qt">Điền những từ nhỏ bị đọc lướt</p><p class="sg-line">${t.map((x,i)=> idx.includes(i)?`<input class="tk-in xs" data-g="${i}" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Từ thứ ${i+1}">${escHtml(x.replace(/^[A-Za-z']+/,''))}`:escHtml(x)).join(' ')}</p>`,
    bind:()=> sgSayBind(w.example), auto:()=> sgSay(w.example), hint:()=> `Các từ có dạng yếu: ${shuffle(idx.map(i=>SG_WEAK[clean(t[i])])).join(' ; ')}`,
    read:()=>{ const I = [...document.querySelectorAll('#sgBody [data-g]')]; if(SGX.mode==='practice' && I.every(x=>!x.value.trim())) return {miss:'Em nghe và điền thử nhé.'}; let sc = 0; I.forEach(x=>{ if(clean(x.value)===clean(t[+x.dataset.g])) sc++; });
      return {sc, tot:I.length, q:'Điền từ nhỏ', mine:I.map(x=>escHtml(x.value||'…')).join(' / '), right:idx.map(i=>clean(t[i])).join(' / '), why:`${escHtml(w.example)} ${sayBtn(w.example)}<br>Đọc nhanh: ${[...new Set(idx.map(i=>clean(t[i])))].map(x=>`<b>${x}</b> ${SG_WEAK[x]}`).join(', ')}`}; },
    lock:()=> document.querySelectorAll('#sgBody [data-g]').forEach(x=> sgMarkSel(x, clean(x.value)===clean(t[+x.dataset.g]), clean(t[+x.dataset.g]))) };
}
function sgChunks(w){
  const t = w.example.split(' '), n = Math.min(6, Math.max(3, Math.round(t.length/2.4))), C = []; let i = 0;
  for(let k=0;k<n;k++){ const m = Math.round((t.length-i)/(n-k)); C.push(t.slice(i,i+m).join(' ')); i += m; }
  return sgSeq(C, 'Nghe rồi xếp các cụm theo đúng thứ tự', { say:w.example, joined:true, why:`${escHtml(w.example)} ${sayBtn(w.example)}<br>Người nói ngắt hơi theo cụm, không đọc rời từng từ.` });
}
/* bấm theo thứ tự để xếp */
function sgSeq(right, q, o){
  const L = shuffle(right.map((t,i)=>({t,i}))), sel = []; if(L.every((x,j)=>x.i===j)) L.reverse(); o = o||{};
  const same = (k,j)=> right[L[k].i]===right[j];
  const draw = ()=>{ sgEl('sqA').innerHTML = sel.length ? sel.map((k,j)=>`<button data-u="${j}">${o.joined?'':`<span>${j+1}</span>`}${escHtml(L[k].t)}</button>`).join('') : '<small>Bấm vào từng mục bên dưới theo thứ tự. Bấm lại để bỏ ra.</small>';
    sgEl('sqB').innerHTML = L.map((x,k)=> sel.includes(k)?'':`<button data-k="${k}">${escHtml(x.t)}</button>`).join('');
    sgEl('sqB').querySelectorAll('button').forEach(b=> b.onclick = ()=>{ sel.push(+b.dataset.k); draw(); }); sgEl('sqA').querySelectorAll('button').forEach(b=> b.onclick = ()=>{ sel.splice(+b.dataset.u,1); draw(); }); };
  return { html:()=> `${o.say?sgSayHtml():''}<p class="tk-qt">${q}</p><div class="sg-seq ${o.joined?'':'col'}" id="sqA"></div><div class="sg-pool ${o.joined?'':'col'}" id="sqB"></div>`, bind:()=>{ draw(); if(o.say) sgSayBind(o.say); }, auto:o.say?()=> sgSay(o.say):null, hint:`Bắt đầu bằng: “${escHtml(right[0])}”`,
    read:()=>{ if(sel.length<L.length) return {miss:'Em xếp hết các mục nhé.'}; const sc = o.joined ? (sel.every((k,j)=>same(k,j))?1:0) : sel.filter((k,j)=>same(k,j)).length; return {sc, tot:o.joined?1:right.length, q, mine:o.joined?escHtml(sel.map(k=>L[k].t).join(' | ')):`đúng chỗ ${sc}/${right.length}`, right:o.joined?escHtml(right.join(' | ')):null, why:o.why||`<ol class="mini">${right.map(x=>`<li>${escHtml(x)}</li>`).join('')}</ol>`}; },
    lock:()=>{ sgEl('sqA').querySelectorAll('button').forEach((b,j)=> b.classList.add(same(sel[j],j)?'ok':'no')); } };
}
function sgOrder(it){ return sgSeq(it.it, it.q); }
function sgDef(w){ const o = shuffle([{t:w.word, ok:true}, ...sgOthers(w,3,x=>({t:x.word}))]); return sgChoice(o, `Từ nào có nghĩa: “${escHtml(w.meaning)}”?`, {hint:()=>`Nghĩa tiếng Việt: ${escHtml(w.viet)}`, read:()=> sgReadPick(o, escHtml(w.meaning), sgWordWhy(w), [w])}); }
function sgCollo(w){
  const full = w.mnemonic.text, gap = full.replace(new RegExp(w.word.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+"(e?s|ed|d)?\\b",'i'),'______'); if(gap===full) return sgDef(w);
  const o = shuffle([{t:w.word, ok:true}, ...sgOthers(w,3,x=>({t:x.word}))]);
  return sgChoice(o, `Hoàn thành cụm từ: “${escHtml(gap)}”<br><small>Từ cần tìm có nghĩa: ${escHtml(w.viet)}</small>`, {hint:()=>`Từ bắt đầu bằng “${w.word[0]}”.`, read:()=> sgReadPick(o, escHtml(gap), `Cụm từ: <b>${escHtml(full)}</b>. `+sgWordWhy(w), [w])});
}
function sgMc(it){
  const o = sgOpts(it.o, it.w), L = SGX.S==='L', miss = it.miss || SGX.id==='12';
  if(miss) return sgChoice(o, escHtml(it.x), {hint:'Hỏi mình: thiếu ý này thì người đọc có hiểu sai cả bài không?', read:()=> sgReadPick(o, escHtml(it.x), it.y?escHtml(it.y):'')});
  return { html:()=> `${L?sgSayHtml():`<blockquote class="sg-src2">${escHtml(it.x)}</blockquote>`}<p class="tk-qt">Câu nào giữ đúng nghĩa của câu ${L?'em nghe':'trên'}?</p>${sgPick(o)}`, bind:b=>{ sgPickBind(b); if(L) sgSayBind(it.x); }, auto:L?()=> sgSay(it.x):null,
    hint:'Để ý từ chỉ mức độ (some, all, only), thời gian, khả năng (may, will), và ai làm gì.', lock:()=> sgPickLock('a', o.findIndex(x=>x.ok)),
    read:()=> sgReadPick(o, escHtml(it.x), `${L?`Câu gốc: <i>${escHtml(it.x)}</i> ${sayBtn(it.x)}<br>`:''}${o.filter(x=>!x.ok&&x.w).map(x=>`✗ ${escHtml(x.t)} <span class="mut">(${escHtml(x.w)})</span>`).join('<br>')}`) };
}
function sgCtx(it){
  const o = sgOpts(it.o), parts = it.x.match(/[^.,;:!?]+[.,;:!?]*\s*/g) || [it.x]; let pos = 0; const c0 = it.x.indexOf(it.c), c1 = c0+it.c.length;
  const P = parts.map(p=>{ const a = pos; pos += p.length; return {p, ok: Math.min(pos,c1)-Math.max(a,c0) > 3}; }); let pick = null;
  const wd = new RegExp('('+it.w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+')','i');
  return { html:()=> `<p class="sg-line big">${P.map((x,j)=>`<button class="sg-cl" data-c="${j}">${escHtml(x.p.trim()).replace(wd,'<b class="hl">$1</b>')}</button>`).join(' ')}</p><p class="tk-qt">1. <b>${escHtml(it.w)}</b> ở đây có nghĩa gì?</p>${sgPick(o)}<p class="tk-qt">2. Bấm vào vế câu phía trên giúp em đoán ra nghĩa đó.</p>`,
    bind:b=>{ sgPickBind(b); b.querySelectorAll('.sg-cl').forEach(x=> x.onclick = ()=>{ pick = +x.dataset.c; b.querySelectorAll('.sg-cl').forEach(y=> y.classList.toggle('pick', y===x)); }); }, hint:'Tìm phần mô tả nguyên nhân, kết quả hoặc ví dụ của từ này.',
    read:()=>{ const v = sgPicked(); if(v==null || pick==null) return {miss: v==null?'Em chọn nghĩa của từ nhé.':'Em bấm chọn vế câu làm manh mối nhé.'}; return {sc:(o[v].ok?1:0)+(P[pick].ok?1:0), tot:2, q:`${escHtml(it.w)}: <i>${escHtml(it.x)}</i>`, mine:escHtml(o[v].t), right:escHtml(it.o[0]), why:`Manh mối: <q>${escHtml(it.c)}</q>`}; },
    lock:()=>{ sgPickLock('a', o.findIndex(x=>x.ok)); document.querySelectorAll('.sg-cl').forEach((x,j)=>{ if(P[j].ok) x.classList.add('key'); else if(j===pick) x.classList.add('bad'); }); } };
}
function sgXray(it){
  const o = sgOpts(it.o), roles = shuffle([...new Set(it.seg.map(s=>s[1]))]);
  return { html:()=> `<p class="tk-qt">1. Chọn vai trò của từng phần trong câu.</p><div class="sg-xr">${it.seg.map((s,j)=>`<div><b>${escHtml(s[0].replace(/^[,\s]+/,''))}</b>${sgSel(roles, `data-x="${j}" aria-label="Vai trò"`)}</div>`).join('')}</div><p class="tk-qt">2. ${escHtml(it.q)}</p>${sgPick(o)}`, bind:b=> sgPickBind(b),
    hint:'Tìm động từ chính trước: phần nằm giữa hai dấu phẩy hoặc sau who, which, that thường không phải động từ chính.',
    read:()=>{ const X = [...document.querySelectorAll('#sgBody [data-x]')], v = sgPicked(); if(X.some(x=>!x.value)||v==null) return {miss:'Em chọn đủ vai trò và trả lời câu hỏi nhé.'}; const sc = X.filter((x,j)=>x.value===it.seg[j][1]).length + (o[v].ok?1:0);
      return {sc, tot:X.length+1, q:escHtml(it.seg.map(s=>s[0]).join(' ').replace(/ ,/g,',')), mine:escHtml(o[v].t), right:escHtml(it.o[0]), why:`Khung câu: ${it.seg.map(s=>`<b>${escHtml(s[0].replace(/^[,\s]+|[,\s]+$/g,''))}</b> <span class="mut">(${escHtml(s[1])})</span>`).join(' + ')}`}; },
    lock:()=>{ document.querySelectorAll('#sgBody [data-x]').forEach((x,j)=> sgMarkSel(x, x.value===it.seg[j][1], it.seg[j][1])); sgPickLock('a', o.findIndex(x=>x.ok)); } };
}
/* bấm câu bằng chứng trong bài đọc, hoặc chọn câu nghe được */
function sgEvid(e){
  const L = SGX.S==='L'; let pick = null;
  const cand = L ? shuffle([e[0], ...shuffle(SGX.U.s.map((_,i)=>i).filter(i=>!e.includes(i) && SGX.U.s[i].t.length>25)).slice(0,2)]) : null;
  return { html: L ? `<p class="tk-qt">Câu nào trong bài nghe chứng minh cho đáp án?</p><div class="tk-opts" data-pick="e">${cand.map((i,j)=>`<button class="tk-opt" data-v="${j}" aria-pressed="false"><span>${j+1}</span>${escHtml(SGX.U.s[i].t)}</button>`).join('')}</div>` : `<p class="tk-qt sg-evq">Bấm vào câu trong bài đọc chứng minh cho đáp án. <b id="evN">Chưa chọn câu.</b></p>`,
    bind(){ if(L) return; const S = document.querySelectorAll('#sgMat .sg-s'); S.forEach(x=>{ x.onclick = ()=>{ pick = +x.dataset.i; S.forEach(y=>y.classList.toggle('pick', y===x)); if(sgEl('evN')) sgEl('evN').textContent = 'Đã chọn 1 câu.'; }; x.tabIndex = 0; x.setAttribute('role','button'); x.onkeydown = ev=>{ if(ev.key==='Enter'||ev.key===' '){ ev.preventDefault(); x.onclick(); } }; }); },
    val(){ return L ? (sgPicked('e')==null ? null : cand[sgPicked('e')]) : pick; }, ok(){ return e.includes(this.val()); },
    lock(){ if(L){ sgPickLock('e', cand.indexOf(e[0])); return; } document.querySelectorAll('#sgMat .sg-s').forEach(x=>{ x.onclick = null; const i = +x.dataset.i; if(e.includes(i)) x.classList.add('key'); else if(i===pick) x.classList.add('bad'); }); } };
}
function sgMce(it){
  const o = sgOpts(it.o, it.w), need = SG_EV[SGX.S].includes(SGX.id) && it.e && it.e.length, E = need ? sgEvid(it.e) : null;
  return { html:()=> `<p class="tk-qt">${escHtml(it.q)}</p>${sgPick(o)}${E?E.html:''}`, bind:b=>{ sgPickBind(b); if(E) E.bind(); }, hint:()=> SGX.S==='L' ? `Nghe kỹ lại câu số ${it.e[0]+1}.` : `Đọc kỹ lại đoạn ${sgParas(SGX.U).findIndex(p=>p.includes(it.e[0]))+1}.`,
    read:()=>{ const v = sgPicked(); if(v==null) return {miss:'Em chọn đáp án nhé.'}; if(E && E.val()==null) return {miss:'Em chọn thêm câu chứng minh nhé.'}; const r = sgReadPick(o, escHtml(it.q), (it.y?escHtml(it.y)+' ':'')+sgQuote(it.e)); if(E){ r.ev = E.ok()?1:0; r.et = 1; if(!E.ok()) r.why = 'Câu bằng chứng em chọn chưa đúng. '+r.why; } return r; },
    lock:()=>{ sgPickLock('a', o.findIndex(x=>x.ok)); if(E) E.lock(); else if(SGX.S==='R') sgEvid(it.e).lock(); } };
}
function sgSpan(it){
  const E = sgEvid(it.e);
  return { html:()=> `<p class="tk-qt">${escHtml(it.q)}</p>${E.html.replace('chứng minh cho đáp án','chứa câu trả lời')}`, bind:()=> E.bind(), hint:()=>`Thông tin nằm ở đoạn ${sgParas(SGX.U).findIndex(p=>p.includes(it.e[0]))+1}.`,
    read:()=> E.val()==null ? {miss:'Em bấm vào một câu trong bài đọc nhé.'} : {sc:E.ok()?1:0, tot:1, q:escHtml(it.q), mine:escHtml(SGX.U.s[E.val()].t), right:escHtml(SGX.U.s[it.e[0]].t), why:escHtml(it.y||'')}, lock:()=> E.lock() };
}
function sgClaim(it){
  const N = it.yn ? {Y:'Yes',N:'No',G:'Not Given'} : {T:'True',F:'False',G:'Not Given'}, K = Object.keys(N), key = !it.yn && it.a==='N' ? 'G' : it.a, E = sgEvid(it.e||[]);
  return { html:()=> `<p class="tk-qt">${escHtml(it.q)}</p><p class="mut">${it.yn?'Nhận định này có khớp với quan điểm của tác giả không?':'Nhận định này có khớp với thông tin trong bài không?'}</p><div class="tk-opts row" data-pick="a">${K.map((k,j)=>`<button class="tk-opt" data-v="${j}" aria-pressed="false">${N[k]}</button>`).join('')}</div><div id="evBox">${E.html}</div>`,
    bind:b=>{ sgPickBind(b, v=>{ sgEl('evBox').style.display = K[v]==='G' ? 'none' : ''; }); E.bind(); }, hint:'Tách nhận định thành từng ý nhỏ: ai, làm gì, khi nào, mức độ nào. Sai một ý là False/No. Bài không nói tới là Not Given.',
    read:()=>{ const v = sgPicked(); if(v==null) return {miss:'Em chọn một nhận định nhé.'}; const g = K[v]==='G'; if(!g && E.val()==null) return {miss:'Em bấm thêm vào câu chứng minh trong bài nhé.'}; const ok = K[v]===key, r = {sc:ok?1:0, tot:1, q:escHtml(it.q), mine:N[K[v]], right:N[key], why:escHtml(it.y||'')}; if(key!=='G'){ r.et = 1; r.ev = !g && E.ok() ? 1 : 0; if(ok && !r.ev) r.why = 'Câu chứng minh em chọn chưa đúng. '+r.why; } return r; },
    lock:()=>{ sgPickLock('a', K.indexOf(key)); if(key!=='G' || (it.e||[]).length) E.lock(); } };
}
function sgSort(it){
  const cats = it.cats || shuffle([...new Set(it.it.map(x=>x.c))]), L = shuffle(it.it.map(x=>({c:x.c, t:x.t || x.e.map(i=>SGX.U.s[i].t).join(' ')})));
  return sgRows(L.map(x=>({t:escHtml(x.t), a:x.c})), cats, escHtml(it.q||'Xếp mỗi ý vào đúng nhóm'));
}
function sgRows(L, cats, q, hint){
  return { html:()=> `<p class="tk-qt">${q}</p><div class="sg-rows">${L.map((x,j)=>`<div><span>${x.t}</span>${sgSel(cats, `data-r="${j}" aria-label="Chọn nhóm"`)}</div>`).join('')}</div>`, bind:()=>{}, hint:hint||(()=>`“${L[0].t}” thuộc nhóm: ${escHtml(L[0].a)}.`),
    read:()=>{ const X = [...document.querySelectorAll('#sgBody [data-r]')]; if(X.some(x=>!x.value)) return {miss:'Em chọn cho tất cả các dòng nhé.'}; const bad = L.filter((x,j)=>X[j].value!==x.a); return {sc:L.length-bad.length, tot:L.length, q, mine:`đúng ${L.length-bad.length}/${L.length}`, why:`<ul class="mini">${L.map(x=>`<li>${x.t} <span class="mut">→ ${escHtml(x.a)}</span></li>`).join('')}</ul>`}; },
    lock:()=> document.querySelectorAll('#sgBody [data-r]').forEach((x,j)=> sgMarkSel(x, x.value===L[j].a, L[j].a)) };
}
function sgHead(it){ return sgRows(it.h.map((h,j)=>({t:`Đoạn ${j+1}`, a:h})), shuffle([...it.h, ...it.d]), `Chọn tiêu đề cho từng đoạn <small>(thừa ${it.d.length} tiêu đề)</small>`, 'Tiêu đề phải bao quát cả đoạn. Tiêu đề chỉ khớp một chi tiết là bẫy.'); }
function sgFill(it){
  const A = it.it.map(x=> x.match(/\[(.+?)\]/)[1]);
  return { html:()=> `<p class="tk-qt">${escHtml(it.q)}</p>${it.it.map((x,j)=>`<p class="sg-line">${escHtml(x).replace(/\[.+?\]/, `<input class="tk-in" data-f="${j}" autocomplete="off" spellcheck="false" autocapitalize="off" aria-label="Chỗ trống ${j+1}">`)}</p>`).join('')}`, hint:()=>`Chữ cái đầu: ${A.map((a,j)=>`(${j+1}) ${a[0]}`).join(', ')}`,
    read:()=>{ const X = [...document.querySelectorAll('#sgBody [data-f]')]; if(SGX.mode==='practice' && X.every(x=>!x.value.trim())) return {miss:'Em điền thử nhé.'}; const sc = X.filter((x,j)=>tkSame(x.value,A[j])).length; return {sc, tot:A.length, q:escHtml(it.q), mine:X.map(x=>escHtml(x.value||'…')).join(' / '), right:A.join(' / '), why:''}; },
    lock:()=> document.querySelectorAll('#sgBody [data-f]').forEach((x,j)=> sgMarkSel(x, tkSame(x.value,A[j]), A[j])) };
}
function sgPred(L){
  const X = SGX, types = shuffle([...new Set([...L.map(x=>x.ty), 'tên người', 'số tiền', 'địa điểm'])]);
  return { html:()=> `<p class="tk-qt">Bước 1: chọn loại thông tin em đoán. Bước 2: nghe và điền.</p><div class="sg-rows pred">${L.map((x,j)=>`<div><span>${escHtml(x.q).replace('___', `<input class="tk-in" data-p="${j}" autocomplete="off" spellcheck="false" autocapitalize="off" disabled aria-label="Chỗ trống ${j+1}">`)}</span>${sgSel(types, `data-ty="${j}" aria-label="Loại thông tin"`)}</div>`).join('')}</div>`,
    bind:b=>{ const T = [...b.querySelectorAll('[data-ty]')]; X.gate = ()=>{ if(T.some(t=>!t.value)){ sgEl('sgFb').innerHTML = '<p class="hint">Em đoán loại thông tin cho cả các chỗ trống rồi mới nghe nhé.</p>'; return true; } sgEl('sgFb').innerHTML = ''; T.forEach(t=> t.disabled = true); b.querySelectorAll('[data-p]').forEach(p=> p.disabled = false); return false; }; },
    hint:()=>`Nghe kỹ câu ${L[0].e[0]+1} cho chỗ trống thứ nhất.`,
    read:()=>{ const P = [...document.querySelectorAll('#sgBody [data-p]')], T = [...document.querySelectorAll('#sgBody [data-ty]')]; if(P.every(p=>p.disabled)) return {miss:'Em đoán loại thông tin rồi bấm Nghe bài nhé.'};
      const sc = P.filter((p,j)=> L[j].a.some(a=> sgNorm(a)===sgNorm(p.value) || tkSame(p.value,a))).length, ev = T.filter((t,j)=>t.value===L[j].ty).length;
      return {sc, tot:L.length, ev, et:L.length, q:'Điền thông tin nghe được', mine:P.map(x=>escHtml(x.value||'…')).join(' / '), right:escHtml(L.map(x=>x.a[0]).join(' / ')), why:`<ul class="mini">${L.map(x=>`<li>${escHtml(x.q).replace('___',`<b>${escHtml(x.a[0])}</b>`)} <span class="mut">(${escHtml(x.ty)})</span> ${escHtml(x.y||'')} ${sgQuote(x.e)}</li>`).join('')}</ul>`}; },
    lock:()=>{ document.querySelectorAll('#sgBody [data-p]').forEach((p,j)=> sgMarkSel(p, L[j].a.some(a=>sgNorm(a)===sgNorm(p.value)||tkSame(p.value,a)), L[j].a[0])); document.querySelectorAll('#sgBody [data-ty]').forEach((t,j)=> sgMarkSel(t, t.value===L[j].ty, L[j].ty)); } };
}
function sgDis(it){ const C = ['đáp án đúng','thông tin gây nhiễu','không được nói như vậy']; const r = sgRows(shuffle(it.it).map(x=>({t:escHtml(x.t), a:x.c})), C, escHtml(it.q), 'Nghe các từ báo hiệu đổi ý: but, actually, until last month, we used to…'); const rd = r.read; r.read = ()=>{ const x = rd(); if(!x.miss) x.why = `<b>${escHtml(it.it[0].t)}</b>. ${escHtml(it.y||'')} ${sgQuote(it.e)}`; return x; }; return r; }
function sgAudit(L){ return sgRows(L.map(x=>({t:escHtml(x.t), a:x.ok?'Khớp với bài':'Sai so với bài'})), ['Khớp với bài','Sai so với bài'], 'Một bạn viết bản tóm tắt này. Đối chiếu từng câu với bài đọc.', 'Kiểm tra từ chỉ mức độ, thời gian và ai là người nói.'); }
function sgFixSum(it){ const o = sgOpts(it.o); return sgChoice(o, `Câu này sai so với bài: <i>${escHtml(it.t)}</i><br>Chọn cách sửa đúng.`, {hint:'Tìm câu tương ứng trong bài rồi so từng ý.', read:()=> sgReadPick(o, escHtml(it.t), escHtml(it.y||''))}); }
/* sơ đồ nông trại Fernhill (Listening Unit 3) */
function sgMap(it){
  const B = {A:[15,44],B:[32,50],C:[68,38],D:[68,50],E:[88,44],F:[18,10],G:[50,10],H:[84,10]}, L = it.it, letters = Object.keys(B), fmt = x=> `<b>${x[0]}</b>`;
  const svg = `<svg class="sg-map" viewBox="0 0 100 72" role="img" aria-label="Bản đồ nông trại có các vị trí từ A đến H, lối vào ở phía nam"><rect width="100" height="72" rx="3" fill="#E9F3DD"/>
    <g fill="none" stroke="#fff" stroke-width="3.6" stroke-linecap="round"><path d="M50 66V44"/><path d="M50 44H15"/><path d="M50 44H88"/><path d="M50 44V32"/><path d="M50 21V19Q36 18 18 12"/><path d="M50 19q9-4 14 0t10-2 10-6"/><path d="M50 32q-9 0-9-5.500t9-5.500"/></g>
    <ellipse cx="50" cy="26.500" rx="6.500" ry="4" fill="#8CC9EC"/><text x="50" y="27.600" class="mt">Pond</text><rect x="42" y="63.500" width="16" height="6" rx="1.500" fill="#26262E"/><text x="50" y="67.600" class="mt w">Entrance</text>
    <g transform="translate(93,60)"><path d="M0-6 2 0H-2Z" fill="#BB0000"/><text y="4" class="mt">N</text></g>
    ${letters.map(k=>`<g><rect x="${B[k][0]-4}" y="${B[k][1]-3.6}" width="8" height="7.200" rx="1.500" fill="#fff" stroke="#BB0000" stroke-width=".7"/><text x="${B[k][0]}" y="${B[k][1]+1.5}" class="ml">${k}</text></g>`).join('')}</svg>`;
  const r = sgRows(L.map(x=>({t:fmt(x), a:x[1]})), letters, 'Nghe hướng dẫn viên và chọn chữ cái cho từng nơi. Em đang đứng ở lối vào (Entrance).', 'Xoay mình theo hướng người nói đang đi: rẽ trái, rẽ phải tính theo hướng đó.'); const h = r.html, rd = r.read;
  r.html = ()=> svg + h(); r.read = ()=>{ const x = rd(); if(!x.miss) x.why = `<ul class="mini">${L.map(p=>`<li><b>${p[0]}: ${p[1]}</b> ${sgQuote([p[2]-1])}</li>`).join('')}</ul>`; return x; }; return r;
}
