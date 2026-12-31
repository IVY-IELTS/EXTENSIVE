/* ===================================================================
   TÀI KHOẢN HỌC SINH + GỬI KẾT QUẢ CHO CÔ (chỉ chạy khi js/firebase-config.js có cấu hình)
   Lưu: xem phần đầu các hàm lưu trong js/fb.js
   =================================================================== */
PERSIST_KEYS.push('pend','clDay');
const CLOUD = {db:null, busy:false, timer:null, lastAct:Date.now(), snap:null, assigns:[]};
const clOn = ()=> FB.on && currentStudent && currentStudent.cloud;
const clClean = d=>{ const x = Object.assign({}, d); ['savedAt','student','pend','clDay'].forEach(k=> delete x[k]); return x; };
const clStr = uid=> JSON.stringify(clClean(storage.get('p_'+uid)||{}));

/* ---------- đọc trạng thái hiện tại thành danh sách mốc, so với lần trước để biết em vừa làm gì ---------- */
function clIndex(){
  const M = {}, put = (k,sig,ev)=> M[k] = {sig:String(sig), ev}, U = t=> tkUnit(t);
  const act = id=> (window.EX_PRAC_NAME && EX_PRAC_NAME(id)) || (ACTIVITIES.find(a=>a.id===id)||{}).title || ({use:'Sắp xếp câu', dictation:'Dictation', sentence:'Đặt câu theo biểu đồ', sscramble:'Ghép câu biểu đồ', sgap:'Điền từ biểu đồ', struefalse:'Đúng hay sai?', smatch:'Nối nửa câu'})[id] || id;
  TOPICS.forEach(t=>{ const tid = t.id, u = U(tid);
    Object.entries(state.practiceScores[tid]||{}).forEach(([a,x])=> put(`pr|${u}|${a}`, x.at||x.n||1, {u, s:'practice', i:act(a), c:x.correct, n:x.total}));
    const us = (state.useScores||{})[tid], ds = (state.dictScores||{})[tid];
    if(us) put(`pr|${u}|use`, us.at, {u, s:'practice', i:act('use'), c:us.correct, n:us.total});
    if(ds) put(`pr|${u}|dictation`, ds.at, {u, s:'practice', i:act('dictation'), c:Math.round(ds.avg*ds.done/100), n:ds.done, one:1});
    const ss = (state.sentScores||{})[tid]; Object.entries(Object.assign({}, (state.sentX||{})[tid], ss?{sentence:ss}:{})).forEach(([a,x])=> put(`pr|${u}|${a}`, x.at, {u, s:'practice', i:act(a), c:Math.round(x.avg*x.done/100), n:x.done, one:1}));
    ['pre','post'].forEach(p=> Object.entries((((state.taskAns||{})[tid]||{})[p])||{}).forEach(([i,x])=>{ if(!x.f) return;
      const re = (x.n||1)>1, sc = re && TK && TK.st===x ? tkScore(TK.e, x) : null;
      put(`${p}|${u}|${i}`, (x.n||1)+'_'+x.f.sc, {u, s:p, x:+i, i:'Bài '+(+i+1), c:re?(sc?sc.sc:null):x.f.sc, n:re?(sc?sc.tot:null):x.f.tot, f:re?0:1}); }));
    Object.entries(((state.readTasks||{})[tid]||{}).test||{}).forEach(([p,x])=>{ const L = x.last; if(L) put(`test|${u}|${p}`, x.tries, {u, s:'test', i:'Vocabulary Test', c:L.sc, n:L.tot, d:L.dur, v:L.viol||0, end:L.end||'', f:(x.tries||1)<=1?1:0}); });
    Object.entries((state.skillGames||{})[tid]||{}).forEach(([id,x])=> put(`sg|${u}|${id}`, x.n, {u, s:'game', i:(SG[sgS(tid)][id]||{}).t||'Game', c:x.last.sc, n:x.last.tot, f:x.n<=1?1:0}));
    const fk = state.flashKnown||{}, jd = state.journeyDone||{}, k = t.words.filter(w=> fk[tid+'::'+w.word]||jd[tid+'::'+w.word]).length;
    if(k) put(`learn|${u}`, k, {u, s:'learn', i:'Từ mới', k, one:1});
  });
  (state.gameLog||[]).forEach(g=>{ if(!g.topic) return; const x = String(g.game).startsWith('x:') ? (pxData(g.topic, g.game.slice(2))||{}).t||(PX[g.game.slice(2)]||{}).t : (AR_NAMES[String(g.game).replace('a:','')]||g.game); put(`gl|${g.at}`, 1, {u:U(g.topic), s:'game', i:x, c:g.correct, n:g.total}); });
  (state.reviewLog||[]).forEach(r=> put(`rv|${r.at}`, 1, {u:r.scope==='all'?'':U(r.scope), s:'review', i:'Ôn tập', c:r.correct, n:r.total}));
  Object.entries(state.actual||{}).forEach(([k,x])=>{ const [id,sk] = k.split('|'); put(`ac|${k}`, x.n, {u:'AT-'+id+'-'+sk, s:'actual', i:'Actual Test', c:x.last.c, n:40, b:x.last.b, d:x.last.t, f:x.n<=1?1:0}); });
  return M;
}
const AR_NAMES = {race:'Đua thuyền', memory:'Ghép thẻ', bee:'Spelling Bee', meteor:'Mưa thiên thạch', show:'Đố vui truyền hình', arena:'Đấu trường'};
const clDayQ = ()=>{ const d = fbDay(), P = state.pend = state.pend||{}; return P[d] = P[d] || {m:0, ev:{}}; };
function clScan(){
  const M = clIndex(), S = CLOUD.snap; CLOUD.snap = M; if(!S) return; const today = fbDay();
  if(!state.clDay || state.clDay.d!==today){ state.clDay = {d:today, k:{}}; }
  Object.entries(M).forEach(([k,x])=>{ const o = S[k]; if(o && o.sig===x.sig) return;
    const e = Object.assign({t:Date.now()}, x.ev), tid = 'PRE-'+e.u;
    if(e.s==='learn'){ if(state.clDay.k[k]==null) state.clDay.k[k] = o ? +o.sig : 0; e.w = e.k - state.clDay.k[k]; delete e.k; if(e.w<=0) return; }
    if(topicById(tid)) try{ e.p = sectionScores(tid)[e.s]; }catch(err){}
    Object.keys(e).forEach(q=>{ if(e[q]==null || e[q]==='') delete e[q]; });
    const id = k.replace(/[^\w|-]/g,'_') + (e.one ? '' : '_'+x.sig.replace(/\W/g,'_')); delete e.one; clDayQ().ev[id] = e; CLOUD.dirty = 1; });
}
function clSummary(){
  const sec = {}, sc = {}; TOPICS.forEach(t=>{ const u = tkUnit(t.id), s = sectionScores(t.id), v = ['learn','game','practice','review','pre','post','test'].map(k=>s[k]); if(!v.some(Boolean) && !((state.readTasks||{})[t.id])) return; sec[u] = v;
    const o = {}; ['pre','post'].forEach(p=>{ const L = Object.values((((state.taskAns||{})[t.id]||{})[p])||{}).filter(x=>x.f); if(L.length) o[p] = [L.reduce((a,x)=>a+x.f.sc,0), L.reduce((a,x)=>a+x.f.tot,0), L.length, tkTotal(t.id,p)]; });
    const rt = Object.values((((state.readTasks||{})[t.id]||{}).test)||{})[0]; if(rt && rt.first) o.test = [rt.first.sc, rt.first.tot, rt.tries||1, rt.first.viol||0, rt.first.end||'', (rt.best||{}).sc||0];
    const pr = Object.values(state.practiceScores[t.id]||{}); if(pr.length) o.practice = [pr.reduce((a,x)=>a+x.correct,0), pr.reduce((a,x)=>a+x.total,0), pr.length];
    if(Object.keys(o).length) sc[u] = o; });
  const act = {}; Object.entries(state.actual||{}).forEach(([k,x])=>{ const m = r=>({c:r.c, b:r.b, at:r.at}); act[k] = {n:x.n, first:m(x.first), best:m(x.best), last:m(x.last)}; });
  return {at:Date.now(), lv:state.level, xp:state.score, streak:currentStreak(), learned:new Set([...learnedKeys(), ...Object.keys(state.flashKnown||{}), ...Object.keys(state.journeyDone||{})]).size, mastered:masteredAll(), total:totalWordsAll(), due:dueKeys().length,
    weak: weakKeys().slice(0,15).map(k=>{ const w = wordByKey(k).w; return {w:w.word, v:w.viet, n:state.srs[k].wrong||0}; }), sec, sc, act};
}
const clDev = ()=>{ const a = navigator.userAgent; return /iPad/.test(a)||(/Macintosh/.test(a)&&navigator.maxTouchPoints>1) ? 'iPad' : /iPhone/.test(a) ? 'iPhone' : /Android/.test(a) ? 'Android' : /Windows/.test(a) ? 'Windows' : /Mac/.test(a) ? 'Mac' : 'Máy khác'; };

/* ---------- gửi lên ---------- */
async function clPush(){
  if(!clOn() || !CLOUD.db || CLOUD.busy || !CLOUD.pulled) return; clearTimeout(CLOUD.timer); CLOUD.timer = null;
  const uid = currentStudent.id, str = clStr(uid), h = fbHash(str), sy = storage.get('sync_'+uid)||{}; let q = state.pend||{};
  if(sy.h===h && !Object.keys(q).length) return;
  CLOUD.busy = true; state.pend = {}; const at = Date.now();
  try{
    await fbFlushDays(uid, q); q = {};
    if(sy.h!==h){ await fbPutBlob(uid, 'p', str, at); storage.set('sync_'+uid, {h, at}); }
    await fbPutInfo(uid, {sum:JSON.stringify(clSummary()), seen:Date.now(), dev:clDev()});
    CLOUD.bad = 0;
  }catch(e){
    if(state.pend!==q && currentStudent && currentStudent.id===uid) state.pend = clJoin(q, state.pend);
    CLOUD.bad = (CLOUD.bad||0)+1; if(/permission/.test(String(e.code))) clCheck(); console.warn('push', e.code||e);
  }
  CLOUD.busy = false; const d = storage.get('p_'+uid); if(d && currentStudent && currentStudent.id===uid){ d.pend = state.pend; storage.set('p_'+uid, d); }
}
function clJoin(a, b){ Object.entries(b||{}).forEach(([d,x])=>{ const y = a[d] = a[d]||{m:0,ev:{}}; y.m += x.m||0; Object.assign(y.ev, x.ev); }); return a; }
function cloudSchedulePush(ms){ if(!clOn()) return; if(CLOUD.timer && ms>=5000) return; clearTimeout(CLOUD.timer); CLOUD.timer = setTimeout(clPush, ms||45000); }

/* ---------- nhận về ---------- */
async function clPull(uid){
  const info = await fbMe(uid), sy = storage.get('sync_'+uid)||{}, loc = storage.get('p_'+uid), dirty = loc && fbHash(clStr(uid))!==sy.h; let changed = false;
  const b = fbBlobOf(info.raw, 'p');
  if(b && b.at!==sy.at){
    const keep = loc ? {pend:loc.pend, clDay:loc.clDay} : {};
    const m = dirty && sy.at ? fbMerge(clClean(loc), b.data) : b.data; storage.set('p_'+uid, Object.assign({}, m, keep, {savedAt:Date.now()}));
    storage.set('sync_'+uid, {h: dirty&&sy.at ? '' : fbHash(clStr(uid)), at:b.at}); changed = true;
  }
  return {info, changed};
}
async function clEnter(uid){
  const {info, changed} = await clPull(uid), cls = info.clsName, same = currentStudent && currentStudent.id===uid;
  CLOUD.pulled = true;
  if(!same || changed || currentStudent.cls!==cls || currentStudent.name!==info.name){ if(same) currentStudent = null; loginAs({id:uid, name:info.name, cls, cid:info.cls||'', cloud:true}); }
  try{ localStorage.setItem('ivyx_uid', uid); localStorage.removeItem('ivyx_gv'); }catch(e){}
  clAssigns(); cloudSchedulePush(1500);
}
/* giáo viên vào trang học để xem: tiến độ chỉ lưu trên máy, không gửi đi đâu */
function clTeacher(u){
  if(!currentStudent || currentStudent.id!=='gv-'+u.uid || clLocked()) loginAs({id:'gv-'+u.uid, name:(u.email||'').split('@')[0], cls:'Giáo viên', staff:true});
  try{ localStorage.setItem('ivyx_gv', '1'); localStorage.removeItem('ivyx_uid'); }catch(e){}
}
const CL_NOT = 'Tài khoản này chưa được cấp quyền vào web Extensive. Em nhắn cô nhé.';
const clLocked = ()=> document.body.classList.contains('locked');
function clOut(msg){ document.body.classList.add('locked'); if(typeof AT!=='undefined' && document.getElementById('at')){ atSave(); if(typeof rvOff==='function') rvOff(); atClose(); } goHome(); clPush(); const u = currentStudent; currentStudent = null; storage.set('last', null); CLOUD.snap = null; CLOUD.pulled = false; try{ localStorage.removeItem('ivyx_uid'); localStorage.removeItem('ivyx_gv'); }catch(e){}
  document.getElementById('studentChip').textContent = '👤 Đăng nhập'; if(u) document.getElementById('clAsg')?.remove(); showLogin(); if(msg) document.getElementById('loginErr').textContent = msg; }
async function clCheck(){ try{ await fbMe(currentStudent.id); }catch(e){ if(e.kind){ CLOUD.typing = 1; await FB.auth.signOut(); CLOUD.typing = 0; clOut('Tài khoản này đang bị khoá. Em nhắn cô nhé.'); } } }

/* ---------- bài cô giao ---------- */
async function clAssigns(){
  const s = currentStudent; if(!s || !s.cid) return clAsgDraw([]);
  try{ CLOUD.assigns = (await fbAsgs(s.cid)).filter(a=> !a.to || a.to.includes(s.id)); clAsgDraw(CLOUD.assigns); }catch(e){}
}
function clItemPct(it){ const tid = 'PRE-'+it.u;
  if(topicById(tid)){ if(it.s==='test') return Object.values((((state.readTasks||{})[tid]||{}).test)||{}).some(x=>x.first) ? 100 : 0; return sectionScores(tid)[it.s]||0; }
  if(/^AT-/.test(it.u)) return Object.keys(state.actual||{}).some(k=> 'AT-'+k.replace('|','-')===it.u) ? 100 : 0; return null; }
function clAsgDraw(L){
  let el = document.getElementById('clAsg'); if(!el){ el = document.createElement('div'); el.id = 'clAsg'; document.getElementById('reviewBanner').before(el); }
  const now = Date.now(), me = currentStudent && currentStudent.id;
  const R = L.map(a=>{ const due = (a.ext||{})[me]||a.due, P = a.items.map(it=>({it, p:clItemPct(it)})), left = P.filter(x=> x.p==null || x.p<ivGoal(x.it)); return {a, due, P, done:!left.length}; }).filter(x=> !x.done && x.due>now-14*864e5).sort((x,y)=>x.due-y.due);
  el.innerHTML = R.length ? `<div class="cl-asg"><h2>Bài cô giao</h2>${R.map(x=>`<div class="cl-a"><div><b>${escHtml(x.a.title)}</b><small class="${x.due<now?'late':''}">${x.due<now?'Đã quá hạn':'Hạn'} ${ivDue(x.due)}</small></div><div class="cl-i">${x.P.map(({it,p})=>`<button type="button" data-u="${it.u}" data-s="${it.s}" class="${p>=ivGoal(it)?'ok':''}">${p>=ivGoal(it)?'✓ ':''}${escHtml(ivItem(it))}${p!=null&&p<ivGoal(it)&&p>0?` · ${p}%`:''}</button>`).join('')}</div></div>`).join('')}</div>` : '';
  el.querySelectorAll('[data-u]').forEach(b=> b.onclick = ()=>{ const {u,s} = b.dataset, w = /^t[12]-u/.test(u);
    if(w) return location.href = `writing.html#${u}-${s==='learn'?'vocab':s}`; if(/^AT/.test(u)) return document.querySelector('[data-skill="actual"]')?.click();
    openTopic('PRE-'+u); const n = document.querySelector(`nav.sections button[data-panel="${s==='test'?'preread':s}"]`) || [...document.querySelectorAll('nav.sections button')].pop(); if(s==='test') [...document.querySelectorAll('nav.sections button')].pop().click(); else n.click(); });
}

/* ---------- đăng nhập ---------- */
if(FB.on){
  const _show = showLogin, _login = loginAs, _save = saveProgress;
  loginAs = function(s){ if(currentStudent && currentStudent.cloud && currentStudent.id!==s.id) clPush(); CLOUD.snap = null; if(!s.cloud) CLOUD.pulled = false; document.body.classList.toggle('locked', !(s.cloud || s.staff)); _login(s); if(s.cloud) CLOUD.snap = clIndex(); };
  saveProgress = function(){ if(clOn() && CLOUD.snap) try{ clScan(); }catch(e){ console.warn(e); } _save(); if(clOn()) cloudSchedulePush(45000); };
  showLogin = function(){
    clearAllTimers(); const ov = document.getElementById('loginOverlay'), me = currentStudent;
    document.getElementById('loginCard').innerHTML = me && (me.cloud || me.staff) ? `
      <button class="rv-close" id="loginClose" title="Đóng">✕</button><h2>${escHtml(me.name)}</h2><p class="rv-lead">${me.staff ? 'Thầy cô đang xem trang học. Bài làm thử chỉ lưu trên máy này, không vào báo cáo. <a href="teacher.html">Sang trang giáo viên</a>' : `Lớp: <b>${escHtml(me.cls)}</b>. Tiến độ của em tự lưu vào tài khoản, đổi máy vẫn học tiếp được.`}</p>
      <div class="login-err" id="loginErr"></div><div class="pg-actions"><button class="pg-btn alt" id="loginOut">Đăng xuất</button></div>` : `
      <button class="rv-close" id="loginClose" title="Đóng">✕</button><h2>Chào em! 👋</h2>
      <p class="rv-lead">Em đăng nhập bằng email hoặc mã học viên, và mật khẩu cô gửi. Tiến độ tự lưu vào tài khoản, đổi máy vẫn học tiếp được.</p>
      <form id="loginF"><label class="login-field"><span>Email hoặc mã học viên</span><input id="loginName" type="text" autocomplete="username" autocapitalize="off" spellcheck="false" maxlength="80"></label>
      <label class="login-field"><span>Mật khẩu</span><input id="loginPass" type="password" autocomplete="current-password" autocapitalize="off" maxlength="60"></label>
      <label class="cl-see"><input type="checkbox" id="loginSee"> Hiện mật khẩu</label>
      <div class="login-err" id="loginErr" role="alert"></div>
      <div class="pg-actions"><button class="pg-btn go" id="loginGo" style="font-size:15px;padding:12px 28px;">Đăng nhập →</button></div></form>
      <p class="cl-sub">Chưa có tài khoản hoặc quên mật khẩu thì em nhắn cô nhé. · <a href="teacher.html">Dành cho giáo viên</a></p>`;
    ov.classList.add('show'); const $ = i=> document.getElementById(i);
    $('loginClose').onclick = ()=> ov.classList.remove('show');
    if($('loginOut')) return $('loginOut').onclick = async()=>{ $('loginOut').disabled = true; saveProgress(); await clPush(); await FB.auth.signOut(); clOut(); };
    $('loginSee').onchange = e=> $('loginPass').type = e.target.checked ? 'text' : 'password';
    $('loginF').onsubmit = async ev=>{ ev.preventDefault(); const g = $('loginGo'), er = t=> $('loginErr') && ($('loginErr').textContent = t); er('');
      const m = $('loginName').value.trim().toLowerCase(), p = $('loginPass').value.trim(); if(!m || !p) return er('Em nhập đủ email (hoặc mã học viên) và mật khẩu nhé.');
      g.disabled = true; g.textContent = 'Đang vào…'; CLOUD.typing = 1;
      try{ if(!await FB.ready) throw {code:'unavailable'}; CLOUD.db = FB.db; 
        /* học sinh gõ email hoặc mã; thầy cô gõ email giáo viên thì thử vào bằng chính email đó */
        let c; try{ c = await FB.auth.signInWithEmailAndPassword(fbStuMail(m), p); }
        catch(e){ if(!m.includes('@') || !/invalid-credential|wrong-password|user-not-found|invalid-login/.test(String(e.code))) throw e; c = await FB.auth.signInWithEmailAndPassword(m, p); }
        if(fbIsStu(c.user)) await clEnter(c.user.uid); else if(await fbStaff(c.user)) clTeacher(c.user); else throw {kind:'none'}; }
      catch(e){ if(e.kind){ FB.auth.signOut(); er(e.kind==='off' ? 'Tài khoản này đang bị khoá. Em nhắn cô nhé.' : CL_NOT); } else er(fbErr(e)); g.disabled = false; g.textContent = 'Đăng nhập →'; }
      CLOUD.typing = 0; };
    setTimeout(()=> $('loginName') && $('loginName').focus(), 50);
  };
  FB.ready.then(ok=>{ if(!ok) return; CLOUD.db = FB.db;
    FB.auth.onAuthStateChanged(async u=>{ if(CLOUD.typing) return;
      if(!u){ if(currentStudent && (currentStudent.cloud || currentStudent.staff)) clOut(); return; }
      try{ if(fbIsStu(u)) await clEnter(u.uid); else if(await fbStaff(u)) clTeacher(u); else throw {kind:'none'}; }catch(e){ if(e.kind){ CLOUD.typing = 1; await FB.auth.signOut(); CLOUD.typing = 0; clOut(e.kind==='off' ? 'Tài khoản này đang bị khoá. Em nhắn cô nhé.' : CL_NOT); } else CLOUD.retry = 1; } }); });
  /* phút học: chỉ tính khi trang đang mở và em có thao tác hoặc đang nghe */
  ['pointerdown','keydown','scroll','touchstart'].forEach(e=> addEventListener(e, ()=> CLOUD.lastAct = Date.now(), {passive:true, capture:true}));
  setInterval(()=>{ if(!clOn() || document.visibilityState!=='visible') return; if([...document.querySelectorAll('audio')].some(a=>!a.paused)) CLOUD.lastAct = Date.now(); if(Date.now()-CLOUD.lastAct<90000){ clDayQ().m += .25; } }, 15000);
  setInterval(()=>{ if(clOn() && CLOUD.pulled && document.visibilityState==='visible') clCheck(); }, 600000);
  setInterval(()=>{ if(clOn() && CLOUD.retry && navigator.onLine) clEnter(currentStudent.id).then(()=> CLOUD.retry = 0).catch(()=>{}); }, 60000);
  document.addEventListener('visibilitychange', ()=>{ if(document.visibilityState==='hidden') clPush(); });
  const _grid = renderTopicGrid; renderTopicGrid = function(){ _grid.apply(this, arguments); if(clOn()) clAsgDraw(CLOUD.assigns); };
}
