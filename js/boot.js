/* Nối các phần và khởi động */
let afterLogin = null;
function requireLogin(go){ if(currentStudent) return go(); afterLogin = go; showLogin(); }
(function(){
  const _login = loginAs;
  loginAs = function(s){ _login(s); /* bài kiểm tra đang làm mà tải lại hoặc tắt trang: tính là bỏ dở, 0 điểm */ TOPICS.forEach(t=> rtSettleAbandoned(t.id,'test')); const f = afterLogin; afterLogin = null; if(f) f(); };
  const _open = openTopic;
  openTopic = function(id){
    requireLogin(()=>{
      _open(id);
      const L = tkSkill(id);
      document.querySelector('.tk-pre').textContent = 'Pre-'+L;
      document.querySelector('.tk-post').textContent = 'Post-'+L;
      window.scrollTo(0,0);
    });
  };
  document.querySelectorAll('nav.sections button[data-panel="pre"],nav.sections button[data-panel="post"]').forEach(b=> b.addEventListener('click', ()=> tkRenderList(b.dataset.panel)));
  const _clear = clearAllTimers;
  clearAllTimers = function(){ _clear(); sgStop(); document.querySelectorAll('.tk-audio audio').forEach(a=>a.pause()); };
  document.getElementById('loginOverlay').addEventListener('click', e=>{ if(e.target.closest('#loginClose')) afterLogin = null; });
  const h = location.hash.slice(1);
  if(NAV_SKILLS.pre.some(s=>s.id===h)) navSel = {level:'pre', skill:h};
  renderTopicGrid(); updateHeaderStats(); renderBadgeShelf();
  const s = (storage.get('students')||[]).find(x=>x.id===storage.get('last'));
  /* chỉ tài khoản cô cấp (hoặc giáo viên) mới mở khoá trang; Firebase kiểm tra lại ngay sau đó */
  if(s && s.cloud) loginAs({id:s.id, name:s.name, cls:s.cls, cid:s.cid, cloud:true}); else if(s && s.staff) loginAs({id:s.id, name:s.name, cls:s.cls, staff:true});
  document.getElementById('gateGo').onclick = ()=> showLogin();
})();

/* ---------- Nút Trang chủ: có ở mọi màn hình ---------- */
function goHome(){
  clearAllTimers(); if(typeof vgLeave==='function') vgLeave(); saveProgress();
  document.querySelectorAll('.rv-overlay.show,.rv-overlay.open').forEach(x=> x.classList.remove('show','open'));
  document.getElementById('topicWorkspace').style.display = 'none';
  document.getElementById('topicScreen').style.display = 'block';
  renderTopicGrid(); window.scrollTo(0,0);
}
(function(){
  const fab = document.getElementById('homeFab'), hd = document.getElementById('btnHome'); let t = 0;
  const label = (s, ask)=>{ fab.querySelector('b').textContent = s; fab.classList.toggle('ask', ask); };
  const go = ()=>{
    /* đang làm Vocabulary Test: thoát là nộp bài, nên hỏi lại một lần */
    if(typeof RT!=='undefined' && RT && RT.phase!=='done' && !fab.classList.contains('ask')){ fab.hidden = false; label('Đang kiểm tra. Bấm lần nữa để nộp bài và thoát', true); clearTimeout(t); t = setTimeout(()=> label('Trang chủ', false), 5000); return; }
    clearTimeout(t); label('Trang chủ', false); goHome();
  };
  fab.onclick = go; hd.onclick = go;
  const w = document.getElementById('topicWorkspace'), upd = ()=>{ fab.hidden = w.style.display==='none' && scrollY<260; };
  new MutationObserver(upd).observe(w, {attributes:true, attributeFilter:['style']}); addEventListener('scroll', upd, {passive:true}); upd();
})();
