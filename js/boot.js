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
  if(s && (FB.on || !s.cloud)) loginAs(s.cloud ? {id:s.id, name:s.name, cls:s.cls, cid:s.cid, cloud:true} : {id:s.id, name:s.name, cls:s.cls});
})();
