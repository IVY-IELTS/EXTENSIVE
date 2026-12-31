/* Lưu bài Writing vào tài khoản học sinh và gửi nhật ký học cho cô (chỉ chạy khi có js/firebase-config.js) */
window.WCL = {touch(){}, game(){}};
FB.ready.then(ok=>{ if(!ok) return; let uid = null, tm = null, busy = false, snap = null, act = Date.now(), Q = {}, last = '';
  const qk = ()=>'ivyx_wq_'+uid, sk = ()=>'ivyx_ws_'+uid, ls = k=>{ try{ return JSON.parse(localStorage.getItem(k)||'null'); }catch(e){ return null; } }, ss = (k,v)=>{ try{ localStorage.setItem(k, JSON.stringify(v)); }catch(e){} };
  const today = ()=> Q[fbDay()] = Q[fbDay()] || {m:0, ev:{}};
  const index = ()=>{ const m = {}; WR.U.forEach(u=>{ m[u.id+'|learn'] = WR.learned(u); ['pre','while','post'].forEach(s=> m[u.id+'|'+s] = WR.pct(u,s)); }); return m; };
  const str = ()=>{ const x = Object.assign({}, WR.S); delete x.last; delete x.sk; return JSON.stringify(x); };
  function scan(){ if(!uid || !snap) return; const m = index();
    Object.entries(m).forEach(([k,v])=>{ if(v<=snap[k]) return; const [u,s] = k.split('|'), id = k.replace(/\W/g,'_'), E = today().ev, U = WR.U.find(x=>x.id===u);
      if(s==='learn'){ const o = E[id]; E[id] = {t:Date.now(), u, s, i:'Từ mới', w:(o?o.w:0)+v-snap[k], p:WR.pct(U,'vocab')}; } else E[id] = {t:Date.now(), u, s, i:'Bài viết', p:v}; });
    snap = m; ss(qk(), Q); }
  function touch(){ if(!uid) return; clearTimeout(touch.s); touch.s = setTimeout(scan, 1500); if(!tm) tm = setTimeout(push, 45000); }
  function game(ok, n){ if(!uid) return; const u = /^#(t\d-u\d)/.exec(location.hash); today().ev['g_'+Date.now()] = {t:Date.now(), u:u?u[1]:'', s:u?'game':'review', i:u?'Trò chơi từ vựng':'Ôn tập', c:ok, n}; ss(qk(), Q); touch(); }
  async function push(){ clearTimeout(tm); tm = null; if(!uid || busy) return; scan(); let q = Q; const s = str(), at = Date.now(), ch = s!==last; if(!ch && !Object.keys(q).length) return; busy = true; Q = {};
    try{ await fbFlushDays(uid, q); q = {}; if(ch){ await fbPutBlob(uid, 'w', s, at); last = s; ss(sk(), {at, h:fbHash(s)}); }
      const sw = {}; WR.U.forEach(u=>{ const v = [WR.pct(u,'vocab'), WR.pct(u,'pre'), WR.pct(u,'while'), WR.pct(u,'post')]; if(v.some(Boolean)) sw[u.id] = v; });
      await fbPutInfo(uid, {sw:JSON.stringify(sw), seen:Date.now()}); }
    catch(e){ Object.entries(Q).forEach(([d,x])=>{ const y = q[d] = q[d]||{m:0,ev:{}}; y.m += x.m; Object.assign(y.ev, x.ev); }); Q = q; console.warn('push', e.code||e); }
    busy = false; ss(qk(), Q); }
  const note = (h)=>{ let e = document.getElementById('wcl'); if(!e){ e = document.createElement('p'); e.id = 'wcl'; e.className = 'wcl'; document.getElementById('app').before(e); } e.innerHTML = h; };
  FB.auth.onAuthStateChanged(async u=>{
    const lock = on=> document.body.classList.toggle('locked', on);
    if(!u){ uid = null; lock(true); try{ localStorage.removeItem('ivyx_gv'); }catch(e){} try{ if(localStorage.getItem('ivyx_uid')){ localStorage.removeItem('ivyx_uid'); location.reload(); } }catch(e){} return; }
    try{ if(!fbIsStu(u)){ const ok = await fbStaff(u); lock(!ok); if(ok){ localStorage.setItem('ivyx_gv','1'); note('Thầy cô đang xem trang học. Bài làm thử chỉ lưu trên máy này.'); } return; }
      let d; try{ d = await fbMe(u.uid); }catch(e){ if(!e.kind) throw e; lock(true); note('Tài khoản này chưa dùng được để lưu bài. Em nhắn cô nhé.'); return; }
      lock(false);
      if(!WR.KEY.endsWith('_'+u.uid)){ localStorage.setItem('ivyx_uid', u.uid); return location.reload(); }
      const b = fbBlobOf(d.raw, 'w'), sy = ls(sk())||{}, dirty = fbHash(str())!==sy.h && Object.keys(WR.S.a).length+Object.keys(WR.S.w).length>0;
      if(b && b.at!==sy.at){ WR.put(dirty ? fbMerge(JSON.parse(str()), b.data) : b.data); ss(sk(), {at:b.at, h:fbHash(JSON.stringify(b.data))}); }
      last = b ? JSON.stringify(b.data) : ''; uid = u.uid; Q = ls(qk())||{}; snap = index(); if(str()!==last || Object.keys(Q).length) touch();
      note(`Đang học: <b>${d.name.replace(/[<&]/g,'')}</b>. Bài viết tự lưu vào tài khoản của em.`);
    }catch(e){ console.warn(e); note('Mạng đang yếu, bài tạm lưu trên máy này.'); } });
  Object.assign(window.WCL, {touch, game, push});
  ['pointerdown','keydown','scroll'].forEach(e=> addEventListener(e, ()=> act = Date.now(), {passive:true, capture:true}));
  setInterval(()=>{ if(uid && document.visibilityState==='visible' && Date.now()-act<90000){ today().m += .25; ss(qk(), Q); if(!tm) tm = setTimeout(push, 60000); } }, 15000);
  document.addEventListener('visibilitychange', ()=>{ if(document.visibilityState==='hidden') push(); });
});
