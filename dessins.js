// Dessins du jeu : tout est en SVG, trait épais, une seule encre.
const INK='#22143a',ORANGE='#ff8a1f',ORANGE2='#e06a00';
const TAU=Math.PI*2;
const T=(s,x,y,z,f=INK,o='')=>`<text x="${x}" y="${y}" font-size="${z}" fill="${f}" text-anchor="middle" dominant-baseline="central" ${o}>${s}</text>`;
// Texte avec contour, pour les cris et les titres.
const TO=(s,x,y,z,f='#fff',k=INK,w=.22)=>`<text x="${x}" y="${y}" font-size="${z}" fill="${f}" stroke="${k}" stroke-width="${z*w}" stroke-linejoin="round" paint-order="stroke" text-anchor="middle" dominant-baseline="central" class="cri">${s}</text>`;
const R=(x,y,w,h,r,f,k=INK,s=6)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" stroke="${k}" stroke-width="${s}"/>`;
const C=(x,y,r,f,k=INK,s=6)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${k}" stroke-width="${s}"/>`;
const E=(x,y,a,b,f,k=INK,s=6)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" stroke="${k}" stroke-width="${s}"/>`;
const P_=(d,f='none',k=INK,s=6)=>`<path d="${d}" fill="${f}" stroke="${k}" stroke-width="${s}" stroke-linejoin="round" stroke-linecap="round"/>`;
const oeil=(x,y,r=10,dx=0,dy=0)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" stroke="${INK}" stroke-width="${Math.max(3,r*.35)}"/><circle cx="${x+dx}" cy="${y+dy}" r="${r*.45}" fill="${INK}"/>`;

// ---------- fonds plein écran ----------
const B0=-1600,BW=4200;
const plein=c=>`<rect x="${B0}" y="${B0}" width="${BW}" height="${BW}" fill="${c}"/>`;
let uid=0;
const FOND={
  uni:c=>plein(c),
  rayons:(a,b,x=500,y=360)=>{let d='';for(let i=0;i<16;i++){const t=i/16*TAU,u=t+TAU/32;d+=`M${x} ${y}L${x+3000*Math.cos(t)} ${y+3000*Math.sin(t)}L${x+3000*Math.cos(u)} ${y+3000*Math.sin(u)}Z`}return plein(a)+`<path d="${d}" fill="${b}"/>`},
  pois:(a,b,r=16,p=90)=>{const i='f'+(++uid);return `<defs><pattern id="${i}" width="${p}" height="${p}" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx="${p/2}" cy="${p/2}" r="${r}" fill="${b}"/></pattern></defs>`+plein(a)+plein(`url(#${i})`)},
  bandes:(a,b,p=120,r=35)=>{const i='f'+(++uid);return `<defs><pattern id="${i}" width="${p}" height="${p}" patternUnits="userSpaceOnUse" patternTransform="rotate(${r})"><rect width="${p/2}" height="${p}" fill="${b}"/></pattern></defs>`+plein(a)+plein(`url(#${i})`)},
  damier:(a,b,p=100)=>{const i='f'+(++uid);return `<defs><pattern id="${i}" width="${p*2}" height="${p*2}" patternUnits="userSpaceOnUse"><path d="M0 0h${p}v${p}h-${p}zM${p} ${p}h${p}v${p}h-${p}z" fill="${b}"/></pattern></defs>`+plein(a)+plein(`url(#${i})`)},
  ciel:(a='#7fd4ff',b='#fff')=>plein(a)+[[90,170,1],[420,120,.7],[830,200,1.1],[-420,300,1.4],[1350,320,1.3],[1150,60,.8],[-150,90,.8]].map(([x,y,s])=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-90 30a40 40 0 0 1 10-78a55 55 0 0 1 100-14a42 42 0 0 1 70 92z" fill="${b}"/></g>`).join(''),
  sol:(y,a,b)=>`<rect x="${B0}" y="${y}" width="${BW}" height="2000" fill="${a}"/><rect x="${B0}" y="${y}" width="${BW}" height="18" fill="${b}"/><path d="M${B0} ${y}H${B0+BW}" stroke="${INK}" stroke-width="6"/>`,
  collines:(y,c)=>`<path d="M${B0} 2000V${y}${Array.from({length:12},(_,i)=>`q175 ${i%2?-150:-90} 350 0`).join('')}V2000Z" fill="${c}"/>`,
};

// ---------- quantités : dizaines et unités toujours du même orange ----------
const cube=(u=26)=>`<rect x="${-u/2}" y="${-u/2}" width="${u}" height="${u}" rx="4" fill="${ORANGE}" stroke="${INK}" stroke-width="3.5"/><rect x="${-u/2+5}" y="${-u/2+5}" width="${u*.3}" height="${u*.2}" rx="2" fill="#ffd09a"/>`;
const barre=(u=26)=>{let l='';for(let i=1;i<10;i++)l+=`M${-u/2} ${-5*u+i*u}h${u}`;return `<rect x="${-u/2}" y="${-5*u}" width="${u}" height="${u*10}" rx="4" fill="${ORANGE}" stroke="${INK}" stroke-width="3.5"/><path d="${l}" stroke="${INK}" stroke-width="2.6"/><rect x="${-u/2+5}" y="${-5*u+5}" width="${u*.26}" height="${u*10-10}" rx="2" fill="#ffd09a" opacity=".55"/>`};
const bille=(r=14)=>`<circle r="${r}" fill="${ORANGE}" stroke="${INK}" stroke-width="3.5"/><circle cx="${-r*.3}" cy="${-r*.35}" r="${r*.24}" fill="#ffe0bd"/>`;
const sachet=()=>{let b='';for(let i=0;i<10;i++)b+=`<g transform="translate(${(i%2)*27-13.5} ${Math.floor(i/2)*26-44})">${bille(12)}</g>`;return `<path d="M-30 -66Q-44 -30 -40 60Q-38 82 0 82Q38 82 40 60Q44 -30 30 -66Z" fill="#ffffffb0" stroke="${INK}" stroke-width="4"/>${b}<path d="M-26 -92Q0 -76 26 -92L20 -68H-20Z" fill="#fff" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><rect x="-25" y="-74" width="50" height="11" rx="5" fill="#e8385a" stroke="${INK}" stroke-width="3.5"/>`};
// Billet de 10 rouge et pièce de 1 dorée, comme dans le jeu du marchand.
const billet=()=>`<rect x="-52" y="-31" width="104" height="62" rx="6" fill="#f08a72" stroke="#a8351d" stroke-width="5"/><circle cx="26" cy="0" r="16" fill="#f7b9a9"/><text x="-10" y="2" font-size="34" fill="#5c1505" text-anchor="middle" dominant-baseline="central">10 €</text>`;
const piece=()=>`<circle r="25" fill="#f3d36b" stroke="#8a6a10" stroke-width="5"/><circle r="18" fill="none" stroke="#c9a02c" stroke-width="2.5"/><text y="2" font-size="21" fill="#3a1d0b" text-anchor="middle" dominant-baseline="central">1 €</text>`;

// ---------- objets ----------
const OBJ={
  pomme:`<path d="M0 -14C-34 -36 -44 22 -8 34Q0 30 8 34C44 22 34 -36 0 -14Z" fill="#ef3b4a" stroke="${INK}" stroke-width="4.5"/><path d="M0 -14Q0 -28 9 -36" stroke="${INK}" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M4 -24Q22 -38 28 -22Q14 -12 4 -24Z" fill="#58c04d" stroke="${INK}" stroke-width="3.5"/>`,
  etoile:`<path d="M0 -36L10.500 -13L35 -11L16 6L22 31L0 17L-22 31L-16 6L-35 -11L-10.500 -13Z" fill="#ffd21f" stroke="${INK}" stroke-width="4.500" stroke-linejoin="round"/>`,
  poussin:`<circle r="29" fill="#ffd93b" stroke="${INK}" stroke-width="4.5"/><circle cx="-9" cy="-7" r="4.500" fill="${INK}"/><circle cx="11" cy="-7" r="4.500" fill="${INK}"/><path d="M-6 3L1 13L8 3Z" fill="#ff7a1a" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><path d="M-4 -28Q-6 -40 4 -40M2 -28Q6 -38 13 -36" stroke="${INK}" stroke-width="4" fill="none" stroke-linecap="round"/>`,
  oeuf:`<path d="M0 -34C22 -34 30 0 28 12A28 26 0 0 1 -28 12C-30 0 -22 -34 0 -34Z" fill="#fff3dc" stroke="${INK}" stroke-width="4.5"/><ellipse cx="-10" cy="-10" rx="5" ry="9" fill="#fff"/>`,
  biscuit:`<circle r="31" fill="#d9964a" stroke="${INK}" stroke-width="4.5"/><circle cx="-10" cy="-10" r="5" fill="#5c2d10"/><circle cx="11" cy="-5" r="5.500" fill="#5c2d10"/><circle cx="-4" cy="12" r="5.500" fill="#5c2d10"/><circle cx="15" cy="14" r="4" fill="#5c2d10"/>`,
  poisson:`<path d="M34 0L58 -22V22Z" fill="#ff9d3b" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/><ellipse rx="38" ry="25" fill="#ff9d3b" stroke="${INK}" stroke-width="4.5"/><circle cx="-18" cy="-5" r="5" fill="${INK}"/>`,
};
const ballon=c=>`<path d="M0 92Q-14 120 4 150T0 200" fill="none" stroke="${INK}" stroke-width="4"/><path d="M0 -86C58 -86 78 -36 68 4C58 46 24 74 0 82C-24 74 -58 46 -68 4C-78 -36 -58 -86 0 -86Z" fill="${c}" stroke="${INK}" stroke-width="6"/><path d="M-11 96L0 80L11 96Z" fill="${c}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><path d="M-42 -40Q-34 -62 -16 -66" stroke="#fff" stroke-width="9" fill="none" stroke-linecap="round" opacity=".8"/>`;
const pancarte=(w,h,f='#fff7e3')=>R(-w/2,-h/2,w,h,26,f)+`<rect x="${-w/2+12}" y="${-h/2+12}" width="${w-24}" height="${h-24}" rx="16" fill="none" stroke="${INK}" stroke-opacity=".14" stroke-width="5"/>`;
const main_=`<path d="M-4 -6Q-12 -70 6 -72Q22 -72 20 -8L22 -20Q36 -34 44 -12Q56 -22 62 -2Q76 -8 78 14Q80 74 44 88Q8 96 -10 66L-36 26Q-40 8 -22 12L-4 28Z" transform="translate(-6 72)" fill="#fff" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`;
const essai=`<g transform="rotate(-14) scale(.36) translate(-14 -82)">${main_.replace('stroke-width="6"','stroke-width="13"')}</g>`;
const CASE_E=on=>`<circle r="19" fill="${on?'#e8243f':'#fff'}" stroke="${INK}" stroke-width="5"/>`+(on?`<path d="M-8 -8L8 8M8 -8L-8 8" stroke="#fff" stroke-width="6" stroke-linecap="round"/>`:'');
const coeur=(on)=>`<path d="M0 16C-26 -2 -20 -24 -6 -20Q0 -18 0 -11Q0 -18 6 -20C20 -24 26 -2 0 16Z" fill="${on?'#ff3b5c':'#00000030'}" stroke="${INK}" stroke-width="${on?5:3}" stroke-linejoin="round"/>`;

// Croco : gueule ouverte tournée vers la droite, la mâchoire du haut pivote (classe .mach).
const croco=`<path d="M-250 900V150C-250 60 -160 40 -60 60L10 90V900Z" fill="#37b34a" stroke="${INK}" stroke-width="7"/>
<path d="M-70 120L190 96Q222 96 214 130Q200 170 150 176L-60 186Z" fill="#37b34a" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/><path d="M20 108l16 -26l16 22l16 -26l16 22l16 -26l16 22l16 -26l16 22l16 -24l14 20" fill="#fff" stroke="${INK}" stroke-width="4.500" stroke-linejoin="round"/>
<g class="mach"><path d="M-110 70C-130 -20 -60 -60 -10 -44L180 -10Q222 0 214 34Q206 52 180 52L-40 78Z" fill="#45cf5a" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/><path d="M30 68l14 28l16 -30l14 28l16 -30l14 27l16 -29l14 26l16 -28l12 22l10 -24" fill="#fff" stroke="${INK}" stroke-width="4.500" stroke-linejoin="round"/>${oeil(-46,-46,24,7,2)}${oeil(0,-42,20,6,2)}<circle cx="188" cy="14" r="5" fill="${INK}"/></g>`;
const souris=`<path d="M-90 60Q-160 70 -170 20" stroke="${INK}" stroke-width="9" fill="none" stroke-linecap="round"/>${C(-40,-50,34,'#c9b6e8')}${C(34,-54,34,'#c9b6e8')}${C(-40,-50,16,'#ffb3d1',INK,0)}${C(34,-54,16,'#ffb3d1',INK,0)}${E(0,20,96,70,'#c9b6e8')}${oeil(0,0,14,4,2)}${oeil(44,0,14,4,2)}<circle cx="94" cy="22" r="12" fill="#ff6fa3" stroke="${INK}" stroke-width="5"/>`;
const grenouille=`<path d="M-52 34Q-86 30 -78 0Q-60 -10 -40 10M52 34Q86 30 78 0Q60 -10 40 10" fill="#4fc64f" stroke="${INK}" stroke-width="6"/>${E(0,6,56,42,'#63da5a')}<ellipse cy="20" rx="34" ry="20" fill="#d8f7b8"/>${oeil(-26,-36,18,4,2)}${oeil(26,-36,18,4,2)}<path d="M-24 6Q0 26 24 6" stroke="${INK}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
const nenuphar=(f='#2fa35a')=>`<ellipse cy="8" rx="76" ry="38" fill="#0b5a6e" opacity=".35"/><path d="M0 0L70 -14A76 36 0 1 1 52 -26Z" fill="${f}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`;
const taupe=`<path d="M-62 90V-6Q-62 -76 0 -76T62 -6V90Z" fill="#9a6a4a" stroke="${INK}" stroke-width="6"/>${oeil(-20,-38,11,2,3)}${oeil(20,-38,11,2,3)}<ellipse cy="-20" rx="14" ry="10" fill="#ff7fa6" stroke="${INK}" stroke-width="4.5"/><path d="M-8 -6h16v12h-16zM0 -6v12" fill="#fff" stroke="${INK}" stroke-width="3.500"/>`;
const trou=`<ellipse rx="92" ry="26" fill="#3b2016" stroke="${INK}" stroke-width="6"/>`;
const devantTrou=`<path d="M-100 0Q0 44 100 0V60Q0 90 -100 60Z" fill="#7bc043"/><path d="M-94 2Q0 46 94 2" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>`;
const monstre=(c='#8a4be0',c2='#c79bff')=>`<path d="M-130 170Q-160 -20 -96 -92Q0 -170 96 -92Q160 -20 130 170Q100 146 70 170Q36 146 0 170Q-36 146 -70 170Q-100 146 -130 170Z" fill="${c}" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/><path d="M-84 -104L-112 -168L-50 -128ZM84 -104L112 -168L50 -128Z" fill="${c2}" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>${oeil(-42,-50,32,6,6)}${oeil(42,-50,32,-6,6)}`;
const gueule=(o=1)=>`<ellipse cy="50" rx="66" ry="${8+44*o}" fill="#4a0f2e" stroke="${INK}" stroke-width="7"/>${o>.5?`<path d="M-44 ${22}l12 20l14 -26l16 26l16 -26l14 26l14 -22" fill="#fff" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>`:''}`;
const bus=(c='#ffc928')=>`${R(-200,-90,400,170,30,c)}<rect x="-197" y="28" width="394" height="16" fill="${INK}" opacity=".18"/>${[-170,-84,2].map(x=>R(x,-66,72,66,12,'#2f3e66')).join('')}${R(98,-66,74,142,12,'#bfe9ff')}${C(-112,84,34,'#33304a')}${C(-112,84,13,'#cfd3e6',INK,4)}${C(118,84,34,'#33304a')}${C(118,84,13,'#cfd3e6',INK,4)}<circle cx="190" cy="30" r="10" fill="#fff" stroke="${INK}" stroke-width="4"/>`;
const TETES=['#ffb98a','#8fd0ff','#ffd93b','#b6e36b','#ff9ec4','#c9a6ff'];
const perso=(i=0)=>`<path d="M-24 56V24Q-24 6 0 6T24 24V56Z" fill="${['#e8385a','#2f6fe0','#2fa35a','#8a4be0'][i%4]}" stroke="${INK}" stroke-width="5"/><circle cy="-16" r="27" fill="${TETES[i%6]}" stroke="${INK}" stroke-width="5"/><circle cx="-8" cy="-18" r="4" fill="${INK}"/><circle cx="10" cy="-18" r="4" fill="${INK}"/><path d="M-8 -5Q1 4 11 -5" stroke="${INK}" stroke-width="4" fill="none" stroke-linecap="round"/>${i%3===0?`<path d="M-26 -22Q-20 -52 6 -48Q28 -44 27 -20Q10 -36 -26 -22Z" fill="${INK}"/>`:i%3===1?`<path d="M-14 -40L-20 -56M0 -43V-60M14 -40L20 -56" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>`:`<circle cx="0" cy="-48" r="10" fill="#e8385a" stroke="${INK}" stroke-width="4"/>`}`;
const voiture=(c='#e8385a')=>`<rect x="-62" y="-66" width="20" height="38" rx="7" fill="${INK}"/><rect x="42" y="-66" width="20" height="38" rx="7" fill="${INK}"/><rect x="-62" y="34" width="20" height="42" rx="7" fill="${INK}"/><rect x="42" y="34" width="20" height="42" rx="7" fill="${INK}"/><path d="M-46 80V-50Q-46 -92 0 -92T46 -50V80Q46 92 34 92H-34Q-46 92 -46 80Z" fill="${c}" stroke="${INK}" stroke-width="6"/><path d="M-32 -28Q0 -46 32 -28L28 4H-28Z" fill="#bfe9ff" stroke="${INK}" stroke-width="5"/><rect x="-28" y="20" width="56" height="34" rx="8" fill="#0003"/><circle cx="-28" cy="-70" r="8" fill="#fff6b0" stroke="${INK}" stroke-width="3.500"/><circle cx="28" cy="-70" r="8" fill="#fff6b0" stroke="${INK}" stroke-width="3.500"/>`;
const coccinelle=(n)=>{const pos=[[],[[0,0]],[[0,-20],[0,20]],[[0,-28],[-4,0],[0,28]],[[-10,-22],[14,-20],[-10,20],[14,20]],[[-12,-26],[12,-26],[2,0],[-12,26],[12,26]],[[-12,-30],[12,-30],[-14,0],[12,0],[-12,30],[12,30]],[[-12,-34],[12,-34],[-16,-10],[10,-8],[-14,16],[10,18],[0,38]],[[-12,-36],[12,-36],[-16,-12],[10,-12],[-16,12],[10,12],[-10,36],[12,36]],[[-14,-38],[10,-40],[-20,-14],[2,-16],[-18,10],[4,8],[18,-2],[-8,34],[12,30]],[[-12,-42],[10,-42],[-20,-20],[4,-20],[-22,2],[2,2],[-18,24],[6,24],[-6,44],[14,42]]][n]||[];
  const s=n>6?6.500:8.500;return `<path d="M-18 -84Q-34 -112 -46 -104M18 -84Q34 -112 46 -104" stroke="${INK}" stroke-width="6" fill="none" stroke-linecap="round"/><circle cy="-70" r="32" fill="${INK}"/>${oeil(-13,-80,10,1,-1)}${oeil(13,-80,10,-1,-1)}<ellipse cy="6" rx="82" ry="76" fill="#f0344a" stroke="${INK}" stroke-width="7"/><path d="M0 -70V82" stroke="${INK}" stroke-width="7"/>${pos.map(([x,y])=>`<circle cx="${-40+x}" cy="${y+8}" r="${s}" fill="${INK}"/><circle cx="${40-x}" cy="${y+8}" r="${s}" fill="${INK}"/>`).join('')}`};
const fleur=c=>`<path d="M0 60V170" stroke="#2f8f3f" stroke-width="13" stroke-linecap="round"/><path d="M0 130Q46 120 56 88Q14 88 0 130Z" fill="#4fc64f" stroke="${INK}" stroke-width="5"/>${[0,1,2,3,4,5,6,7].map(i=>`<circle cx="${62*Math.cos(i*TAU/8)}" cy="${62*Math.sin(i*TAU/8)}" r="30" fill="${c}" stroke="${INK}" stroke-width="5"/>`).join('')}<circle r="50" fill="#fff3b8" stroke="${INK}" stroke-width="5"/>`;
const fusee=`<path d="M-86 150L-150 214V120L-86 60ZM86 150L150 214V120L86 60Z" fill="#e8385a" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/><path d="M-92 180V-70Q-92 -190 0 -250Q92 -190 92 -70V180Z" fill="#f5f2ff" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/><path d="M-84 -112Q-66 -200 0 -250Q66 -200 84 -112Z" fill="#e8385a" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>`;
const flamme=`<path d="M-54 0Q-66 70 -24 96Q-14 80 -12 70Q0 130 4 140Q18 100 16 72Q24 84 30 98Q64 60 54 0Z" fill="#ffb01f" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><path d="M-26 0Q-30 40 2 78Q30 40 26 0Z" fill="#fff3a0"/>`;
const coffre=`${R(-230,-190,460,380,34,'#6f7fa8')}${R(-196,-158,392,316,24,'#8d9cc4')}${[[-178,-140],[178,-140],[-178,140],[178,140]].map(([x,y])=>C(x,y,9,'#dfe5f5',INK,4)).join('')}<rect x="-250" y="-120" width="26" height="70" rx="8" fill="#525f86" stroke="${INK}" stroke-width="6"/><rect x="-250" y="50" width="26" height="70" rx="8" fill="#525f86" stroke="${INK}" stroke-width="6"/>`;
const serpent=(len,c,ond=0)=>{let d=`M0 0`;const n=Math.round(len/40);for(let i=0;i<n;i++)d+=`q${len/n/2} ${ond*(i%2?1:-1)} ${len/n} 0`;return `<path d="${d}" stroke="${INK}" stroke-width="46" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" stroke="${c}" stroke-width="34" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" stroke="#fff" stroke-opacity=".45" stroke-width="10" stroke-dasharray="2 34" fill="none" stroke-linecap="round"/><g transform="translate(${len} 0)"><path d="M26 2h20l10 -8m-10 8l10 8" stroke="#e8385a" stroke-width="5" fill="none" stroke-linecap="round"/><ellipse rx="30" ry="25" fill="${c}" stroke="${INK}" stroke-width="6"/>${oeil(6,-11,8,2,0)}${oeil(6,11,8,2,0)}</g>`};
const locomotive=`${R(-86,-46,104,86,12,'#e8385a')}${R(6,-104,84,144,12,'#ffc928')}${R(22,-86,52,48,8,'#bfe9ff',INK,5)}${R(-70,-92,30,50,6,INK,INK,2)}<path d="M-80 -92h50" stroke="${INK}" stroke-width="12" stroke-linecap="round"/>${C(-52,46,26,'#33304a')}${C(2,46,26,'#33304a')}${C(58,46,26,'#33304a')}${[-52,2,58].map(x=>C(x,46,8,'#cfd3e6',INK,3)).join('')}`;
const wagon=(w,h,c)=>`${R(-w/2,-h,w,h,10,c)}${C(-w/4,8,20,'#33304a')}${C(w/4,8,20,'#33304a')}`;
const panier=`<path d="M-92 -34H92L70 48Q66 60 50 60H-50Q-66 60 -70 48Z" fill="#d9964a" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/><path d="M-80 -2H80M-76 26H76M-44 -30L-34 56M0 -30V56M44 -30L34 56" stroke="${INK}" stroke-width="4" opacity=".5"/><rect x="-104" y="-48" width="208" height="24" rx="12" fill="#f0b46a" stroke="${INK}" stroke-width="6"/>`;
const chapeau=`<ellipse cy="60" rx="150" ry="24" fill="#3a2a6e" stroke="${INK}" stroke-width="7"/><path d="M-100 58L-88 -90Q0 -112 88 -90L100 58Q0 84 -100 58Z" fill="#4a37a0" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/><path d="M-97 16Q0 44 97 16L100 54Q0 82 -100 54Z" fill="#e8385a" stroke="${INK}" stroke-width="6"/>`;
const buzzer=(c,g)=>`<ellipse cy="46" rx="128" ry="56" fill="#33304a" stroke="${INK}" stroke-width="7"/><path d="M-106 26V-6A106 50 0 0 1 106 -6V26A106 46 0 0 1 -106 26Z" fill="${c}" stroke="${INK}" stroke-width="7"/><ellipse cy="-8" rx="104" ry="46" fill="#fff" opacity=".22"/>${g}`;
const coche=`<path d="M-34 -10L-10 12L38 -30" stroke="#fff" stroke-width="18" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
const croix=`<path d="M-26 -30L26 14M26 -30L-26 14" stroke="#fff" stroke-width="18" fill="none" stroke-linecap="round"/>`;
const tarte=`<ellipse rx="60" ry="26" cy="12" fill="#d9964a" stroke="${INK}" stroke-width="6"/><path d="M-52 4Q-40 -40 -14 -26Q0 -56 18 -28Q44 -38 52 4Q0 24 -52 4Z" fill="#fff" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><circle cy="-42" r="11" fill="#e8385a" stroke="${INK}" stroke-width="4.500"/>`;
const ANIMAUX={
  lapin:`<path d="M-20 -30Q-34 -96 -12 -92Q2 -88 -4 -34M8 -34Q10 -92 28 -88Q44 -80 20 -28" fill="#fff" stroke="${INK}" stroke-width="5"/><circle r="38" fill="#fff" stroke="${INK}" stroke-width="5"/><circle cx="-12" cy="-6" r="5" fill="${INK}"/><circle cx="14" cy="-6" r="5" fill="${INK}"/><path d="M-5 6h12l-6 7z" fill="#ff7fa6" stroke="${INK}" stroke-width="3"/>`,
  ours:`${C(-28,-30,15,'#a8683a',INK,5)}${C(28,-30,15,'#a8683a',INK,5)}<circle r="39" fill="#a8683a" stroke="${INK}" stroke-width="5"/><ellipse cy="13" rx="19" ry="14" fill="#f0cfa0"/><circle cx="-14" cy="-8" r="5" fill="${INK}"/><circle cx="14" cy="-8" r="5" fill="${INK}"/><ellipse cy="7" rx="7" ry="5" fill="${INK}"/>`,
  chat:`<path d="M-36 -14L-34 -52L-10 -36ZM36 -14L34 -52L10 -36Z" fill="#7a7f99" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><circle r="37" fill="#8f94b0" stroke="${INK}" stroke-width="5"/><circle cx="-13" cy="-6" r="5.500" fill="${INK}"/><circle cx="13" cy="-6" r="5.500" fill="${INK}"/><path d="M-5 6h10l-5 6zM-22 8l-26 -4M-22 14l-25 5M22 8l26 -4M22 14l25 5" fill="#ff7fa6" stroke="${INK}" stroke-width="3"/>`,
  cochon:`<path d="M-30 -20L-36 -46L-10 -34ZM30 -20L36 -46L10 -34Z" fill="#ff9ec4" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><circle r="38" fill="#ffb3d1" stroke="${INK}" stroke-width="5"/><ellipse cy="9" rx="18" ry="13" fill="#ff8ab8" stroke="${INK}" stroke-width="4"/><circle cx="-6" cy="9" r="3.500" fill="${INK}"/><circle cx="6" cy="9" r="3.500" fill="${INK}"/><circle cx="-15" cy="-11" r="5" fill="${INK}"/><circle cx="15" cy="-11" r="5" fill="${INK}"/>`,
  poussin:OBJ.poussin.replace('r="29"','r="36"'),
  grenouille:`<g transform="scale(.72)">${grenouille}</g>`,
};
const tuyau=`<path d="M-30 -40h60" stroke="${INK}"/>`;

// ---------- Tilt, le robot présentateur ----------
const CHAPEAUX=[
  ['Couronne',`<path d="M-70 0L-84 -80L-36 -44L0 -100L36 -44L84 -80L70 0Z" fill="#ffd21f" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/><circle cy="-100" r="11" fill="#e8385a" stroke="${INK}" stroke-width="5"/>`],
  ['Chapeau de fête',`<path d="M-58 0L6 -140L58 0Z" fill="#2fb5e8" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/><path d="M-36 -48L46 -30M-12 -96L30 -74" stroke="#fff" stroke-width="12"/><circle cx="6" cy="-140" r="18" fill="#ff5fa0" stroke="${INK}" stroke-width="5"/>`],
  ['Casquette',`<path d="M-82 0Q-82 -84 0 -84T82 0Z" fill="#e8385a" stroke="${INK}" stroke-width="7"/><path d="M60 -14Q150 -20 160 6Q110 14 60 0Z" fill="#b81f3e" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/><circle cy="-86" r="9" fill="${INK}"/>`],
  ['Fleur',`<g transform="translate(0 -60) scale(.75)">${fleur('#ff9ec4').replace(/<path.*?<\/path>|<path[^>]*\/>/g,'')}</g><path d="M0 -16V0" stroke="#2f8f3f" stroke-width="12"/>`],
  ['Chapeau de pirate',`<path d="M-120 0Q-100 -100 0 -104T120 0Q60 -30 0 -30T-120 0Z" fill="#2b2540" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/><circle cy="-66" r="17" fill="#fff"/><path d="M-26 -44L26 -30M26 -44L-26 -30" stroke="#fff" stroke-width="8" stroke-linecap="round"/><circle cx="-6" cy="-68" r="4.500" fill="${INK}"/><circle cx="7" cy="-68" r="4.500" fill="${INK}"/>`],
  ['Hélice',`<path d="M-62 0Q-62 -62 0 -62T62 0Z" fill="#ffc928" stroke="${INK}" stroke-width="7"/><path d="M0 -62V-94" stroke="${INK}" stroke-width="8"/><g class="helice" style="transform-origin:0px -98px"><ellipse cx="-44" cy="-98" rx="44" ry="13" fill="#e8385a" stroke="${INK}" stroke-width="6"/><ellipse cx="44" cy="-98" rx="44" ry="13" fill="#2fb5e8" stroke="${INK}" stroke-width="6"/></g>`],
  ['Toque de chef',`<path d="M-58 0V-42Q-104 -56 -84 -96Q-62 -124 -34 -104Q0 -144 34 -104Q62 -124 84 -96Q104 -56 58 -42V0Z" fill="#fff" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/><path d="M-56 -18H56" stroke="${INK}" stroke-width="5" opacity=".4"/>`],
  ['Corne de licorne',`<path d="M-24 0L10 -140L30 0Z" fill="#fff0a8" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/><path d="M-16 -34L26 -22M-8 -66L21 -54M0 -98L16 -88" stroke="#e59ad8" stroke-width="9"/>`],
  ['Chapeau de sorcière',`<ellipse cy="-4" rx="130" ry="20" fill="#4a37a0" stroke="${INK}" stroke-width="7"/><path d="M-70 -10Q-30 -70 -6 -150Q30 -160 60 -130L30 -118Q40 -60 70 -10Q0 12 -70 -10Z" fill="#5a45bd" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/><path d="M-56 -30Q0 -14 56 -30" stroke="#ffc928" stroke-width="14" fill="none"/>`],
  ['Nœud rose',`<path d="M0 -34L-84 -78V6ZM0 -34L84 -78V6Z" fill="#ff5fa0" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/><circle cy="-36" r="22" fill="#ff8fc0" stroke="${INK}" stroke-width="6"/>`],
  ['Casque audio',`<path d="M-150 90Q-160 -60 0 -60T150 90" fill="none" stroke="${INK}" stroke-width="30"/><path d="M-150 90Q-160 -60 0 -60T150 90" fill="none" stroke="#2fb5e8" stroke-width="17"/>`],
  ['Arc-en-ciel',`${['#e8385a','#ff8a1f','#ffd21f','#4fc64f','#2fb5e8'].map((c,i)=>`<path d="M${-104+i*16} 0A${104-i*16} ${104-i*16} 0 0 1 ${104-i*16} 0" fill="none" stroke="${c}" stroke-width="17"/>`).join('')}<path d="M-112 0A112 112 0 0 1 112 0M-32 0A32 32 0 0 1 32 0" fill="none" stroke="${INK}" stroke-width="6"/>`],
  ['Dinosaure',`<path d="M-90 0L-76 -56L-44 -20L-26 -92L6 -26L32 -92L50 -20L80 -56L92 0Z" fill="#4fc64f" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>`],
  ['Gâteau',`<path d="M-72 0V-56Q-36 -36 0 -56T72 -56V0Z" fill="#ffb3d1" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/><path d="M-72 -54Q-72 -78 0 -78T72 -54Q36 -34 0 -54T-72 -54Z" fill="#fff" stroke="${INK}" stroke-width="6"/><path d="M0 -78V-116" stroke="#2fb5e8" stroke-width="12"/><path d="M0 -146Q14 -128 0 -118Q-14 -128 0 -146Z" fill="#ffb01f" stroke="${INK}" stroke-width="4"/>`],
  ['Fusée',`<g transform="translate(0 -62) scale(.34)">${fusee}</g>`],
  ['Chapeau de magicien',`<g transform="translate(0 -46) scale(.72)">${chapeau}</g>`],
];
const VISAGES={
  content:`<circle cx="-62" cy="-14" r="19" fill="#b9ffde"/><circle cx="62" cy="-14" r="19" fill="#b9ffde"/><path d="M-48 32Q0 78 48 32" stroke="#b9ffde" stroke-width="13" fill="none" stroke-linecap="round"/>`,
  super:`<path d="M-86 -6Q-62 -44 -38 -6M38 -6Q62 -44 86 -6" stroke="#b9ffde" stroke-width="13" fill="none" stroke-linecap="round"/><path d="M-56 24H56Q50 80 0 80T-56 24Z" fill="#b9ffde"/>`,
  oups:`<path d="M-80 -30L-44 0M-44 -30L-80 0M44 -30L80 0M80 -30L44 0" stroke="#ffb3b3" stroke-width="13" stroke-linecap="round"/><path d="M-44 56Q0 22 44 56" stroke="#ffb3b3" stroke-width="13" fill="none" stroke-linecap="round"/>`,
  vite:`<circle cx="-62" cy="-16" r="34" fill="none" stroke="#ffe08a" stroke-width="12"/><circle cx="62" cy="-16" r="34" fill="none" stroke="#ffe08a" stroke-width="12"/><circle cx="-54" cy="-12" r="12" fill="#ffe08a"/><circle cx="70" cy="-12" r="12" fill="#ffe08a"/><path d="M-92 -72Q-62 -90 -34 -74M34 -74Q62 -90 92 -72" stroke="#ffe08a" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M-36 42H36Q32 82 0 82T-36 42Z" fill="#ffe08a"/>`,
};
// Écran du robot : centre (0,0), 340 x 230. Le zoom entre deux jeux passe par cet écran.
const robot=(ecran='',chap=-1,c='#ffc928')=>`<g class="bras g"><path d="M-206 60Q-280 80 -276 10" fill="none" stroke="${INK}" stroke-width="34" stroke-linecap="round"/><path d="M-206 60Q-280 80 -276 10" fill="none" stroke="#8d9cc4" stroke-width="20" stroke-linecap="round"/><circle cx="-276" cy="-6" r="28" fill="#fff" stroke="${INK}" stroke-width="7"/></g><g class="bras d"><path d="M206 60Q280 80 276 10" fill="none" stroke="${INK}" stroke-width="34" stroke-linecap="round"/><path d="M206 60Q280 80 276 10" fill="none" stroke="#8d9cc4" stroke-width="20" stroke-linecap="round"/><circle cx="276" cy="-6" r="28" fill="#fff" stroke="${INK}" stroke-width="7"/></g>
<path d="M-70 170V220M70 170V220" stroke="${INK}" stroke-width="40"/><path d="M-70 170V220M70 170V220" stroke="#8d9cc4" stroke-width="26"/><path d="M-122 244Q-122 208 -72 208T-26 244ZM26 244Q26 208 72 208T122 244Z" fill="#e8385a" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>
<rect x="-212" y="-160" width="424" height="336" rx="58" fill="${c}" stroke="${INK}" stroke-width="9"/><path d="M-190 120Q0 170 190 120V130Q190 158 150 158H-150Q-190 158 -190 130Z" fill="#00000022"/><rect x="-184" y="-134" width="368" height="248" rx="38" fill="${INK}"/><rect x="-170" y="-120" width="340" height="220" rx="28" fill="#1e5a66"/>${ecran}
<circle cx="-150" cy="140" r="11" fill="#e8385a" stroke="${INK}" stroke-width="5"/><circle cx="-112" cy="140" r="11" fill="#4fc64f" stroke="${INK}" stroke-width="5"/><path d="M60 134h100M60 148h100" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>
${chap<0?`<path d="M0 -160V-204" stroke="${INK}" stroke-width="10"/><circle class="ant" cy="-214" r="19" fill="#e8385a" stroke="${INK}" stroke-width="7"/>`:`<g transform="translate(0 -156)">${CHAPEAUX[chap][1]}</g>`}`;

// ---------- géométrie : formes plates (sans ombre) et solides (faces ombrées) ----------
const face=(d,c,o=0)=>`<path d="${d}" fill="${c}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>${o?`<path d="${d}" fill="${o>0?'#fff':'#000'}" opacity="${Math.abs(o)}"/>`:''}`;
const PLAT={
  carre:c=>face('M-62 -62H62V62H-62Z',c),rectangle:c=>face('M-86 -46H86V46H-86Z',c),triangle:c=>face('M0 -70L74 58H-74Z',c),cercle:c=>`<circle r="66" fill="${c}" stroke="${INK}" stroke-width="6"/>`,
};
// Formes à encastrer. SYM : pareilles dans un miroir. COTE : leur reflet est une autre forme, même en la tournant.
const FIG_SYM={
  etoile:'M0 -72L18 -24L70 -22L29 10L43 60L0 31L-43 60L-29 10L-70 -22L-18 -24Z',coeur:'M0 64C-92 4 -76 -62 -36 -62Q-8 -60 0 -32Q8 -60 36 -62C76 -62 92 4 0 64Z',
  lune:'M24 -64A68 68 0 1 0 24 64A70 70 0 0 1 24 -64Z',croix:'M-23 -68H23V-23H68V23H23V68H-23V23H-68V-23H-23Z',maison:'M0 -70L72 -8H50V62H-50V-8H-72Z',
  goutte:'M0 -76C14 -40 52 -16 52 18A52 52 0 0 1 -52 18C-52 -16 -14 -40 0 -76Z',hexagone:'M-36 -62H36L72 0L36 62H-36L-72 0Z',sapin:'M0 -74L40 -22H22L62 40H14V68H-14V40H-62L-22 -22H-40Z',
};
const FIG_COTE={
  botte:'M-40 -68H20V10Q66 16 66 46V64H-40Z',drapeau:'M-52 -70H-34L64 -28L-34 14V72H-52Z',eclair:'M14 -74L-48 12H-8L-24 74L50 -16H8L36 -74Z',
  moufle:'M-26 68V22Q-70 12 -66 -20Q-52 -38 -26 -12V-28Q-22 -72 14 -72Q50 -72 50 -28V68Z',voilier:'M-6 -74L60 20H70L46 62H-48L-70 20H-6Z',
};
// Pièces en carrés, dans une case de 3 sur 3 au plus. Mêmes deux familles.
const PIECE_SYM={T:'111 010',grandT:'111 010 010',U:'101 111',coin:'100 100 111',escalier:'100 110 011',plus:'010 111 010'};
const PIECE_COTE={L:'10 10 11',S:'011 110',P:'11 11 10',F:'011 110 010',Z:'110 010 011'};
const carres=(p,c,u=46)=>{const l=p.split(' '),w=l[0].length,h=l.length;return l.flatMap((t,y)=>[...t].map((v,x)=>v==='1'?`<rect x="${(x-w/2)*u}" y="${(y-h/2)*u}" width="${u}" height="${u}" rx="4" fill="${c}" stroke="${INK}" stroke-width="5"/>`:'')).join('')};
// Le dessin d'une forme par son nom ; « nom* » est son reflet dans un miroir.
const encastrable=(n,c)=>{const k=n.replace('*',''),f=FIG_SYM[k]||FIG_COTE[k],p=PIECE_SYM[k]||PIECE_COTE[k],d=PLAT[k]?PLAT[k](c):f?face(f,c):carres(p,c);return n===k?d:`<g transform="scale(-1 1)">${d}</g>`};
const SOL={
  cube:c=>face('M-66 -32L-22 -68H66L22 -32Z',c,.4)+face('M22 -32L66 -68V20L22 56Z',c,-.22)+face('M-66 -32H22V56H-66Z',c),
  pave:c=>face('M-96 -14L-60 -46H96L60 -14Z',c,.4)+face('M60 -14L96 -46V14L60 46Z',c,-.22)+face('M-96 -14H60V46H-96Z',c),
  boule:c=>`<ellipse cy="72" rx="52" ry="11" fill="#000" opacity=".25"/><circle r="66" fill="${c}" stroke="${INK}" stroke-width="6"/><path d="M-60 20A63 63 0 0 0 63 -6A76 76 0 0 1 -60 20Z" fill="#000" opacity=".2"/><ellipse cx="-24" cy="-28" rx="19" ry="13" transform="rotate(-38 -24 -28)" fill="#fff" opacity=".85"/>`,
  pyramide:c=>face('M0 -78L22 62L-78 34Z',c)+face('M0 -78L78 26L22 62Z',c,-.24),
  cone:c=>`<path d="M0 -80L62 46A62 20 0 0 1 -62 46Z" fill="${c}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><path d="M0 -76L58 46A62 20 0 0 1 14 63Z" fill="#000" opacity=".2"/>`,
  cylindre:c=>`<path d="M-54 -50V48A54 18 0 0 0 54 48V-50" fill="${c}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><path d="M22 -34V64A54 18 0 0 0 51 48V-46Z" fill="#000" opacity=".2"/><ellipse cy="-50" rx="54" ry="18" fill="${c}" stroke="${INK}" stroke-width="6"/><ellipse cy="-50" rx="50" ry="14.500" fill="#fff" opacity=".4"/>`,
};
const pastille=(x,y,sx=1,sy=1,f=INK)=>`<ellipse cx="${x}" cy="${y}" rx="${8*sx}" ry="${8*sy}" fill="${f}"/>`;
// Objets de tous les jours, posés sur leur solide.
const OBJETS={
  cube:[SOL.cube('#fff')+pastille(-46,-12)+pastille(-22,12)+pastille(2,36)+pastille(0,-50,1.2,.6)+pastille(44,-28,.6,1)+pastille(44,16,.6,1),
    SOL.cube('#e8385a')+`<path d="M-30 -32H-14V56H-30ZM14 -68H30L-14 -32H-30Z" fill="#ffd21f" stroke="${INK}" stroke-width="4"/><path d="M0 -50Q-34 -84 -30 -54ZM0 -50Q34 -88 32 -56Z" fill="#ffd21f" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`],
  boule:[SOL.boule('#ff8a1f')+`<path d="M2 -64Q10 -86 32 -84Q28 -64 2 -64Z" fill="#4fc64f" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`,
    SOL.boule('#fff')+`<path d="M0 -66Q-44 0 0 66Q-74 60 -66 0Q-60 -60 0 -66Z" fill="#e8385a" opacity=".9"/><path d="M0 -66Q44 0 0 66Q74 60 66 0Q60 -60 0 -66Z" fill="#2f8fe8" opacity=".9"/><circle r="66" fill="none" stroke="${INK}" stroke-width="6"/>`],
  pave:[SOL.pave('#c9583a')+`<path d="M-96 16H60M-44 -14V16M8 -14V16M-70 16V46M-18 16V46M34 16V46" stroke="${INK}" stroke-width="4"/>`,
    SOL.pave('#2fb5e8')+`<rect x="-84" y="0" width="132" height="32" rx="8" fill="#fff"/>${T('JUS',-18,17,28)}`],
  pyramide:[SOL.pyramide('#f2c14e')+`<path d="M-52 2L16 26M-28 -36L9 -20M16 26L56 0M9 -20L30 -38" stroke="#a87a1a" stroke-width="5" stroke-linecap="round"/>`,
    SOL.pyramide('#4fc64f')+`<path d="M-24 50L-22 -6L-2 56Z" fill="${INK}"/>`],
  cone:[SOL.cone('#2fb5e8')+[[-18,20],[16,34],[2,-20],[-34,46]].map(([x,y])=>pastille(x,y,1,1,'#ffd21f')).join('')+C(0,-82,13,'#ff5f8f',INK,5),
    SOL.cone('#ff8a1f')+`<path d="M-22 -34H22L36 -6H-36ZM-46 16H46L56 38H-56Z" fill="#fff" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>`],
  cylindre:[SOL.cylindre('#cfd6e6')+`<path d="M-54 -22A54 18 0 0 0 54 -22V28A54 18 0 0 1 -54 28Z" fill="#e8385a" stroke="${INK}" stroke-width="5"/><g transform="translate(0 16) scale(.6)">${OBJ.pomme}</g>`,
    SOL.cylindre('#a0673a')+`<path d="M-34 -18V44M-6 -10V54M26 -14V40" stroke="#5c3216" stroke-width="5" stroke-linecap="round"/><ellipse cy="-50" rx="30" ry="9" fill="none" stroke="#5c3216" stroke-width="4"/>`],
};
const billet20=()=>`<g transform="scale(1.22)"><rect x="-52" y="-31" width="104" height="62" rx="6" fill="#3f8ef0" stroke="#123f86" stroke-width="5"/><text x="0" y="2" font-size="34" fill="#fff" text-anchor="middle" dominant-baseline="central">20 €</text></g>`;
// Billets de 50 (orange) et de 100 (vert), pour rendre la monnaie.
const grosBillet=v=>`<g transform="scale(1.12)"><rect x="-52" y="-31" width="104" height="62" rx="6" fill="${v===50?'#f5a03c':'#5cbf78'}" stroke="${v===50?'#9a5510':'#1f6b38'}" stroke-width="5"/>${T(v+' €',0,2,v>99?30:34,'#fff')}</g>`;
const billet5=()=>`<g transform="scale(.78)"><rect x="-52" y="-31" width="104" height="62" rx="6" fill="#fff" stroke="#777f8d" stroke-width="5"/><text x="0" y="2" font-size="36" fill="${INK}" text-anchor="middle" dominant-baseline="central">5 €</text></g>`;
// Grand bus : on voit toujours exactement les passagers présents (10 places).
const busVide=`${R(-330,-130,660,226,34,'#ffc928')}<rect x="-327" y="42" width="654" height="16" fill="${INK}" opacity=".18"/>${R(-306,-110,470,140,16,'#4a5a86')}${R(186,-104,108,188,12,'#bfe9ff')}<path d="M240 -104V84" stroke="${INK}" stroke-width="5"/>${C(-200,100,38,'#33304a')}${C(-200,100,14,'#cfd3e6',INK,4)}${C(110,100,38,'#33304a')}${C(110,100,14,'#cfd3e6',INK,4)}<circle cx="320" cy="40" r="11" fill="#fff" stroke="${INK}" stroke-width="5"/>`;
