/* IVY IELTS Extensive. Nội dung: units.js (danh sách unit, từ vựng) và content/<unit>.json (bài Pre, While, Post). */
{
const $=s=>document.querySelector(s),app=$('#app'),U=window.UNITS,byId=Object.fromEntries(U.map(u=>[u.id,u]));
const E=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const SK=[{id:'listening',ic:'🎧',t:'Listening',h:'index.html#listening',n:11},{id:'reading',ic:'📖',t:'Reading',h:'index.html#reading',n:10},{id:'w1',ic:'📊',t:'Writing Task 1',d:'Năm unit theo dạng biểu đồ. Học từ vựng và cấu trúc, tập viết từng phần, rồi viết bài hoàn chỉnh.'},{id:'w2',ic:'✍️',t:'Writing Task 2',d:'Sáu unit theo dạng đề, mỗi unit 16 bài tập và đi cùng một buổi học 105 phút.'}];
const TABS=[['vocab','Từ vựng'],['game','Trò chơi'],['pre','Pre'],['while','While'],['post','Post']];
const W1T=[['learn','Learn'],['game','Game'],['practice','Practice'],['review','Review'],['pre','Pre'],['while','While'],['post','Post'],['test','Vocabulary Test']],W1I=['learn','game','practice','review','test'],NW=[31,30,32,31,31];
const w1=u=>u.skill==='w1',w1p=(u,k)=>{try{return((JSON.parse(localStorage.getItem('ivyx_w1')||'{}')[u.n])||[])[W1I.indexOf(k)]||0}catch(e){return 0}},w1h=(u,k)=>'index.html#W'+u.n+'-'+k;
const WHEN={w1:{pre:'Từ vựng và cấu trúc câu dùng cho cả unit.',while:'Cách viết từng phần, kèm bài tập viết riêng phần đó.',post:'Chọn cách luyện rồi viết bài hoàn chỉnh. Nộp bài xong thì bài mẫu mở ra.'},w2:{pre:'Làm ở nhà, trước buổi học.',while:'Viết bài ở nhà theo template.',post:'Viết bài hoàn chỉnh, rồi đọc bài mẫu và củng cố.'}};
/* ---- lưu trên máy ---- */
let IUID='';try{IUID=window.IVY_FB&&localStorage.getItem('ivyx_uid')||''}catch(e){}
const KEY='ivy-extensive-v1'+(IUID?'_'+IUID:'');let S={a:{},w:{},done:{},xp:0,days:[],me:{}};
try{S=Object.assign(S,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}if(window.WCL)WCL.touch()};
const day=(n=0)=>{const d=new Date();d.setDate(d.getDate()+n);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const toast=t=>{const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('on'),2200)};
const xp=n=>{const l=lvl();S.xp+=n;if(!S.days.includes(day()))S.days.push(day());save();head();if(lvl()>l)toast('Lên Level '+lvl()+'! Tiếp tục phát huy nhé.')};
const lvl=()=>Math.floor(Math.sqrt(S.xp/50))+1;
const streak=()=>{let n=0,i=S.days.includes(day())?0:-1;while(S.days.includes(day(i))){n++;i--}return n};
const STEP=[1,3,7,14,30],wk=(u,i)=>u.id+':'+u.words[i][0];
const know=(k,ok)=>{const w=S.w[k]||{n:0};w.n=ok?Math.min(w.n+1,5):0;w.d=day(ok?STEP[w.n-1]:0);S.w[k]=w;save()};
const learned=u=>u.words.filter((w,i)=>(S.w[wk(u,i)]||{}).n>0).length;
const allW=U.filter(u=>!w1(u)).flatMap(u=>u.words.map((w,i)=>({u,i,w,k:wk(u,i)})));
const due=()=>allW.filter(x=>S.w[x.k]&&S.w[x.k].d<=day());
const stage=(u,s)=>{if(s==='pre'&&window.PREUI&&PREUI.has(u.id))return PREUI.pct(u.id);if(S.done[u.id+'-'+s])return 100;const p=u.id+'-'+s+'-';const n=Object.keys(S.a).filter(k=>k.startsWith(p)&&!k.includes('-ck-')&&S.a[k]).length;return Math.min(99,Math.round(n/Math.max(1,u.st[s][0])*100))};
const pct=(u,t)=>w1(u)&&(t==='vocab'||W1I.includes(t))?w1p(u,t==='vocab'?'learn':t):t==='vocab'?Math.round(learned(u)/u.words.length*100):t==='game'?null:stage(u,t);
const total=u=>Math.round((pct(u,'vocab')+stage(u,'pre')+stage(u,'while')+stage(u,'post'))/4);
function head(){const l=lvl(),a=50*(l-1)**2,b=50*l**2;$('#lv').textContent=l;$('#lvbar').style.width=(S.xp-a)/(b-a)*100+'%';$('#streak').textContent=streak();$('#score').textContent=S.xp;$('#known').textContent=allW.filter(x=>(S.w[x.k]||{}).n>0).length;$('#allw').textContent=allW.length;const d=due().length;$('#due').textContent=d||''}
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const say=t=>{try{const m=new SpeechSynthesisUtterance(t.replace(/\(.*?\)/g,'').replace(/\//g,', '));m.lang='en-GB';m.rate=.9;speechSynthesis.cancel();speechSynthesis.speak(m)}catch(e){}};
/* ---- trang chủ ---- */
function home(sk){sk=sk||S.sk||'w1';S.sk=sk;save();const K=SK.find(x=>x.id===sk),list=U.filter(u=>u.skill===sk),last=byId[S.last&&S.last[0]];
app.innerHTML=`<section class="hero"><div><h1>Từ 5.5 lên <span class="nw">6.5+</span> trong 4 tháng</h1><p>Mỗi unit đi theo một đường: học từ vựng, chơi để nhớ, rồi làm Pre, While và Post ngay trên web.</p><div class="row">${last?`<a class="btn" href="#${S.last.join('-')}">Học tiếp: ${E(last.title)}</a>`:`<a class="btn" href="index.html#W1-learn">Bắt đầu Unit 1</a>`}</div></div>
<svg viewBox="0 0 420 220" role="img" aria-label="Đường đi từ band 5.5 lên 6 đến 6.5 trong 4 tháng"><g stroke="#ffffff2e"><path d="M40 40H400M40 90H400M40 140H400M40 190H400"/></g><rect x="40" y="40" width="360" height="50" fill="#FFD16633"/><path d="M40 140C140 136 170 112 230 100S340 74 400 60V190H40Z" fill="#BB000088"/><path d="M40 140C140 136 170 112 230 100S340 74 400 60" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/><circle cx="40" cy="140" r="9" fill="#fff"/><circle cx="398" cy="60" r="11" fill="#FFD166"/><g fill="#fff" font-family="inherit" font-weight="800" font-size="24"><text x="54" y="172">5.5</text><text x="298" y="34" fill="#FFD166">6.5+</text></g><g fill="#E3E1E6" font-size="14" text-anchor="middle"><text x="85" y="212">Tháng 1</text><text x="175" y="212">Tháng 2</text><text x="265" y="212">Tháng 3</text><text x="355" y="212">Tháng 4</text></g></svg></section>
<nav class="chips" aria-label="Kỹ năng">${SK.map(x=>{const n=U.filter(u=>u.skill===x.id).length;return`<a href="${x.h||'#'+x.id}" class="${x.id===sk?'on':''}" ${x.id===sk?'aria-current="page"':''}>${x.ic} ${x.t} <small>${n?n:x.n} unit</small></a>`}).join('')}</nav>
${list.length?`<div class="intro"><h2>${K.t}</h2><p>${K.d}</p></div><div class="grid">${list.map(card).join('')}</div>`:`<div class="empty"><span>${K.ic}</span><b>${K.t} đang được soạn</b>Bài học sẽ hiện ở đây khi cô hoàn thành nội dung.</div>`}`}
function card(u){return`<a class="card" href="${w1(u)?w1h(u,'learn'):`#${u.id}-vocab`}"><div class="em"><span aria-hidden="true">${u.icon}</span><span class="wc">${w1(u)?NW[u.n-1]:u.words.length} từ</span></div><span class="u">Unit ${u.n}</span><h3>${E(u.title)}</h3><p>${E(u.desc)}</p><div class="bar" role="img" aria-label="Hoàn thành ${total(u)}%"><i style="width:${total(u)}%"></i></div><div class="mini">${(w1(u)?W1T:TABS.filter(t=>t[0]!=='game')).map(t=>{const p=pct(u,t[0]);return`<span class="${p===100?'full':''}">${t[1]} ${p}%</span>`}).join('')}</div></a>`}
/* ---- trong unit ---- */
const C={};let tick=0;
async function unit(u,tab){S.last=[u.id,tab];save();const my=++tick,K=SK.find(x=>x.id===u.skill);
app.innerHTML=`<a class="back" href="#${u.skill}">← ${K.t}</a><div class="uh"><span class="em" aria-hidden="true">${u.icon}</span><div><h1>Unit ${u.n}. ${E(u.title)}</h1><p>${E(u.desc)}</p></div></div><nav class="tabs" aria-label="Các phần của unit">${(w1(u)?W1T:TABS).map(([k,l],i)=>{const p=pct(u,k);return`<a href="${w1(u)&&W1I.includes(k)?w1h(u,k):`#${u.id}-${k}`}" data-t="${k}" class="${k===tab?'on':''}" ${k===tab?'aria-current="page"':''}>${l}${p===null?'':`<small>${p}%</small>`}</a>`}).join('')}</nav><div id="body"></div>`;
const on=$('.tabs .on'),n=$('.tabs');n.scrollLeft=on.offsetLeft-n.offsetLeft-60;
const B=$('#body');if(tab==='vocab')return vocab(u,B);if(tab==='game')return games(u,B);
B.innerHTML='<p class="muted">Đang tải bài…</p>';
try{C[u.id]=C[u.id]||await fetch('content/'+u.id+'.json',{cache:'no-cache'}).then(r=>{if(!r.ok)throw 0;return r.json()})}catch(e){if(my===tick)B.innerHTML='<div class="empty"><b>Chưa tải được bài</b>Em kiểm tra mạng rồi tải lại trang nhé.</div>';return}
if(my===tick)tab==='pre'&&window.PREUI&&PREUI.has(u.id)?PREUI.road(u.id,B):lesson(u,tab,B)}
function lesson(u,s,B){const c=C[u.id],i=TABS.findIndex(t=>t[0]===s),nx=TABS[i+1],nu=U[U.indexOf(u)+1],dk=u.id+'-'+s;
B.innerHTML=`<div class="when"><span><b>${TABS[i][1]}.</b> ${WHEN[u.skill][s]}</span><span>${u.st[s][1]} bài tập</span></div><article class="les">${c.intro?`<section>${c.intro}</section>`:''}${c[s]}</article>
<div class="foot"><div class="row"><button class="btn" id="fin" type="button"></button><button class="btn ghost" id="cp" type="button">📋 Chép bài làm</button></div>${nx?`<a class="btn ghost" href="#${u.id}-${nx[0]}">Sang ${nx[1]} →</a>`:nu&&nu.skill===u.skill?`<a class="btn ghost" href="${w1(nu)?w1h(nu,'learn'):`#${nu.id}-vocab`}">Sang Unit ${nu.n} →</a>`:''}</div>`;
const F=$('#fin'),paint=()=>{const d=S.done[dk];F.textContent=d?'✓ Đã xong phần này':'Đánh dấu đã xong';F.classList.toggle('done',!!d);const t=$(`.tabs [data-t="${s}"] small`);if(t)t.textContent=stage(u,s)+'%'};paint();
F.onclick=()=>{if(S.done[dk])delete S.done[dk];else{S.done[dk]=day();S.paid=S.paid||{};if(!S.paid[dk]){S.paid[dk]=1;xp(20)}}save();paint()};
B.querySelectorAll('.les textarea,.les input').forEach(f=>{if(f.type==='checkbox')f.checked=!!S.a[f.id];else f.value=S.a[f.id]||'';
 if(f.rows)f.style.minHeight=f.rows*25+20+'px';let w=null;if(f.tagName==='TEXTAREA'&&f.rows>5){w=document.createElement('p');w.className='wcnt';f.after(w)}
 const cnt=()=>{if(w)w.textContent=(f.value.trim().match(/\S+/g)||[]).length+' từ'};cnt();
 f.addEventListener('input',()=>{const v=f.type==='checkbox'?f.checked:f.value;if(v&&String(v).trim())S.a[f.id]=v;else delete S.a[f.id];save();cnt();paint()})});
B.querySelectorAll('.sample summary').forEach(x=>x.insertAdjacentHTML('beforeend',' <span class="note">Chỉ mở khi em đã viết xong đề này</span>'));
$('#cp').onclick=()=>copyBox('Bài làm của em',work(u,s));keys(B,c.key||{});if(window.LES)LES.go(u,s,B,c.key||{},F)}
/* ---- đáp án: chỉ hiện cho ô em đã làm. x = chấm đúng/sai, s = câu mẫu để so, n = gợi ý trả lời ---- */
const nz=t=>String(t).toLowerCase().replace(/[’‘`]/g,"'").replace(/[.,;:!?"“”]/g,' ').replace(/\s+/g,' ').trim();
const same=(v,a)=>a.split(' / ').some(z=>{const r=nz(z).split(/\s*\(([^)]*)\)\s*/).map((q,i)=>i%2?`(?:${q}|my|your|his|her|our|their)?`:q.replace(/[.*+?^${}|[\]\\]/g,'\\$&')).join('\\s*');return new RegExp('^'+r+'$').test(nz(v).replace(/ (?= )/g,''))});
function keys(B,K){B.querySelectorAll('.les .ex').forEach(x=>{const F=[...x.querySelectorAll('textarea,input[type=text]')].filter(f=>K[f.id]);if(!F.length)return;
const auto=F.some(f=>K[f.id][0]==='x'),R=document.createElement('div');R.className='kr row';R.innerHTML=`<button class="btn ghost" type="button">${auto?'✓ Kiểm tra':'👀 Xem câu mẫu'}</button><span class="note" aria-live="polite"></span>`;x.append(R);const say=R.lastChild,
clr=f=>{const n=f.nextElementSibling;if(n&&n.classList.contains('kq'))n.remove();f.classList.remove('kok','kno')};F.forEach(f=>f.addEventListener('input',()=>clr(f)));
R.firstChild.onclick=()=>{let ok=0,n=0,wait=0,ex=0;F.forEach(f=>{clr(f);const [k,a]=K[f.id],v=f.value.trim();if(!v||k==='s'&&v.length<a.length*.35||k==='n'&&v.length<8)return wait++;
const hit=k!=='n'&&same(v,a),e=document.createElement('span');if(k==='x'){n++;if(hit)ok++}else ex++;f.classList.toggle('kok',hit);f.classList.toggle('kno',k==='x'&&!hit);
e.className='kq '+(hit?'ok':k==='x'?'no':'s');e.innerHTML=hit?'✓ Đúng rồi':k==='x'?`✗ Đáp án: <b lang="en">${E(a)}</b>`:`${k==='s'?'Câu mẫu':'Gợi ý trả lời'}: <b>${E(a)}</b>`;f.after(e)});
say.textContent=[n?`Đúng ${ok}/${n} ô.`:'',ex?'Câu của em khác câu mẫu vẫn có thể đúng, em so ý và ngữ pháp nhé.':'',wait?(n||ex?`Còn ${wait} ô chưa làm xong.`:'Em viết câu trả lời trước rồi mới xem đáp án nhé.'):''].filter(Boolean).join(' ')}})}
function work(u,s){const L=[`IVY Extensive – ${SK.find(x=>x.id===u.skill).t}, Unit ${u.n}. ${u.title} – ${s.toUpperCase()}`];document.querySelectorAll('.les .ex').forEach(x=>{const v=[...x.querySelectorAll('textarea,input[type=text]')].map((f,i)=>f.value.trim()&&`(${i+1}) ${f.value.trim()}`).filter(Boolean);if(v.length)L.push('',x.dataset.ex+':',...v)});return L.length>1?L.join('\n'):L[0]+'\n\n(Em chưa điền câu nào.)'}
/* ---- từ vựng ---- */
function vocab(u,B,at){let i=at||0,open=false;const N=u.words.length;
const draw=()=>{const w=u.words[i],k=wk(u,i);B.innerHTML=`<div class="stage"><div class="prog"><span>Từ ${i+1}/${N}</span><span>Đã thuộc ${learned(u)}/${N}</span></div><button class="fc" id="fc" type="button"><strong lang="en">${E(w[0])}</strong>${open?`<span>${E(w[1])}</span>${w[2]?`<em>${E(w[2])}</em>`:''}`:''}<small>${open?'Bấm để ẩn nghĩa':'Bấm vào thẻ để xem nghĩa'}</small></button><div class="row mid"><button class="btn ghost" id="pv" type="button" aria-label="Từ trước">←</button><button class="btn ghost" id="sp" type="button">🔊 Nghe</button><button class="btn ghost" id="no" type="button">Học lại</button><button class="btn" id="ok" type="button">Đã thuộc</button><button class="btn ghost" id="nx" type="button" aria-label="Từ sau">→</button></div></div><h2 style="margin-top:28px">Tất cả từ của unit</h2><div class="wl">${u.words.map((x,j)=>`<button type="button" data-j="${j}"><span><b lang="en">${E(x[0])}</b><small>${E(x[1])}</small></span>${(S.w[wk(u,j)]||{}).n>0?'<i title="Đã thuộc">✓</i>':''}</button>`).join('')}</div>`;
const mv=(d,o)=>{i=(i+d+N)%N;open=!!o;draw();$('#fc').focus({preventScroll:true})};
$('#fc').onclick=()=>{open=!open;draw();$('#fc').focus({preventScroll:true})};$('#pv').onclick=()=>mv(-1);$('#nx').onclick=()=>mv(1);$('#sp').onclick=()=>say(w[0]);
$('#ok').onclick=()=>{const first=!((S.w[k]||{}).n>0);if(first){know(k,true);xp(5)}upd();mv(1)};$('#no').onclick=()=>{know(k,false);head();upd();mv(1)};
B.querySelectorAll('[data-j]').forEach(b=>b.onclick=()=>{i=+b.dataset.j;open=true;draw();$('.tabs').scrollIntoView({block:'start'})})};
const upd=()=>{const t=$('.tabs [data-t=vocab] small');if(t)t.textContent=pct(u,'vocab')+'%'};draw()}
/* ---- trò chơi ---- */
const G=[['match','🧩','Ghép cặp','Nối cụm từ với nghĩa'],['quiz','⚡','Đoán nghĩa','10 câu chọn nghĩa đúng'],['type','⌨️','Gõ từ','Nhìn nghĩa, gõ lại cụm từ']];
function games(u,B){B.innerHTML=`<div class="gm">${G.map(g=>`<button type="button" data-g="${g[0]}"><span aria-hidden="true">${g[1]}</span><b>${g[2]}</b><small>${g[3]}</small>${S['best-'+u.id+g[0]]?`<small>Cao nhất: ${E(S['best-'+u.id+g[0]])}%</small>`:''}</button>`).join('')}</div>`;
B.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>play(b.dataset.g,u.words.map((w,i)=>({u,i,w,k:wk(u,i)})),B,p=>{const k='best-'+u.id+b.dataset.g;S[k]=Math.max(S[k]||0,p);save()},()=>games(u,B)))}
function finish(B,ok,n,rec,back,again){if(window.WCL)WCL.game(ok,n);const p=Math.round(ok/n*100);rec&&rec(p);xp(ok*2);B.innerHTML=`<div class="stage"><div class="q">${p>=80?'🏆':'💪'} Đúng ${ok}/${n}<small>Em được cộng ${ok*2} điểm.</small></div><div class="row mid"><button class="btn" id="ag" type="button">Chơi lại</button><button class="btn ghost" id="bk" type="button">Xong</button></div></div>`;$('#ag').onclick=again;$('#bk').onclick=back}
function play(g,pool,B,rec,back){const again=()=>play(g,pool,B,rec,back);if(g==='match')return match(pool,B,rec,back,again);
const qs=shuf(pool).slice(0,10);let i=0,ok=0;
const next=()=>{if(i>=qs.length)return finish(B,ok,qs.length,rec,back,again);const x=qs[i],bar=`<div class="prog"><span>Câu ${i+1}/${qs.length}</span><span>Đúng ${ok}</span></div>`;
const done=r=>{know(x.k,r);if(r)ok++;head();i++;const f=$('#fb');f.innerHTML=(r?'✓ Đúng rồi. ':'Đáp án: ')+`<b lang="en">${E(x.w[0])}</b> = ${E(x.w[1])} <button class="btn" id="go" type="button" style="margin-left:8px">Tiếp</button>`;$('#go').onclick=next;$('#go').focus()};
if(g==='quiz'){const pl=allW.filter(y=>y.w[1]!==x.w[1]&&y.u.skill===x.u.skill),op=shuf([x,...shuf(pl).slice(0,3)]);B.innerHTML=`<div class="stage">${bar}<div class="q" lang="en">${E(x.w[0])}</div><div class="opts">${op.map((o,j)=>`<button class="opt" type="button" data-j="${j}">${E(o.w[1])}</button>`).join('')}</div><div class="fb" id="fb"></div></div>`;
B.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{const r=op[+b.dataset.j]===x;B.querySelectorAll('.opt').forEach((c,j)=>{c.disabled=true;if(op[j]===x)c.classList.add('ok')});if(!r)b.classList.add('no');done(r)})}
else{const nm=t=>t.toLowerCase().replace(/\(.*?\)|[….]|\+.*$/g,'').replace(/\s+/g,' ').trim(),vs=[x.w[0],...x.w[0].split(/[,;/]/)].map(nm).filter(Boolean);
B.innerHTML=`<div class="stage">${bar}<div class="q">${E(x.w[1])}<small>${vs.length>2?'Gõ một trong các cách nói đã học':'Bắt đầu bằng “'+E(vs[0].slice(0,2))+'…”'}</small></div><form class="type" id="tf"><input id="ti" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Gõ cụm từ tiếng Anh"><button class="btn">Kiểm tra</button></form><div class="fb" id="fb"></div></div>`;$('#ti').focus({preventScroll:true});
$('#tf').onsubmit=e=>{e.preventDefault();if($('#ti').disabled||!$('#ti').value.trim())return;$('#ti').disabled=true;done(vs.includes(nm($('#ti').value)))}}};next()}
function match(pool,B,rec,back,again){const n=Math.min(6,pool.length),xs=shuf(pool).slice(0,n),R=shuf(xs);let a=null,b=null,left=n,miss=new Set();
B.innerHTML=`<div class="stage"><p class="prog">Chọn một cụm từ bên trái, rồi chọn nghĩa bên phải.</p><div class="pairs"><div>${xs.map((x,i)=>`<button class="opt" type="button" data-s="a" data-i="${i}" lang="en">${E(x.w[0])}</button>`).join('')}</div><div>${R.map((x,i)=>`<button class="opt" type="button" data-s="b" data-i="${i}">${E(x.w[1])}</button>`).join('')}</div></div></div>`;
B.querySelectorAll('.opt').forEach(o=>o.onclick=()=>{const s=o.dataset.s;B.querySelectorAll('.opt').forEach(z=>{z.classList.remove('no');if(z.dataset.s===s)z.classList.remove('sel')});o.classList.add('sel');if(s==='a')a=o;else b=o;if(!a||!b)return;
const x=xs[+a.dataset.i],y=R[+b.dataset.i],r=x===y;[a,b].forEach(z=>{z.classList.remove('sel');z.classList.add(r?'ok':'no');if(r)z.disabled=true});if(r){know(x.k,!miss.has(x.k));if(!--left)setTimeout(()=>{if(B.isConnected&&B.querySelector('.pairs'))finish(B,n-miss.size,n,rec,back,again)},500)}else miss.add(x.k);a=b=null;head()})}
/* ---- ôn tập ---- */
function review(){const d=due(),l=allW.filter(x=>S.w[x.k]);app.innerHTML=`<a class="back" href="#home">← Trang chủ</a><div class="intro"><h2>Ôn tập từ vựng</h2><p>Từ trả lời đúng được hẹn ôn lại sau 1, 3, 7, 14 rồi 30 ngày. Từ sai quay lại ngay.</p></div><div id="body"></div>`;const B=$('#body');
if(!d.length){const nx=l.map(x=>S.w[x.k].d).sort()[0];B.innerHTML=`<div class="empty"><span>📅</span><b>${l.length?'Hôm nay em đã ôn xong':'Chưa có từ nào để ôn'}</b>${l.length?'Lần ôn tiếp theo: '+nx.split('-').reverse().join('/'):'Em học thẻ từ hoặc chơi trò chơi trong một unit trước nhé.'}<p><a class="btn" href="#${S.last?S.last[0]:'t2-u1'}-vocab">Học từ vựng</a></p></div>`;return}
B.innerHTML=`<div class="stage"><div class="q">${d.length} từ cần ôn hôm nay<small>Mỗi lượt tối đa 10 từ</small></div><div class="row mid"><button class="btn" id="rq" type="button">⚡ Đoán nghĩa</button><button class="btn ghost" id="rt" type="button">⌨️ Gõ từ</button></div></div>`;
$('#rq').onclick=()=>play('quiz',due(),B,null,review);$('#rt').onclick=()=>play('type',due(),B,null,review)}
/* ---- nộp kết quả ---- */
const dlg=$('#dlg');
function copyBox(t,text){dlg.innerHTML=`<h2 id="dlgT">${E(t)}</h2><p class="muted">Em chép nội dung này rồi gửi cho cô qua Zalo hoặc email.</p><textarea id="ct" rows="10" readonly aria-label="Nội dung"></textarea><div class="row" style="margin-top:14px"><button class="btn" id="cc" type="button">Chép</button><button class="btn ghost" id="cx" type="button">Đóng</button></div>`;$('#ct').value=text;dlg.open||dlg.showModal();$('#cx').onclick=()=>dlg.close();$('#cc').onclick=async()=>{try{await navigator.clipboard.writeText(text);toast('Đã chép, em dán vào tin nhắn nhé')}catch(e){$('#ct').select();toast('Em bấm giữ để chép nội dung đã chọn')}}}
$('#btnReport').onclick=()=>{dlg.innerHTML=`<h2 id="dlgT">Nộp kết quả</h2><form id="rf"><label>Họ và tên<input id="rn" autocomplete="name" required></label><label>Lớp<input id="rc" autocomplete="off" required></label><div class="row"><button class="btn">Tạo báo cáo</button><button class="btn ghost" type="button" id="cx">Đóng</button></div></form>`;$('#rn').value=S.me.n||'';$('#rc').value=S.me.c||'';dlg.showModal();$('#cx').onclick=()=>dlg.close();
$('#rf').onsubmit=e=>{e.preventDefault();S.me={n:$('#rn').value.trim(),c:$('#rc').value.trim()};save();const L=[`IVY EXTENSIVE – KẾT QUẢ HỌC`,`${S.me.n} – Lớp ${S.me.c} – ${day().split('-').reverse().join('/')}`,`Level ${lvl()}, ${S.xp} điểm, streak ${streak()} ngày, thuộc ${allW.filter(x=>(S.w[x.k]||{}).n>0).length} từ`];
U.forEach(u=>{if(total(u)||TABS.some(t=>pct(u,t[0])))L.push('',`${SK.find(x=>x.id===u.skill).t}, Unit ${u.n}. ${u.title}`,`Từ vựng ${pct(u,'vocab')}%, Pre ${stage(u,'pre')}%, While ${stage(u,'while')}%, Post ${stage(u,'post')}%`)});if(L.length===3)L.push('','Chưa bắt đầu unit nào.');copyBox('Báo cáo của em',L.join('\n'))}};
/* ---- điều hướng ---- */
let first=true;function go(){const h=location.hash.slice(1),m=h.match(/^(t\d-u\d)(?:-(\w+))?$/);try{speechSynthesis.cancel()}catch(e){}head();
if(m&&w1(byId[m[1]]||{})&&!['pre','while','post'].includes(m[2]))return location.replace(w1h(byId[m[1]],W1I.includes(m[2])?m[2]:'learn'));if(m&&byId[m[1]])unit(byId[m[1]],TABS.some(t=>t[0]===m[2])?m[2]:'vocab');else if(h==='review')review();else home(SK.some(x=>x.id===h)?h:null);
if(!first&&!SK.some(x=>x.id===h))scrollTo(0,m?Math.min(scrollY,$('.uh')?$('.uh').offsetTop:0):0);first=false}
window.WR={KEY,U,get S(){return S},put(x){S=Object.assign({a:{},w:{},done:{},xp:0,days:[],me:{}},x);save();go()},pct,learned,lvl,streak,save,xp,content:id=>C[id],redraw:()=>{go()}};
addEventListener('hashchange',go);document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(a&&a.getAttribute('href')===location.hash){e.preventDefault();go()}});go();
}
