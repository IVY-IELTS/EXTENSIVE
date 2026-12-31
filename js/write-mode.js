/* Post của Writing: chọn "Luyện viết tự do" hoặc "Luyện như đi thi". Bài mẫu chỉ mở sau khi nộp bài lần đầu.
   Lưu ở S.wt[id] = {n số lần nộp, m chế độ đang làm, e giờ kết thúc, t giờ bắt đầu, v các lần viết} */
(()=>{
const H=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])),T=(h,c,t='div')=>{const e=document.createElement(t);if(c)e.className=c;e.innerHTML=h;return e};
const words=t=>(t.trim().match(/\S+/g)||[]).length,mmss=s=>`${s/60|0}:${String(s%60).padStart(2,'0')}`,now=()=>Date.now();
const get=id=>{const S=WR.S;S.wt=S.wt||{};return S.wt[id]||{n:0,v:[]}},put=(id,o)=>{const S=WR.S;S.wt=S.wt||{};S.wt[id]=o;WR.save()};
const live=new Set(),LOCK=()=>[...live].some(x=>x.isConnected);
/* o: {id, sec, fields, goal, min, need, guide:[phần tử], sample, before, onDone, fx} */
function mount(o){const{sec,fields,goal,min,need,id}=o;let iv=null;const F=fields,total=()=>F.reduce((a,f)=>a+words(f.value),0),val=()=>F.map(f=>f.value.trim()).filter(Boolean).join('\n\n');
const box=T('','wm-x'),side=T('','wm-g'),main=T('','wm-w'),work=T('','wm-r'),smp=T('','wm-s'),pick=T('','wm-p');
const anchor=F[0].closest('.scroll')||F[0];sec.append(pick,work,smp);if(o.top)sec.querySelector('h3').after(pick);work.append(side,main);
const bar=T(`<b class="wm-m"></b><span class="wm-t" role="timer"></span><button type="button" class="btn ghost" data-x="quit"></button>`,'wm-b1'),cnt=T('<div class="wm-b"><i></i></div><span></span>','wm'),act=T(`<button type="button" class="btn" data-x="send">Nộp bài</button><span class="note">Bài tự lưu nháp khi em viết.</span>`,'row');
main.append(bar,anchor,...F.filter(f=>!anchor.contains(f)&&f!==anchor),cnt,act);
if(o.guide.length){const g=T('<summary>🧩 Template và mẫu câu</summary>','','details');g.open=true;g.append(...o.guide);side.append(g)}if(o.plan){const p=T(`<summary>🎒 Dàn ý gợi ý</summary>${o.plan}`,'','details');side.append(p)}
const say=(t)=>o.tip(t),count=()=>{const n=total();cnt.querySelector('i').style.width=Math.min(100,n/goal*100)+'%';cnt.classList.toggle('ok',n>=goal);cnt.querySelector('span').textContent=`${n}/${goal} từ`};
const set=t=>{F.forEach((f,i)=>{f.value=i?'':t;f.dispatchEvent(new Event('input',{bubbles:true}))})};
const open=()=>get(id).n>0||o.before;
const exam=()=>get(id).m==='exam';
function tick(){const s=get(id),l=Math.max(0,Math.round((s.e-now())/1000)),t=bar.querySelector('.wm-t');t.textContent='⏱ '+mmss(l);t.classList.toggle('lo',l<120);if(!l)send(true)}
function stop(){clearInterval(iv);iv=null;live.delete(sec)}
function begin(m){const s=get(id),old=val();if(m==='exam'||s.again){if(old&&!(s.v||[]).some(x=>x.x===old))s.v=[...(s.v||[]),{m:'draft',w:words(old),x:old,d:now()}].slice(-4);if(old){s.m=m;s.again=0;put(id,s);set('')}}
s.m=m;s.again=0;s.t=now();if(m==='exam')s.e=now()+min*6e4;else delete s.e;put(id,s);paint();F[0].focus({preventScroll:true});work.scrollIntoView({block:'start'})}
function send(auto){const s=get(id),n=total(),ex=s.m==='exam';if(!auto&&n<need)return say(`Em viết ít nhất ${need} từ rồi hãy nộp nhé. Hiện có ${n} từ.`);stop();const first=!s.n,sec1=Math.round((Math.min(now(),s.e||now())-(s.t||now()))/1000);
s.v=[...(s.v||[]),{m:ex?'exam':'free',w:n,x:val(),d:now(),s:sec1,a:auto?1:0}].slice(-4);if(n>=need)s.n=(s.n||0)+1;delete s.m;delete s.e;put(id,s);paint();if(n>=need){o.win(first)}o.onDone();pick.scrollIntoView({block:'start'})}
function paint(){const s=get(id),run=!!s.m,last=(s.v||[]).filter(x=>x.m!=='draft').slice(-1)[0];work.hidden=!run;pick.hidden=run;side.hidden=exam();work.classList.toggle('ex',exam());sec.classList.toggle('exam',exam());
bar.querySelector('.wm-m').textContent=exam()?'⏱ Luyện như đi thi':'🌱 Luyện viết tự do';bar.querySelector('.wm-t').textContent='';bar.querySelector('[data-x=quit]').textContent=exam()?'Dừng lượt thi':'Đổi cách luyện';act.querySelector('.note').textContent=exam()?'Hết giờ, web tự nộp bài.':'Bài tự lưu nháp khi em viết.';
if(exam()){live.add(sec);if(!iv){iv=setInterval(()=>sec.isConnected?tick():stop(),1000);tick()}}else stop();count();
pick.innerHTML=(last?`<div class="wm-ok"><b>${last.w>=need?'🎉 Em đã nộp bài!':'⏰ Hết giờ rồi!'}</b><p>${last.w} từ${last.m==='exam'?`, viết trong ${mmss(last.s||0)}. ${last.a?(last.w>=goal?'Em viết đủ từ đúng lúc hết giờ.':'Em chưa viết kịp độ dài yêu cầu, luyện thêm một lượt nhé.'):last.w>=goal?'Em viết kịp giờ thi!':'Em nộp sớm nhưng còn thiếu từ.'}`:'.'}${last.w<need&&!open()?` Cần ít nhất ${need} từ để mở bài mẫu.`:''}</p><details><summary>Đọc lại bài của em</summary><div class="wm-mine" lang="en">${H(last.x)||'<em>Chưa có chữ nào.</em>'}</div></details></div>`:o.before?`<div class="wm-ok"><b>Em đã viết đề này ở phần While.</b><p>Bài mẫu đã mở. Em có thể viết lại để luyện thêm.</p></div>`:'')+
`<h4>${last||o.before?'Viết lại theo cách nào?':'Em muốn luyện theo cách nào?'}</h4><div class="wm-c"><button type="button" class="f" data-m="free"><span class="i">🌱</span><b>Luyện viết tự do</b><ul><li>Không giới hạn thời gian</li><li>Template và mẫu câu hiện ngay bên cạnh</li><li>Bấm xem dàn ý gợi ý khi cần</li><li>Tự động lưu nháp</li></ul></button><button type="button" class="e" data-m="exam"><span class="i">⏱️</span><b>Luyện như đi thi</b><ul><li>Đếm ngược ${min} phút</li><li>Không xem template, dàn ý, bài mẫu</li><li>Hết giờ web tự nộp bài</li><li>Biết mình viết kịp giờ thi chưa</li></ul></button></div>`+(!last&&val()&&!run?'<p class="note">Bài nháp của em vẫn còn. Chọn "Luyện viết tự do" để viết tiếp.</p>':'');
smp.hidden=exam();smp.innerHTML=open()?`<details class="wm-d"><summary>📖 Bài mẫu</summary><div lang="en">${o.sample}</div></details>`:`<p class="wm-l">🔒 <b>Bài mẫu</b> mở sau khi em viết xong và nộp bài lần đầu.</p>`}
pick.onclick=e=>{const b=e.target.closest('[data-m]');if(!b)return;const s=get(id);if((s.v||[]).some(x=>x.m!=='draft')){s.again=1;put(id,s)}begin(b.dataset.m)};
bar.querySelector('[data-x=quit]').onclick=()=>{const s=get(id);stop();delete s.m;delete s.e;put(id,s);paint();o.onDone()};act.firstChild.onclick=()=>send(false);F.forEach(f=>f.addEventListener('input',count));paint();
return{done:()=>get(id).n>0,open}}
window.WMODE={mount,locked:LOCK,open:id=>get(id).n>0};
})();
