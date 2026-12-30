/* ===================================================================
   ĐỒ HỌA 3D VÀ ÂM THANH CHO GAME
   g3/i: hình thay emoji · g3/w: minh họa từ vựng · g3/s: nhân vật, đồ vật
   g3/b: bối cảnh · g3/l: cảnh từng bước quy trình · g3/a: âm thanh
   Danh sách tệp ở js/g3-list.js. Sân khấu (Village) dùng cho game kỹ năng:
   Village.mount, Village.play(tên cảnh) -> {step, good, bad, opts, end}
   =================================================================== */
const G3S = n=> `g3/s/${n}.webp`;
const g3Img = (n, c, st)=> `<img class="${c||''}" src="${G3S(n)}" alt="" draggable="false"${st?` style="${st}"`:''}>`;

/* ---------- nhân vật: thân + mũ cùng khung hình ---------- */
function g3Hat(){ try{ return (typeof vgS==='function' && vgS().hat) || ''; }catch(e){ return ''; } }
function g3Hero(pose, id, hat){
  const h = hat==null ? g3Hat() : hat; pose = pose||'idle';
  return `<span class="g3h" data-h="${id||avatarId()}" data-t="${h}" data-p="${pose}"><img src="${G3S('h-'+(id||avatarId())+'-'+pose)}" alt="" draggable="false">${h?`<img class="ht" src="${G3S('t-'+h+'-'+pose)}" alt="" draggable="false">`:''}</span>`;
}
/* đổi dáng của nhân vật đang đứng trong el; ms: tự về dáng cũ */
function g3Pose(el, pose, ms, back){
  const s = el && (el.classList.contains('g3h') ? el : el.querySelector('.g3h')); if(!s) return;
  const [a,b] = s.querySelectorAll('img'); s.dataset.p = pose; a.src = G3S('h-'+s.dataset.h+'-'+pose); if(b) b.src = G3S('t-'+s.dataset.t+'-'+pose);
  clearTimeout(s._t); if(ms) s._t = setTimeout(()=>{ if(s.isConnected) g3Pose(s, back||'idle'); }, ms);
}
const g3Vil = (i,m)=> `<img class="g3v" data-v="${i}" src="${G3S('v-'+i+'-'+(m||'happy'))}" alt="" draggable="false">`;
function g3Mood(el, m){ const v = el && (el.matches('.g3v') ? el : el.querySelector('.g3v')); if(v && v.dataset.m!==m){ v.dataset.m = m; v.src = G3S('v-'+v.dataset.v+'-'+m); } }
const g3Pre = L=> L.forEach(n=>{ const i = new Image(); i.src = G3S(n); });
const g3PreHero = P=> g3Pre((P||['idle','cheer','act','hurt','sad','wet']).flatMap(p=>[`h-${avatarId()}-${p}`].concat(g3Hat()?[`t-${g3Hat()}-${p}`]:[])));

/* ---------- mảnh vỡ, khói, sao choáng ---------- */
function g3Fx(host, x, y, kind, n){
  if(!host) return; const add = (h,c,st,ms)=>{ const d = document.createElement('div'); d.className = 'g3fx '+c; d.style.cssText = `left:${x};top:${y};${st||''}`; d.innerHTML = h; host.appendChild(d); setTimeout(()=> d.remove(), ms); };
  if(kind==='boom') add('<img src="g3/i/1f4a5.webp" alt="">','bm','',620);
  if(kind==='splash') for(let i=0;i<(n||9);i++) add('<i></i>','sp',`--dx:${(Math.random()*150-75).toFixed(0)}px;--dy:${(-40-Math.random()*90).toFixed(0)}px;--s:${(.6+Math.random()).toFixed(2)}`,800);
  if(kind==='brick' || kind==='boom') for(let i=0;i<(n||9);i++) add(g3Img(i%2?'brick1':'brick2'),'br',`--dx:${(Math.random()*240-120).toFixed(0)}px;--dy:${(-50-Math.random()*130).toFixed(0)}px;--r:${(Math.random()*720-360).toFixed(0)}deg;--s:${(.5+Math.random()*.7).toFixed(2)}`,1000);
  if(kind==='star') for(let i=0;i<(n||10);i++) add('<img src="g3/i/2b50.webp" alt="">','br',`--dx:${(Math.random()*200-100).toFixed(0)}px;--dy:${(-60-Math.random()*110).toFixed(0)}px;--r:${(Math.random()*500-250).toFixed(0)}deg;--s:${(.5+Math.random()*.6).toFixed(2)}`,1000);
  if(kind==='shard' || kind==='honey') for(let i=0;i<(n||9);i++) add('<i></i>','sh3 '+kind,`--dx:${(Math.random()*260-130).toFixed(0)}px;--dy:${(-30-Math.random()*100).toFixed(0)}px;--r:${(Math.random()*720-360).toFixed(0)}deg;--s:${(.5+Math.random()).toFixed(2)}`,1000);
  if(kind==='smoke' || kind==='boom') for(let i=0;i<(kind==='boom'?4:n||4);i++) add('<i></i>','sm',`--dx:${(Math.random()*90-45).toFixed(0)}px;--s:${(1+Math.random()).toFixed(2)};animation-delay:${i*70}ms`,1300);
  if(kind==='dizzy') add('<b></b><b></b><b></b>','dz','',n||1600);
}
const g3Pop = (el,c,ms)=>{ if(!el) return; el.classList.remove(c); void el.offsetWidth; el.classList.add(c); setTimeout(()=> el.classList.remove(c), ms||900); };
const g3Shake = el=>{ if(!el) return; el.classList.remove('g3shake'); void el.offsetWidth; el.classList.add('g3shake'); };

/* ---------- âm thanh mẫu: đúng, sai, nổ, thắng, nước ---------- */
const G3A = {buf:{}, on:null, war:false, wat:null};
function g3Load(){ const c = sndCtx(); if(!c || G3A.load) return; G3A.load = 1; ['dung','sai','no','thang','nuoc'].forEach(k=> fetch(`g3/a/${k}.mp3`).then(r=>r.arrayBuffer()).then(b=> c.decodeAudioData(b, d=> G3A.buf[k] = d)).catch(()=>{})); }
addEventListener('pointerdown', g3Load, {once:true}); addEventListener('keydown', g3Load, {once:true});
function g3Play(k, vol, keep){
  const c = sndCtx(), b = G3A.buf[k]; if(!c || !SND.on) return true; if(!b){ g3Load(); return false; }
  const s = c.createBufferSource(), g = c.createGain(); s.buffer = b; g.gain.value = vol||.7; s.connect(g); g.connect(SND.master); s.start();
  if(!keep){ if(G3A.on) try{ G3A.on.g.gain.setTargetAtTime(0.0001, c.currentTime, .04); G3A.on.s.stop(c.currentTime+.2); }catch(e){} G3A.on = {s,g}; } return true;
}
/* tiếng nước khi thuyền chạy: v từ 0 đến 1 */
function g3Water(v){
  const c = SND.ctx, b = G3A.buf.nuoc;
  if(v<=0 || !SND.on || !c || !b){ if(G3A.wat && c){ G3A.wat.g.gain.setTargetAtTime(0.0001, c.currentTime, .15); if(v<0){ const w = G3A.wat; G3A.wat = null; setTimeout(()=>{ try{ w.s.stop(); }catch(e){} }, 700); } } return; }
  if(!G3A.wat){ const s = c.createBufferSource(), g = c.createGain(); s.buffer = b; s.loop = true; s.loopStart = .25; s.loopEnd = Math.min(b.duration-.1, 2.6); g.gain.value = .0001; s.connect(g); g.connect(SND.master); s.start(0,.25); G3A.wat = {s,g}; }
  G3A.wat.g.gain.setTargetAtTime(.25+.75*v, c.currentTime, .12); G3A.wat.s.playbackRate.value = .9+.25*v;
}
/* sfx cũ giữ cho tiếng bấm, lật; đúng và sai dùng âm thanh mẫu. Game đánh trận: thắng / nổ */
(function(){ const _s = sfx; sfx = function(k){
  if(k==='good' || k==='coin'){ if(g3Play(G3A.war?'thang':'dung', G3A.war?.6:.7)) return; }
  else if(k==='bad'){ if(g3Play(G3A.war?'no':'sai', G3A.war?.95:.6)) return; }
  if(SND.on) _s(k); };
  const _b = sfxBoom; sfxBoom = function(){ if(!g3Play('no', .9, 1)) _b(); };
  const _x = arStop; arStop = function(){ g3Water(-1); G3A.war = false; _x(); };
})();

