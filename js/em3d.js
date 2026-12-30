/* ---------- thay emoji bằng hình 3D ở mọi nơi có chữ ---------- */
(function(){
  const has = new Set((window.G3I||'').split(' ')), P = '\\p{Extended_Pictographic}(?:\\ufe0f|\\p{Emoji_Modifier})?', RE = new RegExp(`${P}(?:\\u200d${P})*|\\p{Regional_Indicator}{2}`,'gu'), SKIP = {SCRIPT:1,STYLE:1,TEXTAREA:1,OPTION:1,TITLE:1,SELECT:1,NOSCRIPT:1};
  const nm = s=> [...s].map(c=>c.codePointAt(0).toString(16)).filter(h=>h!=='fe0f').join('-');
  window.g3Em = s=>{ let k = nm(s); if(!has.has(k)) k = k.replace(/-1f3f[b-f]/g,''); return has.has(k) ? `<img class="em" src="g3/i/${k}.webp" alt="${s}" draggable="false">` : s; };
  function txt(n){
    const t = n.nodeValue; if(!t || t.length<1 || !/[^\x00-\u1fff]/.test(t)) return; const p = n.parentNode; if(!p || SKIP[p.nodeName] || p.namespaceURI!=='http://www.w3.org/1999/xhtml' || p.isContentEditable) return;
    RE.lastIndex = 0; let m, i = 0, f = null;
    while((m = RE.exec(t))){ let k = nm(m[0]); if(!has.has(k)) k = k.replace(/-1f3f[b-f]/g,''); if(!has.has(k)) continue; f = f || document.createDocumentFragment(); if(m.index>i) f.appendChild(document.createTextNode(t.slice(i,m.index))); const e = document.createElement('img'); e.className = 'em'; e.src = `g3/i/${k}.webp`; e.alt = m[0]; e.draggable = false; f.appendChild(e); i = m.index+m[0].length; }
    if(f){ if(i<t.length) f.appendChild(document.createTextNode(t.slice(i))); p.replaceChild(f, n); }
  }
  function walk(r){ if(r.nodeType===3) return txt(r); if(r.nodeType!==1 || SKIP[r.nodeName]) return; const w = document.createTreeWalker(r, NodeFilter.SHOW_TEXT), L = []; while(w.nextNode()) L.push(w.currentNode); L.forEach(txt); }
  walk(document.body); new MutationObserver(M=>{ for(const m of M){ if(m.type==='characterData') txt(m.target); else m.addedNodes.forEach(walk); } }).observe(document.body, {childList:true, subtree:true, characterData:true});
})();
