/* ===================================================================
   CẢNH 3D: nhân vật, con vật, quái vật và các cảnh chơi
   Mọi hình khối đều dựng bằng code (three.js), không dùng mô hình tải về.
   games.js gọi: Village.mount, Village.play(tên cảnh), S.good / S.bad / S.end
   =================================================================== */
const Village = (()=>{
  if(typeof THREE==='undefined') return {ok:false};
  const T = THREE, PI = Math.PI, rnd = (a,b)=> a+Math.random()*(b-a), pick = a=> a[Math.floor(Math.random()*a.length)];
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  let seed = 7; const sr = (a=0,b=1)=>{ seed = (seed*16807)%2147483647; return a+(seed/2147483647)*(b-a); };
  const V = {ok:true, el:null, r:null, tags:[], tw:[], act:[], S:null, mode:'world', yaw:.7, dist:26, keys:{}, look:new T.Vector3()};

  /* ---------- gộp khối tĩnh thành một mesh có màu theo đỉnh ---------- */
  const G = {}, geo = (k,f)=> G[k] || (G[k] = f());
  const sph = (d=12)=> geo('s'+d, ()=> new T.SphereGeometry(1, d, Math.max(6,Math.round(d*.7)))), cone = (n=8)=> geo('c'+n, ()=> new T.ConeGeometry(1,1,n)), cyl = (n=10,t=1)=> geo('y'+n+'_'+t, ()=> new T.CylinderGeometry(t,1,1,n)),
    box = ()=> geo('b', ()=> new T.BoxGeometry(1,1,1)), tor = ()=> geo('t', ()=> new T.TorusGeometry(1,.22,8,20));
  function rbox(w,h,d,r=.12){ return geo(`r${w}_${h}_${d}_${r}`, ()=>{ const g = new T.BoxGeometry(w,h,d,3,3,3), p = g.attributes.position, v = new T.Vector3(), c = new T.Vector3(); r = Math.min(r,w/2,h/2,d/2);
    for(let i=0;i<p.count;i++){ v.fromBufferAttribute(p,i); const sn = (x,s)=> Math.abs(Math.abs(x)-s/2)<1e-5 ? x : Math.sign(x)*(s/2-r); v.set(sn(v.x,w),sn(v.y,h),sn(v.z,d)); c.set(T.MathUtils.clamp(v.x,-w/2+r,w/2-r),T.MathUtils.clamp(v.y,-h/2+r,h/2-r),T.MathUtils.clamp(v.z,-d/2+r,d/2-r)); v.sub(c); if(v.lengthSq()>0) v.setLength(r); v.add(c); p.setXYZ(i,v.x,v.y,v.z); }
    g.computeVertexNormals(); return g; }); }
  const MAT = new T.MeshLambertMaterial({vertexColors:true}), GLOW = new T.MeshBasicMaterial({vertexColors:true});
  class Bat{
    constructor(){ this.p=[]; this.n=[]; this.c=[]; this.st=[new T.Matrix4()]; }
    push(x,y,z,ry=0,s=1){ this.st.push(this.st[this.st.length-1].clone().multiply(new T.Matrix4().compose(new T.Vector3(x,y,z), new T.Quaternion().setFromEuler(new T.Euler(0,ry,0)), new T.Vector3(s,s,s)))); return this; }
    pop(){ this.st.pop(); return this; }
    add(g, col, x=0,y=0,z=0, s=1, rx=0,ry=0,rz=0){
      const S = Array.isArray(s)?s:[s,s,s], m = this.st[this.st.length-1].clone().multiply(new T.Matrix4().compose(new T.Vector3(x,y,z), new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz)), new T.Vector3(...S)));
      const q = g.index ? g.toNonIndexed() : g.clone(); q.applyMatrix4(m); const c = new T.Color(col), P = q.attributes.position.array, N = q.attributes.normal.array;
      for(let i=0;i<P.length;i++){ this.p.push(P[i]); this.n.push(N[i]); } for(let i=0;i<P.length/3;i++){ this.c.push(c.r,c.g,c.b); } q.dispose(); return this; }
    mesh(o={}){ const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(this.p,3)); g.setAttribute('normal', new T.Float32BufferAttribute(this.n,3)); g.setAttribute('color', new T.Float32BufferAttribute(this.c,3)); const m = new T.Mesh(g, o.glow?GLOW:MAT); m.castShadow = !o.flat; m.receiveShadow = true; m.userData.own = true; return m; }
  }
  const one = (f,o)=>{ const b = new Bat(); f(b); return b.mesh(o); };
  function free(o){ o.traverse(x=>{ if(x.userData.own && x.geometry) x.geometry.dispose(); }); if(o.parent) o.parent.remove(o); V.act = V.act.filter(a=>a.o!==o); }

  /* ---------- nhân vật ---------- */
  function human(d){
    const g = new T.Group(), body = new T.Group(); g.add(body); const part = (f,x,y,z)=>{ const m = one(f); m.position.set(x,y,z); body.add(m); return m; };
    const sk = d.skin||'#F6D2B8', hr = d.hair||'#5B3A29', of = d.outfit||'#3A7BD5', tr = d.trim||'#FFFFFF';
    g.legL = part(b=> b.add(rbox(.2,.36,.22,.09),'#4A4458',0,-.14,0).add(rbox(.23,.14,.32,.06),'#7A4B2A',0,-.31,.04),-.15,.42,0); g.legR = part(b=> b.add(rbox(.2,.36,.22,.09),'#4A4458',0,-.14,0).add(rbox(.23,.14,.32,.06),'#7A4B2A',0,-.31,.04),.15,.42,0);
    part(b=>{ b.add(cyl(14,.68),of,0,.62,0,[.37,.56,.31]); b.add(cyl(14,1),tr,0,.42,0,[.385,.09,.32]); b.add(sph(10),of,0,.86,0,[.27,.14,.23]); if(d.apron) b.add(rbox(.4,.4,.06,.03),tr,0,.58,.27); },0,0,0);
    const arm = b=> b.add(rbox(.16,.38,.17,.08),of,0,-.13,0).add(sph(8),sk,0,-.34,0,.1); g.armL = part(arm,-.36,.84,0); g.armR = part(arm,.36,.84,0); g.armL.rotation.z = -.25; g.armR.rotation.z = .25;
    g.head = part(b=>{
      b.add(sph(18),sk,0,.36,0,[.46,.42,.42]); [-1,1].forEach(s=>{ b.add(sph(8),'#2B2130',s*.16,.34,.385,[.062,.09,.04]); b.add(sph(6),'#fff',s*.16+.02,.375,.418,[.022,.028,.02]); b.add(sph(6),'#F59C9C',s*.27,.24,.34,[.07,.04,.03]); b.add(sph(6),sk,s*.45,.33,0,[.08,.1,.07]); });
      b.add(sph(6),'#A8433F',0,.2,.395,[.05,.022,.02]);
      const st = d.style||'short'; b.add(sph(18),hr,0,.47,-.05,[.5,.4,.46]); b.add(sph(10),hr,-.2,.62,.24,[.24,.15,.2]); b.add(sph(10),hr,.17,.64,.25,[.26,.13,.18]);
      if(st==='spiky'||st==='swept') for(let i=0;i<6;i++) b.add(cone(6),hr,Math.sin(i*1.05)*.28,.86,Math.cos(i*1.05)*.24-.06,[.13,.32,.13],Math.cos(i*1.05)*.5-.15,0,-Math.sin(i*1.05)*.6);
      if(st==='long'||st==='ponytail'){ b.add(sph(12),hr,0,.12,-.32,[.36,.5,.2]); } if(st==='bob'||st==='long') [-1,1].forEach(s=> b.add(sph(10),hr,s*.38,.25,-.02,[.14,.32,.26])); if(st==='bun') b.add(sph(10),hr,0,.92,-.1,.19);
      if(d.hat==='straw'){ b.add(cyl(18,1),'#E9C46A',0,.68,0,[.78,.05,.78]).add(cyl(14,.8),'#E9C46A',0,.82,0,[.42,.3,.42]).add(cyl(14,1),'#BB0000',0,.73,0,[.43,.07,.43]); }
      if(d.hat==='crown'){ b.add(cyl(10,1),'#FFC933',0,.85,0,[.3,.12,.3]); for(let i=0;i<5;i++) b.add(cone(5),'#FFC933',Math.sin(i*1.257)*.26,.98,Math.cos(i*1.257)*.26,[.08,.2,.08]); }
      if(d.hat==='cap'){ b.add(sph(14),'#BB0000',0,.66,0,[.47,.28,.45]).add(cyl(12,1),'#8E0000',0,.62,.36,[.3,.05,.28]); }
      if(d.hat==='wizard'){ b.add(cyl(16,1),'#4B3A8C',0,.7,0,[.68,.05,.68]).add(cone(12),'#4B3A8C',0,1.12,-.02,[.38,.85,.38],-.12).add(sph(8),'#FFD84D',0,1.55,-.07,.09); }
      if(d.hat==='flower'){ for(let i=0;i<9;i++) b.add(sph(6),['#FF8FB0','#FFD84D','#FFFFFF'][i%3],Math.sin(i*.7)*.42,.72,Math.cos(i*.7)*.4,.09); }
      if(d.beard) b.add(sph(10),'#EDEDED',0,.12,.3,[.27,.2,.14]);
    },0,.92,0);
    if(d.weapon){ const w = one(b=>{ if(d.weapon==='bow') b.add(tor(),d.wc||'#9C6B3A',0,-.35,.1,[.28,.42,.2],0,PI/2,0); else if(d.weapon==='orb') b.add(sph(12),d.wc||'#FF7A1A',0,-.42,.12,.15).add(cyl(6,1),'#7A4B2A',0,-.1,.1,[.035,.75,.035]); else if(d.weapon==='shield') b.add(cyl(16,1),d.wc||'#C93A3A',.04,-.3,.18,[.34,.08,.34],PI/2).add(sph(8),'#FFC933',.04,-.3,.25,.1); else b.add(rbox(.09,.8,.05,.02),'#E8EEF6',0,-.38,.46,1,PI/2).add(rbox(.3,.07,.09,.03),d.wc||'#FFD84D',0,-.38,.1); }); g.armR.add(w); }
    g.ph = rnd(0,6); g.st = 'idle'; g.scale.setScalar(d.s||1); return g;
  }
  function pose(g,t){ // dáng của người
    const p = t+g.ph, w = g.st==='walk'?Math.sin(p*11):0; g.legL.rotation.x = w*.8; g.legR.rotation.x = -w*.8; g.children[0].position.y = g.st==='walk'?Math.abs(w)*.08:Math.sin(p*2.2)*.015;
    g.armL.rotation.x = -w*.7; g.armR.rotation.x = w*.7; g.armL.rotation.z = -.25; g.armR.rotation.z = .25; g.head.rotation.set(0,0,Math.sin(p*1.3)*.03);
    if(g.st==='cheer'){ g.armL.rotation.z = -2.6-Math.sin(p*14)*.2; g.armR.rotation.z = 2.6+Math.sin(p*14)*.2; g.children[0].position.y = Math.abs(Math.sin(p*7))*.28; }
    if(g.st==='talk'){ g.armR.rotation.x = -1+Math.sin(p*5)*.35; g.head.rotation.x = Math.sin(p*6)*.06; }
    if(g.st==='think'){ g.armR.rotation.x = -2.1; g.armR.rotation.z = -.35; g.head.rotation.z = .16; }
    if(g.st==='sad'){ g.head.rotation.x = .4; g.armL.rotation.x = g.armR.rotation.x = .12; }
    if(g.st==='attack') g.armR.rotation.x = -2.6+((p*4)%1)*2.4;
    if(g.st==='work') g.armR.rotation.x = g.armL.rotation.x = -1.2+Math.sin(p*9)*.6;
  }
  const ANI = {chick:['#FFD84D','#FFD84D',.55,'beak'],duck:['#FFFFFF','#FFFFFF',.7,'beak'],sheep:['#FFFFFF','#4B4350',1,'wool'],cow:['#FFFFFF','#FFFFFF',1.25,'cow'],pig:['#F7B5C0','#F7B5C0',.95,'pig'],cat:['#F2A65A','#F2A65A',.7,'ears'],dog:['#C98F5A','#F3E0C8',.8,'flop'],rabbit:['#EDE6E0','#EDE6E0',.65,'long'],panda:['#FFFFFF','#FFFFFF',.95,'panda'],unicorn:['#FBF3FF','#FBF3FF',1.2,'horn'],fox:['#E8743B','#E8743B',.75,'ears']};
  function animal(k){
    const [c,hc,s,f] = ANI[k]||ANI.cat, g = new T.Group(), bird = f==='beak', dk = f==='panda'?'#2B2733':hc;
    const body = one(b=>{ if(f==='wool'){ for(let i=0;i<14;i++) b.add(sph(8),c,Math.sin(i*2.4)*.26,.56+Math.cos(i*1.7)*.16,Math.cos(i*2.4)*.36,.24); } else b.add(sph(14),c,0,bird?.38:.52,0,bird?[.33,.31,.38]:[.33,.32,.5]); if(f==='cow') b.add(sph(8),'#3A3340',.2,.62,-.1,[.16,.16,.2]).add(sph(8),'#3A3340',-.24,.55,.2,[.12,.14,.15]); if(f==='panda') b.add(sph(12),'#2B2733',0,.6,.24,[.345,.3,.18]);
      if(bird) [-1,1].forEach(q=> b.add(cyl(6,1),'#F2902B',q*.12,.08,0,[.03,.16,.03]).add(sph(6),'#F2902B',q*.12,.02,.05,[.07,.02,.1]).add(sph(8),c,q*.32,.4,-.04,[.07,.17,.23])); else b.add(sph(6),dk,0,.62,-.5,[.08,.08,.12]); }); g.add(body);
    if(!bird) g.legs = [[-.18,.26],[.18,.26],[-.18,-.28],[.18,-.28]].map(([x,z])=>{ const m = one(b=> b.add(rbox(.15,.34,.15,.06),f==='wool'||f==='panda'?'#3A3340':c,0,-.14,0)); m.position.set(x,.32,z); g.add(m); return m; });
    g.hd = one(b=>{ b.add(sph(14),hc,0,0,0,bird?[.26,.25,.25]:[.28,.27,.26]); [-1,1].forEach(q=>{ if(f==='panda') b.add(sph(8),'#2B2733',q*.11,.03,.2,[.085,.1,.06]); b.add(sph(6),f==='wool'||f==='panda'?'#fff':'#2B2130',q*.11,.05,.235,[.04,.05,.03]); if(f==='wool'||f==='panda') b.add(sph(6),'#2B2130',q*.11,.05,.258,[.02,.03,.02]);
        if(f==='ears') b.add(cone(4),hc,q*.17,.27,0,[.1,.2,.08]); if(f==='long') b.add(sph(8),hc,q*.1,.42,-.02,[.06,.26,.05]); if(f==='flop') b.add(sph(8),c,q*.27,.06,0,[.07,.19,.12]); if(f==='panda') b.add(sph(8),'#2B2733',q*.2,.22,0,.1); if(f==='pig'||f==='cow'||f==='wool') b.add(sph(8),hc,q*.29,.1,0,[.12,.06,.06]); if(f==='cow') b.add(cone(6),'#EADFC8',q*.16,.28,0,[.05,.16,.05]); });
      if(bird) b.add(cone(6),'#F2902B',0,-.02,.29,[.09,.16,.06],PI/2); else b.add(sph(8),f==='pig'?'#EE8FA0':f==='cow'?'#F2B8B8':'#5A3B3B',0,-.06,.25,f==='pig'||f==='cow'?[.13,.09,.06]:[.045,.035,.04]); if(f==='horn'){ b.add(cone(8),'#FFC933',0,.38,.08,[.06,.34,.06],.25); for(let i=0;i<5;i++) b.add(sph(8),['#FF8FB0','#8E6CEF','#4DB6F0'][i%3],0,.24-i*.13,-.16-i*.04,.12); } if(k==='chick') b.add(sph(6),'#F2902B',0,.26,0,[.03,.08,.05]); });
    g.hd.position.set(0,bird?.72:.78,bird?.18:.46); g.add(g.hd); g.scale.setScalar(s); g.ph = rnd(0,9); g.st='idle'; g.isA = true; return g;
  }
  function poseA(g,t){ const p = t+g.ph, w = g.st==='walk'?Math.sin(p*12):0; if(g.legs) g.legs.forEach((l,i)=> l.rotation.x = (i%3?1:-1)*w*.6); g.hd.rotation.x = g.st==='idle'?Math.max(0,Math.sin(p*.7))*.5:0; g.children[0].position.y = g.st==='cheer'?Math.abs(Math.sin(p*8))*.25:Math.abs(w)*.04; g.hd.rotation.y = Math.sin(p*.5)*.3; }
  function monster(i){
    const g = new T.Group(), C = [['#7BD66B','#3E9B3A'],['#B48BF0','#6A48CC'],['#FF9A6B','#D35424'],['#6BCBEF','#2A8FC8'],['#F27BA5','#B0246A']][i%5], k = i%4;
    g.add(one(b=>{ if(k===1){ b.add(cyl(12,.8),'#F7E8D0',0,.35,0,[.34,.7,.34]).add(sph(16),C[1],0,.78,0,[.72,.45,.72]); for(let j=0;j<6;j++) b.add(sph(6),'#fff',Math.sin(j*1.1)*.5,.98,Math.cos(j*1.1)*.5,[.11,.06,.11]); } else if(k===2){ b.add(sph(16),C[0],0,.75,0,.52); for(let j=0;j<10;j++) b.add(cone(5),C[1],Math.sin(j*.63)*.5,.75+Math.cos(j*2.1)*.25,Math.cos(j*.63)*.5-.12,[.1,.26,.1],Math.cos(j*.63)*1.4,0,-Math.sin(j*.63)*1.4); } else { b.add(sph(18),C[0],0,.46,0,[.62,.52,.56]); [-1,1].forEach(q=> b.add(cone(6),C[1],q*.3,1,0,[.1,.3,.1],0,0,-q*.35)); }
      const y = k===1?.36:k===2?.78:.52, z = k===1?.33:.5; [-1,1].forEach(q=>{ b.add(sph(10),'#fff',q*.18,y,z,[.13,.15,.07]).add(sph(8),'#2B2130',q*.16,y-.01,z+.06,[.06,.08,.04]).add(rbox(.2,.05,.05,.02),C[1],q*.19,y+.18,z+.04,1,0,0,q*.4); }); b.add(sph(8),'#7A1F2E',0,y-.22,z,[.14,.06,.05]).add(cone(4),'#fff',.06,y-.2,z+.05,[.03,.07,.03],PI); })); g.ph = rnd(0,6); g.isM = true; return g;
  }
  const poseM = (g,t)=>{ const s = Math.sin((t+g.ph)*5); g.children[0].scale.set(1+s*.05,1-s*.07,1+s*.05); };

  /* ---------- đồ vật ---------- */
  const tree = (b,x,z,s=1,k=0)=>{ b.push(x,0,z,sr(0,6),s); if(k===1){ b.add(cyl(7,.7),'#8A5A36',0,.4,0,[.16,.8,.16]); ['#2F8F5B','#3CA566','#53BC73'].forEach((c,i)=> b.add(cone(9),c,0,1.05+i*.55,0,[.95-i*.22,1,.95-i*.22])); } else { const C = k===2?['#F7A8C4','#FFC1D6','#F48FB1']:k===3?['#F2A93B','#F7C35C','#E98B2A']:['#5DB85B','#78CC66','#4AA552']; b.add(cyl(7,.7),'#8A5A36',0,.55,0,[.17,1.1,.17]).add(sph(10),C[0],0,1.55,0,[.85,.75,.85]).add(sph(9),C[1],.42,1.8,.25,.5).add(sph(9),C[2],-.45,1.45,.2,.5).add(sph(8),C[1],-.1,2.1,-.15,.48); } b.pop(); };
  const flower = (b,x,z,c)=>{ b.add(cyl(4,1),'#3F9B4B',x,.12,z,[.025,.24,.025]).add(sph(6),c,x,.27,z,[.09,.06,.09]).add(sph(5),'#FFE27A',x,.31,z,.04); };
  const rock = (b,x,z,s)=> b.add(geo('ro',()=> new T.DodecahedronGeometry(1,0)),'#A7A9B4',x,.12*s,z,[.4*s,.28*s,.35*s],0,sr(0,6));
  function house(b,x,z,ry,o={}){ const w = o.w||2.6, h = o.h||1.7, d = o.d||2.2, wall = o.wall||'#FFF3DC', roof = o.roof||'#D9534A', bm = '#8A5A36'; b.push(x,0,z,ry,o.s||1);
    b.add(rbox(w+.2,.22,d+.2,.06),'#B9AFA6',0,.11,0).add(rbox(w,h,d,.08),wall,0,h/2+.15,0); [-1,1].forEach(s=>{ [-1,1].forEach(q=> b.add(rbox(.14,h,.14,.04),bm,s*w/2,h/2+.15,q*d/2)); b.add(rbox(w*.66,.13,d+.7,.05),roof,s*w*.27,h+.62,0,1,0,0,-s*.72); b.add(rbox(w*.62,.1,d+.6,.04),roof,s*w*.29,h+.5,0,1,0,0,-s*.72); });
    b.add(cyl(3,1),wall,0,h+.38,0,[w*.55,d*.98,.62],PI/2,PI,0); b.add(cyl(8,1),roof,0,h+1.05,0,[.12,d+.75,.12],PI/2);
    b.add(rbox(.62,1.05,.1,.05),'#7A4B2A',0,.68,d/2+.03).add(sph(6),'#FFC933',.2,.68,d/2+.1,.05).add(rbox(.8,.12,.4,.04),'#CFC4B8',0,.12,d/2+.3); [-1,1].forEach(s=>{ b.add(rbox(.52,.52,.09,.04),'#FFFFFF',s*w*.31,1.05,d/2+.02).add(rbox(.4,.4,.1,.02),'#9ADAF5',s*w*.31,1.05,d/2+.03).add(rbox(.58,.12,.2,.04),bm,s*w*.31,.74,d/2+.1); [-.16,0,.16].forEach((q,i)=> b.add(sph(6),['#FF6B8A','#FFD84D','#FF9AC1'][i],s*w*.31+q,.84,d/2+.13,.08)); });
    if(o.chim!==0) b.add(rbox(.34,.9,.34,.04),'#B5714E',w*.27,h+1.05,-d*.2); if(o.sign) b.add(rbox(.9,.42,.1,.05),o.sign,0,h+.02,d/2+.16); b.pop(); }
  const lamp = (b,x,z)=> b.add(cyl(8,.8),'#4A4458',x,.85,z,[.06,1.7,.06]).add(rbox(.3,.34,.3,.06),'#FFE9A8',x,1.85,z).add(cone(4),'#4A4458',x,2.12,z,[.27,.2,.27],0,PI/4);
  const barrel = (b,x,z)=> b.add(cyl(10,.9),'#A86F3F',x,.35,z,[.28,.7,.28]).add(cyl(10,1),'#5B4636',x,.5,z,[.29,.06,.29]).add(cyl(10,1),'#5B4636',x,.18,z,[.3,.06,.3]);
  const crate = (b,x,z,c)=>{ b.add(rbox(.62,.5,.62,.05),'#C08A52',x,.25,z); for(let i=0;i<6;i++) b.add(sph(6),c,x+sr(-.2,.2),.52,z+sr(-.2,.2),.12); };
  function stall(b,x,z,ry,c){ b.push(x,0,z,ry); b.add(rbox(2,.75,.8,.06),'#C08A52',0,.38,0); [-.95,.95].forEach(q=> b.add(cyl(6,1),'#8A5A36',q,1.05,.35,[.05,2.1,.05]).add(cyl(6,1),'#8A5A36',q,1.05,-.35,[.05,2.1,.05])); for(let i=0;i<6;i++) b.add(rbox(.37,.09,1.35,.03),i%2?'#FFFFFF':c,-.92+i*.37,2.12,.1,1,.22); for(let i=0;i<9;i++) b.add(sph(7),['#F25F5C','#FFC933','#70C1B3'][i%3],-.7+(i%5)*.35,.84,i<5?.15:-.15,.13); b.pop(); }
  const fence = (b,x1,z1,x2,z2)=>{ const n = Math.max(1,Math.round(Math.hypot(x2-x1,z2-z1)/1.1)), a = -Math.atan2(z2-z1,x2-x1), L = Math.hypot(x2-x1,z2-z1); for(let i=0;i<=n;i++) b.add(rbox(.13,.7,.13,.04),'#F4E6CC',x1+(x2-x1)*i/n,.35,z1+(z2-z1)*i/n); [.28,.54].forEach(y=> b.add(rbox(1,.09,.07,.03),'#F4E6CC',(x1+x2)/2,y,(z1+z2)/2,[L,1,1],0,a)); };
  function chest(){ const g = new T.Group(); g.add(one(b=> b.add(rbox(1.1,.55,.75,.07),'#A8642E',0,.28,0).add(rbox(1.14,.1,.79,.03),'#FFC933',0,.5,0).add(rbox(.2,.24,.1,.03),'#FFC933',0,.42,.39))); g.lid = one(b=>{ b.add(cyl(14,1),'#B8733A',0,0,.375,[.38,1.08,.38],0,0,PI/2); [-.45,.45].forEach(x=> b.add(cyl(14,1),'#FFC933',x,0,.375,[.4,.12,.4],0,0,PI/2)); }); g.lid.position.set(0,.55,-.375); g.add(g.lid); return g; }
  const coin = ()=> one(b=> b.add(cyl(14,1),'#FFC933',0,0,0,[.17,.05,.17],PI/2).add(cyl(10,1),'#F2A71B',0,0,0,[.1,.06,.1],PI/2));

  /* ---------- hiệu ứng ---------- */
  function tween(ms, f, end){ if(calm) ms = Math.min(ms,120); const o = {t:0, ms, f, end}; V.tw.push(o); return o; }
  const ez = x=> x<.5?2*x*x:1-Math.pow(-2*x+2,2)/2, back = x=> 1+2.7*Math.pow(x-1,3)+1.7*Math.pow(x-1,2);
  const pop = (o,ms=420,s=1)=>{ o.scale.setScalar(.01); tween(ms, k=> o.scale.setScalar(Math.max(.01,back(k)*s))); };
  function burst(p, cols, n=14, sp=3){ const S = V.S?V.stage:V.world; for(let i=0;i<n;i++){ const m = new T.Mesh(sph(6), new T.MeshBasicMaterial({color:pick(cols)})), v = new T.Vector3(rnd(-1,1),rnd(.5,1.8),rnd(-1,1)).multiplyScalar(sp*rnd(.5,1)); m.position.copy(p); const s = rnd(.05,.13); S.add(m); tween(rnd(500,900), k=>{ m.position.set(p.x+v.x*k*.9, p.y+v.y*k-3.2*k*k, p.z+v.z*k*.9); m.scale.setScalar(s*(1-k*.8)); }, ()=>{ m.material.dispose(); S.remove(m); }); } }
  function coins(p, n=6){ for(let i=0;i<n;i++){ const c = coin(), v = new T.Vector3(rnd(-.9,.9),rnd(1.6,2.6),rnd(-.6,.6)); c.position.copy(p); V.stage.add(c); tween(900+i*60, k=>{ c.position.set(p.x+v.x*k,p.y+v.y*k*2-3.4*k*k,p.z+v.z*k); c.rotation.y = k*14; }, ()=> free(c)); } }
  function walk(a, x, z, sp=4.4, end){ const dx = x-a.position.x, dz = z-a.position.z, L = Math.hypot(dx,dz); if(L<.05){ if(end) end(); return; } const x0 = a.position.x, z0 = a.position.z; a.st = 'walk'; a.rotation.y = Math.atan2(dx,dz); if(a.wk) a.wk.dead = true; a.wk = tween(L/sp*1000, k=>{ a.position.x = x0+dx*k; a.position.z = z0+dz*k; }, ()=>{ a.st = 'idle'; if(end) end(); }); }
  const mood = (a,s,ms=1100)=>{ a.st = s; clearTimeout(a.mt); if(ms) a.mt = setTimeout(()=>{ if(a.st===s) a.st = 'idle'; }, ms); };
  const face = (a,b)=>{ a.rotation.y = Math.atan2(b.position.x-a.position.x, b.position.z-a.position.z); };

  /* ---------- nhãn HTML bám theo vật ---------- */
  function tag(o, html, cls, fn, dy=2, grp){ const d = document.createElement(fn?'button':'div'); d.className = 'vg-tag '+(cls||''); d.innerHTML = html; if(fn) d.onclick = e=>{ e.stopPropagation(); fn(); }; V.lay.appendChild(d); const g = {d, o, dy, grp:grp||V.mode}; V.tags.push(g); return g; }
  function untag(f){ V.tags = V.tags.filter(g=>{ if(!f(g)) return true; g.d.remove(); return false; }); }
  function floatTxt(o, txt, cls, dy=1.8){ const g = tag(o, txt, 'fl '+(cls||''), null, dy); setTimeout(()=> untag(x=>x===g), 1150); }
  const bubble = (o,txt,ms=1500,dy=2.35)=>{ untag(g=>g.o===o && g.bb); const g = tag(o, txt, 'bb', null, dy); g.bb = 1; if(ms) setTimeout(()=> untag(x=>x===g), ms); return g; };

  /* ---------- làng ---------- */
  /* vị trí các điểm chơi: x, z, hướng nhà */
  const ROOF = ['#D9534A','#3F8EDB','#E08E2B','#7A5BC7','#3BA776','#C9487B','#2F9DAA'];
  function buildWorld(){ V.world = new T.Group(); V.sc.add(V.world); }
  function sails(m){ for(let j=0;j<4;j++){ const a = j*PI/2; m.add(rbox(.1,1.9,.06,.02),'#8A5A36',Math.sin(a)*.95,Math.cos(a)*.95,0,1,0,0,-a).add(rbox(.5,1.35,.03,.01),'#FFFFFF',Math.sin(a)*1.15+Math.cos(a)*.28,Math.cos(a)*1.15-Math.sin(a)*.28,0,1,0,0,-a); } m.add(sph(8),'#BB0000',0,0,.06,.17); }
  function wander(a,x,z,r,sp,sz=1){ if(a.st!==undefined && !a.isA) V.act.push({o:a,f:t=>pose(a,t)}); const go = ()=>{ if(!a.parent) return; const q = rnd(0,6.283), R = rnd(.35,1)*r; let tx = x+Math.sin(q)*R, tz = z+Math.cos(q)*R*sz; if(!a.isA && Math.hypot(tx,tz-1)<2.3) tx += 3*Math.sign(tx||1); walk(a,tx,tz,sp,()=> a.nx = V.t+rnd(1.5,5)); }; a.nx = rnd(0,3); V.act.push({o:a,f:t=>{ if(a.nx && t>a.nx){ a.nx = 0; go(); } }}); }
  const PLC = ['#FF6B6B','#FFC933','#B48BF0','#FF9AC1','#FF9A4D','#6BCBEF'];
  function setPet(k){ if(V.pet) free(V.pet); V.pet = null; if(!k) return; const a = V.pet = animal(k); a.position.copy(V.hero.position).add(new T.Vector3(-1,0,-1)); V.world.add(a); V.act.push({o:a,f:(t,dt)=>{ poseA(a,t); const h = V.hero.position, d = Math.hypot(h.x-a.position.x,h.z-a.position.z); if(d>1.5){ a.st='walk'; a.rotation.y = Math.atan2(h.x-a.position.x,h.z-a.position.z); const s = Math.min(d-1.4,dt*(d>5?9:5)); a.position.x += Math.sin(a.rotation.y)*s; a.position.z += Math.cos(a.rotation.y)*s; } else a.st='idle'; }}); }

  /* ---------- đảo nhỏ cho từng cảnh ---------- */
  function isle(o={}){ const g = V.stage = new T.Group(); g.position.set(0,0,300); V.sc.add(g); seed = o.seed||5; const b = new Bat(), c = o.c||'#8FD06A'; b.add(cyl(36,1),c,0,-.5,0,[10.5,1,7.2]).add(cyl(30,.55),'#B98A5E',0,-2,0,[9.6,2.4,6.4],PI,0,0).add(cyl(36,1),o.c2||'#A6DB7A',0,.005,0,[9.3,.02,6]);
    if(o.path!==0) b.add(cyl(30,1),'#EBD6AB',0,.02,.6,[7.6,.03,1.6]);
    for(let i=0;i<13;i++){ const a = PI*.62+i/12*PI*.76*1.0, x = Math.sin(a+PI*.0)*9, z = Math.cos(a)*5.9; } for(let i=0;i<12;i++){ const x = -8.6+i*1.56, z = -4.4+Math.abs(x)*.16+sr(-.4,.3); if(!o.bare) tree(b,x,z,sr(.8,1.3),o.k!=null?o.k:i%3===1?1:0); } for(let i=0;i<22;i++) flower(b,sr(-8.5,8.5),pick([sr(2.9,4.2),sr(-3,-2.2)]),pick(['#FF7B9C','#FFD84D','#FFFFFF','#B48BF0'])); g.b = b; return g; }
  const put = (o,x,y,z,ry=0)=>{ o.position.set(x,y,z); o.rotation.y = ry; V.stage.add(o); if(o.legL) V.act.push({o,f:t=>pose(o,t)}); else if(o.isA) V.act.push({o,f:t=>poseA(o,t)}); else if(o.isM) V.act.push({o,f:t=>poseM(o,t)}); return o; };
  const done = ()=>{ V.stage.add(V.stage.b.mesh()); };
  const NPC = {farmer:{hair:'#8B5A2B',outfit:'#E07A5F',hat:'straw',apron:1},lady:{hair:'#5B3A29',outfit:'#C9487B',style:'bun',apron:1},old:{hair:'#DADADA',outfit:'#6A7FB5',beard:1},granny:{hair:'#DADADA',outfit:'#8E6CEF',style:'bun'},kid:{hair:'#2B2130',outfit:'#FFC933',s:.75},boy:{hair:'#2B2130',outfit:'#3BA776'},girl:{hair:'#7A3B2A',outfit:'#F27BA5',style:'long'},boss:{hair:'#3A3340',outfit:'#26262E',trim:'#BB0000'},judge:{hair:'#FFFFFF',outfit:'#26262E',style:'bob',trim:'#FFFFFF'}};
  const vp = (x,y,z)=> new T.Vector3(x,y,z), GOLD = ['#FFC933','#FFE27A','#FFFFFF'], RED = ['#8A8794','#5A5866','#B9B6C4'];
  /* nhóm vật chọn được: trả lời bằng cách bấm vào vật trong cảnh */
  function slots(S, make, zf=0){ S.items = []; S.opts = labs=>{ S.items.forEach(o=> free(o)); untag(g=>g.sl); S.items = labs.map((l,i)=>{ const n = labs.length, w = Math.min(2.7,11/n), o = make(i,n); put(o, (i-(n-1)/2)*w+(S.dx||0), 0, (S.z0||-1.2)+Math.abs(i-(n-1)/2)*zf, 0); pop(o,380,(n>5?.72:n>4?.85:1)*(S.sc||1)); const g = tag(o, `<b>${l}</b>`, 'slot', ()=> V.onPick&&V.onPick(i), S.ty||2.6); g.sl = 1; o.tg = g; return o; }); }; }
  const later = (f,ms)=>{ const g = V.stage; setTimeout(()=>{ if(V.stage===g && g) f(); }, ms); };
  const HX = -4.6, HZ = 1.7;
  const SC = {
    battle(o){ const S = {}; isle({seed:3,c:'#7FBF6A'}); const b = V.stage.b; [[-7,-2.6],[7.4,-2.4]].forEach(q=> lamp(b,...q)); fence(b,-6,-3,-2,-3.3); done(); const h = put(V.mkHero(),-3.3,0,.8,PI/2), al = put(animal('dog'),-4.7,0,1.7,PI/2); let k = 0, m = null; const T0 = o.n;
      const next = ()=>{ if(k>=T0) return; m = put(monster(k),7.5,0,.7,-PI/2); m.scale.setScalar(k===T0-1?1.75:1.15); const x0 = 7.5; const mm = m; tween(650,q=> mm.position.x = x0-4.4*ez(q)); m.tg = tag(m,'<i class="hp"><i></i></i>','hpw',null,k===T0-1?2.3:1.7); }; next();
      const kill = ()=>{ const d = m; if(!d) return; untag(g=>g===d.tg); m = null; tween(420,q=>{ d.position.y = Math.sin(q*PI)*.8; d.rotation.z = q*2; d.scale.multiplyScalar(.95); },()=>{ burst(d.position.clone().setY(.7),['#B48BF0','#FFFFFF','#FFC933']); coins(d.position.clone().setY(.5),4); free(d); }); };
      S.good = c=>{ k++; mood(h,'attack',500); const a = m; const o = new T.Mesh(sph(10),new T.MeshBasicMaterial({color:'#FFD84D'})); o.scale.setScalar(.22); V.stage.add(o); tween(330,q=>{ o.position.set(-2.8+(a?a.position.x+2.8:5)*q,1+Math.sin(q*PI)*.5,.8); },()=>{ V.stage.remove(o); if(a){ burst(a.position.clone().setY(.8),GOLD,16,3); floatTxt(a,c>=3?`CHÍ MẠNG! -${90+c*12}`:`-${60+c*15}`,c>=3?'cr':'',2.2); } kill(); later(next,560); }); };
      S.bad = ()=>{ k++; if(!m) return next(); const a = m, x0 = a.position.x; tween(520,q=>{ a.position.x = x0-(x0+2.2)*Math.sin(q*PI); a.position.y = Math.sin(q*PI)*.7; }); later(()=>{ burst(vp(-3.1,.8,.8),RED,10,2); mood(h,'sad',900); floatTxt(h,'-10','no'); V.shake = .25; },260); later(()=>{ if(m===a){ untag(g=>g===a.tg); m = null; tween(500,q=> a.position.x = x0+q*6,()=> free(a)); } later(next,300); },900); };
      S.end = w=>{ mood(h,w?'cheer':'idle',0); al.st = 'cheer'; }; S.cam = [0,1.2,0,9.5]; return S; },
    bridge(o){ const S = {}; isle({seed:8,path:0}); const b = V.stage.b; const L = 6.6; b.add(rbox(L,.2,14,.02),'#6BC3E8',0,.02,0).add(rbox(L-.8,.06,13.6,.02),'#8FD6F2',.2,.12,0); [-1,1].forEach(s=> b.add(rbox(1,.5,2.4,.1),'#B9AFA6',s*(L/2+.2),.25,.6).add(rbox(.2,1.5,.2,.05),'#8A5A36',s*(L/2),.9,1.65).add(rbox(.2,1.5,.2,.05),'#8A5A36',s*(L/2),.9,-.45)); house(b,6.8,-1.9,-.5,{roof:'#3F8EDB',s:.9}); done(); const h = put(V.mkHero(),-L/2-.9,0,.6,PI/2), n = put(human(NPC.girl),L/2+1,0,.6,-PI/2); mood(n,'talk',0); let k = 0; const W = L/o.n;
      S.good = ()=>{ const p = one(m=> m.add(rbox(W*.92,.16,1.9,.05),k%2?'#C08A52':'#D29D62',0,0,0)); put(p,-L/2+W*(k+.5),3,.6); const x = p.position.x; tween(420,q=> p.position.y = .45+2.6*(1-ez(q)),()=>{ burst(vp(x,.6,.6),['#D29D62','#FFFFFF'],8,1.6); h.position.y = .5; walk(h,x,.6,3.6); }); k++; };
      S.bad = ()=>{ const p = one(m=> m.add(rbox(W*.92,.16,1.9,.05),'#8A7A6A',0,0,0)), x = -L/2+W*(k+.5); put(p,x,3,.6); tween(700,q=>{ p.position.y = 3-3.4*q*q; p.rotation.z = q*2; },()=>{ burst(vp(x,.2,.6),['#8FD6F2','#FFFFFF'],18,2.6); free(p); const r = one(m=> m.add(rbox(W*.92,.06,.3,.02),'#B9A27F',0,0,0)); put(r,x,.42,.6); }); mood(h,'sad',900); k++; };
      S.end = w=>{ h.position.y = .5; walk(h,L/2+.2,.9,3.6,()=>{ h.position.y = 0; h.position.x = L/2+.4; mood(h,'cheer',0); mood(n,'cheer',0); }); }; S.cam = [0,1,0,9.3]; return S; },
    lantern(o){ const S = {}; isle({seed:36,k:1,c:'#4C8F70',c2:'#5AA07E',path:0}); done(); const n = o.n, L = Array.from({length:n},(_,i)=>{ const g = new T.Group(); g.add(one(m=> m.add(cyl(6,1),'#5B4636',0,.7,0,[.06,1.4,.06]).add(rbox(.42,.5,.42,.06),'#6A6A78',0,1.6,0).add(cone(4),'#3A3340',0,1.98,0,[.38,.26,.38],0,PI/4))); put(g,(i-(n-1)/2)*Math.min(1.8,10/n),0,i%2?-.6:.2); return g; }); const h = put(V.mkHero(),L[0].position.x-1.1,0,1.7,.6), cat = put(animal('cat'),L[0].position.x-2,0,2,.9); let k = 0; V.dim(.55); const step = ok=>{ const g = L[Math.min(k,n-1)]; k++; walk(h,g.position.x-.2,g.position.z+1.2,6,()=>{ h.rotation.y = PI; if(ok){ const l = one(m=> m.add(rbox(.34,.4,.46,.05),'#FFE27A',0,1.6,0).add(rbox(.46,.4,.34,.05),'#FFE27A',0,1.6,0),{glow:1,flat:1}); g.add(l); burst(g.position.clone().setY(1.7),GOLD,18,2.2); const p = new T.PointLight('#FFD27A',9,7); p.position.set(0,1.9,.6); g.add(p); mood(h,'cheer',700); } else { burst(g.position.clone().setY(1.7),RED,12,1.6); mood(h,'sad',800); } }); walk(cat,g.position.x-1.3,g.position.z+1.5,5); }; S.good = ()=> step(1); S.bad = ()=> step(0); S.end = ()=>{ h.rotation.y = 0; mood(h,'cheer',0); cat.st = 'cheer'; }; S.cam = [0,1,.3,8.6]; return S; },
    /* công phá lâu đài: đúng thì lựu đạn nổ bên địch, sai thì bị khiên dội ngược về */
    castle(o){ const S = {}; isle({seed:45,k:1}); done(); const n = o.n;
      const fort = (c,f)=>{ const g = new T.Group(), P = []; const add = (fn)=>{ const m = one(fn); g.add(m); P.push(m); return m; }; const cren = (b,x,y,z,w)=>{ for(let i=0;i<3;i++) b.add(rbox(.24,.26,.24,.04),c,x-w/2+.12+i*(w-.24)/2,y,z+w/2-.12).add(rbox(.24,.26,.24,.04),c,x-w/2+.12+i*(w-.24)/2,y,z-w/2+.12); };
        add(b=>{ b.add(rbox(3,1.5,1.7,.08),c,0,.75,0).add(rbox(.8,1.05,.1,.04),'#6B4226',0,.55,.86).add(rbox(.95,.14,.14,.04),'#4A4458',0,1.12,.86); for(let i=0;i<5;i++) b.add(rbox(.3,.28,.3,.04),c,-1.2+i*.6,1.62,.68); for(let i=0;i<7;i++) b.add(rbox(.34,.16,.03,.01),'#8F8797',-1.2+(i%4)*.75,.35+(i%3)*.4,.86); });
        [-1.45,1.45].forEach(x=> add(b=>{ b.add(cyl(12,.92),c,x,1.25,.3,[.62,2.5,.62]).add(cone(12),f,x,3,.3,[.8,1.1,.8]).add(rbox(.2,.42,.06,.02),'#3A3340',x,1.7,.9); }));
        add(b=>{ b.add(rbox(1.5,1.3,1.3,.08),c,0,2.15,-.15); cren(b,0,2.92,-.15,1.5); b.add(cyl(6,1),'#4A4458',-.6,3.6,-.6,[.04,1.5,.04]).add(rbox(.6,.38,.03,.01),f,-.28,4.12,-.6); }); g.P = P; return g; };
      const A = put(fort('#E9DFCB','#3F8EDB'),-5,0,-.5,.5), B = put(fort('#A79BB8','#8E2F5C'),5,0,-.5,-.5); A.scale.setScalar(1.05); B.scale.setScalar(1.05);
      const h = put(V.mkHero(),-5,2.95,-.5,PI/2), m = put(monster(1),5,2.95,-.5,-PI/2); h.scale.setScalar(.95); m.scale.setScalar(.9);
      const bar = (g,c)=>{ const t = tag(g,`<i class="hp ${c}"><i></i></i>`,'hpw',null,5.1); t.v = 1; return t; }, ta = bar(A,'me'), tb = bar(B,''); const lose = (t,k)=>{ t.v = Math.max(.04,t.v-k); t.d.querySelector('i i').style.width = t.v*100+'%'; };
      const bomb = ()=> one(b=> b.add(sph(12),'#35523A',0,0,0,[.2,.25,.2]).add(cyl(8,1),'#8A8794',0,.27,0,[.07,.1,.07]).add(rbox(.07,.22,.05,.02),'#FFC933',.1,.24,0)); const fly = (a,b,ms,end)=>{ const g = bomb(); put(g,a.x,a.y,a.z); tween(ms,q=>{ g.position.set(a.x+(b.x-a.x)*q,a.y+(b.y-a.y)*q+Math.sin(q*PI)*2,a.z+(b.z-a.z)*q); g.rotation.z = q*9; },()=>{ free(g); end(); }); };
      const boom = (p,g)=>{ burst(p,['#FF9A2B','#FFD84D','#FF5A3C','#FFFFFF'],30,4.2); burst(p,['#6B6474','#A79BB8'],14,3); V.shake = .35; const x0 = g.position.x; tween(420,q=> g.position.x = x0+Math.sin(q*40)*.12*(1-q)); };
      const fire = (g,p)=>{ const f = one(b=>{ b.add(cone(7),'#FF7A2B',0,.3,0,[.2,.6,.2]).add(cone(7),'#FFD84D',0,.22,.06,[.11,.4,.11]); },{glow:1,flat:1}); put(f,p.x,p.y-.2,p.z+.3); V.act.push({o:f,f:t=> f.scale.setScalar(.9+Math.sin(t*13+p.x*7)*.2)}); }; let k = 0;
      const H = ()=> vp(-4.5,3.8,-.4), hit = x=> vp(x+rnd(-1,1),1.2+rnd(0,1.5),.5);
      S.good = c=>{ mood(h,'attack',450); const p = hit(5); k++; fly(H(),p,620,()=>{ boom(p,B); lose(tb,1/n); floatTxt(m,c>=3?'TRÚNG LỚN!':'TRÚNG!',c>=3?'cr':'ok',1.7); if(k%2) fire(B,p); mood(h,'cheer',800); }); };
      S.bad = ()=>{ mood(h,'attack',450); const p = vp(3.6,3,.2), r = hit(-5), d = one(b=> b.add(cyl(20,1),'#C9A6FF',0,0,0,[.95,.08,.95],PI/2,0,PI/2),{glow:1,flat:1}); fly(H(),p,560,()=>{ put(d,3.5,3,.2,-.2); pop(d,200); later(()=> free(d),420); burst(p,['#C9A6FF','#fff'],10,2); fly(p,r,560,()=>{ boom(r,A); lose(ta,1/n); floatTxt(h,'Bị dội lại!','no',2.1); mood(h,'sad',900); }); }); };
      S.end = w=>{ if(w){ B.P.forEach((q,i)=> tween(900+i*160,z=>{ q.position.y = -2.6*z*z; q.rotation.z = (i%2?1:-1)*z*.5; })); tween(900,z=>{ m.position.y = 2.95+Math.sin(z*PI)*2-z*3; m.position.x = 5+z*3; m.rotation.z = -z*5; }); for(let i=0;i<4;i++) later(()=> burst(vp(5+rnd(-1.4,1.4),rnd(.5,2.5),.6),['#FF9A2B','#FFD84D','#A79BB8'],22,3.6),i*230); coins(vp(5,1.5,.6),12); } mood(h,w?'cheer':'sad',0); }; S.cam = [0,2,0,11.2,.3,2.35]; return S; },
    /* kéo co: đúng thì đội mình kéo dây về một nấc, sai thì bị kéo sang bên kia */
    goal(o){ const S = {}; isle({seed:51,path:0,c:'#6FBF5E',c2:'#83CF70'}); const b = V.stage.b; for(let i=0;i<5;i++) b.add(rbox(1.5,.02,6.6,.005),i%2?'#83CF70':'#93DA7E',-3+i*1.5,.02,.6); const W = 3.3, HT = 3; [-1,1].forEach(s=> b.add(cyl(10,1),'#FFFFFF',s*W,HT/2,-2.2,[.09,HT,.09]).add(cyl(8,1),'#DADADA',s*W,1.4,-3,[.04,2.9,.04],-.5)); b.add(cyl(10,1),'#FFFFFF',0,HT,-2.2,[.09,W*2+.1,.09],0,0,PI/2); for(let i=0;i<=12;i++) b.add(rbox(.02,HT,.02,.005),'#E8EEF6',-W+i*W/6,HT/2,-3); for(let i=0;i<=6;i++) b.add(rbox(W*2,.02,.02,.005),'#E8EEF6',0,i*.5,-3); b.add(cyl(12,1),'#FFFFFF',0,.035,2.1,[.1,.02,.1]); done();
      const h = put(V.mkHero(),-.75,0,2.9,PI-.2), kp = put(monster(1),0,0,-1.9,0); kp.scale.setScalar(1.05); const ball = put(one(m=>{ m.add(sph(16),'#FFFFFF',0,0,0,.24); for(let i=0;i<7;i++) m.add(sph(6),'#2B2438',Math.sin(i*2.4)*.17,(i-3)*.06,Math.cos(i*2.4)*.17,.075); }),0,.26,2.1); let busy = 0;
      const pos = n=> n>3 ? [[-2.3,1.75],[2.3,1.75],[-2.3,.25],[2.3,.25]] : [[-2.3,1.2],[0,1.95],[2.3,1.2]]; S.items = []; S.opts = labs=>{ S.items.forEach(x=> free(x)); untag(g=>g.sl); S.items = labs.map((l,i)=>{ const q = pos(labs.length)[i]||[0,1]; const x = put(one(m=> m.add(tor(),'#FFC933',0,.3,0,[.42,.42,.3]).add(tor(),'#BB0000',0,.3,0,[.26,.26,.3])),q[0],q[1],-2.5); pop(x,320); const g = tag(x,`<b>${l}</b>`,'slot',()=> V.onPick&&V.onPick(i),.75); g.sl = 1; x.tg = g; return x; }); };
      const back0 = ()=> later(()=>{ busy = 0; ball.position.set(0,.26,2.1); kp.position.set(0,0,-1.9); kp.rotation.z = 0; pop(ball,250); },1250);
      const kick = (i,ok)=>{ if(busy) return; busy = 1; const t = S.items[i], p = t ? t.position.clone().setY(t.position.y+.3) : vp(pick([-2,2]),rnd(.7,2),-2.5), kx = ok ? (p.x>0?-1.8:1.8) : p.x; const hx = h.position.x, hz = h.position.z; tween(230,q=>{ h.position.set(hx+.45*Math.sin(q*PI),0,hz-.5*Math.sin(q*PI)); }); mood(h,'attack',300); later(()=>{ tween(480,q=>{ const e = ez(q); kp.position.set(kx*e,ok?Math.sin(q*PI)*.8:(p.y-.5)*e,-1.9); kp.rotation.z = -kx*.35*e; }); tween(430,q=>{ ball.position.set(p.x*q,.26+(p.y-.26)*q+Math.sin(q*PI)*.4,2.1+(p.z-2.1)*q); ball.rotation.x = -q*12; },()=>{ if(ok){ burst(p,GOLD,22,2.6); floatTxt(h,'VÀO!!!','cr',2.3); mood(h,'cheer',1000); coins(p,4); } else { floatTxt(kp,'Bắt được!','no',1.9); mood(h,'sad',1000); tween(650,q=> ball.position.set(p.x*(1+q*.4),p.y+Math.sin(q*PI)*.9-p.y*q*.85,p.z+q*3)); } back0(); }); },160); };
      S.good = (c,i)=> kick(i,1); S.bad = i=> kick(i,0); S.end = w=>{ mood(h,w?'cheer':'idle',0); }; S.cam = [0,1.3,-.4,9.6,.24]; return S; },
  };

  /* ---------- vòng lặp, camera, điều khiển ---------- */
  V.dim = k=>{ V.sun.intensity = 2.6*k; V.hemi.intensity = 1.9*(k<1?k*.9:1); V.sc.background = new T.Color(k<1?'#33506E':'#BFE6FA'); V.sc.fog.color.set(k<1?'#33506E':'#CFEBF7'); };
  function mount(el, o){
    if(V.r) unmount(); V.el = el; V.o = o; V.t = 0; V.tw = []; V.act = []; V.tags = []; V.npc = []; V.S = null; V.mode = 'world'; V.dist = o.phone?31:26; V.yaw = 0; V.lay = o.layer;
    try{ V.r = new T.WebGLRenderer({antialias:true, powerPreference:'low-power'}); }catch(e){ V.r = null; return false; }
    V.r.setPixelRatio(Math.min(window.devicePixelRatio||1, o.phone?1.5:1.75)); V.r.shadowMap.enabled = true; V.r.shadowMap.type = T.PCFSoftShadowMap; el.prepend(V.r.domElement); V.r.domElement.className = 'vg-cv';
    V.sc = new T.Scene(); V.sc.fog = new T.Fog('#CFEBF7',46,96); V.cam = new T.PerspectiveCamera(36,1,.5,160); V.hemi = new T.HemisphereLight('#F4FAFF','#B7D89A',1.9); V.sun = new T.DirectionalLight('#FFE9C4',2.6); V.sun.castShadow = true; V.sun.shadow.mapSize.set(o.phone?1024:2048,o.phone?1024:2048); const s = V.sun.shadow.camera; s.left = s.bottom = -20; s.right = s.top = 20; s.far = 80; V.sun.shadow.bias = -.0006; V.sun.shadow.normalBias = .03; V.sc.add(V.hemi,V.sun,V.sun.target); V.dim(1);
    V.mkHero = x=> human(Object.assign({},o.hero(),x&&!o.hero().hat?x:{})); buildWorld(o); newHero(); setPet(o.pet);
    V.look.set(0,0,1); V.ro = new ResizeObserver(size); V.ro.observe(el); size(); bind(); V.last = performance.now(); V.raf = requestAnimationFrame(loop); return true;
  }
  function newHero(){ const p = V.hero ? V.hero.position.clone() : vp(0,0,4.6), r = V.hero?V.hero.rotation.y:0; if(V.hero) free(V.hero); const h = V.hero = V.mkHero(); h.position.copy(p); h.rotation.y = r; V.world.add(h); V.act.push({o:h,f:t=>pose(h,t)}); }
  function size(){ const w = V.el.clientWidth||1, h = V.el.clientHeight||1; V.w = w; V.h = h; V.r.setSize(w,h); V.cam.aspect = w/h; V.cam.updateProjectionMatrix(); }
  function bind(){
    const c = V.r.domElement, P = new Map(); let mv = 0, pin = 0; c.style.touchAction = 'none';
    c.onpointerdown = e=>{ P.set(e.pointerId,[e.clientX,e.clientY]); mv = 0; pin = 0; try{ c.setPointerCapture(e.pointerId); }catch(x){} };
    c.onpointermove = e=>{ const p = P.get(e.pointerId); if(!p) return; const dx = e.clientX-p[0]; mv += Math.abs(dx)+Math.abs(e.clientY-p[1]); if(P.size===2){ const [a,b] = [...P.values()], d = Math.hypot(a[0]-b[0],a[1]-b[1]); if(pin) zoom(pin/d); pin = d; } else if(mv>8 && V.mode==='world') V.yaw -= dx*.006; P.set(e.pointerId,[e.clientX,e.clientY]); };
    c.onpointerup = c.onpointercancel = e=>{ P.delete(e.pointerId); if(mv<8 && e.type==='pointerup') tap(e); };
    c.onwheel = e=>{ if(V.mode!=='world') return; if(!(e.ctrlKey||V.el.closest('.full'))) return; e.preventDefault(); zoom(1+Math.sign(e.deltaY)*.09); };
    V.kd = e=>{ if(/INPUT|TEXTAREA|SELECT/.test((e.target||{}).tagName||'')) return; const k = {ArrowUp:'u',w:'u',ArrowDown:'d',s:'d',ArrowLeft:'l',a:'l',ArrowRight:'r',d:'r'}[e.key]; if(k && V.mode==='world' && !V.busy && V.el.closest('.full')){ V.keys[k] = 1; e.preventDefault(); } }; V.ku = e=>{ const k = {ArrowUp:'u',w:'u',ArrowDown:'d',s:'d',ArrowLeft:'l',a:'l',ArrowRight:'r',d:'r'}[e.key]; if(k) V.keys[k] = 0; }; addEventListener('keydown',V.kd); addEventListener('keyup',V.ku);
  }
  const zoom = k=>{ V.dist = T.MathUtils.clamp(V.dist*k,12,46); };
  const ray = new T.Raycaster();
  function tap(e){ const b = V.r.domElement.getBoundingClientRect(), m = new T.Vector2((e.clientX-b.left)/b.width*2-1, -(e.clientY-b.top)/b.height*2+1); ray.setFromCamera(m,V.cam);
    if(V.mode==='scene'){ const S = V.S; if(!S||!S.items) return; for(let i=0;i<S.items.length;i++) if(ray.intersectObject(S.items[i],true).length){ if(V.onPick) V.onPick(i); return; } return; }
  }
  function loop(now){
    V.raf = requestAnimationFrame(loop); if(document.hidden || !V.el.offsetParent && !V.el.closest('.full')){ V.last = now; return; } const dt = Math.min(.05,(now-V.last)/1000); const real = Math.min(.25,(now-V.last)/1000); V.last = now; if(V.pause) return; V.t += dt;
    const L = V.tw; V.tw = []; L.forEach(o=>{ if(o.dead) return; o.t += real*1000; const k = Math.min(1,o.t/o.ms); o.f(k); if(k<1) V.tw.push(o); else if(o.end) o.end(); });
    V.act.forEach(a=> a.f(V.t,dt));
    const K = V.keys; if(V.mode==='world' && (K.u||K.d||K.l||K.r)){ const h = V.hero, a = Math.atan2((K.r?1:0)-(K.l?1:0),(K.d?1:0)-(K.u?1:0))+V.yaw; if(h.wk) h.wk.dead = true; h.st = 'walk'; h.rotation.y = a; h.position.x += Math.sin(a)*dt*6; h.position.z += Math.cos(a)*dt*6; V.kw = 1; const R = Math.hypot(h.position.x,h.position.z+3); if(R>30){ h.position.x *= 30/R; h.position.z = (h.position.z+3)*30/R-3; } } else if(V.kw){ V.kw = 0; V.hero.st = 'idle'; }
    const tgt = vp(0,0,0); let pos; if(V.mode==='scene'){ const c = V.S.cam, asp = V.w/V.h, fr = Math.max(.34,1-(V.qh||0)), d = c[3]*1.02*Math.max(1/fr*.92, (c[5]||1.55)/asp), pit = c[4]||.42; tgt.set(c[0],c[1],300+c[2]); pos = vp(tgt.x+Math.sin(V.t*.25)*.35,tgt.y+Math.sin(pit)*d,tgt.z+Math.cos(pit)*d); V.sun.target.position.set(0,0,300); V.sun.position.set(-9,17,310); }
    else { const h = V.hero.position; tgt.set(h.x,.8,h.z-1.5); const pit = .72; pos = vp(0,0,0); V.look.lerp(tgt,1-Math.pow(.002,dt)); pos.set(V.look.x+Math.sin(V.yaw)*Math.cos(pit)*V.dist,V.look.y+Math.sin(pit)*V.dist,V.look.z+Math.cos(V.yaw)*Math.cos(pit)*V.dist); V.sun.target.position.copy(h); V.sun.position.set(h.x-13,24,h.z+12); }
    if(V.mode==='scene'){ if(V.cut){ V.look.copy(tgt); V.cam.position.copy(pos); V.cut = 0; } V.look.lerp(tgt,.08); V.cam.position.lerp(pos,.08); } else V.cam.position.copy(pos);
    if(V.shake>0){ V.shake -= dt; V.cam.position.x += rnd(-.08,.08); V.cam.position.y += rnd(-.08,.08); } const off = V.mode==='scene' ? (V.qh||0)/2-(V.hh||0) : 0; V.of = V.cut0 ? off : (V.of||0)+(off-(V.of||0))*.12; if(Math.abs(V.of)>.001) V.cam.setViewOffset(V.w,V.h,0,V.of*V.h,V.w,V.h); else V.cam.clearViewOffset(); V.cam.updateProjectionMatrix(); V.cam.lookAt(V.look); V.r.render(V.sc,V.cam);
    const v = vp(0,0,0); V.tags.forEach(g=>{ if(g.grp!==V.mode){ g.d.style.display = 'none'; return; } g.o.getWorldPosition(v); const far = g.near && Math.hypot(v.x-V.hero.position.x,v.z-V.hero.position.z)>g.near; v.y += g.dy*(g.o.scale?Math.min(1.6,Math.max(.5,g.o.scale.y||1)):1); v.project(V.cam); if(v.z>1||far||Math.abs(v.x)>1.1||Math.abs(v.y)>1.15){ g.d.style.display = 'none'; return; } g.d.style.display = ''; let sx = (v.x+1)/2*V.w, sy = (1-v.y)/2*V.h; if(g.bb){ const bw = g.d.offsetWidth/2+8, bh = g.d.offsetHeight+58; sx = Math.max(bw, Math.min(V.w-bw, sx)); sy = Math.max(bh, sy); } g.d.style.transform = `translate(${sx.toFixed(1)}px,${sy.toFixed(1)}px) translate(-50%,-100%)`; g.d.style.zIndex = Math.round((1-v.z)*9000); });
  }
  function play(name, o){ stopScene(); V.mode = 'scene'; V.cut = 1; V.world.visible = false; V.S = SC[name](o||{}); if(name!=='lantern') V.dim(1); return V.S; }
  function stopScene(){ if(V.stage){ untag(g=>g.grp==='scene'); const s = V.stage; V.act = V.act.filter(a=>{ let p = a.o; while(p){ if(p===s) return false; p = p.parent; } return true; }); free(s); V.stage = null; } V.S = null; V.tw = V.tw.filter(()=>false); V.onPick = null; }
  function unmount(){ if(!V.r) return; cancelAnimationFrame(V.raf); V.ro.disconnect(); removeEventListener('keydown',V.kd); removeEventListener('keyup',V.ku); V.sc.traverse(x=>{ if(x.userData.own && x.geometry) x.geometry.dispose(); }); V.tags.forEach(g=> g.d.remove()); V.tags = []; V.r.dispose(); try{ V.r.forceContextLoss(); }catch(e){} V.r.domElement.remove(); V.r = null; V.hero = null; V.pet = null; V.stage = null; V.S = null; }
  return {ok:true, V, mount, unmount, play, newHero, setPet, bubble, floatTxt, scenes:Object.keys(SC), animals:Object.keys(ANI), portrait(d){ return human(d); }};
})();
