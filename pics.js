// 낙낙회화 「그림 보고 말하기」 그림. 교재 그림이 아니라 이 앱을 위해 새로 그린 것(병아리는 앱의 #chick).
// Day를 추가하려면 NK_PICS[day] = [그림 7장(문장 순서대로)] 을 넣는다. 그림이 있는 Day에만 게임이 보인다.
(function(){
  const ck = (x,y,s,extra="") => `<g transform="translate(${x} ${y}) scale(${s})" ${extra}><use href="#chick"/></g>`;
  window.NK_PICS = {
  1: [
  // 1 Go Fish: 두 병아리가 카드를 들고, 가운데 물고기 카드 더미
  `<rect width="400" height="260" fill="#FFF8E6"/><rect x="40" y="190" width="320" height="50" rx="14" fill="#C99A62"/>
   ${ck(28,70,1.1)}${ck(262,70,1.1)}
   <g transform="translate(118 112) rotate(-20)"><use href="#card"/><use href="#fish" transform="translate(4 24)"/></g>
   <g transform="translate(136 106) rotate(-5)"><use href="#card"/><use href="#fish" transform="translate(4 24)"/></g>
   <g transform="translate(226 106) rotate(10)"><use href="#card"/><use href="#fish" transform="translate(4 24)"/></g>
   <g transform="translate(244 112) rotate(24)"><use href="#card"/><use href="#fish" transform="translate(4 24)"/></g>
   <g transform="translate(183 168)"><use href="#card"/><use href="#fish" transform="translate(4 24)"/></g>
   <rect x="150" y="18" width="100" height="34" rx="17" fill="#fff" stroke="#3A2A1F" stroke-width="2.5"/><text x="200" y="42" text-anchor="middle" font-family="Jua" font-size="20" fill="#D8483E">GO FISH</text>`,
  // 2 fever: 이불 속 병아리 + 체온계 + 수건
  `<rect width="400" height="260" fill="#EEF4FF"/><rect x="60" y="150" width="280" height="80" rx="20" fill="#7FB3E8" stroke="#3A2A1F" stroke-width="3"/>
   <rect x="70" y="128" width="90" height="36" rx="14" fill="#fff" stroke="#3A2A1F" stroke-width="3"/>
   ${ck(110,62,1.05)}
   <rect x="138" y="62" width="60" height="18" rx="6" fill="#fff" stroke="#3A2A1F" stroke-width="2.5" transform="rotate(-8 168 71)"/>
   <g transform="translate(222 118) rotate(-35)"><rect x="0" y="0" width="70" height="14" rx="7" fill="#fff" stroke="#3A2A1F" stroke-width="2.5"/><rect x="4" y="4" width="44" height="6" rx="3" fill="#E5484D"/><circle cx="4" cy="7" r="7" fill="#E5484D" stroke="#3A2A1F" stroke-width="2.5"/></g>
   <rect x="270" y="30" width="96" height="44" rx="12" fill="#fff" stroke="#3A2A1F" stroke-width="2.5"/><text x="318" y="61" text-anchor="middle" font-family="Jua" font-size="26" fill="#E5484D">39℃</text>
   <path d="M118 96 q4 -6 8 0 M174 96 q4 -6 8 0" stroke="#E5484D" stroke-width="3" fill="none"/>`,
  // 3 Your turn: 보드게임 + 주사위를 건네는 손짓
  `<rect width="400" height="260" fill="#F2FBEF"/><rect x="110" y="170" width="180" height="70" rx="12" fill="#fff" stroke="#3A2A1F" stroke-width="3"/>
   <g fill="#FFC93C" stroke="#3A2A1F" stroke-width="2"><rect x="122" y="182" width="24" height="24"/><rect x="146" y="182" width="24" height="24" fill="#D8483E"/><rect x="170" y="182" width="24" height="24"/><rect x="194" y="182" width="24" height="24" fill="#2FA88A"/><rect x="218" y="182" width="24" height="24"/><rect x="242" y="182" width="24" height="24" fill="#D8483E"/></g>
   ${ck(20,70,1.05)}${ck(280,70,1.05)}
   <g transform="translate(178 104) rotate(14)"><rect width="42" height="42" rx="9" fill="#fff" stroke="#3A2A1F" stroke-width="3"/><circle cx="11" cy="11" r="4" fill="#3A2A1F"/><circle cx="21" cy="21" r="4" fill="#3A2A1F"/><circle cx="31" cy="31" r="4" fill="#3A2A1F"/></g>
   <path d="M128 132 Q160 112 176 120" stroke="#3A2A1F" stroke-width="3" fill="none" marker-end="url(#ar)"/>
   <path d="M230 120 Q260 104 276 116" stroke="#D8483E" stroke-width="4" fill="none"/><polygon points="276,110 284,120 272,122" fill="#D8483E"/>`,
  // 4 What page?: 펼친 책 + 물음표
  `<rect width="400" height="260" fill="#FFF3F0"/>${ck(150,40,1.0)}
   <path d="M100 150 Q150 132 200 150 Q250 132 300 150 L300 230 Q250 212 200 230 Q150 212 100 230Z" fill="#fff" stroke="#3A2A1F" stroke-width="3"/>
   <path d="M200 150 V230" stroke="#3A2A1F" stroke-width="3"/>
   <g stroke="#CDB3AB" stroke-width="3"><path d="M118 168 h64 M118 184 h64 M118 200 h50 M218 168 h64 M218 184 h64 M218 200 h50"/></g>
   <text x="150" y="222" font-family="Jua" font-size="16" fill="#75645E">12</text><text x="244" y="222" font-family="Jua" font-size="16" fill="#75645E">13</text>
   <text x="300" y="100" font-family="Jua" font-size="86" fill="#D8483E">?</text><text x="62" y="96" font-family="Jua" font-size="54" fill="#FFC93C" stroke="#3A2A1F" stroke-width="1.5">?</text>`,
  // 5 I won!: 트로피를 든 병아리 + 색종이
  `<rect width="400" height="260" fill="#FFFBEA"/>
   <g><rect x="40" y="30" width="10" height="16" fill="#D8483E" transform="rotate(20 45 38)"/><rect x="330" y="40" width="10" height="16" fill="#2FA88A" transform="rotate(-25 335 48)"/><rect x="80" y="120" width="10" height="16" fill="#4FA3E0" transform="rotate(40 85 128)"/><rect x="310" y="140" width="10" height="16" fill="#D8483E" transform="rotate(10 315 148)"/><circle cx="120" cy="40" r="6" fill="#FFC93C"/><circle cx="290" cy="20" r="6" fill="#4FA3E0"/><circle cx="350" cy="110" r="6" fill="#FFC93C"/></g>
   ${ck(140,110,1.2)}
   <g transform="translate(160 18)"><path d="M10 0 h60 v24 q0 30 -30 34 q-30 -4 -30 -34z" fill="#FFC93C" stroke="#3A2A1F" stroke-width="3"/><path d="M10 6 q-16 0 -12 16 q4 12 14 12 M70 6 q16 0 12 16 q-4 12 -14 12" fill="none" stroke="#3A2A1F" stroke-width="3"/><rect x="30" y="58" width="20" height="14" fill="#FFC93C" stroke="#3A2A1F" stroke-width="3"/><rect x="18" y="72" width="44" height="12" rx="3" fill="#D8483E" stroke="#3A2A1F" stroke-width="3"/><text x="40" y="34" text-anchor="middle" font-family="Jua" font-size="22" fill="#fff">1</text></g>`,
  // 6 too cold: 눈 오는 날 목도리 병아리, 덜덜
  `<rect width="400" height="260" fill="#E8F1FB"/><rect y="210" width="400" height="50" fill="#fff"/>
   <g fill="#fff" stroke="#9DBCE0" stroke-width="2"><circle cx="40" cy="40" r="7"/><circle cx="110" cy="80" r="6"/><circle cx="330" cy="50" r="8"/><circle cx="360" cy="130" r="6"/><circle cx="60" cy="150" r="7"/><circle cx="280" cy="20" r="5"/><circle cx="200" cy="18" r="6"/></g>
   ${ck(140,70,1.2)}
   <path d="M150 168 q50 18 100 0 l-4 20 q-46 14 -92 0z" fill="#D8483E" stroke="#3A2A1F" stroke-width="3"/><rect x="226" y="176" width="18" height="38" rx="5" fill="#D8483E" stroke="#3A2A1F" stroke-width="3"/>
   <path d="M120 100 l-12 -6 M120 120 l-14 2 M280 100 l12 -6 M280 120 l14 2" stroke="#4FA3E0" stroke-width="4" stroke-linecap="round"/>
   <g transform="translate(300 160)"><rect x="0" y="0" width="14" height="60" rx="7" fill="#fff" stroke="#3A2A1F" stroke-width="2.5"/><rect x="4" y="44" width="6" height="12" rx="3" fill="#4FA3E0"/><circle cx="7" cy="60" r="9" fill="#4FA3E0" stroke="#3A2A1F" stroke-width="2.5"/></g>`,
  // 7 How do you do that?: 공 세 개 저글링 + 놀란 친구
  `<rect width="400" height="260" fill="#F5F0FF"/>
   ${ck(60,100,1.1)}${ck(270,118,0.95)}
   <path d="M70 110 Q115 10 160 110" stroke="#CDB3AB" stroke-width="3" fill="none" stroke-dasharray="6 6"/>
   <circle cx="78" cy="70" r="14" fill="#D8483E" stroke="#3A2A1F" stroke-width="3"/><circle cx="115" cy="36" r="14" fill="#FFC93C" stroke="#3A2A1F" stroke-width="3"/><circle cx="152" cy="70" r="14" fill="#2FA88A" stroke="#3A2A1F" stroke-width="3"/>
   <path d="M196 70 l10 8 M206 54 l12 0 M196 40 l10 -8" stroke="#FFC93C" stroke-width="4" stroke-linecap="round"/>
   <g transform="translate(286 30)"><path d="M0 0 h86 a12 12 0 0 1 12 12 v34 a12 12 0 0 1 -12 12 h-56 l-14 16 v-16 h-16 a12 12 0 0 1 -12 -12 v-34 a12 12 0 0 1 12 -12z" fill="#fff" stroke="#3A2A1F" stroke-width="2.5"/><text x="43" y="42" text-anchor="middle" font-family="Jua" font-size="34" fill="#D8483E">?!</text></g>`,
],
  };
  // Day 2~10 (2026-12-02)
  NK_PICS[2] = [
    `<rect width="400" height="260" fill="#EEF4FF"/><rect x="0" y="196" width="400" height="64" fill="#C99A62"/>
     ${ck(20,96,1.0)}${ck(240,78,1.1)}
     <g transform="translate(240 78) scale(1.1)" stroke="#3A2A1F" stroke-width="3" fill="none" stroke-linecap="round"><path d="M24 40 L39 35 M76 40 L61 35"/><path d="M92 22 q-6 10 0 14 q6 -4 0 -14z" fill="#7FB3E8" stroke-width="2"/></g>
     <g transform="translate(150 134) rotate(-4)"><rect width="88" height="96" rx="6" fill="#fff" stroke="#3A2A1F" stroke-width="3"/>
     <g stroke="#3A2A1F" stroke-width="2.5" fill="#fff"><rect x="10" y="12" width="16" height="16" rx="3"/><rect x="10" y="40" width="16" height="16" rx="3"/><rect x="10" y="68" width="16" height="16" rx="3"/></g>
     <path d="M13 20 l4 5 l8 -10" stroke="#2FA88A" stroke-width="4" fill="none" stroke-linecap="round"/>
     <path d="M34 20 h44 M34 48 h44 M34 76 h44" stroke="#CDB3AB" stroke-width="3"/></g>
     <g transform="translate(226 150) rotate(30)"><rect width="10" height="56" fill="#FFC93C" stroke="#3A2A1F" stroke-width="2.5"/><polygon points="0,56 10,56 5,68" fill="#FFF8E6" stroke="#3A2A1F" stroke-width="2.5"/></g>
     <polygon points="66,84 82,84 70,98" fill="#fff" stroke="#3A2A1F" stroke-width="2.5"/><rect x="22" y="22" width="96" height="64" rx="16" fill="#fff" stroke="#3A2A1F" stroke-width="2.5"/>
     <path d="M44 54 l10 12 l20 -24" stroke="#2FA88A" stroke-width="6" fill="none" stroke-linecap="round"/><text x="98" y="70" text-anchor="middle" font-family="Jua" font-size="34" fill="#D8483E">?</text>
     <polygon points="300,70 316,70 300,86" fill="#fff" stroke="#3A2A1F" stroke-width="2.5"/><rect x="276" y="14" width="104" height="58" rx="16" fill="#fff" stroke="#3A2A1F" stroke-width="2.5"/>
     <g fill="#3A2A1F"><circle cx="306" cy="44" r="5"/><circle cx="328" cy="44" r="5"/><circle cx="350" cy="44" r="5"/></g>`,
    `<rect width="400" height="260" fill="#F2FBEF"/><rect x="0" y="206" width="400" height="54" fill="#9ED9A0"/>
     <g fill="#C99A62"><ellipse cx="150" cy="228" rx="7" ry="4"/><ellipse cx="180" cy="236" rx="7" ry="4"/><ellipse cx="210" cy="228" rx="7" ry="4"/><ellipse cx="240" cy="236" rx="7" ry="4"/></g>
     ${ck(30,104,1.0)}
     <rect x="242" y="128" width="30" height="46" rx="8" fill="#D8483E" stroke="#3A2A1F" stroke-width="3"/>
     <g fill="#FF9F43" stroke="#3A2A1F" stroke-width="2.5"><ellipse cx="292" cy="198" rx="10" ry="5"/><ellipse cx="318" cy="200" rx="10" ry="5" transform="rotate(-20 318 200)"/></g>${ck(254,100,1.0)}<path d="M274 118 Q282 150 280 176" stroke="#9B3A2F" stroke-width="5" fill="none"/>
     <path d="M228 140 h-24 M232 160 h-30 M228 180 h-24" stroke="#3A2A1F" stroke-width="3" stroke-linecap="round"/>
     <g transform="translate(340 22)"><path d="M20 0 a20 20 0 0 1 20 20 c0 16 -20 36 -20 36 c0 0 -20 -20 -20 -36 a20 20 0 0 1 20 -20z" fill="#D8483E" stroke="#3A2A1F" stroke-width="2.5"/><circle cx="20" cy="20" r="8" fill="#fff"/></g>
     <path d="M304 96 Q330 60 344 74" stroke="#3A2A1F" stroke-width="2.5" fill="none" stroke-dasharray="5 5"/>
     <polygon points="70,98 86,98 76,112" fill="#fff" stroke="#3A2A1F" stroke-width="2.5"/><rect x="30" y="20" width="90" height="80" rx="18" fill="#fff" stroke="#3A2A1F" stroke-width="2.5"/>
     <text x="75" y="84" text-anchor="middle" font-family="Jua" font-size="70" fill="#4FA3E0">?</text>`,
    `<rect width="400" height="260" fill="#FFF3F0"/><rect x="0" y="226" width="400" height="34" fill="#9ED9A0"/>
     <path d="M22 230 Q40 120 110 74 L130 92 Q72 140 56 230z" fill="#4FA3E0" stroke="#3A2A1F" stroke-width="3"/>
     <g stroke="#3A2A1F" stroke-width="3"><path d="M118 74 V230 M156 74 V230" /><path d="M118 104 h38 M118 134 h38 M118 164 h38 M118 194 h38"/></g>
     <rect x="104" y="64" width="58" height="14" rx="4" fill="#D8483E" stroke="#3A2A1F" stroke-width="3"/>
     ${ck(146,136,0.9)}${ck(268,124,1.0)}
     <g transform="translate(268 124)"><ellipse cx="2" cy="56" rx="18" ry="8" fill="#FFD84D" stroke="#3A2A1F" stroke-width="3" transform="rotate(-15 2 56)"/><path d="M28 46 q6 -6 12 0 M60 46 q6 -6 12 0" stroke="#3A2A1F" stroke-width="3" fill="none"/></g>
     <path d="M252 176 Q236 186 226 182" stroke="#D8483E" stroke-width="4" fill="none"/><polygon points="222,174 220,190 232,184" fill="#D8483E"/>
     <path d="M196 126 Q190 92 156 82" stroke="#D8483E" stroke-width="4" fill="none" stroke-dasharray="7 6"/><polygon points="150,76 152,92 164,82" fill="#D8483E"/>
     <polygon points="300,98 316,98 304,114" fill="#fff" stroke="#3A2A1F" stroke-width="2.5"/><rect x="268" y="24" width="96" height="76" rx="18" fill="#fff" stroke="#3A2A1F" stroke-width="2.5"/>
     <text x="316" y="88" text-anchor="middle" font-family="Jua" font-size="62" fill="#D8483E">1</text>`,
    `<rect width="400" height="260" fill="#E3F2FD"/><rect x="0" y="222" width="400" height="38" fill="#9ED9A0"/>
     <g fill="none" stroke-width="13"><path d="M120 222 A140 140 0 0 1 400 222" stroke="#D8483E"/><path d="M133 222 A127 127 0 0 1 387 222" stroke="#FF9F43"/><path d="M146 222 A114 114 0 0 1 374 222" stroke="#FFD84D"/><path d="M159 222 A101 101 0 0 1 361 222" stroke="#2FA88A"/><path d="M172 222 A88 88 0 0 1 348 222" stroke="#4FA3E0"/><path d="M185 222 A75 75 0 0 1 335 222" stroke="#9B7BD8"/></g>
     <g fill="#fff" stroke="#3A2A1F" stroke-width="2.5"><path d="M108 222 a18 18 0 0 1 22 -24 a20 20 0 0 1 36 6 a14 14 0 0 1 8 18z"/></g>
     <circle cx="64" cy="44" r="22" fill="#FFC93C" stroke="#3A2A1F" stroke-width="2.5"/>
     ${ck(10,128,1.0)}
     <g transform="translate(10 128)" stroke="#3A2A1F" stroke-width="2.5"><ellipse cx="98" cy="40" rx="8" ry="20" fill="#FFD84D" stroke-width="3" transform="rotate(40 98 40)"/><ellipse cx="50" cy="68" rx="7" ry="7" fill="#D8483E"/><polygon points="42,56 58,56 50,64" fill="#FF9F43" stroke-linejoin="round"/></g>
     <path d="M126 116 l16 -16" stroke="#D8483E" stroke-width="4" stroke-linecap="round"/><polygon points="136,96 148,94 146,106" fill="#D8483E"/>
     <g fill="#FFC93C" stroke="#3A2A1F" stroke-width="1.5"><path d="M30 104 l4 10 l10 4 l-10 4 l-4 10 l-4 -10 l-10 -4 l10 -4z"/><path d="M70 108 l3 7 l7 3 l-7 3 l-3 7 l-3 -7 l-7 -3 l7 -3z"/></g>
     <text x="96" y="122" font-family="Jua" font-size="40" fill="#D8483E">!</text>`,
    `<rect width="400" height="260" fill="#FFF3E0"/><rect x="0" y="210" width="400" height="50" fill="#C9B79C"/><path d="M0 235 h400" stroke="#fff" stroke-width="5" stroke-dasharray="26 18"/>
     <path d="M40 120 h-26 M44 140 h-34 M40 160 h-26 M150 120 h-20 M152 140 h-28" stroke="#3A2A1F" stroke-width="3" stroke-linecap="round"/>
     ${ck(46,96,1.0)}${ck(164,96,1.0)}
     <g transform="translate(46 96)" stroke="#3A2A1F" stroke-width="2.5"><ellipse cx="96" cy="34" rx="8" ry="20" fill="#FFD84D" stroke-width="3" transform="rotate(35 96 34)"/><ellipse cx="50" cy="68" rx="7" ry="7" fill="#D8483E"/><polygon points="42,56 58,56 50,64" fill="#FF9F43" stroke-linejoin="round"/></g>
     <g transform="translate(164 96)" stroke="#3A2A1F" stroke-width="2.5"><ellipse cx="50" cy="68" rx="7" ry="7" fill="#D8483E"/><polygon points="42,56 58,56 50,64" fill="#FF9F43" stroke-linejoin="round"/></g>
     <path d="M276 140 h56 v-20 l40 34 l-40 34 v-20 h-56z" fill="#2FA88A" stroke="#3A2A1F" stroke-width="3"/>
     <path d="M354 40 V110" stroke="#3A2A1F" stroke-width="4"/><path d="M354 42 l34 12 l-34 12z" fill="#D8483E" stroke="#3A2A1F" stroke-width="2.5"/>
     <polygon points="96,86 112,86 104,100" fill="#fff" stroke="#3A2A1F" stroke-width="2.5"/><rect x="70" y="18" width="70" height="70" rx="18" fill="#fff" stroke="#3A2A1F" stroke-width="2.5"/>
     <text x="105" y="76" text-anchor="middle" font-family="Jua" font-size="56" fill="#D8483E">!</text>`,
    `<rect width="400" height="260" fill="#FFEFF3"/><rect x="0" y="222" width="400" height="38" fill="#F7D6DE"/>
     ${ck(36,96,1.15)}
     <g transform="translate(36 96) scale(1.15)" stroke="#3A2A1F" stroke-width="3" fill="none" stroke-linecap="round"><ellipse cx="2" cy="44" rx="8" ry="18" fill="#FFD84D" transform="rotate(-40 2 44)"/><ellipse cx="98" cy="44" rx="8" ry="18" fill="#FFD84D" transform="rotate(40 98 44)"/><path d="M24 40 L39 34 M76 40 L61 34"/><path d="M31 58 q-5 10 0 14 q5 -4 0 -14z M69 58 q-5 10 0 14 q5 -4 0 -14z" fill="#7FB3E8" stroke-width="2"/><path d="M42 72 q8 -6 16 0" stroke-width="2.5"/></g>
     <g transform="translate(150 214) rotate(30)"><polygon points="0,0 24,0 12,30" fill="#E8B16A" stroke="#3A2A1F" stroke-width="2.5"/></g><ellipse cx="164" cy="220" rx="20" ry="9" fill="#FFC2CE" stroke="#3A2A1F" stroke-width="2.5"/>
     ${ck(262,108,0.95)}
     <g transform="translate(262 108) scale(0.95)" stroke="#3A2A1F" stroke-width="3"><ellipse cx="2" cy="44" rx="8" ry="18" fill="#FFD84D" transform="rotate(-40 2 44)"/><ellipse cx="98" cy="44" rx="8" ry="18" fill="#FFD84D" transform="rotate(40 98 44)"/></g>
     <path d="M240 160 h-24 M244 140 h-20" stroke="#3A2A1F" stroke-width="3" stroke-linecap="round"/>
     <polygon points="110,86 124,86 112,100" fill="#fff" stroke="#3A2A1F" stroke-width="2.5"/><rect x="74" y="14" width="86" height="74" rx="18" fill="#fff" stroke="#3A2A1F" stroke-width="2.5"/>
     <path d="M117 76 C80 54 96 26 117 42 C138 26 154 54 117 76z" fill="#D8483E" stroke="#3A2A1F" stroke-width="2.5"/>`,
    `<rect width="400" height="260" fill="#EFEDF7"/><rect x="0" y="214" width="400" height="46" fill="#D9D3E8"/>
     <rect x="60" y="176" width="190" height="16" rx="5" fill="#C99A62" stroke="#3A2A1F" stroke-width="3"/><path d="M76 192 v30 M234 192 v30" stroke="#3A2A1F" stroke-width="5"/>
     ${ck(96,84,1.1)}
     <g transform="translate(96 84) scale(1.1)" stroke="#3A2A1F" stroke-width="2.5"><rect x="28" y="42" width="13" height="9" fill="#FFD84D" stroke="none"/><rect x="59" y="42" width="13" height="9" fill="#FFD84D" stroke="none"/><path d="M28 50 h13 M59 50 h13" stroke-width="3"/><path d="M20 26 L50 4 L80 26 M50 4 V40 M30 20 Q50 30 70 20 M40 12 Q50 18 60 12" fill="none" stroke="#6E6585" stroke-width="2"/><path d="M90 24 q-6 10 0 14 q6 -4 0 -14z" fill="#7FB3E8" stroke-width="2"/></g>
     <g transform="translate(318 70)"><circle r="46" fill="#fff" stroke="#3A2A1F" stroke-width="3"/><path d="M0 0 V-32 M0 0 L22 10" stroke="#3A2A1F" stroke-width="4" stroke-linecap="round"/><circle r="4" fill="#3A2A1F"/><path d="M-52 -30 a60 60 0 0 1 30 -26 M52 30 a60 60 0 0 1 -30 26" stroke="#D8483E" stroke-width="3" fill="none"/></g>
     <g transform="translate(300 146)"><path d="M0 0 h40 M0 70 h40" stroke="#C99A62" stroke-width="7" stroke-linecap="round"/><path d="M4 4 Q4 30 20 35 Q36 30 36 4z M4 66 Q4 40 20 35 Q36 40 36 66z" fill="#fff" stroke="#3A2A1F" stroke-width="2.5"/><path d="M12 12 Q20 30 28 12z M8 64 Q20 50 32 64z" fill="#FFC93C"/></g>
     <polygon points="80,84 96,94 82,100" fill="#fff" stroke="#3A2A1F" stroke-width="2.5"/><rect x="18" y="26" width="76" height="60" rx="16" fill="#fff" stroke="#3A2A1F" stroke-width="2.5"/>
     <g fill="#3A2A1F"><circle cx="38" cy="56" r="4.5"/><circle cx="56" cy="56" r="4.5"/><circle cx="74" cy="56" r="4.5"/></g>`,
  ];
  NK_PICS[3] = [
    `<rect width="400" height="260" fill="#FFF8E6"/><rect x="0" y="226" width="400" height="34" fill="#E9D6B8"/>
     <rect x="214" y="130" width="176" height="44" rx="14" fill="#2FA88A" stroke="#3A2A1F" stroke-width="3"/><rect x="204" y="164" width="196" height="54" rx="14" fill="#2FA88A" stroke="#3A2A1F" stroke-width="3"/><path d="M222 218 v10 M380 218 v10" stroke="#3A2A1F" stroke-width="5"/>
     ${ck(256,96,1.0)}
     <g transform="translate(256 96)" stroke="#3A2A1F" stroke-width="3"><rect x="28" y="42" width="13" height="9" fill="#FFD84D" stroke="none"/><rect x="59" y="42" width="13" height="9" fill="#FFD84D" stroke="none"/><path d="M28 50 h13 M59 50 h13"/><ellipse cx="102" cy="52" rx="7" ry="16" fill="#FFD84D" transform="rotate(-30 102 52)"/></g>
     ${ck(14,84,1.2)}
     <g transform="translate(14 84) scale(1.2)" stroke="#3A2A1F" stroke-width="2.5"><path d="M50 12 l-18 -10 v20z M50 12 l18 -10 v20z" fill="#D8483E"/><circle cx="50" cy="12" r="5" fill="#D8483E"/><path d="M26 38 L39 41 M74 38 L61 41" stroke-width="3" stroke-linecap="round"/><ellipse cx="104" cy="62" rx="18" ry="7" fill="#FFD84D" stroke-width="3" transform="rotate(-10 104 62)"/></g>
     <g transform="translate(150 196) rotate(-6)"><rect width="56" height="30" rx="3" fill="#4FA3E0" stroke="#3A2A1F" stroke-width="3"/><path d="M28 0 v30" stroke="#3A2A1F" stroke-width="2.5"/></g>
     <polygon points="120,88 136,88 118,102" fill="#fff" stroke="#3A2A1F" stroke-width="2.5"/><rect x="104" y="16" width="90" height="74" rx="16" fill="#fff" stroke="#3A2A1F" stroke-width="2.5"/>
     <rect x="120" y="32" width="38" height="46" rx="4" fill="#4FA3E0" stroke="#3A2A1F" stroke-width="2.5"/><path d="M128 44 h22 M128 54 h22" stroke="#fff" stroke-width="3"/><g transform="translate(166 28) rotate(25)"><rect width="9" height="40" fill="#FFC93C" stroke="#3A2A1F" stroke-width="2"/><polygon points="0,40 9,40 4.5,50" fill="#FFF8E6" stroke="#3A2A1F" stroke-width="2"/></g>
     <polygon points="312,86 328,86 318,100" fill="#fff" stroke="#3A2A1F" stroke-width="2.5"/><rect x="290" y="12" width="96" height="76" rx="16" fill="#fff" stroke="#3A2A1F" stroke-width="2.5"/>
     <circle cx="328" cy="50" r="24" fill="#FFF8E6" stroke="#3A2A1F" stroke-width="2.5"/><path d="M328 50 V34 M328 50 L338 56" stroke="#3A2A1F" stroke-width="3" stroke-linecap="round"/><path d="M356 32 a30 30 0 0 1 8 30" stroke="#2FA88A" stroke-width="4" fill="none"/><polygon points="356,60 372,60 364,72" fill="#2FA88A"/>`,
    `<rect width="400" height="260" fill="#FFF0E8"/><rect x="0" y="216" width="400" height="44" fill="#F2D2C2"/>
     <g transform="translate(150 140)"><path d="M10 40 V22 Q14 6 34 6 h32 Q86 6 90 22 V40z" fill="#4FA3E0" stroke="#3A2A1F" stroke-width="3"/><rect x="0" y="34" width="100" height="22" rx="8" fill="#4FA3E0" stroke="#3A2A1F" stroke-width="3"/><rect x="34" y="12" width="32" height="20" rx="4" fill="#E3F2FD" stroke="#3A2A1F" stroke-width="2.5"/><circle cx="22" cy="58" r="11" fill="#3A2A1F"/><circle cx="78" cy="58" r="11" fill="#3A2A1F"/><path d="M50 44 l-8 -5 v10z M50 44 l8 -5 v10z" fill="#FFC2CE" stroke="#3A2A1F" stroke-width="1.5"/></g>
     ${ck(14,92,1.05)}${ck(276,92,1.05)}
     <g transform="translate(14 92) scale(1.05)" stroke="#3A2A1F" stroke-width="3" stroke-linecap="round"><path d="M50 12 l-14 -8 v16z M50 12 l14 -8 v16z" fill="#FFC2CE" stroke-width="2"/><path d="M24 35 L39 42 M76 35 L61 42" fill="none"/><ellipse cx="112" cy="72" rx="24" ry="8" fill="#FFD84D"/><ellipse cx="50" cy="68" rx="7" ry="7" fill="#D8483E" stroke-width="2.5"/><polygon points="42,56 58,56 50,64" fill="#FF9F43" stroke-width="2.5" stroke-linejoin="round"/></g>
     <g transform="translate(276 92) scale(1.05)" stroke="#3A2A1F" stroke-width="3"><ellipse cx="-12" cy="72" rx="24" ry="8" fill="#FFD84D"/><path d="M90 24 q-6 10 0 14 q6 -4 0 -14z" fill="#7FB3E8" stroke-width="2"/></g>
     <path d="M118 120 l-10 -10 M128 112 l-4 -14 M282 120 l10 -10 M272 112 l4 -14" stroke="#D8483E" stroke-width="3.5" stroke-linecap="round"/>
     <polygon points="62,88 78,88 70,102" fill="#fff" stroke="#3A2A1F" stroke-width="2.5"/><rect x="30" y="16" width="82" height="74" rx="18" fill="#fff" stroke="#3A2A1F" stroke-width="2.5"/>
     <text x="71" y="80" text-anchor="middle" font-family="Jua" font-size="62" fill="#D8483E">!</text>`,
    `<rect width="400" height="260" fill="#F2FBEF"/><rect x="0" y="222" width="400" height="38" fill="#CFE9C4"/>
     ${ck(30,112,1.1)}
     <g transform="translate(30 112) scale(1.1)" stroke="#3A2A1F" stroke-width="3" stroke-linecap="round"><rect x="28" y="42" width="13" height="9" fill="#FFD84D" stroke="none"/><rect x="59" y="42" width="13" height="9" fill="#FFD84D" stroke="none"/><path d="M28 50 h13 M59 50 h13"/><path d="M27 38 h13 M60 38 h13" stroke-width="2.5"/></g>
     <g fill="#fff" stroke="#3A2A1F" stroke-width="2.5"><circle cx="150" cy="112" r="7"/><circle cx="172" cy="90" r="11"/><path d="M200 26 h160 a22 22 0 0 1 22 22 v70 a22 22 0 0 1 -22 22 h-160 a22 22 0 0 1 -22 -22 v-70 a22 22 0 0 1 22 -22z"/></g>
     <path d="M222 66 h116 a22 22 0 0 1 22 22 v6 a22 22 0 0 1 -22 22 h-14 l-12 -12 h-66 l-12 12 h-14 a22 22 0 0 1 -22 -22 v-6 a22 22 0 0 1 22 -22z" fill="#7FB3E8" stroke="#3A2A1F" stroke-width="3"/>
     <path d="M226 84 h20 M236 74 v20" stroke="#3A2A1F" stroke-width="7" stroke-linecap="round"/><circle cx="322" cy="78" r="6" fill="#D8483E" stroke="#3A2A1F" stroke-width="2"/><circle cx="338" cy="90" r="6" fill="#2FA88A" stroke="#3A2A1F" stroke-width="2"/><circle cx="306" cy="90" r="6" fill="#FFC93C" stroke="#3A2A1F" stroke-width="2"/>
     <path d="M280 56 C262 42 270 30 280 38 C290 30 298 42 280 56z" fill="#D8483E" stroke="#3A2A1F" stroke-width="2"/>
     <g fill="#FFC93C" stroke="#3A2A1F" stroke-width="1.5"><path d="M228 42 l3 7 l7 3 l-7 3 l-3 7 l-3 -7 l-7 -3 l7 -3z"/><path d="M340 38 l3 7 l7 3 l-7 3 l-3 7 l-3 -7 l-7 -3 l7 -3z"/></g>`,
    `<rect width="400" height="260" fill="#FFF8EC"/><rect x="0" y="222" width="400" height="38" fill="#EAD9BE"/>
     <g transform="translate(16 0)"><ellipse cx="318" cy="196" rx="50" ry="30" fill="#C99A62" stroke="#3A2A1F" stroke-width="3"/><path d="M362 184 q14 -8 12 -22" stroke="#3A2A1F" stroke-width="4" fill="none" stroke-linecap="round"/>
     <circle cx="256" cy="172" r="34" fill="#E2B988" stroke="#3A2A1F" stroke-width="3"/><path d="M226 152 q-18 10 -12 38 q14 -4 18 -22z M286 152 q18 10 12 38 q-14 -4 -18 -22z" fill="#8A5A3B" stroke="#3A2A1F" stroke-width="2.5"/>
     <path d="M236 166 l10 6 l-10 6 M276 166 l-10 6 l10 6" stroke="#3A2A1F" stroke-width="3" fill="none" stroke-linecap="round"/><ellipse cx="256" cy="186" rx="7" ry="5" fill="#3A2A1F"/><path d="M232 182 q-4 10 0 14 q4 -4 0 -14z" fill="#7FB3E8" stroke="#3A2A1F" stroke-width="1.5"/></g>
     ${ck(146,96,1.0)}
     <g transform="translate(146 96)" stroke="#3A2A1F" stroke-width="3" stroke-linecap="round"><path d="M26 36 L39 42 M74 36 L61 42" fill="none"/><ellipse cx="114" cy="48" rx="24" ry="8" fill="#FFD84D" transform="rotate(25 114 48)"/></g>
     <path d="M262 118 l-6 -10 M280 112 l0 -12 M298 118 l6 -10 M320 150 l10 -4 M322 166 l12 0" stroke="#D8483E" stroke-width="3.5" fill="none" stroke-linecap="round"/>
     ${ck(10,116,1.05)}
     <g transform="translate(10 116) scale(1.05)" stroke="#3A2A1F" stroke-width="3" stroke-linecap="round"><path d="M24 40 L39 34 M76 40 L61 34" fill="none"/><ellipse cx="104" cy="44" rx="8" ry="18" fill="#FFD84D" transform="rotate(40 104 44)"/><path d="M92 22 q-6 10 0 14 q6 -4 0 -14z" fill="#7FB3E8" stroke-width="2"/></g>
     <polygon points="58,112 74,112 64,124" fill="#fff" stroke="#3A2A1F" stroke-width="2.5"/><rect x="14" y="20" width="118" height="94" rx="18" fill="#fff" stroke="#3A2A1F" stroke-width="2.5"/>
     <path d="M38 96 C46 60 76 38 104 34 C96 66 72 92 38 96z" fill="#FFC2CE" stroke="#3A2A1F" stroke-width="2.5"/><path d="M38 96 L94 44" stroke="#3A2A1F" stroke-width="2"/><path d="M112 78 C100 70 104 60 112 66 C120 60 124 70 112 78z" fill="#D8483E" stroke="#3A2A1F" stroke-width="2"/>`,
    `<rect width="400" height="260" fill="#EAF6FF"/><rect x="0" y="220" width="400" height="40" fill="#CFE4F5"/>
     ${ck(36,104,1.05)}
     <g transform="translate(36 104) scale(1.05)" stroke="#3A2A1F" stroke-width="3" stroke-linecap="round"><ellipse cx="34" cy="50" rx="6" ry="8" fill="#FFD84D" stroke="none"/><ellipse cx="66" cy="50" rx="6" ry="8" fill="#FFD84D" stroke="none"/><path d="M28 52 q6 -8 12 0 M60 52 q6 -8 12 0" fill="none"/><path d="M44 72 q6 5 12 0" fill="none" stroke-width="2.5"/><ellipse cx="108" cy="52" rx="20" ry="8" fill="#FFD84D" transform="rotate(-20 108 52)"/></g>
     ${ck(172,92,1.1)}
     <g transform="translate(172 92) scale(1.1)" stroke="#3A2A1F" stroke-width="3" stroke-linecap="round"><path d="M24 40 L39 34 M76 40 L61 34" fill="none"/><path d="M92 18 q-6 10 0 14 q6 -4 0 -14z M8 30 q-6 10 0 14 q6 -4 0 -14z M100 46 q-6 10 0 14 q6 -4 0 -14z" fill="#7FB3E8" stroke-width="2"/><path d="M42 74 l4 -4 l4 4 l4 -4 l4 4" fill="none" stroke-width="2.5"/></g>
     <path d="M162 122 q-6 8 0 16 q6 8 0 16 M302 122 q6 8 0 16 q-6 8 0 16" stroke="#4FA3E0" stroke-width="3.5" fill="none" stroke-linecap="round"/>
     <polygon points="96,102 112,102 100,116" fill="#fff" stroke="#3A2A1F" stroke-width="2.5"/><rect x="40" y="16" width="120" height="88" rx="18" fill="#fff" stroke="#3A2A1F" stroke-width="2.5"/>
     <path d="M70 58 h50 v18 a22 22 0 0 1 -22 22 h-6 a22 22 0 0 1 -22 -22z" fill="#2FA88A" stroke="#3A2A1F" stroke-width="2.5"/><path d="M120 64 a9 9 0 0 1 0 18" stroke="#3A2A1F" stroke-width="3" fill="none"/>
     <path d="M84 50 q-6 -8 0 -14 q6 -6 0 -12 M102 50 q-6 -8 0 -14 q6 -6 0 -12" stroke="#9DBCE0" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M134 42 q6 -6 12 0 q6 6 12 0" stroke="#4FA3E0" stroke-width="3" fill="none" stroke-linecap="round"/>`,
    `<rect width="400" height="260" fill="#F3F0FF"/><rect x="0" y="224" width="400" height="36" fill="#DCD5F2"/>
     ${ck(24,96,1.1)}
     <g transform="translate(24 96) scale(1.1)" stroke="#3A2A1F" stroke-width="3" stroke-linecap="round"><path d="M24 34 L39 38 M76 34 L61 38" fill="none"/><ellipse cx="104" cy="50" rx="22" ry="8" fill="#FFD84D" transform="rotate(-15 104 50)"/><ellipse cx="50" cy="68" rx="7" ry="8" fill="#D8483E" stroke-width="2.5"/><polygon points="42,56 58,56 50,64" fill="#FF9F43" stroke-width="2.5" stroke-linejoin="round"/></g>
     <g transform="translate(276 44)"><rect x="4" y="0" width="44" height="34" rx="6" fill="#B8C4D6" stroke="#3A2A1F" stroke-width="2.5"/><circle cx="18" cy="16" r="4" fill="#3A2A1F"/><circle cx="34" cy="16" r="4" fill="#3A2A1F"/><path d="M26 0 v-10" stroke="#3A2A1F" stroke-width="2.5"/><circle cx="26" cy="-12" r="4" fill="#D8483E" stroke="#3A2A1F" stroke-width="2"/><rect x="0" y="36" width="52" height="38" rx="6" fill="#B8C4D6" stroke="#3A2A1F" stroke-width="2.5"/><path d="M14 40 l8 12 l-6 8 l8 10" stroke="#3A2A1F" stroke-width="2.5" fill="none"/></g>
     ${ck(262,140,0.75)}
     <g transform="translate(262 140) scale(0.75)" stroke="#3A2A1F" stroke-width="3.5"><ellipse cx="8" cy="22" rx="9" ry="22" fill="#FFD84D" transform="rotate(25 8 22)"/><ellipse cx="92" cy="22" rx="9" ry="22" fill="#FFD84D" transform="rotate(-25 92 22)"/><path d="M24 36 L39 42 M76 36 L61 42" fill="none" stroke-linecap="round"/></g>
     <path d="M266 40 l-14 -10 M260 64 l-18 0 M338 40 l14 -10 M344 64 l18 0" stroke="#D8483E" stroke-width="3.5" stroke-linecap="round"/>
     <g transform="translate(350 202) rotate(30)"><rect width="10" height="26" rx="3" fill="#B8C4D6" stroke="#3A2A1F" stroke-width="2.5"/></g><circle cx="230" cy="214" r="5" fill="#B8C4D6" stroke="#3A2A1F" stroke-width="2"/><path d="M372 160 l6 -6 M378 172 l8 0" stroke="#3A2A1F" stroke-width="2.5" stroke-linecap="round"/>
     <polygon points="74,94 90,94 80,108" fill="#fff" stroke="#3A2A1F" stroke-width="2.5"/><rect x="30" y="16" width="110" height="80" rx="18" fill="#fff" stroke="#3A2A1F" stroke-width="2.5"/>
     <path d="M60 36 l50 44 M110 36 l-50 44" stroke="#D8483E" stroke-width="10" stroke-linecap="round"/>`,
    `<rect width="400" height="260" fill="#FFFBEA"/><rect x="0" y="228" width="400" height="32" fill="#F5E6B8"/>
     <ellipse cx="200" cy="236" rx="46" ry="8" fill="#E2CF94"/>
     <g><rect x="40" y="30" width="10" height="16" fill="#D8483E" transform="rotate(20 45 38)"/><rect x="340" y="40" width="10" height="16" fill="#2FA88A" transform="rotate(-25 345 48)"/><rect x="90" y="150" width="10" height="16" fill="#4FA3E0" transform="rotate(40 95 158)"/><rect x="300" y="160" width="10" height="16" fill="#D8483E" transform="rotate(10 305 168)"/><circle cx="130" cy="30" r="6" fill="#FFC93C"/><circle cx="270" cy="24" r="6" fill="#4FA3E0"/><circle cx="360" cy="120" r="6" fill="#FFC93C"/><circle cx="40" cy="110" r="6" fill="#2FA88A"/></g>
     <g stroke="#3A2A1F" stroke-width="2.5"><path d="M60 74 v60" fill="none" stroke-width="2"/><ellipse cx="60" cy="56" rx="20" ry="24" fill="#FFC2CE"/><path d="M340 84 v60" fill="none" stroke-width="2"/><ellipse cx="340" cy="66" rx="20" ry="24" fill="#7FB3E8"/></g>
     ${ck(140,58,1.2)}
     <g transform="translate(140 58) scale(1.2)" stroke="#3A2A1F" stroke-width="3" stroke-linecap="round"><ellipse cx="4" cy="26" rx="8" ry="20" fill="#FFD84D" transform="rotate(30 4 26)"/><ellipse cx="96" cy="26" rx="8" ry="20" fill="#FFD84D" transform="rotate(-30 96 26)"/><ellipse cx="34" cy="50" rx="6" ry="8" fill="#FFD84D" stroke="none"/><ellipse cx="66" cy="50" rx="6" ry="8" fill="#FFD84D" stroke="none"/><path d="M28 52 q6 -8 12 0 M60 52 q6 -8 12 0" fill="none"/><ellipse cx="50" cy="70" rx="8" ry="9" fill="#D8483E" stroke-width="2.5"/><polygon points="42,56 58,56 50,64" fill="#FF9F43" stroke-width="2.5" stroke-linejoin="round"/></g>
     <path d="M170 196 l-6 14 M200 200 v16 M230 196 l6 14" stroke="#3A2A1F" stroke-width="3" stroke-linecap="round"/>
     <g fill="#FFC93C" stroke="#3A2A1F" stroke-width="1.5"><path d="M120 40 l4 10 l10 4 l-10 4 l-4 10 l-4 -10 l-10 -4 l10 -4z"/><path d="M286 50 l4 10 l10 4 l-10 4 l-4 10 l-4 -10 l-10 -4 l10 -4z"/></g>`,
  ];
  NK_PICS[4] = [
    `<rect width="400" height="260" fill="#FFF3E6"/><rect x="0" y="200" width="400" height="60" fill="#C99A62"/>
     <path d="M26 150 h92 v40 a16 16 0 0 1 -16 16 h-60 a16 16 0 0 1 -16 -16z" fill="#D8483E" stroke="#3A2A1F" stroke-width="3"/><rect x="18" y="142" width="108" height="14" rx="7" fill="#D8483E" stroke="#3A2A1F" stroke-width="3"/>
     <path d="M52 132 q-8 -10 0 -20 q8 -10 0 -20 M90 132 q-8 -10 0 -20 q8 -10 0 -20" stroke="#CDB3AB" stroke-width="3" fill="none" stroke-linecap="round"/>
     ${ck(140,88,1.15)}
     <g transform="translate(140 88) scale(1.15)" stroke="#3A2A1F" stroke-width="2.5"><circle cx="36" cy="47" r="2" fill="#fff" stroke="none"/><circle cx="68" cy="47" r="2" fill="#fff" stroke="none"/><ellipse cx="50" cy="68" rx="7" ry="7" fill="#D8483E"/><polygon points="42,56 58,56 50,64" fill="#FF9F43" stroke-linejoin="round"/><ellipse cx="104" cy="50" rx="20" ry="8" fill="#FFD84D" stroke-width="3" transform="rotate(-30 104 50)"/></g>
     <g transform="translate(262 128) rotate(-18)"><path d="M0 0 h60 a30 26 0 0 1 -60 0z" fill="#7FB3E8" stroke="#3A2A1F" stroke-width="3"/><path d="M2 6 h56" stroke="#4FA3E0" stroke-width="4"/></g>
     <polygon points="306,84 322,84 312,98" fill="#fff" stroke="#3A2A1F" stroke-width="2.5"/><rect x="270" y="10" width="116" height="76" rx="16" fill="#fff" stroke="#3A2A1F" stroke-width="2.5"/>
     <path d="M284 48 h50 a25 22 0 0 1 -50 0z" fill="#7FB3E8" stroke="#3A2A1F" stroke-width="2.5"/><path d="M286 48 q4 -18 22 -20 q18 2 22 20z" fill="#fff" stroke="#3A2A1F" stroke-width="2.5"/>
     <path d="M352 48 h22 M363 37 v22" stroke="#2FA88A" stroke-width="7" stroke-linecap="round"/>`,
    `<rect width="400" height="260" fill="#F5F0FF"/><rect x="0" y="224" width="400" height="36" fill="#DCD5F2"/>
     ${ck(30,116,1.0)}${ck(270,116,1.0)}
     <g stroke="#3A2A1F" stroke-width="3" fill="none" stroke-linecap="round"><g transform="translate(30 116)"><ellipse cx="34" cy="50" rx="6" ry="8" fill="#FFD84D" stroke="none"/><ellipse cx="66" cy="50" rx="6" ry="8" fill="#FFD84D" stroke="none"/><path d="M28 52 q6 -8 12 0 M60 52 q6 -8 12 0"/></g><g transform="translate(270 116)"><ellipse cx="34" cy="50" rx="6" ry="8" fill="#FFD84D" stroke="none"/><ellipse cx="66" cy="50" rx="6" ry="8" fill="#FFD84D" stroke="none"/><path d="M28 52 q6 -8 12 0 M60 52 q6 -8 12 0"/></g></g>
     <path d="M150 150 h100" stroke="#D8483E" stroke-width="4"/><polygon points="252,142 266,150 252,158" fill="#D8483E"/><path d="M250 186 h-100" stroke="#2FA88A" stroke-width="4"/><polygon points="148,178 134,186 148,194" fill="#2FA88A"/>
     <polygon points="74,104 90,104 80,118" fill="#fff" stroke="#3A2A1F" stroke-width="2.5"/><rect x="24" y="18" width="112" height="88" rx="18" fill="#fff" stroke="#3A2A1F" stroke-width="2.5"/>
     <path d="M80 94 C38 66 58 30 80 50 C102 30 122 66 80 94z" fill="#D8483E" stroke="#3A2A1F" stroke-width="2.5"/>
     <polygon points="310,104 326,104 318,118" fill="#fff" stroke="#3A2A1F" stroke-width="2.5"/><rect x="264" y="18" width="112" height="88" rx="18" fill="#fff" stroke="#3A2A1F" stroke-width="2.5"/>
     <path d="M320 94 C278 66 298 30 320 50 C342 30 362 66 320 94z" fill="#D8483E" stroke="#3A2A1F" stroke-width="2.5"/>
     <g fill="#FFC93C" stroke="#3A2A1F" stroke-width="1.5"><path d="M196 60 l4 10 l10 4 l-10 4 l-4 10 l-4 -10 l-10 -4 l10 -4z"/></g>`,
    `<rect width="400" height="260" fill="#EFF8F2"/><rect x="0" y="226" width="400" height="34" fill="#CDE6D5"/>
     <g stroke="#3A2A1F" stroke-width="3"><rect x="236" y="70" width="90" height="34" rx="4" fill="#C99A62"/><rect x="244" y="40" width="74" height="32" rx="4" fill="#E2B988"/><rect x="252" y="10" width="58" height="32" rx="4" fill="#C99A62"/><path d="M262 87 h40 M268 56 h28 M272 26 h22" stroke-width="2.5"/></g>
     ${ck(224,104,1.15)}
     <g transform="translate(224 104) scale(1.15)" stroke="#3A2A1F" stroke-width="3" stroke-linecap="round"><ellipse cx="8" cy="20" rx="8" ry="20" fill="#FFD84D" transform="rotate(20 8 20)"/><ellipse cx="92" cy="20" rx="8" ry="20" fill="#FFD84D" transform="rotate(-20 92 20)"/><path d="M50 14 l-14 -8 v16z M50 14 l14 -8 v16z" fill="#D8483E" stroke-width="2"/><path d="M24 40 L39 34 M76 40 L61 34" fill="none"/><path d="M98 50 q-6 10 0 14 q6 -4 0 -14z M4 56 q-6 10 0 14 q6 -4 0 -14z" fill="#7FB3E8" stroke-width="2"/></g>
     <path d="M210 150 q-6 8 0 16 M352 150 q6 8 0 16" stroke="#3A2A1F" stroke-width="3" fill="none" stroke-linecap="round"/>
     ${ck(36,128,0.95)}
     <g transform="translate(36 128) scale(0.95)" stroke="#3A2A1F" stroke-width="3"><circle cx="36" cy="47" r="2" fill="#fff" stroke="none"/><circle cx="68" cy="47" r="2" fill="#fff" stroke="none"/><ellipse cx="110" cy="56" rx="22" ry="8" fill="#FFD84D" transform="rotate(-15 110 56)"/></g>
     <path d="M160 170 q14 -10 26 -4" stroke="#2FA88A" stroke-width="4" fill="none" stroke-linecap="round"/>
     <polygon points="76,118 92,118 82,132" fill="#fff" stroke="#3A2A1F" stroke-width="2.5"/><rect x="26" y="30" width="110" height="90" rx="18" fill="#fff" stroke="#3A2A1F" stroke-width="2.5"/>
     <path d="M66 100 C42 84 52 62 66 74 C80 62 90 84 66 100z" fill="#FFC2CE" stroke="#3A2A1F" stroke-width="2"/><text x="108" y="102" text-anchor="middle" font-family="Jua" font-size="62" fill="#2FA88A">?</text>`,
    `<rect width="400" height="260" fill="#FFFBEF"/><rect x="0" y="224" width="400" height="36" fill="#EFE3C4"/>
     ${ck(30,116,1.0)}
     ${ck(236,112,1.05)}
     <g transform="translate(236 112) scale(1.05)" stroke="#3A2A1F" stroke-width="3" stroke-linecap="round"><rect x="28" y="42" width="13" height="9" fill="#FFD84D" stroke="none"/><rect x="59" y="42" width="13" height="9" fill="#FFD84D" stroke="none"/><path d="M28 50 h13 M59 50 h13"/><ellipse cx="-8" cy="50" rx="20" ry="8" fill="#FFD84D" transform="rotate(25 -8 50)"/><ellipse cx="108" cy="50" rx="20" ry="8" fill="#FFD84D" transform="rotate(-25 108 50)"/><path d="M-26 30 q4 -8 10 -6 M126 30 q-4 -8 -10 -6" fill="none" stroke-width="2.5"/></g>
     <polygon points="76,104 92,104 82,118" fill="#fff" stroke="#3A2A1F" stroke-width="2.5"/><rect x="30" y="20" width="96" height="86" rx="18" fill="#fff" stroke="#3A2A1F" stroke-width="2.5"/>
     <text x="78" y="92" text-anchor="middle" font-family="Jua" font-size="70" fill="#4FA3E0">?</text>
     <polygon points="282,94 298,94 288,108" fill="#fff" stroke="#3A2A1F" stroke-width="2.5"/><rect x="246" y="34" width="100" height="62" rx="16" fill="#fff" stroke="#3A2A1F" stroke-width="2.5"/>
     <g fill="#3A2A1F"><circle cx="274" cy="65" r="5"/><circle cx="296" cy="65" r="5"/><circle cx="318" cy="65" r="5"/></g>`,
    `<rect width="400" height="260" fill="#EAF6EA"/><rect x="0" y="170" width="400" height="90" fill="#E07A5F"/><path d="M0 214 h400" stroke="#fff" stroke-width="4" stroke-dasharray="22 14"/><path d="M14 170 V260" stroke="#fff" stroke-width="6"/>
     <g transform="translate(344 104)"><path d="M0 0 V110" stroke="#3A2A1F" stroke-width="4"/><rect x="2" y="2" width="44" height="32" fill="#fff" stroke="#3A2A1F" stroke-width="2.5"/><g fill="#3A2A1F"><rect x="2" y="2" width="11" height="8"/><rect x="24" y="2" width="11" height="8"/><rect x="13" y="10" width="11" height="8"/><rect x="35" y="10" width="11" height="8"/><rect x="2" y="18" width="11" height="8"/><rect x="24" y="18" width="11" height="8"/><rect x="13" y="26" width="11" height="8"/><rect x="35" y="26" width="11" height="8"/></g></g>
     ${ck(30,96,1.0)}${ck(176,96,1.0)}
     <g stroke="#3A2A1F" stroke-width="3" fill="none" stroke-linecap="round"><g transform="translate(30 96)"><path d="M24 35 L39 42 M76 35 L61 42"/><ellipse cx="108" cy="56" rx="20" ry="8" fill="#FFD84D" transform="rotate(-20 108 56)"/></g><g transform="translate(176 96)"><path d="M24 35 L39 42 M76 35 L61 42"/><ellipse cx="108" cy="56" rx="20" ry="8" fill="#FFD84D" transform="rotate(-20 108 56)"/></g></g>
     <path d="M150 112 l-10 14 h12 l-10 16" stroke="#FFC93C" stroke-width="5" fill="none" stroke-linejoin="round"/><path d="M300 132 h26" stroke="#D8483E" stroke-width="4"/><polygon points="326,124 338,132 326,140" fill="#D8483E"/>
     <polygon points="70,88 86,88 76,102" fill="#fff" stroke="#3A2A1F" stroke-width="2.5"/><rect x="26" y="14" width="96" height="76" rx="18" fill="#fff" stroke="#3A2A1F" stroke-width="2.5"/>
     <text x="62" y="76" text-anchor="middle" font-family="Jua" font-size="50" fill="#2FA88A">1</text><text x="96" y="76" text-anchor="middle" font-family="Jua" font-size="40" fill="#D8483E">?</text>`,
    `<rect width="400" height="260" fill="#EFFAF0"/><rect x="0" y="210" width="400" height="50" fill="#9ED9A0"/>
     <g fill="#FFC2CE" stroke="#3A2A1F" stroke-width="2"><circle cx="40" cy="226" r="5"/><circle cx="200" cy="240" r="5"/><circle cx="360" cy="228" r="5"/></g>
     ${ck(24,104,1.0)}
     <g transform="translate(24 104)" stroke="#3A2A1F" stroke-width="3" stroke-linecap="round"><path d="M24 35 L39 42 M76 35 L61 42" fill="none"/><ellipse cx="112" cy="46" rx="22" ry="8" fill="#FFD84D" transform="rotate(-15 112 46)"/><ellipse cx="112" cy="72" rx="22" ry="8" fill="#FFD84D" transform="rotate(10 112 72)"/><path d="M88 18 q-6 10 0 14 q6 -4 0 -14z" fill="#7FB3E8" stroke-width="2"/></g>
     <path d="M232 120 h-30 M236 142 h-38 M232 164 h-30" stroke="#3A2A1F" stroke-width="3" stroke-linecap="round"/>
     ${ck(250,96,1.05)}
     <g transform="translate(250 96) scale(1.05)" stroke="#3A2A1F" stroke-width="3" stroke-linecap="round"><ellipse cx="34" cy="50" rx="6" ry="8" fill="#FFD84D" stroke="none"/><ellipse cx="66" cy="50" rx="6" ry="8" fill="#FFD84D" stroke="none"/><path d="M28 52 q6 -8 12 0 M60 52 q6 -8 12 0" fill="none"/><ellipse cx="50" cy="69" rx="8" ry="8" fill="#D8483E" stroke-width="2.5"/><polygon points="42,56 58,56 50,64" fill="#FF9F43" stroke-width="2.5" stroke-linejoin="round"/><ellipse cx="96" cy="26" rx="8" ry="20" fill="#FFD84D" transform="rotate(-30 96 26)"/></g>
     <g fill="#FF9F43" stroke="#3A2A1F" stroke-width="2.5"><ellipse cx="292" cy="200" rx="10" ry="5" transform="rotate(-25 292 200)"/><ellipse cx="320" cy="196" rx="10" ry="5" transform="rotate(25 320 196)"/></g>
     <polygon points="292,86 308,86 300,100" fill="#fff" stroke="#3A2A1F" stroke-width="2.5"/><rect x="262" y="14" width="96" height="74" rx="18" fill="#fff" stroke="#3A2A1F" stroke-width="2.5"/>
     <text x="300" y="72" text-anchor="middle" font-family="Jua" font-size="50" fill="#D8483E">♪</text><path d="M322 50 q6 -6 12 0 q6 6 12 0" stroke="#4FA3E0" stroke-width="3" fill="none" stroke-linecap="round"/>`,
    `<rect width="400" height="260" fill="#FFF8F0"/><rect x="0" y="228" width="400" height="32" fill="#F2DCC8"/>
     <g><rect x="40" y="30" width="10" height="16" fill="#D8483E" transform="rotate(20 45 38)"/><rect x="370" y="210" width="10" height="16" fill="#2FA88A" transform="rotate(-25 375 218)"/><circle cx="160" cy="30" r="6" fill="#FFC93C"/><circle cx="20" cy="140" r="6" fill="#4FA3E0"/><circle cx="380" cy="30" r="6" fill="#FFC93C"/></g>
     ${ck(28,104,1.15)}
     <g transform="translate(28 104) scale(1.15)" stroke="#3A2A1F" stroke-width="3" stroke-linecap="round"><ellipse cx="34" cy="50" rx="6" ry="8" fill="#FFD84D" stroke="none"/><ellipse cx="66" cy="50" rx="6" ry="8" fill="#FFD84D" stroke="none"/><path d="M28 52 q6 -8 12 0 M60 52 q6 -8 12 0" fill="none"/><ellipse cx="50" cy="69" rx="8" ry="8" fill="#D8483E" stroke-width="2.5"/><polygon points="42,56 58,56 50,64" fill="#FF9F43" stroke-width="2.5" stroke-linejoin="round"/><ellipse cx="104" cy="42" rx="8" ry="20" fill="#FFD84D" transform="rotate(50 104 42)"/></g>
     <g transform="translate(196 26) rotate(6)"><rect width="150" height="190" rx="6" fill="#fff" stroke="#3A2A1F" stroke-width="3"/>
     <text x="75" y="62" text-anchor="middle" font-family="Jua" font-size="50" fill="#D8483E">100</text><path d="M30 72 h90 M34 80 h82" stroke="#D8483E" stroke-width="3"/>
     <g stroke="#CDB3AB" stroke-width="3"><path d="M44 106 h80 M44 134 h80 M44 162 h80"/></g>
     <path d="M18 106 l6 7 l12 -14 M18 134 l6 7 l12 -14 M18 162 l6 7 l12 -14" stroke="#D8483E" stroke-width="4" fill="none" stroke-linecap="round"/></g>
     <g fill="#FFC93C" stroke="#3A2A1F" stroke-width="1.5"><path d="M176 40 l4 10 l10 4 l-10 4 l-4 10 l-4 -10 l-10 -4 l10 -4z"/><path d="M366 110 l4 10 l10 4 l-10 4 l-4 10 l-4 -10 l-10 -4 l10 -4z"/><path d="M80 70 l3 7 l7 3 l-7 3 l-3 7 l-3 -7 l-7 -3 l7 -3z"/></g>`,
  ];
  NK_PICS[5] = [
    `<rect width="400" height="260" fill="#FFF0F5"/>
     <rect x="190" y="30" width="190" height="205" rx="8" fill="#C99A62" stroke="#3A2A1F" stroke-width="3"/><rect x="202" y="42" width="166" height="180" fill="#FFF8E6" stroke="#3A2A1F" stroke-width="2.5"/><rect x="202" y="128" width="166" height="9" fill="#C99A62" stroke="#3A2A1F" stroke-width="2.5"/>
     <circle cx="230" cy="109" r="18" fill="#D8483E" stroke="#3A2A1F" stroke-width="3"/><path d="M213 104 q17 8 34 0" stroke="#fff" stroke-width="3" fill="none"/>
     <rect x="264" y="84" width="34" height="44" rx="6" fill="#4FA3E0" stroke="#3A2A1F" stroke-width="3"/><circle cx="274" cy="98" r="4" fill="#fff"/><circle cx="288" cy="98" r="4" fill="#fff"/><path d="M281 84 v-10" stroke="#3A2A1F" stroke-width="3"/><circle cx="281" cy="72" r="4" fill="#FFC93C" stroke="#3A2A1F" stroke-width="2"/>
     <rect x="318" y="96" width="32" height="32" rx="4" fill="#2FA88A" stroke="#3A2A1F" stroke-width="3"/>
     <rect x="216" y="190" width="32" height="32" rx="4" fill="#FFC2CE" stroke="#3A2A1F" stroke-width="3"/>
     <polygon points="316,158 324,180 347,180 329,194 336,216 316,203 296,216 303,194 285,180 308,180" fill="#FFC93C" stroke="#3A2A1F" stroke-width="3" stroke-linejoin="round"/>
     <path d="M352 150 v14 M345 157 h14 M282 150 v10 M277 155 h10" stroke="#FFC93C" stroke-width="3.5" stroke-linecap="round"/>
     ${ck(30,110,1.1)}
     <g transform="translate(30 110) scale(1.1)"><circle cx="36" cy="47" r="2" fill="#fff"/><circle cx="68" cy="47" r="2" fill="#fff"/><ellipse cx="100" cy="52" rx="16" ry="8" fill="#FFD84D" stroke="#3A2A1F" stroke-width="3" transform="rotate(15 100 52)"/></g>
     <path d="M160 175 Q230 210 280 196" stroke="#D8483E" stroke-width="4" fill="none" stroke-dasharray="8 6"/><polygon points="282,188 292,197 279,204" fill="#D8483E"/>
     <path d="M40 18 h100 a14 14 0 0 1 14 14 v32 a14 14 0 0 1 -14 14 h-46 l-12 16 l-2 -16 h-40 a14 14 0 0 1 -14 -14 v-32 a14 14 0 0 1 14 -14z" fill="#fff" stroke="#3A2A1F" stroke-width="2.5"/>
     <polygon points="72,30 77,43 91,43 80,51 84,64 72,56 60,64 64,51 53,43 67,43" fill="#FFC93C" stroke="#3A2A1F" stroke-width="2" stroke-linejoin="round"/><text x="122" y="64" text-anchor="middle" font-family="Jua" font-size="40" fill="#D8483E">!</text>`,
    `<rect width="400" height="260" fill="#EAF6FF"/><rect x="20" y="198" width="360" height="50" rx="14" fill="#C99A62" stroke="#3A2A1F" stroke-width="3"/>
     <g stroke="#3A2A1F" stroke-width="2"><rect x="130" y="208" width="24" height="24" fill="#FFC93C"/><rect x="154" y="208" width="24" height="24" fill="#D8483E"/><rect x="178" y="208" width="24" height="24" fill="#FFC93C"/><rect x="202" y="208" width="24" height="24" fill="#2FA88A"/><rect x="226" y="208" width="24" height="24" fill="#FFC93C"/><rect x="250" y="208" width="24" height="24" fill="#4FA3E0"/></g>
     ${ck(30,92,1.1)}${ck(275,100,0.98)}
     <g transform="translate(30 92) scale(1.1)"><ellipse cx="98" cy="22" rx="9" ry="18" fill="#FFD84D" stroke="#3A2A1F" stroke-width="3" transform="rotate(25 98 22)"/><path d="M42 72 q8 7 16 0" stroke="#3A2A1F" stroke-width="2.5" fill="none"/></g>
     <g transform="translate(130 18) rotate(-12)"><rect width="34" height="34" rx="7" fill="#fff" stroke="#3A2A1F" stroke-width="3"/><circle cx="17" cy="17" r="5" fill="#D8483E"/></g>
     <path d="M118 30 l-10 -8 M124 16 l-4 -12" stroke="#FFC93C" stroke-width="4" stroke-linecap="round"/>
     <path d="M190 22 h70 a12 12 0 0 1 12 12 v36 a12 12 0 0 1 -12 12 h-48 l-18 14 l4 -14 h-8 a12 12 0 0 1 -12 -12 v-36 a12 12 0 0 1 12 -12z" fill="#fff" stroke="#3A2A1F" stroke-width="2.5"/><text x="226" y="74" text-anchor="middle" font-family="Jua" font-size="50" fill="#D8483E">1</text>
     <path d="M330 92 q4 8 0 12 q-4 -4 0 -12z" fill="#7FB3E8" stroke="#3A2A1F" stroke-width="1.5"/>`,
    `<rect width="400" height="260" fill="#FFF6E0"/><rect y="215" width="400" height="45" fill="#BFE3B4"/>
     ${ck(20,118,1.0)}${ck(240,96,1.15)}
     <path d="M30 12 h140 a14 14 0 0 1 14 14 v56 a14 14 0 0 1 -14 14 h-80 l-16 22 l-2 -22 h-42 a14 14 0 0 1 -14 -14 v-56 a14 14 0 0 1 14 -14z" fill="#fff" stroke="#3A2A1F" stroke-width="2.5"/>
     <path d="M44 80 q0 -14 16 -12 q6 -12 20 -6 q14 -4 16 10 q12 2 8 12z" fill="#E8F1FB" stroke="#9DBCE0" stroke-width="2"/>
     <ellipse cx="104" cy="54" rx="13" ry="16" fill="#fff" stroke="#3A2A1F" stroke-width="2.5" transform="rotate(-30 104 54)"/>
     <circle cx="120" cy="60" r="26" fill="#FFC2CE" stroke="#3A2A1F" stroke-width="3"/><ellipse cx="140" cy="64" rx="9" ry="7" fill="#F49AB0" stroke="#3A2A1F" stroke-width="2.5"/><circle cx="138" cy="63" r="1.8" fill="#3A2A1F"/><circle cx="143" cy="63" r="1.8" fill="#3A2A1F"/><circle cx="126" cy="52" r="3" fill="#3A2A1F"/>
     <ellipse cx="116" cy="40" rx="12" ry="15" fill="#fff" stroke="#3A2A1F" stroke-width="2.5" transform="rotate(25 116 40)"/>
     <g transform="translate(240 96) scale(1.15)"><circle cx="34" cy="50" r="9" fill="#fff" stroke="#3A2A1F" stroke-width="2"/><circle cx="66" cy="50" r="9" fill="#fff" stroke="#3A2A1F" stroke-width="2"/><circle cx="34" cy="51" r="4.5" fill="#3A2A1F"/><circle cx="66" cy="51" r="4.5" fill="#3A2A1F"/><path d="M24 32 q10 -8 20 -2 M56 30 q10 -6 20 2" stroke="#3A2A1F" stroke-width="3" fill="none" stroke-linecap="round"/><ellipse cx="50" cy="69" rx="8" ry="10" fill="#7A2E1F" stroke="#3A2A1F" stroke-width="2.5"/><polygon points="42,57 58,57 50,63" fill="#FF9F43" stroke="#3A2A1F" stroke-width="2" stroke-linejoin="round"/><ellipse cx="6" cy="58" rx="9" ry="14" fill="#FFD84D" stroke="#3A2A1F" stroke-width="3"/><ellipse cx="94" cy="58" rx="9" ry="14" fill="#FFD84D" stroke="#3A2A1F" stroke-width="3"/></g>
     <path d="M238 92 l-12 -10 M300 70 v-14 M356 90 l12 -10" stroke="#D8483E" stroke-width="4" stroke-linecap="round"/>
     <text x="340" y="62" font-family="Jua" font-size="46" fill="#D8483E">!?</text>`,
    `<rect width="400" height="260" fill="#F0FFF4"/>
     <g stroke="#3A2A1F" stroke-width="2"><rect x="60" y="205" width="28" height="28" fill="#FFC93C"/><rect x="88" y="205" width="28" height="28" fill="#fff"/><rect x="116" y="205" width="28" height="28" fill="#FFC93C"/><rect x="144" y="205" width="28" height="28" fill="#fff"/><rect x="172" y="205" width="28" height="28" fill="#FFC93C"/><rect x="200" y="205" width="28" height="28" fill="#fff"/><rect x="228" y="205" width="28" height="28" fill="#FFC93C"/><rect x="256" y="205" width="28" height="28" fill="#fff"/><rect x="284" y="205" width="28" height="28" fill="#FFC93C"/><rect x="312" y="205" width="28" height="28" fill="#D8483E"/></g>
     <path d="M102 200 Q200 130 296 196" stroke="#D8483E" stroke-width="3.5" fill="none" stroke-dasharray="7 6"/><polygon points="290,190 302,200 288,204" fill="#D8483E"/>
     <path d="M290 214 l8 -22 l8 22z" fill="#4FA3E0" stroke="#3A2A1F" stroke-width="2.5"/><circle cx="298" cy="190" r="6" fill="#4FA3E0" stroke="#3A2A1F" stroke-width="2.5"/>
     <g transform="translate(176 118) rotate(-8)"><rect width="40" height="40" rx="8" fill="#fff" stroke="#3A2A1F" stroke-width="3"/><circle cx="20" cy="20" r="5.5" fill="#D8483E"/></g>
     ${ck(20,92,1.0)}${ck(272,76,1.05)}
     <g transform="translate(20 92)"><ellipse cx="34" cy="50" rx="7" ry="8" fill="#FFD84D"/><ellipse cx="66" cy="50" rx="7" ry="8" fill="#FFD84D"/><path d="M26 47 h16 M58 47 h16" stroke="#3A2A1F" stroke-width="3" stroke-linecap="round"/><circle cx="39" cy="51" r="3.5" fill="#3A2A1F"/><circle cx="71" cy="51" r="3.5" fill="#3A2A1F"/><path d="M42 73 q10 4 18 -4" stroke="#3A2A1F" stroke-width="2.5" fill="none"/><ellipse cx="96" cy="70" rx="16" ry="7" fill="#FFD84D" stroke="#3A2A1F" stroke-width="3" transform="rotate(20 96 70)"/><path d="M90 30 q5 10 0 15 q-5 -5 0 -15z" fill="#7FB3E8" stroke="#3A2A1F" stroke-width="1.5"/></g>
     <g transform="translate(272 76) scale(1.05)"><path d="M22 34 l18 8 M78 34 l-18 8" stroke="#3A2A1F" stroke-width="4" stroke-linecap="round"/><ellipse cx="8" cy="50" rx="18" ry="8" fill="#FFD84D" stroke="#3A2A1F" stroke-width="3" transform="rotate(-20 8 50)"/></g>
     <path d="M228 14 h56 a12 12 0 0 1 12 12 v34 a12 12 0 0 1 -12 12 h-18 l-6 14 l-10 -14 h-22 a12 12 0 0 1 -12 -12 v-34 a12 12 0 0 1 12 -12z" fill="#fff" stroke="#3A2A1F" stroke-width="2.5"/>
     <path d="M242 28 l28 28 M270 28 l-28 28" stroke="#D8483E" stroke-width="7" stroke-linecap="round"/>`,
    `<rect width="400" height="260" fill="#EEE8FF"/><rect y="222" width="400" height="38" fill="#D9CFF5"/>
     ${ck(52,58,1.1)}
     <g transform="translate(52 58) scale(1.1)"><ellipse cx="-2" cy="34" rx="9" ry="18" fill="#FFD84D" stroke="#3A2A1F" stroke-width="3" transform="rotate(-35 -2 34)"/><ellipse cx="102" cy="34" rx="9" ry="18" fill="#FFD84D" stroke="#3A2A1F" stroke-width="3" transform="rotate(35 102 34)"/><path d="M24 40 l14 6 M76 40 l-14 6" stroke="#3A2A1F" stroke-width="3.5" stroke-linecap="round"/><ellipse cx="50" cy="70" rx="10" ry="11" fill="#7A2E1F" stroke="#3A2A1F" stroke-width="2.5"/><polygon points="41,57 59,57 50,64" fill="#FF9F43" stroke="#3A2A1F" stroke-width="2" stroke-linejoin="round"/></g>
     <rect x="34" y="150" width="150" height="82" fill="#C99A62" stroke="#3A2A1F" stroke-width="3"/><path d="M34 150 l-14 -22 h30z M184 150 l14 -22 h-30z" fill="#D9AE78" stroke="#3A2A1F" stroke-width="3" stroke-linejoin="round"/><path d="M60 180 h96" stroke="#3A2A1F" stroke-width="2.5"/>
     <path d="M22 70 l-12 -10 M18 100 l-16 0 M200 70 l12 -10 M206 100 l16 0" stroke="#7B5CC9" stroke-width="4" stroke-linecap="round"/>
     ${ck(268,104,0.95)}
     <g transform="translate(268 104) scale(0.95)"><circle cx="34" cy="50" r="8" fill="#fff" stroke="#3A2A1F" stroke-width="2"/><circle cx="66" cy="50" r="8" fill="#fff" stroke="#3A2A1F" stroke-width="2"/><circle cx="34" cy="50" r="3" fill="#3A2A1F"/><circle cx="66" cy="50" r="3" fill="#3A2A1F"/><ellipse cx="50" cy="68" rx="6" ry="7" fill="#7A2E1F" stroke="#3A2A1F" stroke-width="2"/><polygon points="43,57 57,57 50,63" fill="#FF9F43" stroke="#3A2A1F" stroke-width="2"/><path d="M96 30 q5 9 0 14 q-5 -5 0 -14z M4 30 q5 9 0 14 q-5 -5 0 -14z" fill="#7FB3E8" stroke="#3A2A1F" stroke-width="1.5"/></g>
     <path d="M286 214 h14 M314 216 h14 M342 214 h14" stroke="#7B5CC9" stroke-width="3.5" stroke-linecap="round"/>
     <text x="300" y="86" font-family="Jua" font-size="50" fill="#D8483E">!!</text>`,
    `<rect width="400" height="260" fill="#FFEFF2"/>
     <rect x="34" y="170" width="92" height="62" fill="#D8483E" stroke="#3A2A1F" stroke-width="3"/><rect x="72" y="170" width="16" height="62" fill="#FFC93C" stroke="#3A2A1F" stroke-width="2.5"/>
     <g transform="rotate(-25 60 150)"><rect x="24" y="140" width="100" height="22" fill="#D8483E" stroke="#3A2A1F" stroke-width="3"/><rect x="66" y="140" width="16" height="22" fill="#FFC93C" stroke="#3A2A1F" stroke-width="2.5"/></g>
     ${ck(150,62,1.15)}
     <g transform="translate(150 62) scale(1.15)"><ellipse cx="34" cy="50" rx="7" ry="8" fill="#FFD84D"/><ellipse cx="66" cy="50" rx="7" ry="8" fill="#FFD84D"/><path d="M27 53 q7 -10 14 0 M59 53 q7 -10 14 0" stroke="#3A2A1F" stroke-width="3" fill="none" stroke-linecap="round"/></g>
     <circle cx="207" cy="186" r="30" fill="#B07A48" stroke="#3A2A1F" stroke-width="3"/>
     <circle cx="188" cy="150" r="8" fill="#B07A48" stroke="#3A2A1F" stroke-width="2.5"/><circle cx="226" cy="150" r="8" fill="#B07A48" stroke="#3A2A1F" stroke-width="2.5"/><circle cx="207" cy="168" r="20" fill="#B07A48" stroke="#3A2A1F" stroke-width="3"/><ellipse cx="207" cy="175" rx="8" ry="6" fill="#E8C9A0"/><circle cx="200" cy="164" r="2.5" fill="#3A2A1F"/><circle cx="214" cy="164" r="2.5" fill="#3A2A1F"/><circle cx="207" cy="173" r="2.5" fill="#3A2A1F"/>
     <ellipse cx="174" cy="182" rx="10" ry="18" fill="#FFD84D" stroke="#3A2A1F" stroke-width="3" transform="rotate(-40 174 182)"/><ellipse cx="240" cy="182" rx="10" ry="18" fill="#FFD84D" stroke="#3A2A1F" stroke-width="3" transform="rotate(40 240 182)"/>
     <g fill="#D8483E" stroke="#3A2A1F" stroke-width="2"><path d="M300 60 c0 -10 14 -10 14 0 c0 -10 14 -10 14 0 c0 12 -14 18 -14 22 c0 -4 -14 -10 -14 -22z"/><path d="M330 120 c0 -7 10 -7 10 0 c0 -7 10 -7 10 0 c0 8 -10 12 -10 15 c0 -3 -10 -7 -10 -15z"/><path d="M110 50 c0 -8 12 -8 12 0 c0 -8 12 -8 12 0 c0 10 -12 14 -12 18 c0 -4 -12 -8 -12 -18z"/><path d="M290 170 c0 -6 8 -6 8 0 c0 -6 8 -6 8 0 c0 7 -8 10 -8 12 c0 -2 -8 -5 -8 -12z"/></g>
     <path d="M150 30 v12 M144 36 h12 M268 28 v12 M262 34 h12" stroke="#FFC93C" stroke-width="3.5" stroke-linecap="round"/>`,
    `<rect width="400" height="260" fill="#FFF8D8"/><rect y="220" width="400" height="40" fill="#F3DDB0"/>
     ${ck(30,104,1.05)}
     <g transform="translate(30 104) scale(1.05)"><ellipse cx="34" cy="50" rx="7" ry="8" fill="#FFD84D"/><ellipse cx="66" cy="50" rx="7" ry="8" fill="#FFD84D"/><path d="M27 52 q7 -9 14 0 M59 52 q7 -9 14 0" stroke="#3A2A1F" stroke-width="3" fill="none" stroke-linecap="round"/><ellipse cx="54" cy="70" rx="9" ry="6" fill="#FFC93C" stroke="#3A2A1F" stroke-width="2"/></g>
     <path d="M118 128 l46 -6 l6 76 l-50 4z" fill="#D8483E" stroke="#3A2A1F" stroke-width="3" stroke-linejoin="round"/><path d="M118 128 q22 -10 46 -6" stroke="#3A2A1F" stroke-width="3" fill="none"/><circle cx="142" cy="164" r="12" fill="#FFC93C" stroke="#3A2A1F" stroke-width="2"/>
     <ellipse cx="128" cy="112" rx="10" ry="6" fill="#FFC93C" stroke="#3A2A1F" stroke-width="2" transform="rotate(-20 128 112)"/><ellipse cx="150" cy="106" rx="9" ry="6" fill="#FFC93C" stroke="#3A2A1F" stroke-width="2" transform="rotate(15 150 106)"/>
     ${ck(255,104,1.05)}
     <g transform="translate(255 104) scale(1.05)"><circle cx="36" cy="47" r="2.2" fill="#fff"/><circle cx="68" cy="47" r="2.2" fill="#fff"/><path d="M24 36 q10 -6 18 0 M58 36 q8 -6 18 0" stroke="#3A2A1F" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M56 70 q4 10 0 14 q-4 -4 0 -14z" fill="#7FB3E8" stroke="#3A2A1F" stroke-width="1.5"/><ellipse cx="-4" cy="58" rx="18" ry="8" fill="#FFD84D" stroke="#3A2A1F" stroke-width="3" transform="rotate(-15 -4 58)"/></g>
     <path d="M250 12 h100 a14 14 0 0 1 14 14 v40 a14 14 0 0 1 -14 14 h-40 l-6 18 l-14 -18 h-40 a14 14 0 0 1 -14 -14 v-40 a14 14 0 0 1 14 -14z" fill="#fff" stroke="#3A2A1F" stroke-width="2.5"/>
     <path d="M262 30 l26 -4 l4 40 l-28 2z" fill="#D8483E" stroke="#3A2A1F" stroke-width="2.5" stroke-linejoin="round"/><circle cx="278" cy="48" r="7" fill="#FFC93C" stroke="#3A2A1F" stroke-width="1.5"/><text x="328" y="70" text-anchor="middle" font-family="Jua" font-size="50" fill="#D8483E">?</text>`,
  ];
  NK_PICS[6] = [
    `<rect width="400" height="260" fill="#FFF3E0"/><rect x="190" y="200" width="200" height="44" rx="12" fill="#C99A62" stroke="#3A2A1F" stroke-width="3"/>
     <ellipse cx="290" cy="196" rx="86" ry="22" fill="#fff" stroke="#3A2A1F" stroke-width="3"/>
     <path d="M290 190 m-72 0 a72 18 0 1 0 144 0 a72 18 0 1 0 -144 0" fill="#E8A54B" stroke="#3A2A1F" stroke-width="3"/>
     <path d="M290 190 m-62 0 a62 14 0 1 0 124 0 a62 14 0 1 0 -124 0" fill="#FFC93C"/>
     <path d="M290 190 L360 186 A72 18 0 0 0 330 175z" fill="#fff" stroke="#3A2A1F" stroke-width="2.5"/>
     <g fill="#D8483E" stroke="#3A2A1F" stroke-width="2"><ellipse cx="250" cy="188" rx="9" ry="4"/><ellipse cx="280" cy="198" rx="9" ry="4"/><ellipse cx="300" cy="182" rx="9" ry="4"/><ellipse cx="322" cy="198" rx="9" ry="4"/></g>
     ${ck(40,84,1.15)}
     <g transform="translate(40 84) scale(1.15)"><ellipse cx="34" cy="50" rx="7" ry="8" fill="#FFD84D"/><ellipse cx="66" cy="50" rx="7" ry="8" fill="#FFD84D"/><path d="M27 53 q7 -10 14 0 M59 53 q7 -10 14 0" stroke="#3A2A1F" stroke-width="3" fill="none" stroke-linecap="round"/></g>
     <g transform="translate(150 96) rotate(20)"><path d="M0 0 L60 0 L30 70z" fill="#FFC93C" stroke="#3A2A1F" stroke-width="3" stroke-linejoin="round"/><rect x="-4" y="-8" width="68" height="12" rx="6" fill="#E8A54B" stroke="#3A2A1F" stroke-width="3"/><circle cx="20" cy="16" r="6" fill="#D8483E" stroke="#3A2A1F" stroke-width="2"/><circle cx="38" cy="28" r="6" fill="#D8483E" stroke="#3A2A1F" stroke-width="2"/><circle cx="28" cy="46" r="5" fill="#2FA88A" stroke="#3A2A1F" stroke-width="2"/></g>
     <ellipse cx="152" cy="150" rx="16" ry="8" fill="#FFD84D" stroke="#3A2A1F" stroke-width="3" transform="rotate(-30 152 150)"/>
     <g fill="#D8483E" stroke="#3A2A1F" stroke-width="2"><path d="M60 40 c0 -10 14 -10 14 0 c0 -10 14 -10 14 0 c0 12 -14 18 -14 22 c0 -4 -14 -10 -14 -22z"/><path d="M250 50 c0 -10 14 -10 14 0 c0 -10 14 -10 14 0 c0 12 -14 18 -14 22 c0 -4 -14 -10 -14 -22z"/><path d="M320 100 c0 -7 10 -7 10 0 c0 -7 10 -7 10 0 c0 8 -10 12 -10 15 c0 -3 -10 -7 -10 -15z"/><path d="M200 30 c0 -7 10 -7 10 0 c0 -7 10 -7 10 0 c0 8 -10 12 -10 15 c0 -3 -10 -7 -10 -15z"/></g>`,
    `<rect width="400" height="260" fill="#EAF7FF"/>
     <rect x="14" y="40" width="160" height="180" rx="16" fill="#DCE3EE" stroke="#3A2A1F" stroke-width="2.5"/>
     <rect x="26" y="150" width="136" height="56" rx="14" fill="#7FB3E8" stroke="#3A2A1F" stroke-width="3"/>
     ${ck(48,82,0.85)}
     <g transform="translate(48 82) scale(0.85)"><rect x="22" y="12" width="56" height="18" rx="6" fill="#fff" stroke="#3A2A1F" stroke-width="2.5"/><path d="M26 42 l14 -6 M74 42 l-14 -6" stroke="#3A2A1F" stroke-width="3" stroke-linecap="round"/><path d="M42 76 q8 -6 16 0" stroke="#3A2A1F" stroke-width="2.5" fill="none"/><ellipse cx="24" cy="63" rx="9" ry="6" fill="#F2827F"/><ellipse cx="76" cy="63" rx="9" ry="6" fill="#F2827F"/></g>
     <g transform="translate(120 92) rotate(-35)"><rect width="50" height="11" rx="5.5" fill="#fff" stroke="#3A2A1F" stroke-width="2.5"/><rect x="4" y="3" width="36" height="5" rx="2.5" fill="#E5484D"/></g>
     <path d="M184 130 h36" stroke="#2FA88A" stroke-width="8" stroke-linecap="round"/><polygon points="218,116 240,130 218,144" fill="#2FA88A" stroke="#3A2A1F" stroke-width="2.5" stroke-linejoin="round"/>
     <circle cx="360" cy="40" r="22" fill="#FFC93C" stroke="#3A2A1F" stroke-width="3"/><path d="M360 6 v8 M360 66 v8 M326 40 h8 M386 40 h8" stroke="#FFC93C" stroke-width="4" stroke-linecap="round"/>
     ${ck(250,80,1.1)}
     <g transform="translate(250 80) scale(1.1)"><ellipse cx="-2" cy="34" rx="9" ry="18" fill="#FFD84D" stroke="#3A2A1F" stroke-width="3" transform="rotate(-35 -2 34)"/><ellipse cx="102" cy="34" rx="9" ry="18" fill="#FFD84D" stroke="#3A2A1F" stroke-width="3" transform="rotate(35 102 34)"/><path d="M42 72 q8 8 16 0" stroke="#3A2A1F" stroke-width="2.5" fill="none" stroke-linecap="round"/><circle cx="36" cy="47" r="2" fill="#fff"/><circle cx="68" cy="47" r="2" fill="#fff"/></g>
     <path d="M256 210 h20 M330 210 h20" stroke="#4FA3E0" stroke-width="4" stroke-linecap="round"/>
     <path d="M246 64 v12 M240 70 h12 M372 104 v12 M366 110 h12" stroke="#FFC93C" stroke-width="3.5" stroke-linecap="round"/>`,
    `<rect width="400" height="260" fill="#F2FBEF"/><rect y="200" width="400" height="60" fill="#E9D6B8"/>
     <rect x="138" y="168" width="96" height="62" rx="6" fill="#4FA3E0" stroke="#3A2A1F" stroke-width="3"/><rect x="132" y="160" width="108" height="14" rx="4" fill="#7FB3E8" stroke="#3A2A1F" stroke-width="3"/>
     <circle cx="40" cy="232" r="14" fill="#D8483E" stroke="#3A2A1F" stroke-width="2.5"/>
     <rect x="74" y="214" width="22" height="22" fill="#FFC93C" stroke="#3A2A1F" stroke-width="2.5" transform="rotate(15 85 225)"/><rect x="104" y="224" width="20" height="20" fill="#2FA88A" stroke="#3A2A1F" stroke-width="2.5" transform="rotate(-20 114 234)"/>
     <g transform="translate(258 214)"><rect width="50" height="22" rx="7" fill="#D8483E" stroke="#3A2A1F" stroke-width="2.5"/><circle cx="12" cy="24" r="7" fill="#3A2A1F"/><circle cx="38" cy="24" r="7" fill="#3A2A1F"/></g>
     <rect x="330" y="226" width="40" height="10" rx="4" fill="#FFC2CE" stroke="#3A2A1F" stroke-width="2.5" transform="rotate(-10 350 231)"/>
     ${ck(30,112,0.82)}
     <g transform="translate(30 112) scale(0.82)"><path d="M92 26 q6 10 0 16 q-6 -6 0 -16z" fill="#7FB3E8" stroke="#3A2A1F" stroke-width="1.5"/></g>
     ${ck(262,42,1.25)}
     <g transform="translate(262 42) scale(1.25)"><path d="M24 38 l14 4 M76 38 l-14 4" stroke="#3A2A1F" stroke-width="3" stroke-linecap="round"/><ellipse cx="-4" cy="60" rx="18" ry="8" fill="#FFD84D" stroke="#3A2A1F" stroke-width="3" transform="rotate(20 -4 60)"/></g>
     <path d="M60 12 h150 a14 14 0 0 1 14 14 v40 a14 14 0 0 1 -14 14 h-20 l14 20 l-30 -20 h-100 a14 14 0 0 1 -14 -14 v-40 a14 14 0 0 1 14 -14z" fill="#fff" stroke="#3A2A1F" stroke-width="2.5"/>
     <circle cx="88" cy="48" r="11" fill="#D8483E" stroke="#3A2A1F" stroke-width="2"/><rect x="104" y="38" width="18" height="18" fill="#FFC93C" stroke="#3A2A1F" stroke-width="2"/>
     <path d="M132 47 h26" stroke="#2FA88A" stroke-width="5" stroke-linecap="round"/><polygon points="156,39 168,47 156,55" fill="#2FA88A"/>
     <rect x="176" y="38" width="34" height="24" rx="3" fill="#4FA3E0" stroke="#3A2A1F" stroke-width="2"/>`,
    `<rect width="400" height="260" fill="#FFF0F7"/><rect y="222" width="400" height="38" fill="#F7D6E2"/>
     ${ck(30,100,1.05)}
     <g transform="translate(30 100) scale(1.05)"><path d="M26 38 q8 -6 16 -2 M58 36 q8 -4 16 2" stroke="#3A2A1F" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M44 72 q6 4 12 0" stroke="#3A2A1F" stroke-width="2.5" fill="none"/></g>
     ${ck(262,100,1.05)}
     <g transform="translate(262 100) scale(1.05)"><circle cx="36" cy="47" r="2.2" fill="#fff"/><circle cx="68" cy="47" r="2.2" fill="#fff"/><path d="M42 72 q8 7 16 0" stroke="#3A2A1F" stroke-width="2.5" fill="none" stroke-linecap="round"/></g>
     <rect x="170" y="140" width="66" height="54" rx="4" fill="#2FA88A" stroke="#3A2A1F" stroke-width="3"/><rect x="196" y="140" width="14" height="54" fill="#FFC93C" stroke="#3A2A1F" stroke-width="2.5"/><rect x="164" y="128" width="78" height="16" rx="4" fill="#2FA88A" stroke="#3A2A1F" stroke-width="3"/>
     <path d="M203 128 q-22 -22 -26 -4 q4 10 26 4 q22 -22 26 -4 q-4 10 -26 4z" fill="#FFC93C" stroke="#3A2A1F" stroke-width="2.5"/>
     <ellipse cx="156" cy="168" rx="18" ry="8" fill="#FFD84D" stroke="#3A2A1F" stroke-width="3"/><ellipse cx="250" cy="168" rx="18" ry="8" fill="#FFD84D" stroke="#3A2A1F" stroke-width="3"/>
     <path d="M30 14 h110 a14 14 0 0 1 14 14 v40 a14 14 0 0 1 -14 14 h-56 l-10 18 l-8 -18 h-36 a14 14 0 0 1 -14 -14 v-40 a14 14 0 0 1 14 -14z" fill="#fff" stroke="#3A2A1F" stroke-width="2.5"/>
     <path d="M50 46 c0 -12 16 -12 16 0 c0 -12 16 -12 16 0 c0 14 -16 20 -16 26 c0 -6 -16 -12 -16 -26z" fill="#D8483E" stroke="#3A2A1F" stroke-width="2"/><text x="118" y="70" text-anchor="middle" font-family="Jua" font-size="46" fill="#4FA3E0">?</text>`,
    `<rect width="400" height="260" fill="#F6F1E7"/>
     <rect x="306" y="100" width="88" height="70" rx="6" fill="#2F6B55" stroke="#3A2A1F" stroke-width="3"/><path d="M318 118 h40 M318 134 h60 M318 150 h30" stroke="#E8F1EC" stroke-width="3" stroke-linecap="round"/>
     ${ck(270,140,1.0)}
     <g transform="translate(270 140)"><path d="M42 72 q8 6 16 0" stroke="#3A2A1F" stroke-width="2.5" fill="none"/></g>
     ${ck(24,150,0.95)}
     <g transform="translate(24 150) scale(0.95)"><path d="M42 72 q8 8 16 0" stroke="#3A2A1F" stroke-width="2.5" fill="none" stroke-linecap="round"/></g>
     <circle cx="104" cy="146" r="6" fill="#fff" stroke="#3A2A1F" stroke-width="2.5"/><circle cx="116" cy="134" r="8" fill="#fff" stroke="#3A2A1F" stroke-width="2.5"/>
     <path d="M120 128 q-24 -10 -10 -40 q-6 -34 40 -30 q40 -36 90 -10 q50 -10 50 30 q20 30 -10 46 q-30 30 -80 14 q-50 20 -80 -10z" fill="#fff" stroke="#3A2A1F" stroke-width="2.5"/>
     <path d="M130 116 v-34 h50 v34z" fill="#FFC2CE" stroke="#3A2A1F" stroke-width="2.5"/><path d="M122 84 l33 -28 l33 28z" fill="#D8483E" stroke="#3A2A1F" stroke-width="2.5" stroke-linejoin="round"/><rect x="168" y="56" width="10" height="16" fill="#C99A62" stroke="#3A2A1F" stroke-width="2"/><rect x="148" y="96" width="14" height="20" fill="#C99A62" stroke="#3A2A1F" stroke-width="2"/><rect x="134" y="90" width="10" height="10" fill="#7FB3E8" stroke="#3A2A1F" stroke-width="2"/>
     ${ck(190,64,0.55)}
     <g transform="translate(190 64) scale(0.55)"><circle cx="50" cy="12" r="12" fill="#ddd" stroke="#3A2A1F" stroke-width="3"/><circle cx="34" cy="50" r="10" fill="none" stroke="#3A2A1F" stroke-width="3"/><circle cx="66" cy="50" r="10" fill="none" stroke="#3A2A1F" stroke-width="3"/><path d="M44 50 h12" stroke="#3A2A1F" stroke-width="3"/><path d="M16 84 q34 16 68 0 l-4 12 q-30 10 -60 0z" fill="#B78BD9" stroke="#3A2A1F" stroke-width="3"/></g>
     <g transform="translate(256 62)"><rect width="56" height="46" rx="5" fill="#fff" stroke="#3A2A1F" stroke-width="2.5"/><rect width="56" height="12" rx="5" fill="#4FA3E0" stroke="#3A2A1F" stroke-width="2.5"/><g fill="#CDB3AB"><circle cx="8" cy="22" r="2.5"/><circle cx="16" cy="22" r="2.5"/><circle cx="24" cy="22" r="2.5"/><circle cx="32" cy="22" r="2.5"/><circle cx="8" cy="34" r="2.5"/><circle cx="16" cy="34" r="2.5"/><circle cx="24" cy="34" r="2.5"/><circle cx="32" cy="34" r="2.5"/></g><g fill="#D8483E"><circle cx="40" cy="22" r="2.5"/><circle cx="48" cy="22" r="2.5"/><circle cx="40" cy="34" r="2.5"/><circle cx="48" cy="34" r="2.5"/></g><rect x="35" y="16" width="18" height="24" rx="5" fill="none" stroke="#D8483E" stroke-width="2"/></g>`,
    `<rect width="400" height="260" fill="#EEF4FF"/><rect y="218" width="400" height="42" fill="#CFE0F7"/>
     ${ck(40,98,1.1)}
     <g transform="translate(40 98) scale(1.1)"><path d="M42 72 q8 8 16 0" stroke="#3A2A1F" stroke-width="2.5" fill="none" stroke-linecap="round"/></g>
     <g transform="translate(118 140) rotate(-8)"><rect width="74" height="54" rx="6" fill="#FFC93C" stroke="#3A2A1F" stroke-width="3"/><g stroke="#3A2A1F" stroke-width="1.5"><rect x="8" y="8" width="14" height="14" fill="#D8483E"/><rect x="22" y="8" width="14" height="14" fill="#fff"/><rect x="36" y="8" width="14" height="14" fill="#2FA88A"/><rect x="50" y="8" width="14" height="14" fill="#fff"/><rect x="8" y="22" width="14" height="14" fill="#fff"/><rect x="50" y="22" width="14" height="14" fill="#4FA3E0"/></g><rect x="26" y="28" width="20" height="20" rx="4" fill="#fff" stroke="#3A2A1F" stroke-width="2"/><circle cx="31" cy="33" r="2.5" fill="#3A2A1F"/><circle cx="41" cy="43" r="2.5" fill="#3A2A1F"/></g>
     <ellipse cx="124" cy="176" rx="16" ry="8" fill="#FFD84D" stroke="#3A2A1F" stroke-width="3" transform="rotate(-20 124 176)"/>
     ${ck(262,96,1.05)}
     <g transform="translate(262 96) scale(1.05)"><ellipse cx="34" cy="50" rx="7" ry="8" fill="#FFD84D"/><ellipse cx="66" cy="50" rx="7" ry="8" fill="#FFD84D"/><path d="M27 53 q7 -10 14 0 M59 53 q7 -10 14 0" stroke="#3A2A1F" stroke-width="3" fill="none" stroke-linecap="round"/><ellipse cx="-2" cy="34" rx="9" ry="18" fill="#FFD84D" stroke="#3A2A1F" stroke-width="3" transform="rotate(-35 -2 34)"/><ellipse cx="102" cy="34" rx="9" ry="18" fill="#FFD84D" stroke="#3A2A1F" stroke-width="3" transform="rotate(35 102 34)"/></g>
     <path d="M244 140 h-20 M246 160 h-24 M244 180 h-20" stroke="#4FA3E0" stroke-width="4" stroke-linecap="round"/>
     <path d="M40 14 h120 a14 14 0 0 1 14 14 v40 a14 14 0 0 1 -14 14 h-56 l-14 18 l-2 -18 h-48 a14 14 0 0 1 -14 -14 v-40 a14 14 0 0 1 14 -14z" fill="#fff" stroke="#3A2A1F" stroke-width="2.5"/>
     <g transform="translate(52 28) rotate(-10)"><rect width="30" height="30" rx="6" fill="#fff" stroke="#3A2A1F" stroke-width="2.5"/><circle cx="8" cy="8" r="3" fill="#3A2A1F"/><circle cx="15" cy="15" r="3" fill="#3A2A1F"/><circle cx="22" cy="22" r="3" fill="#3A2A1F"/></g>
     <g transform="translate(94 26) rotate(10)"><rect width="30" height="30" rx="6" fill="#fff" stroke="#3A2A1F" stroke-width="2.5"/><circle cx="9" cy="9" r="3" fill="#D8483E"/><circle cx="21" cy="21" r="3" fill="#D8483E"/></g>
     <text x="148" y="68" text-anchor="middle" font-family="Jua" font-size="40" fill="#D8483E">!</text>
     <path d="M330 34 c0 -10 14 -10 14 0 c0 -10 14 -10 14 0 c0 12 -14 18 -14 22 c0 -4 -14 -10 -14 -22z" fill="#D8483E" stroke="#3A2A1F" stroke-width="2"/>`,
    `<rect width="400" height="260" fill="#FFF8E6"/>
     <rect x="20" y="20" width="230" height="130" rx="8" fill="#2F6B55" stroke="#C99A62" stroke-width="8"/>
     <g stroke="#E8F1EC" stroke-width="3" fill="none" stroke-linecap="round"><path d="M40 50 q10 -16 20 0 t20 0 t20 0"/><path d="M120 44 l20 20 M140 44 l-20 20"/><path d="M160 54 h40"/><polygon points="194,46 206,54 194,62" fill="#E8F1EC"/><circle cx="224" cy="54" r="10"/><path d="M40 90 h50 M60 80 v20"/><path d="M110 100 q20 -30 40 0 q20 30 40 0"/><path d="M40 124 h80 M140 124 q10 -10 20 0 q10 10 20 0 t20 0"/></g>
     <text x="210" y="112" font-family="Jua" font-size="26" fill="#FFC93C">7</text>
     ${ck(260,64,0.9)}
     <g transform="translate(260 64) scale(0.9)"><path d="M-4 30 l-18 -10" stroke="#3A2A1F" stroke-width="4" stroke-linecap="round"/><ellipse cx="6" cy="44" rx="16" ry="8" fill="#FFD84D" stroke="#3A2A1F" stroke-width="3" transform="rotate(30 6 44)"/><path d="M42 72 q8 6 16 0" stroke="#3A2A1F" stroke-width="2.5" fill="none"/></g>
     ${ck(120,150,1.0)}
     <g transform="translate(120 150)"><ellipse cx="34" cy="50" rx="7" ry="8" fill="#FFD84D"/><ellipse cx="66" cy="50" rx="7" ry="8" fill="#FFD84D"/><path d="M34 50 m-6 0 a6 6 0 1 1 6 6 a3 3 0 1 1 -3 -3 M66 50 m-6 0 a6 6 0 1 1 6 6 a3 3 0 1 1 -3 -3" stroke="#3A2A1F" stroke-width="2.5" fill="none"/><path d="M42 74 q4 -4 8 0 q4 4 8 0" stroke="#3A2A1F" stroke-width="2.5" fill="none"/><ellipse cx="88" cy="22" rx="9" ry="16" fill="#FFD84D" stroke="#3A2A1F" stroke-width="3" transform="rotate(40 88 22)"/><path d="M14 32 q5 9 0 14 q-5 -5 0 -14z" fill="#7FB3E8" stroke="#3A2A1F" stroke-width="1.5"/></g>
     <text x="84" y="196" font-family="Jua" font-size="40" fill="#D8483E">?</text><text x="226" y="186" font-family="Jua" font-size="34" fill="#4FA3E0">?</text><text x="350" y="226" font-family="Jua" font-size="30" fill="#D8483E">?</text>`,
  ];
  NK_PICS[7] = [
    `<rect width="400" height="260" fill="#EAF6FF"/><rect y="222" width="400" height="38" fill="#CFE6D8"/>
     <path d="M40 210 Q120 120 200 150" stroke="#CDB3AB" stroke-width="3" fill="none" stroke-dasharray="6 6"/>
     <g transform="rotate(-12 110 150)">${ck(60,50,1.05)}<g transform="translate(60 50) scale(1.05)"><rect x="22" y="40" width="58" height="16" rx="7" fill="#3A2A1F"/><circle cx="34" cy="48" r="5" fill="#4FA3E0"/><circle cx="66" cy="48" r="5" fill="#4FA3E0"/><path d="M42 72 q8 8 16 0" stroke="#3A2A1F" stroke-width="2.5" fill="none"/></g>
     <rect x="52" y="160" width="120" height="14" rx="7" fill="#D8483E" stroke="#3A2A1F" stroke-width="3"/><circle cx="76" cy="182" r="8" fill="#fff" stroke="#3A2A1F" stroke-width="3"/><circle cx="148" cy="182" r="8" fill="#fff" stroke="#3A2A1F" stroke-width="3"/></g>
     <path d="M30 110 h-18 M34 130 h-24 M40 150 h-20" stroke="#4FA3E0" stroke-width="4" stroke-linecap="round"/>
     ${ck(268,104,1.0)}
     <g transform="translate(268 104)"><g fill="#FFC93C" stroke="#3A2A1F" stroke-width="2" stroke-linejoin="round"><polygon points="34,40 37,47 44,47 38,52 40,59 34,55 28,59 30,52 24,47 31,47"/><polygon points="66,40 69,47 76,47 70,52 72,59 66,55 60,59 62,52 56,47 63,47"/></g><ellipse cx="50" cy="70" rx="8" ry="9" fill="#7A2E1F" stroke="#3A2A1F" stroke-width="2.5"/><polygon points="42,57 58,57 50,63" fill="#FF9F43" stroke="#3A2A1F" stroke-width="2"/><ellipse cx="-2" cy="34" rx="9" ry="18" fill="#FFD84D" stroke="#3A2A1F" stroke-width="3" transform="rotate(-35 -2 34)"/><ellipse cx="102" cy="34" rx="9" ry="18" fill="#FFD84D" stroke="#3A2A1F" stroke-width="3" transform="rotate(35 102 34)"/></g>
     <text x="300" y="80" font-family="Jua" font-size="54" fill="#D8483E">!</text>
     <path d="M250 60 v14 M243 67 h14 M360 70 v14 M353 77 h14 M210 30 v12 M204 36 h12" stroke="#FFC93C" stroke-width="3.5" stroke-linecap="round"/>`,
    `<rect width="400" height="260" fill="#FFF6E8"/><rect x="230" y="196" width="160" height="50" rx="12" fill="#C99A62" stroke="#3A2A1F" stroke-width="3"/>
     <rect x="270" y="120" width="76" height="80" rx="16" fill="#DFF1FA" stroke="#3A2A1F" stroke-width="3"/><rect x="264" y="108" width="88" height="18" rx="6" fill="#D8483E" stroke="#3A2A1F" stroke-width="3"/>
     <g fill="#C99A62" stroke="#3A2A1F" stroke-width="2.5"><circle cx="292" cy="160" r="15"/><circle cx="322" cy="176" r="15"/><circle cx="318" cy="146" r="13"/></g><g fill="#3A2A1F"><circle cx="288" cy="156" r="2.5"/><circle cx="296" cy="164" r="2.5"/><circle cx="320" cy="172" r="2.5"/><circle cx="326" cy="180" r="2.5"/><circle cx="316" cy="144" r="2.5"/></g>
     ${ck(20,110,1.05)}
     <g transform="translate(20 110) scale(1.05)"><path d="M26 42 l14 -5 M74 42 l-14 -5" stroke="#3A2A1F" stroke-width="3" stroke-linecap="round"/><path d="M44 74 q6 -5 12 0" stroke="#3A2A1F" stroke-width="2.5" fill="none"/><path d="M-6 70 l-6 6 l6 6 l-6 6 M106 70 l6 6 l-6 6 l6 6" stroke="#D8483E" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>
     ${ck(130,96,1.05)}
     <g transform="translate(130 96) scale(1.05)"><path d="M42 72 q8 8 16 0" stroke="#3A2A1F" stroke-width="2.5" fill="none"/><ellipse cx="104" cy="48" rx="18" ry="8" fill="#FFD84D" stroke="#3A2A1F" stroke-width="3" transform="rotate(-20 104 48)"/></g>
     <path d="M30 14 h150 a14 14 0 0 1 14 14 v40 a14 14 0 0 1 -14 14 h-56 l-6 18 l-14 -18 h-74 a14 14 0 0 1 -14 -14 v-40 a14 14 0 0 1 14 -14z" fill="#fff" stroke="#3A2A1F" stroke-width="2.5"/>
     <circle cx="62" cy="48" r="18" fill="#C99A62" stroke="#3A2A1F" stroke-width="2.5"/><g fill="#3A2A1F"><circle cx="56" cy="42" r="3"/><circle cx="68" cy="50" r="3"/><circle cx="58" cy="56" r="3"/></g>
     <rect x="96" y="30" width="26" height="38" rx="4" fill="#fff" stroke="#3A2A1F" stroke-width="2.5"/><rect x="96" y="30" width="26" height="12" fill="#4FA3E0" stroke="#3A2A1F" stroke-width="2.5"/>
     <text x="158" y="68" text-anchor="middle" font-family="Jua" font-size="44" fill="#D8483E">!</text>`,
    `<rect width="400" height="260" fill="#F5F0FF"/><rect y="226" width="400" height="34" fill="#E2D8F7"/>
     <g stroke="#3A2A1F" stroke-width="3"><rect x="170" y="190" width="60" height="36" rx="4" fill="#D8483E"/><rect x="176" y="154" width="50" height="36" rx="4" fill="#4FA3E0"/><rect x="172" y="118" width="54" height="36" rx="4" fill="#FFC93C"/><rect x="180" y="82" width="46" height="36" rx="4" fill="#2FA88A"/></g>
     <g transform="translate(184 26) rotate(10)"><rect width="44" height="34" rx="4" fill="#FFC2CE" stroke="#3A2A1F" stroke-width="3"/></g>
     <path d="M206 72 v-6" stroke="#3A2A1F" stroke-width="3" stroke-dasharray="3 4"/>
     ${ck(70,40,1.05)}
     <g transform="translate(70 40) scale(1.05)"><path d="M42 72 q8 8 16 0" stroke="#3A2A1F" stroke-width="2.5" fill="none"/><ellipse cx="100" cy="22" rx="9" ry="18" fill="#FFD84D" stroke="#3A2A1F" stroke-width="3" transform="rotate(60 100 22)"/></g>
     ${ck(272,118,0.95)}
     <g transform="translate(272 118) scale(0.95)"><path d="M42 72 q8 8 16 0" stroke="#3A2A1F" stroke-width="2.5" fill="none"/></g>
     <g transform="translate(250 166) rotate(-10)"><rect width="40" height="30" rx="4" fill="#FFC93C" stroke="#3A2A1F" stroke-width="3"/></g>
     <ellipse cx="270" cy="186" rx="16" ry="8" fill="#FFD84D" stroke="#3A2A1F" stroke-width="3" transform="rotate(-20 270 186)"/>
     <rect x="40" y="200" width="40" height="26" rx="4" fill="#4FA3E0" stroke="#3A2A1F" stroke-width="3"/><rect x="88" y="206" width="36" height="20" rx="4" fill="#2FA88A" stroke="#3A2A1F" stroke-width="3"/>
     <path d="M330 40 v40" stroke="#D8483E" stroke-width="6" stroke-linecap="round"/><polygon points="316,46 330,24 344,46" fill="#D8483E" stroke="#3A2A1F" stroke-width="2.5" stroke-linejoin="round"/>`,
    `<rect width="400" height="260" fill="#FFF0F5"/>
     <rect x="210" y="40" width="180" height="20" fill="#FFC2CE" stroke="#3A2A1F" stroke-width="2.5"/><path d="M210 60 q22 16 45 0 q22 16 45 0 q22 16 45 0 q22 16 45 0" fill="#FFC2CE" stroke="#3A2A1F" stroke-width="2.5"/>
     ${ck(270,82,0.95)}
     <rect x="200" y="160" width="196" height="90" rx="8" fill="#fff" stroke="#3A2A1F" stroke-width="3"/><rect x="200" y="160" width="196" height="16" fill="#7FB3E8" stroke="#3A2A1F" stroke-width="3"/>
     <g stroke="#3A2A1F" stroke-width="2.5"><circle cx="234" cy="200" r="13" fill="#FFC2CE"/><circle cx="270" cy="200" r="13" fill="#7A4A2A"/><circle cx="306" cy="200" r="13" fill="#B9E6C9"/><circle cx="342" cy="200" r="13" fill="#FFF8E6"/></g>
     ${ck(28,98,1.05)}
     <g transform="translate(28 98) scale(1.05)"><ellipse cx="34" cy="50" rx="7" ry="8" fill="#FFD84D"/><ellipse cx="66" cy="50" rx="7" ry="8" fill="#FFD84D"/><path d="M27 53 q7 -10 14 0 M59 53 q7 -10 14 0" stroke="#3A2A1F" stroke-width="3" fill="none" stroke-linecap="round"/><ellipse cx="44" cy="86" rx="10" ry="14" fill="#FFD84D" stroke="#3A2A1F" stroke-width="3" transform="rotate(30 44 86)"/><ellipse cx="56" cy="86" rx="10" ry="14" fill="#FFD84D" stroke="#3A2A1F" stroke-width="3" transform="rotate(-30 56 86)"/></g>
     <path d="M30 14 h120 a14 14 0 0 1 14 14 v50 a14 14 0 0 1 -14 14 h-50 l-14 16 l-4 -16 h-52 a14 14 0 0 1 -14 -14 v-50 a14 14 0 0 1 14 -14z" fill="#fff" stroke="#3A2A1F" stroke-width="2.5"/>
     <path d="M62 56 l14 34 l14 -34z" fill="#E8A54B" stroke="#3A2A1F" stroke-width="2.5" stroke-linejoin="round"/><circle cx="76" cy="46" r="15" fill="#FFC2CE" stroke="#3A2A1F" stroke-width="2.5"/><circle cx="72" cy="30" r="3" fill="#D8483E"/>
     <path d="M114 46 c0 -10 14 -10 14 0 c0 -10 14 -10 14 0 c0 12 -14 18 -14 22 c0 -4 -14 -10 -14 -22z" fill="#D8483E" stroke="#3A2A1F" stroke-width="2"/>`,
    `<rect width="400" height="260" fill="#EAF8E6"/><rect y="170" width="400" height="90" fill="#BFE3B4"/>
     <circle cx="350" cy="44" r="22" fill="#FFC93C" stroke="#3A2A1F" stroke-width="3"/>
     <g stroke="#3A2A1F" stroke-width="2"><path d="M30 230 v-30 M90 250 v-30 M330 240 v-30 M370 210 v-24" stroke="#2FA88A" stroke-width="3"/>
     <g fill="#D8483E"><circle cx="30" cy="196" r="9"/><circle cx="330" cy="206" r="9"/></g><g fill="#FFC2CE"><circle cx="90" cy="216" r="9"/><circle cx="370" cy="182" r="8"/></g></g>
     <g fill="#FFC93C"><circle cx="30" cy="196" r="3"/><circle cx="90" cy="216" r="3"/><circle cx="330" cy="206" r="3"/><circle cx="370" cy="182" r="3"/></g>
     ${ck(40,84,1.05)}
     <g transform="translate(40 84) scale(1.05)"><path d="M42 72 q8 8 16 0" stroke="#3A2A1F" stroke-width="2.5" fill="none"/></g>
     <path d="M150 140 v-34" stroke="#2FA88A" stroke-width="3"/><g stroke="#3A2A1F" stroke-width="2"><circle cx="150" cy="94" r="7" fill="#FFC2CE"/><circle cx="160" cy="102" r="7" fill="#FFC2CE"/><circle cx="140" cy="102" r="7" fill="#FFC2CE"/><circle cx="150" cy="110" r="7" fill="#FFC2CE"/><circle cx="150" cy="102" r="5" fill="#FFC93C"/></g>
     <ellipse cx="146" cy="146" rx="16" ry="8" fill="#FFD84D" stroke="#3A2A1F" stroke-width="3" transform="rotate(-50 146 146)"/>
     ${ck(240,96,1.0)}
     <g transform="translate(240 96)"><ellipse cx="34" cy="50" rx="7" ry="8" fill="#FFD84D"/><ellipse cx="66" cy="50" rx="7" ry="8" fill="#FFD84D"/><path d="M27 53 q7 -10 14 0 M59 53 q7 -10 14 0" stroke="#3A2A1F" stroke-width="3" fill="none" stroke-linecap="round"/></g>
     <g transform="translate(-62 44)"><path d="M232 160 q0 34 30 34 h22 q30 0 30 -34z" fill="#C99A62" stroke="#3A2A1F" stroke-width="3"/><path d="M242 160 q30 -46 62 0" stroke="#3A2A1F" stroke-width="3" fill="none"/>
     <g stroke="#3A2A1F" stroke-width="2"><circle cx="252" cy="158" r="7" fill="#D8483E"/><circle cx="270" cy="154" r="7" fill="#fff"/><circle cx="288" cy="158" r="7" fill="#FFC2CE"/></g></g>
     <g fill="#D8483E" stroke="#3A2A1F" stroke-width="2"><path d="M190 50 c0 -8 12 -8 12 0 c0 -8 12 -8 12 0 c0 10 -12 14 -12 18 c0 -4 -12 -8 -12 -18z"/></g>`,
    `<rect width="400" height="260" fill="#4A4E7E"/>
     <circle cx="56" cy="44" r="22" fill="#FFF3B0"/><circle cx="66" cy="38" r="20" fill="#4A4E7E"/>
     <g fill="#FFF3B0"><circle cx="140" cy="30" r="2.5"/><circle cx="220" cy="54" r="2"/><circle cx="110" cy="80" r="2"/></g>
     <path d="M270 210 v-110 q0 -60 50 -60 q50 0 50 60 v110 l-14 -14 l-12 14 l-12 -14 l-12 14 l-12 -14 l-12 14 l-12 -14z" fill="#F4F4FA" stroke="#3A2A1F" stroke-width="3" stroke-linejoin="round"/>
     <ellipse cx="302" cy="96" rx="8" ry="12" fill="#3A2A1F"/><ellipse cx="338" cy="96" rx="8" ry="12" fill="#3A2A1F"/><ellipse cx="320" cy="132" rx="12" ry="14" fill="#3A2A1F"/>
     <path d="M262 120 l-22 -20 M378 120 l14 -18" stroke="#F4F4FA" stroke-width="6" stroke-linecap="round"/>
     ${ck(60,98,1.15)}
     <g transform="translate(60 98) scale(1.15)"><circle cx="34" cy="50" r="9" fill="#fff" stroke="#3A2A1F" stroke-width="2"/><circle cx="66" cy="50" r="9" fill="#fff" stroke="#3A2A1F" stroke-width="2"/><circle cx="36" cy="52" r="3.5" fill="#3A2A1F"/><circle cx="68" cy="52" r="3.5" fill="#3A2A1F"/><path d="M24 36 l14 -5 M76 36 l-14 -5" stroke="#3A2A1F" stroke-width="3" stroke-linecap="round"/><path d="M40 74 l4 -4 l4 4 l4 -4 l4 4 l4 -4" stroke="#3A2A1F" stroke-width="2.5" fill="none"/><path d="M22 60 q4 12 0 18 q-4 -6 0 -18z M78 60 q4 12 0 18 q-4 -6 0 -18z" fill="#7FB3E8" stroke="#3A2A1F" stroke-width="1.5"/><ellipse cx="8" cy="54" rx="9" ry="14" fill="#FFD84D" stroke="#3A2A1F" stroke-width="3"/><ellipse cx="92" cy="54" rx="9" ry="14" fill="#FFD84D" stroke="#3A2A1F" stroke-width="3"/></g>
     <path d="M44 140 l-12 -4 M42 160 l-14 2 M196 140 l12 -4 M198 160 l14 2" stroke="#FFF3B0" stroke-width="4" stroke-linecap="round"/>
     <text x="200" y="110" font-family="Jua" font-size="50" fill="#FFC93C">!</text>`,
    `<rect width="400" height="260" fill="#FFF8E6"/>
     <rect x="180" y="20" width="200" height="170" rx="8" fill="#B9D6F0" stroke="#C99A62" stroke-width="10"/><path d="M280 20 v170 M180 105 h200" stroke="#C99A62" stroke-width="8"/>
     <path d="M196 64 q0 -20 22 -18 q8 -16 28 -10 q22 -6 26 14 q16 2 10 16z" fill="#fff" stroke="#3A2A1F" stroke-width="2.5"/>
     <path d="M290 70 q0 -20 22 -18 q8 -16 28 -10 q22 -6 26 14 q16 2 10 16z" fill="#fff" stroke="#3A2A1F" stroke-width="2.5"/>
     <g stroke="#4FA3E0" stroke-width="3.5" stroke-linecap="round"><path d="M206 84 l-4 12 M232 80 l-4 12 M258 84 l-4 12 M300 92 l-4 12 M328 88 l-4 12 M356 92 l-4 12 M210 122 l-4 12 M240 130 l-4 12 M266 120 l-4 12 M300 124 l-4 12 M330 134 l-4 12 M356 120 l-4 12 M216 160 l-4 12 M250 166 l-4 12 M306 160 l-4 12 M346 166 l-4 12"/></g>
     <rect x="170" y="190" width="220" height="14" rx="4" fill="#C99A62" stroke="#3A2A1F" stroke-width="3"/>
     ${ck(26,110,1.15)}
     <g transform="translate(26 110) scale(1.15)"><circle cx="36" cy="47" r="2.2" fill="#fff"/><circle cx="68" cy="47" r="2.2" fill="#fff"/><ellipse cx="50" cy="70" rx="7" ry="8" fill="#7A2E1F" stroke="#3A2A1F" stroke-width="2.5"/><polygon points="42,57 58,57 50,63" fill="#FF9F43" stroke="#3A2A1F" stroke-width="2"/><ellipse cx="104" cy="40" rx="20" ry="8" fill="#FFD84D" stroke="#3A2A1F" stroke-width="3" transform="rotate(-25 104 40)"/></g>
     <text x="60" y="90" font-family="Jua" font-size="54" fill="#D8483E">!</text>`,
  ];
  NK_PICS[8] = [
    // 1 I don't like it: 브로콜리 접시를 밀어내며 찡그린 병아리
    `<rect width="400" height="260" fill="#F2FBEF"/><rect x="30" y="196" width="340" height="50" rx="14" fill="#C99A62" stroke="#3A2A1F" stroke-width="3"/>
     ${ck(60,74,1.2)}
     <g transform="translate(60 74) scale(1.2)"><path d="M22 38 L40 42 M78 38 L60 42" stroke="#3A2A1F" stroke-width="3.5" stroke-linecap="round"/><path d="M40 80 q5 -5 10 0 q5 5 10 0" stroke="#3A2A1F" stroke-width="3" fill="none" stroke-linecap="round"/></g>
     <ellipse cx="265" cy="196" rx="62" ry="14" fill="#fff" stroke="#3A2A1F" stroke-width="3"/>
     <g stroke="#3A2A1F" stroke-width="2.5"><rect x="258" y="168" width="14" height="26" fill="#7FBF6A"/><circle cx="252" cy="164" r="14" fill="#2FA88A"/><circle cx="278" cy="164" r="14" fill="#2FA88A"/><circle cx="265" cy="152" r="15" fill="#2FA88A"/></g>
     <path d="M196 150 h26 M210 140 l14 10 l-14 10" stroke="#3A2A1F" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
     <g transform="translate(196 22)"><path d="M0 0 h100 a12 12 0 0 1 12 12 v34 a12 12 0 0 1 -12 12 h-70 l-18 16 v-16 h-12 a12 12 0 0 1 -12 -12 v-34 a12 12 0 0 1 12 -12z" fill="#fff" stroke="#3A2A1F" stroke-width="2.5"/><path d="M38 14 l30 30 M68 14 l-30 30" stroke="#D8483E" stroke-width="7" stroke-linecap="round"/></g>`,
    // 2 You hurt my feelings: 놀리는 친구 + 눈물 흘리는 병아리, 깨진 하트
    `<rect width="400" height="260" fill="#EEF4FF"/><rect y="220" width="400" height="40" fill="#CFE0F5"/>
     ${ck(30,100,1.05)}${ck(240,100,1.15)}
     <g transform="translate(30 100) scale(1.05)"><ellipse cx="34" cy="50" rx="6" ry="8" fill="#FFD84D"/><ellipse cx="66" cy="50" rx="6" ry="8" fill="#FFD84D"/><path d="M28 52 l6 -5 l6 5 M60 52 l6 -5 l6 5" stroke="#3A2A1F" stroke-width="3" fill="none"/><ellipse cx="50" cy="78" rx="8" ry="6" fill="#B23A3A" stroke="#3A2A1F" stroke-width="2.5"/></g>
     <ellipse cx="128" cy="160" rx="22" ry="8" fill="#FFD84D" stroke="#3A2A1F" stroke-width="3" transform="rotate(-20 128 160)"/><path d="M164 120 l14 -8 M166 140 l16 0 M164 160 l14 8" stroke="#D8483E" stroke-width="3.5" stroke-linecap="round"/>
     <g transform="translate(240 100) scale(1.15)"><path d="M24 40 L40 34 M76 40 L60 34" stroke="#3A2A1F" stroke-width="3.5" stroke-linecap="round"/><path d="M30 58 q-6 10 0 14 q6 -4 0 -14z M70 58 q-6 10 0 14 q6 -4 0 -14z" fill="#4FA3E0" stroke="#3A2A1F" stroke-width="1.5"/><path d="M42 80 q8 -7 16 0" stroke="#3A2A1F" stroke-width="3" fill="none" stroke-linecap="round"/></g>
     <g transform="translate(262 18)" stroke="#3A2A1F" stroke-width="3" stroke-linejoin="round"><path d="M34 70 L4 38 A17 17 0 0 1 34 14 L28 30 L38 42 L30 56z" fill="#D8483E"/><path d="M42 70 L72 38 A17 17 0 0 0 42 14 L48 30 L38 42 L46 56z" fill="#D8483E" transform="translate(6 4) rotate(8 42 42)"/></g>`,
    // 3 I love dogs: 강아지와 하트
    `<rect width="400" height="260" fill="#FFF3F0"/><rect y="214" width="400" height="46" fill="#BFE3B0"/>
     ${ck(40,92,1.15)}
     <g transform="translate(40 92) scale(1.15)"><ellipse cx="34" cy="50" rx="6" ry="8" fill="#FFD84D"/><ellipse cx="66" cy="50" rx="6" ry="8" fill="#FFD84D"/><path d="M28 52 q6 -8 12 0 M60 52 q6 -8 12 0" stroke="#3A2A1F" stroke-width="3" fill="none"/></g>
     <g stroke="#3A2A1F" stroke-width="3"><path d="M330 170 q30 -20 24 -44" fill="none" stroke-linecap="round"/><ellipse cx="290" cy="186" rx="52" ry="34" fill="#E0B07A"/><rect x="254" y="200" width="18" height="30" rx="8" fill="#E0B07A"/><rect x="304" y="200" width="18" height="30" rx="8" fill="#E0B07A"/><circle cx="238" cy="140" r="40" fill="#E0B07A"/><ellipse cx="204" cy="140" rx="14" ry="28" fill="#9B6A3E" transform="rotate(20 204 140)"/><ellipse cx="272" cy="140" rx="14" ry="28" fill="#9B6A3E" transform="rotate(-20 272 140)"/><ellipse cx="238" cy="158" rx="18" ry="13" fill="#FFF8E6"/></g>
     <circle cx="224" cy="134" r="5" fill="#3A2A1F"/><circle cx="252" cy="134" r="5" fill="#3A2A1F"/><ellipse cx="238" cy="150" rx="7" ry="5" fill="#3A2A1F"/><path d="M236 160 q2 12 8 6" fill="#FF8FA3" stroke="#3A2A1F" stroke-width="2"/>
     <g fill="#D8483E" stroke="#3A2A1F" stroke-width="2.5"><path id="h8" d="M0 6 a6 6 0 0 1 12 0 a6 6 0 0 1 12 0 q0 10 -12 18 q-12 -8 -12 -18z" transform="translate(166 44) scale(1.6)"/><use href="#h8" transform="translate(-50 -20) scale(.7)"/><use href="#h8" transform="translate(140 -10) scale(.8)"/></g>`,
    // 4 I need my jacket: 바람 부는 밖을 보며 걸린 자켓을 가리키는 병아리
    `<rect width="400" height="260" fill="#E8F1FB"/>
     <rect x="22" y="30" width="120" height="190" fill="#9DBCE0" stroke="#3A2A1F" stroke-width="3"/><path d="M22 220 v-190 l40 14 v190z" fill="#C99A62" stroke="#3A2A1F" stroke-width="3" transform="translate(-4 -14)"/>
     <path d="M76 70 q20 -10 40 0 q12 6 22 -2 M70 110 q24 -10 44 0 q12 6 24 -2 M76 150 q20 -10 40 0" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/><g fill="#fff"><circle cx="90" cy="90" r="5"/><circle cx="124" cy="132" r="5"/><circle cx="96" cy="186" r="5"/></g>
     ${ck(160,110,1.1)}
     <g transform="translate(160 110) scale(1.1)"><path d="M24 40 L40 36 M76 40 L60 36" stroke="#3A2A1F" stroke-width="3" stroke-linecap="round"/><path d="M42 80 q4 -4 8 0 q4 4 8 0" stroke="#3A2A1F" stroke-width="2.5" fill="none"/></g>
     <path d="M152 140 l-12 -4 M152 160 l-14 2" stroke="#4FA3E0" stroke-width="4" stroke-linecap="round"/>
     <circle cx="328" cy="52" r="7" fill="#C99A62" stroke="#3A2A1F" stroke-width="3"/>
     <path d="M310 58 l-30 18 l6 80 h84 l6 -80 l-30 -18 l-8 10 h-20z" fill="#D8483E" stroke="#3A2A1F" stroke-width="3" stroke-linejoin="round"/><path d="M328 70 v86" stroke="#3A2A1F" stroke-width="2.5"/><g fill="#FFC93C" stroke="#3A2A1F" stroke-width="1.5"><circle cx="336" cy="96" r="4"/><circle cx="336" cy="120" r="4"/></g>
     <path d="M270 150 q-6 -10 6 -20" stroke="#3A2A1F" stroke-width="3" fill="none" stroke-linecap="round"/><polygon points="270,124 284,128 276,138" fill="#3A2A1F"/>`,
    // 5 Don't look at my card: 친구가 옆에서 내 카드를 훔쳐보고, 나는 카드를 가리며 "!"
    `<rect width="400" height="260" fill="#FFFBEA"/><rect x="20" y="206" width="360" height="40" rx="14" fill="#2FA88A" stroke="#3A2A1F" stroke-width="3"/>
     ${ck(30,96,1.15)}${ck(250,96,1.1)}
     <g transform="translate(142 140)"><g transform="rotate(-18)"><use href="#card"/></g><g transform="translate(16 -4)"><use href="#card"/></g><g transform="translate(34 2) rotate(16)"><use href="#card"/></g></g>
     <g transform="translate(30 96) scale(1.15)"><path d="M22 36 L42 44 M78 36 L58 44" stroke="#3A2A1F" stroke-width="3.5" stroke-linecap="round"/><path d="M42 80 h16" stroke="#3A2A1F" stroke-width="3" stroke-linecap="round"/></g>
     <g transform="translate(250 96) scale(1.1)"><ellipse cx="34" cy="50" rx="6" ry="8" fill="#FFD84D"/><ellipse cx="66" cy="50" rx="6" ry="8" fill="#FFD84D"/><ellipse cx="29" cy="50" rx="4.5" ry="6" fill="#3A2A1F"/><ellipse cx="61" cy="50" rx="4.5" ry="6" fill="#3A2A1F"/></g>
     <path d="M280 152 Q250 140 216 160" stroke="#3A2A1F" stroke-width="2.5" fill="none" stroke-dasharray="6 6"/><polygon points="214,153 206,164 218,166" fill="#3A2A1F"/>
     <g transform="translate(20 14)"><path d="M0 0 h70 a12 12 0 0 1 12 12 v34 a12 12 0 0 1 -12 12 h-30 l-6 18 l-14 -18 h-20 a12 12 0 0 1 -12 -12 v-34 a12 12 0 0 1 12 -12z" fill="#fff" stroke="#3A2A1F" stroke-width="2.5"/><text x="35" y="46" text-anchor="middle" font-family="Jua" font-size="40" fill="#D8483E">!!</text></g>`,
    // 6 I'm really mad: 붉어진 얼굴, 성난 눈썹, 머리 위 김, 화난 표시
    `<rect width="400" height="260" fill="#FFE9E3"/>
     <g fill="#FFB199"><path d="M200 130 L120 40 L170 70 L160 10 L200 60 L240 10 L230 70 L280 40z"/><path d="M200 130 L110 200 L170 180 L150 250 L200 200 L250 250 L230 180 L290 200z"/></g>
     ${ck(130,66,1.4)}
     <g transform="translate(130 66) scale(1.4)"><ellipse cx="50" cy="55" rx="44" ry="42" fill="#D8483E" opacity=".28"/><path d="M20 34 L42 44 M80 34 L58 44" stroke="#3A2A1F" stroke-width="4" stroke-linecap="round"/><path d="M38 84 q12 -10 24 0" stroke="#3A2A1F" stroke-width="3" fill="none" stroke-linecap="round"/></g>
     <g fill="#fff" stroke="#3A2A1F" stroke-width="2.5"><path d="M150 40 q-14 -6 -6 -20 q10 -10 20 0 q8 -10 16 2 q4 14 -10 18z"/><path d="M236 40 q-14 -6 -6 -20 q10 -10 20 0 q8 -10 16 2 q4 14 -10 18z"/></g>
     <g stroke="#D8483E" stroke-width="5" stroke-linecap="round" transform="translate(300 80)"><path d="M0 12 q12 0 12 -12 M24 0 q0 12 12 12 M36 24 q-12 0 -12 12 M12 36 q0 -12 -12 -12"/></g>
     <path d="M86 110 l-20 -8 M86 140 h-24 M86 170 l-20 8 M318 160 l20 8 M316 190 l18 14" stroke="#3A2A1F" stroke-width="4" stroke-linecap="round"/>`,
    // 7 Sorry about that: 친구 필통을 떨어뜨려 연필이 쏟아짐, 땀 흘리며 미안한 병아리
    `<rect width="400" height="260" fill="#F5F0FF"/><rect y="214" width="400" height="46" fill="#E3D8F5"/>
     ${ck(36,96,1.1)}${ck(260,96,1.05)}
     <g transform="translate(36 96) scale(1.1)"><path d="M24 40 L40 36 M76 40 L60 36" stroke="#3A2A1F" stroke-width="3" stroke-linecap="round"/><path d="M42 80 q8 -6 16 0" stroke="#3A2A1F" stroke-width="3" fill="none"/><path d="M86 18 q-7 11 0 15 q7 -4 0 -15z" fill="#7FB3E8" stroke="#3A2A1F" stroke-width="2"/></g>
     <g transform="translate(260 96) scale(1.05)"><ellipse cx="50" cy="78" rx="6" ry="6" fill="#B23A3A" stroke="#3A2A1F" stroke-width="2.5"/></g>
     <rect x="150" y="200" width="80" height="26" rx="8" fill="#4FA3E0" stroke="#3A2A1F" stroke-width="3" transform="rotate(-12 190 213)"/>
     <g stroke="#3A2A1F" stroke-width="2.5"><rect x="160" y="168" width="44" height="9" rx="2" fill="#FFC93C" transform="rotate(-30 182 172)"/><rect x="200" y="180" width="44" height="9" rx="2" fill="#D8483E" transform="rotate(20 222 184)"/><rect x="232" y="206" width="40" height="9" rx="2" fill="#2FA88A" transform="rotate(-8 252 210)"/></g>
     <path d="M160 150 l-6 -12 M190 144 v-14 M220 150 l6 -12" stroke="#3A2A1F" stroke-width="3" stroke-linecap="round"/>
     <g transform="translate(286 20)"><path d="M0 0 h70 a12 12 0 0 1 12 12 v30 a12 12 0 0 1 -12 12 h-46 l-12 14 v-14 h-12 a12 12 0 0 1 -12 -12 v-30 a12 12 0 0 1 12 -12z" fill="#fff" stroke="#3A2A1F" stroke-width="2.5"/><text x="35" y="42" text-anchor="middle" font-family="Jua" font-size="34" fill="#D8483E">!</text></g>`,
  ];
  NK_PICS[9] = [
    // 1 Let's go outside: 교실 칠판 옆에서 해 뜬 바깥 문을 가리키는 신난 병아리
    `<rect width="400" height="260" fill="#FFF3D6"/><rect y="224" width="400" height="36" fill="#C99A62"/>
     <rect x="20" y="30" width="130" height="84" rx="6" fill="#2F6B55" stroke="#3A2A1F" stroke-width="3"/><path d="M36 56 h50 M36 76 h70 M36 96 h40" stroke="#E8F5EE" stroke-width="3" stroke-linecap="round" opacity=".7"/>
     <rect x="268" y="40" width="110" height="184" fill="#BFE3FF" stroke="#3A2A1F" stroke-width="3"/><rect x="268" y="180" width="110" height="44" fill="#7FCB6A"/><circle cx="350" cy="76" r="18" fill="#FFC93C" stroke="#3A2A1F" stroke-width="2.5"/>
     <rect x="296" y="136" width="10" height="46" fill="#9B6A3E" stroke="#3A2A1F" stroke-width="2.5"/><circle cx="301" cy="124" r="26" fill="#2FA88A" stroke="#3A2A1F" stroke-width="2.5"/><path d="M268 224 v-184 l-30 14 v184z" fill="#C99A62" stroke="#3A2A1F" stroke-width="3" transform="translate(0 -14)"/>
     ${ck(110,110,1.1)}
     <g transform="translate(110 110) scale(1.1)"><ellipse cx="34" cy="50" rx="6" ry="8" fill="#FFD84D"/><ellipse cx="66" cy="50" rx="6" ry="8" fill="#FFD84D"/><path d="M28 52 q6 -8 12 0 M60 52 q6 -8 12 0" stroke="#3A2A1F" stroke-width="3" fill="none"/><ellipse cx="50" cy="78" rx="8" ry="6" fill="#B23A3A" stroke="#3A2A1F" stroke-width="2.5"/><ellipse cx="104" cy="44" rx="20" ry="8" fill="#FFD84D" stroke="#3A2A1F" stroke-width="3" transform="rotate(-25 104 44)"/></g>
     <path d="M90 140 l-14 -6 M90 160 h-16 M90 180 l-14 6" stroke="#3A2A1F" stroke-width="3.5" stroke-linecap="round"/>
     <path d="M170 92 q30 -40 66 -16" stroke="#D8483E" stroke-width="4" fill="none" stroke-linecap="round"/><polygon points="240,66 246,82 230,82" fill="#D8483E"/>`,
    // 2 See ya: 손 흔들며 서로 반대쪽으로 가는 두 친구
    `<rect width="400" height="260" fill="#FFE7D1"/><circle cx="200" cy="200" r="60" fill="#FFC93C" opacity=".6"/><rect y="200" width="400" height="60" fill="#BFE3B0"/>
     ${ck(30,96,1.05)}${ck(265,96,1.05)}
     <g transform="translate(30 96) scale(1.05)"><ellipse cx="34" cy="50" rx="6" ry="8" fill="#FFD84D"/><ellipse cx="66" cy="50" rx="6" ry="8" fill="#FFD84D"/><path d="M28 52 q6 -8 12 0 M60 52 q6 -8 12 0" stroke="#3A2A1F" stroke-width="3" fill="none"/><ellipse cx="96" cy="30" rx="9" ry="18" fill="#FFD84D" stroke="#3A2A1F" stroke-width="3" transform="rotate(25 96 30)"/><path d="M112 8 q8 8 4 18 M120 2 q12 12 6 28" stroke="#3A2A1F" stroke-width="2.5" fill="none" stroke-linecap="round"/></g>
     <g transform="translate(265 96) scale(1.05)"><ellipse cx="34" cy="50" rx="6" ry="8" fill="#FFD84D"/><ellipse cx="66" cy="50" rx="6" ry="8" fill="#FFD84D"/><path d="M28 52 q6 -8 12 0 M60 52 q6 -8 12 0" stroke="#3A2A1F" stroke-width="3" fill="none"/><ellipse cx="4" cy="30" rx="9" ry="18" fill="#FFD84D" stroke="#3A2A1F" stroke-width="3" transform="rotate(-25 4 30)"/><path d="M-12 8 q-8 8 -4 18 M-20 2 q-12 12 -6 28" stroke="#3A2A1F" stroke-width="2.5" fill="none" stroke-linecap="round"/></g>
     <g stroke="#3A2A1F" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="M120 230 h-80 M54 220 l-14 10 l14 10"/><path d="M280 230 h80 M346 220 l14 10 l-14 10"/></g>
     <g fill="#D8483E" stroke="#3A2A1F" stroke-width="2.5"><path d="M0 6 a6 6 0 0 1 12 0 a6 6 0 0 1 12 0 q0 10 -12 18 q-12 -8 -12 -18z" transform="translate(178 60) scale(1.8)"/></g>`,
    // 3 I'm gonna take out my book: 종이 울리고, 가방에서 책을 꺼내는 병아리
    `<rect width="400" height="260" fill="#EEF4FF"/><rect x="40" y="186" width="320" height="22" rx="6" fill="#C99A62" stroke="#3A2A1F" stroke-width="3"/><path d="M70 208 v40 M330 208 v40" stroke="#3A2A1F" stroke-width="6"/>
     <g transform="translate(50 30)"><path d="M10 40 q0 -34 24 -34 q24 0 24 34 l6 8 h-60z" fill="#FFC93C" stroke="#3A2A1F" stroke-width="3" stroke-linejoin="round"/><circle cx="34" cy="54" r="6" fill="#FFC93C" stroke="#3A2A1F" stroke-width="2.5"/><path d="M-4 14 l-10 -6 M-6 32 h-12 M72 14 l10 -6 M74 32 h12" stroke="#3A2A1F" stroke-width="3" stroke-linecap="round"/></g>
     ${ck(240,82,1.05)}
     <g transform="translate(240 82) scale(1.05)"><ellipse cx="34" cy="50" rx="6" ry="8" fill="#FFD84D"/><ellipse cx="66" cy="50" rx="6" ry="8" fill="#FFD84D"/><ellipse cx="30" cy="54" rx="4.5" ry="6" fill="#3A2A1F"/><ellipse cx="62" cy="54" rx="4.5" ry="6" fill="#3A2A1F"/><path d="M42 78 q8 6 16 0" stroke="#3A2A1F" stroke-width="3" fill="none"/></g>
     <g transform="translate(148 76) rotate(-8)"><rect width="46" height="60" rx="4" fill="#4FA3E0" stroke="#3A2A1F" stroke-width="3"/><rect x="8" y="10" width="30" height="14" rx="3" fill="#fff" stroke="#3A2A1F" stroke-width="2"/><path d="M6 0 v60" stroke="#3A2A1F" stroke-width="2.5"/></g><rect x="128" y="126" width="84" height="62" rx="14" fill="#D8483E" stroke="#3A2A1F" stroke-width="3"/><path d="M146 126 q24 -26 48 0" stroke="#3A2A1F" stroke-width="3" fill="none"/><rect x="146" y="150" width="48" height="16" rx="4" fill="#FFC93C" stroke="#3A2A1F" stroke-width="2.5"/>
     
     <path d="M120 112 v-46 M110 76 l10 -12 l10 12" stroke="#2FA88A" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
    // 4 How many letters are in that word: 빈 글자 칸들을 세며 갸웃하는 병아리
    `<rect width="400" height="260" fill="#F2FBEF"/>
     <rect x="30" y="20" width="340" height="110" rx="10" fill="#fff" stroke="#3A2A1F" stroke-width="3"/>
     <g fill="#FFF3D6" stroke="#3A2A1F" stroke-width="2.5"><rect x="52" y="60" width="50" height="50" rx="8"/><rect x="112" y="60" width="50" height="50" rx="8"/><rect x="172" y="60" width="50" height="50" rx="8"/><rect x="232" y="60" width="50" height="50" rx="8"/><rect x="292" y="60" width="50" height="50" rx="8"/></g>
     <g stroke="#9C8A80" stroke-width="3" fill="none" stroke-linecap="round"><path d="M66 86 q6 -12 12 0 q6 12 12 0 M126 86 q6 -12 12 0 q6 12 12 0 M186 86 q6 -12 12 0 q6 12 12 0 M246 86 q6 -12 12 0 q6 12 12 0 M306 86 q6 -12 12 0 q6 12 12 0"/></g>
     <g font-family="Jua" font-size="18" fill="#4FA3E0" text-anchor="middle"><text x="77" y="50">1</text><text x="137" y="50">2</text><text x="197" y="50">3</text></g><g font-family="Jua" font-size="20" fill="#D8483E" text-anchor="middle"><text x="257" y="51">?</text><text x="317" y="51">?</text></g>
     ${ck(90,148,1.05)}
     <g transform="translate(90 148) scale(1.05)"><path d="M24 40 L40 36 M60 34 L76 38" stroke="#3A2A1F" stroke-width="3" stroke-linecap="round"/><ellipse cx="96" cy="34" rx="8" ry="16" fill="#FFD84D" stroke="#3A2A1F" stroke-width="3" transform="rotate(20 96 34)"/></g>
     <g transform="translate(232 152)"><path d="M14 0 h80 a12 12 0 0 1 12 12 v34 a12 12 0 0 1 -12 12 h-66 a12 12 0 0 1 -12 -12 v-12 l-16 -6 l16 -6 v-10 a12 12 0 0 1 12 -12z" fill="#fff" stroke="#3A2A1F" stroke-width="2.5"/><text x="60" y="44" text-anchor="middle" font-family="Jua" font-size="40" fill="#D8483E">?</text></g>`,
    // 5 Have a good one: 안경 쓴 선생님 병아리와 인사하고 하교하는 학생 병아리, 해님
    `<rect width="400" height="260" fill="#FFFBEA"/><rect y="220" width="400" height="40" fill="#E9DCC0"/>
     <g transform="translate(200 40)"><circle r="22" fill="#FFC93C" stroke="#3A2A1F" stroke-width="2.5"/><path d="M0 -30 v-8 M0 30 v8 M-30 0 h-8 M30 0 h8 M-21 -21 l-6 -6 M21 -21 l6 -6 M-21 21 l-6 6 M21 21 l6 6" stroke="#FFC93C" stroke-width="4" stroke-linecap="round"/><path d="M-8 4 q8 8 16 0" stroke="#3A2A1F" stroke-width="2.5" fill="none"/></g>
     ${ck(240,62,1.45)}
     <g transform="translate(240 62) scale(1.45)"><g fill="none" stroke="#3A2A1F" stroke-width="2.5"><circle cx="34" cy="50" r="11"/><circle cx="66" cy="50" r="11"/><path d="M45 50 h10"/></g><path d="M44 74 q6 4 12 0" stroke="#3A2A1F" stroke-width="2.5" fill="none"/><ellipse cx="2" cy="40" rx="8" ry="16" fill="#FFD84D" stroke="#3A2A1F" stroke-width="2.5" transform="rotate(-25 2 40)"/></g>
     <rect x="40" y="128" width="40" height="56" rx="10" fill="#4FA3E0" stroke="#3A2A1F" stroke-width="3"/>
     ${ck(60,118,0.95)}
     <g transform="translate(60 118) scale(.95)"><ellipse cx="34" cy="50" rx="6" ry="8" fill="#FFD84D"/><ellipse cx="66" cy="50" rx="6" ry="8" fill="#FFD84D"/><path d="M28 52 q6 -8 12 0 M60 52 q6 -8 12 0" stroke="#3A2A1F" stroke-width="3" fill="none"/><ellipse cx="96" cy="28" rx="9" ry="18" fill="#FFD84D" stroke="#3A2A1F" stroke-width="3" transform="rotate(25 96 28)"/><path d="M112 6 q8 8 4 18" stroke="#3A2A1F" stroke-width="2.5" fill="none" stroke-linecap="round"/></g>
     <path d="M60 236 h-40 M32 226 l-12 10 l12 10" stroke="#3A2A1F" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
    // 6 I forgot: 머리를 긁으며 비어 있는 생각 풍선, 땀
    `<rect width="400" height="260" fill="#F5F0FF"/>
     ${ck(60,110,1.2)}
     <g transform="translate(60 110) scale(1.2)"><path d="M24 42 L40 35 M60 35 L76 42" stroke="#3A2A1F" stroke-width="3" stroke-linecap="round"/><path d="M42 80 q4 -4 8 0 q4 4 8 0" stroke="#3A2A1F" stroke-width="2.5" fill="none"/><ellipse cx="88" cy="14" rx="8" ry="16" fill="#FFD84D" stroke="#3A2A1F" stroke-width="3" transform="rotate(35 88 14)"/><path d="M8 20 q-7 11 0 15 q7 -4 0 -15z" fill="#7FB3E8" stroke="#3A2A1F" stroke-width="2"/></g>
     <g fill="#fff" stroke="#3A2A1F" stroke-width="2.5"><circle cx="180" cy="110" r="7"/><circle cx="200" cy="90" r="10"/><path d="M220 20 q20 -18 50 -6 q34 -14 56 10 q34 8 20 40 q12 30 -24 36 q-20 20 -52 6 q-34 12 -50 -14 q-30 -12 -10 -38 q-8 -24 10 -34z"/></g>
     <rect x="250" y="34" width="70" height="62" rx="6" fill="#FFF8E6" stroke="#3A2A1F" stroke-width="2.5" stroke-dasharray="6 5"/><text x="285" y="82" text-anchor="middle" font-family="Jua" font-size="46" fill="#D8483E">?</text>`,
    // 7 Who's that: 문가에 처음 보는 그림자 사람, 가리키며 속삭이는 두 병아리
    `<rect width="400" height="260" fill="#E8F1FB"/><rect y="226" width="400" height="34" fill="#C9D9EE"/>
     <rect x="270" y="30" width="110" height="196" fill="#fff" stroke="#3A2A1F" stroke-width="3"/>
     <g fill="#8A8FA8" stroke="#3A2A1F" stroke-width="3"><circle cx="325" cy="84" r="28"/><path d="M285 226 q0 -110 40 -110 q40 0 40 110z"/></g><text x="325" y="96" text-anchor="middle" font-family="Jua" font-size="34" fill="#fff">?</text>
     ${ck(20,116,1.0)}${ck(120,116,1.0)}
     <g transform="translate(20 116)"><ellipse cx="34" cy="50" rx="6" ry="8" fill="#FFD84D"/><ellipse cx="66" cy="50" rx="6" ry="8" fill="#FFD84D"/><ellipse cx="38" cy="50" rx="4.5" ry="6" fill="#3A2A1F"/><ellipse cx="70" cy="50" rx="4.5" ry="6" fill="#3A2A1F"/><ellipse cx="94" cy="62" rx="8" ry="14" fill="#FFD84D" stroke="#3A2A1F" stroke-width="3" transform="rotate(-40 94 62)"/></g>
     <g transform="translate(120 116)"><ellipse cx="34" cy="50" rx="6" ry="8" fill="#FFD84D"/><ellipse cx="66" cy="50" rx="6" ry="8" fill="#FFD84D"/><ellipse cx="39" cy="50" rx="4.5" ry="6" fill="#3A2A1F"/><ellipse cx="71" cy="50" rx="4.5" ry="6" fill="#3A2A1F"/><ellipse cx="108" cy="52" rx="22" ry="8" fill="#FFD84D" stroke="#3A2A1F" stroke-width="3" transform="rotate(-10 108 52)"/></g>
     <g transform="translate(100 24)"><path d="M12 0 h76 a12 12 0 0 1 12 12 v34 a12 12 0 0 1 -12 12 h-32 l-10 16 l-6 -16 h-28 a12 12 0 0 1 -12 -12 v-34 a12 12 0 0 1 12 -12z" fill="#fff" stroke="#3A2A1F" stroke-width="2.5"/><text x="50" y="46" text-anchor="middle" font-family="Jua" font-size="40" fill="#D8483E">?</text></g>`,
  ];
  NK_PICS[10] = [
    // 1 Time for bed: 밤하늘 달·별, 9시 시계, 침대에서 하품하는 병아리
    `<rect width="400" height="260" fill="#3E4C86"/>
     <path d="M330 22 a30 30 0 1 0 26 44 a24 24 0 1 1 -26 -44z" fill="#FFE27A" stroke="#3A2A1F" stroke-width="2.5"/>
     <g fill="#FFE27A"><circle cx="40" cy="30" r="4"/><circle cx="120" cy="20" r="3"/><circle cx="250" cy="40" r="4"/><circle cx="380" cy="110" r="3"/><circle cx="200" cy="16" r="3"/></g>
     <g transform="translate(60 70)"><circle r="30" fill="#fff" stroke="#3A2A1F" stroke-width="3"/><path d="M0 0 v-20 M0 0 h-16" stroke="#3A2A1F" stroke-width="3.5" stroke-linecap="round"/><circle r="3" fill="#3A2A1F"/></g>
     <rect x="80" y="160" width="270" height="56" rx="12" fill="#C99A62" stroke="#3A2A1F" stroke-width="3"/><rect x="80" y="130" width="22" height="110" rx="8" fill="#C99A62" stroke="#3A2A1F" stroke-width="3"/><rect x="336" y="150" width="22" height="90" rx="8" fill="#C99A62" stroke="#3A2A1F" stroke-width="3"/>
     <rect x="108" y="138" width="72" height="34" rx="14" fill="#fff" stroke="#3A2A1F" stroke-width="3"/>
     ${ck(110,70,1.05)}
     <g transform="translate(110 70) scale(1.05)"><ellipse cx="34" cy="50" rx="6" ry="8" fill="#FFD84D"/><ellipse cx="66" cy="50" rx="6" ry="8" fill="#FFD84D"/><path d="M27 50 q7 5 14 0 M59 50 q7 5 14 0" stroke="#3A2A1F" stroke-width="3" fill="none"/><ellipse cx="50" cy="80" rx="7" ry="8" fill="#B23A3A" stroke="#3A2A1F" stroke-width="2.5"/></g>
     <path d="M140 156 q90 -24 196 4 v40 h-196z" fill="#7FB3E8" stroke="#3A2A1F" stroke-width="3" stroke-linejoin="round"/><path d="M190 170 q20 -6 40 0 M260 168 q20 -6 40 0" stroke="#fff" stroke-width="3" fill="none"/>
     <g font-family="Jua" fill="#fff"><text x="226" y="110" font-size="30">Z</text><text x="256" y="84" font-size="22">z</text><text x="276" y="64" font-size="16">z</text></g>`,
    // 2 That fish is so cool: 수족관의 화려한 물고기를 반짝이는 눈으로 보는 병아리
    `<rect width="400" height="260" fill="#E6F7FF"/>
     <rect x="110" y="20" width="270" height="200" rx="12" fill="#9ED8F0" stroke="#3A2A1F" stroke-width="3"/><path d="M112 196 q60 -14 130 0 q70 12 136 -4 v16 a10 10 0 0 1 -10 10 h-248 a10 10 0 0 1 -10 -10z" fill="#F3DFA8"/>
     <path d="M150 210 q-14 -30 0 -60 q14 -30 0 -60 M350 210 q12 -24 0 -50 q-12 -24 0 -46" stroke="#2FA88A" stroke-width="7" fill="none" stroke-linecap="round"/>
     <g transform="translate(245 110)" stroke="#3A2A1F" stroke-width="3" stroke-linejoin="round"><path d="M46 0 l36 -30 l-6 30 l6 30z" fill="#4FA3E0"/><path d="M-10 -26 q20 -30 44 -6 M-10 26 q20 30 44 6" fill="#FFC93C"/><ellipse cx="0" cy="0" rx="52" ry="34" fill="#B98CE8"/><path d="M-16 -32 q-8 32 0 64 M10 -33 q-8 33 0 66" stroke="#FFD84D" stroke-width="7" fill="none"/><circle cx="-30" cy="-6" r="7" fill="#fff"/><circle cx="-31" cy="-6" r="3.5" fill="#3A2A1F"/></g>
     <use href="#fish" transform="translate(190 50) scale(1.3)"/><use href="#fish" transform="translate(300 180) scale(1.1)"/>
     <g fill="#fff" stroke="#3A2A1F" stroke-width="1.5"><circle cx="210" cy="96" r="5"/><circle cx="200" cy="76" r="4"/><circle cx="206" cy="60" r="3"/></g>
     <g fill="#FFC93C" stroke="#3A2A1F" stroke-width="1.5"><path d="M330 46 l4 10 l10 4 l-10 4 l-4 10 l-4 -10 l-10 -4 l10 -4z"/><path d="M180 140 l3 7 l7 3 l-7 3 l-3 7 l-3 -7 l-7 -3 l7 -3z"/></g>
     ${ck(6,128,1.2)}
     <g transform="translate(6 128) scale(1.2)"><path d="M34 41 l2 6 l6 2 l-6 2 l-2 6 l-2 -6 l-6 -2 l6 -2z M66 41 l2 6 l6 2 l-6 2 l-2 6 l-2 -6 l-6 -2 l6 -2z" fill="#fff"/><ellipse cx="50" cy="79" rx="7" ry="7" fill="#B23A3A" stroke="#3A2A1F" stroke-width="2.5"/></g>`,
    // 3 Almost done: 거의 다 그린 그림(한 칸만 남음) + 90% 진행 막대
    `<rect width="400" height="260" fill="#FFF8E6"/>
     <rect x="150" y="18" width="220" height="160" rx="6" fill="#fff" stroke="#3A2A1F" stroke-width="3"/>
     <path d="M150 140 h220" stroke="#7FCB6A" stroke-width="0"/><rect x="153" y="138" width="214" height="37" fill="#BFE3B0"/>
     <path d="M196 138 v-50 l40 -34 l40 34 v50z" fill="#FFC93C" stroke="#3A2A1F" stroke-width="3" stroke-linejoin="round"/><path d="M188 92 l48 -42 l48 42" fill="none" stroke="#D8483E" stroke-width="7" stroke-linecap="round"/><rect x="226" y="106" width="20" height="32" fill="#C99A62" stroke="#3A2A1F" stroke-width="2.5"/>
     <circle cx="330" cy="54" r="20" fill="none" stroke="#C9B9A9" stroke-width="2.5" stroke-dasharray="5 5"/>
     <g transform="translate(300 96) rotate(30)"><rect width="10" height="44" rx="2" fill="#FFC93C" stroke="#3A2A1F" stroke-width="2.5"/><path d="M0 44 l5 12 l5 -12z" fill="#FFC93C" stroke="#3A2A1F" stroke-width="2"/></g>
     ${ck(24,96,1.15)}
     <g transform="translate(24 96) scale(1.15)"><path d="M24 40 L40 40 M60 40 L76 40" stroke="#3A2A1F" stroke-width="3.5" stroke-linecap="round"/><path d="M42 78 q8 7 16 0" stroke="#3A2A1F" stroke-width="3" fill="none"/><path d="M88 22 q-7 11 0 15 q7 -4 0 -15z" fill="#7FB3E8" stroke="#3A2A1F" stroke-width="2"/></g>
     <rect x="150" y="200" width="220" height="30" rx="15" fill="#fff" stroke="#3A2A1F" stroke-width="3"/><rect x="155" y="205" width="186" height="20" rx="10" fill="#2FA88A"/>
     <path d="M352 196 l6 -14 M362 204 l12 -8" stroke="#FFC93C" stroke-width="4" stroke-linecap="round"/>`,
    // 4 Yuck: 냄새나는 진흙·쓰레기와 파리, 혀 내밀고 몸 젖히는 병아리
    `<rect width="400" height="260" fill="#F0F6E4"/>
     <ellipse cx="270" cy="220" rx="110" ry="26" fill="#8A6A44" stroke="#3A2A1F" stroke-width="3"/><g fill="#6E5234"><circle cx="230" cy="214" r="8"/><circle cx="300" cy="226" r="6"/><circle cx="330" cy="212" r="5"/></g>
     <path d="M246 196 q-12 -20 0 -40 q12 -20 0 -40 M276 196 q-12 -20 0 -40 q12 -20 0 -40 M306 196 q-12 -20 0 -40 q12 -20 0 -40" stroke="#8DB33A" stroke-width="5" fill="none" stroke-linecap="round"/>
     <g stroke="#3A2A1F" stroke-width="2"><ellipse cx="330" cy="70" rx="7" ry="5" fill="#fff" transform="rotate(-30 330 70)"/><ellipse cx="342" cy="70" rx="7" ry="5" fill="#fff" transform="rotate(30 342 70)"/><circle cx="336" cy="78" r="5" fill="#3A2A1F"/><ellipse cx="226" cy="92" rx="7" ry="5" fill="#fff" transform="rotate(-30 226 92)"/><ellipse cx="238" cy="92" rx="7" ry="5" fill="#fff" transform="rotate(30 238 92)"/><circle cx="232" cy="100" r="5" fill="#3A2A1F"/></g>
     <path d="M348 90 q14 10 4 22 M214 110 q-10 12 4 20" stroke="#3A2A1F" stroke-width="2" fill="none" stroke-dasharray="3 4"/>
     ${ck(30,84,1.25)}
     <g transform="translate(30 84) scale(1.25)"><ellipse cx="50" cy="55" rx="44" ry="42" fill="#8DB33A" opacity=".3"/><ellipse cx="34" cy="50" rx="6" ry="8" fill="#E3E89A"/><ellipse cx="66" cy="50" rx="6" ry="8" fill="#E3E89A"/><path d="M28 44 l10 6 l-10 6 M72 44 l-10 6 l10 6" stroke="#3A2A1F" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M44 72 h12 v6 a6 6 0 0 1 -12 0z" fill="#FF8FA3" stroke="#3A2A1F" stroke-width="2"/><path d="M4 30 l-10 -6 M2 46 h-12" stroke="#3A2A1F" stroke-width="3" stroke-linecap="round"/></g>`,
    // 5 What's your favorite animal: 동물 셋 중 무엇이 좋은지 묻는 병아리
    `<rect width="400" height="260" fill="#FFF3F0"/><rect y="226" width="400" height="34" fill="#F5D9D0"/>
     ${ck(30,124,1.0)}${ck(270,124,1.0)}
     <g transform="translate(30 124)"><ellipse cx="38" cy="50" rx="4.5" ry="6" fill="#3A2A1F"/><ellipse cx="70" cy="50" rx="4.5" ry="6" fill="#3A2A1F"/><ellipse cx="102" cy="52" rx="20" ry="8" fill="#FFD84D" stroke="#3A2A1F" stroke-width="3" transform="rotate(-10 102 52)"/></g>
     <g transform="translate(270 124)"><path d="M24 40 L40 36 M60 36 L76 40" stroke="#3A2A1F" stroke-width="3" stroke-linecap="round"/></g>
     <rect x="60" y="14" width="280" height="96" rx="20" fill="#fff" stroke="#3A2A1F" stroke-width="3"/><path d="M110 108 l-10 20 l26 -20" fill="#fff" stroke="#3A2A1F" stroke-width="3" stroke-linejoin="round"/><path d="M104 107 h26" stroke="#fff" stroke-width="4"/>
     <g stroke="#3A2A1F" stroke-width="2.5"><path d="M92 46 l6 -16 l10 12 M132 46 l-6 -16 l-10 12" fill="#FF9F43"/><circle cx="112" cy="62" r="22" fill="#FF9F43"/><ellipse cx="170" cy="34" rx="7" ry="20" fill="#fff"/><ellipse cx="190" cy="34" rx="7" ry="20" fill="#fff"/><circle cx="180" cy="64" r="22" fill="#fff"/><circle cx="232" cy="46" r="8" fill="#9B6A3E"/><circle cx="264" cy="46" r="8" fill="#9B6A3E"/><circle cx="248" cy="64" r="22" fill="#9B6A3E"/></g>
     <g fill="#3A2A1F"><circle cx="104" cy="60" r="3"/><circle cx="120" cy="60" r="3"/><circle cx="172" cy="62" r="3"/><circle cx="188" cy="62" r="3"/><circle cx="240" cy="62" r="3"/><circle cx="256" cy="62" r="3"/></g>
     <text x="306" y="78" text-anchor="middle" font-family="Jua" font-size="48" fill="#D8483E">?</text>
     <path d="M196 170 a6 6 0 0 1 12 0 a6 6 0 0 1 12 0 q0 10 -12 18 q-12 -8 -12 -18z" fill="#D8483E" stroke="#3A2A1F" stroke-width="2.5" transform="translate(-8 -6)"/>`,
    // 6 Have fun: 풍선 들고 놀이공원으로 가는 친구에게 손 흔드는 병아리
    `<rect width="400" height="260" fill="#EAF6FF"/><rect y="214" width="400" height="46" fill="#BFE3B0"/>
     <g transform="translate(320 90)" stroke="#3A2A1F" stroke-width="3"><path d="M-30 124 L0 0 L30 124" fill="none"/><circle r="62" fill="none" stroke="#C99A62" stroke-width="5"/><path d="M-62 0 h124 M0 -62 v124 M-44 -44 l88 88 M44 -44 l-88 88" stroke="#C99A62" stroke-width="3"/><g stroke-width="2.5"><rect x="-10" y="-74" width="20" height="16" rx="4" fill="#D8483E"/><rect x="52" y="-8" width="20" height="16" rx="4" fill="#4FA3E0"/><rect x="-10" y="58" width="20" height="16" rx="4" fill="#FFC93C"/><rect x="-72" y="-8" width="20" height="16" rx="4" fill="#2FA88A"/></g></g>
     ${ck(10,112,1.0)}${ck(150,104,1.05)}
     <g transform="translate(10 112)"><ellipse cx="34" cy="50" rx="6" ry="8" fill="#FFD84D"/><ellipse cx="66" cy="50" rx="6" ry="8" fill="#FFD84D"/><path d="M28 52 q6 -8 12 0 M60 52 q6 -8 12 0" stroke="#3A2A1F" stroke-width="3" fill="none"/><ellipse cx="96" cy="28" rx="9" ry="18" fill="#FFD84D" stroke="#3A2A1F" stroke-width="3" transform="rotate(25 96 28)"/><path d="M112 6 q8 8 4 18" stroke="#3A2A1F" stroke-width="2.5" fill="none" stroke-linecap="round"/></g>
     <g transform="translate(150 104) scale(1.05)"><ellipse cx="34" cy="50" rx="6" ry="8" fill="#FFD84D"/><ellipse cx="66" cy="50" rx="6" ry="8" fill="#FFD84D"/><path d="M28 52 q6 -8 12 0 M60 52 q6 -8 12 0" stroke="#3A2A1F" stroke-width="3" fill="none"/><ellipse cx="50" cy="78" rx="8" ry="6" fill="#B23A3A" stroke="#3A2A1F" stroke-width="2.5"/><path d="M88 40 q14 -30 6 -60" stroke="#3A2A1F" stroke-width="2" fill="none"/></g>
     <ellipse cx="248" cy="38" rx="20" ry="24" fill="#FFC2CE" stroke="#3A2A1F" stroke-width="3"/><path d="M244 62 l4 6 l4 -6z" fill="#FFC2CE" stroke="#3A2A1F" stroke-width="2"/>
     <path d="M150 236 h70 M206 226 l14 10 l-14 10" stroke="#3A2A1F" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
     <g fill="#2FA88A"><circle cx="122" cy="80" r="6"/><rect x="126" y="54" width="3" height="27"/><circle cx="96" cy="64" r="5"/><rect x="99" y="42" width="3" height="23"/></g>`,
    // 7 I need more: 빈 과자 그릇을 들고, 과자 더 달라는 풍선(+)
    `<rect width="400" height="260" fill="#FFFBEA"/><rect x="20" y="210" width="360" height="40" rx="14" fill="#C99A62" stroke="#3A2A1F" stroke-width="3"/>
     ${ck(40,104,1.15)}
     <g transform="translate(40 104) scale(1.15)"><path d="M24 42 L40 35 M60 35 L76 42" stroke="#3A2A1F" stroke-width="3" stroke-linecap="round"/><ellipse cx="50" cy="78" rx="7" ry="6" fill="#B23A3A" stroke="#3A2A1F" stroke-width="2.5"/></g>
     <g transform="translate(200 150) rotate(-25)"><path d="M-44 0 h88 q-6 40 -44 40 q-38 0 -44 -40z" fill="#4FA3E0" stroke="#3A2A1F" stroke-width="3"/><ellipse cx="0" cy="0" rx="44" ry="9" fill="#2E6FA8" stroke="#3A2A1F" stroke-width="3"/></g>
     <g fill="#C99A62"><circle cx="220" cy="208" r="3"/><circle cx="236" cy="204" r="2.5"/><circle cx="250" cy="208" r="3"/></g>
     <path d="M178 120 l-6 -10 M200 112 v-12" stroke="#3A2A1F" stroke-width="3" stroke-linecap="round"/>
     <g transform="translate(230 18)"><path d="M14 0 h120 a14 14 0 0 1 14 14 v66 a14 14 0 0 1 -14 14 h-100 l-24 20 l6 -20 a14 14 0 0 1 -16 -14 v-66 a14 14 0 0 1 14 -14z" fill="#fff" stroke="#3A2A1F" stroke-width="2.5"/>
     <g stroke="#3A2A1F" stroke-width="2.5" fill="#E0B07A"><circle cx="38" cy="50" r="20"/><circle cx="82" cy="50" r="20"/></g><g fill="#6E4A2A"><circle cx="32" cy="44" r="3"/><circle cx="44" cy="56" r="3"/><circle cx="76" cy="46" r="3"/><circle cx="88" cy="56" r="3"/></g>
     <path d="M126 34 v34 M109 51 h34" stroke="#2FA88A" stroke-width="7" stroke-linecap="round"/></g>`,
  ];
  const d = document.createElementNS("http://www.w3.org/2000/svg","svg");
  d.setAttribute("width","0"); d.setAttribute("height","0"); d.setAttribute("aria-hidden","true"); d.style.position="absolute";
  d.innerHTML = `<defs><g id="card"><rect x="0" y="0" width="34" height="48" rx="5" fill="#fff" stroke="#3A2A1F" stroke-width="2.5"/></g>
  <g id="fish"><path d="M0 0 q10 -9 22 0 q-12 9 -22 0z M22 0 l8 -6 v12z" fill="#4FA3E0" stroke="#3A2A1F" stroke-width="2"/><circle cx="6" cy="-1.5" r="1.6" fill="#3A2A1F"/></g></defs>`;
  (document.body ? Promise.resolve() : new Promise(r=>addEventListener("DOMContentLoaded",r))).then(()=>document.body.appendChild(d));
})();
