// Écrans autour du jeu : accueil, tous les jeux, chapeaux, page des parents, fin de partie.
{
const ec=$id('ecran'),PAS=14; // un chapeau tous les 14 points
// Les chapeaux sont réservés à l'Entraînement du joueur Enfant : lui seul donne des points de chapeau (P.pts), et il faut y réussir une partie (P.nch).
const droit=()=>Math.min(CHAPEAUX.length,Math.floor(P.pts/PAS)),nbCh=()=>adu()?0:Math.min(P.nch||0,droit());
const jauge=t=>{const at=droit()>nbCh(),r=at?PAS:P.pts%PAS;return`<div class="jauge"><i style="width:${r/PAS*100}%"></i><span>${at?'Chapeau prêt : gagne un entraînement !':t+(PAS-r)+' point'+(PAS-r>1?'s':'')}</span></div>`};
const eclair=`<svg class="ecl" viewBox="-28 -34 56 68" aria-hidden="true">${essai}</svg>`;
const etoile=on=>`<svg class="et" viewBox="-40 -40 80 80" aria-hidden="true"><path d="M0 -36L10.5 -13L35 -11L16 6L22 31L0 17L-22 31L-16 6L-35 -11L-10.500 -13Z" fill="${on?'#ffd21f':'#22143a22'}" stroke="${INK}" stroke-width="${on?6:0}" stroke-linejoin="round"/></svg>`;
const ICO=[
  `<path d="M-52 34H34Q52 34 52 14V-10" stroke="${INK}" stroke-width="26" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M-52 34H34Q52 34 52 14V-10" stroke="#ffc58a" stroke-width="15" fill="none" stroke-linecap="round" stroke-linejoin="round"/>${C(-8,-4,38,'#ff8a1f',INK,6)}<path d="M-8 -4m0 0a8 8 0 1 1 -12 8a20 20 0 1 1 32 -8" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"/><path d="M46 -14L38 -34M58 -14L64 -34" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>`,
  `<g transform="translate(0 20) scale(.85)">${ANIMAUX.lapin}</g>`,
  `<path d="M-36 -20L-34 -50L-10 -36ZM36 -20L34 -50L10 -36Z" fill="#ffb84d" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><circle r="40" fill="#ffc861" stroke="${INK}" stroke-width="5"/>${[[-20,-24],[0,-30],[20,-24],[-30,2],[30,2],[-24,22],[24,22]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4.5" fill="#8a4b00"/>`).join('')}<circle cx="-13" cy="-7" r="5.5" fill="${INK}"/><circle cx="13" cy="-7" r="5.5" fill="${INK}"/><path d="M-7 6h14l-7 8zM-10 -2Q-12 10 -18 16M10 -2Q12 10 18 16" fill="${INK}" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`,
  `<path d="M14 -52L-34 10H-4L-16 52L36 -12H4Z" fill="#ffd21f" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>`,
  `<g stroke="${INK}" stroke-width="6" stroke-linejoin="round" transform="rotate(38) translate(0 -4)"><path d="M-13 34Q-16 50 0 62Q16 50 13 34Z" fill="#ffd21f"/><path d="M-20 8L-38 34L-16 32ZM20 8L38 34L16 32Z" fill="#2fb5e8"/><path d="M0 -58Q26 -34 20 34H-20Q-26 -34 0 -58Z" fill="#ff4f5e"/><circle cy="-14" r="10" fill="#fff"/></g>`,
];
// Une phrase sous les niveaux dit ce que le choix change.
const EXPN={enfant:['Nombres jusqu’à 10. Tout le temps qu’il faut, un indice après une erreur, 2 erreurs permises par mini-jeu.','Nombres jusqu’à 69. Tout le temps qu’il faut, un indice après une erreur, 1 erreur permise par mini-jeu.','Nombres jusqu’à 100. Tout le temps qu’il faut, un indice après une erreur, 1 erreur permise par mini-jeu.','Nombres jusqu’à 100. Il faut répondre vite. 1 erreur permise par mini-jeu.','Nombres jusqu’à 100. Très peu de temps, des questions plus dures, aucune erreur permise.'],
  adulte:['Des calculs simples (7 × 8), avec des pièges : lis bien le signe et la consigne. 2 erreurs permises par mini-jeu.','Des calculs plus durs (17 × 6). 1 erreur permise par mini-jeu.','Des calculs de génie (24 × 15). 1 erreur permise par mini-jeu.','Des calculs de génie (24 × 15), aucune erreur permise.','Les calculs et la vitesse de Hardcore, aucune erreur permise. Quand la réponse est un nombre, plus rien n’est proposé : tape-la.','Ultra hardcore, avec la mémoire en plus : les énoncés disparaissent, les cartes se retournent, et la question n’arrive parfois qu’à la fin. Aucune erreur permise.']};
const CN=['#4fc64f','#2fb5e8','#a06bff','#ff8a1f','#ff5f8f','#ff5a3c'];
// Le fond vit dans #decor, hors de la page qui défile : dedans, Safari sur iPad le dessinait par-dessus le contenu.
const fond=(a,b,x=300)=>{$id('decor').innerHTML=`<svg class="fond" viewBox="0 0 1000 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${FOND.rayons(a,b,x,320)}</svg>`;return''};
const rob=(v,ch=adu()?-1:P.chap)=>`<svg class="rob" viewBox="-310 -320 620 576" aria-hidden="true"><g class="danse" style="transform-origin:0 200px">${robot(VISAGES[v],ch)}</g></svg>`;
const montre=(h,e='accueil')=>{page='';effa=0;document.body.dataset.ecran=e;ec.innerHTML=h;ec.scrollTop=0};

const adu=()=>JO==='adulte';
const etoiles3=n=>[1,2,3].map(k=>etoile(n>=k)).join('');
// Survie enfant : quatre difficultés, chacune avec ce qu'elle change vraiment.
const EXPS=['Beaucoup de temps au départ, jusqu’à 2 erreurs permises par mini-jeu, un indice après chaque erreur.','Un peu moins de temps, des calculs un peu plus durs, 1 erreur permise par mini-jeu au plus.','Il faut répondre vite, les calculs sont plus durs, aucune erreur permise.','Des calculs simples jusqu’à 100 dès le premier jeu, très peu de temps, aucune erreur permise. Pour les grands aussi !'];
const tuilesS=()=>SURVIE.map((L,i)=>`<button class="tuile niv" style="--c:${CN[[0,1,2,4][i]]}" data-sv="${i}" aria-pressed="${lvS()===i}"><span class="nv">${L.n}</span></button>`).join('');
const tuilesN=(d,sans)=>NIVEAUX[JO].map((L,i)=>{const e=sans?-1:P.et['n'+i]||0;return`<button class="tuile niv" style="--c:${CN[i]}" data-${d}="${i}" aria-pressed="${P.lv===i}" aria-label="${adu()?'':`Niveau ${i+1}, `}${L.n}${e<0?'':', '+e+' étoile'+(e>1?'s':'')+' sur 3'}">${adu()?'':`<b>${i+1}</b>`}<span class="nv">${L.n}</span>${e<0?'':`<small aria-hidden="true">${etoiles3(e)}</small>`}</button>`}).join('');
const recS=(lv=lvS())=>P.sc[cleS(lv).join('-')]||0;
const prochain=()=>CHAPITRES.findIndex((c,i)=>!battu(i));
// La sauvegarde en ligne arrive parfois en retard : on ne redessine alors que si l'accueil est affiché.
window.majAccueil=()=>{if(page==='accueil')dessineAccueil()};
window.dessineAccueil=function(){
  if(document.body.dataset.ecran==='jeu'&&scenes.size)return;
  P.chap=Math.min(P.chap,nbCh()-1);
  montre(fond('#ff4f7b','#ff6b8f')+`<div class="acc"><section class="heros"><svg class="titre" viewBox="0 0 520 130" role="img" aria-label="Turbo Maths"><g transform="rotate(-4 260 65)">${TO('Turbo Maths',260,68,96,'#ffd21f')}</g></svg>${rob('content')}</section>
  <section class="regl"><div class="joueurs" role="group" aria-label="Qui joue ?">${[['enfant','Enfant'],['adulte','Adulte']].map(([k,l])=>`<button data-jo="${k}" aria-pressed="${JO===k}">${l}</button>`).join('')}</div>
  <h2>Choisis un mode</h2><div class="modes">${adu()?'':`<button class="gros jouer av" data-a="aventure">Aventure<small>15 chapitres, une sauvegarde par enfant</small></button>`}<button class="gros jouer inf" data-a="infini">Survie<small>${Monde.actif()?'Des points sans limite, et un classement':'Des points sans limite'}</small></button><button class="gros jouer ent" data-a="jouer">Entraînement<small>${adu()?'Tous les jeux, des étoiles à gagner':'Les jeux d’une période de l’année'}</small></button><button class="gros jouer cls" data-a="records">${Monde.actif()?'Classement':'Scores'}</button></div></section>
  <nav class="bas_"><button class="moyen" data-a="jeux">Tous les jeux</button>${adu()?'':`<button class="moyen" data-a="chapeaux">Chapeaux : ${nbCh()} sur ${CHAPEAUX.length}</button>`}<button class="moyen" data-a="parents">${adu()?'Réglages':'Parents'}</button></nav><small class="ver">Version ${VERSION}</small></div>`);page='accueil';
};
// D'où un jeu seul a été lancé, et à quelle hauteur de page, pour y revenir ensuite.
let page='accueil',retour='jeux',haut=0;
const reviens=()=>{retour==='parents'?pageParents():pageJeux();ec.scrollTop=haut};
// Taille des nombres d'un jeu lancé seul : celle du chapitre qu'on vient de jouer, sinon la plus grande du niveau choisi.
// Un jeu relancé après une partie d'Aventure ou d'Entraînement garde aussi le réglage et la vitesse de cette partie.
const listeDer=()=>der?.mode==='aventure'?CHAPITRES[der.ch].j:der?.mode==='partie'&&!adu()?jeuxPeriode(der.pe):[];
const mPour=id=>{const j=JEUX.find(j=>j.id===id);return[...niveau().m].reverse().find(m=>j.m.includes(m))??j.m[0]};
const seul=(id,m,de)=>{const x=m==null&&listeDer().find(x=>x[0]===id);retour=de;haut=ec.scrollTop;partie({m:x?x[1]:m??mPour(id),rg:x?x[2]:undefined,vd:x?(der.mode==='aventure'?der.dif:der.pd):null,mode:'solo',jeu:JEUX.find(j=>j.id===id)})};
// La carte de l'aventure : un chemin qui monte de chapitre en chapitre jusqu'au château. Le robot se tient sur le chapitre choisi.
let avSel=0;
const alea=g=>()=>(g=(g*16807)%2147483647)/2147483647;
function carte(){
  const haut=innerWidth<innerHeight*.85,W=haut?600:1000,H=haut?1112:520,nc=haut?3:5,N=CHAPITRES.length,r=alea(7);
  const pts=CHAPITRES.map((c,i)=>{const l=Math.floor(i/nc),k=i%nc,x=(l%2?nc-1-k:k);return[haut?105+x*195:115+x*192,H-(haut?120:106)-l*(haut?212:160)+(k%2?-20:14)]});
  const ch=n=>pts.slice(0,n).map((p,i)=>(i?'L':'M')+p[0]+' '+p[1]).join(''),ferme=CHAPITRES.findIndex((c,i)=>!ouvert(i)),fait=ferme<0?N:ferme;
  // Décor semé au hasard, toujours le même, loin du chemin.
  const loin=(x,y)=>pts.every(p=>Math.hypot(p[0]-x,p[1]-y)>88&&Math.hypot(p[0]-x,p[1]+62-y)>58)&&pts.every((p,i)=>!i||Math.hypot((p[0]+pts[i-1][0])/2-x,(p[1]+pts[i-1][1])/2-y)>62);
  // Les cinq périodes de l'année scolaire, trois chapitres chacune : rentrée, automne, hiver, printemps, été.
  const SOLS=['#c9dd7a','#f0c060','#eaf4ff','#9ee05e','#ffe08a'],TACHES=['#b6cd62','#e3ac48','#d5e6f7','#8fd44e','#f7d070'];
  const pres=(x,y)=>{let k=0,d=1e9;pts.forEach((p,i)=>{const q=Math.hypot(p[0]-x,p[1]-y);if(q<d){d=q;k=i}});return Math.floor(k/3)};
  let sol='';const pas=20;for(let y=0;y<H;y+=pas)for(let x=0;x<W;x+=pas)sol+=`<rect x="${x}" y="${y}" width="${pas+1}" height="${pas+1}" fill="${SOLS[pres(x+pas/2,y+pas/2)]}"/>`;
  let taches='';for(let i=0;i<46;i++){const x=r()*W,y=r()*H;taches+=`<circle cx="${x}" cy="${y}" r="${8+r()*16}" fill="${TACHES[pres(x,y)]}"/>`}
  const tr=(x,y,h)=>`<g transform="translate(${x} ${y})">${h}</g>`,st=`stroke="${INK}" stroke-width="4" stroke-linejoin="round"`;
  const arbre=(c,ex='')=>`<rect x="-6" y="0" width="12" height="22" rx="4" fill="#8a5a2b" ${st}/><circle cy="-14" r="26" fill="${c}" ${st}/>${ex}`;
  const DEC=[
    // rentrée : écoles, pommiers, crayons, cartables
    t=>t<.26?`<path d="M-34 24V-8H34V24Z" fill="#fff3dc" ${st}/><path d="M-42 -8L0 -36L42 -8Z" fill="#e8385a" ${st}/><rect x="-7" y="4" width="14" height="20" fill="#8a5a2b" ${st}/><circle cy="-18" r="6" fill="#fff" stroke="${INK}" stroke-width="3"/><path d="M-24 2h9v9h-9zM15 2h9v9h-9z" fill="#8bd3ff" stroke="${INK}" stroke-width="3"/>`:t<.55?arbre('#6cc043',[[-10,-22],[9,-10],[-3,-2]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="5.500" fill="#e8385a" stroke="${INK}" stroke-width="2"/>`).join('')):t<.78?`<g transform="rotate(${t<.66?35:-30})"><path d="M-8 -26H8V16L0 30L-8 16Z" fill="${t<.66?'#ffd21f':'#2fb5e8'}" ${st}/><path d="M-8 16H8L0 30Z" fill="#ffe3c0" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><path d="M-8 -26V-34H8V-26Z" fill="#ff9ec4" ${st}/></g>`:`<path d="M-11 -20Q-11 -32 0 -32T11 -20" fill="none" stroke="${INK}" stroke-width="5"/><rect x="-26" y="-20" width="52" height="42" rx="9" fill="${t<.9?'#2f8fe8':'#8a4be0'}" ${st}/><path d="M-26 -2H26" stroke="${INK}" stroke-width="4"/><rect x="-6" y="-7" width="12" height="11" rx="3" fill="#ffd21f" stroke="${INK}" stroke-width="3"/>`,
    // automne : arbres roux, champignons, feuilles
    t=>t<.55?arbre(t<.2?'#e8642a':t<.4?'#f2a01f':'#d9432f'):t<.78?`<rect x="-5" y="0" width="10" height="16" rx="4" fill="#fff3dc" ${st}/><path d="M-20 2Q0 -30 20 2Z" fill="#e8385a" ${st}/><circle cx="-6" cy="-8" r="3.5" fill="#fff"/><circle cx="7" cy="-5" r="3" fill="#fff"/>`:[-14,2,16].map((a,k)=>`<path transform="translate(${a} ${k%2?-6:5}) rotate(${k*50})" d="M0 -9Q9 0 0 9Q-9 0 0 -9Z" fill="${['#e8642a','#f2a01f','#d9432f'][k]}" stroke="${INK}" stroke-width="3"/>`).join(''),
    // hiver : sapins enneigés, bonshommes de neige, lacs gelés
    t=>t<.5?`<rect x="-5" y="8" width="10" height="16" rx="3" fill="#8a5a2b" ${st}/><path d="M0 -44L26 10H-26Z" fill="#2f8f6a" ${st}/><path d="M0 -44L12 -18Q4 -24 0 -16Q-5 -24 -12 -18Z" fill="#fff" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`:t<.72?`<circle cy="8" r="18" fill="#fff" ${st}/><circle cy="-18" r="12" fill="#fff" ${st}/><circle cx="-4" cy="-20" r="2" fill="${INK}"/><circle cx="4" cy="-20" r="2" fill="${INK}"/><path d="M0 -16L10 -14L0 -12Z" fill="#ff8a1f" stroke="${INK}" stroke-width="2"/>`:t<.88?`<ellipse rx="44" ry="20" fill="#bfe6ff" ${st}/><path d="M-20 -4L-4 4M6 -6L22 2" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`:`<path d="M-34 20L-6 -30L8 -8L18 -22L40 20Z" fill="#b9b3c9" ${st}/><path d="M-17 -10L-6 -30L3 -16L-5 -8Z" fill="#fff"/><path d="M11 -12L18 -22L25 -10L18 -6Z" fill="#fff"/>`,
    // printemps : arbres en fleurs, fleurs, mares
    t=>t<.45?arbre('#58c04d',[[-10,-22],[8,-8],[-2,-4],[12,-24]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="5" fill="#ffb3d1" stroke="${INK}" stroke-width="2"/>`).join('')):t<.78?[-12,0,12].map((a,k)=>`<path d="M${a} ${k%2?-2:8}v10" stroke="#3fa644" stroke-width="4" stroke-linecap="round"/><circle cx="${a}" cy="${k%2?-6:4}" r="7" fill="${['#ff5f8f','#ffd21f','#fff'][k]}" stroke="${INK}" stroke-width="3"/>`).join(''):`<ellipse rx="42" ry="19" fill="#6fd0ff" ${st}/><path d="M-16 -2q8 -6 16 0t16 0" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`,
    // été : palmiers, parasols, coquillages, mer
    t=>t<.4?`<path d="M-3 24Q-8 0 2 -20" fill="none" stroke="${INK}" stroke-width="13" stroke-linecap="round"/><path d="M-3 24Q-8 0 2 -20" fill="none" stroke="#b5793a" stroke-width="6" stroke-linecap="round"/>${[-150,-100,-40,10,60].map(a=>`<path transform="translate(2 -20) rotate(${a})" d="M0 0Q16 -12 34 0Q16 6 0 0Z" fill="#3fa644" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>`).join('')}`:t<.62?`<path d="M0 -8V24" stroke="${INK}" stroke-width="5" stroke-linecap="round"/><path d="M-30 -6Q0 -44 30 -6Z" fill="#e8385a" ${st}/><path d="M-10 -6Q0 -40 10 -6Z" fill="#fff"/>`:t<.8?`<ellipse rx="46" ry="20" fill="#3fb8f0" ${st}/><path d="M-18 -2q8 -6 16 0t16 0" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`:`<circle r="15" fill="#ffd21f" ${st}/>${[...Array(8)].map((_,k)=>`<path transform="rotate(${k*45})" d="M0 -20V-27" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`).join('')}`,
  ];
  let dec='';const mis=[];for(let i=0,n=0;i<900&&n<(haut?48:34);i++){const x=64+r()*(W-128),y=50+r()*(H-90),t=r();if(!loin(x,y)||mis.some(q=>Math.hypot(q[0]-x,q[1]-y)<74)||Math.hypot(pts[N-1][0]+(haut?0:64)-x,pts[N-1][1]-60-y)<80)continue;n++;mis.push([x,y]);dec+=tr(x,y,DEC[pres(x,y)](t))}
  const chateau=([x,y])=>`<g transform="translate(${haut?x:x+64} ${haut?y-52:y-16}) scale(${haut?1:.9})"><path d="M-46 30V-14H-34V-26H-22V-14H-8V-44H8V-14H22V-26H34V-14H46V30Z" fill="#d9d4e6" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><path d="M0 -44V-70L22 -60L0 -52" fill="#e8385a" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/></g>`;
  const noeud=(c,i)=>{const[x,y]=pts[i],o=ouvert(i),e=etAv(i),b=battu(i);return`<g class="noeud${o?'':' non'}${i===avSel?' sel':''}" data-nd="${i}" role="button" tabindex="${o?0:-1}" aria-label="Chapitre ${i+1}, ${c.n}${o?', '+e+' étoile'+(e>1?'s':'')+' sur 3':', fermé'}" transform="translate(${x} ${y})"><ellipse cy="34" rx="44" ry="14" fill="#22143a33"/><circle class="halo" r="52" fill="none" stroke="#fff" stroke-width="7"/><circle r="40" fill="${o?c.c:'#cfc9dc'}" stroke="${INK}" stroke-width="6"/><circle r="29" fill="${o?'#fff':'#e7e3ef'}" stroke="${INK}" stroke-width="4"/>${T(i+1,0,3,36,o?INK:'#22143a77')}${o?`<g transform="translate(0 58)">${[-1,0,1].map(k=>`<path transform="translate(${k*25} ${k?0:5}) scale(.3)" d="M0 -36L10.5 -13L35 -11L16 6L22 31L0 17L-22 31L-16 6L-35 -11L-10.5 -13Z" fill="${e>k+1?'#ffd21f':'#ffffffaa'}" stroke="${INK}" stroke-width="${e>k+1?14:8}" stroke-linejoin="round"/>`).join('')}</g>`:''}${b&&!e?'':''}</g>`};
  return`<svg class="monde" viewBox="0 0 ${W} ${H}" role="group" aria-label="Carte de l’aventure"><defs><clipPath id="cm"><rect width="${W}" height="${H}" rx="34"/></clipPath><filter id="fm" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="16"/></filter></defs><g clip-path="url(#cm)"><rect width="${W}" height="${H}" fill="${SOLS[0]}"/><g filter="url(#fm)">${sol}</g>${taches}</g><rect width="${W}" height="${H}" rx="34" fill="none" stroke="${INK}" stroke-width="8"/>${dec}<path d="${ch(N)}" fill="none" stroke="${INK}" stroke-width="30" stroke-linecap="round" stroke-linejoin="round"/><path d="${ch(N)}" fill="none" stroke="#e9dcc0" stroke-width="19" stroke-linecap="round" stroke-linejoin="round"/><path d="${ch(fait)}" fill="none" stroke="#ffd21f" stroke-width="19" stroke-linecap="round" stroke-linejoin="round"/><path d="${ch(N)}" fill="none" stroke="${INK}" stroke-opacity=".25" stroke-width="3" stroke-dasharray="2 16" stroke-linecap="round"/>${chateau(pts[N-1])}${CHAPITRES.map(noeud).join('')}<g id="heros" style="transform:translate(${pts[avSel][0]}px,${pts[avSel][1]-58}px)" data-p='${JSON.stringify(pts)}'><g class="danse" style="transform-origin:0 30px"><g transform="scale(.17)">${robot(VISAGES.content,P.chap)}</g></g></g></svg>`;
}
const SAISONS=['Rentrée','Automne','Hiver','Printemps','Été'];
const depart=()=>{const c=CHAPITRES[avSel],e=etAv(avSel);return`<div><b>Chapitre ${avSel+1} : ${c.n}</b><small>${SAISONS[Math.floor(avSel/3)]}. Six mini-jeux, puis le boss : ${c.bn}</small></div><i aria-hidden="true">${etoiles3(e)}</i><button class="gros" data-a="vas">Jouer</button>`};
// Page d'un mode : on y choisit la difficulté, puis on joue.
let modeSel='partie';
// Entraînement enfant : une période de l'année, avec tout ce qu'il faut y savoir faire (SAVOIRS, moteur.js), puis une difficulté.
const MOIS=['septembre, octobre','novembre, décembre','janvier, février','mars, avril','de mai à juillet'];
const DIFP=['Facile','Moyen','Difficile'],cP=(e,d)=>'p'+e+'-'+d,vieilles=()=>[0,1,2,3,4].reduce((s,i)=>s+(P.et['n'+i]||0),0);
function pagePeriode(){
  const e=P.pe,d=P.pd,vx=vieilles();
  montre(fond('#1f9d57','#2bab64')+`<div class="page mode"><div class="tete"><button class="moyen" data-a="accueil">Retour</button><h1>Entraînement</h1></div><section class="regl"><h2>La période de l’année</h2><div class="tuiles cinq">${SAISONS.map((s,i)=>{const n=[0,1,2].reduce((a,k)=>a+(P.et[cP(i,k)]||0),0);return`<button class="tuile niv" style="--c:${CN[i]}" data-pe="${i}" aria-pressed="${e===i}" aria-label="Période ${i+1}, ${s}, ${n} étoile${n>1?'s':''} sur 9"><b>${i+1}</b><span class="nv">${s}</span></button>`}).join('')}</div><div class="savoirs"><h3>À savoir faire en période ${e+1} <small>(${MOIS[e]})</small></h3><ul>${savoirsDe(e).map(s=>`<li><b>${s.n}</b> <span>${esc(s.ex)}</span>${s.neuf&&e?'<i>nouveau</i>':''}</li>`).join('')}</ul></div>
  <h2>La difficulté</h2><div class="tuiles trois" role="group" aria-label="Difficulté">${DIFP.map((n,i)=>`<button class="tuile niv" style="--c:${CN[i]}" data-pd="${i}" aria-pressed="${d===i}" aria-label="${n}, ${P.et[cP(e,i)]||0} étoiles sur 3"><span class="nv">${n}</span><small aria-hidden="true">${etoiles3(P.et[cP(e,i)]||0)}</small></button>`).join('')}</div><p class="expl">${AVD[d].e}</p>
  <p class="expl">${AVD[d].v?10:8} mini-jeux puis un boss, avec ${COEURS} cœurs. Trois étoiles si aucun mini-jeu n’est perdu.</p>
  ${vx?`<p class="expl">Tes ${vx} étoile${vx>1?'s':''} des anciens niveaux ${vx>1?'sont gardées':'est gardée'}.</p>`:''}
  <button class="gros jouer ent" data-a="go">Jouer</button></section></div>`);page='mode';
}
function pageMode(mo=modeSel){
  if(mo==='partie'&&!adu()){modeSel=mo;return pagePeriode()}
  modeSel=mo;const inf=mo==='infini',L=niveau(),rec=recS(),se=inf&&!adu(),et=P.et['n'+P.lv]||0;
  montre(fond(inf?'#6a4bd8':'#1f9d57',inf?'#7a5ce6':'#2bab64')+`<div class="page mode"><div class="tete"><button class="moyen" data-a="accueil">Retour</button><h1>${inf?'Survie':'Entraînement'}</h1></div><section class="regl"><h2>${se||adu()?'La difficulté':'Le niveau'}</h2>${se?`<div class="tuiles quatre">${tuilesS()}</div><p class="expl">${EXPS[lvS()]}</p>`:`<div class="tuiles cinq${adu()?' six':''}">${tuilesN('n',inf)}</div><p class="expl">${EXPN[JO][P.lv]}</p>`}
  <p class="expl">${inf?'Aucun cœur au départ : le premier mini-jeu perdu arrête tout. Un boss tous les six jeux : le battre donne un cœur et accélère le jeu.'+(se&&SURVIE[lvS()].d===0?' Les nombres vont jusqu’à 20 au départ, 69 après un boss, 100 après deux.':'')+(adu()&&L.t>1?` Une erreur permise de moins au niveau 7${L.t>2?', puis au niveau 10':''}.`:''):(L.v?10:8)+' mini-jeux puis un boss, avec '+COEURS+' cœurs. Un mini-jeu perdu coûte un cœur.'+' Trois étoiles si aucun mini-jeu n’est perdu.'}</p>
  ${inf?`<p class="recm">${rec?'Record à battre : <b>'+fmt(rec)+'</b>':'Pas encore de record ici'}</p>`:`<p class="recm" role="img" aria-label="${et} étoiles sur 3">${etoiles3(et)}</p>`}
  <button class="gros jouer ${inf?'inf':'ent'}" data-a="go">Jouer</button></section></div>`);page='mode';
}
const nomS=k=>sauv(k)?.nom||'Aventure '+(k+1);
const ouS=k=>{const p=CHAPITRES.findIndex((c,i)=>!battu(i,k));return p<0?'Les '+CHAPITRES.length+' chapitres sont réussis !':'Chapitre '+(p+1)+' : '+CHAPITRES[p].n};
// Les sauvegardes : une par enfant. Une sauvegarde vide se crée avec un nom et une difficulté.
function pageSauv(){
  effa=0;montre(fond('#2fa38f','#3bb09c')+`<div class="page"><div class="tete"><button class="moyen" data-a="accueil">Retour</button><h1>Aventure</h1></div><p class="note">Chaque joueur a sa sauvegarde, avec son nom et sa difficulté.</p><div class="sauvs">${Array.from({length:SLOTS},(_,k)=>{const x=sauv(k);if(!x)return`<section class="pan sauv vide"><h2>Sauvegarde ${k+1}</h2><p>Libre</p><button class="gros" data-neuf="${k}">Nouvelle aventure</button></section>`;
    const tot=CHAPITRES.reduce((a,c,i)=>a+etAv(i,k),0);return`<section class="pan sauv"><h2>${esc(nomS(k))}</h2><p class="sd"><svg viewBox="-70 -62 140 124" aria-hidden="true">${ICO[x.d]}</svg><b>${AVD[x.d].n}</b><span>${etoile(true)}${tot} sur ${CHAPITRES.length*3}</span></p><p>${ouS(k)}</p><button class="gros" data-sl="${k}">Continuer</button><button class="petit" data-eff="${k}">Effacer</button></section>`}).join('')}</div></div>`);page='sauv';
}
let nvK=0,nvD=0,nvNom='';
function pageNeuf(k=nvK){
  nvK=k;montre(fond('#2fa38f','#3bb09c')+`<div class="page mode"><div class="tete"><button class="moyen" data-a="aventure">Retour</button><h1>Nouvelle aventure</h1></div><section class="regl"><h2>Ton prénom</h2><div class="psd"><input id="nom" maxlength="12" autocomplete="off" autocapitalize="words" spellcheck="false" placeholder="Aventure ${k+1}" aria-label="Ton prénom"></div><p class="expl">Le prénom n’apparaît jamais dans le classement.</p><h2>La difficulté</h2><div class="tuiles trois" role="group" aria-label="Difficulté">${AVD.map((d,i)=>`<button class="tuile vit" data-ad="${i}" aria-pressed="${nvD===i}"><svg viewBox="-70 -62 140 124" aria-hidden="true">${ICO[i]}</svg><span class="nv">${d.n}</span></button>`).join('')}</div><p class="expl">${AVD[nvD].e} La difficulté ne change plus ensuite.</p><button class="gros jouer av" data-a="cree">Commencer</button></section></div>`);page='neuf';$id('nom').value=nvNom;
}
function pageAventure(de){
  const x=sauv();if(!x)return pageSauv();
  const p=prochain(),tot=CHAPITRES.reduce((a,c,i)=>a+etAv(i),0);avSel=de!=null?de:p<0?CHAPITRES.length-1:p;if(!ouvert(avSel))avSel=p;
  montre(fond('#2fa38f','#3bb09c')+`<div class="page av"><div class="tete"><button class="moyen" data-a="aventure">Retour</button><h1>${esc(nomS(P.slot))}</h1><p class="cpt">${etoile(true)}${tot} sur ${CHAPITRES.length*3}</p></div><p class="note"><b>${AVD[x.d].n}.</b> ${AVD[x.d].e} Bats le boss d’un chapitre pour ouvrir le suivant.</p>${carte()}<div class="depart" id="depart">${depart()}</div></div>`);page='aventure';$id('heros').scrollIntoView?.({block:'center'});
  // Au retour d'un chapitre gagné, le robot marche jusqu'au suivant.
  if(de!=null&&de<CHAPITRES.length-1&&battu(de)){const s=ouvert(de+1)?de+1:prochain();setTimeout(()=>{if(page==='aventure')choisis(s)},700)}
}
function choisis(i){
  if(!ouvert(i)){FX.retire?.();return}avSel=i;const h=$id('heros'),pts=JSON.parse(h.dataset.p);h.style.transform=`translate(${pts[i][0]}px,${pts[i][1]-58}px)`;
  document.querySelectorAll('.noeud').forEach((n,k)=>n.classList.toggle('sel',k===i));$id('depart').innerHTML=depart();
}
// Une étoile par réussite du premier coup, trois au plus : ce qui est acquis se voit d'un coup d'œil.
const etJeu=id=>Math.min(3,P.sk[(niveau().s?'u-':'')+id]?.ok||0);
// Les images des jeux pèsent 2 Mo : elles se chargent après l'accueil, puis se posent sur les cartes déjà affichées.
const imgV=id=>window.VIGN?.[id]?`src="${VIGN[id]}"`:`data-vg="${id}"`;
window.vignettesPretes=()=>document.querySelectorAll('img[data-vg]').forEach(i=>{const v=VIGN[i.dataset.vg];if(v){i.src=v;i.removeAttribute('data-vg')}});
const carteJeu=j=>{const n=etJeu(j.id);return`<button class="carte jeu" style="--c:${j.c}" data-j="${j.id}" aria-label="${j.n}, ${n} étoile${n>1?'s':''} sur 3"><img ${imgV(j.id)} width="440" height="308" alt="" draggable="false"><span>${j.n}</span><i class="ej" aria-hidden="true">${[1,2,3].map(k=>etoile(n>=k)).join('')}</i></button>`};
function pageJeux(){
  const l=JEUX.filter(j=>niveau().m.some(m=>j.m.includes(m))&&auNiveau(j,niveau())),tot=l.reduce((a,j)=>a+etJeu(j.id),0);
  const gr=[...Object.entries(FAMILLES),['boss','Les boss']].map(([k,t])=>[t,l.filter(j=>k==='boss'?j.boss:!j.boss&&j.fam===k)]).filter(g=>g[1].length);
  montre(fond('#2fb5e8','#48c1ef')+`<div class="page"><div class="tete"><button class="moyen" data-a="accueil">Retour</button><h1>Tous les jeux</h1><p class="cpt">${etoile(true)}${tot} sur ${l.length*3}</p></div><div class="tuiles cinq${adu()?' six':''}" style="max-width:620px">${tuilesN('mj',true)}</div><p class="note">Une étoile à chaque jeu réussi du premier coup, trois par jeu.</p>${gr.map(([t,g])=>`<h2 class="fam">${t}<small>${g.length} jeu${g.length>1?'x':''}</small></h2><div class="gr">${g.map(carteJeu).join('')}</div>`).join('')}</div>`);
}
// Le classement de la Survie, pour tous les joueurs. Un score y entre quand on le publie à la fin d'une partie.
let clJo=null,clNiv=null,clChoisi=false,aPublier=null;
const esc=t=>String(t).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
async function chargeMonde(){
  if(!$id('liste'))return;const jo=clJo;
  try{const t=await Monde.lis(jo);if(!$id('liste')||jo!==clJo)return;
    const par=niveauxS(jo).map((_,i)=>t.filter(x=>+x.niveau===i+1));
    // Rien au niveau affiché et pas de choix fait : on montre le niveau où il y a le plus de joueurs.
    if(!clChoisi&&!par[clNiv].length&&t.length)clNiv=par.reduce((b,l,i)=>l.length>par[b].length?i:b,0);
    document.querySelectorAll('[data-cn]').forEach(b=>{const i=+b.dataset.cn;b.setAttribute('aria-pressed',i===clNiv);b.querySelector('small').textContent=par[i].length?' · '+par[i].length:''});
    const l=par[clNiv].slice(0,20);
    $id('liste').innerHTML=l.length?l.map((x,i)=>`<div class="lr${P.pseudo&&x.pseudo===P.pseudo?' moi':''}"><b>${i+1}</b><span></span><div>${esc(x.pseudo)}</div><strong>${fmt(+x.points||0)}</strong></div>`).join(''):'<p>Personne n’a encore de score ici. À toi !</p>';
  }catch{if($id('liste'))$id('liste').innerHTML='<p>Le classement n’est pas joignable d’ici pour l’instant.</p>'}
}
async function publie(b){
  const v=Monde.propre($id('pseudo').value);if(v.length<2||!aPublier){$id('pseudo').value='';$id('pseudo').placeholder='Au moins 2 lettres';return}
  b.disabled=true;b.textContent='Envoi…';P.pseudo=v;garde(true);
  try{await Monde.publie(v,aPublier.lv+1,aPublier.points,aPublier.partie);clJo=JO;clNiv=aPublier.lv;clChoisi=true;if($id('pub'))$id('pub').innerHTML='<b>Score publié !</b><button class="moyen" data-a="records">Voir le classement</button>'}
  catch{b.disabled=false;b.textContent='Réessayer'}
}
function pageRecords(){
  if(!NIVEAUX[clJo])clJo=JO;if(clNiv==null||!niveauxS(clJo)[clNiv])clNiv=clJo===JO?lvS():0;
  const moi=clJo===JO?Object.entries(P.sc).filter(([c])=>c.startsWith(cleS(0)[0]+'-')).sort((a,b)=>b[1]-a[1])[0]?.[1]||0:0,act=Monde.actif();
  montre(fond('#ff8a1f','#ff9a3a')+`<div class="page"><div class="tete"><button class="moyen" data-a="accueil">Retour</button><h1>${act?'Classement':'Scores'}</h1></div>
  <section class="pan" id="monde"><h2>Survie${act?' : tous les joueurs':''}</h2>${act?`<div class="joueurs sc" role="group" aria-label="Quel classement ?">${[['enfant','Enfants'],['adulte','Adultes']].map(([k,l])=>`<button data-vn="${k}" aria-pressed="${clJo===k}">${l}</button>`).join('')}</div>
  <div class="opts">${niveauxS(clJo).map((L,i)=>`<button data-cn="${i}" aria-pressed="${clNiv===i}">${L.n}<small></small></button>`).join('')}</div><div id="liste"><p>Chargement…</p></div>`:''}
  <p class="note">${moi?'Ton meilleur score sur cet appareil : <b>'+fmt(moi)+'</b>. ':''}${act?'Pour entrer dans le classement, joue en Survie et publie ton score à la fin de la partie.':'Joue en Survie pour marquer des points.'}</p><button class="gros jouer inf" data-a="infini">Jouer en Survie</button></section>
  <details class="pan"><summary>Comment on marque des points</summary><p><b>Un mini-jeu réussi :</b> 100 points sans erreur, 50 sinon, et jusqu’à 300 de plus selon le temps qui reste.</p><p><b>Le jeu accélère :</b> à chaque boss battu, on a moins de temps et les points montent d’autant. Un jeu deux fois plus rapide rapporte deux fois plus.</p><p><b>La série :</b> 3 mini-jeux de suite sans erreur doublent les points, 6 les triplent, jusqu’à × 5. Une erreur ramène à × 1.</p><p><b>Le boss</b> compte triple.</p><p>En Survie, le chrono et tous les jeux sont toujours là, quels que soient les réglages : tout le monde joue avec les mêmes règles.</p></details></div>`);page='scores';if(act)chargeMonde();
}
function pageChapeaux(){
  const n=nbCh();montre(fond('#a06bff','#ae80ff')+`<div class="page"><div class="tete"><button class="moyen" data-a="accueil">Retour</button><h1>Mes chapeaux</h1></div>${n<CHAPEAUX.length?'<p>Les chapeaux se gagnent en mode Entraînement.</p>'+jauge('Encore '):''}<div class="gr"><button class="carte ${P.chap<0?'sel':''}" data-ch="-1" style="--c:#ffd1e0"><svg viewBox="-230 -330 460 340">${robot(VISAGES.content,-1)}</svg><span>Antenne</span></button>${CHAPEAUX.map((c,i)=>`<button class="carte ${i<n?'':'non'} ${P.chap===i?'sel':''}" data-ch="${i}" style="--c:${VIVES[i%6]}" ${i<n?'':'disabled'}><svg viewBox="-170 -170 340 238">${c[1]}</svg><span>${i<n?c[0]:'?'}</span></button>`).join('')}</div></div>`);
}
const CARD=(k,l)=>`<button data-o="${k}" aria-pressed="${!!P.opt[k]}">${l}</button>`,CNON=(k,l)=>`<button data-non="${k}" aria-pressed="${!P.opt.non[k]}">${l}</button>`;
function pageParents(){
  const L=P.log,lig=JEUX.map(j=>{const l=L.filter(x=>x.j===j.id).slice(-12);return l.length?{j,m:l[l.length-1].m,n:l.length,ok:l.filter(x=>x.ok===1).length}:null}).filter(Boolean).sort((a,b)=>a.ok/a.n-b.ok/b.n);
  const fams=Object.entries(FAMILLES).map(([k,t])=>{const l=L.slice(-200).filter(x=>JEUX.find(j=>j.id===x.j)?.fam===k);return{t,n:l.length,ok:l.filter(x=>x.ok===1).length}}).filter(f=>f.n);
  const er={};L.slice(-150).forEach(l=>{if(l.e&&ERREURS[l.e])er[l.e]=(er[l.e]||0)+1});const ers=Object.entries(er).sort((a,b)=>b[1]-a[1]).slice(0,6);
  montre(fond('#2fa38f','#3bb09c')+`<div class="page"><div class="tete"><button class="moyen" data-a="accueil">Retour</button><h1>${adu()?'Réglages':'Parents'}</h1></div>
  ${fams.length?`<section class="pan"><h2>Par domaine</h2><p>Part des jeux réussis du premier coup, sur les 200 derniers.</p>${fams.map(f=>`<div class="li" style="grid-template-columns:minmax(0,1.5fr) minmax(80px,1.4fr) auto"><div>${f.t}</div><div class="barre"><i style="width:${f.ok/f.n*100}%"></i></div><b>${f.ok} sur ${f.n}</b></div>`).join('')}</section>`:''}
  <section class="pan"><h2>Jeu par jeu</h2>${lig.length?`<p>Les 12 dernières fois de chaque jeu, le plus fragile en haut. Ce qui est raté revient plus souvent. « Jouer » lance ce jeu 5 fois de suite.</p>${lig.map(({j,m,n,ok})=>`<div class="li"><div>${j.n}<small>${j.but}</small></div><div class="barre"><i style="width:${ok/n*100}%"></i></div><b>${ok} sur ${n}</b><button class="moyen" data-jp="${j.id}" data-niv="${m}" aria-label="Jouer à ${j.n}">Jouer</button></div>`).join('')}`:'<p>Rien pour l’instant. Les résultats apparaîtront ici après la première partie.</p>'}</section>
  ${ers.length?`<section class="pan"><h2>Les erreurs les plus fréquentes</h2>${ers.map(([k,n])=>`<div class="li err" style="grid-template-columns:1fr auto"><div>${ERREURS[k][0].toUpperCase()+ERREURS[k].slice(1)}</div><b>${n} fois</b></div>`).join('')}</section>`:''}
  <section class="pan"><h2>Réglages</h2><div class="opts">${CARD('voix','Voix')}${CARD('musique','Musique')}${CARD('bruits','Bruitages')}${CARD('chrono','Chrono')}${CARD('demo','Montrer chaque nouveau jeu')}</div>
  <div class="opts"><button data-vx="a" aria-pressed="${P.opt.v==='a'}">Voix douce</button><button data-vx="b" aria-pressed="${P.opt.v==='b'}">Voix enjouée</button></div>
  <div class="opts"><button data-a="son">Relancer le son</button><button data-a="journal">Journal du son</button></div><p class="note" id="esn"></p>
  <h2>Ce qui est travaillé</h2><div class="opts">${Object.entries(FAMILLES).map(([k,l])=>CNON(k,l)).join('')}${CNON('plus','Calculs avec + et −')}</div></section>
  <section class="pan"><h2>Comment ça marche</h2>${adu()?`<p>Le joueur Adulte a ses propres étoiles et scores. Rien n’est mélangé avec le joueur Enfant. 29 jeux de calcul, de logique et d’espace, et quatre boss, en quatre difficultés : Facile, Moyen, Difficile, Hardcore. En Ultra hardcore, tous les jeux de Hardcore plus un, et quand la réponse est un nombre, rien n’est proposé : on la tape, sur le clavier affiché ou celui de l’ordinateur. Cauchemar reprend Ultra hardcore et ajoute dans chaque jeu quelque chose à retenir.</p>`:`<p>Le jeu couvre le programme de maths du CP en vigueur depuis la rentrée 2025 : nombres jusqu’à 100, calcul, problèmes, géométrie, longueurs, masses, monnaie, heure et tableaux. La pyramide est vue officiellement au CE1, elle est quand même dans le jeu.</p><p>L’Aventure suit l’année de CP en quinze chapitres, trois par période, du plus simple (compter jusqu’à 20) au plus difficile (23 + 59). Un jeu n’arrive que lorsque sa notion a pu être vue en classe ; l’ordre peut changer un peu d’une école à l’autre. Un chapitre : six mini-jeux sur son sujet, puis un boss. Battre le boss ouvre le chapitre suivant. Trois difficultés au choix sur le même programme : Tranquille (tout le temps, jusqu’à 2 erreurs), Normal (un peu moins de temps, des calculs un peu plus durs, 1 erreur au plus), Expert (vite, aucune erreur). Il y a toujours moins d’essais que de réponses : toucher tout au hasard ne suffit pas. Trois sauvegardes permettent à plusieurs enfants d’avancer chacun à son rythme, avec un nom et une difficulté par sauvegarde.</p><p>L’Entraînement reprend les jeux et les nombres d’une période de l’année scolaire, de 1 (la rentrée) à 5 (l’été). Chaque période réunit trois chapitres de l’Aventure. La difficulté ne change jamais le programme : Facile (tout le temps, jusqu’à 2 erreurs), Moyen (un peu moins de temps, des calculs un peu plus durs, 1 erreur au plus), Difficile (vite, aucune erreur).</p><p>Pour jouer soi-même sans changer les résultats de l’enfant, choisir « Adulte » à l’accueil.</p>`}<p>Les ronds en haut à gauche sont les erreurs encore permises dans le mini-jeu. Le temps écoulé fait toujours perdre le mini-jeu. Les cœurs comptent à part les mini-jeux perdus : trois cœurs par partie, et sans cœur, le mini-jeu perdu suivant arrête la partie.</p><p>Étoiles : trois si aucun mini-jeu n’est perdu, deux pour un seul, une quand la partie est finie. La Survie est le seul mode à points : aucun cœur au départ, un de plus à chaque boss battu.</p><p>Chaque mini-jeu réussi rapporte des points de chapeau : 2 du premier coup, 1 sinon. Tous les 14 points, un chapeau, donné à la fin d’une partie gagnée. Ce qui est raté revient plus souvent.</p>
  <div class="opts"><button data-a="revoir">Remontrer tous les exemples</button><button data-a="efface">Effacer les résultats</button></div></section></div>`);
}
window.ecranFin=function({niv=1,pts,points=0,avant=0,record=false,m,rg,pe=0,pd=0,vd=null,lv,ch,dif,mode,jeu,score,total,et,fini,mieux,pl,t,revoir=[]}){
  [...scenes].forEach(s=>s.tue());jeuCourant=null;
  mieux=record&&points>0;const gagne=mode==='partie'&&fini&&!adu(),avantCh=nbCh();if(gagne)P.nch=droit();const n=nbCh(),neuf=n>avantCh?n-1:-1;if(neuf>=0)P.chap=neuf;garde(true);
  const rv=mode==='solo'?[]:[...new Set(revoir)].map(id=>JEUX.find(j=>j.id===id)).filter(j=>j&&!j.boss).slice(-4);
  const av=mode==='aventure',suite=av&&fini;
  const titre=neuf>=0?'Nouveau chapeau !':mieux&&avant?'Nouveau record !':mode==='infini'?'Bien joué !':av&&fini?(ch===CHAPITRES.length-1?'Aventure réussie !':'Chapitre réussi !'):fini?(et===3?'Sans faute !':'Gagné !'):'Bien essayé !';
  montre(fond(fini||mieux?'#ffb01f':'#6a4bd8',fini||mieux?'#ffbf47':'#7a5ce6',500)+`<div class="fin${rv.length?' avec':''}"><h1>${titre}</h1>${rob(fini||mieux||neuf>=0?'super':'content')}${(mode==='partie'||av)&&fini?`<div class="ets" role="img" aria-label="${et} étoiles sur 3">${[1,2,3].map(k=>etoile(et>=k).replace('class="et"','')).join('')}</div>`:''}${pts?`<p class="sco">${fmt(points)} points<small>${record&&points?(avant?'Ancien record : '+fmt(avant):'Premier record à battre'):avant?'Record : '+fmt(avant):''}</small></p>`:av?`<p class="sco"><small>Chapitre ${ch+1} : ${CHAPITRES[ch].n}, ${AVD[dif].n}</small></p>`:mode==='partie'&&!adu()?`<p class="sco"><small>Période ${pe+1} : ${SAISONS[pe]}, ${DIFP[pd]}</small></p>`:''}${av?'':`<p>${score} ${score>1?'jeux réussis':'jeu réussi'} sur ${total}${mode==='infini'?`, ${adu()?'niveau':'vague'} ${niv}`:''}</p>`}${mode==='infini'&&points>0&&Monde.actif()?`<div class="pub" id="pub"><b>Publier mon score dans le classement</b><div class="psd"><input id="pseudo" maxlength="14" autocomplete="off" autocapitalize="words" spellcheck="false" placeholder="Ton pseudo" aria-label="Ton pseudo"><button class="moyen" data-a="publie">Publier</button></div><small>Le classement est public : prends un surnom, pas ton vrai nom.</small></div>`:''}${mode==='partie'&&!adu()&&n<CHAPEAUX.length?jauge('Prochain chapeau : encore '):''}${rv.length?`<div class="revoir"><b>À revoir</b>${rv.map(j=>`<button class="carte jeu" style="--c:${j.c}" data-jr="${j.id}" aria-label="Rejouer à ${j.n}"><img ${imgV(j.id)} width="440" height="308" alt="" draggable="false"><span>${j.n}</span></button>`).join('')}</div>`:''}<div class="bas_"><button class="gros" data-a="${suite?'suite':'encore'}">${suite?'Continuer':'Encore'}</button><button class="moyen" data-a="${mode==='solo'?'reviens':av?(suite?'encore':'carte'):'accueil'}">${mode==='solo'?(retour==='parents'?(adu()?'Réglages':'Page Parents'):'Tous les jeux'):av?(suite?'Rejouer':'La carte'):'Accueil'}</button></div></div>`,'accueil');
  der={m,rg,pe,pd,vd,lv,ch,dif,mode,jeu};aPublier={lv,points,partie:Monde.numero()};if($id('pseudo'))$id('pseudo').value=P.pseudo||'';if(fini||mieux||neuf>=0)FX.tada();else FX.cloche();
  // Une seule phrase à la fin. Partie perdue hors Survie : elle vient d'être dite, on ne la coupe pas.
  const mot=neuf>=0?'chapeau':mode==='infini'?(mieux&&avant?'record':'perdu'):et===3?'sansfaute':fini?'fini':null;if(mot)setTimeout(()=>{if(t===tour&&$id('ecran').querySelector('.fin'))dire(mot)},mode==='infini'?500:900);
};
let der=null,effa=0;
const regle=()=>{Object.assign(Son,{voix:P.opt.voix,musique:P.opt.musique,bruits:P.opt.bruits})};
ec.addEventListener('click',e=>{
  const b=e.target.closest('button,[data-nd]');if(!b)return;reveille();FX.clic();const d=b.dataset;try{
  if(d.jo){changeJoueur(d.jo);regle();choisisVoix(P.opt.v==='a'?'a':'b');if(P.nch==null)P.nch=droit();dessineAccueil()}
  else if(d.n){P.lv=+d.n;garde();pageMode()}
  else if(d.sv){P.sv=+d.sv;garde();pageMode()}
  else if(d.pe){P.pe=+d.pe;garde();pagePeriode()}
  else if(d.pd){P.pd=+d.pd;garde();pagePeriode()}
  else if(d.mj){P.lv=+d.mj;garde();pageJeux()}
  else if(d.nd){if(+d.nd===avSel&&ouvert(avSel))partie({mode:'aventure',ch:avSel});else choisis(+d.nd)}
  else if(d.cn){clNiv=+d.cn;clChoisi=true;pageRecords()}
  else if(d.ad){nvNom=$id('nom')?.value||'';nvD=+d.ad;pageNeuf()}
  else if(d.sl){P.slot=+d.sl;garde();pageAventure()}
  else if(d.neuf){nvNom='';nvD=0;pageNeuf(+d.neuf)}
  else if(d.eff){if(effa===+d.eff+1){P.slots[+d.eff]=null;P.gommeS=1;garde(true);pageSauv()}else{effa=+d.eff+1;b.textContent='Toucher encore pour effacer'}}
  else if(d.vn){clJo=d.vn;clNiv=null;clChoisi=false;pageRecords()}
  else if(d.j){der=null;seul(d.j,null,'jeux')}
  else if(d.jp)seul(d.jp,+d.niv,'parents');
  else if(d.jr)seul(d.jr,null,'jeux');
  else if(d.ch){P.chap=+d.ch;garde();pageChapeaux()}
  else if(d.vx){P.opt.v=d.vx;garde();choisisVoix(d.vx).then(()=>dire('parti'));pageParents()}
  else if(d.o){P.opt[d.o]=!P.opt[d.o];regle();garde();const y=ec.scrollTop;pageParents();ec.scrollTop=y}
  else if(d.non){const F=Object.keys(FAMILLES);P.opt.non[d.non]=!P.opt.non[d.non];if(F.every(f=>P.opt.non[f]))P.opt.non[d.non]=false;garde();const y=ec.scrollTop;pageParents();ec.scrollTop=y}
  else switch(d.a){
    case'jouer':pageMode('partie');break;
    case'infini':if(page==='scores'&&clJo!==JO){changeJoueur(clJo);regle();choisisVoix(P.opt.v==='a'?'a':'b');if(P.nch==null)P.nch=droit()}pageMode('infini');break;
    case'go':partie({mode:modeSel});break;
    case'aventure':pageSauv();break;
    case'cree':P.slots[nvK]={nom:Monde.propre($id('nom').value).slice(0,12),d:nvD,av:{},o:[]};P.slot=nvK;garde(true);pageAventure();break;
    case'publie':publie(b);break;
    case'suite':case'carte':pageAventure(d.a==='suite'?der.ch:undefined);break;
    case'vas':partie({mode:'aventure',ch:avSel});break;
    case'encore':partie(der);break;
    case'accueil':dessineAccueil();break;case'jeux':pageJeux();break;case'records':pageRecords();break;case'reviens':reviens();break;case'chapeaux':pageChapeaux();break;case'parents':pageParents();break;
    case'journal':$id('esn').textContent=etatSon();break;
    case'son':cree(true);reveille(true);setTimeout(()=>{FX.tada();dire('parti');if($id('esn'))$id('esn').textContent='Son relancé. État : '+etatSon()},350);break;
    case'revoir':P.vu={};garde(true);b.textContent='C’est fait';break;
    case'efface':if(effa++){P.log=[];P.sk={};P.gommeA=Date.now();garde(true);effa=0;pageParents()}else b.textContent='Toucher encore pour effacer';break;
  }
  }catch(x){montre(fond('#ff4f7b','#ff6b8f')+'<div class="page"><div class="tete"><button class="moyen" data-a="accueil">Retour</button><h1>Oups</h1></div><section class="pan"><h2>Cette page a un problème</h2><p id="pb"></p></section></div>');$id('pb').textContent=String(x&&x.message||x)}
});
$id('bpause').onclick=()=>{pause=true;ac?.suspend?.();$id('pause').hidden=false};
$id('reprend').onclick=()=>{pause=false;malade=true;ne=-1e6;reveille(true);$id('pause').hidden=true};
$id('arrete').onclick=()=>{pause=false;malade=true;ne=-1e6;reveille(true);if(quitte()==='solo')reviens()};
document.addEventListener('visibilitychange',()=>{if(document.hidden&&document.body.dataset.ecran==='jeu'&&scenes.size&&!TM.robot)$id('bpause').click()});
document.addEventListener('dblclick',e=>e.preventDefault());document.addEventListener('gesturestart',e=>e.preventDefault());
if(P.nch==null)P.nch=droit();
regle();choisisVoix(P.opt.v==='a'?'a':'b');document.body.dataset.ecran='accueil';dessineAccueil();document.fonts?.ready.then(()=>0);
}
