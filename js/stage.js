/* ===================================================================
   SÂN KHẤU CHO GAME KỸ NĂNG: đấu quái, bắc cầu, thắp đèn, công phá lâu đài, sút bóng.
   Toạ độ: x tính từ giữa cảnh, y từ mặt đất, đơn vị --u (1% chiều cao cảnh).
   =================================================================== */
const Village = (()=>{
  const V = {r:null, onPick:null}; let root, W, S, T = [], dead = 0;
  const at = (fn,ms)=>{ const s = S, id = setTimeout(()=>{ if(S===s && W && W.isConnected) fn(); }, ms); T.push(id); return id; };
  function mount(el, o){ if(!el) return false; root = el; root.classList.add('g3st'); W = document.createElement('div'); W.className = 'st-w'; root.insertBefore(W, root.firstChild); V.r = 1; g3PreHero(['idle','cheer','act','hurt','sad','wet','run']); return true; }
  function unmount(){ T.forEach(clearTimeout); T = []; if(W) W.remove(); W = null; S = null; V.r = null; G3A.war = false; }
  function mk(html, c, x, y, w){ const d = document.createElement('div'); d.className = 'st-a '+c; d.innerHTML = html; d.style.setProperty('--w', w); W.querySelector('.st-in').appendChild(d); mv(d,x,y); return d; }
  function mv(d,x,y,ms,ease){ d.x = x; d.y = y; d.style.transition = ms ? `left ${ms}ms ${ease||'ease-in-out'}, bottom ${ms}ms ${ease||'ease-in-out'}` : 'none'; d.style.setProperty('--x',x); d.style.setProperty('--y',y); if(!ms) void d.offsetWidth; }
  /* nhân vật kèm thú cưng đã mua */
  const PET = {cat:'1f431',dog:'1f436',rabbit:'1f430',fox:'1f98a',panda:'1f43c',unicorn:'1f984'};
  const hr = ()=>{ let p = ''; try{ p = PET[vgS().pet]||''; }catch(e){} return `<div class="st-h">${p?`<img class="st-pet" src="g3/i/${p}.webp" alt="">`:''}${g3Hero('idle')}</div>`; };
  const mid = (d,fy)=>{ const r = d.getBoundingClientRect(), b = W.querySelector('.st-in').getBoundingClientRect(); return [r.left+r.width/2-b.left+'px', r.top+r.height*(fy==null?.45:fy)-b.top+'px']; };
  const fx = (d,k,n,fy)=>{ const p = mid(d,fy); g3Fx(W.querySelector('.st-in'), p[0], p[1], k, n); };
  const shake = ()=> g3Shake(W.querySelector('.st-in'));
  function pop(d,t,c){ const p = mid(d,.1), e = document.createElement('div'); e.className = 'st-fl '+(c||''); e.style.left = p[0]; e.style.top = p[1]; e.textContent = t; const I = W.querySelector('.st-in'); I.appendChild(e); { const w = e.offsetWidth/2+6, x = parseFloat(p[0]); e.style.left = Math.max(w, Math.min(I.clientWidth-w, x))+'px'; e.style.top = Math.max(66, parseFloat(p[1]))+'px'; } setTimeout(()=> e.remove(), 1200); }
  const cls = (d,c,ms)=>{ d.classList.remove(c); void d.offsetWidth; d.classList.add(c); if(ms) at(()=> d.classList.remove(c), ms); };
  /* ném theo đường vòng cung */
  function toss(html, a, b, ms, h, c, done){ const o = mk(html, c||'', a[0], a[1], c==='big'?14:10), t0 = performance.now(), s = S; (function f(t){ if(!o.isConnected || S!==s) return; const k = Math.min(1,(t-t0)/ms); o.style.setProperty('--x', a[0]+(b[0]-a[0])*k); o.style.setProperty('--y', a[1]+(b[1]-a[1])*k+4*h*k*(1-k)); o.firstChild.style.rotate = k*420+'deg'; if(k<1) requestAnimationFrame(f); else { o.remove(); done && done(); } })(t0); return o; }
  const bg = (n,c)=> W.innerHTML = `<div class="st-in sc-${c||n}"><div class="st-sky"></div><img class="st-bg" src="g3/b/${n}.webp" alt=""></div>`;

  const SC = {
    /* quái kéo tới cổng làng: đúng thì hạ một con, sai thì cổng làng bị đập */
    battle(o){
      bg('field','battle'); G3A.war = true; let i = -1, hit = 0, mon = null, up = 0; const n = o.n, gate = mk(g3Img('f-me-0'),'cas',-64,2,50), hero = mk(hr(),'hero',-30,0,30), kind = k=> k===n-1 ? 'boss' : k%4===3 ? 'lord' : k%5; g3Pre(['f-me-1','f-me-2','f-me-3','f-me-4','m-lord-a','m-lord-d','m-boss-a','m-boss-d']);
      function come(){ if(i>=n) return; const k = kind(i); mon = mk(g3Img('m-'+k+'-a'),'mon',96,k===4?16:0,k==='boss'?38:k==='lord'?32:27); mon.k = k; mv(mon,30,k===4?16:0,1500,'linear'); mon.classList.add('walk'); at(()=> mon && mon.classList.remove('walk'),1500); }
      return {step(j){ if(j===i) return; i = j; if(mon) mon.remove(); g3Pose(hero,'idle'); mv(hero,-30,0,300); come(); },
        good(c){ const m = mon; if(!m) return; g3Pose(hero,'act',900); at(()=> toss('<img src="g3/i/2728.webp" alt="">',[-18,22],[m.x,m.y+16],260,3,'big',()=>{ m.firstChild.src = G3S('m-'+m.k+'-d'); fx(m,'boom',6); shake(); cls(m,'ko'); pop(m, c>2?`Combo x${c}!`:'Trúng rồi!','ok'); }),200); if(mon===m) mon = null; at(()=> m.remove(), 1900); at(()=> g3Pose(hero,'cheer',900), 1000); },
        bad(){ const m = mon; if(!m) return; hit++; mv(m,-14,m.y,320,'ease-in'); at(()=>{ g3Pose(hero,'hurt'); cls(hero,'ow'); fx(hero,'dizzy',1700,.05); shake(); mv(hero,-42,0,260); },330);
          at(()=>{ mv(m,-44,m.y+6,300,'ease-in'); },900); at(()=>{ const lv = Math.min(8,Math.round(hit/Math.max(3,n*.6)*8)); if(lv>up){ up = lv; gate.firstChild.src = G3S('f-me-'+lv); } fx(gate,'brick',10,.35); fx(gate,'smoke'); shake(); sfxBoom(); pop(gate,'Cổng làng nứt rồi!','no'); mv(m,34,m.y,600); },1210); },
        end(w){ if(mon) mon.remove(); mv(hero,0,0,500); g3Pose(hero, w?'cheer':'sad'); if(w) cls(hero,'jump'); else { gate.firstChild.src = G3S('f-me-8'); fx(gate,'boom',14); sfxBoom(); } }};
    },
    /* mỗi câu đúng thêm một tấm ván; sai thì ván gãy, rơi xuống nước */
    bridge(o){
      bg('river','bridge'); const n = o.n, X = k=> -50+100*(k+1)/(n+1), hero = mk(hr(),'hero x',-58,2,28); let c = 0;
      const put = k=>{ const p = mk(g3Img('plank'),'plk',X(k),40,122/(n+1)); mv(p,X(k),-2,380,'cubic-bezier(.3,0,.6,1.5)'); return p; };
      return {step(){ hero.classList.remove('bob'); g3Pose(hero,'idle'); mv(hero, c?X(c-1):-58, c?1:2, 300); },
        good(k){ const p = put(c); c++; at(()=>{ cls(p,'thud'); fx(p,'splash',5); },380); at(()=>{ g3Pose(hero,'run'); mv(hero,X(c-1),1,520,'linear'); cls(hero,'step'); },520); at(()=>{ g3Pose(hero,'cheer',1200); pop(hero,k>2?`Liền ${k} tấm!`:'Chắc chân!','ok'); },1060); },
        bad(){ const p = put(c), x = X(c); at(()=>{ g3Pose(hero,'run'); mv(hero,x,2,380,'linear'); },380); at(()=>{ p.firstChild.src = G3S('plankx'); cls(p,'snap'); g3Pose(hero,'wet'); mv(hero,x,-26,360,'ease-in'); },800); at(()=>{ fx(hero,'splash',18,.35); g3Play('nuoc',.8,1); shake(); pop(hero,'Tõm!','no'); cls(hero,'bob'); p.remove(); },1160); },
        end(w){ if(w){ for(let k=c;k<n;k++) at(()=> put(k),(k-c)*90); at(()=>{ g3Pose(hero,'run'); mv(hero,60,2,1100,'linear'); },400); at(()=>{ g3Pose(hero,'cheer'); cls(hero,'jump'); },1520); } else { g3Pose(hero,'wet'); mv(hero,-60,2,600); } }};
    },
    /* mỗi câu đúng thắp một ngọn đèn; sai thì bóng ma nhảy ra */
    lantern(o){
      bg('night','lantern'); const n = o.n, X = k=> -66+132*(k+.5)/n, L = Array.from({length:n},(_,k)=> mk(g3Img('lan-0'),'lan',X(k),k%2?4:9,Math.min(17,150/n))), hero = mk(hr(),'hero x',-78,-6,26); let c = 0; const inn = W.querySelector('.st-in'), dim = ()=> inn.style.setProperty('--dim', (.62*(1-c/n)).toFixed(2)); dim(); g3Pre(['lan-1','ghost']);
      return {step(){ g3Pose(hero,'idle'); mv(hero, X(c)-9, -6, 500); },
        good(k){ const l = L[c]; if(!l) return; g3Pose(hero,'act',700); at(()=>{ l.firstChild.src = G3S('lan-1'); l.classList.add('lit'); c++; dim(); pop(l,k>2?`Sáng ${k} đèn liền!`:'Bừng sáng!','ok'); },260); at(()=> g3Pose(hero,'cheer',900),760); },
        bad(){ const g = mk(g3Img('ghost'),'gho',hero.x+60,26,22); mv(g,hero.x+17,2,520,'ease-in'); at(()=>{ g3Pose(hero,'hurt'); cls(hero,'ow'); pop(g,'Hù!!!','no'); shake(); mv(hero,hero.x-7,-6,200); },520); at(()=>{ mv(g,g.x+70,60,900); g.style.opacity = 0; if(c>0){ const l = L[--c]; l.classList.remove('lit'); l.firstChild.src = G3S('lan-0'); dim(); pop(l,'Phụt!','no'); } },1400); },
        end(w){ if(w) L.forEach((l,k)=> at(()=>{ l.firstChild.src = G3S('lan-1'); l.classList.add('lit'); c = Math.max(c,k+1); dim(); },k*70)); mv(hero,0,-6,700); g3Pose(hero,w?'cheer':'sad'); if(w) cls(hero,'jump'); }};
    },
    /* mỗi quả bom làm lâu đài đối thủ vỡ thêm, quả cuối thì sập; sai thì bom dội về */
    castle(o){
      bg('castle','castle'); G3A.war = true; const n = o.n, me = mk(g3Img('f-me-0'),'cas',-58,2,56), foe = mk(g3Img('f-foe-0'),'cas',58,2,56), hero = mk(hr(),'hero',-22,-4,27), lord = mk(g3Img('m-lord-a'),'mon',25,-4,26); let g = 0, b = 0, ml = 0; g3Pre(Array.from({length:8},(_,i)=>['f-foe-'+(i+1),'f-me-'+(i+1)]).flat().concat('m-lord-d','bomb'));
      const lv = (d,k,s)=>{ d.firstChild.src = G3S(`f-${s}-${k}`); }, bomb = g3Img('bomb');
      function blast(d,k,s,t,c){ lv(d,k,s); fx(d,'boom',14); shake(); cls(d,'rock'); sfxBoom(); pop(d,t,c); }
      return {step(){ g3Pose(hero,'idle'); lord.firstChild.src = G3S('m-lord-a'); },
        good(k){ g++; g3Pose(hero,'act',700); at(()=> toss(bomb,[-18,24],[56,22],620,30,'',()=>{ blast(foe,Math.max(1,Math.min(7,Math.round(7*g/n))),'foe',g===1?'Nứt rồi!':k>2?`Bom x${k}!`:'Rầm!','ok'); lord.firstChild.src = G3S('m-lord-d'); cls(lord,'ow'); at(()=> g3Pose(hero,'cheer',1000),200); }),160); },
        bad(){ b++; g3Pose(hero,'act',600); at(()=> toss(bomb,[-18,24],[26,24],420,16,'',()=>{ pop(lord,'Dội lại nè!','no'); toss(bomb,[26,24],[-50,24],600,26,'',()=>{ ml = Math.min(7,Math.max(ml+1,Math.round(7*b/Math.max(4,n*.6)))); blast(me,ml,'me','Lâu đài mình trúng bom!','no'); g3Pose(hero,'hurt'); cls(hero,'ow'); fx(hero,'dizzy',1700,.05); }); }),140); },
        end(w){ if(w){ g3Pose(hero,'act',600); [0,260,520].forEach((d,j)=> at(()=> toss(bomb,[-18,24],[46+j*10,16+j*8],560,34,'',()=>{ blast(foe,j<2?7:8,'foe',j<2?'Rầm!':'SẬP RỒI!','ok'); if(j===2){ fx(foe,'boom',26); lord.firstChild.src = G3S('m-lord-d'); cls(lord,'ko'); } }),d)); at(()=>{ g3Pose(hero,'cheer'); cls(hero,'jump'); },1500); }
          else { [0,300].forEach((d,j)=> at(()=> toss(bomb,[25,24],[-56,20],560,30,'',()=> blast(me,j?8:7,'me','Sập mất rồi!','no')),d)); at(()=> g3Pose(hero,'sad'),1300); } }};
    },
    /* sút vào ô của đáp án; sai thì thủ môn bắt được, bóng bật vào đầu */
    goal(){
      bg('pitch','goal'); const goal = mk(g3Img('goal'),'gol',0,8,96), kp = mk(g3Img('keeper'),'kep',0,8,24), hero = mk(hr(),'hero',-30,-13,27), ball = mk(g3Img('ball'),'bal',-14,-12,9); let P = [], L = []; g3Pre(['keeperd']);
      const spots = n=> n<=3 ? [[-31,26],[0,37],[31,26]] : n===4 ? [[-31,36],[31,36],[-31,17],[31,17]] : Array.from({length:n},(_,i)=>[-36+72*(i%4)/3, i<4?38:16]);
      const back = ()=>{ ball.classList.remove('sml'); mv(ball,-14,-12); mv(kp,0,8,300); kp.style.rotate = ''; kp.firstChild.src = G3S('keeper'); goal.classList.remove('net'); };
      return {step(){ g3Pose(hero,'idle'); back(); }, opts(lab){ L.forEach(x=> x.remove()); P = spots(lab.length||3); L = lab.map((l,i)=>{ const e = mk(`<button class="st-slot" data-i="${i}">${l}</button>`,'slt',P[i][0],P[i][1],12); e.firstChild.onclick = ()=> V.onPick && V.onPick(i); return e; }); },
        good(k,v){ const p = P[v!=null && P[v] ? v : Math.floor(Math.random()*P.length)] || [0,30]; g3Pose(hero,'act',600); ball.classList.add('sml'); mv(ball,p[0],p[1],380,'cubic-bezier(.2,.6,.4,1)'); mv(kp,p[0]>0?-22:p[0]<0?22:20,8,380); kp.style.rotate = p[0]>0?'-55deg':'55deg'; at(()=>{ cls(goal,'net'); fx(ball,'smoke'); kp.firstChild.src = G3S('keeperd'); pop(ball,k>2?`Bàn thứ ${k} liên tiếp!`:'VÀO!!!','ok'); g3Pose(hero,'cheer',1300); },390); },
        bad(v){ const p = P[v!=null && P[v] ? v : 0] || [0,30]; g3Pose(hero,'act',500); ball.classList.add('sml'); mv(ball,p[0],p[1],380); mv(kp,p[0]*.85,Math.max(8,p[1]-10),360); kp.style.rotate = p[0]>5?'35deg':p[0]<-5?'-35deg':''; at(()=>{ pop(kp,'Bắt được!','no'); ball.classList.remove('sml'); mv(ball,-29,6,420,'ease-in'); },480); at(()=>{ g3Pose(hero,'hurt'); cls(hero,'ow'); fx(hero,'dizzy',1700,.05); shake(); mv(ball,-52,-14,500,'ease-out'); },900); },
        end(w){ back(); g3Pose(hero,w?'cheer':'sad'); mv(hero,0,-13,500); ball.style.display = 'none'; if(w){ cls(hero,'jump'); kp.firstChild.src = G3S('keeperd'); } }};
    }
  };
  function play(name, o){ T.forEach(clearTimeout); T = []; G3A.war = false; S = {}; const s = SC[name](o||{}); return s; }
  return {ok:true, V, mount, unmount, play, scenes:Object.keys(SC)};
})();
