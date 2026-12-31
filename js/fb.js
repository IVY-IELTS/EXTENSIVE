/* Phần dùng chung cho trang học, trang Writing và trang giáo viên: nạp Firebase, gộp dữ liệu, tên các mục */
const FB = {on: !!window.IVY_FB, app:null, auth:null, db:null};
FB.ready = !FB.on ? Promise.resolve(false) : (async()=>{
  const add = f=> new Promise((ok,no)=>{ const s = document.createElement('script'); s.src = 'js/vendor/'+f; s.onload = ok; s.onerror = ()=> no(new Error('load '+f)); document.head.appendChild(s); });
  await add('firebase-app-compat.js'); await Promise.all([add('firebase-auth-compat.js'), add('firebase-firestore-compat.js'), add('lz-string.min.js')]);
  FB.app = firebase.initializeApp(window.IVY_FB, window.IVY_FB_NAME||undefined); FB.auth = FB.app.auth(); FB.db = FB.app.firestore();
  if(window.IVY_EMU){ FB.auth.useEmulator('http://127.0.0.1:9099', {disableWarnings:true}); FB.db.useEmulator('127.0.0.1', 8085); }
  return true;
})().catch(e=>{ console.warn('Firebase', e); FB.err = e; return false; });
const fbDay = (d)=>{ d = d ? new Date(d) : new Date(); return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'); };
function fbErr(e){
  const c = String((e&&e.code)||'');
  if(/invalid-credential|wrong-password|user-not-found|invalid-login/.test(c)) return 'Tên đăng nhập hoặc mật khẩu chưa đúng.';
  if(/invalid-email/.test(c)) return 'Email chưa đúng dạng.';
  if(/email-already/.test(c)) return 'Email hoặc mã HV này đã có tài khoản.';
  if(/too-many/.test(c)) return 'Nhập sai nhiều lần quá. Chờ vài phút rồi thử lại nhé.';
  if(/network|unavailable/.test(c)) return 'Mạng đang yếu, chưa kết nối được. Thử lại nhé.';
  if(/permission-denied/.test(c)) return 'Tài khoản này không có quyền làm việc đó.';
  if(/user-disabled/.test(c)) return 'Tài khoản này đang bị khoá.';
  if(/operation-not-allowed/.test(c)) return 'Firebase chưa bật đăng nhập bằng email và mật khẩu.';
  return 'Chưa làm được'+(c?` (${c})`:'')+'. Thử lại nhé.';
}
/* gộp hai bản tiến độ khi em học trên hai máy: không để mất phần nào */
function fbMerge(a, b, key){
  if(a==null) return b; if(b==null) return a;
  if(typeof a==='number' && typeof b==='number') return key==='at'||key==='due' ? Math.max(a,b) : Math.max(a,b);
  if(Array.isArray(a) && Array.isArray(b)){
    if([...a,...b].some(x=>x && typeof x==='object' && x.at)){ const m = new Map(); [...a,...b].forEach(x=> m.set(x.at+'|'+(x.game||x.scope||''), x)); return [...m.values()].sort((x,y)=>x.at-y.at); }
    return a.length>=b.length ? a : b;
  }
  if(typeof a==='object' && typeof b==='object' && !Array.isArray(a) && !Array.isArray(b)){
    if((key==='first'||key==='f') && a.at && b.at) return a.at<=b.at ? a : b;
    if((key==='last') && a.at && b.at) return a.at>=b.at ? a : b;
    const o = {}; new Set([...Object.keys(a), ...Object.keys(b)]).forEach(k=> o[k] = fbMerge(a[k], b[k], k)); return o;
  }
  if(a==='mastered' || b==='mastered') return 'mastered';
  if(a==='new') return b;
  return a;
}
const fbHash = s=>{ let h = 5381; for(let i=0;i<s.length;i++) h = (h*33 ^ s.charCodeAt(i))|0; return s.length+'_'+h; };
/* ---------- cách lưu trong Firebase chung với web Vocab ----------
   classes/{EXT-…}            lớp Extensive, có app:'ext' để không lẫn với lớp Vocab; xatt = điểm danh, xoff = em bị khoá
   classes/{…}/roster/{uid}   họ tên, email, mật khẩu cấp cho học sinh (chỉ giáo viên đọc được)
   classes/{…}/assignments    bài giao
   students/{uid}             hồ sơ của em; mọi thứ của Extensive nằm trong ô x: sum, sw, seen, dev, days, p (tiến độ), w (bài Writing) */
const fbStu = uid=> FB.db.collection('students').doc(uid), fbCls = c=> FB.db.collection('classes').doc(c);
/* học sinh gõ email thật; trong Firebase tên tài khoản được đổi sang dạng tài khoản học sinh của IVY để không đụng tài khoản giáo viên */
const fbStuMail = m=>{ m = m.trim().toLowerCase().replace(/^(\d{8,})@gmail\.com$/, '$1'); /* mã HV gõ có hay không có @gmail.com đều vào cùng một tài khoản */ return `ext.${m.replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'').slice(0,40)}-${(parseInt(fbHash(m).split('_')[1],10)>>>0).toString(36)}@hocsinh.ivy-word-quest.app`; };
const fbIsStu = u=> /@hocsinh\./.test((u&&u.email)||'');
/* có phải giáo viên không: có tên trong danh sách nhân sự của web Vocab, hoặc là quản lí */
async function fbStaff(u){
  if(!u || fbIsStu(u)) return false; const m = (u.email||'').toLowerCase(), C = FB.db.collection('staff'), no = e=>{ if(/permission/.test(String(e.code))) return null; throw e; };
  const d = await C.doc(m).get().catch(no); if(d && d.exists) return d.data().active!==false;
  const o = await C.doc('_owner').get().catch(no); return !!o && (!o.exists || String(o.data().email).toLowerCase()===m);
}
const fbJ = s=>{ try{ return JSON.parse(s||'null'); }catch(e){ return null; } };
/* hồ sơ Firestore → dạng trang web dùng */
function fbRead(d){ const x = d.x||{}, days = {}; Object.entries(x.days||{}).forEach(([k,v])=>{ const ev = {}; Object.entries(v.ev||{}).forEach(([i,s])=>{ const e = fbJ(s); if(e) ev[i] = e; }); days[k] = {date:k, m:v.m||0, ev}; });
  return {name:d.name, cls:d.classCode||'', sum:fbJ(x.sum)||undefined, sw:fbJ(x.sw)||{}, seen:x.seen||0, dev:x.dev||'', days, raw:x}; }
async function fbPutBlob(uid, name, str, at){
  const z = LZString.compressToBase64(str); if(z.length>380000) throw {code:'too-big'};
  await fbStu(uid).set({x:{[name]:z, [name+'At']:at}}, {merge:true});
}
function fbBlobOf(x, name){ if(!x || !x[name]) return null; const d = fbJ(LZString.decompressFromBase64(x[name])); return d ? {at:x[name+'At'], data:d} : null; }
async function fbGetBlob(uid, name){ const d = await fbStu(uid).get(); return d.exists ? fbBlobOf(d.data().x, name) : null; }
const fbPutInfo = (uid, o)=> fbStu(uid).set({x:o, clientUpdatedAt:Date.now()}, {merge:true});
/* hàng đợi nhật ký học: {ngày:{m:phút, ev:{id:{…}}}} */
async function fbFlushDays(uid, q){
  const days = {}; Object.keys(q).forEach(d=>{ const ev = {}; Object.entries(q[d].ev||{}).forEach(([k,e])=> ev[k] = JSON.stringify(e)); days[d] = {m:firebase.firestore.FieldValue.increment(q[d].m||0), ev}; });
  if(Object.keys(days).length) await fbStu(uid).set({x:{days}}, {merge:true});
}
/* hồ sơ của chính em: kind = none (không phải học sinh Extensive) hoặc off (đang khoá) */
async function fbMe(uid){
  const bad = k=> Object.assign(new Error(k), {kind:k}), d = await fbStu(uid).get(); if(!d.exists || d.data().app!=='ext') throw bad('none');
  const s = fbRead(d.data()), c = s.cls ? await fbCls(s.cls).get() : null, k = c && c.exists ? c.data() : {}; if((k.xoff||{})[uid]) throw bad('off');
  return Object.assign(s, {clsName:k.name||'Chưa xếp lớp'});
}
/* bài giao: hạn ghi thêm theo kiểu của web Vocab để trang giáo viên bên đó vẫn mở được lớp này */
const fbAsgCol = c=> fbCls(c).collection('assignments');
const fbAsgOut = a=>{ const d = new Date(a.due), p = n=> String(n).padStart(2,'0'); return {app:'ext', title:a.title, topicIds:[], due:fbDay(d), dueTime:`${p(d.getHours())}:${p(d.getMinutes())}`, xdue:a.due, xat:a.at, xitems:JSON.stringify(a.items), to:a.to||null, xext:a.ext||{}}; };
const fbAsgIn = d=>{ const a = d.data(); return {id:d.id, title:a.title, due:a.xdue, at:a.xat, items:fbJ(a.xitems)||[], to:a.to||null, ext:a.xext||{}}; };
const fbAsgs = async c=> (await fbAsgCol(c).get()).docs.filter(d=> d.data().app==='ext').map(fbAsgIn);
