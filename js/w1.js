/* Writing Task 1 trong trang học từ vựng: cùng Learn, Game, Practice, Review, Vocabulary Test như Listening.
   Pre, While, Post của Writing nằm ở writing.html, các nút ở đây dẫn sang đó. Địa chỉ mở thẳng: index.html#W1-game */
const isW1 = tid=> /^PRE-W\d+$/.test(tid||'');
const w1Go = (n, s)=>{ saveProgress(); location.href = `writing.html#t1-u${n}-${s}`; };
/* mức hoàn thành để writing.html hiện trên các nút và gửi cho cô */
function w1Share(){
  try{ const o = {}; TOPICS.forEach(t=>{ if(!isW1(t.id)) return; const s = sectionScores(t.id); o[t.unit] = [s.learn, s.game, s.practice, s.review, rtPartPct(t.id,'test')||0]; }); localStorage.setItem('ivyx_w1', JSON.stringify(o)); }catch(e){}
}
(function(){
  const nav = document.querySelector('nav.sections'), pre = nav.querySelector('[data-panel="pre"]'), post = nav.querySelector('[data-panel="post"]');
  const wh = document.createElement('button'); wh.id = 'navWhile'; wh.innerHTML = '<span class="num">06</span>While'; wh.style.display = 'none'; post.before(wh);
  const n = ()=> topicById(state.currentTopic).unit;
  wh.onclick = ()=> w1Go(n(), 'while');
  /* chặn trước các nút Pre và Post có sẵn */
  nav.addEventListener('click', e=>{ const b = e.target.closest('button'); if(b && (b===pre || b===post) && isW1(state.currentTopic)){ e.stopPropagation(); e.preventDefault(); w1Go(n(), b===pre?'pre':'post'); } }, true);
  const _open = openTopic;
  openTopic = function(id){ _open(id); const w = isW1(id); wh.style.display = w ? '' : 'none';
    nav.querySelectorAll('button').forEach(b=>{ const x = b.querySelector('.num'); if(x && b.style.display!=='none') x.textContent = '0'+(1+[...nav.querySelectorAll('button')].filter(q=>q.style.display!=='none').indexOf(b)); });
    if(w){ nav.querySelector('.tk-pre').textContent = 'Pre'; nav.querySelector('.tk-post').textContent = 'Post'; ['pre','post'].forEach(k=>{ const e = document.getElementById('pct-'+k); if(e) e.textContent = ''; }); }
    document.getElementById('backToTopics').textContent = w ? '← Writing Task 1' : W1BACK; };
  const back = document.getElementById('backToTopics'), W1BACK = back.textContent;
  back.addEventListener('click', e=>{ if(!isW1(state.currentTopic)) return; e.stopImmediatePropagation(); clearAllTimers(); saveProgress(); location.href = 'writing.html#w1'; }, true);
  const _up = updateSectionScores; updateSectionScores = function(){ _up(); if(isW1(state.currentTopic)){ ['pre','post'].forEach(k=>{ const e = document.getElementById('pct-'+k); if(e) e.textContent = ''; }); w1Share(); } };
  const _sv = saveProgress; saveProgress = function(){ _sv.apply(this, arguments); if(currentStudent) w1Share(); };
  /* mở thẳng một unit, một mục */
  const go = ()=>{ const m = location.hash.match(/^#W([1-5])(?:-(learn|game|practice|review|test))?$/); if(!m) return; history.replaceState(null, '', location.pathname+location.search);
    requireLogin(()=>{ openTopic('PRE-W'+m[1]); const s = m[2]||'learn'; if(s==='learn') return; const L = [...nav.querySelectorAll('button')], b = s==='test' ? L[L.length-1] : nav.querySelector(`[data-panel="${s}"]`); if(b) b.click(); }); };
  addEventListener('hashchange', go); go();
})();
