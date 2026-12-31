/* Tên các phần, mức hoàn thành khi giao bài. Dùng chung cho trang học và trang giáo viên */
const IV_SEC = {learn:'Learn', game:'Game', practice:'Practice', review:'Review', pre:'Pre', while:'While', post:'Post', test:'Vocabulary Test', actual:'Actual Test'};
/* mức % coi là làm xong khi cô giao phần đó */
const ivGoal = it=> ({learn:90, game:50, practice:70, review:50}[it.s] || 100);
const ivUnit = u=> /^[LR]\d/.test(u) ? (u[0]==='L'?'Listening':'Reading')+' Unit '+u.slice(1) : /^W\d/.test(u) ? 'Writing Task 1 Unit '+u.slice(1)+' (từ vựng)' : /^t[12]-u/.test(u) ? `Writing Task ${u[1]} Unit ${u.slice(4)}` : /^AT-/.test(u) ? ivAct(u) : u ? u : 'Nhiều unit';
function ivAct(u){ const m = u.match(/^AT-(.*)-(listening|reading)$/); if(!m) return 'Actual Test'; const L = (window.EX_ACTUAL||[]).filter(x=>x[m[2]]), i = L.findIndex(x=>x.id===m[1]); return `${m[2]==='listening'?'Listening':'Reading'} ${i>=0 ? L[i].title : 'Actual Test'}`; }
const ivItem = it=> it.s==='actual' ? ivUnit(it.u) : ivUnit(it.u)+' · '+(IV_SEC[it.s]||it.s);
const ivSkill = u=> /^AT-/.test(u) ? (/listening$/.test(u)?'L':'R') : u[0]==='L' ? 'L' : u[0]==='R' ? 'R' : /^(t1|W\d)/.test(u) ? 'W1' : /^t2/.test(u) ? 'W2' : '';
const ivDue = t=>{ const d = new Date(t); return `${String(d.getHours()).padStart(2,'0')}:${String(d.getMinutes()).padStart(2,'0')} ${['CN','T2','T3','T4','T5','T6','T7'][d.getDay()]} ${d.getDate()}/${d.getMonth()+1}`; };
/* đổi số viết bằng số sang chữ khi so đáp án */
function ivyNumW(n){
  n = Math.floor(n);
  if(n < 20) return IVY_N1[n];
  if(n < 100) return IVY_N10[Math.floor(n/10)] + (n%10 ? ' ' + IVY_N1[n%10] : '');
  if(n < 1000) return IVY_N1[Math.floor(n/100)] + ' hundred' + (n%100 ? ' ' + ivyNumW(n%100) : '');
  if(n < 1e6) return ivyNumW(Math.floor(n/1000)) + ' thousand' + (n%1000 ? ' ' + ivyNumW(n%1000) : '');
  if(n < 1e9) return ivyNumW(Math.floor(n/1e6)) + ' million' + (n%1e6 ? ' ' + ivyNumW(n%1e6) : '');
  return String(n);
}
function ivyYearW(n){ if(n>=2000 && n<2010) return ivyNumW(n); if(n%100===0) return ivyNumW(n/100) + ' hundred'; return ivyNumW(Math.floor(n/100)) + ' ' + (n%100<10 ? 'oh ' + IVY_N1[n%100] : ivyNumW(n%100)); }
function ivyOrdW(n){ const w = ivyNumW(n).split(' '), l = w.pop(); return w.concat(IVY_ORD[l] || (l.endsWith('y') ? l.slice(0,-1)+'ieth' : l+'th')).join(' '); }
function ivyNum(s){
  return String(s==null?'':s)
    .replace(/(\d),(?=\d{3}\b)/g, '$1')
    .replace(/(\d+)\s*%/g, '$1 percent')
    .replace(/[£$€]\s*(?=\d)/g, '')
    .replace(/\b(\d{1,2}):(\d{2})\b/g, (m,h,mi)=> ivyNumW(+h) + ' ' + (+mi===0 ? "o'clock" : +mi<10 ? 'oh ' + IVY_N1[+mi] : ivyNumW(+mi)))
    .replace(/\b(\d+)(st|nd|rd|th)\b/gi, (m,d)=> ivyOrdW(+d))
    .replace(/\b(\d+)\.(\d+)\b/g, (m,a,b)=> ivyNumW(+a) + ' point ' + b.split('').map(c=>IVY_N1[+c]).join(' '))
    .replace(/\b\d+\b/g, m=>{ const n = +m; if(m.length>1 && m[0]==='0') return m.split('').map(c=> c==='0' ? 'oh' : IVY_N1[+c]).join(' '); return (n>=1100 && n<=2099 && m.length===4) ? ivyYearW(n) : ivyNumW(n); })
    .replace(/\b(twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety)-(one|two|three|four|five|six|seven|eight|nine|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)\b/gi, '$1 $2')
    .replace(/\b(hundred|thousand)\s+and\s+/gi, '$1 ')
    .replace(/\ba hundred\b/gi, 'one hundred').replace(/\ba thousand\b/gi, 'one thousand')
    .replace(/\bper cent\b/gi, 'percent');
}
