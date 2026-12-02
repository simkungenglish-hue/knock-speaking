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
  const d = document.createElementNS("http://www.w3.org/2000/svg","svg");
  d.setAttribute("width","0"); d.setAttribute("height","0"); d.setAttribute("aria-hidden","true"); d.style.position="absolute";
  d.innerHTML = `<defs><g id="card"><rect x="0" y="0" width="34" height="48" rx="5" fill="#fff" stroke="#3A2A1F" stroke-width="2.5"/></g>
  <g id="fish"><path d="M0 0 q10 -9 22 0 q-12 9 -22 0z M22 0 l8 -6 v12z" fill="#4FA3E0" stroke="#3A2A1F" stroke-width="2"/><circle cx="6" cy="-1.5" r="1.6" fill="#3A2A1F"/></g></defs>`;
  (document.body ? Promise.resolve() : new Promise(r=>addEventListener("DOMContentLoaded",r))).then(()=>document.body.appendChild(d));
})();
