/* LỚP MẪU: dữ liệu bịa để thầy cô xem thử trang giáo viên. Chỉ nằm trong bộ nhớ của trang, tải lại là mất. */
async function demoStart(){
  const M = new Map(), subs = new Set(), wait = ()=> new Promise(r=> setTimeout(r, 5)), cp = x=> JSON.parse(JSON.stringify(x));
  let n = 0; const nid = ()=> 'm'+(++n)+Math.random().toString(36).slice(2,8);
  const mix = (a, b)=>{ Object.entries(b).forEach(([k,v])=>{ a[k] = v && typeof v==='object' && !Array.isArray(v) && a[k] && typeof a[k]==='object' ? mix(a[k], v) : v; }); return a; };
  const fire = p=> subs.forEach(s=>{ if(p.startsWith(s.p+'/') && !p.slice(s.p.length+1).includes('/')) setTimeout(()=> subs.has(s) && s.f(snap(s.p, s.W, 0)), 0); });
  const dsnap = p=> ({id:p.split('/').pop(), exists:M.has(p), data:()=> M.has(p) ? cp(M.get(p)) : undefined, ref:doc(p)});
  const snap = (p, W, lim)=>{ let L = [...M.keys()].filter(k=> k.startsWith(p+'/') && !k.slice(p.length+1).includes('/')).filter(k=> W.every(([f,o,v])=> o==='>=' ? M.get(k)[f]>=v : o==='<=' ? M.get(k)[f]<=v : M.get(k)[f]===v)).sort(); if(lim) L = L.slice(0,lim); return {docs:L.map(dsnap), empty:!L.length, size:L.length}; };
  const put = (p, d, o)=>{ M.set(p, o && o.merge && M.has(p) ? mix(M.get(p), cp(d)) : cp(d)); fire(p); };
  const upd = (p, d)=>{ M.set(p, Object.assign(M.get(p)||{}, ...Object.entries(d).map(([k,v])=>{ if(!k.includes('.')) return {[k]:cp(v)}; const [a,...b] = k.split('.'); const o = Object.assign({}, (M.get(p)||{})[a]); o[b.join('.')] = v; return {[a]:o}; }))); fire(p); };
  const doc = p=> ({id:p.split('/').pop(), path:p, collection:c=> col(p+'/'+c), get:async()=>{ await wait(); return dsnap(p); }, set:async(d,o)=> put(p,d,o), update:async d=> upd(p,d), delete:async()=>{ M.delete(p); fire(p); }});
  const col = (p, W, lim)=> ({doc:i=> doc(p+'/'+(i||nid())), where:(...w)=> col(p, [...(W||[]), w], lim), limit:x=> col(p, W, x), get:async()=>{ await wait(); return snap(p, W||[], lim); }, add:async d=>{ const r = doc(p+'/'+nid()); put(r.path, d); return r; },
    onSnapshot:f=>{ const s = {p, f, W:W||[]}; subs.add(s); setTimeout(()=> subs.has(s) && f(snap(p, s.W, 0)), 0); return ()=> subs.delete(s); }});
  FB.db = {collection:c=> col(c), batch:()=>{ const Q = []; return {set:(r,d,o)=> Q.push(()=> r.set(d,o)), update:(r,d)=> Q.push(()=> r.update(d)), delete:r=> Q.push(()=> r.delete()), commit:async()=>{ for(const f of Q) await f(); }}; }};
  const usr = ()=> ({user:{uid:nid(), delete:async()=>{}, updatePassword:async()=>{}}});
  T.mk = {auth:{createUserWithEmailAndPassword:async()=> usr(), signInWithEmailAndPassword:async()=> usr(), signOut:async()=>{}}, db:FB.db};
  T.demo = true; stop();

  /* ---- hai lớp, mười một em ---- */
  const rnd = (s=> ()=> (s = s*16807%2147483647)/2147483647)(77), ri = (a,b)=> a+Math.floor(rnd()*(b-a+1)), today = fbDay(), now = Date.now();
  put('classes/c1', {app:'ext', name:'Lớp mẫu A', note:'Tối 2-4-6', at:now-40*864e5}); put('classes/c2', {app:'ext', name:'Lớp mẫu B', note:'Tối 3-5-7', at:now-40*864e5});
  const PP = [['Nguyễn Minh Anh','c1',.86,.8],['Trần Bảo Long','c1',.62,.45],['Lê Thu Hà','c1',.78,.7],['Phạm Gia Huy','c1',.42,.5],['Vũ Khánh Linh','c1',.9,.9],['Đỗ Quang Minh','c1',.7,.12],
    ['Hoàng Ngọc Mai','c2',.74,.75],['Bùi Đức Anh','c2',.55,.6],['Đặng Phương Thảo','c2',.83,.65],['Ngô Tuấn Kiệt','c2',.48,.3],['Lý Hải Yến','c2',.68,.7]];
  const weak = [['arid','khô cằn'],['fellowship','tình bạn, tình thân đoàn kết'],['fortnight','hai tuần'],['subscription','phí đăng ký định kỳ'],['restricted','bị hạn chế'],['excursion','chuyến tham quan'],['moderate','vừa phải'],['reassuring','làm yên tâm'],['complimentary','miễn phí, được tặng kèm']];
  const act = window.EX_ACTUAL[0], U = {};
  PP.forEach(([name,cls,sk,di], k)=>{ const uid = 's'+(k+1), sec = {}, sc = {}, sw = {}; let learned = 0, days = {}, last = 0, streak = 0, gap = false; U[uid] = {sk, sc};
    for(let i=27;i>=0;i--){ const d = dAdd(today,-i); if(rnd()>di || (k===5 && i<6)){ if(i>0) streak = 0; continue; } streak++; const ev = {}, u = (i%2?'L':'R')+(1+Math.floor((27-i)/7)); let t = Math.min(now-ri(5,90)*6e4, dOf(d).setHours(19, ri(0,40))), m = 0;
      const X = sec[u] = sec[u]||[0,0,0,0,0,0,0], S = sc[u] = sc[u]||{}, step = (q, e, add, inc)=>{ const j = SX.indexOf(q), dur = ri(4,11); if(i===0 && t>now-6e4) t = now-6e4; X[j] = Math.min(100, X[j]+inc); ev[q+t] = Object.assign({t, u, s:q, p:X[j], f:1}, e); t += dur*6e4; m += dur; add && add(); };
      const mark = N=> Math.max(1, Math.min(N, Math.round(N*(sk-.13+.26*rnd())))), w = ri(4,9); learned += w;
      step('learn', {i:'Từ mới', w}, null, ri(30,45)); let c = mark(12); step('game', {i:['Đua thuyền','Đấu trường','Mưa thiên thạch','Spelling Bee','Ghép thẻ'][ri(0,4)], c, n:12}, null, ri(18,34));
      if(rnd()<.75){ c = mark(24); step('practice', {i:'Match Definition', c, n:24}, ()=>{ const o = S.practice||[0,0,0]; S.practice = [o[0]+c, o[1]+24, o[2]+1]; }, ri(25,40)); }
      if(rnd()<.6 && !S.pre){ step('pre', {i:'Bài 1', x:0}, null, 100); U[uid].pre = 1; S.pre = 1; }
      else if(rnd()<.6 && !S.post){ step('post', {i:'Bài 1', x:0}, null, 100); S.post = 1; }
      if(rnd()<.35 && !S.test){ c = mark(24); const v = rnd()<.2?1:0; step('test', {i:'Vocabulary Test', c, n:24, d:ri(300,560), v}, ()=> S.test = [c,24,1,v,'done',c], 100); }
      if(rnd()<.3){ c = mark(10); step('review', {i:'Ôn tập', c, n:10}, null, 25); }
      last = t; days[d] = {m, ev}; }
    const A = {}; if(k%2===0) ['listening','reading'].forEach(q=>{ const c = Math.round(40*(sk-.12)), b = c>=33?7.5:c>=30?7:c>=27?6.5:c>=23?6:c>=19?5.5:5, r = {c, b, at:now-3*864e5}; A[act.id+'|'+q] = {n:1, first:r, best:r, last:r}; });
    if(k%3!==1) sw['t1-u1'] = [80,100,k%2?50:100,0]; const lr = Math.min(574,learned), W = weak.slice().sort(()=>rnd()-.5).slice(0,ri(3,6)).map(([w,v])=>({w,v,n:ri(1,5)}));
    U[uid].days = days; U[uid].sum = {at:last, lv:1+Math.floor(lr/40), xp:lr*9, streak, learned:lr, mastered:Math.round(lr*sk*.6), total:574, due:ri(3,25), weak:W, sec, sc, act:A}; put('students/'+uid, {name, classCode:cls, app:'ext', x:{seen:last||now-9*864e5, dev:['iPhone','iPad','Android','Windows','Mac'][k%5], sw:JSON.stringify(sw)}});
    put(`classes/${cls}/roster/${uid}`, {name, email:`hocsinh${k+1}@example.com`, username:'mau', password:'mau'+(1000+k), at:now-30*864e5}); });
  const asg = (c,i,a)=> put(`classes/${c}/assignments/${i}`, fbAsgOut(a)); const at = (d,h)=> dOf(dAdd(today,d)).setHours(h,0,0,0);
  for(const c of ['c1','c2']){ asg(c, 'a1', {title:'Listening 1: Learn, Practice', items:[{u:'L1',s:'learn'},{u:'L1',s:'practice'}], at:at(-24,9), due:at(-17,21), to:null, ext:{}}); asg(c, 'a2', {title:'Reading 2: Pre, Vocabulary Test', items:[{u:'R2',s:'pre'},{u:'R2',s:'test'}], at:at(-16,9), due:at(-9,21), to:null, ext:{}}); asg(c, 'a3', {title:'Listening 4: Learn, Game', items:[{u:'L4',s:'learn'},{u:'L4',s:'game'}], at:at(-4,9), due:at(2,21), to:null, ext:{}});
    const H = {}; for(let i=26;i>=0;i-=1){ const d = dAdd(today,-i), w = dOf(d).getDay(); if(!(c==='c1'?[1,3,5]:[2,4,6]).includes(w)) continue; H[d] = Object.fromEntries(PP.map((p,k)=>[p,'s'+(k+1)]).filter(([p])=>p[1]===c).map(([p,u])=>{ const r = rnd(); return [u, r<p[3]*.35+.6?'p':r<.9?'l':r<.95?'e':'a']; })); } M.get('classes/'+c).xatt = H; }

  /* ---- bài làm mẫu: đi qua đúng đề thật của web; điểm Pre và Post trong sổ điểm tính từ chính các bài này ---- */
  const X = {}, exs = async(u,p)=> X[u+p] = X[u+p] || await fetch(`data/${u}-${p}.json`).then(r=>r.json());
  const fill = async(uid, u, p)=>{ const E1 = await exs(u,p), o = {}, q = U[uid].sk; let h = 7; for(const ch of uid+u+p) h = h*31+ch.charCodeAt(0)&0xffff; const rr = ()=> (h = h*16807%2147483647)/2147483647; rr(); rr();
    E1.forEach((e,i)=>{ const B = tkMap(e), a = {}; e.a.forEach((key,j)=>{ const b = B[j]||{}; if(b.k==='c'){ if(!b.j) a[b.b.c[0]] = b.b.c.map(x=>e.a[x]).map(x=> rr()<q ? x : (x+1)%((b.b.o||[1,2,3]).length||3)); return; } const good = rr()<q; if(b.k==='m'){ const N = (b.b.o||[]).length||2; a[j] = key==null ? 0 : good ? key : (+key+1)%N; } else a[j] = key==null ? 'My own answer' : good ? String([].concat(key)[0]) : ['not sure','many people','at home','second'][j%4]; });
      const st = {a, n:1}, s = tkScore(e, st); st.f = {sc:s.sc, tot:s.tot, at:now-ri(2,20)*864e5}; o[i] = st; }); return o; };
  const jobs = []; Object.entries(U).forEach(([uid,x])=> Object.entries(x.sc).forEach(([u,S])=> ['pre','post'].forEach(p=>{ if(S[p]) jobs.push(fill(uid,u,p).then(o=>{ (x.ans = x.ans||{})[u+p] = o; const L = Object.values(o); S[p] = [L.reduce((a,y)=>a+y.f.sc,0), L.reduce((a,y)=>a+y.f.tot,0), L.length, L.length]; })); })));
  await Promise.all(jobs);
    Object.entries(U).forEach(([uid,x])=>{ const D = {}; Object.entries(x.days).forEach(([d,v])=>{ const ev = {}; Object.entries(v.ev).forEach(([i,e])=>{ const o = (e.s==='pre'||e.s==='post') && (x.ans||{})[e.u+e.s]; if(o){ e.c = o[0].f.sc; e.n = o[0].f.tot; } ev[i] = JSON.stringify(e); }); D[d] = {m:v.m, ev}; });
    x.sum.sc = x.sc; Object.assign(M.get('students/'+uid).x, {days:D, sum:JSON.stringify(x.sum)}); });
  const LINES = ['The line graph compares three countries over a period of twenty years.','Overall, there was an upward trend in all three figures.','The number of visitors rose sharply from 2000 to 2010.','In contrast, the figure for France remained stable.','It then fell slightly to around 35 million.','By the end of the period, the gap had narrowed.'];
  fbGetBlob = async(uid, k)=>{ const x = U[uid]; if(!x) return null; const s = T.stu[uid]; if(!s) return null;
    if(k==='w'){ if(!s.sw['t1-u1']) return null; const C = await fetch('content/t1-u1.json').then(r=>r.json()), a = {}; ['pre','while'].forEach(p=> new DOMParser().parseFromString(C[p]||'','text/html').querySelectorAll('textarea,input:not([type=checkbox])').forEach((f,i)=>{ if(f.id && i<14) a[f.id] = LINES[i%LINES.length]; })); return {at:s.seen, data:{a, done:{'t1-u1-pre':dAdd(today,-5)}}}; }
    const D = {taskAns:{}, readTasks:{}}; Object.entries(x.ans||{}).forEach(([up,o])=>{ const [,u,p] = up.match(/^([LR]\d+)(.*)$/); (D.taskAns['PRE-'+u] = D.taskAns['PRE-'+u]||{})[p] = o; });
    Object.entries(x.sc).forEach(([u,S])=>{ if(S.test){ const r = {sc:S.test[0], tot:24, dur:420, viol:S.test[3], at:s.seen}; D.readTasks['PRE-'+u] = {test:{a:{first:r, last:r}}}; } }); return {at:s.seen, data:D}; };
  $('demo').hidden = false; $('app').innerHTML = '<p class="mut">Đang tải lớp…</p>'; start();
}
