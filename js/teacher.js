/* ===================================================================
   TRANG GIÁO VIÊN: lớp, tài khoản học sinh, giao bài, điểm danh
   Báo cáo ở js/teacher-report.js. Dữ liệu ở Firebase chung với web Vocab, cách lưu ghi ở js/fb.js
   =================================================================== */
const $ = i=> document.getElementById(i), E = s=> String(s==null?'':s).replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
var state = {}; const escHtml = E;                       // js/task.js cần hai tên này khi chấm lại bài
const WEB = location.href.replace(/teacher\.html.*$/, '');
const T = {cls:[], acc:{}, stu:{}, asg:{}, days:{}, rng:{}, tab:'home', arg:{}, un:[]};
const UL = Object.fromEntries(window.EX_UNITS.map(u=>[u.skill[0].toUpperCase()+u.unit, u])), WU = Object.fromEntries(window.UNITS.map(u=>[u.id,u]));
const DN = ['CN','T2','T3','T4','T5','T6','T7'], dOf = s=> new Date(s+'T12:00:00'), dShow = s=>{ const d = dOf(s); return `${DN[d.getDay()]} ${d.getDate()}/${d.getMonth()+1}`; }, dAdd = (s,n)=>{ const d = dOf(s); d.setDate(d.getDate()+n); return fbDay(d); };
const hm = t=>{ const d = new Date(t); return `${String(d.getHours()).padStart(2,'0')}:${String(d.getMinutes()).padStart(2,'0')}`; };
const ago = t=>{ if(!t) return 'chưa vào học'; const m = Math.round((Date.now()-t)/6e4); return m<3 ? 'đang học' : m<60 ? m+' phút trước' : m<1440 ? Math.round(m/60)+' giờ trước' : Math.round(m/1440)+' ngày trước'; };
const byName = (a,b)=>{ const k = x=> x.name.trim().split(/\s+/).pop()+' '+x.name; return k(a).localeCompare(k(b),'vi'); };
const clsOf = id=> T.cls.find(c=>c.id===id), clsName = id=> (clsOf(id)||{}).name||'Chưa xếp lớp';
const studs = cid=> Object.values(T.stu).filter(s=> !cid || cid==='all' || (cid==='none' ? !clsOf(s.cls) : s.cls===cid)).sort(byName);
function toast(t){ const e = $('toast'); e.textContent = t; e.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(()=>e.classList.remove('on'), 2600); }
async function copy(t, ok){ try{ await navigator.clipboard.writeText(t); toast(ok||'Đã chép'); }catch(e){ dlg(`<h2>Chép nội dung</h2><textarea rows="12" readonly>${E(t)}</textarea><div class="row end" style="margin-top:12px"><button class="btn g" data-x>Đóng</button></div>`); const a = $('dlg').querySelector('textarea'); a.select(); } }
function dlg(html, on){ const d = $('dlg'); d.innerHTML = html; if(!d.open) d.showModal(); d.querySelectorAll('[data-x]').forEach(b=> b.onclick = ()=> d.close()); if(on) on(d); return d; }
function ask(t, sub, yes){ return new Promise(r=>{ let v = false; const d = dlg(`<h2>${E(t)}</h2><p>${sub}</p><div class="row end"><button class="btn g" data-x>Thôi</button><button class="btn" id="yes">${E(yes)}</button></div>`); $('yes').onclick = ()=>{ v = true; d.close(); }; d.addEventListener('close', ()=>r(v), {once:true}); }); }
const pick = (id, v, opts)=> `<select id="${id}">${opts.map(([a,b])=>`<option value="${E(a)}"${String(a)===String(v)?' selected':''}>${E(b)}</option>`).join('')}</select>`;
const clsOpts = (all)=> [...(all?[['all','Tất cả lớp']]:[]), ...T.cls.map(c=>[c.id,c.name]), ...(studs('none').length?[['none','Chưa xếp lớp']]:[])];
const seg = (id, v, L)=> `<span class="seg" id="${id}">${L.map(([a,b])=>`<button type="button" data-v="${a}" class="${a===v?'on':''}" aria-pressed="${a===v}">${b}</button>`).join('')}</span>`;
const onSeg = (id, f)=> $(id) && $(id).querySelectorAll('button').forEach(b=> b.onclick = ()=> f(b.dataset.v));

/* ---------- đăng nhập: dùng chung tài khoản giáo viên với web Vocab ---------- */
const VOCAB = 'https://ivy-ielts.github.io/Vocab/teacher.html';
function showLogin(msg){
  $('nav').hidden = $('btnOut').hidden = true; $('demo').hidden = true;
  $('app').innerHTML = `<div class="box login"><h1>Đăng nhập giáo viên</h1><p class="mut">Dùng email và mật khẩu của <a href="${VOCAB}">trang giáo viên Vocab</a>.</p>
    <form id="lf"><label class="f">Email<input id="lm" type="email" autocomplete="username" required></label><label class="f">Mật khẩu<input id="lp" type="password" autocomplete="current-password" required></label><p class="err" id="le" role="alert">${E(msg||'')}</p><div class="row"><button class="btn" id="lb">Đăng nhập</button><button class="btn g" type="button" id="lq">Quên mật khẩu</button></div></form>
    <p class="mut sm" style="margin-top:18px">${location.hash==='#mau'?'<button class="lk" type="button" id="dm">Xem thử báo cáo với lớp mẫu</button><br>':''}Học sinh vào <a href="index.html">trang học</a>.</p></div>`;
  if($('dm')) $('dm').onclick = async()=>{ $('dm').disabled = true; $('dm').textContent = 'Đang mở…'; try{ if(!window.demoStart) await new Promise((ok,no)=>{ const s = document.createElement('script'); s.src = 'js/teacher-demo.js'; s.onload = ok; s.onerror = no; document.head.appendChild(s); }); await demoStart(); }catch(e){ console.error(e); showLogin('Chưa mở được lớp mẫu. Tải lại trang giúp mình nhé.'); } };
  $('lq').onclick = async()=>{ const m = $('lm').value.trim(); if(!m) return $('le').textContent = 'Nhập email trước rồi bấm lại nhé.'; try{ await FB.auth.sendPasswordResetEmail(m); toast('Đã gửi email đặt lại mật khẩu'); }catch(x){ $('le').textContent = fbErr(x); } };
  $('lf').onsubmit = async e=>{ e.preventDefault(); $('lb').disabled = true; $('le').textContent = ''; try{ await FB.auth.signInWithEmailAndPassword($('lm').value.trim(), $('lp').value); }catch(x){ if($('le')){ $('le').textContent = fbErr(x); $('lb').disabled = false; } } };
}
FB.ready.then(ok=>{
  if(!ok) return $('app').innerHTML = `<div class="box login"><h1>Chưa kết nối được</h1><p>Mạng đang yếu hoặc bị chặn. Tải lại trang giúp mình nhé.</p></div>`;
  FB.auth.onAuthStateChanged(async u=>{ if(T.demo) return; stop();
    if(!u || fbIsStu(u)) return showLogin(T.msg||''); T.msg = '';
    $('app').innerHTML = '<p class="mut">Đang tải lớp…</p>'; T.me = (u.email||'').toLowerCase(); T.staff = null;
    try{ const d = await FB.db.collection('staff').doc(T.me).get(); T.staff = d.exists ? d.data() : null; if(!d.exists){ const o = await FB.db.collection('staff').doc('_owner').get(); if(o.exists && String(o.data().email).toLowerCase()!==T.me) return denied(); } }catch(e){}
    if(T.staff && T.staff.active===false) return denied(); start(); });
});
function denied(){ stop(); $('nav').hidden = true; $('btnOut').hidden = false; $('app').innerHTML = `<div class="box login"><h1>Chưa có quyền giáo viên</h1><p>Email <b>${E(T.me)}</b> chưa có quyền giáo viên trên web Vocab. Quản lí thêm email này ở mục Quản trị của <a href="${VOCAB}">trang giáo viên Vocab</a> là vào được.</p></div>`; }
$('btnOut').onclick = ()=> T.demo ? location.reload() : FB.auth.signOut();
const TABS = [['home','Tổng quan'],['class','Lớp và học sinh'],['assign','Giao bài'],['attend','Điểm danh'],['report','Báo cáo']];
function stop(){ T.un.forEach(f=>f()); T.un = []; Object.values(T.sub||{}).forEach(L=> L.forEach(f=>f())); T.sub = {}; T.ros = {}; T.doc = {}; T.cls = []; T.stu = {}; T.acc = {}; T.asg = {}; T.att = {}; T.days = {}; }
/* quyền xem lớp giống web Vocab: quản lí và người được xem tất cả lớp thấy hết, còn lại thấy lớp được giao hoặc lớp mình tạo */
const sees = c=> T.demo || !T.staff || T.staff.role==='admin' || T.staff.allClasses===true || (T.staff.classes||[]).includes(c.id) || c.ownerEmail===T.me;
/* ghép danh sách lớp + hồ sơ học tập thành T.stu, T.acc */
function build(){ T.stu = {}; T.acc = {}; T.days = {};
  T.cls.forEach(c=> Object.entries(T.ros[c.id]||{}).forEach(([uid,r])=>{ const d = (T.doc[c.id]||{})[uid]||fbRead({}); T.acc[uid] = {email:r.email, pass:r.password, name:r.name, login:r.username}; T.days[uid] = d.days;
    T.stu[uid] = {uid, name:r.name, email:r.email, cls:c.id, at:r.at, on:!(c.xoff||{})[uid], sum:d.sum, sw:d.sw, seen:d.seen, dev:d.dev}; })); }
function start(){
  let shown = false; T.ready = T.ready||{}; const need = ()=> T.cls.every(c=> T.ros[c.id] && T.doc[c.id]), upd = ()=>{ if(!need()) return; build(); if(!shown){ shown = true; $('nav').hidden = $('btnOut').hidden = false; route(); } else soft(); };
  const fail = (c,k)=> e=>{ console.warn(k, c, e.code); (k==='roster'?T.ros:T.doc)[c] = {}; upd(); };
  T.un.push(FB.db.collection('classes').onSnapshot(q=>{
    /* lớp vừa tạo: chờ Firebase ghi xong rồi mới mở danh sách, nếu không sẽ bị từ chối */
    T.cls = q.docs.filter(d=> T.sub[d.id] || !(d.metadata&&d.metadata.hasPendingWrites)).map(d=>Object.assign({id:d.id}, d.data())).filter(c=> c.app==='ext' && sees(c)).sort((a,b)=>a.name.localeCompare(b.name,'vi',{numeric:true}));
    Object.keys(T.sub).filter(i=> !clsOf(i)).forEach(i=>{ T.sub[i].forEach(f=>f()); delete T.sub[i]; delete T.ros[i]; delete T.doc[i]; });
    T.cls.forEach(c=>{ T.att[c.id] = c.xatt||{}; if(T.sub[c.id]) return; const i = c.id;
      T.sub[i] = [fbCls(i).collection('roster').onSnapshot(q=>{ T.ros[i] = Object.fromEntries(q.docs.map(d=>[d.id, d.data()])); upd(); }, fail(i,'roster')),
        FB.db.collection('students').where('classCode','==',i).onSnapshot(q=>{ T.doc[i] = Object.fromEntries(q.docs.map(d=>[d.id, fbRead(d.data())])); upd(); }, fail(i,'students'))]; });
    upd(); }, e=>{ console.warn('classes', e.code); if(/permission/.test(e.code||'')) denied(); else $('app').innerHTML = `<p class="err">${E(fbErr(e))}</p>`; }));
}
/* dữ liệu đổi trong lúc đang xem: chỉ vẽ lại trang Tổng quan, các trang khác đợi bấm */
function soft(){ clearTimeout(soft.t); soft.t = setTimeout(()=>{ if(T.tab==='home' && !$('dlg').open) route(); }, 1500); }
function go(tab, arg){ T.tab = tab; T.arg = arg||{}; route(); scrollTo(0,0); }
function route(){
  $('nav').innerHTML = TABS.map(([k,l])=>`<button type="button" class="${T.tab===k?'on':''}" ${T.tab===k?'aria-current="page"':''} data-k="${k}">${l}</button>`).join('');
  $('nav').querySelectorAll('button').forEach(b=> b.onclick = ()=> go(b.dataset.k));
  ({home:vHome, class:vClass, assign:vAssign, attend:vAttend, report:vReport})[T.tab]();
}
const sLink = s=> `<button type="button" class="lk" data-stu="${s.uid}">${E(s.name)}</button>`;
document.addEventListener('click', e=>{ const b = e.target.closest('[data-stu]'); if(b){ if($('dlg').open) $('dlg').close(); R.scope = b.dataset.stu; R.cls = (T.stu[R.scope]||{}).cls||'all'; R.v = 'sum'; go('report'); } });
document.addEventListener('pointerover', e=>{ const b = e.target.closest('[data-tip]'), t = $('tip'); if(!b){ t.hidden = true; return; } t.textContent = b.dataset.tip; t.hidden = false; const r = b.getBoundingClientRect(); t.style.left = Math.max(8, Math.min(innerWidth-t.offsetWidth-8, r.left+r.width/2-t.offsetWidth/2))+'px'; t.style.top = Math.max(8, r.top-t.offsetHeight-8)+'px'; });

/* ---------- nhật ký học theo ngày: đã có sẵn trong hồ sơ của em ---------- */
async function loadDays(){}
const evs = (uid, from, to)=>{ const D = T.days[uid]||{}, o = []; Object.keys(D).forEach(d=>{ if(d>=from && d<=to) Object.values(D[d].ev||{}).forEach(e=> o.push(Object.assign({}, e, {day:d}))); }); return o.sort((a,b)=>a.t-b.t); };
const mins = (uid, from, to)=> Object.keys(T.days[uid]||{}).filter(d=>d>=from&&d<=to).reduce((a,d)=>a+(T.days[uid][d].m||0),0);

/* ---------- mức hoàn thành hiện tại ---------- */
const SX = ['learn','game','practice','review','pre','post','test'], WX = ['learn','pre','while','post'];
function pctOf(s, u, sec){
  if(/^AT-/.test(u)){ const k = u.replace(/^AT-(.*)-(listening|reading)$/, '$1|$2'), a = ((s.sum||{}).act||{})[k]; return a ? 100 : 0; }
  if(/^t/.test(u)) return Math.max((((s.sw||{})[u])||[])[WX.indexOf(sec)]||0, sec==='learn' && /^t1/.test(u) ? pctOf(s, 'W'+u.slice(4), 'learn') : 0);
  if(sec==='test') return (((s.sum||{}).sc||{})[u]||{}).test ? 100 : 0;
  return (((s.sum||{}).sec||{})[u]||[])[SX.indexOf(sec)]||0;
}
/* tình trạng một bài giao của một em */
function asgState(a, s){
  const due = (a.ext||{})[s.uid]||a.due, E1 = evs(s.uid, fbDay(a.at), '9999'); let last = 0, done = 0;
  a.items.forEach(it=>{ const g = ivGoal(it), ok = pctOf(s, it.u, it.s)>=g; if(!ok) return; done++; const e = E1.find(e=> e.u===it.u && e.s===it.s && (it.s==='test'||it.s==='actual'||(e.p||0)>=g)); if(e) last = Math.max(last, e.t); });
  const all = done===a.items.length; return {due, done, n:a.items.length, at:all?last:0, st: all ? (last>due?'late':'ok') : Date.now()>due ? 'miss' : done ? 'part' : 'wait'};
}
const ASG = {ok:['ok','Đúng hạn'], late:['wa','Nộp trễ'], miss:['no','Quá hạn, chưa xong'], part:['bl','Đang làm'], wait:['','Chưa làm']};
const asgTag = x=> `<span class="tag ${ASG[x.st][0]}">${ASG[x.st][1]}${x.n>1&&x.st!=='ok'&&x.st!=='late'?` ${x.done}/${x.n}`:''}</span>`;
async function loadAsg(cid){ return T.asg[cid] = (await fbAsgs(cid)).map(a=>Object.assign(a,{cid})).sort((a,b)=>b.due-a.due); }
const asgFor = (a)=> studs(a.cid).filter(s=> !a.to || a.to.includes(s.uid));

/* ---------- Tổng quan ---------- */
async function vHome(){
  const my = vHome.n = (vHome.n||0)+1, S = studs().filter(s=>s.on!==false), today = fbDay(), w = dAdd(today,-6);
  if(!S.length) return $('app').innerHTML = `<h1>Tổng quan</h1><p class="lead">Bắt đầu bằng hai việc: tạo lớp, rồi tạo tài khoản cho học sinh.</p><button class="btn" id="g1">Sang mục Lớp và học sinh</button>`, $('g1').onclick = ()=> go('class');
  if(!$('hm')) $('app').innerHTML = '<p class="mut" id="hm">Đang tính…</p>';
  try{ await loadDays(S.map(s=>s.uid), w, today); await Promise.all(T.cls.map(c=> T.asg[c.id] || loadAsg(c.id))); }catch(e){ if(my===vHome.n) $('app').innerHTML = `<p class="err">${E(fbErr(e))}</p>`; return; }
  if(my!==vHome.n || T.tab!=='home') return;
  const A = Object.fromEntries(S.map(s=>[s.uid, agg(evs(s.uid,w,today), mins(s.uid,w,today))])), on = S.filter(s=> evs(s.uid,today,today).length || mins(s.uid,today,today)>=1), sumB = f=> S.reduce((a,s)=>a+f(A[s.uid]),0), c = sumB(x=>x.c), n = sumB(x=>x.n);
  const att = []; S.forEach(s=>{ const x = A[s.uid], idle = s.seen ? Math.floor((Date.now()-s.seen)/864e5) : null, miss = (T.asg[s.cls]||[]).filter(a=> (!a.to||a.to.includes(s.uid)) && asgState(a,s).st==='miss' && a.due>Date.now()-21*864e5).length, why = [];
    if(idle===null) why.push('chưa đăng nhập lần nào'); else if(idle>=3) why.push(`${idle} ngày chưa vào học`); if(miss) why.push(`${miss} bài giao quá hạn`); if(x.n>=15 && x.q<50) why.push(`điểm 7 ngày qua ${x.q}%`); if(why.length) att.push({s, why, w:(miss*2)+(idle===null?1:idle>=3?2:0)+(x.n>=15&&x.q<50?2:0)}); }); att.sort((a,b)=>b.w-a.w);
  $('app').innerHTML = `<div id="hm"></div><h1>Tổng quan</h1><p class="lead">7 ngày gần nhất, tự cập nhật khi học sinh làm bài.</p>
    <div class="kp">${kpi('Học hôm nay', `${on.length}<small>/${S.length} em</small>`)}${kpi('Phút học trung bình', Math.round(sumB(x=>x.m)/S.length), 'mỗi em trong 7 ngày')}${kpi('Bài đã làm', sumB(x=>x.k))}${kpi('Đúng', n?Math.round(c/n*100)+'%':'—', 'bài luyện và bài kiểm tra')}${kpi('Từ mới đã học', sumB(x=>x.w))}</div>
    <div class="g2"><div class="box"><h2>Cần để ý</h2>${att.length?`<ul class="li">${att.slice(0,12).map(x=>`<li><span>${sLink(x.s)} <span class="mut sm">${E(clsName(x.s.cls))}</span></span><span class="sm" style="text-align:right">${E(x.why.join(', '))}</span></li>`).join('')}</ul>${att.length>12?`<p class="mut sm">Còn ${att.length-12} em nữa trong mục Báo cáo.</p>`:''}`:'<p class="mut">Chưa có em nào bị chậm bài hoặc bỏ học quá 3 ngày.</p>'}</div>
    <div class="box"><h2>Các lớp</h2><div class="tw"><table><tr><th>Lớp</th><th class="n">Hôm nay</th><th class="n">Phút/em</th><th class="n">Đúng</th></tr>${T.cls.map(k=>{ const L = S.filter(s=>s.cls===k.id), c = L.reduce((a,s)=>a+A[s.uid].c,0), n = L.reduce((a,s)=>a+A[s.uid].n,0); return `<tr><td><button class="lk" data-cl="${k.id}">${E(k.name)}</button></td><td class="n">${L.filter(s=>on.includes(s)).length}/${L.length}</td><td class="n">${L.length?Math.round(L.reduce((a,s)=>a+A[s.uid].m,0)/L.length):0}</td><td class="n">${n?Math.round(c/n*100)+'%':'—'}</td></tr>`; }).join('')}</table></div></div></div>
    <div class="box"><h2>Hoạt động mới nhất</h2>${feed(S.flatMap(s=>evs(s.uid,dAdd(today,-1),today).map(e=>Object.assign({st:s},e))).sort((a,b)=>b.t-a.t).slice(0,15))}</div>`;
  $('app').querySelectorAll('[data-cl]').forEach(b=> b.onclick = ()=>{ R.scope = 'all'; R.cls = b.dataset.cl; R.v = 'sum'; go('report'); });
}
const kpi = (l, v, sub)=> `<div><span>${l}</span><b>${v}</b>${sub?`<em>${sub}</em>`:''}</div>`;
const evScore = e=> e.b!=null ? `${e.c}/${e.n} · band ${e.b}` : e.w!=null ? `+${e.w} từ` : e.n ? `${e.c}/${e.n}` : e.p!=null ? e.p+'%' : '';
const evName = e=> `${ivUnit(e.u||'')}${e.s==='actual'?'':` · ${IV_SEC[e.s]||e.s}`}${['learn','actual','test','review'].includes(e.s)?'':` · ${e.i||''}`}`;
const evNote = e=> [e.f===0?'làm lại':'', e.v?`rời trang ${e.v} lần`:'', e.end==='abandoned'||e.end==='left'?'bỏ dở':'', e.d?`${Math.round(e.d/60)||1} phút`:''].filter(Boolean).join(', ');
const feed = L=> L.length ? `<div class="tw"><table>${L.map(e=>`<tr><td class="mut sm" style="white-space:nowrap">${e.day!==fbDay()?dShow(e.day)+' ':''}${hm(e.t)}</td>${e.st?`<td>${sLink(e.st)}</td>`:''}<td>${E(evName(e))}</td><td class="n"><b>${evScore(e)}</b></td><td class="mut sm">${E(evNote(e))}</td></tr>`).join('')}</table></div>` : '<p class="mut">Chưa có hoạt động nào.</p>';

/* ---------- Lớp và học sinh ---------- */
const newPass = ()=>{ const A = 'abcdefghjkmnpqrstuvwxyz', D = '23456789', r = n=>{ const a = new Uint32Array(1); crypto.getRandomValues(a); return a[0]%n; }, w = n=> Array.from({length:n}, ()=>A[r(A.length)]).join(''), d = n=> Array.from({length:n}, ()=>D[r(D.length)]).join(''); return w(4)+d(3)+w(3); };
function maker(){ if(!T.mk){ const app = firebase.initializeApp(window.IVY_FB, 'maker'); T.mk = {auth:app.auth(), db:app.firestore()}; T.mk.auth.setPersistence(firebase.auth.Auth.Persistence.NONE); if(window.IVY_EMU){ T.mk.auth.useEmulator('http://127.0.0.1:9099', {disableWarnings:true}); T.mk.db.useEmulator('127.0.0.1', 8085); } } return T.mk; }
const lgn = m=> /@/.test(m||'') ? 'Email' : 'Mã HV'; /* tên đăng nhập là email hoặc mã học viên */
const accMsg = s=>{ const a = T.acc[s.uid]||{}; return `Chào ${s.name}, đây là tài khoản học trên web IVY IELTS Extensive của em:\nTrang học: ${WEB}\n${lgn(a.email)}: ${a.email}\nMật khẩu: ${a.pass}`; };
async function makeStudent(name, email, cid){
  const pass = newPass(), m = maker(), login = fbStuMail(email), c = await m.auth.createUserWithEmailAndPassword(login, pass), uid = c.user.uid;
  try{ await m.db.collection('students').doc(uid).set({name, classCode:cid, app:'ext', email, createdAt:fbNow()}); await fbCls(cid).collection('roster').doc(uid).set({name, email, username:login, password:pass, uid, app:'ext', at:Date.now(), createdAt:fbNow()}); }
  catch(e){ try{ await c.user.delete(); }catch(x){} throw e; }
  T.acc[uid] = {email, pass, name, login}; await m.auth.signOut(); return {uid, name, email, pass};
}
const fbNow = ()=> T.demo ? Date.now() : firebase.firestore.FieldValue.serverTimestamp();
const newCid = name=>{ const b = 'EXT-'+(name.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/gi,'d').toUpperCase().replace(/[^A-Z0-9]+/g,'-').replace(/^-+|-+$/g,'').slice(0,24)||'LOP'); return b+'-'+Math.random().toString(36).slice(2,5).toUpperCase(); };
function vClass(){
  const cid = T.arg.c;
  if(!cid){ const un = studs('none').length;
    $('app').innerHTML = `<div class="row" style="margin-bottom:16px"><div style="flex:1"><h1>Lớp và học sinh</h1><span class="mut">${T.cls.length} lớp, ${studs().length} học sinh</span></div><button class="btn g" id="nc">Tạo lớp</button><button class="btn" id="ns">Tạo tài khoản học sinh</button></div>
      <div class="cls">${T.cls.map(c=>`<button data-c="${c.id}"><b>${E(c.name)}</b><small>${studs(c.id).length} học sinh${c.note?' · '+E(c.note):''}</small></button>`).join('')}${un?`<button data-c="none"><b>Chưa xếp lớp</b><small>${un} học sinh</small></button>`:''}</div>
      ${T.cls.length?'':'<div class="box"><p>Chưa có lớp nào. Bấm <b>Tạo lớp</b> để bắt đầu.</p></div>'}
      ${studs().length?`<div class="box"><div class="bar" style="margin-bottom:8px"><h2 style="margin:0;flex:1">Tìm học sinh</h2><input id="qs" placeholder="Tên, email hoặc mã HV" aria-label="Tìm học sinh"></div><div id="qr"></div></div>`:''}`;
    $('nc').onclick = ()=> editClass(); $('ns').onclick = ()=> addStudents('');
    $('app').querySelectorAll('[data-c]').forEach(b=> b.onclick = ()=> go('class', {c:b.dataset.c}));
    if($('qs')) $('qs').oninput = ()=>{ const q = $('qs').value.trim().toLowerCase(); $('qr').innerHTML = q ? stuTable(studs().filter(s=> (s.name+' '+(s.email||'')).toLowerCase().includes(q)).slice(0,30)) : ''; bindStu(); };
    return; }
  const c = clsOf(cid), L = studs(cid); if(!c && cid!=='none') return go('class');
  $('app').innerHTML = `<button class="lk np" id="bk">← Tất cả lớp</button><div class="row" style="margin:6px 0 16px"><div style="flex:1"><h1>${E(c?c.name:'Chưa xếp lớp')}</h1><span class="mut">${L.length} học sinh${c&&c.note?' · '+E(c.note):''}</span></div>
    ${c?'<button class="btn g s" id="ec">Sửa lớp</button><button class="btn g s" id="dc">Xoá lớp</button>':''}${L.length?'<button class="btn g s" id="pc">In phiếu tài khoản</button><button class="btn g s" id="xc">Xuất Excel</button>':''}<button class="btn" id="ns">Thêm học sinh</button></div>
    <div class="box">${L.length?stuTable(L):'<p class="mut">Lớp chưa có học sinh.</p>'}</div>`;
  $('bk').onclick = ()=> go('class'); $('ns').onclick = ()=> addStudents(cid==='none'?'':cid); if($('ec')) $('ec').onclick = ()=> editClass(c);
  if($('dc')) $('dc').onclick = async()=>{ if(L.length) return dlg('<h2>Lớp còn học sinh</h2><p>Chuyển các em sang lớp khác trước, rồi xoá lớp này.</p><div class="row end"><button class="btn" data-x>Đã hiểu</button></div>'); if(!await ask('Xoá lớp '+c.name+'?', 'Bài giao và điểm danh của lớp này cũng bị xoá và không lấy lại được.', 'Xoá lớp')) return;
    const r = fbCls(cid); try{ const q = await r.collection('assignments').get(); for(const d of q.docs) await d.ref.delete(); await r.delete(); toast('Đã xoá lớp'); go('class'); }catch(e){ toast(fbErr(e)); } };
  if($('pc')) $('pc').onclick = ()=> printCards(L); if($('xc')) $('xc').onclick = ()=> xlsx('Tai-khoan-'+(c?c.name:'chua-xep-lop'), [{n:'Tài khoản', r:[['Họ tên','Email / Mã HV','Mật khẩu','Lớp','Trạng thái'], ...L.map(s=>[s.name, s.email, (T.acc[s.uid]||{}).pass||'', clsName(s.cls), s.on===false?'Đang khoá':'Đang dùng'])]}]);
  bindStu();
}
const stuTable = L=> `<div class="tw"><table><tr><th>Họ tên</th><th>Email / Mã HV</th><th>Mật khẩu</th><th>Lớp</th><th>Vào học</th><th></th></tr>${L.map(s=>`<tr><td>${sLink(s)}${s.on===false?' <span class="tag no">Đang khoá</span>':''}</td><td>${E(s.email)}</td><td><code>${E((T.acc[s.uid]||{}).pass||'—')}</code></td><td>${E(clsName(s.cls))}</td><td class="sm">${s.seen&&Date.now()-s.seen<18e4?'<i class="live"></i>':''}${ago(s.seen)}${s.dev?`<br><span class="mut">${E(s.dev)}</span>`:''}</td><td><button class="btn g s" data-cp="${s.uid}">Chép tin gửi em</button> <button class="btn g s" data-ed="${s.uid}">Sửa</button></td></tr>`).join('')}</table></div>`;
function bindStu(){ document.querySelectorAll('[data-cp]').forEach(b=> b.onclick = ()=> copy(accMsg(T.stu[b.dataset.cp]), 'Đã chép, dán vào Zalo gửi em')); document.querySelectorAll('[data-ed]').forEach(b=> b.onclick = ()=> editStu(T.stu[b.dataset.ed])); }
function editClass(c){ dlg(`<h2>${c?'Sửa lớp':'Tạo lớp'}</h2><form id="cf"><label class="f">Tên lớp<input id="cn" required maxlength="40" value="${E(c?c.name:'')}" placeholder="VD: Extensive 01"></label><label class="f">Ghi chú (không bắt buộc)<input id="co" maxlength="80" value="${E(c?c.note:'')}" placeholder="VD: Tối 2-4-6, phòng 3"></label><p class="err" id="ce"></p><div class="row end"><button type="button" class="btn g" data-x>Thôi</button><button class="btn">Lưu</button></div></form>`, d=>{
  $('cf').onsubmit = async e=>{ e.preventDefault(); const name = $('cn').value.trim(), note = $('co').value.trim(); if(!name) return; if(T.cls.some(x=>x.name.toLowerCase()===name.toLowerCase() && x!==c)) return $('ce').textContent = 'Đã có lớp tên này.'; try{ c ? await fbCls(c.id).update({name,note}) : await fbCls(newCid(name)).set({app:'ext', name, note, ownerEmail:T.me||'', managed:true, strict:true, at:Date.now(), createdAt:fbNow()}); d.close(); toast(c?'Đã lưu':'Đã tạo lớp'); setTimeout(route, 300); }catch(x){ $('ce').textContent = fbErr(x); } }; }); }
function addStudents(cid){
  dlg(`<h2>Tạo tài khoản học sinh</h2><p class="mut">Mỗi dòng một em: họ tên và email, hoặc họ tên và mã học viên. Có thể chép thẳng từ Excel, cột nào trước cũng được. Web tự tạo mật khẩu.</p><form id="af"><label class="f">Danh sách<textarea id="al" rows="7" required placeholder="Nguyễn Minh Anh, minhanh@gmail.com&#10;2600100100, Trần Bảo Long"></textarea></label><label class="f">Lớp${pick('ac', cid, T.cls.map(c=>[c.id,c.name]))}</label><p class="err" id="ae"></p><div class="row end"><button type="button" class="btn g" data-x>Thôi</button><button class="btn" id="ab">Tạo tài khoản</button></div></form>`, ()=>{
    $('af').onsubmit = async e=>{ e.preventDefault(); const bad = [], L = $('al').value.split('\n').map(x=>x.trim()).filter(Boolean).map((l,i)=>{ const m = l.match(/[^\s,;\t<>()]+@[^\s,;\t<>()]+\.[^\s,;\t<>()]+/) || l.match(/\b[A-Za-z]{0,6}\d{5,}\b/), name = m ? l.replace(m[0],' ').replace(/[,;\t<>()]+/g,' ').replace(/^\s*\d{1,3}[.)]?\s+/,'').replace(/\s+/g,' ').trim() : ''; if(!m || name.length<2) bad.push(i+1); return m && {name, email:m[0].toLowerCase()}; });
      if(bad.length) return $('ae').textContent = `Dòng ${bad.join(', ')} thiếu họ tên, hoặc thiếu email / mã HV.`; const dup = L.filter((x,i)=> L.findIndex(y=>y.email===x.email)!==i); if(dup.length) return $('ae').textContent = `Email hoặc mã HV bị lặp: ${dup.map(x=>x.email).join(', ')}`;
      const c = $('ac').value; if(!c) return $('ae').textContent = 'Tạo lớp trước rồi tạo tài khoản nhé.'; const ok = [], no = []; $('ab').disabled = true;
      for(const x of L){ $('ab').textContent = `Đang tạo ${ok.length+no.length+1}/${L.length}…`; try{ ok.push(await makeStudent(x.name, x.email, c)); }catch(err){ no.push([x, fbErr(err)]); } }
      dlg(`<h2>${ok.length?`Đã tạo ${ok.length} tài khoản`:'Chưa tạo được tài khoản nào'}</h2>${no.length?`<div class="err">${no.map(([x,r])=>`${E(x.name)} (${E(x.email)}): ${E(r)}`).join('<br>')}</div>`:''}${ok.length?`<div class="tw"><table><tr><th>Họ tên</th><th>Email / Mã HV</th><th>Mật khẩu</th></tr>${ok.map(s=>`<tr><td>${E(s.name)}</td><td>${E(s.email)}</td><td><code>${s.pass}</code></td></tr>`).join('')}</table></div><p class="mut sm">Mật khẩu xem lại được bất cứ lúc nào trong danh sách lớp.</p>`:''}<div class="row end">${ok.length?'<button class="btn g" id="cpa">Chép tất cả tin gửi các em</button>':''}<button class="btn" data-x>Xong</button></div>`);
      if($('cpa')) $('cpa').onclick = ()=> copy(ok.map(s=>accMsg(s)).join('\n\n'), 'Đã chép'); setTimeout(route, 400); }; });
}
function editStu(s){ const a = T.acc[s.uid]||{};
  dlg(`<h2>${E(s.name)}</h2><form id="ef"><label class="f">Họ tên<input id="en" value="${E(s.name)}" required maxlength="50"></label><label class="f">Lớp${pick('ec2', s.cls||'', T.cls.map(c=>[c.id,c.name]))}</label><p class="sm mut">${lgn(s.email)} đăng nhập: ${E(s.email)} · Mật khẩu: <code>${E(a.pass||'—')}</code></p><p class="err" id="ee"></p><div class="row"><button type="button" class="btn g s" id="ep">Đổi mật khẩu mới</button><button type="button" class="btn g s" id="ek">${s.on===false?'Mở khoá':'Khoá tài khoản'}</button><button type="button" class="btn g s" id="ex" style="color:var(--bad)">Xoá tài khoản</button><span class="sp"></span><button class="btn">Lưu</button></div></form>`, d=>{
    const run = async(f, ok)=>{ try{ await f(); d.close(); toast(ok); setTimeout(route, 400); }catch(e){ if($('ee')) $('ee').textContent = fbErr(e); else toast(fbErr(e)); } }, st = fbStu(s.uid), ac = fbCls(s.cls).collection('roster').doc(s.uid);
    $('ef').onsubmit = e=>{ e.preventDefault(); const name = $('en').value.trim(), cls = $('ec2').value; run(async()=>{ if(cls!==s.cls){ const r = await ac.get(), w = FB.db.batch(); w.set(fbCls(cls).collection('roster').doc(s.uid), Object.assign({}, r.data(), {name})); w.update(st, {name, classCode:cls}); w.delete(ac); if(s.on===false) w.set(fbCls(cls), {xoff:{[s.uid]:true}}, {merge:true}); await w.commit(); } else { await st.set({name}, {merge:true}); await ac.update({name}); } }, 'Đã lưu'); };
    $('ek').onclick = ()=> run(()=> fbCls(s.cls).set({xoff:{[s.uid]:s.on!==false}}, {merge:true}), s.on===false?'Đã mở khoá':'Đã khoá, em ấy không vào học được nữa');
    $('ep').onclick = ()=>{ $('ep').disabled = true; run(async()=>{ const p = newPass(), c = await maker().auth.signInWithEmailAndPassword(a.login, a.pass); await c.user.updatePassword(p); await ac.update({password:p}); a.pass = p; await maker().auth.signOut(); copy(accMsg(s), 'Đã đổi mật khẩu và chép tin gửi em'); }, 'Đã đổi mật khẩu'); };
    $('ex').onclick = async()=>{ if(!await ask(`Xoá tài khoản ${s.name}?`, 'Toàn bộ tiến độ, điểm và nhật ký học của em bị xoá và không lấy lại được. Nếu em chỉ tạm nghỉ thì nên khoá tài khoản.', 'Xoá hẳn')) return;
      try{ try{ const c = await maker().auth.signInWithEmailAndPassword(a.login, a.pass); await st.delete(); await c.user.delete(); }catch(e){ if(!/user-not-found/.test(e.code||'')) throw e; await st.delete(); }
        await ac.delete(); toast('Đã xoá tài khoản'); setTimeout(route, 400); }catch(e){ toast(fbErr(e)); } }; }); }
function printCards(L){ dlg(`<div class="row np" style="margin-bottom:14px"><h2 style="flex:1;margin:0">Phiếu tài khoản</h2><button class="btn g" data-x>Đóng</button><button class="btn" id="pr">In</button></div><div class="cards">${L.map(s=>{ const a = T.acc[s.uid]||{}; return `<div><b>${E(s.name)}</b> · ${E(clsName(s.cls))}<br>Trang học: ${E(WEB.replace(/^https?:\/\//,''))}<br>${lgn(a.email)}: ${E(a.email)}<br>Mật khẩu: <code>${E(a.pass)}</code></div>`; }).join('')}</div>`, ()=>{ $('pr').onclick = ()=>{ document.body.classList.add('pc'); print(); document.body.classList.remove('pc'); }; }); }

/* ---------- Giao bài ---------- */
const unitOpts = ()=> [...Object.keys(UL).map(u=>[u, `${ivUnit(u)}. ${UL[u].title}`]), ...window.UNITS.map(u=>[u.id, `${ivUnit(u.id)}. ${u.title}`]), ...window.EX_ACTUAL.filter(t=>!t.hide).flatMap(t=> ['listening','reading'].filter(k=>t[k]).map(k=>[`AT-${t.id}-${k}`, ivAct(`AT-${t.id}-${k}`)]))];
const secOf = u=> /^AT/.test(u) ? ['actual'] : /^t/.test(u) ? WX : /^W/.test(u) ? SX.filter(k=> k!=='pre' && k!=='post') : SX;
async function vAssign(){
  const cid = T.arg.c || R.cls1 || (T.cls[0]||{}).id; if(!cid || !clsOf(cid)) return $('app').innerHTML = '<h1>Giao bài</h1><p class="lead">Tạo lớp trước rồi quay lại đây giao bài.</p>'; R.cls1 = cid;
  $('app').innerHTML = `<h1>Giao bài</h1><p class="lead">Bài giao hiện ngay ở trang chủ của học sinh. Web tự ghi ai làm đúng hạn, ai trễ.</p><div class="bar"><label>Lớp ${pick('gc', cid, T.cls.map(c=>[c.id,c.name]))}</label><span class="sp"></span><button class="btn" id="ga">Giao bài mới</button></div><div id="gl"><p class="mut">Đang tải…</p></div>`;
  $('gc').onchange = ()=> go('assign', {c:$('gc').value}); $('ga').onclick = ()=> newAssign(cid);
  let L; try{ L = await loadAsg(cid); const S = studs(cid); if(L.length) await loadDays(S.map(s=>s.uid), fbDay(Math.min(...L.map(a=>a.at))), fbDay()); }catch(e){ if($('gl')) $('gl').innerHTML = `<p class="err">${E(fbErr(e))}</p>`; return; }
  if(!$('gl')) return;
  $('gl').innerHTML = L.length ? L.map(a=>{ const S = asgFor(a), X = S.map(s=>asgState(a,s)), k = f=> X.filter(x=>f.includes(x.st)).length; return `<details class="box" style="padding:14px 20px" data-a="${a.id}"${T.arg.o===a.id?' open':''}><summary><span class="row" style="display:inline-flex;width:calc(100% - 24px);vertical-align:middle"><span style="flex:1;min-width:220px">${E(a.title)}<br><span class="mut sm" style="font-weight:500">Hạn ${ivDue(a.due)} · ${a.to?`giao riêng ${S.length} em`:'cả lớp'}</span></span><span class="tag ok">${k(['ok'])} đúng hạn</span>${k(['late'])?`<span class="tag wa">${k(['late'])} trễ</span>`:''}<span class="tag ${k(['miss'])?'no':''}">${k(['miss','part','wait'])} chưa xong</span></span></summary>
      <p class="sm" style="margin-top:12px">Gồm: ${a.items.map(it=>E(ivItem(it))).join('; ')}</p><div class="tw"><table><tr><th>Học sinh</th><th>Tình trạng</th><th>Xong lúc</th><th>Hạn</th><th class="np"></th></tr>${S.map((s,i)=>`<tr><td>${sLink(s)}</td><td>${asgTag(X[i])}</td><td class="sm">${X[i].at?ivDue(X[i].at):X[i].st==='ok'?'trước khi giao':'—'}</td><td class="sm">${ivDue(X[i].due)}${(a.ext||{})[s.uid]?' (gia hạn)':''}</td><td class="np"><button class="btn g s" data-ext="${s.uid}">Gia hạn</button></td></tr>`).join('')}</table></div>
      <div class="row np" style="margin-top:12px"><button class="btn g s" data-rem>Chép tin nhắc em chưa xong</button><button class="btn g s" data-due>Đổi hạn cả lớp</button><button class="btn g s" data-del style="color:var(--bad)">Xoá bài giao</button></div></details>`; }).join('') : '<div class="box"><p class="mut">Lớp này chưa có bài giao nào.</p></div>';
  $('gl').querySelectorAll('[data-a]').forEach(el=>{ const a = L.find(x=>x.id===el.dataset.a), ref = fbAsgCol(cid).doc(a.id), re = ()=> go('assign', {c:cid, o:a.id});
    const askDue = (t, v, f)=> dlg(`<h2>${E(t)}</h2><label class="f">Hạn mới<input type="datetime-local" id="dd" value="${dtv(v)}"></label><div class="row end"><button class="btn g" data-x>Thôi</button><button class="btn" id="dk">Lưu</button></div>`, d=>{ $('dk').onclick = async()=>{ const t = new Date($('dd').value).getTime(); if(!t) return; try{ await f(t); d.close(); re(); }catch(e){ toast(fbErr(e)); } }; });
    el.querySelectorAll('[data-ext]').forEach(b=> b.onclick = ()=>{ const u = b.dataset.ext; askDue('Gia hạn cho '+T.stu[u].name, Math.max(Date.now(), (a.ext||{})[u]||a.due)+864e5, t=> ref.set({xext:{[u]:t}}, {merge:true})); });
    el.querySelector('[data-due]').onclick = ()=> askDue('Đổi hạn: '+a.title, a.due, t=> ref.set(Object.assign(fbAsgOut(Object.assign({}, a, {due:t}))), {merge:true}));
    el.querySelector('[data-del]').onclick = async()=>{ if(await ask('Xoá bài giao này?', 'Kết quả học của các em vẫn còn, chỉ mất phần theo dõi hạn nộp.', 'Xoá')) try{ await ref.delete(); go('assign',{c:cid}); }catch(e){ toast(fbErr(e)); } };
    el.querySelector('[data-rem]').onclick = ()=>{ const N = asgFor(a).filter(s=> !['ok','late'].includes(asgState(a,s).st)); copy(N.length ? `Nhắc bài: ${a.title}\nHạn: ${ivDue(a.due)}\nCác em chưa xong: ${N.map(s=>s.name).join(', ')}\nVào làm tại ${WEB}` : `Cả lớp đã xong bài: ${a.title}`); }; });
}
const dtv = t=>{ const d = new Date(t); return `${fbDay(d)}T${hm(d)}`; };
function newAssign(cid){
  const S = studs(cid), due = new Date(Date.now()+2*864e5); due.setHours(21,0,0,0); let items = [];
  dlg(`<h2>Giao bài cho ${E(clsName(cid))}</h2><div class="f">Bài<div class="row" style="margin-top:5px;font-weight:400">${pick('iu', 'L1', unitOpts())}</div></div><div class="pick" id="is" style="margin-bottom:10px"></div><button class="btn g s" id="ia">+ Thêm vào bài giao</button><ul class="li" id="il" style="margin:8px 0 14px"></ul>
    <label class="f">Tên bài giao<input id="it" maxlength="90" placeholder="Để trống thì web tự đặt tên"></label><label class="f">Hạn nộp<input type="datetime-local" id="ix" value="${dtv(due)}"></label>
    <div class="f">Giao cho<div class="pick" style="margin-top:6px"><label><input type="radio" name="iw" value="all" checked> Cả lớp (${S.length} em)</label><label><input type="radio" name="iw" value="some"> Chọn từng em</label></div></div><div class="pick" id="ip" hidden style="margin-bottom:12px">${S.map(s=>`<label><input type="checkbox" value="${s.uid}"> ${E(s.name)}</label>`).join('')}</div>
    <p class="mut sm">Web coi là xong khi: Learn 90%, Game 50%, Practice 70%, Review 50%, Pre và Post nộp đủ bài, Vocabulary Test và Actual Test làm xong một lần.</p><p class="err" id="ie"></p><div class="row end"><button class="btn g" data-x>Thôi</button><button class="btn" id="ig">Giao bài</button></div>`, d=>{
    const secs = ()=> $('is').innerHTML = secOf($('iu').value).map(s=>`<label><input type="checkbox" value="${s}"${secOf($('iu').value).length===1?' checked':''}> ${s==='learn'&&/^t/.test($('iu').value)?'Từ vựng':IV_SEC[s]}</label>`).join(''), list = ()=>{ $('il').innerHTML = items.map((it,i)=>`<li><span>${E(ivItem(it))}</span><button class="btn g s" data-i="${i}" aria-label="Bỏ">✕</button></li>`).join(''); $('il').querySelectorAll('button').forEach(b=> b.onclick = ()=>{ items.splice(+b.dataset.i,1); list(); }); };
    const add = ()=>{ $('is').querySelectorAll(':checked').forEach(c=>{ const it = {u:$('iu').value, s:c.value}; if(!items.some(x=>x.u===it.u&&x.s===it.s)) items.push(it); c.checked = false; }); list(); };
    $('iu').onchange = secs; secs(); $('ia').onclick = add; d.querySelectorAll('[name=iw]').forEach(r=> r.onchange = ()=> $('ip').hidden = d.querySelector('[name=iw]:checked').value==='all');
    $('ig').onclick = async()=>{ add(); const t = new Date($('ix').value).getTime(), to = $('ip').hidden ? null : [...$('ip').querySelectorAll(':checked')].map(c=>c.value); if(!items.length) return $('ie').textContent = 'Chọn ít nhất một phần để giao.'; if(!t || t<Date.now()) return $('ie').textContent = 'Hạn nộp phải ở sau lúc này.'; if(to && !to.length) return $('ie').textContent = 'Chọn ít nhất một em.';
      const G = {}; items.forEach(it=> (G[it.u] = G[it.u]||[]).push(it.s==='actual'?'':IV_SEC[it.s])); const title = $('it').value.trim() || Object.entries(G).map(([u,s])=> ivUnit(u)+(s[0]?': '+s.join(', '):'')).join('; ').slice(0,120);
      $('ig').disabled = true; try{ await fbAsgCol(cid).add(Object.assign(fbAsgOut({title, items, due:t, at:Date.now(), to}), {createdAt:fbNow()})); d.close(); toast('Đã giao bài'); go('assign', {c:cid}); }catch(e){ $('ie').textContent = fbErr(e); $('ig').disabled = false; } }; });
}

/* ---------- Điểm danh ---------- */
const AT = {p:['ok','Có mặt'], l:['wa','Đi trễ'], e:['bl','Vắng có phép'], a:['no','Vắng không phép']};
async function vAttend(){
  const cid = T.arg.c || R.cls1 || (T.cls[0]||{}).id; if(!cid || !clsOf(cid)) return $('app').innerHTML = '<h1>Điểm danh</h1><p class="lead">Tạo lớp trước rồi quay lại đây.</p>'; R.cls1 = cid; const day = T.arg.d || fbDay(), S = studs(cid);
  $('app').innerHTML = `<h1>Điểm danh</h1><div class="bar" style="margin-top:12px"><label>Lớp ${pick('tc', cid, T.cls.map(c=>[c.id,c.name]))}</label><label>Ngày <input type="date" id="td" value="${day}" max="${fbDay()}"></label><span class="sp"></span><button class="btn g s" id="ta">Cả lớp có mặt</button></div><div id="tb"><p class="mut">Đang tải…</p></div>`;
  $('tc').onchange = ()=> go('attend', {c:$('tc').value, d:day}); $('td').onchange = ()=> go('attend', {c:cid, d:$('td').value});
  let H; try{ H = await loadAtt(cid); }catch(e){ return $('tb') && ($('tb').innerHTML = `<p class="err">${E(fbErr(e))}</p>`); } if(!$('tb')) return; const cur = H[day] = H[day]||{};
  const draw = ()=>{ $('tb').innerHTML = `<div class="box">${S.length?`<div class="tw"><table><tr><th>Học sinh</th><th>${dShow(day)}</th><th class="n">Đã vắng</th><th class="n">Đi trễ</th></tr>${S.map(s=>{ const all = Object.values(H).map(x=>x[s.uid]); return `<tr><td>${sLink(s)}</td><td><span class="pick">${Object.entries(AT).map(([k,[,l]])=>`<label><input type="radio" name="r${s.uid}" data-u="${s.uid}" value="${k}"${cur[s.uid]===k?' checked':''}> ${l}</label>`).join('')}</span></td><td class="n">${all.filter(x=>x==='a'||x==='e').length}</td><td class="n">${all.filter(x=>x==='l').length}</td></tr>`; }).join('')}</table></div>`:'<p class="mut">Lớp chưa có học sinh.</p>'}</div>`;
    $('tb').querySelectorAll('[data-u]').forEach(r=> r.onchange = ()=> put({[r.dataset.u]:r.value})); };
  const put = async o=>{ Object.assign(cur, o); draw(); try{ await fbCls(cid).set({xatt:{[day]:o}}, {merge:true}); toast('Đã lưu điểm danh'); }catch(e){ toast(fbErr(e)); } };
  $('ta').onclick = ()=> S.length && put(Object.fromEntries(S.map(s=>[s.uid,'p']))); draw();
}
async function loadAtt(cid){ return T.att[cid] = JSON.parse(JSON.stringify((clsOf(cid)||{}).xatt||{})); }

/* ---------- xuất Excel ---------- */
async function xlsx(name, sheets){
  if(!window.XLSX) await new Promise((ok,no)=>{ const s = document.createElement('script'); s.src = 'js/vendor/xlsx.mini.min.js'; s.onload = ok; s.onerror = no; document.head.appendChild(s); });
  const wb = XLSX.utils.book_new(); sheets.forEach(s=>{ const ws = XLSX.utils.aoa_to_sheet(s.r); ws['!cols'] = (s.r[0]||[]).map((_,i)=>({wch:Math.min(46, Math.max(9, ...s.r.slice(0,60).map(r=>String(r[i]==null?'':r[i]).length+2)))})); XLSX.utils.book_append_sheet(wb, ws, s.n.replace(/[\\/?*[\]:]/g,' ').slice(0,31)); });
  XLSX.writeFile(wb, name.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').replace(/Đ/g,'D').replace(/[^\w-]+/g,'-')+'.xlsx');
}
