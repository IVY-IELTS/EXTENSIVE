/* Phần dùng chung cho trang học, trang Writing và trang giáo viên: nạp Firebase, gộp dữ liệu, tên các mục */
const FB = {on: !!window.IVY_FB, app:null, auth:null, db:null};
FB.ready = !FB.on ? Promise.resolve(false) : (async()=>{
  const add = f=> new Promise((ok,no)=>{ const s = document.createElement('script'); s.src = 'js/vendor/'+f; s.onload = ok; s.onerror = ()=> no(new Error('load '+f)); document.head.appendChild(s); });
  await add('firebase-app-compat.js'); await Promise.all([add('firebase-auth-compat.js'), add('firebase-firestore-compat.js')]);
  FB.app = firebase.initializeApp(window.IVY_FB, window.IVY_FB_NAME||undefined); FB.auth = FB.app.auth(); FB.db = FB.app.firestore();
  if(window.IVY_EMU){ FB.auth.useEmulator('http://127.0.0.1:9099', {disableWarnings:true}); FB.db.useEmulator('127.0.0.1', 8085); }
  return true;
})().catch(e=>{ console.warn('Firebase', e); FB.err = e; return false; });
const fbDay = (d)=>{ d = d ? new Date(d) : new Date(); return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'); };
function fbErr(e){
  const c = String((e&&e.code)||'');
  if(/invalid-credential|wrong-password|user-not-found|invalid-login/.test(c)) return 'Email hoặc mật khẩu chưa đúng.';
  if(/invalid-email/.test(c)) return 'Email chưa đúng dạng.';
  if(/email-already/.test(c)) return 'Email này đã có tài khoản.';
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
/* lưu một khối JSON dài thành nhiều mảnh (mỗi tài liệu Firestore tối đa 1 MB) */
async function fbPutBlob(uid, name, str, at){
  const N = 250000, col = FB.db.collection('students').doc(uid).collection('data'), n = Math.max(1, Math.ceil(str.length/N)), w = FB.db.batch();
  for(let i=0;i<n;i++) w.set(col.doc(name+i), {at, n, s:str.slice(i*N,(i+1)*N)});
  await w.commit();
}
async function fbGetBlob(uid, name){
  const col = FB.db.collection('students').doc(uid).collection('data'), d = await col.doc(name+'0').get(); if(!d.exists) return null;
  const x = d.data(); let s = x.s; for(let i=1;i<x.n;i++){ const y = await col.doc(name+i).get(); if(!y.exists || y.data().at!==x.at) return null; s += y.data().s; }
  try{ return {at:x.at, data:JSON.parse(s)}; }catch(e){ return null; }
}
/* hàng đợi nhật ký học: {ngày:{m:phút, ev:{id:{…}}}} */
async function fbFlushDays(uid, q){
  const days = Object.keys(q); if(!days.length) return; const w = FB.db.batch(), col = FB.db.collection('students').doc(uid).collection('days');
  days.forEach(d=> w.set(col.doc(d), {date:d, m:firebase.firestore.FieldValue.increment(q[d].m||0), ev:q[d].ev||{}}, {merge:true}));
  await w.commit();
}
