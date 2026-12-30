/* ===================================================================
   GAME TỪ VỰNG CHƠI NHANH: ghép thẻ ✗/✓, đua thuyền, Spelling Bee
   Chạy trong khung #arStage của core.js (AR, arFinish, learnCredit…).
   Câu nào cũng có đồng hồ và nút gợi ý.
   =================================================================== */
/* đồng hồ của một câu: thanh chạy + số giây; hết giờ gọi out() */
function arClock(sec, out){
  const u = document.getElementById('acBar'), n = document.getElementById('acSec'); let left = sec, last = Date.now(); clearInterval(AR.clk); if(!u) return;
  const g = AR.g; AR.clk = setInterval(()=>{ if(!u.isConnected || AR.g!==g || g.dead) return clearInterval(AR.clk); const now = Date.now(); if(!document.hidden) left -= (now-last)/1000; last = now; u.style.width = Math.max(0,left/sec*100)+'%'; n.textContent = Math.max(0,Math.ceil(left)); u.parentElement.classList.toggle('low', left<=5); if(left<=0){ clearInterval(AR.clk); out(); } }, 100);
}
const arClockStop = ()=> clearInterval(AR.clk);
const AC_CLOCK = '<div class="ac-clock"><i><u id="acBar"></u></i><b id="acSec"></b></div>';
/* "gồm 2 từ" hoặc "8 chữ cái" */
const arShape = w=>{ const p = w.word.trim().split(/\s+/); return p.length>1 ? `gồm ${p.length} từ` : `${w.word.replace(/[^a-z]/gi,'').length} chữ cái`; };
/* từ gây nhiễu: ưu tiên cùng loại từ để không lộ đáp án */
function arNear(w, n){ const L = shuffle(arWords().filter(x=> x.word!==w.word && x.viet!==w.viet && x.meaning!==w.meaning && !tooClose(x.word,w.word))); return L.filter(x=>x.pos===w.pos).concat(L.filter(x=>x.pos!==w.pos)).slice(0,n); }

/* =================== GHÉP THẺ: hai thẻ có khớp nhau không? =================== */
function arMemory(){
  const words = learnPick(Math.min(20, arWords().length)), T = 12;
  arStage().innerHTML = `<p class="ar-howto"><b>Cách chơi:</b> hai thẻ lật ra cùng lúc. Nếu khớp nghĩa thì bấm <b>✓</b>, không khớp thì bấm <b>✗</b>. Mỗi cặp có ${T} giây.</p><div class="ac-duo demo"><div class="ac-card on"><div class="f"></div><div class="b en">rent</div></div><div class="ac-card on"><div class="f"></div><div class="b">thuê</div></div></div><div class="ar-row"><button class="ar-btn big" id="arGo">🧩 Bắt đầu</button></div>`;
  document.getElementById('arGo').onclick = start;
  function start(){
    const yes = shuffle(words.map((_,i)=> i%2===0)), g = AR.g = {i:0, ok:0, score:0, combo:0, best:0, miss:[], n:0};
    arStage().innerHTML = `<div class="ar-topbar"><span class="ar-q" id="mmQ"></span><span class="ar-q" id="mmC"></span><span class="ar-score" id="mmS">⭐ 0</span>${arEndBtn()}</div>${AC_CLOCK}
      <div class="ac-duo" id="mmDuo"></div><div class="ac-say" id="mmSay" aria-live="polite"></div>
      <div class="ac-xv"><button class="x" id="mmX" aria-label="Không khớp">✗<small>Không khớp</small></button><button class="ar-btn sun sm" id="mmH">💡 Gợi ý</button><button class="v" id="mmV" aria-label="Khớp">✓<small>Khớp</small></button></div>`;
    arBindEnd(()=>{ g.ended = 1; fin(); });
    document.getElementById('mmX').onclick = ()=> judge(false); document.getElementById('mmV').onclick = ()=> judge(true);
    document.getElementById('mmH').onclick = ()=>{ if(g.busy) return; const w = words[g.i], ex = w.example; document.getElementById('mmH').disabled = true; say(`💡 ${escHtml(ex)}`); speakRate(ex); };
    AR.key = e=>{ if(e.key==='ArrowLeft'||e.key==='x'){ e.preventDefault(); judge(false); } else if(e.key==='ArrowRight'||e.key==='v'){ e.preventDefault(); judge(true); } };
    show();
    function say(t, c){ const s = document.getElementById('mmSay'); if(s){ s.className = 'ac-say '+(c||''); s.innerHTML = t; } }
    function show(){
      if(g.dead) return; if(g.i>=words.length) return fin();
      const w = words[g.i], other = yes[g.i] ? w : arNear(w,3)[Math.floor(Math.random()*3)] || arNear(w,1)[0], en2 = g.i%3===2; g.busy = true; g.w = w;
      document.getElementById('mmQ').textContent = `Cặp ${g.i+1}/${words.length}`; document.getElementById('mmC').textContent = g.combo>1?`🔥 x${g.combo}`:''; document.getElementById('mmH').disabled = false; say('');
      document.getElementById('mmDuo').innerHTML = `<div class="ac-card"><div class="f"></div><div class="b en">${escHtml(w.word)}<small>${escHtml(w.ipa||'')}</small></div></div><div class="ac-card"><div class="f"></div><div class="b ${en2?'def':''}">${escHtml(en2?other.meaning:other.viet)}</div></div>`;
      document.getElementById('acBar').style.width = '100%'; document.getElementById('acSec').textContent = T;
      arT(()=>{ document.querySelectorAll('#mmDuo .ac-card').forEach(c=> c.classList.add('on')); sfx('flip'); speak(w.word); g.busy = false; arClock(T, ()=> judge(null)); }, 350);
    }
    function judge(v){
      if(g.busy || g.dead) return; g.busy = true; arClockStop(); const w = words[g.i], right = yes[g.i], ok = v===right; g.n++; learnCredit(w, ok);
      const c = document.querySelectorAll('#mmDuo .ac-card'); c.forEach(x=> x.classList.add(ok?'ok':'no'));
      if(ok){ g.ok++; g.combo++; g.best = Math.max(g.best,g.combo); g.score += 10+Math.min(5,g.combo-1)*2; sfx(g.combo>2?'coin':'good'); } else { g.combo = 0; g.miss.push(w); sfx('bad'); }
      if(right) c.forEach((x,j)=> x.classList.add(j?'joinr':'joinl')); else c[1].classList.add('fall');
      document.getElementById('mmS').textContent = `⭐ ${g.score}`; say(`${ok?'Đúng rồi!':v===null?'Hết giờ!':'Chưa đúng!'} <b>${escHtml(w.word)}</b> = ${escHtml(w.viet)}`, ok?'ok':'no');
      arT(()=>{ g.i++; show(); }, ok?1300:2600);
    }
    function fin(){ if(g.done) return; g.done = 1; arClockStop(); arFinish('memory', g.ok, Math.max(g.n,1), g.miss, {line:`Xác nhận đúng ${g.ok}/${g.n} cặp${g.ended?` (dừng ở ${g.n}/${words.length})`:''} · chuỗi dài nhất ${g.best}`}); }
  }
}

/* =================== ĐUA THUYỀN =================== */
const AC_BLOCK = [['rock','Tảng đá chắn đường!'],['crocodile','Cá sấu há miệng chờ!'],['cyclone','Xoáy nước!'],['wood','Khúc gỗ trôi ngang!'],['octopus','Bạch tuộc vươn vòi!'],['ice','Tảng băng trôi!'],['shark','Cá mập lượn quanh!'],['oil','Thùng phuy nổi!'],['spouting','Cá voi nổi lên phun nước!'],['hippopotamus','Hà mã đang tắm!'],['turtle','Đàn rùa băng qua!'],['bomb','Thuỷ lôi trôi dạt!']];
function arRace(){
  arPickChar('Chọn thuyền đua của em', go, '🏁 Vào vạch xuất phát', AR_BOATS, 'boat');
  arStage().insertAdjacentHTML('afterbegin', `<p class="ar-howto"><b>Cách chơi:</b> bấm <b>BƠI!</b> liên tục để lướt đi. Gặp <b>chướng ngại vật</b> thì phải trả lời câu hỏi: đúng thì vượt qua, sai thì thuyền quay vòng vòng và đối thủ vọt lên trước. Về đích trước hai đối thủ nhé!</p>`);
  function go(){
    const words = learnPick(Math.min(10, arWords().length)), N = words.length, LEG = 100, GOAL = LEG*(N+1), blocks = shuffle(AC_BLOCK).slice(0,N), L = arDefaultKind()==='hear2en';
    const kinds = L ? ['hear2en','gap','listen','vi2en'] : ['vi2en','gap','en2vi','def'], boats = AR_BOATS.map(b=>b.id).filter(b=>b!==boatId());
    const g = AR.g = {me:0, v:0, bots:[0,0], q:null, k:0, ok:0, n:0, miss:[], over:[], spin:0, cam:0, last:performance.now()};
    arStage().innerHTML = `<div class="ar-topbar"><span class="ar-q" id="rcQ">Chướng ngại vật 0/${N}</span><span class="ar-q" id="rcP"></span>${arEndBtn()}</div>
      <div class="rc-line"><i style="left:0" class="b0"></i><i class="b1" style="left:0"></i><i class="me" style="left:0"></i><b>🏁</b></div>
      <div class="rc" id="rc"><div class="rc-sky"></div><div class="rc-far" id="rcFar"></div><div class="rc-bank" id="rcBank">${Array.from({length:12},(_,i)=>`<img src="img/game/${i%3===1?'d-tree':i%3?'d-hut':'o-palm'}.webp" alt="" style="left:${i*9}%">`).join('')}</div>
        <div class="rc-water" id="rcWater"></div><div class="rc-finish" id="rcFin"></div>
        <div class="rc-boat b0" id="rcB0"><img src="${PICS[boats[0]]}" alt=""></div><img class="rc-block" id="rcBlock" alt=""><div class="rc-boat me" id="rcMe"><img src="${PICS[boatId()]}" alt=""><em>Em</em></div><div class="rc-boat b1" id="rcB1"><img src="${PICS[boats[1]]}" alt=""></div>
        <div class="rc-msg" id="rcMsg"></div><div class="rc-q" id="rcBox" hidden></div></div>
      <button class="rc-go" id="rcGo" disabled>BƠI!</button>`;
    const $ = i=> document.getElementById(i), msg = (t,c)=>{ const m = $('rcMsg'); if(!m) return; m.className = 'rc-msg on '+(c||''); m.innerHTML = t; clearTimeout(g.mt); g.mt = arT(()=>{ const x = $('rcMsg'); if(x) x.className = 'rc-msg'; }, 1500); };
    arBindEnd(()=>{ g.ended = 1; fin(); });
    const swim = ()=>{ if(!g.on || g.q || g.done || g.spin>Date.now()) return; g.v = Math.min(62, g.v+15); sfx('tap'); const b = $('rcGo'); b.classList.remove('hit'); void b.offsetWidth; b.classList.add('hit'); };
    $('rcGo').onclick = swim; $('rc').onclick = e=>{ if(!e.target.closest('.rc-q')) swim(); };
    AR.key = e=>{ if(e.key===' '||e.key==='ArrowRight'){ e.preventDefault(); if(!e.repeat) swim(); } else if(g.q && /^[1-3]$/.test(e.key)){ const b = document.querySelectorAll('#rcBox .ar-opt')[+e.key-1]; if(b) b.click(); } };
    const next = ()=>{ const b = blocks[g.k], im = $('rcBlock'); if(b){ im.src = `img/game/o-${b[0]}.webp`; im.className = 'rc-block '+b[0]; im.hidden = false; } else im.hidden = true; }; next();
    let c = 3; const tick = ()=>{ if(g.dead) return; if(c){ msg(String(c),'cd'); sfx('tap'); c--; arT(tick,650); } else { msg('Bơi thôi!','cd'); sfx('coin'); g.on = 1; $('rcGo').disabled = false; g.last = performance.now(); } }; tick(); AR.raf = requestAnimationFrame(loop);
    const PX = 4.2; let W = 0;
    function loop(t){
      if(g.dead || !$('rc')) return; const dt = Math.min(.06,(t-g.last)/1000); g.last = t; W = $('rc').clientWidth; const now = Date.now(), spin = g.spin>now;
      if(g.on && !g.done){
        if(!g.q && !spin){ g.me += g.v*dt; g.v = Math.max(0, g.v-34*dt); const stop = LEG*(g.k+1)-9; if(g.k<N && g.me>=stop){ g.me = stop; g.v = 0; ask(); } if(g.me>=GOAL){ g.me = GOAL; g.done = 1; end(); } }
        if(!g.q) g.bots = g.bots.map((p,i)=>{ const base = [23,20][i]+Math.sin(t/900+i*2)*5, lead = p-g.me, sp = spin ? Math.max(34,(g.me+30-p)/1.6) : lead>70 ? 9 : lead<-60 ? base+13 : base, q = Math.min(GOAL, p+sp*dt); if(q>=GOAL && !g.over.includes(i)) g.over.push(i); return q; });
      }
      const x0 = W<560 ? W*.24 : W*.28, S = W<560?3.1:PX, at = p=> x0+(p-g.me)*S; $('rcMe').style.transform = `translate(${x0}px,0)`; [0,1].forEach(i=> $('rcB'+i).style.transform = `translate(${Math.max(-80,Math.min(W+20,at(g.bots[i])))}px,0)`);
      if(g.k<N) $('rcBlock').style.transform = `translate(${at(LEG*(g.k+1))+14}px,0)`; $('rcFin').style.transform = `translate(${at(GOAL)+30}px,0)`; $('rcWater').style.backgroundPositionX = -g.me*S+'px,'+(-g.me*S*1.3)+'px'; $('rcBank').style.transform = `translateX(${-(g.me*S*.35)%(W*.27)}px)`; $('rcFar').style.backgroundPositionX = -g.me*S*.08+'px';
      const li = document.querySelectorAll('.rc-line i'); [g.bots[0],g.bots[1],g.me].forEach((p,i)=> li[i].style.left = p/GOAL*100+'%'); $('rcP').textContent = `Đang đứng thứ ${1+g.bots.filter(p=>p>g.me).length}`;
      AR.raf = requestAnimationFrame(loop);
    }
    function ask(){
      const w = words[g.k]; let k = kinds[g.k%kinds.length]; const gap = k==='gap' && gapSentence(w); if(k==='gap' && !gap) k = 'vi2en'; const f = k==='listen'||k==='en2vi' ? 'viet' : 'word', aud = k==='hear2en'||k==='listen';
      const opts = k==='hear2en' ? arSimilarOptions(w,3) : shuffle([w, ...arNear(w,2)]); g.q = w; sfx('bad'); $('rcGo').disabled = true; msg(blocks[g.k][1],'warn');
      arT(()=>{ if(g.dead) return; const B = $('rcBox'); B.hidden = false;
        B.innerHTML = `${AC_CLOCK}<div class="qt">${aud?'<button class="ar-spk" id="rcS">🔊</button>':''}<span>${k==='hear2en'?'Em nghe thấy từ nào?':k==='listen'?'Từ em nghe có nghĩa là gì?':k==='en2vi'?`<b>${escHtml(w.word)}</b> nghĩa là gì?`:k==='gap'?gap.replace(/<button[\s\S]*$/,''):k==='def'?escHtml(w.meaning):`Từ nào nghĩa là “${escHtml(w.viet)}”?`}</span></div>
          <div class="ar-opts">${opts.map((o,i)=>`<button class="ar-opt" data-i="${i}">${escHtml(o[f])}</button>`).join('')}</div><button class="ar-btn sun sm" id="rcH">💡 Gợi ý</button>`;
        if(aud){ $('rcS').onclick = ()=> speak(w.word); speak(w.word); } const O = [...document.querySelectorAll('#rcBox .ar-opt')], ri = opts.indexOf(w); let shut = 0;
        $('rcH').onclick = ()=>{ $('rcH').disabled = true; const j = shuffle([0,1,2]).find(i=> i!==ri && O[i]); O[j].disabled = true; O[j].classList.add('gone'); };
        const pick = i=>{ if(shut) return; shut = 1; arClockStop(); const ok = i===ri; O[ri].classList.add('right'); if(i>=0 && !ok) O[i].classList.add('wrong'); $('rcH').disabled = true; learnCredit(w, ok); g.n++; speak(k==='gap'?gapEx(w):w.word); if(ok){ g.ok++; sfx('good'); } else { g.miss.push(w); sfx('bad'); }
          arT(()=>{ if(g.dead) return; B.hidden = true; B.innerHTML = ''; const me = $('rcMe'), im = $('rcBlock'); g.q = null; $('rcQ').textContent = `Chướng ngại vật ${g.k+1}/${N}`;
            if(ok){ me.classList.remove('jump'); void me.offsetWidth; me.classList.add('jump'); msg('Vượt qua rồi!','ok'); g.me += 22; g.v = 30; im.classList.add('out'); g.k++; arT(next,500); $('rcGo').disabled = false; }
            else { g.spin = Date.now()+2300; me.classList.add('spin'); msg(i<0?'Hết giờ! Thuyền quay vòng vòng…':'Ôi! Thuyền quay vòng vòng…','no'); arT(()=>{ me.classList.remove('spin'); g.me += 22; im.classList.add('out'); g.k++; arT(next,500); $('rcGo').disabled = false; }, 2300); }
          }, ok?900:1700); };
        O.forEach((b,i)=> b.onclick = e=>{ e.stopPropagation(); pick(i); }); arClock(20, ()=> pick(-1)); }, 750);
    }
    function end(){ const pl = g.over.length+1; $('rcGo').disabled = true; msg(pl===1?'🥇 Về nhất!':pl===2?'🥈 Về nhì!':'🥉 Về ba!','ok'); sfxApplause(1.4,.6); arT(()=> fin(pl), 1500); }
    function fin(pl){ if(g.fin) return; g.fin = 1; g.done = 1; arClockStop(); const a = g.n?g.ok/g.n:0; arFinish('race', g.ok, Math.max(g.n,1), g.miss, {title:pl?['🥇 Về nhất!','🥈 Về nhì!','🥉 Về ba!'][pl-1]:'Em dừng cuộc đua', stars:pl?Math.max(1,Math.min(a>=.9?3:a>=.6?2:1, 4-pl)):0, line:`Vượt ${g.ok}/${g.n} chướng ngại vật`}); }
  }
}

/* =================== SPELLING BEE: hái chữ trên tổ ong =================== */
function arBee(){
  const words = learnPick(arWords().length).filter(arSpellable).slice(0,12);
  arStage().innerHTML = `<p class="ar-howto"><b>Cách chơi:</b> nghe từ rồi hái từng chữ cái theo đúng thứ tự (bấm vào ô tổ ong hoặc gõ bàn phím). Hái sai thì gấu cựa mình, <b>sai 3 lần gấu tỉnh giấc</b> và cướp mất hũ mật.</p><div class="be-demo"><img src="img/game/o-honey.webp" alt=""><img src="img/game/o-bear.webp" alt=""></div><div class="ar-row"><button class="ar-btn big" id="arGo">🍯 Đi hái mật</button></div>`;
  document.getElementById('arGo').onclick = ()=>{ const g = AR.g = {i:0, ok:0, n:0, miss:[], streak:0}; turn(g); };
  function turn(g){
    if(g.dead) return; if(g.i>=words.length || g.ended) return fin(g);
    const w = words[g.i], ch = [...w.word.toLowerCase()], need = ch.map((c,i)=> /[a-z]/.test(c)?i:-1).filter(i=>i>=0), pool = need.map(i=>ch[i]), T = 20+need.length*2; let k = 0, bad = 0, hint = 0, over = false;
    const extra = Math.max(2, Math.min(5, (pool.length>9?14:12)-pool.length)), decoy = shuffle('aeioulnrstcdpm'.split('').filter(c=>!pool.includes(c))).slice(0,extra), cells = shuffle([...pool,...decoy]).map((c,i)=>({c,i}));
    arStage().innerHTML = `<div class="ar-topbar"><span class="ar-q">Từ ${g.i+1}/${words.length}</span><span class="ar-score">🍯 ${g.ok}</span><span class="ar-q">${g.streak>1?'🔥 x'+g.streak:''}</span>${arEndBtn()}</div>${AC_CLOCK}
      <div class="be" id="be"><div class="be-top"><button class="ar-spk" id="beS" aria-label="Nghe lại">🔊</button><div><b>${escHtml(w.viet)}</b><small>${escHtml(w.pos||'')} · ${arShape(w)}</small></div></div>
        <div class="be-word" id="beW">${ch.map((c,i)=> c===' '?'<span class="sp"></span>':/[a-z]/.test(c)?`<span data-p="${i}"></span>`:`<span class="fx">${escHtml(c)}</span>`).join('')}</div>
        <div class="be-mid"><div class="be-hive">${cells.map(x=>`<button data-i="${x.i}">${x.c}</button>`).join('')}</div>
          <div class="be-bear s0" id="beB"><img src="img/game/o-bear.webp" alt="Gấu"><span class="z">Z z z</span><span class="life">${'●'.repeat(3)}</span></div><img class="be-pot" id="beP" src="img/game/o-honey.webp" alt=""></div>
        <div class="be-res" id="beR"><button class="ar-btn sun sm" id="beH">💡 Gợi ý chữ tiếp theo</button></div></div>`;
    const $ = i=> document.getElementById(i), slot = i=> document.querySelector(`#beW [data-p="${i}"]`); const cur = ()=>{ document.querySelectorAll('#beW .cur').forEach(x=>x.classList.remove('cur')); if(k<need.length) slot(need[k]).classList.add('cur'); }; cur();
    $('beS').onclick = ()=> speak(w.word); arBindEnd(()=>{ if(over) g.i++; g.ended = 1; arClockStop(); fin(g); });
    const pick = (b, c)=>{ if(over) return; if(c===ch[need[k]]){ if(b) b.classList.add('off'); const s = slot(need[k]); s.textContent = c; s.classList.add('on'); k++; sfx('tap'); cur(); if(k===need.length) done(true); }
      else { bad++; sfx('bad'); if(b){ b.classList.remove('no'); void b.offsetWidth; b.classList.add('no'); } const B = $('beB'); B.className = 'be-bear shake s'+bad; B.querySelector('.z').textContent = ['Z z z','Hửm…?','Ai đó??','GRỪ!!!'][bad]; B.querySelector('.life').innerHTML = '●'.repeat(3-bad)+'<i>'+'●'.repeat(bad)+'</i>'; if(bad>=3) done(false); } };
    document.querySelectorAll('.be-hive button').forEach(b=> b.onclick = ()=>{ if(!b.classList.contains('off')) pick(b, b.textContent); });
    const byKey = c=> pick([...document.querySelectorAll('.be-hive button:not(.off)')].find(b=>b.textContent===c), c);
    $('beH').onclick = ()=>{ if(over) return; hint++; byKey(ch[need[k]]); const b = $('beH'); if(b && hint>=Math.max(1,Math.floor(need.length/3))) { b.disabled = true; b.textContent = '💡 Hết gợi ý cho từ này'; } };
    AR.key = e=>{ if(over){ if(e.key==='Enter'){ e.preventDefault(); const n = $('beN'); if(n) n.click(); } return; } if(/^[a-zA-Z]$/.test(e.key) && !e.ctrlKey && !e.metaKey){ e.preventDefault(); byKey(e.key.toLowerCase()); } };
    arT(()=> speak(w.word), 250); arClock(T, ()=> done(false, 1));
    function done(ok, late){ if(over) return; over = true; arClockStop(); g.n++; learnCredit(w, ok); need.forEach(i=>{ const s = slot(i); if(!s.textContent){ s.textContent = ch[i]; s.classList.add('fill'); } }); document.querySelectorAll('#beW .cur').forEach(x=>x.classList.remove('cur'));
      if(ok){ g.ok++; g.streak++; sfx('coin'); $('beP').classList.add('win'); } else { g.streak = 0; g.miss.push(w); const B = $('beB'); B.className = 'be-bear s3 run'; B.querySelector('.z').textContent = 'GRỪ!!!'; $('beP').classList.add('lost'); sfx('bad'); } speak(w.word);
      $('beR').innerHTML = `<div class="ar-answer">${ok?'🎉 Hái trọn từ rồi!':late?'⏰ Hết giờ!':'🐻 Gấu tỉnh mất rồi!'} <b>${escHtml(w.word)}</b> <span>${escHtml(w.ipa||'')} · ${escHtml(w.viet)}</span></div><button class="ar-btn" id="beN">${g.i+1>=words.length?'Xem kết quả':'Từ tiếp theo →'}</button>`;
      $('beN').onclick = ()=>{ g.i++; turn(g); }; $('beN').focus({preventScroll:true}); $('beN').scrollIntoView({block:'nearest'}); }
  }
  function fin(g){ if(g.done) return; g.done = 1; arFinish('bee', g.ok, Math.max(g.n,1), g.miss, {line:`Hái đủ ${g.ok}/${g.n} từ${g.ended?` (dừng ở ${g.n}/${words.length})`:''}`}); }
}
