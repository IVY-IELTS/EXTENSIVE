/* Hình vẽ có chấm số cho game nhìn hình (Text to Map, Follow the Speaker).
   Mỗi hình: v = nội dung SVG (khung 420 x 250), p = vị trí chấm số 1, 2, 3… Nội dung câu hỏi ở games-data.js (k: "dia"). */
window.EX_DIA = {
  engine:{ // máy hơi nước bơm nước khỏi mỏ
    v:`<rect width="420" height="250" fill="#EAF4FB"/><rect y="176" width="420" height="74" fill="#B98A5E"/><rect y="176" width="420" height="7" fill="#7FB65F"/>
      <rect x="296" y="176" width="66" height="74" fill="#5A4030"/><rect x="296" y="222" width="66" height="28" fill="#4FA9D8"/><path d="M298 224q8-5 16 0t16 0t16 0t14 0" stroke="#fff" stroke-width="2" fill="none"/>
      <rect x="66" y="126" width="104" height="62" rx="4" fill="#B5523B"/><path d="M66 141h104M66 156h104M66 171h104M92 126v15M128 126v15M80 141v15M150 141v15M92 171v17M140 171v17" stroke="#8E3B29" stroke-width="2"/>
      <path d="M78 150a40 36 0 0 1 80 0z" fill="#D98A3C"/><rect x="78" y="149" width="80" height="16" fill="#D98A3C"/><path d="M84 152h68v10H84z" fill="#7CC4E8"/>
      <path d="M96 188q4-18 12-8q4-16 12-2q6-14 14 2q6-8 8 8z" fill="#FF8A2B"/><path d="M106 188q4-11 10-3q5-9 12 3z" fill="#FFD84D"/>
      <rect x="110" y="104" width="16" height="16" fill="#8A8794"/><rect x="92" y="36" width="52" height="70" fill="#DDE3EC" stroke="#6B7285" stroke-width="4"/><path d="M90 34h8M138 34h8" stroke="#6B7285" stroke-width="4"/>
      <rect x="96" y="62" width="44" height="13" rx="3" fill="#4A4F60"/><rect x="115" y="22" width="6" height="42" fill="#4A4F60"/><path d="M100 86q5-6 10 0M116 92q5-6 10 0M106 98q5-6 10 0" stroke="#9BB7CC" stroke-width="3" fill="none"/>
      <path d="M160 98h-14" stroke="#4FA9D8" stroke-width="7"/><rect x="158" y="84" width="22" height="26" rx="4" fill="#4FA9D8"/>
      <rect x="216" y="38" width="18" height="140" fill="#9C6B3A"/><path d="M206 178l19-42l19 42z" fill="#8A5A2E"/><g transform="rotate(5 225 30)"><rect x="106" y="21" width="232" height="17" rx="6" fill="#C08A4E" stroke="#8A5A2E" stroke-width="3"/></g><circle cx="225" cy="31" r="7" fill="#5A4030"/>
      <rect x="326" y="40" width="5" height="176" fill="#6B7285"/><rect x="316" y="212" width="25" height="18" rx="3" fill="#8A8794"/>`,
    p:[[146,196],[60,146],[82,54],[152,64],[100,113],[278,24],[380,232]]},
  dome:{ // nhà trữ băng của Ba Tư
    v:`<rect width="420" height="250" fill="#24355E"/><circle cx="60" cy="36" r="14" fill="#FFF2C2"/><g fill="#fff"><circle cx="110" cy="22" r="1.500"/><circle cx="160" cy="48" r="1.500"/><circle cx="330" cy="20" r="1.500"/><circle cx="20" cy="80" r="1.500"/><circle cx="392" cy="54" r="1.500"/></g>
      <rect y="146" width="420" height="104" fill="#D9B27A"/><path d="M196 146C200 80 250 40 284 22h12c34 18 84 58 88 124z" fill="#C98F55"/><path d="M212 146C216 90 258 52 286 36h8c28 16 70 54 74 110z" fill="#7A4F2E"/>
      <path d="M214 122h152M224 100h132M240 78h100M260 56h60" stroke="#A8733F" stroke-width="0"/><rect x="282" y="12" width="16" height="26" fill="#7A4F2E"/><path d="M290 34q-8-10 0-18t0-16" stroke="#FFB27A" stroke-width="4" fill="none" stroke-linecap="round"/>
      <path d="M226 146h128l-20 78h-88z" fill="#5A3A22"/><path d="M240 178h100l-9 40h-82z" fill="#BFE8FA"/><path d="M262 178v40M290 178v40M318 178v40M244 198h92" stroke="#7CC4E8" stroke-width="2"/>
      <path d="M238 178q6-12 14-3q6-10 14-1q7-11 14 0q7-10 14 0q7-11 14 0q7-10 14 1q8-8 14 3z" fill="#F2CE5B"/>
      <path d="M252 224v10H130v-60" stroke="#4FA9D8" stroke-width="7" fill="none"/><rect x="26" y="62" width="16" height="92" fill="#B5733F"/><path d="M42 154l130 0l-130-60z" fill="#101A36" opacity=".28"/>
      <rect x="58" y="150" width="44" height="14" rx="3" fill="#A9E1F5"/><rect x="112" y="150" width="44" height="14" rx="3" fill="#A9E1F5"/><path d="M62 155h36M116 155h36" stroke="#fff" stroke-width="3"/>`,
    p:[[216,96],[352,196],[80,176],[34,48],[326,166],[312,18],[196,234]]},
  roof:{ // vườn dâu trên mái
    v:`<rect width="420" height="250" fill="#CFEAF8"/><g fill="#A9C4D6"><rect x="10" y="120" width="40" height="130"/><rect x="370" y="104" width="44" height="146"/></g><rect x="54" y="150" width="312" height="100" fill="#E9DFCB"/><rect x="54" y="144" width="312" height="12" fill="#B9AFA6"/><g fill="#7FB4D6"><rect x="76" y="176" width="34" height="46"/><rect x="128" y="176" width="34" height="46"/><rect x="180" y="176" width="34" height="46"/><rect x="232" y="176" width="34" height="46"/></g>
      ${[92,152,212].map(x=>`<rect x="${x}" y="26" width="26" height="112" rx="12" fill="#fff" stroke="#C4BCD0" stroke-width="3"/>${[46,72,98].map((y,i)=>`<path d="M${x+(i%2?26:0)} ${y}q${i%2?16:-16}-8 ${i%2?18:-18} 6" stroke="#4AA552" stroke-width="6" fill="none"/><circle cx="${x+(i%2?44:-18)}" cy="${y+14}" r="7" fill="#E8352E"/>`).join('')}`).join('')}
      <rect x="272" y="26" width="30" height="112" rx="12" fill="#F2FAFF" stroke="#C4BCD0" stroke-width="3"/><path d="M287 36v88" stroke="#4FA9D8" stroke-width="4"/><path d="M302 52q-10 0-12 14M302 52q-12 4-8 20M302 52q-4 8-2 22" stroke="#C79A5B" stroke-width="2.500" fill="none"/><path d="M302 50q18-8 20 6" stroke="#4AA552" stroke-width="6" fill="none"/><circle cx="322" cy="66" r="7" fill="#E8352E"/><path d="M286 60l8 3M286 72l8 2M286 84l8 1" stroke="#4FA9D8" stroke-width="2"/>
      <path d="M105 138v6h230v-8" stroke="#4FA9D8" stroke-width="5" fill="none"/><rect x="322" y="108" width="36" height="36" rx="5" fill="#4FA9D8" stroke="#2A7FB0" stroke-width="3"/><path d="M328 122q6-5 12 0t12 0" stroke="#fff" stroke-width="2.500" fill="none"/>`,
    p:[[310,206],[132,22],[262,72],[372,126]]},
  marsh:{ // đầm lầy và khoảng hở trên tường chắn biển
    v:`<rect width="420" height="250" fill="#DDF0FA"/><rect y="70" width="420" height="180" fill="#C9D98A"/><path d="M270 70h150v180H290q-14-90-20-180z" fill="#4FA9D8"/><path d="M320 100q10-7 20 0t20 0t20 0M330 150q10-7 20 0t20 0t20 0M320 206q10-7 20 0t20 0t20 0" stroke="#fff" stroke-width="2.500" fill="none"/>
      <path d="M150 100q60-22 122 8l8 104q-70 24-126 0q-26-56-4-112z" fill="#7FB99A"/><path d="M270 154q-40-14-70 6t-44-6M236 152q-14 22-30 28M220 156q-10-20-26-24" stroke="#4FA9D8" stroke-width="7" fill="none" stroke-linecap="round"/>${[[176,122],[204,196],[246,124],[182,190],[244,190],[168,150]].map(([x,y])=>`<path d="M${x} ${y}l-4-12M${x} ${y}v-14M${x} ${y}l4-12" stroke="#2F7A4B" stroke-width="2.500"/>`).join('')}
      <path d="M262 70l7 62M276 178l10 72" stroke="#8A8794" stroke-width="13"/><path d="M262 70l7 62M276 178l10 72" stroke="#B9B6C4" stroke-width="7"/>
      <g stroke="#A9B96A" stroke-width="4"><path d="M10 96h110M10 116h110M10 136h110M10 156h104"/></g><path d="M34 214v-24l22-16l22 16v24z" fill="#FFF3DC"/><path d="M30 192l26-20l26 20z" fill="#D9534A"/><rect x="50" y="198" width="12" height="16" fill="#8A5A36"/><path d="M206 108q6-7 11 0q6-7 11 0" stroke="#2B2438" stroke-width="2.500" fill="none"/>`,
    p:[[64,126],[262,86],[276,156],[206,176],[372,178]]},
  padlock:{ // ổ khoá số
    v:`<rect width="420" height="250" fill="#F4EEFB"/><path d="M72 116V76a48 48 0 0 1 96 0v40" fill="none" stroke="#8A93A6" stroke-width="18"/><path d="M72 116V76a48 48 0 0 1 96 0v40" fill="none" stroke="#C6CEDC" stroke-width="8"/><rect x="42" y="110" width="156" height="118" rx="18" fill="#E2B04A" stroke="#B07F22" stroke-width="4"/>
      <circle cx="120" cy="170" r="42" fill="#FFF6DD" stroke="#8A6420" stroke-width="4"/>${[0,1,2,3,4,5,6,7,8,9].map(i=>`<text x="${(120+31*Math.sin(i*.628)).toFixed(1)}" y="${(174-31*Math.cos(i*.628)).toFixed(1)}" font-size="12" font-weight="700" text-anchor="middle" fill="#3A3340">${i}</text>`).join('')}<circle cx="120" cy="170" r="14" fill="#B07F22"/><path d="M120 170v-13" stroke="#fff" stroke-width="3"/>
      <path d="M212 166h22" stroke="#6A48CC" stroke-width="4"/><path d="M230 158l12 8l-12 8z" fill="#6A48CC"/><rect x="250" y="60" width="154" height="160" rx="14" fill="#fff" stroke="#D9CFEA" stroke-width="3"/><text x="327" y="82" font-size="12" font-weight="700" text-anchor="middle" fill="#6A48CC">bên trong</text>
      <rect x="262" y="154" width="130" height="8" rx="4" fill="#6B7285"/>${[286,318,350].map(x=>`<path d="M${x} 122h14v22h-7v28h7v26h-14z" fill="#E2B04A" stroke="#8A6420" stroke-width="2.500"/>`).join('')}
      <rect x="282" y="98" width="86" height="9" rx="3" fill="#C6CEDC" stroke="#6B7285" stroke-width="2"/><path d="M378 92q-8 3 0 6t0 6t0 6" stroke="#C0392B" stroke-width="3" fill="none"/><path d="M368 102h10" stroke="#C0392B" stroke-width="3"/>`,
    p:[[58,212],[120,28],[162,196],[325,208],[272,172],[392,102]]},
  barlock:{ // khoá thanh ngang có bốn chốt và bốn mặt số
    v:`<rect width="420" height="250" fill="#FBF3E6"/><rect x="40" y="40" width="340" height="170" rx="18" fill="#D8C3A0" stroke="#A98A5B" stroke-width="4"/><rect x="24" y="96" width="318" height="26" rx="6" fill="#8A93A6" stroke="#5C6577" stroke-width="3"/>
      ${[92,156,220,284].map((x,i)=>`<rect x="${x-5}" y="118" width="10" height="28" fill="#C0392B"/><circle cx="${x}" cy="172" r="25" fill="#FFF6DD" stroke="#8A6420" stroke-width="4"/><text x="${x}" y="179" font-size="19" font-weight="800" text-anchor="middle" fill="#3A3340">${[4,0,7,9][i]}</text>`).join('')}
      <path d="M342 109q4-14 8 0t8 0t8 0" stroke="#2C8443" stroke-width="5" fill="none"/><rect x="366" y="92" width="8" height="34" fill="#5C6577"/><text x="210" y="70" font-size="13" font-weight="700" text-anchor="middle" fill="#7A5B2E">Cấu tạo bên trong ổ khoá</text>`,
    p:[[50,84],[124,136],[318,194],[354,78]]}
};
