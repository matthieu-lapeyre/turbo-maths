// Les mini-jeux. Chacun reçoit la partie G (G.m monde 0..3, G.v rythme 0..3, G.facile) et rend :
// verbe, dire (clés de voix), next() le geste gagnant suivant, montre() la bonne réponse, aide() après une erreur.
const inv=n=>n%10*10+Math.floor(n/10);
// Nombre du monde, avec souvent plus d'unités que de dizaines (28, 37) : c'est là que l'inversion se voit.
function nb(m,min,max){
  min=min??[2,11,12,Math.random()<.65?70:41][m];max=max??maxi(m);
  for(let i=0;i<60;i++){const n=entre(min,max),d=Math.floor(n/10),u=n%10;if(m>0){if((u===0||u===d)&&Math.random()<.75)continue;if(d>u&&Math.random()<.45)continue}return n}
  return entre(min,max);
}
// Difficulté enfant : 0 Tranquille, 1 Normal, 2 Expert et Extrême.
// En dernière période, l'Entraînement ajoute un cran (rude) : les nombres ne dépassent plus 100, ce sont donc les calculs les plus durs qui reviennent plus souvent.
const dur=G=>G.demo||G.j.adulte?0:Math.min(2,G.v)+(G.rude||0);
// Un tirage entre 0 et 1, qui tombe plus souvent vers 1 en Normal et en Expert : les sortes de calcul sont rangées de la plus simple à la plus dure.
// La machine : les seules touches d'un réglage. Sans réglage, elles se mélangent toutes.
const MACHINE={dix:()=>['+10','−10','+10','−10','+1','−1'],plusdix:()=>['+10','+10','+1'],moinsdix:()=>['−10','−10','−1'],plus:dz=>['+2','+9','+'+dz(6),'+'+dz(6)],moins:dz=>['−1','−10','−'+dz(5),'−'+dz(5)],doubles:()=>['double','moitié','moitié']};
const tir=G=>Math.random()**(1/(1+.6*dur(G)));
// Calculs jusqu'à 20 sans changer de dizaine : 6 + 3, puis 10 + 4, puis 13 + 2. z : la sorte de calcul.
const plus20=(G,z=tir(G))=>{if(z<.25){const a=entre(3,7);return[a,entre(2,10-a)]}if(z<.5)return[10,entre(2,9)];const b=entre(2,3+dur(G));return[entre(11,19-b),b]};
const moins20=(G,z=tir(G))=>{if(z<.25){const a=entre(6,10);return[a,entre(2,a-2)]}const u=entre(3,9);return z<.45?[10+u,u]:[10+u,entre(2,Math.min(u,3+dur(G)))]};
// Propositions autour de n : le nombre inversé d'abord, puis des voisins.
function autour(n,k,{plus=[],min=0,max=maxi(3)}={}){
  const r=[n],aj=x=>{if(x!=null&&x>=min&&x<=max&&!r.includes(x)&&r.length<k)r.push(x)};
  if(n>10&&n%10&&inv(n)!==n)aj(inv(n));plus.forEach(aj);
  const v=n>10?mele([n+10,n-10,n+1,n-1,n+9,n-9]):mele([n+1,n-1,n+2,n-2,n+3]);v.forEach(aj);let i=1;while(r.length<k&&i<120){aj(n+i);aj(n-i);i++}
  return mele(r);
}
const tagInv=n=>v=>v===inv(n)?'inversion':'erreur';
const pas=(n,a,b)=>[...Array(n)].map((_,i)=>n===1?(a+b)/2:a+(b-a)*i/(n-1));
const nbChoix=G=>G.v===0?3:G.m===0?3:4;
const VIVES=['#ff5f8f','#2fb5e8','#4fc64f','#ffc928','#a06bff','#ff8a1f'];
const FORMES={triangle:'<path d="M0 -58L60 46H-60Z"',carre:'<path d="M-48 -48H48V48H-48Z"',rectangle:'<path d="M-68 -34H68V34H-68Z"',cercle:'<circle r="52"'};
const NOMF={triangle:'triangles',carre:'carrés',rectangle:'rectangles',cercle:'cercles'};

// Géométrie : noms, et la forme plate qui va avec chaque solide (celle qu'on confond).
const NF={cube:'le cube',boule:'la boule',pyramide:'la pyramide',cone:'le cône',cylindre:'le cylindre',pave:'le pavé',carre:'le carré',cercle:'le cercle',triangle:'le triangle',rectangle:'le rectangle'};
// Les sortes de formes à ranger, selon la taille du jeu. Chacune sort une fois avant de revenir. TM.forme en force une, pour les tests.
let sacFormes=[];
function sorteForme(G){
  if(TM.forme)return TM.forme;if(G.demo)return'simples';
  const l=[['simples'],['simples','figures'],['simples','figures','miroir'],['figures','miroir','tournees']][G.m].concat(G.m===2&&G.v>=2?['tournees']:[]);
  let i=sacFormes.findIndex(x=>l.includes(x));if(i<0){do sacFormes=mele(l);while(l.length>1&&sacFormes[0]===sorteForme.der);i=0}
  return sorteForme.der=sacFormes.splice(i,1)[0];
}
const JUM={cube:'carre',carre:'cube',boule:'cercle',cercle:'boule',pyramide:'triangle',triangle:'pyramide',cone:'triangle',cylindre:'rectangle',pave:'rectangle',rectangle:'pave'};
const rep=(G,op,y=560,{w=176,h=112,z=76,x0=250,dx=250}={})=>op.map((v,i)=>({v,sp:G.sp(R(-w/2,-h/2,w,h,30,'#fff')+T(v,0,4,z),x0+i*dx,y)}));
function motsN(n){const U=['zéro','un','deux','trois','quatre','cinq','six','sept','huit','neuf','dix','onze','douze','treize','quatorze','quinze','seize','dix-sept','dix-huit','dix-neuf'],D={2:'vingt',3:'trente',4:'quarante',5:'cinquante',6:'soixante',7:'soixante',8:'quatre-vingt',9:'quatre-vingt'};if(n===100)return'cent';if(n<20)return U[n];const d=Math.floor(n/10),r=n%10+(d===7||d===9?10:0);if(!r)return D[d]+(d===8?'s':'');return D[d]+((r===1||r===11)&&d<8?' et ':'-')+U[r]}

// Aide des boss en niveau facile : les quantités d'un calcul, à compter. Pour un moins, ce qui part est barré.
// Jusqu'à 10 et quelques : des billes, un groupe par couleur. Au-delà : des barres de 10 et des billes.
const croixB=(x,y,r)=>`<path d="M${x+r} ${y-r}L${x-r} ${y+r}" stroke="#d3202f" stroke-width="${r>8?5:3.5}" stroke-linecap="round"/>`;
function aCompter(a,op,c,rangs){
  const moins=op==='−',co=[ORANGE,'#2f8fe8'];
  if(a<=10&&c<10){const e=rangs?18:Math.min(36,(moins?390:360)/(moins?a:a+c)),r=e*.41,rang=(n,k,x0,y,co,off)=>[...Array(n)].map((_,j)=>{const x=x0+(j-(n-1)/2)*e,b=off&&j>=n-off;return C(x,y,r,b?'#fff':co,INK,3)+(b?croixB(x,y,r):'')}).join('');
    if(moins)return rang(a,0,0,0,co[0],c);
    if(rangs)return rang(a,0,0,-11,co[0])+rang(c,0,0,11,co[1]);
    const g=18,l=(a+c)*e+g;return rang(a,0,-l/2+a*e/2,0,co[0])+rang(c,0,l/2-c*e/2,0,co[1])}
  const larg=n=>Math.floor(n/10)*13+(n%10?6+Math.ceil(n%10/5)*15:0),dess=(n,x,co,ob=0,ou=0)=>{const d=Math.floor(n/10),u=n%10;let h='';
    for(let k=0;k<d;k++){const b=k>=d-ob,X=x+k*13;h+=R(X,-36,10,72,2,b?'#fff':co,INK,2)+[1,2,3,4,5,6,7,8,9].map(j=>`<path d="M${X} ${-36+j*7.2}h10" stroke="${INK}" stroke-width="1"/>`).join('')+(b?`<path d="M${X-3} -38L${X+13} 38M${X+13} -38L${X-3} 38" stroke="#d3202f" stroke-width="4" stroke-linecap="round"/>`:'')}
    for(let k=0;k<u;k++){const b=k>=u-ou,X=x+d*13+12+Math.floor(k/5)*15,Y=-29+k%5*14.5;h+=C(X,Y,6,b?'#fff':co,INK,2.5)+(b?croixB(X,Y,6):'')}return h};
  if(moins)return dess(a,-larg(a)/2,co[0],Math.floor(c/10),c%10);
  const l=larg(a)+28+larg(c);return dess(a,-l/2,co[0])+dess(c,l/2-larg(c),co[1])}

// Le bus de fin d'année : le nombre de passagers est écrit sur le rideau, et un groupe entier monte ou descend.
function busPlein(G){
  const mo=Math.random()<.45;let k;const mx=G.op==='grand'?99:maxi(G.m);k=Math.random()<.5?entre(1,mx<50?1:3)*10:entre(2,9);let a;if(PLAF===20){[a,k]=mo?moins20(G,.5+.5*Math.random()):plus20(G,.5+.5*Math.random())}else do a=nb(G.op==='grand'?3:G.m,G.m===1&&!G.op?11:21,mx-10);while(a%10===0||a+(mo?-k:k)<10||a+(mo?-k:k)>mx||mo&&k<10&&k>a%10);const r=mo?a-k:a+k,V=[1.35,1.1,.9,.8][G.v];let pret=false;
  const b=G.sp(busVide+R(-306,-110,470,140,16,'#e8385a')+[...Array(7)].map((_,i)=>`<path d="M${-262+i*64} -107V27" stroke="#b81f3e" stroke-width="12"/>`).join(''),-500,385),n=G.sp(TO(a,-71,-38,120),0,0,1,0,b.dans);
  const gens=(x,y)=>G.sp([-62,0,62].map((d,i)=>`<g transform="translate(${d} ${i%2?0:14})">${perso(i)}</g>`).join('')+R(-74,-118,148,74,24,mo?'#ffb3b3':'#8effa8')+T((mo?'−':'+')+k,0,-79,54),x,y,1.1);
  const its=autour(r,3,{min:1,plus:[mo?a+k:a-k]}).map((v,i)=>({v,sp:G.sp(R(-84,-50,168,100,30,'#fff')+T(v,0,4,74),280+i*220,900)}));
  const c=G.choix(its,r,{r:94,tag:v=>v===(mo?a+k:a-k)?(mo?'a ajouté':'erreur'):v===inv(r)?'inversion':'erreur',gagne:async()=>{n.html(TO(r,-71,-38,120,'#8effa8'));await G.att(700);FX.moteur();b.va({x:1700},600,'in');await G.att(300)}});
  G.attend=true;G.att(150).then(async()=>{await b.va({x:400},700*V);b.bond(1.03,200);await G.att(1100*V);
    if(mo){const g=gens(640,440);n.html(TO('?',-71,-38,110));FX.retire();await g.va({x:850},600*V,'lin')}else{const g=gens(1180,440);await g.va({x:850},600*V,'lin');FX.pose(3);n.html(TO('?',-71,-38,110))}
    G.sp(pancarte(300,96)+T(a+(mo?' − ':' + ')+k,0,4,64),400,205);await G.att(300);pret=true;G.attend=false;its.forEach((o,i)=>o.sp.va({y:588},220+i*60,'back'))});
  const mt=async()=>{const l=[G.sp(pancarte(820,300),500,380)];l.push(G.sp(T(a+(mo?' − ':' + ')+k+' = '+r,0,0,64),500,275));const q=G.cadre(G.quantite(a,mo?500:390,425,{ordre:'du'}),mo?620:400,180,1);l.push(q);FX.tic(4);await G.att(500);if(mo)(k>=10?q.big.slice(-k/10):q.pet.slice(-k)).forEach(z=>z.va({o:.2},300));else{const e=G.cadre(G.quantite(k,1080,425,{ordre:'du'}),200,180,q.sx);l.push(e);FX.pose(3);e.va({x:390+q.W*q.sx/q.sx/2+70},400)}await G.att(1900);l.forEach(z=>z.oter())};
  return{...c,dire:['bus'],next:()=>pret?c.next():null,indice:()=>G.calcul(a,mo?'−':'+',k),aide:mt,montre:async()=>{await mt();its.forEach(o=>o.sp.set({y:588}));await c.montre()}};
}
// ===== Le coffre-fort : les façons de donner le code =====
// Chaque façon dessine sa piste à gauche du coffre et rend b (secondes pour un bon joueur), indice() (sans la réponse), aide() (l'explication complète).
// pos : l'indice du jeu passe même après une inversion. roues : chaque roue a son propre code.
const BADGES=[['etoile','poisson'],['pomme','etoile'],['poussin','pomme'],['oeuf','poisson'],['biscuit','etoile']];
// Le dessin au-dessus de chaque roue dit quoi compter, ou quel calcul faire, pour cette roue.
const badge=(G,k,x)=>G.sp(pancarte(96,84,'#fff')+`<g transform="translate(${k==='poisson'?-5:0} 0) scale(${k==='poisson'?.68:.8})">${OBJ[k]}</g>`,x,140);
const CODES={
  // « 6 unités et 2 dizaines »
  mots(G,n,D,U){
    const ud=Math.random()<.6,eti=(x,q,b)=>G.sp(pancarte(230,150)+`<g transform="translate(-58 0)">${T(q,0,4,92)}</g><g transform="translate(42 0)">${b?`<g transform="scale(.5)">${barre()}</g>`:`<g transform="scale(1.7)">${cube()}</g>`}</g>`+T(b?(q>1?'dizaines':'dizaine'):(q>1?'unités':'unité'),0,102,36,'#fff','class="cri"'),x,205);
    eti(ud?430:170,D,true);eti(ud?170:430,U,false);
    return{b:6,indice:()=>G.places(),aide:async()=>{const f=G.sp(pancarte(500,440),290,365),q=G.quantite(n,290,375,{ordre:ud?'ud':'du'});await q.compte();q.va({o:0},200);await f.va({o:0},200);f.oter();q.oter()}};
  },
  // Des barres, des sachets ou de l'argent à compter
  tas(G,n){
    G.sp(pancarte(460,370),285,310);const q=G.cadre(G.quantite(n,285,310,{genre:un(n<60?['barres','sachets','euros','euros']:['barres','euros'])}),400,300,1.5);
    return{b:7,indice:()=>q.repere(),aide:()=>q.compte()};
  },
  // Deux sortes d'objets mélangés : une roue pour chacune
  objets(G,n,D,U){
    const k=un(BADGES),l=[[],[]];if(Math.random()<.5)k.reverse();G.sp(pancarte(460,390),285,310);k.forEach((o,i)=>badge(G,o,700+i*120));
    const cases=mele([...Array(20)].map((_,i)=>i));[D,U].forEach((q,i)=>{for(let j=0;j<q;j++){const c=cases.pop();l[i].push(G.sp(`<g transform="translate(${k[i]==='poisson'?-7:0} 0)">${OBJ[k[i]]}</g>`,117+c%5*84,175+Math.floor(c/5)*90,k[i]==='poisson'?.74:.92))}});
    const seul=async(i,f)=>{l[1-i].forEach(s=>s.va({o:.2},150));for(const[j,s]of l[i].entries())await f(s,j);await G.att(500);l[1-i].forEach(s=>s.va({o:1},150))};
    return{roues:1,pos:1,b:4.5+.35*(D+U),indice:async()=>{for(const i of[0,1])await seul(i,async s=>{s.bond(1.3,170);FX.tic(2);await G.att(190)})},
      aide:async()=>{const m=[];for(const i of[0,1])await seul(i,async(s,j)=>{m.push(G.sp(TO(j+1,0,0,54),s.x,s.y,1,0,G.H));s.bond(1.2,150);FX.tic(j);await G.att(230)});await G.att(500);m.forEach(s=>s.oter())}};
  },
  // Deux petits calculs : un par roue
  calculs(G,n,D,U,val){
    const k=un(BADGES),W=[D,U].map(x=>{if(x>1&&(x>8||Math.random()<.6)){const a=entre(1,x-1);return[a,'+',x-a]}const a=entre(x+1,Math.min(10,x+5));return[a,'−',a-x]}),but=[D,U],haut=Math.random()<.5?0:1;
    const c=W.map(([a,o,b],i)=>{badge(G,k[i],700+i*120);const y=i===haut?215:405;return G.sp(pancarte(440,164)+`<g transform="translate(-152 0) scale(${k[i]==='poisson'?.85:1.1})">${OBJ[k[i]]}</g>`+T(`${a} ${o} ${b}`,50,5,88),285,y)});
    return{roues:1,pos:1,b:7,indice:()=>{const i=val[haut]!==but[haut]?haut:1-haut;c[i].bond(1.06,250);return G.calcul(...W[i])},
      aide:async()=>{for(const i of[haut,1-haut]){const[a,o,b]=W[i],s=G.sp(pancarte(440,164,'#d9ffe2')+T(`${a} ${o} ${b} = ${but[i]}`,0,5,80),285,c[i].y,.8);s.va({s:1},180,'back');FX.tic(4+i);await G.att(1300)}}};
  },
  // Un seul calcul, dont le résultat est le code. La taille suit le chapitre.
  calcul(G,n,D,U){
    const L=[];const max=maxi(G.m);
    if(G.m<3||G.op==='dix')L.push([D*10,'+',U],[U,'+',D*10]);
    if(G.m===3||G.m===2&&!PLAF){if(n>19)L.push([n-10,'+',10]);if(n+10<=max)L.push([n+10,'−',10])}
    if(G.m===3&&G.op!=='dix'){
      // Deux nombres à deux chiffres, sans changer de dizaine
      if(D>1){const b=entre(1,D-1)*10+entre(0,U);L.push([n-b,'+',b],[n-b,'+',b])}
      if(D<9){const b=entre(1,9-D)*10+entre(0,9-U);L.push([n+b,'−',b],[n+b,'−',b])}
      // Un petit nombre qui fait passer la dizaine : 38 + 5
      if(U<9&&D>1){const b=entre(U+1,9);L.push([n-b,'+',b])}
    }
    const[a,o,b]=un(L),dur=a%10&&b%10&&b>9;
    G.sp(pancarte(460,210)+T(`${a} ${o} ${b}`,0,-24,96)+T('= ?',0,64,58,'#e8385a'),285,300);
    return{pos:1,b:dur?9:7,indice:()=>G.calcul(a,o,b),aide:async()=>{const f=G.sp(pancarte(470,420,'#fffdf5'),285,320,.3);f.va({s:1},180,'back');const t=G.sp(T(`${a} ${o} ${b} = ${n}`,0,0,66,'#0f7a3a'),285,175),q=G.cadre(G.quantite(n,285,370,{ordre:'du'}),400,230,1);FX.tic(4);await G.att(500);await q.compte();await G.att(500);[f,t,q].forEach(s=>s.oter())}};
  },
  // Une flèche entre deux dizaines
  ligne(G,n,D,U){
    const X=i=>95+i*38,y=345,d=D*10;
    G.sp(pancarte(470,330),285,310);
    G.sp(`<path d="M${X(0)} ${y}H${X(10)}" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>`+[...Array(11)].map((_,i)=>`<path d="M${X(i)} ${y-(i%10?i%5?14:22:30)}V${y+(i%10?i%5?14:22:30)}" stroke="${INK}" stroke-width="${i%5?5:8}" stroke-linecap="round"/>`).join('')+T(d,X(0)+4,y+86,56)+T(d+10,X(10)-6,y+86,d===90?48:56),0,0);
    G.sp(`<path d="M0 0L-24 -34H-10V-64H10V-34H24Z" fill="#e8385a" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`+C(0,-98,34,'#ffd21f',INK,5)+T('?',0,-95,50),X(U),y-26);
    const sauts=async(ec,ms)=>{const l=[];for(let i=1;i<=U;i++){l.push(G.sp(ec?TO(d+i,0,0,i===U?62:32):C(0,0,12,'#2fb5e8',INK,4),X(i)-(ec?0:19),y+(ec?i===U?-110:i%2?37:-34:0),1,0,G.H));FX.tic(i);await G.att(ms)}await G.att(1000);l.forEach(s=>s.oter())};
    return{pos:1,b:7,indice:()=>sauts(false,260),aide:()=>sauts(true,330)};
  },
  // Une suite à trou : le code est le nombre caché
  suite(G,n){
    let p,i,d;do{p=un([1,1,10,10,-1]);i=entre(1,3);d=n-i*p}while(d<1||d+3*p<1||d>99||d+3*p>99);
    const V=[0,1,2,3].map(j=>d+j*p),x=j=>-168+j*112;G.sp(pancarte(480,190)+V.map((v,j)=>R(x(j)-50,-52,100,104,16,j===i?'#ffd21f':'#fff',INK,6)+T(j===i?'?':v,x(j),5,62)).join(''),285,300);
    const saut=p>0?'+'+p:'−'+-p;
    return{pos:1,b:7,indice:()=>G.suite(V.slice(0,i+1).slice(-3).map(v=>v===n?'?':v),saut),
      aide:async()=>{const l=[];for(let j=1;j<4;j++){l.push(G.sp(TO(saut,0,0,40,'#ffd21f'),285+(x(j-1)+x(j))/2,180));FX.tic(j);await G.att(450);if(j===i){l.push(G.sp(R(-50,-52,100,104,16,'#b9ffc9')+T(n,0,5,62),285+x(j),300,.4));l[l.length-1].va({s:1},200,'back');await G.att(500)}}await G.att(900);l.forEach(z=>z.oter())}};
  },
};
// Les façons possibles suivent ce qui a été vu : la ligne et les suites viennent avec les nombres jusqu'à 100.
// Elles passent toutes, dans le désordre, avant de revenir. Après la démonstration, l'enfant joue ce qu'il vient de voir.
let sacCodes=[];
function codeSuivant(G){
  if(TM.code)return TM.code;
  const l=['mots','tas','objets','calculs','calcul',...(G.m===3?['ligne','suite']:[])];
  if(G.demo){sacCodes=['mots',...sacCodes.filter(x=>x!=='mots')];return'mots'}
  let i=sacCodes.findIndex(x=>l.includes(x));
  if(i<0){const der=codeSuivant.der;do sacCodes=mele(l);while(sacCodes[0]===der);i=0}
  return codeSuivant.der=sacCodes.splice(i,1)[0];
}
const JEUX=[
// ===== Nombres =====
{id:'ballons',n:'Les ballons',v:'Combien ?',fam:'nombres',but:'Dénombrer, dizaines et unités',c:'#7fd4ff',m:[0,1,2,3],t:8,f(G){
  G.bg(FOND.ciel()+FOND.collines(640,'#58c96b'));
  const n=G.m===0?entre(3,10):nb(G.m);let q;
  if(G.m===0){G.sp(pancarte(430,330),250,350);q=G.tas(un([OBJ.pomme,OBJ.etoile,OBJ.poussin]),n,250,350,{pas:76})}
  else{G.sp(pancarte(470,400),262,350);const g=un(['barres','barres','sachets','euros']);q=G.cadre(G.quantite(n,262,350,{genre:g}),415,335)}
  const d=Math.floor(n/10),op=autour(n,G.m?3:3,{min:1,plus:G.m&&G.v<2?[]:[d+n%10>9?d+n%10:null]}),xs=pas(op.length,600,910);
  const its=op.map((v,i)=>{const s=G.sp(`<g class="flotte" style="animation-delay:${-i*.7}s">${ballon(VIVES[(i+n)%6])}${T(v,0,0,74)}</g>`,xs[i],700,1.12);s.va({y:i%2?270:360},700+i*120,'out');return{v,sp:s}});
  const c=G.choix(its,n,{tag:tagInv(n),r:100,gagne:async it=>{FX.pop();it.sp.va({s:1.7,o:0},180);await G.att(160)}});
  return{...c,inv:G.m&&n,indice:()=>q.repere(),aide:()=>q.compte(),montre:async()=>{await q.compte();await c.montre()},dire:['combien']};
}},
{id:'fusee',n:'La fusée',v:'Fabrique',fam:'nombres',but:'Construire un nombre avec des dizaines et des unités',c:'#2a2466',m:[1,2,3],t:10,f(G){
  G.bg(FOND.pois('#2a2466','#3d3690',7,120)+`<circle cx="860" cy="170" r="70" fill="#ffe9a8" stroke="${INK}" stroke-width="6"/>`+FOND.sol(640,'#574fb0','#7a72d6'));
  // Quatre commandes : le nombre écrit, une fusée déjà en partie chargée, le nombre décomposé dans un sens ou dans l'autre, un petit calcul (Normal et Expert).
  const z=G.demo?0:Math.random(),dr=dur(G);let sorte=z<(dr?.2:.35)?'nombre':z<(dr?.5:.7)?'suite':z<(dr?.7:1)?'somme':'calcul',ab=null,d0=0,u0=0;
  // Fusée vide : 9 morceaux au plus, au-delà on touche sans réfléchir. Les plus grands nombres viennent avec une fusée déjà chargée, où il en manque 2 à 6.
  let n,g=0;do n=nb(G.m);while(sorte==='suite'?n%10<1||n<12:Math.floor(n/10)+n%10>9&&g++<200);
  const D=Math.floor(n/10),U=n%10;let txt=n+'';
  if(sorte==='suite'){d0=D-entre(D>1?1:0,Math.min(3,D));u0=U-entre(D>1?0:2,Math.min(3,U));if(d0<0||u0<0||d0+u0<1){d0=D>1?D-1:D;u0=Math.max(0,U-2)}if(d0+u0<1||d0===D&&u0===U){sorte='nombre';d0=u0=0}}
  if(sorte==='somme'){if(!U||!D)sorte='nombre';else if(Math.random()<.5){ab=mele([D*10,U]);txt=ab.join(' + ')}else txt=mele([D+' d',U+' u']).join('  ')}
  if(sorte==='calcul'){const l=[];if(D>1||U&&D)l.push([n-10,'+',10]);if(U>1&&D)l.push([n-Math.min(U-1,3),'+',Math.min(U-1,3)]);if(n+10<=maxi(G.m))l.push([n+10,'−',10]);if(l.length){ab=un(l);txt=ab.join(' ')}else sorte='nombre'}
  const cache=txt!==n+'';
  const F=G.sp('',565,400,1);F.html(fusee+`<rect x="-74" y="-80" width="148" height="236" rx="18" fill="#cfe6ff" stroke="${INK}" stroke-width="6"/>`);
  const fl=G.sp(flamme,565,585,.1);fl.set({o:0});F.devant();
  G.sp(pancarte(cache?270:170,cache?120:140,'#ffd21f')+T(txt,0,4,cache?62:100),cache?838:850,370);
  const LD=[],LU=[];let ok;
  const bD=G.sp(R(-95,-150,190,300,34,'#ffd9a8')+barre(24)+T('',0,0,20),125,390),bU=G.sp(R(-80,-80,160,160,34,'#ffd9a8')+`<g transform="scale(1.7)">${cube()}</g>`,312,460);
  if(Math.random()<.5){bD.set({x:298});bU.set({x:98})}
  const place=ms=>{const ec=Math.min(17,94/Math.max(1,LD.length));LD.forEach((s,i)=>s.va({x:-60+i*ec,y:26,sx:.62,sy:.95},ms));LU.forEach((s,i)=>s.va({x:52,y:130-i*22,s:.95},ms));ok?.set({o:LD.length+LU.length?1:.5})};
  const met=(b,ms=220)=>{const L=b?LD:LU,q=b?bD:bU;if(L.length>8){q.non();return}
    const s=G.sp(b?`<g transform="scale(.8)">${barre(26)}</g>`:cube(20),0,0,1,0,F.dans);s.set({x:q.x-565,y:q.y-400});L.push(s);FX.pose(LD.length+LU.length);place(ms)};
  // Toucher ce qui est dans la fusée le reprend : c'est l'enfant qui dit quand elle est prête.
  const ote=(b,ms=220)=>{const s=(b?LD:LU).pop();if(!s)return;const q=b?bD:bU;FX.retire();s.va({x:q.x-565,y:q.y-400,o:0},ms).then(()=>s.oter());place(ms)};
  const zD=G.sp('',530,430),zU=G.sp('',617,450);zD.w=52;zU.w=34;zD.tap=()=>ote(true);zU.tap=()=>ote(false);
  ok=G.bouton(836,545,1.05);
  for(let i=0;i<d0;i++)met(true,1);for(let i=0;i<u0;i++)met(false,1);place(1);
  bD.w=100;bU.w=80;bD.tap=()=>{bD.bond(1.1,120);met(true)};bU.tap=()=>{bU.bond(1.1,120);met(false)};
  ok.tap=()=>{const d=LD.length,u=LU.length;if(!(d+u)){ok.non();return}ok.bond(1.06,120);if(d!==D||u!==U){G.faux(d===U&&u===D?'inversion':'erreur',ok);return}
    G.vif=false;G.att(200).then(()=>{FX.decolle();fl.set({o:1});fl.va({s:1},200);F.va({y:-500},800,'in');fl.va({y:-315},800,'in');return G.att(500)}).then(()=>G.juste({x:565,y:300}))};
  return{inv:n,pos:1,indice:()=>ab?G.calcul(...ab.length>2?ab:[ab[0],'+',ab[1]]):cache?G.bulle(430,250,`<g transform="translate(-92 0)"><g transform="scale(.62)">${barre()}</g>${T('d',70,40,54)}</g><g transform="translate(92 0)"><g transform="scale(1.7)">${cube()}</g>${T('u',60,40,54)}</g>`):G.chiffres(n),aide:()=>G.panneau(n,565),
    verbe:cache?'Fabrique ce nombre !':sorte==='suite'?'Va jusqu’à '+n+' !':'Fabrique '+n,dire:cache?['fabrique']:['fabrique','n'+n],
    next:()=>{const d=LD.length,u=LU.length,s=d<D?bD:d>D?zD:u<U?bU:u>U?zU:ok;return{x:s.x,y:s.y,sp:s,vite:true}},
    montre:async()=>{while(LD.length>D){ote(true,120);await G.att(90)}while(LU.length>U){ote(false,120);await G.att(90)}while(LD.length<D||LU.length<U){met(LD.length<D,120);await G.att(130)}}};
}},
{id:'croco',n:'Le croco et la souris',v:'Le plus grand !',fam:'nombres',but:'Comparer',c:'#ffe066',m:[0,1,2,3],t:5,f(G){
  const petit=Math.random()<(G.v?.4:.25);G.bg(petit?FOND.pois('#ffd0e4','#ffb3d1',20,110):FOND.bandes('#7fe0c3','#5fd0b0',160,20));
  const k=G.v>=2||G.m?3:2;let L=[];
  if(G.m===0){while(L.length<k){const x=entre(1,10);if(!L.includes(x))L.push(x)}}
  else if(k===2||Math.random()<.5){do{const a=nb(G.m);L=[a];const b=un([inv(a),a+10-entre(3,9),a-10+entre(3,9)]);if(b>=10&&b<=maxi(3)&&b!==a)L.push(b);while(L.length<k){const c=nb(G.m);if(!L.includes(c))L.push(c)}}while(new Set(L).size<k)}
  else{const u=entre(1,2);while(L.length<k){const x=nb(G.m);if(!L.includes(x))L.push(x)}void u}
  L=mele(L);const b=petit?Math.min(...L):Math.max(...L);
  const bete=G.sp(petit?souris:croco,petit?500:380,petit?520:480,petit?1.25:1);
  const xs=pas(k,k===2?300:200,k===2?700:800);
  const its=L.map((v,i)=>({v,sp:G.sp(petit?`<g class="flotte" style="animation-delay:${-i*.5}s"><path d="M-86 48L-70 -40Q0 -84 86 -20L86 48Z" fill="#ffd21f" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/><circle cx="-54" cy="-22" r="9" fill="#e0a800"/><circle cx="60" cy="28" r="10" fill="#e0a800"/>${T(v,2,6,80)}</g>`:`<g class="flotte" style="animation-delay:${-i*.5}s"><path d="M68 0L112 -44V44Z" fill="${VIVES[i]}" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/><ellipse rx="86" ry="64" fill="${VIVES[i]}" stroke="${INK}" stroke-width="7"/>${oeil(-58,-22,10,-2,0)}${T(v,6,4,80)}</g>`,xs[i],215,.2)}));
  its.forEach((i,z)=>i.sp.va({s:1},300+z*80,'back'));
  const c=G.choix(its,b,{r:105,tag:v=>G.m&&v%10===(petit?Math.min:Math.max)(...L.map(y=>y%10))?'unités comparées':'erreur',gagne:async it=>{const s=it.sp;if(petit){bete.va({x:s.x-60,y:s.y+170},260);await G.att(260);FX.croc()}else{bete.dans.classList.add('ouvre');await bete.va({x:s.x-120,y:s.y+80},280);FX.croc();bete.dans.classList.remove('ouvre')}await s.va({s:0},140);await G.att(150)}});
  return{...c,verbe:petit?'Le plus petit !':'Le plus grand !',dire:[petit?'petit':'grand'],aide:()=>G.barresSous(its.map(o=>({v:o.v,x:o.sp.x})),430,150,k===2?330:270)};
}},
{id:'train',n:'Le petit train',v:'Du plus petit au plus grand',fam:'nombres',but:'Ranger dans l’ordre',c:'#ffb01f',m:[0,1,2,3],t:9,f(G){
  G.bg(plein('#ffcf5c')+FOND.collines(420,'#ffb01f')+FOND.sol(585,'#b86b2b','#7d431a'));
  const k=G.v===0?3:G.v===3||G.m===2?4:3,L=[];
  if(G.m){const a=nb(G.m);L.push(a);if(inv(a)!==a&&inv(a)>=10&&inv(a)<=maxi(3))L.push(inv(a))}
  while(L.length<k){const x=G.m?nb(G.m):entre(1,10);if(!L.includes(x))L.push(x)}
  const desc=G.v>=1&&Math.random()<.35,tri=[...L].sort((a,b)=>desc?b-a:a-b),mel=mele(L),ht=i=>70+(desc?k-1-i:i)*18;if(mel.join()===tri.join())mel.reverse();
  const loco=G.sp(`<g transform="scale(-1 1)">${locomotive}</g>`,896,520,1);const ws=pas(k,k===4?150:200,k===4?690:660).map((x,i)=>G.sp(wagon(k===4?150:180,ht(i),'#fff7e3'),x,560));
  // Le train avance vers la droite : le plus petit wagon est le premier à remplir, à gauche.
  const pos=ws.map((w,i)=>({x:w.x,y:560-ht(i)/2-4}));
  let i=0;const xs=pas(k,k===4?170:230,k===4?830:770);
  const its=mel.map((v,z)=>({v,sp:G.sp(R(-78,-62,156,124,24,VIVES[z])+T(v,0,4,80,'#fff','stroke="'+INK+'" stroke-width="14" paint-order="stroke" stroke-linejoin="round"'),xs[z],215,.2)}));
  its.forEach((o,z)=>{o.sp.w=72;o.sp.va({s:1},260+z*70,'back');o.sp.tap=()=>{if(o.v===tri[i]){o.sp.tap=null;const p=pos[i];o.sp.va({x:p.x,y:p.y,s:.78},240);FX.pose(i*2);i++;if(i===k){G.vif=false;G.att(300).then(()=>{FX.whoosh();[loco,...ws,...its.map(q=>q.sp)].forEach(s=>s.va({x:s.x+1300},900,'in'));return G.att(500)}).then(()=>G.juste({x:500,y:350}))}}else G.faux(G.m&&o.v%10===Math.min(...tri.slice(i).map(z=>z%10))?'unités comparées':'erreur',o.sp)}});
  return{verbe:desc?'Du plus grand au plus petit !':'Du plus petit au plus grand !',dire:[desc?'ordred':'ordre'],aide:()=>G.barresSous(its.filter(o=>o.sp.tap).map(o=>({v:o.v,x:o.sp.x})),400,130,k===4?205:255),next:()=>{const o=its.find(z=>z.v===tri[i]);return o&&o.sp.tap?{x:o.sp.x,y:o.sp.y,sp:o.sp}:null},montre:async()=>{for(;i<k;i++){const o=its.find(z=>z.v===tri[i]);FX.tic(i*2);o.sp.set({o:1});await o.sp.va({x:pos[i].x,y:pos[i].y,s:.78},280)}}};
}},
{id:'grenouille',n:'La grenouille',v:'Et après ?',fam:'nombres',but:'Suite des nombres, passer la dizaine',c:'#2aa7c9',m:[0,1,2,3],t:6,f(G){
  G.bg(FOND.bandes('#2aa7c9','#38b6d6',70,0));
  let p=G.v>=1&&Math.random()<.35?10:1,a;const rebours=Math.random()<(G.v?.35:.2),deux=!rebours&&p===1&&G.v>=1&&Math.random()<.3;
  if(p===10&&G.m)a=nb(G.m,G.m===3?31:11,G.m===3?69:maxi(G.m)-21);
  else if(G.m===0)a=entre(1,7);
  else{const dz=entre(G.m===3?6:1,G.m===3?10:Math.floor(maxi(G.m)/10));a=dz===10||Math.random()<.7?dz*10-entre(1,3):dz*10+entre(1,6);if(a>97)a=97}
  let pp=G.m?p:1;if(deux&&a+6<=(G.m?100:10)){pp=2}if(rebours){a+=3*pp;pp=-pp}{const h=Math.max(a,a+3*pp)-(PLAF||999);if(h>0)a-=Math.ceil(h/10)*10}const S=[a,a+pp,a+2*pp],b=a+3*pp;
  const xs=[130,320,510];S.forEach((v,i)=>G.sp(nenuphar()+R(-52,32,104,72,20,'#fff',INK,5)+T(v,0,70,58),xs[i],290,1.05));
  const but=G.sp(`<g class="pulse">${nenuphar('#ffd21f')}${T('?',0,2,60)}</g>`,720,290,1.15);G.sp(`<g class="flotte">${OBJ.etoile}</g>`,900,290,1.5);
  const g=G.sp(grenouille,510,262,.95);
  const op=autour(b,3,{plus:[b===100?90:null,b%10===0?b-10:null,b%10===0&&b<90?b+10:null]});
  const its=op.map((v,i)=>({v,sp:G.sp(R(-82,-56,164,112,30,'#fff')+T(v,0,4,74),250+i*250,540,.2)}));its.forEach((o,i)=>o.sp.va({s:1},250+i*80,'back'));
  const c=G.choix(its,b,{r:100,tag:tagInv(b),gagne:async it=>{it.sp.va({x:720,y:300,s:.6},220);FX.saut();g.va({x:615,y:120,r:10},220);await G.att(220);await g.va({x:720,y:250,r:0},200,'in');FX.pose(6)}});
  return{...c,verbe:pp<0?'Et après ? On recule !':'Et après ?',dire:[pp<0?'recule':'apres'],aide:async()=>{for(let i=0;i<3;i++){const s=G.sp(TO((pp<0?'−':'+')+Math.abs(pp),0,0,64,'#ffd21f'),[225,415,615][i],i<2?195:150,.2);s.va({s:1},160,'back');FX.tic(i*2);G.att(2300-i*380).then(()=>s.oter());await G.att(380)}await G.att(1250)},montre:async()=>{for(const [i,x] of xs.entries()){FX.tic(i*2);await g.va({x,y:262},180)}await c.montre()}};
}},
{id:'pluie',n:'Le panier',v:'Attrape !',fam:'nombres',but:'Reconnaître un nombre entendu',voix:true,c:'#8fd3f4',m:[0,1,2,3],t:9,f(G){
  G.bg(FOND.ciel('#8f7bff','#b3a5ff')+FOND.sol(625,'#4fc64f','#7ee07a'));
  const n=G.m===0?entre(1,10):nb(G.m),pa=G.sp(panier,500,575);
  const h=G.sp(`<g class="pulse">${R(-46,-42,92,84,26,'#ffd21f')}<path d="M-22 -10V10H-10L6 24V-24L-10 -10ZM16 -12Q26 0 16 12" fill="${INK}" stroke="${INK}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></g>`,80,560);h.w=50;h.tap=()=>dire('n'+n);
  let ob=[],t=.2,suite=[],pris=false;const leurres=autour(n,5,{plus:[n>=70?n-10:n>=60?n+10:null]}).filter(v=>v!==n);const vit=[95,125,170,215][G.v];
  const lache=()=>{if(!suite.length)suite=mele([n,...leurres.slice(0,3)]);const v=suite.pop();let x=0,e=0;do x=entre(150,850);while(e++<30&&ob.some(o=>o.y<230&&Math.abs(o.x-x)<170));const s=G.sp(C(0,0,58,VIVES[v%6])+T(v,0,4,66,'#fff','stroke="'+INK+'" stroke-width="12" paint-order="stroke" stroke-linejoin="round"'),x,30);s.v=v;s.vit=vit*(.9+Math.random()*.25);ob.push(s)};
  const vise=x=>pa.set({x:Math.max(110,Math.min(890,x))});let cible=500;
  return{verbe:'Attrape '+(G.facile&&!Son.voix?n:'!'),dire:['attrape','n'+n,'n'+n],bas:(x,y,s)=>{if(s!==h)cible=x},bouge:x=>cible=x,
    tick(dt){
      vise(pa.x+(cible-pa.x)*Math.min(1,dt*16));t-=dt;if(t<=0){lache();t=[1.25,1.0,.8,.62][G.v]}
      for(const o of ob){o.set({y:o.y+o.vit*dt});if(!o.pris&&o.y>520&&o.y<572&&Math.abs(o.x-pa.x)<(o.v===n?98:60)){o.pris=true;if(o.v===n){o.va({x:pa.x,y:560,s:.6},120);if(!pris){pris=true;G.juste(pa)}}else{o.va({y:120,x:o.x+(o.x<500?-400:400),r:300,o:0},500);G.faux(tagInv(n)(o.v),pa)}}else if(o.y>640&&!o.pris){o.pris=true;o.va({o:0},150)}}
      ob=ob.filter(o=>o.o>0||!o.pris);
    },
    next(){const o=ob.filter(o=>!o.pris&&o.v===n).sort((a,b)=>b.y-a.y)[0];const x=o?o.x:pa.x,gene=ob.find(z=>!z.pris&&z.v!==n&&z.y>380&&z.y<580&&(!o||z.y>o.y-30)&&Math.abs(z.x-x)<95);if(gene){const d=gene.x>=x?-1:1;let c=gene.x+d*125;if(c<115||c>885)c=gene.x-d*125;return{x:c,y:580,vite:true}}return o?{x:o.x,y:580,vite:true}:null},
    indice:async()=>{dire('n'+n);await G.montreQ(n)},montre:async()=>{dire('n'+n);const s=G.sp(TO(n,0,0,190),500,330,.3);await s.va({s:1},300,'back');await G.att(900)}};
}},
{id:'puzzle',n:'La pièce perdue',v:'Répare !',fam:'nombres',but:'1 de plus, 10 de plus dans le tableau',c:'#ff9a6b',m:[1,2,3],t:9,f(G){
  G.bg(FOND.damier('#ff9a6b','#ff8a57',90));
  const mx=Math.floor(maxi(G.m)/10),l0=Math.max(0,entre(G.m===3?3:0,mx-2)),c0=entre(0,5),K=5,L=3,z=104,X=70,Y=130;
  const tl=entre(0,2),tc=entre(1,3),n=(l0+tl)*10+c0+tc;
  G.sp(R(0,0,K*z+28,L*z+28,22,'#fff7e3'),X-14,Y-14);let but;
  const vides=G.v>=2?[[tl,tc],[tl===0?1:0,tc+1],[tl===2?1:2,tc-1]]:[[tl,tc]];
  for(let l=0;l<L;l++)for(let c=0;c<K;c++){const v=(l0+l)*10+c0+c,x=X+c*z+z/2,y=Y+l*z+z/2;
    if(l===tl&&c===tc)but=G.sp(`<g class="pulse"><rect x="-48" y="-48" width="96" height="96" rx="12" fill="#22143a" opacity=".85"/>${T('?',0,3,60,'#ffd21f')}</g>`,x,y);
    else G.sp(R(-48,-48,96,96,12,vides.some(q=>q[0]===l&&q[1]===c)?'#ddd2bd':(v%10===0?'#ffd9a8':'#fff'),INK,4)+(vides.some(q=>q[0]===l&&q[1]===c)?'':T(v,0,3,52)),x,y)}
  const op=autour(n,3,{plus:[n+10,n-10]});
  const its=op.map((v,i)=>({v,sp:G.sp(R(-56,-56,112,112,16,'#ffd21f')+T(v,0,3,60),[720,880,800][i],[210,320,480][i],1,[-8,7,-4][i])}));
  its.forEach(o=>G.glisse(o.sp,()=>[{x:but.x,y:but.y,r:110}],()=>{if(o.v===n){its.forEach(q=>q.sp.prise=null);o.sp.va({x:but.x,y:but.y,s:.86,r:0},140);FX.pose(5);G.vif=false;G.att(200).then(()=>G.juste(o.sp))}else{o.sp.maison();G.faux(o.v===inv(n)?'inversion':Math.abs(o.v-n)===10?'dizaine':'erreur')}}));
  const b=its.find(o=>o.v===n).sp;
  return{verbe:'La pièce perdue',dire:['repare'],aide:async()=>{const h=[];for(const[l,c,t] of [[tl,tc-1,'+1'],[tl?tl-1:tl+1,tc,tl?'+10':'-10']]){const x=X+c*z+z/2,y=Y+l*z+z/2;h.push(G.halo({x,y},58),G.sp(TO(t,0,0,46,'#ffd21f'),x+(c<tc?46:0),y+(l<tl?48:l>tl?-48:0),1,0,G.H));FX.tic(h.length*2);await G.att(700)}await G.att(1100);h.forEach(s=>s.oter())},next:()=>b.prise?{de:[b.x,b.y],a:[but.x,but.y],sp:b}:null,montre:async()=>{await b.va({x:but.x,y:but.y,s:.86,r:0},450);G.halo(but,70)}};
}},
{id:'flechettes',n:'La cible',v:'Les dizaines !',fam:'nombres',but:'Chiffre des dizaines, chiffre des unités',c:'#e8385a',m:[1,2,3],t:4.5,f(G){
  G.bg(FOND.rayons('#1f8a86','#239a95',500,350));
  let n;do n=nb(G.m);while(n%10===Math.floor(n/10)||n%10===0);
  const diz=Math.random()<.5,D=Math.floor(n/10),U=n%10,ci=(x,v)=>G.sp(`<g class="flotte" style="animation-delay:${-x/300}s">${C(0,0,140,'#e8385a',INK,8)}${C(0,0,112,'#fff',INK,0)}${C(0,0,84,'#ffd21f',INK,0)}${T(v,0,6,170)}</g>`,x,310,.3);
  const its=[{v:0,sp:ci(362,D)},{v:1,sp:ci(638,U)}];its.forEach(o=>o.sp.va({s:1},280,'back'));
  const pic=G.sp(pancarte(230,130)+(diz?`<g transform="rotate(90) scale(.62)">${barre()}</g>`:`<g transform="scale(2)">${cube()}</g>`),500,550);
  const c=G.choix(its,diz?0:1,{r:145,tag:()=>'inversion',gagne:async it=>{const f=G.sp(`<path d="M0 0L70 70" stroke="${INK}" stroke-width="14"/><path d="M60 60L110 70L70 110Z" fill="#2fb5e8" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`,it.sp.x+400,it.sp.y+400);await f.va({x:it.sp.x+30,y:it.sp.y+30},170,'in');FX.frappe();await G.att(220)}});
  void pic;
  const mon=async()=>{const q=G.quantite(n,500,350,{ordre:'du'});q.set({s:.1});const f=G.sp(pancarte(480,350),500,350,.1);q.devant();f.va({s:1},200);await q.va({s:1},220);const l=G.sp(T(n,0,0,80),680,460);G.att(1700).then(()=>l.oter());await G.att(200);for(const s of diz?q.big:q.pet){s.va({y:s.y-14},120);FX.tic(3);await G.att(150)}await G.att(600);f.va({o:0},150);q.va({o:0},150)};
  return{...c,verbe:diz?'Touche les dizaines !':'Touche les unités !',dire:[diz?'dizaines':'unites'],indice:()=>G.montreQ(n),aide:mon,montre:async()=>{await mon();await c.montre()}};
}},
{id:'coffre',n:'Le coffre-fort',v:'Ouvre le coffre !',fam:'nombres',but:'Trouver un code : dizaines et unités, objets à compter, calculs',c:'#ffd21f',m:[1,2,3],t:11,f(G){
  G.bg(FOND.bandes('#3c3166','#463a76',110,45));
  const mode=codeSuivant(G);let n;do n=nb(G.m);while(n%10===0);const D=Math.floor(n/10),U=n%10;
  const cf=G.sp(coffre,760,370,.93),val=[0,0],mol=[],but=[D,U];
  const code=CODES[mode](G,n,D,U,val);
  [0,1].forEach(i=>{
    const x=700+i*120,m=G.sp(R(-50,-62,100,124,16,'#fff')+T('0',0,5,100),x,340);mol.push(m);
    const f=(up)=>{const b=G.sp(R(-50,-34,100,68,18,'#ffd21f')+`<path d="M-20 ${up?10:-10}L0 ${up?-12:12}L20 ${up?10:-10}" stroke="${INK}" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,x,340+(up?-108:108));b.w=48;b.tap=()=>{val[i]=(val[i]+(up?1:9))%10;FX.tic(val[i]);m.html(R(-50,-62,100,124,16,'#fff')+T(val[i],0,5,100));m.bond(1.1,110);b.bond(1.1,90)};return b};
    m.h=f(true);m.b=f(false)});
  const ok=G.sp(R(-190,-46,380,92,40,'#e8385a')+T('Ouvrir',0,4,52,'#fff','class="cri"'),300,580);ok.w=80;
  const ouvre=async()=>{FX.boum();cf.va({sx:.1,x:560},350);[...mol,...mol.flatMap(m=>[m.h,m.b])].forEach(s=>s.va({o:0},120));G.sp(R(-190,-150,380,300,16,'#22143a')+`<g transform="translate(0 40) scale(1.3)">${[[-80,30],[-30,40],[30,30],[80,42],[-50,-10],[10,-14],[56,-6]].map(([x,y])=>`<g transform="translate(${x} ${y})">${piece()}</g>`).join('')}</g>`,760,370);await G.att(420)};
  ok.tap=()=>{ok.bond(1.06,120);const v=val[0]*10+val[1];if(v===n){G.vif=false;ouvre().then(()=>G.juste({x:760,y:370}))}else G.faux(v===inv(n)?'inversion':'erreur',cf)};
  return{dire:['coffre'],b:code.b,t:11*code.b/6,next:()=>{for(const i of [0,1])if(val[i]!==but[i]){const up=(but[i]-val[i]+10)%10<=5,b=up?mol[i].h:mol[i].b;return{x:b.x,y:b.y,sp:b,vite:true}}return{x:ok.x,y:ok.y,sp:ok}},
    // Roues à deux codes séparés : le nombre n'a pas de dizaines à opposer. Ailleurs, l'inversion garde son explication.
    inv:code.roues?0:n,pos:code.pos,indice:code.indice,aide:code.aide,
    montre:async()=>{await code.aide();mol.forEach((m,i)=>m.html(R(-50,-62,100,124,16,'#b9ffc9')+T(but[i],0,5,100)));FX.cloche();await G.att(500)}};
}},
{id:'cartes',n:'Les cartes nombres',v:'Assemble !',fam:'nombres',but:'34, c’est 30 et 4',c:'#a06bff',m:[1,2,3],t:8,f(G){
  G.bg(FOND.pois('#6a4bd8','#7a5ce6',26,140));
  let n;do n=nb(G.m);while(n%10===0||n%10===Math.floor(n/10));const D=Math.floor(n/10),U=n%10;
  const grande=v=>R(-88,-70,176,140,18,'#ffd9a8')+T(Math.floor(v/10),-39,5,118)+T('0',39,5,118),petite=v=>R(-43,-70,86,140,18,'#ffd9a8')+T(v,0,5,118);
  G.sp(pancarte(240,170,'#fff')+T(n,0,6,140),200,230);
  const z=G.sp(`<rect x="-118" y="-84" width="236" height="168" rx="24" fill="#0002" stroke="#fff" stroke-width="6" stroke-dasharray="20 16"/>`,640,240,1.2);
  const mx=Math.max(3,Math.floor(maxi(G.m)/10));
  const Ds=mele([D,U<=9&&U!==D&&U>0?U:null,...mele([1,2,3,4,5,6,7,8,9].filter(x=>x!==D&&x!==U&&x<=mx+1))].filter(x=>x)).filter((x,i,a)=>x!==D),dz=mele([D,Ds.find(x=>x===U)||Ds[0]]),uz=mele([U,D]);
  let pd=null,pu=null;
  const fin=()=>{if(pd!==D||pu!==U)return;G.vif=false;G.att(260).then(()=>{FX.cloche();return G.att(200)}).then(()=>G.juste({x:640,y:240}))};
  const its=[...dz.map((v,i)=>({v,b:1,sp:G.sp(grande(v*10),170+i*250,520)})),...uz.map((v,i)=>({v,b:0,sp:G.sp(petite(v),650+i*170,520)}))];
  its.forEach(o=>G.glisse(o.sp,()=>(o.b?pd:pu)==null?[{x:640,y:240,r:190}]:[],()=>{
    if(o.v===(o.b?D:U)){o.sp.prise=null;if(o.b){pd=o.v;o.sp.va({x:640,y:240,s:1.1},160);if(pu!=null)its.find(q=>!q.b&&q.v===U).sp.devant()}else{pu=o.v;o.sp.devant();o.sp.va({x:640+49,y:240,s:1.1},160)}FX.pose(4);fin()}
    else{o.sp.maison();G.faux(o.v===(o.b?U:D)?'inversion':'erreur')}}));
  void z;const sd=its.find(o=>o.b&&o.v===D).sp,su=its.find(o=>!o.b&&o.v===U).sp;
  return{inv:n,pos:1,indice:()=>G.chiffres(n),aide:()=>G.panneau(n,500),verbe:'Assemble '+n,dire:['assemble','n'+n],next:()=>pd==null?{de:[sd.x,sd.y],a:[640,240],sp:sd}:pu==null?{de:[su.x,su.y],a:[690,240],sp:su}:null,montre:async()=>{sd.devant();await sd.va({x:640,y:240,s:1.1},350);FX.pose(1);su.devant();await su.va({x:689,y:240,s:1.1},400);FX.pose(5);await G.att(300)}};
}},
{id:'vrai',n:'Vrai ou faux',v:'Vrai ou faux ?',fam:'nombres',but:'Vérifier vite un nombre ou un calcul',c:'#4fc64f',m:[0,1,2,3],t:6,f(G){
  G.bg(FOND.rayons('#ffc928','#ffd65c',500,260));
  const vrai=Math.random()<.5;let q,n,af,verif;G.sp(pancarte(740,300),490,262);
  if(G.m===0){n=entre(3,10);af=vrai?n:autour(n,2,{min:1}).find(x=>x!==n);q=G.tas(un([OBJ.biscuit,OBJ.poussin,OBJ.pomme]),n,335,262,{pas:74});verif=()=>q.compte()}
  else{do n=nb(G.m);while(n%10===0||inv(n)===n);af=vrai?n:Math.random()<.65&&inv(n)<100&&inv(n)>9?inv(n):un([n+10,n+1,n-1]);const g=un(['barres','barres','sachets','euros']);q=G.cadre(G.quantite(n,325,262,{genre:g}),365,235);verif=()=>q.compte()}
  G.sp(T('=',592,262,90)+T(af,735,266,150));
  const its=[{v:true,sp:G.sp(buzzer('#2bb84f',coche),300,535)},{v:false,sp:G.sp(buzzer('#e8385a',croix),700,535)}];
  const c=G.choix(its,vrai,{r:120,tag:()=>af===inv(n)?'inversion':'erreur',gagne:async it=>{FX.frappe();await it.sp.va({sy:.8},70);await it.sp.va({sy:1},90)}});
  return{...c,dire:['vrai'],indice:()=>q.repere(),aide:verif,montre:async()=>{await verif();await c.montre()}};
}},
{id:'ascenseur',n:'L’ascenseur',v:'Stop !',fam:'nombres',but:'Compter de 1 en 1, de 10 en 10',c:'#ff7a4d',m:[0,1,2,3],t:12,chronoForce:false,f(G){
  G.bg(plein('#43306b')+`<rect x="250" y="${B0}" width="500" height="${BW}" fill="#5a4390"/><path d="M250 ${B0}v${BW}M750 ${B0}v${BW}" stroke="${INK}" stroke-width="8"/>`);
  const p=G.m===0?1:G.m===2?1:10;let a,b;
  if(G.m===0){a=0;b=entre(4,10)}else if(G.m===1){a=0;b=entre(3,6)*10}else if(G.m===2){const z=entre(2,5)*10;a=z-entre(3,5);b=z+entre(0,3)}else if(Math.random()<.4){a=0;b=10*entre(6,10)}else{a=entre(1,9);b=a+10*entre(4,9)}
  const cab=G.sp(R(-150,-130,300,260,20,'#ffd21f')+R(-120,-100,240,170,14,'#22143a')+`<g transform="translate(0 100) scale(.4)"></g>`,390,340),af=G.sp(T(a,0,0,140,'#8effc0'),390,328);
  G.sp(pancarte(190,120,'#fff')+T('stop à',0,-32,34)+T(b,0,22,68),660,190);
  const bt=G.sp(buzzer('#e8385a',T('STOP',0,-6,56,'#fff','class="cri"')),840,470,1.05);bt.w=130;
  let v=a,t=0,passe=0;const cad=Math.max(.42,[1.15,.95,.72,.52][G.v]*(G.k||1));const lig=pas(9,-100,800).map(y=>G.sp(`<path d="M-250 0H250" stroke="${INK}" stroke-opacity=".5" stroke-width="7"/>`,500,y));lig.forEach(l=>l.el.parentNode.prepend(l.el));
  const redem=()=>{v=a;t=-.5;passe=0;af.html(T(v,0,0,140,'#8effc0'))};
  bt.tap=()=>{bt.va({sy:.8},60).then(()=>bt.va({sy:1.05},90));if(v===b){FX.cloche();G.vif=false;cab.bond(1.08);G.att(250).then(()=>G.juste(cab))}else{if(G.faux(v<b?'trop tôt':'trop tard',cab))redem()}};
  return{verbe:'Stop à '+b+' !',dire:['stop','n'+b],t:12,tick(dt){for(const l of lig){l.y+=dt*150/cad;if(l.y>800)l.y-=1012;l.maj()}if(!G.depart&&!G.demo&&G.facile)return;t+=dt;if(t>=cad){t-=cad;if(v===b||passe){passe++;if(G.faux('trop tard',cab))redem();return}v+=p;FX.tic((v-a)/p);af.html(T(v,0,0,140,'#8effc0')).bond(1.12,120)}},
    next:()=>v===b?{x:bt.x,y:bt.y,sp:bt,vite:true}:G.demo&&v===b-p?{att:30}:null,montre:async()=>{for(let i=Math.max(a,b-3*p);i<=b;i+=p){af.html(T(i,0,0,140,i===b?'#ffd21f':'#8effc0'));FX.tic((i-a)/p);await G.att(300)}cab.bond(1.1)}};
}},
{id:'ouvre',n:'Ouvre le sachet',v:'Juste ce qu’il faut !',fam:'nombres',but:'1 sachet vaut 10 billes : l’ouvrir pour en donner moins',c:'#2fb5a5',m:[0,1],t:11,f(G){
  G.bg(FOND.pois('#2fb5a5','#3cc4b3',22,120));
  // Un seul geste : toucher. Un sachet de l'étagère va dans la boîte ; celui du plateau s'ouvre sur place, et ses billes se donnent une par une.
  // Pour 23 : deux sachets, puis 3 billes. Rien n'affiche le total, et c'est à l'enfant de dire qu'il a fini.
  // Les premières fois, aux vitesses calmes : d'abord 20 ou 30, sans plateau, puis un seul sachet et quelques billes, puis tout.
  // Le stock est toujours le même : il ne donne pas d'indice, et 31 reste possible quand on demande 13.
  const deja=G.demo||!G.facile||!G.m?9:P.sk.ouvre?.n||0,seuls=deja===0,N0=G.m===0?2:5;let n;
  if(G.demo)n=G.m?12:3;else if(G.m===0)n=entre(4,10);else if(seuls)n=un([20,30]);else if(deja<3)n=entre(12,15);else do n=entre(1,3)*10+(Math.random()<.15?0:entre(1,6));while(inv(n)===n||n===10);
  const D=Math.floor(n/10),U=n%10;
  const ex=i=>G.m?74+i*88:190+i*120,ey=205,px=j=>114+(j%5)*68,py=j=>478+Math.floor(j/5)*72,bx=i=>574+i*64,by=350,lx=k=>bx(sb.length)+2+Math.floor(k/5)*40,ly=k=>270+(k%5)*40;
  G.sp(R(-226,-14,452,28,10,'#b86b2b'),250,302);if(!seuls)G.sp(R(-200,-90,400,180,30,'#fff7e3'),250,514);
  G.sp(R(-226,-125,452,250,26,'#ffd9a8')+R(-208,-107,416,214,16,'#fff7e3',INK,4),746,350);G.sp(pancarte(300,112,'#ffd21f')+T(n,-66,4,88)+`<g transform="translate(72 0)">${bille(30)}</g>`,746,150);
  const S=[...Array(N0)].map((_,i)=>({i,sp:G.sp(sachet(),ex(i),ey,.9)})),sb=[],bl=[];let B=[],occ=false,plat=null,calme_=0;
  const cz=G.sp(C(0,0,34,'#ffd21f')+`<g transform="scale(.72)" stroke="${INK}" stroke-width="8" fill="none" stroke-linecap="round"><path d="M-12 8L18 -32M12 8L-18 -32"/><circle cx="-16" cy="20" r="11"/><circle cx="16" cy="20" r="11"/></g>`,326,470);cz.cl('pulse');cz.set({o:0});cz.w=0;
  const ok=G.sp(R(-190,-48,380,96,42,'#2bb84f')+T('C’est bon !',-30,4,50,'#fff','class="cri"')+`<path d="M116 2L134 22L164 -20" stroke="#fff" stroke-width="13" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,746,570);ok.w=90;
  const total=()=>sb.length*10+bl.length;const lab=G.demo?G.sp('',900,460,1,0,G.H):null;
  const place=(ms=220)=>{calme_=0;ok.set({o:total()?1:.45});for(const s of S)if(s.sp){const k=sb.indexOf(s);s.sp.va(s===plat?{x:250,y:520,s:.92}:k<0?{x:ex(s.i),y:ey,s:.9}:{x:bx(k),y:by,s:.74},ms);s.sp.w=k<0?42:30}for(const b of B){const k=bl.indexOf(b);b.sp.va(k<0?{x:px(b.j),y:py(b.j),s:1}:{x:lx(k),y:ly(k),s:.6},ms);b.sp.w=k<0?30:18}
    if(plat)cz.devant();cz.set({o:plat?1:0});if(lab&&total()){lab.html(TO(total(),0,0,90,'#ffd21f'));dire('n'+total())}};
  // Il y a toujours un sachet à ouvrir sur le plateau, tant que l'étagère en a un.
  const sert=()=>{if(seuls||B.length||plat)return;plat=S.filter(s=>s.sp&&!sb.includes(s)).pop()||null;plat?.sp.devant()};
  const sac=s=>{s.sp.tap=()=>{if(occ)return;if(s===plat){ouvre();return}const k=sb.indexOf(s);if(k<0){sb.push(s);FX.pose(sb.length*3)}else{sb.splice(k,1);FX.retire();sert()}s.sp.devant();place()}};S.forEach(sac);
  const ouvre=()=>{const s=plat;if(!s)return;plat=null;s.sp.oter();s.sp=null;FX.pop();
    B=[...Array(10)].map((_,j)=>{const b={j,sp:G.sp(bille(28),250+(j%2?14:-14),480+Math.floor(j/2)*22,.5)};b.sp.tap=()=>{if(occ)return;const k=bl.indexOf(b);if(k<0){bl.push(b);FX.tic(bl.length)}else{bl.splice(k,1);FX.retire()}b.sp.devant();place();if(bl.length===10)ferme()};return b});place(300)};
  // Dix billes seules dans la boîte redeviennent un sachet : 10 unités font 1 dizaine.
  const ferme=async()=>{occ=true;const s=S.find(s=>!s.sp),x=bx(sb.length);await G.att(260);B.forEach(b=>b.sp.va({x,y:by,s:.4},200,'io'));await G.att(210);B.forEach(b=>b.sp.oter());B=[];bl.length=0;s.sp=G.sp(sachet(),x,by,.3);sac(s);sb.push(s);sert();place();FX.pose(9);const t=G.sp(TO('10',0,0,80,'#ffd21f'),x,by-60,.3);t.va({s:1},200,'back').then(()=>G.att(500)).then(()=>t.oter());occ=false};
  ok.tap=()=>{const t=total();if(!t){ok.non();return}ok.bond(1.06,120);if(t===n){G.vif=false;G.att(200).then(()=>G.juste({x:746,y:350}));return}
    if(G.v>0){const z=G.sp(TO(t,0,0,120,'#ffb3b3'),746,by,.3,0,G.H);z.va({s:1},180,'back').then(()=>G.att(700)).then(()=>z.oter())}G.faux(t===inv(n)&&U?'inversion':t<n?'pas assez':'trop',ok)};
  // 10, 20, 21, 22… : ce que la boîte contient vraiment.
  const compte=async(c,p=230)=>{while(occ)await G.att(50);let t=0;const l=G.sp('',746,by,1,0,G.H);for(const o of[...sb,...bl]){t+=sb.includes(o)?10:1;FX.tic(t%10||t/10+8);o.sp.bond(1.12,140);l.html(TO(t,0,0,80)).set({x:o.sp.x,y:o.sp.y-(sb.includes(o)?0:34)});await G.att(sb.includes(o)?p*1.7:p)}l.html(TO(t,0,0,80,c)).va({x:746,y:by,s:1.7},220,'back');await G.att(800);l.oter()};
  sert();place(1);
  return{verbe:n+' billes, pas plus !',dire:['n'+n,'pasplus'],
    // Personne ne touche rien : les sachets remuent, sans dire lequel choisir.
    tick(dt){if(G.facile&&!G.demo&&(calme_+=dt)>5){calme_=0;S.forEach(s=>s.sp&&!sb.includes(s)&&s.sp.bond(1.08,300))}},
    next:()=>{if(occ)return null;const v=o=>({x:o.x,y:o.y,sp:o,vite:!G.demo});if(sb.length<D)return v(S.find(s=>s.sp&&s!==plat&&!sb.includes(s)).sp);if(bl.length<U)return v(B.length?B.find(b=>!bl.includes(b)).sp:plat.sp);return{x:ok.x,y:ok.y,sp:ok}},
    // Avant de commencer : un sachet, c'est 10. Après une erreur : on compte ce qu'il y a dans la boîte, jamais la réponse, et l'enfant corrige.
    aide:async()=>{if(total())return compte('#ffb3b3');const s=S.find(s=>s.sp).sp,l=G.sp(TO('10',0,0,90,'#ffd21f'),s.x,s.y,.3);FX.pose(4);dire('n10');s.bond(1.15,300);l.va({s:1},200,'back');await G.att(1100);l.oter()},
    montre:async()=>{while(occ)await G.att(50);bl.length=0;sb.length=Math.min(sb.length,D);if(U&&!B.length){sert();ouvre()}for(const s of S)if(s.sp&&s!==plat&&sb.length<D&&!sb.includes(s))sb.push(s);bl.push(...B.slice(0,U));place(350);await G.att(450);await compte('#8effa8',190)}};
}},
{id:'monnaie',n:'La caisse',v:'Donne',fam:'nombres',but:'Payer avec des billets de 10 et des pièces de 1',c:'#1f8a5a',m:[1,2,3],t:10,f(G){
  G.bg(FOND.bandes('#7be0a8','#6ad49a',140,90)+FOND.sol(400,'#b86b2b','#8f4e1b'));
  const n=nb(G.m,G.m===3?31:11,Math.min(79,maxi(G.m))),D=Math.floor(n/10),U=n%10;
  G.sp(monstre('#2fb5e8','#a5e4ff')+gueule(.3),180,255,.95);G.sp(pancarte(240,130,'#fff')+T(n+' €',0,4,88),430,190,1,-3);
  const tir=G.sp(R(-190,-95,380,190,24,'#5c3216')+R(-170,-75,340,150,16,'#7d431a',INK,4),770,214);
  let d=0,u=0;const M=[],LB=[],LU=[],ok=G.bouton(770,378,1.2);
  const P1=[],nd=D+Math.min(2,6-Math.min(5,D)),nu=Math.min(9,U+2);for(let i=0;i<nd;i++)P1.push(1);for(let i=0;i<nu;i++)P1.push(0);
  const l1=P1.filter(x=>x).length;let id=0,iu=0;const inverse=Math.random()<.6; // pièces à gauche, comme dans les cas où l’enfant inverse
  for(const b of P1){const i=b?id++:iu++;const col=b?i%4:i%5,li=b?Math.floor(i/4):Math.floor(i/5);const x=b?(inverse?520:90)+col*122:(inverse?90:650)+col*68;
    const s=G.sp(b?billet():piece(),x,b?480+li*84:480+li*76,b?1.05:1.15);s.b=b;s.w=b?44:26;M.push(s);
    s.x0=s.x;s.y0=s.y;s.tap=()=>{const L=b?LB:LU,k=L.indexOf(s);if(k<0){L.push(s);FX.piece()}else{L.splice(k,1);FX.retire()}place()}}
  // Une pièce posée se reprend d'un toucher, et c'est l'enfant qui dit quand le compte est bon.
  function place(ms=220){d=LB.length;u=LU.length;ok.set({o:d+u?1:.45});for(const s of M){const k=(s.b?LB:LU).indexOf(s);s.va(k<0?{x:s.x0,y:s.y0,s:s.b?1.05:1.15}:s.b?{x:645+(k%3)*28+Math.floor(k/3)*8,y:179+(k%3)*22+Math.floor(k/3)*14,s:.8}:{x:830+(k%3)*42,y:164+Math.floor(k/3)*48,s:.8},ms)}for(const s of[...LB,...LU])s.devant()}
  ok.tap=()=>{if(!(d+u)){ok.non();return}ok.bond(1.06,120);if(d===D&&u===U){G.vif=false;FX.piece();G.att(250).then(()=>G.juste(tir))}else G.faux(d===U&&u===D?'inversion':'erreur',ok)};
  void l1;place(1);
  return{verbe:'Donne '+n+' €',dire:['donne','n'+n],next:()=>{const s=d<D?M.find(s=>s.b&&!LB.includes(s)):u<U?M.find(s=>!s.b&&!LU.includes(s)):ok;return{x:s.x,y:s.y,sp:s,vite:true}},
    indice:()=>G.chiffres(n,billet(),piece()),montre:async()=>{LB.length=LU.length=0;place(200);await G.att(300);for(const[L,q,b]of[[LB,D,1],[LU,U,0]])for(let k=0;k<q;k++){L.push(M.find(s=>s.b===b&&!L.includes(s)));FX.tic(k);place(160);await G.att(150)}await G.att(300)}};
}},
{id:'emballe',n:'Les paquets de 10',v:'Fais des paquets de 10 !',fam:'nombres',but:'Grouper par 10, puis écrire le nombre',c:'#12a58c',m:[1,2,3],t:12,f(G){
  G.bg(FOND.bandes('#12a58c','#1cb399',130,0));
  let D,U;do{D=entre(1,G.m===1?3:4);U=entre(1,9)}while(D===U);const n=D*10+U,nl=D+1,h=nl>4?98:112,Y0=360-(nl-1)*h/2,pl=al(nl);
  G.sp(pancarte(230,470),130,370);
  const L=[];let i=0;for(let l=0;l<nl;l++){const y=Y0+l*h,k=l===pl?U:10,X=300+(l%2)*18;const f=G.sp(R(-34,-40,54*k+14,80,40,'#ffffff30','#fff',4),X,y);const b=[...Array(k)].map((_,j)=>G.sp(bille(23),X+j*54,y));L.push({y,k,X,f,b,x1:X+(k-1)*54})}
  const reste=()=>L.filter(l=>l.k===10&&!l.fait);let phase=0,its=[],c=null;
  const range=async l=>{l.fait=true;FX.whoosh();const k=i++;l.f.oter();const tx=84+(k%2)*92,ty=nl<=3&&D<=2?370:275+Math.floor(k/2)*190;l.b.forEach((b,j)=>{G.att(j*18).then(()=>b.va({x:tx+(j%2?13:-13)*.9,y:ty+(Math.floor(j/2)*26-44)*.9,s:.55},260,'io'))});await G.att(470);l.b.forEach(b=>b.oter());const s=G.sp(sachet(),tx,ty,.6);s.va({s:.95},200,'back');FX.pose(k*3);if(!reste().length&&!phase){phase=1;await G.att(250);demande()}};
  // Puis on lit le nombre : des paquets et des billes seules.
  const demande=()=>{const u=L[pl];u.f.va({o:0},150);u.b.forEach((b,j)=>b.va({x:330+(j%5)*62,y:300+Math.floor(j/5)*62,s:1.1},300,'io'));G.sp(TO('Combien ?',0,0,62),805,235,.2).va({s:1},200,'back');dire('combien');
    its=autour(n,3,{min:1}).map((v,j)=>({v,sp:G.sp(R(-94,-62,188,124,30,'#fff')+T(v,0,4,82),390+j*220,530,.2)}));its.forEach(o=>o.sp.va({s:1},200,'back'));c=G.choix(its,n,{r:104,tag:tagInv(n)})};
  const essaie=(x0,x,y)=>{if(phase||G.fini)return false;const l=L.find(l=>!l.fait&&Math.abs(l.y-y)<h/2);if(!l||Math.abs(x-x0)<Math.min(330,(l.k-1)*54*.7+40))return false;if(l.k===10)range(l);else{l.b.forEach(b=>b.non());G.faux('pas dix')}return true};
  let y0=0,pris=false;
  return{inv:n,verbe:'Fais des paquets de 10 !',dire:['emballe'],bas:(x,y)=>{y0=y;pris=false},bouge(x){if(G.ptr&&!pris)pris=essaie(G.ptr.x0,x,y0)},
    next:()=>{if(phase)return c?c.next():null;const l=reste()[0];return l?{de:[l.X,l.y],a:[l.x1,l.y]}:null},
    // Trop tôt pour emballer : on voit les places vides de la rangée. Ensuite : ce que valent un paquet et une bille.
    indice:async()=>{const l=L[pl],t=[];if(!phase)for(let j=0;j<10;j++){if(j<l.k)l.b[j].bond(1.2,150);else t.push(G.sp('<circle r="21" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="9 8"/>',l.X+j*54,l.y));FX.tic(j);await G.att(120)}
      else{for(let k=0;k<D;k++){t.push(G.sp(TO(10,0,0,64),84+(k%2)*92,nl<=3&&D<=2?370:275+Math.floor(k/2)*190));FX.tic(k*2);await G.att(260)}for(const b of l.b){t.push(G.sp(TO(1,0,0,38),b.x,b.y));FX.tic(6);await G.att(110)}}await G.att(1300);t.forEach(s=>s.oter())},aide:async()=>{if(!phase){const l=G.demo?L.find(l=>l.k===10):L[pl];const t=[];for(let j=0;j<l.k;j++){t.push(G.sp(TO(j+1,0,0,46),l.X+j*54,l.y));FX.tic(j);await G.att(150)}await G.att(700);t.forEach(s=>s.oter());return}
      let t=0;const lab=G.sp('',0,0,1,0,G.H);for(let k=0;k<D;k++){t+=10;const tx=84+(k%2)*92,ty=nl<=3&&D<=2?370:275+Math.floor(k/2)*190;lab.html(TO(t,0,0,90)).set({x:tx,y:ty});FX.tic(k*2);await G.att(420)}for(const b of L[pl].b){t++;lab.html(TO(t,0,0,90)).set({x:b.x,y:b.y-20});FX.tic(t%10+6);await G.att(200)}await G.att(700);lab.oter()},
    montre:async()=>{while(reste().length)await range(reste()[0]);if(!c)await G.att(400);if(!c){phase=1;demande()}await G.att(500);await c.montre()}};
}},
{id:'ninja',n:'Le ninja',v:'Coupe !',fam:'nombres',but:'Plus grand que…',c:'#2b2540',m:[0,1,2,3],t:10,f(G){
  G.bg(FOND.rayons('#2b2540','#352d50',500,700)+`<circle cx="780" cy="190" r="110" fill="#ffe9a8"/>`+FOND.collines(690,'#1d1830'));
  const B=G.bs||{},s0=B.s0||(G.m===0?5:PLAF===20?un([5,10]):G.m===1?20:G.m===2?un([20,30,40,50]):un([60,70,80,90])),mx=maxi(G.m),N=B.N||(G.v===0?2:3);
  G.sp(pancarte(330,120,'#ffd21f')+T('plus que',-62,4,42,INK,'class="cri"')+T(s0,96,4,s0>99?64:82),500,150);
  let ob=[],t=.1,suite=[],n=0,g=0;const vg=[210,270,360,470][G.v];
  if(B.unique)suite=mele([1,1,1,1,0,0,0,0]);
  const lance=()=>{if(!suite.length){if(B.unique)return;suite=mele(G.v===0?[1,0,1]:[1,1,0,0])}const bon=suite.pop();let v,txt,e=0;
    // Le piège : 29 a une grande unité, mais 30 est plus grand.
    if(B.tire)({v,txt}=B.tire(bon));else do v=bon?entre(s0+1,mx):G.m&&Math.random()<.6?s0-entre(1,3)-(Math.random()<.3?10:0):entre(1,s0-1);while(e++<20&&(v===s0||v<1||ob.some(o=>o.v===v)));
    let x,k=0;do x=entre(170,830);while(k++<20&&ob.some(o=>!o.mort&&Math.abs(o.sp.x-x)<190));
    const c=VIVES[g++%6],sp=G.sp(C(0,0,68,c)+`<path d="M4 -66Q10 -92 34 -96" stroke="${INK}" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M8 -78Q-18 -104 -42 -88Q-22 -66 8 -78Z" fill="#4fc64f" stroke="${INK}" stroke-width="5"/>`+T(txt||v,0,5,txt?txt.length>4?40:50:74,'#fff','stroke="'+INK+'" stroke-width="13" paint-order="stroke" stroke-linejoin="round"'),x,790);
    const H=entre(410,480);ob.push({v,txt,bon,sp,c,vy:-Math.sqrt(2*vg*H),vx:(500-x)*.12*Math.sqrt(vg/400)});B.oubli?.(sp)};
  const lame=G.sp('',0,0,1,0,G.H);let eff=0;
  const coupe=(x0,y0,x,y)=>{if(!G.vif)return;for(const o of ob){if(o.mort)continue;const dx=x-x0,dy=y-y0,q=dx*dx+dy*dy,r=q?Math.max(0,Math.min(1,((o.sp.x-x0)*dx+(o.sp.y-y0)*dy)/q)):0;if(Math.hypot(o.sp.x-x0-r*dx,o.sp.y-y0-r*dy)>72)continue;
      if(!o.bon){o.mort=true;G.rate=o;o.sp.va({o:0,s:.8},260).then(()=>o.sp.oter());G.faux(G.m&&o.v%10>5?'unités comparées':'erreur');return}
      o.mort=true;FX.croc();o.sp.oter();for(const z of [-1,1]){const d=G.sp(`<path d="M0 -68A68 68 0 0 ${z<0?0:1} 0 68Z" fill="${o.c}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><path d="M0 -52A52 52 0 0 ${z<0?0:1} 0 52Z" fill="#fff3dc"/>`,o.sp.x,o.sp.y);d.va({x:o.sp.x+z*110,y:o.sp.y+240,r:z*120,o:0},600,'in').then(()=>d.oter())}
      G.etoiles(o.sp.x,o.sp.y,5);n++;if(n===N){G.vif=false;G.att(250).then(()=>G.juste({x,y}));return}}};
  let px=0,py=0;
  return{verbe:'Coupe plus grand que '+s0+' !',dire:['plusque','n'+s0],bas:(x,y)=>{px=x;py=y;coupe(x,y,x,y)},
    bouge(x,y){lame.html(`<path d="M${px} ${py}L${x} ${y}" stroke="#fff" stroke-width="14" stroke-linecap="round"/>`);eff=.12;coupe(px,py,x,y);px=x;py=y},
    tick(dt){if((eff-=dt)<0&&eff>-1){lame.html('');eff=-2}
      t-=dt;if(t<=0&&ob.filter(o=>!o.mort).length<(G.demo?2:4)){lance();t=B.unique?Math.max(.5,Math.min(1.1,((G.tmax||16000)/1000-4)/8)):[1.15,.85,.62,.45][G.v]}
      for(const o of ob){if(o.mort)continue;if(G.demo&&o.vy>=-20){o.vy=0;if(o.bon)continue}o.vy+=vg*dt;o.sp.set({x:o.sp.x+o.vx*dt,y:o.sp.y+o.vy*dt,r:o.vx*.12});if(o.sp.y>860&&o.vy>0){o.mort=true;if(B.unique&&o.bon&&G.vif&&!G.fini){G.rate=o;G.faux('erreur')}o.sp.oter()}}ob=ob.filter(o=>!o.mort)},
    next(){const o=ob.filter(o=>o.bon&&!o.mort&&o.sp.y<600&&o.sp.y>200&&(!G.demo||o.vy===0)).find(o=>!ob.some(z=>!z.bon&&!z.mort&&Math.hypot(z.sp.x-o.sp.x,z.sp.y-o.sp.y)<(G.demo?150:125)));return!o?null:G.demo?{de:[o.sp.x-110,o.sp.y+70],a:[o.sp.x+90,o.sp.y-60]}:{x:o.sp.x,y:o.sp.y,vite:true}},
    montre:async()=>{if(B.tire){ob.filter(o=>!o.mort).forEach(o=>o.bon&&G.halo(o.sp,84));await G.att(1200);return}ob.forEach(o=>o.sp.oter());const l=[...new Set([s0-1,s0,s0+1,Math.min(mx,s0+(G.m?10:3))])];for(const [i,v] of l.entries()){G.sp(R(-78,-58,156,116,28,v>s0?'#8effa8':'#fff')+T(v,0,4,78),200+i*200,380,.2).va({s:1},160,'back');FX.tic(i*2);await G.att(260)}await G.att(1000)},
    aide:async()=>{const l=[];const X=[s0-1,s0,s0+1,Math.min(mx,s0+(G.m?10:3))];ob=ob.filter(o=>!o.mort);ob.forEach(o=>o.sp.set({o:.25}));for(const [i,v] of X.entries()){const s=G.sp(R(-78,-58,156,116,28,v>s0?'#8effa8':'#fff')+T(v,0,4,78)+(v>s0?`<path d="M-30 82L-8 104L36 62" stroke="#8effa8" stroke-width="16" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`:''),200+i*200,380,.2);l.push(s);s.va({s:1},160,'back');FX.tic(i*2);await G.att(300)}await G.att(1300);l.forEach(s=>s.oter());ob.forEach(o=>o.sp.set({o:1}))}};
}},
{id:'relie',n:'Le dessin mystère',v:'Relie !',fam:'nombres',but:'Compter de 1 en 1, de 2 en 2, de 10 en 10',c:'#fff7e3',m:[0,1,2,3],t:12,f(G){
  G.bg(FOND.bandes('#fff7e3','#fdeecb',80,0));
  const [pts,col,vis]=un([
    [[[500,140],[790,310],[690,440],[690,590],[310,590],[310,440],[210,310]],'#ff8a1f',R(-50,60,100,130,10,'#7a4522')+R(-150,-20,76,70,8,'#bfe9ff')+R(74,-20,76,70,8,'#bfe9ff')],
    [[[180,360],[350,200],[590,190],[830,250],[770,370],[830,500],[430,540]],'#2fb5e8',oeil(-190,-30,20,-4,2)+P_('M-205 40Q-165 72 -125 50')],
    [[[500,230],[660,150],[810,270],[690,460],[500,580],[300,450],[210,250]],'#ff5f8f',oeil(-70,0,20,4,2)+oeil(70,0,20,-4,2)+P_('M-50 70Q0 120 50 70','none',INK,10)],
    [[[500,130],[620,300],[620,440],[720,580],[500,520],[280,580],[380,360]],'#e8385a',C(0,-30,44,'#bfe9ff')],
    [[[500,140],[680,320],[860,430],[710,580],[290,580],[140,430],[320,320]],'#ffc928',P_('M-350 60H350','none',INK,8)+oeil(-60,-60,18,3,2)+oeil(60,-60,18,3,2)],
  ]),k=7,de=G.m===0?1:un(G.m===1?[1,1,2]:[1,2,10,10]),p10=de===10,p=de;
  const a=p10?(Math.random()<.4?10:entre(1,9)):de===2?2*(G.v?entre(1,8):1):G.m===0?entre(1,G.v?4:1):entre(1,Math.floor(maxi(G.m)/10))*10-entre(2,5);
  const V=pts.map((_,i)=>a+i*p);let i=0,occ=false,pos=null,arr=0;
  const tr=G.sp('',0,0),bout=G.sp('',0,0),S=pts.map(([x,y],j)=>G.sp(C(0,0,46,'#fff')+T(V[j],0,3,46),x,y,.2));S.forEach((s,j)=>s.va({s:1},200+j*40,'back'));
  const trace=()=>tr.html(i>1?P_('M'+pts.slice(0,i).map(q=>q.join(' ')).join('L'),'none','#e8385a',16):'');
  const pres=(x,y,r)=>{let b=-1,m=r;pts.forEach(([X,Y],j)=>{const d=Math.hypot(X-x,Y-y);if(d<m){m=d;b=j}});return b};
  const relie=()=>{S[i].html(C(0,0,46,'#ffd21f')+T(V[i],0,3,46));S[i].bond(1.25,160);FX.tic(i*2);i++;trace();if(i===k){occ=true;G.vif=false;bout.html('');(async()=>{await G.att(150);tr.html(P_('M'+pts.map(q=>q.join(' ')).join('L')+'Z',col,INK,12)+`<g transform="translate(500 370)">${vis}</g>`);S.forEach(s=>s.va({s:.3,o:0},250));FX.cloche();await G.att(G.v>=2?450:800);G.juste({x:500,y:360})})()}};
  const rate=j=>{S[j].html(C(0,0,46,'#ffb3b3')+T(V[j],0,3,46));G.att(500).then(()=>S[j].html(C(0,0,46,'#fff')+T(V[j],0,3,46)));bout.html('');G.faux(V[j]===inv(V[i])?'inversion':'erreur',S[j])};
  return{verbe:de>1?`Relie de ${de} en ${de} !`:'Relie dans l’ordre !',dire:[de===10?'relie10':de===2?'relie2':'relie'],
    bas(x,y){pos=null;if(occ)return;const j=pres(x,y,75);if(j===i)relie();else if(j>i){rate(j);return}if(j>=0||i)pos=[x,y]},
    // Le doigt glisse d'un point à l'autre. Passer près d'un mauvais point ne compte pas, s'y arrêter oui.
    bouge(x,y){if(occ||!pos)return;pos=[x,y];arr=0;if(pres(x,y,58)===i)relie();if(!occ&&i)bout.html(P_(`M${pts[i-1].join(' ')}L${x} ${y}`,'none','#e8385a',12))},
    haut(x,y){if(occ||!pos)return;pos=null;bout.html('');const j=pres(x,y,50);if(j>i)rate(j)},
    next:()=>occ?null:i===0?{x:pts[0][0],y:pts[0][1]}:{de:pts[i-1],a:pts[i]},
    indice:()=>i?G.suite([...V.slice(Math.max(0,i-2),i),'?'],'+'+p):G.bulle(620,250,T('Commence par le plus petit',0,-62,42)+[1,2,3,4,5].map(k=>R(-170+k*58-30,84-k*22,48,k*22,6,k===1?'#ffd21f':'#fff',INK,4)).join('')),aide:async()=>{const l=[];const n0=Math.max(0,i-2);for(let j=n0;j<=Math.min(i,k-1);j++){const s=G.sp(TO(V[j],0,0,92,j===i?'#ffd21f':'#fff'),pts[j][0],pts[j][1]-6,.2);l.push(s);s.va({s:1},160,'back');FX.tic(j*2);await G.att(430)}await G.att(700);l.forEach(s=>s.oter())},
    montre:async()=>{for(;i<k;){S[i].html(C(0,0,46,'#8effa8')+T(V[i],0,3,46));FX.tic(i*2);i++;trace();await G.att(230)}await G.att(300)}};
}},
{id:'frotte',n:'La vitre sale',v:'Frotte, puis compte !',fam:'nombres',but:'Dénombrer, dizaines et unités',c:'#8f7bff',m:[0,1,2,3],t:10,f(G){
  G.bg(FOND.damier('#8f7bff','#9a88ff',90));
  const n=G.m===0?entre(4,10):nb(G.m);let q;G.sp(R(-300,-215,600,430,30,'#c9883f')+R(-270,-185,540,370,14,'#eaf7ff'),330,360);
  if(G.m===0)q=G.tas(un([OBJ.poisson,OBJ.poussin,OBJ.pomme]),n,330,360,{pas:92,s:1.1});else q=G.cadre(G.quantite(n,330,360,{genre:un(['barres','sachets','euros'])}),450,300);
  const M=[];for(let l=0;l<4;l++)for(let c=0;c<5;c++)M.push(G.sp(`<path d="M-70 -10Q-76 -62 -20 -64Q40 -78 66 -30Q84 30 40 62Q-10 82 -52 52Q-82 30 -70 -10Z" fill="${(l+c)%2?'#8a6a4a':'#9a7855'}"/>`,110+c*110,225+l*90,1.08,un([0,90,180,270])));
  let net=0;const ep=G.sp(R(-62,-40,124,80,22,'#ffd21f')+[[-30,-12],[10,10],[34,-14],[-14,16]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="7" fill="#e0a800"/>`).join(''),330,560,.9);ep.w=0;
  const frotte=(x,y)=>{if(x<660)ep.set({x,y});for(const m of M)if(!m.net&&Math.hypot(m.x-x,m.y-y)<92){m.net=true;net++;m.va({o:0,s:1.35},220);if(net%3===0)souffle(0,.07,.22,2600,1.2)}};
  const its=autour(n,3,{min:1}).map((v,i)=>({v,sp:G.sp(R(-94,-60,188,120,30,'#fff')+T(v,0,4,84),820,210+i*160)}));const c=G.choix(its,n,{r:104,tag:tagInv(n)});
  let x0=null,y0=0;const ligne=(x,y)=>{const L=Math.max(1,Math.ceil(Math.hypot(x-x0,y-y0)/40));for(let i=1;i<=L;i++)frotte(x0+(x-x0)*i/L,y0+(y-y0)*i/L);x0=x;y0=y};
  const propre=()=>{M.forEach(m=>{if(!m.net){m.net=true;m.va({o:0},150)}});net=20};
  return{inv:G.m&&n,verbe:'Frotte, puis compte !',dire:['frotte'],bas:(x,y,s)=>{x0=null;if(!s||x<650){x0=x;y0=y;frotte(x,y)}},bouge:(x,y)=>{if(x0!=null)ligne(x,y)},haut:()=>x0=null,
    next:()=>{const r=M.filter(m=>!m.net);if(!r.length)return c.next();const y=r[0].y,l=r.filter(m=>m.y===y);return{de:[l[0].x-20,y+20],a:[l[l.length-1].x+20,y+20]}},
    indice:async()=>{propre();await q.repere()},aide:async()=>{propre();await q.compte()},montre:async()=>{propre();await q.compte();await c.montre()}};
}},
// ===== Calcul =====
{id:'oeufs',n:'La boîte d’œufs',v:'Remplis la boîte !',fam:'calcul',but:'Compléter à 10, à la dizaine d’après',c:'#ffe3a3',m:[0,1,2,3],t:7,f(G){
  G.bg(FOND.damier('#ffd6e4','#ffc6da',80));
  const n=entre(G.facile?4:2,9),b=10-n,tr=(i,x,y)=>[x+(i%5-2)*104,y+(Math.floor(i/5)-.5)*112];
  G.sp(R(-290,-130,580,260,36,'#b9a3e0')+[...Array(10)].map((_,i)=>{const[x,y]=tr(i,0,0);return `<ellipse cx="${x}" cy="${y+8}" rx="42" ry="44" fill="#8d74bd" stroke="${INK}" stroke-width="5"/>`}).join(''),500,250);
  // 47 et combien pour 50 : les boîtes pleines sont à gauche, la dernière est à finir.
  const dz=G.m&&tir(G)>[0,.45,.15,.15][G.m]?entre(1,Math.min([0,2,5,9][G.m],Math.floor(maxi(G.m)/10)-(PLAF?1:0))):0;
  if(dz){for(let i=0;i<dz;i++)G.sp(R(-46,-22,92,44,10,'#b9a3e0',INK,5)+T('10',0,2,34),60+Math.floor(i/5)*100,372-(i%5)*52);G.sp(pancarte(150,100,'#fff')+T(dz*10+n,0,4,68),895,205);G.sp(pancarte(150,100,'#ffd21f')+T((dz+1)*10,0,4,68),895,320)}
  const oe=[...Array(n)].map((_,i)=>G.sp(OBJ.oeuf,...tr(i,500,250),1.18));
  const op=autour(b,3,{min:1,max:9});
  const its=op.map((v,i)=>{const s=G.sp(R(-130,-92,260,184,30,'#fff7e3')+T(v,-84,4,80),200+i*300,530);s.oe=[...Array(v)].map((_,k)=>G.sp(OBJ.oeuf,24+(k%3-1)*42+18,(Math.floor(k/3)-(Math.ceil(v/3)-1)/2)*(v>6?52:56),v>6?.62:.68,0,s.dans));return{v,sp:s}});
  const pose=async it=>{for(let i=0;i<b;i++){const[x,y]=tr(n+i,500,250);it.sp.oe[i]?.oter();const s=G.sp(OBJ.oeuf,it.sp.x+30,it.sp.y,.7);s.va({x,y,s:1.18},200);FX.tic(n+i);await G.att(110)}};
  const c=G.choix(its,b,{r:140,gagne:async it=>{await pose(it);FX.cloche();await G.att(200)}});void oe;
  return{...c,verbe:dz?`Va jusqu’à ${(dz+1)*10} !`:'Remplis la boîte !',dire:['boite'],indice:async()=>{for(let i=n;i<10;i++){const[x,y]=tr(i,500,250),s=G.sp('<ellipse rx="42" ry="44" fill="none" stroke="#ffd21f" stroke-width="11"/>',x,y+8,.4);s.va({s:1},150,'back');FX.tic(i-n);G.att(1700).then(()=>s.oter());await G.att(200)}await G.att(1300)},aide:async()=>{for(let i=n;i<10;i++){const[x,y]=tr(i,500,250),s=G.sp(TO(i-n+1,0,0,64),x,y,.3);s.va({s:1},150,'back');FX.tic(i-n);G.att(1300).then(()=>s.va({o:0},150));await G.att(220)}await G.att(700)},montre:async()=>{c.montre();await G.att(300);await pose(its.find(i=>i.v===b))}};
}},
{id:'bulles',n:'Les bulles',v:'Fais 10 !',fam:'calcul',but:'Paires qui font 10',c:'#17607a',m:[0,1,2,3],t:8,f(G){
  G.bg(plein('#17607a')+FOND.pois('#17607a','#1d7190',30,170)+FOND.collines(700,'#e8c98a'));
  // 10 d'abord, puis 20 (13 et 7), puis 100 avec des dizaines (30 et 70).
  const zT=tir(G),Tt=G.m===0||zT<[1,.4,.3,.2][G.m]?10:G.m===3&&zT>.55?100:20,ti=()=>Tt===10?entre(1,9):Tt===20?(Math.random()<.5?entre(2,9):entre(11,18)):entre(1,9)*10;
  const a=Tt===10?entre(1,5):Tt===20?entre(2,9):entre(1,4)*10,b=Tt-a,L=[a,b],k=G.v===0?4:G.v===3?6:5;let gd=0;
  while(L.length<k&&gd++<200){const x=ti();if(!L.some(y=>y+x===Tt)&&L.filter(y=>y===x).length<1)L.push(x)}
  const pos=mele([[190,220],[500,190],[810,230],[250,470],[560,460],[830,500]]).slice(0,L.length);
  const pts=v=>{if(Tt>10)return`<g transform="translate(0 ${v>10?48:44}) scale(${v>10?.78:.42})">${aCompter(v,v>10?'−':'+',0)}</g>`;const r=[];for(let i=0;i<v;i++)r.push(`<circle cx="${(i%5-2)*18}" cy="${40+Math.floor(i/5)*18}" r="7" fill="${ORANGE}" stroke="${INK}" stroke-width="2.500"/>`);return r.join('')};
  const its=mele(L).map((v,i)=>({v,sp:G.sp(`<g class="flotte" style="animation-delay:${-i*.6}s"><circle r="84" fill="#dff6ff" fill-opacity=".92" stroke="${INK}" stroke-width="6"/><path d="M-56 -34Q-42 -60 -16 -64" stroke="#fff" stroke-width="11" fill="none" stroke-linecap="round"/>${T(v,0,-12,82)}${G.v<2?pts(v):''}</g>`,...pos[i],.2)}));
  its.forEach((o,i)=>{o.sp.w=76;o.sp.va({s:1},240+i*60,'back')});let sel=null,er=[a,b];const an=G.sp('<circle r="92" fill="none" stroke="#ffd21f" stroke-width="14"/>',-400,0);
  its.forEach(o=>o.sp.tap=()=>{if(!sel){sel=o;an.set({x:o.sp.x,y:o.sp.y});FX.clic();return}if(sel===o){sel=null;an.set({x:-400});return}
    const p=sel;sel=null;an.set({x:-400});if(p.v+o.v===Tt){its.forEach(q=>q.sp.tap=null);G.vif=false;const x=(p.sp.x+o.sp.x)/2,y=(p.sp.y+o.sp.y)/2;p.sp.va({x,y},220);o.sp.va({x,y},220).then(()=>{FX.pop();p.sp.oter();o.sp.html(`<circle r="110" fill="#ffd21f" stroke="${INK}" stroke-width="8"/>`+T(Tt,0,6,Tt>99?88:120));return G.att(350)}).then(()=>G.juste(o.sp))}else{er=[p.v,o.v];p.sp.non();G.faux('erreur',o.sp)}});
  const B=v=>its.find(o=>o.v===v&&o!==sel);
  return{verbe:'Fais '+Tt+' !',dire:Tt===10?['fais10']:['fabrique','n'+Tt],next:()=>{const A=its.find(o=>o.v===a),Z=its.filter(o=>o.v===b&&o!==A)[0];const t=!sel?A:sel===A?Z:sel===Z?A:sel;return{x:t.sp.x,y:t.sp.y,sp:t.sp}},// Les deux bulles choisies dans une boîte de 10 : on voit qu'il en manque, ou que ça déborde.
    indice:()=>Tt>10?G.calcul(er[0],'+',er[1]):G.bulle(560,330,T(er[0]+' et '+er[1],0,-118,56)+[...Array(Math.max(10,er[0]+er[1]))].map((_,i)=>C((i%5-2)*62,-52+Math.floor(i/5)*62,24,i<er[0]?ORANGE:i<er[0]+er[1]?'#2f8fe8':'#fff',INK,4)).join('')+`<rect x="-162" y="-86" width="324" height="130" rx="18" fill="none" stroke="${INK}" stroke-width="6"/>`),montre:async()=>{const A=its.find(o=>o.v===a),Z=its.find(o=>o.v===b&&o!==A);G.halo(A.sp,96);await G.att(250);G.halo(Z.sp,96);await G.att(600);void B}};
}},
{id:'taupes',n:'Les taupes',v:'Tape la bonne !',fam:'calcul',but:'Additions',plus:true,c:'#7bc043',m:[0,1,2,3],t:8,f(G){
  G.bg(plein('#9ee05e')+FOND.pois('#9ee05e','#8fd44e',12,70)+`<rect x="${B0}" y="${B0}" width="${BW}" height="1800" fill="#7fd4ff"/>`+FOND.collines(330,'#7bc043'));
  let a,b;const w=G.m,z=tir(G);
  if(G.op==='vingt')[a,b]=plus20(G);
  else if(PLAF===20){if(z<.3){a=10;b=entre(2,9)}else{a=entre(3,9);b=entre(2,9)}}
  else if(w===0){a=entre(1,6);b=entre(1,Math.min(5,10-a))}
  else if(w===1){if(z<.45){a=10;b=entre(2,9)}else if(z<.75){a=entre(1,2)*10+entre(1,8);b=10}else{a=entre(2,9);b=un([1,2])}}
  else if(w===2){if(z<.5){a=entre(6,9);b=entre(11-a,Math.min(9,a))}else if(z<.65){a=nb(2,11,49);b=un([10,20])}else if(z<.8){a=entre(1,5)*10;b=entre(2,9)}else{a=entre(1,5)*10+entre(3,8);b=Math.random()<.4?9:entre(11-a%10,9)}}
  else{if(z<.2){a=entre(1,5)*10;b=entre(1,Math.min(4,9-a/10))*10}else if(z<.5){a=nb(2,11,69);b=entre(1,Math.floor((99-a)/10))*10}else if(z<.75){a=entre(1,8)*10+entre(2,8);b=Math.random()<.35?9:entre(Math.min(9,11-a%10),9)}else{do{a=nb(2,12,69);b=nb(2,11,48)}while(a+b>99||a%10===0||b%10===0)}}
  G.borne(3);const s=a+b,colle=b<10&&a<10?a*10+b:null; // 9 + 6 = 96 : le piège des chiffres collés
  const pd=(n,x)=>G.m===0||(n<10&&G.facile)?[...Array(n)].map((_,i)=>`<g transform="translate(${x+(i%5-2)*26} ${56+Math.floor(i/5)*26})">${bille(11)}</g>`).join(''):'';
  G.sp(pancarte(560,G.facile&&(a<10||b<10)?190:140)+`<g transform="translate(0 ${G.facile&&(a<10||b<10)?-26:0})">${T(a,-150,4,104)}${T('+',0,0,90,ORANGE2)}${T(b,150,4,104)}</g>`+(G.facile?pd(a,-150)+pd(b,150):''),500,200);
  const op=autour(s,3,{min:1,plus:[G.v>=1?colle:null,a>10&&b<10?null:s+1]}),tr=pas(3,190,810);
  const its=op.map((v,i)=>{G.sp(trou,tr[i],590);const c=G.sp('',tr[i],0,1),t=G.sp(taupe+R(-58,6,116,78,14,'#fff')+T(v,0,48,64),0,700,1.05,0,c.dans);c.y=0;G.sp(devantTrou,tr[i],588);return{v,c,t,sp:t}});
  G.sp(`<rect x="${B0}" y="630" width="${BW}" height="1500" fill="#7bc043"/>`,0,0); // le sol cache la taupe quand elle est en bas
  let tm=0;const haut=[5,3.6,2.4,1.7][G.v];
  its.forEach((o,i)=>{o.t.y=700;o.ph=-i*.35;o.hit=0;o.sp.x=0});
  const Y=o=>o.t.y;
  its.forEach((o,i)=>{const zone=G.sp(`<rect x="-105" y="-150" width="210" height="260" fill="#0000"/>`,tr[i],510);zone.w=90;o.z=zone;zone.tap=()=>{if(o.mort||Y(o)>610)return;const m=G.sp(`<path d="M0 0L120 90" stroke="${INK}" stroke-width="30" stroke-linecap="round"/><path d="M0 0L120 90" stroke="#d9964a" stroke-width="17" stroke-linecap="round"/><g transform="rotate(37)">${R(-52,-76,104,64,16,'#e8385a')}</g>`,tr[i]+70,330,1,40);m.va({r:-25,y:415,x:tr[i]+30},110,'in').then(()=>{FX.frappe();m.va({o:0},200)});
    if(o.v===s){its.forEach(q=>q.z.tap=null);G.vif=false;o.t.va({sy:.6},120);G.att(280).then(()=>G.juste({x:tr[i],y:480}))}else{o.mort=true;o.t.va({y:720},220);G.faux(o.v===colle?'chiffres collés':o.v===inv(s)?'inversion':'erreur')}}});
  const ch=async()=>{const k=G.sp(`<g transform="scale(1)">${pancarte(700,240,'#fff')}</g>`,500,400,.2);k.va({s:1},200,'back');
    if(s<=20){const l=[];for(let i=0;i<s;i++){const q=G.sp(bille(26),i<a?200+(i%5)*58+(Math.floor(i/10)*0):560+((i-a)%5)*58,350+Math.floor((i<a?i:i-a)/5)*58,1);l.push(q)}await G.att(400);for(let i=0;i<s;i++){l[i].va({x:240+(i%10)*58,y:365+Math.floor(i/10)*66},260);FX.tic(i);await G.att(70)}await G.att(300);const r=G.sp(TO(s,0,0,120,'#ffd21f'),780,540,.2);r.va({s:1},200,'back');await G.att(900);l.forEach(q=>q.oter());r.oter()}
    else{const q1=G.quantite(a,330,400,{ordre:'du',u:17}),q2=G.quantite(b,650,400,{ordre:'du',u:17});await G.att(700);q1.va({x:400},300);await q2.va({x:400+q1.W/2+q2.W/2+20},300);FX.pose(6);const r=G.sp(TO(s,0,0,130,'#ffd21f'),800,540,.2);r.va({s:1},200,'back');await G.att(1000);q1.oter();q2.oter();r.oter()}k.oter()};
  return{verbe:'Tape la bonne taupe !',dire:['taupe'],tick(dt){tm+=dt;for(const o of its){if(o.mort)continue;const p=((tm+o.ph+haut)%(haut+.55));const y=p<haut?500+(p<.25?(1-p/.25)*200:0)+Math.sin(tm*5+o.ph*9)*4:500+(p-haut)/.27*200;o.t.y=Math.min(705,y);o.t.maj()}},
    next:()=>{const i=its.findIndex(o=>o.v===s);return Y(its[i])<540?{x:tr[i],y:500,sp:its[i].z}:null},indice:()=>G.calcul(a,'+',b),aide:ch,montre:async()=>{await ch();const i=its.findIndex(o=>o.v===s);its[i].t.set({y:500});G.halo({x:tr[i],y:510},100);await G.att(600)}};
}},
{id:'coccinelle',n:'La coccinelle',v:'Le double !',fam:'calcul',but:'Doubles',c:'#b6e36b',m:[0,1,2,3],t:7,f(G){
  G.bg(FOND.ciel('#c8f0ff')+FOND.collines(420,'#8fd44e')+FOND.collines(620,'#6cc043'));
  const n=G.m===0?entre(1,5):entre(G.m>1||PLAF===20?5:3,10),b=2*n;
  const op=autour(b,3,{min:1,max:PLAF||22,plus:[n,b+2,b-2]}).slice(0,3);if(!op.includes(b))op[0]=b;G.borne(3);
  const fl=mele(op).map((v,i)=>({v,sp:G.sp(fleur(VIVES[[0,4,3][i]])+T(v,0,4,64),[470,680,890][i],[330,270,350][i])}));
  const co=G.sp(coccinelle(n),190,400,1.25);const nt=G.sp(R(-120,-40,240,80,30,'#fff')+T(n+' et '+n,0,4,56),190,580);
  const ba=async()=>{for(let i=1;i<=2;i++){const s=G.sp(TO(n*i,0,0,110),190+(i*2-3)*55,390,.2);s.va({s:1},180,'back');FX.tic(i*4);G.att(1100).then(()=>s.oter());await G.att(450)}await G.att(500)};
  G.glisse(co,()=>fl.filter(f=>!f.mort).map(f=>({x:f.sp.x,y:f.sp.y,r:125,f})),({f})=>{if(f.v===b){co.prise=null;co.va({x:f.sp.x,y:f.sp.y-70,s:.7},180);FX.cloche();G.vif=false;G.att(200).then(()=>G.juste(f.sp))}else{f.mort=true;f.sp.va({o:.3},200);co.maison();G.faux(f.v===n?'double oublié':'erreur')}});void nt;
  const c=fl.find(f=>f.v===b).sp;fl.forEach(f=>{f.sp.w=70;f.sp.tap=()=>{if(co.prise&&!f.mort){co.va({x:f.sp.x,y:f.sp.y-60},200);const h=f;setTimeout(()=>0,0);if(h.v===b){co.prise=null;fl.forEach(q=>q.sp.tap=null);FX.cloche();G.vif=false;G.att(260).then(()=>G.juste(h.sp))}else{h.mort=true;h.sp.va({o:.3},200);G.att(220).then(()=>co.va({x:190,y:400,s:1.25},220));G.faux(h.v===n?'double oublié':'erreur')}}}});
  return{verbe:'Compte tous les points !',dire:['double'],next:()=>co.prise?{de:[co.x,co.y],a:[c.x,c.y],sp:co}:null,indice:()=>G.calcul(n,'+',n),aide:ba,montre:async()=>{await ba();co.va({x:c.x,y:c.y-70,s:.7},300);G.halo(c,95);await G.att(500)}};
}},
{id:'dixplus',n:'Passe par 10',v:'Remplis le 10 !',fam:'calcul',but:'Additions avec passage par 10',plus:true,c:'#ff8fb5',m:[1,2,3],t:11,f(G){
  G.bg(FOND.bandes('#ffb3cc','#ffa3c0',120,60));
  const a=entre(6,9),b=entre(11-a,Math.min(8,a)),dz=G.m>1&&tir(G)>.3?entre(1,G.m===3?8:4)*10:0,s=dz+a+b,X=i=>[300+(i%5-2)*84,330+(Math.floor(i/5)-.5)*88];
  G.sp(R(-225,-105,450,210,28,'#fff7e3')+[...Array(10)].map((_,i)=>C((i%5-2)*84,(Math.floor(i/5)-.5)*88,36,'#e9dcc0',INK,3)).join(''),300,330);
  G.sp(pancarte(dz?390:330,100,'#fff')+T(dz+a,dz?-120:-105,4,76)+T('+',-35,0,66,ORANGE2)+T(b,35,4,76)+T('= ?',115,2,60),300,165);
  // 28 + 5 : les dizaines déjà pleines attendent en bas, la dernière est à finir.
  for(let i=0;i<dz/10;i++)G.sp(R(-23,-20,46,40,10,'#ff8a1f',INK,4)+T('10',0,2,26,'#fff'),300+(i-(dz/10-1)/2)*54,470);
  [...Array(a)].forEach((_,i)=>G.sp(bille(33),...X(i)));let n=a,rest=b;
  const l=[...Array(b)].map((_,i)=>{const q=G.sp(bille(33),650+(i%4)*84,300+Math.floor(i/4)*88);q.w=36;return q});
  let phase=0,its=[],c=null;
  const deux=()=>{phase=1;FX.cloche();const e=G.sp(R(-225,-105,450,210,28,'#ff8a1f')+T(dz+10,0,6,130,'#fff'),300,330,.2);e.va({s:1},220,'back');G.sp(TO('et '+rest,0,0,80),760,440,.2).va({s:1},200,'back');
    its=autour(s,3,dz?{min:11,plus:[s-10,s+1]}:{min:11,max:19,plus:[s-1,s+1]}).map((v,i)=>({v,sp:G.sp(R(-88,-58,176,116,30,'#fff')+T(v,0,4,78),250+i*250,560,.2)}));its.forEach(o=>o.sp.va({s:1},200,'back'));c=G.choix(its,s,{r:98,tag:v=>v===inv(s)?'inversion':'erreur'})};
  l.forEach(q=>q.tap=()=>{if(phase||n>=10)return;q.tap=null;q.va({x:X(n)[0],y:X(n)[1]},180);FX.tic(n);n++;rest--;if(n===10)G.att(280).then(deux)});
  const nx=()=>phase?c&&c.next():n<10?(q=>({x:q.x,y:q.y,sp:q,vite:true}))(l.find(q=>q.tap)):null;
  return{verbe:dz?'Va d’abord jusqu’à '+(dz+10)+' !':'Remplis le 10 !',dire:['remplis10'],next:nx,indice:()=>G.calcul(dz+10,'+',rest),montre:async()=>{while(n<10){const q=l.find(q=>q.tap);q.tap=null;q.va({x:X(n)[0],y:X(n)[1]},120);n++;rest--;FX.tic(n);await G.att(130)}if(!phase)deux();await G.att(400);await c.montre()}};
}},
{id:'biscuits',n:'Le monstre gourmand',v:'Il en reste combien ?',fam:'calcul',but:'Soustractions en images',c:'#c79bff',m:[0,1,2,3],t:7,f(G){
  G.bg(FOND.rayons('#5b2bb0','#6636bd',230,330));
  const gr=G.m>0&&tir(G)>.2,[n,k]=gr?(G.op==='vingt'||Math.random()<.5?moins20(G,.3+.7*Math.random()):(()=>{const n=entre(12,16);return[n,entre(n-9,7)]})()):(()=>{const n=G.m===0?entre(4,10):entre(6,10);return[n,entre(1,Math.min(G.m===0?4:6,n-1))]})(),r=n-k;
  const mo=G.sp('',200,340,1.05);mo.html(monstre()+gueule(1));
  G.sp(pancarte(540,300),690,260);const l=G.tas(OBJ.biscuit,n,690,260,gr?{pas:50,col:10,s:.64}:{pas:82,s:1.05});
  let pret=false;const mange=async()=>{for(let i=0;i<k;i++){const b=l[n-1-i];b.parti=true;b.va({x:200,y:395,s:.4},[380,300,240,180][G.v],'in').then(()=>{b.set({o:0});FX.croc();mo.bond(1.06,120)});const [x,y]=[b.x,b.y];G.sp(`<circle r="${gr?19:30}" fill="none" stroke="${INK}" stroke-opacity=".35" stroke-width="4" stroke-dasharray="9 9"/>`,x,y);await G.att([430,330,260,190][G.v])}mo.html(monstre()+`<path d="M-50 40Q0 84 50 40" stroke="${INK}" stroke-width="9" fill="none" stroke-linecap="round"/>`);
    // Le temps de voir ce qui reste, une fois le dernier biscuit avalé, avant de tout cacher.
    if(!G.facile){await G.att(700+70*r);G.sp(pancarte(540,300,'#ffb01f')+T('?',0,8,190,'#fff'),690,-300).va({y:260},260,'back')}
    pret=true;G.attend=false};
  G.attend=true;G.att(G.demo?1300:G.facile?900:700).then(mange);
  const op=autour(r,3,{min:0,max:20,plus:[k===r?null:k,n]}),its=op.map((v,i)=>({v,sp:G.sp(R(-84,-56,168,112,30,'#fff')+T(v,0,4,78),470+i*215,550)}));
  const c=G.choix(its,r,{r:98,tag:v=>v===k?'partie enlevée':v===n?'tout':'erreur'});
  const com=async()=>{const q=[...Array(r)].map((_,i)=>l[i]);if(!G.facile){const f=G.sp(pancarte(540,300),690,260);q.forEach(b=>b.devant());void f}for(const [i,b] of q.entries()){b.bond(1.2,150);const t=G.sp(TO(i+1,0,0,gr?38:60),b.x,b.y);G.att(1500).then(()=>t.oter());FX.tic(i);await G.att(190)}await G.att(400)};
  return{...c,dire:['reste'],next:()=>pret?c.next():null,indice:async()=>{for(let i=0;i<r;i++){l[i].bond(1.3,180);FX.tic(i);await G.att(220)}await G.att(700)},aide:com,montre:async()=>{await com();await c.montre()}};
}},
// ===== Problèmes =====
{id:'cachette',n:'Sous le chapeau',v:'Combien de cachés ?',fam:'problemes',but:'Chercher la partie qui manque',c:'#ffd1e0',m:[0,1,2,3],t:8,f(G){
  G.bg(FOND.rayons('#d6336c','#e0457c',700,400)+FOND.sol(600,'#7d1f45','#a02e5c'));
  const gr=G.op==='grand'||G.m>1||G.m===1&&tir(G)>.35,n=gr?entre(11,18):G.m===0?entre(4,8):entre(6,10),h=gr?entre(3,9):entre(1,n-1),v=n-h;
  G.sp(pancarte(330,150,'#ffd21f')+T(n,-90,4,110)+`<g transform="translate(30 0)">${OBJ.poussin}</g>`+T('en tout',88,48,30),220,195);
  const tous=G.tas(OBJ.poussin,n,240,gr?405:420,gr?{pas:58,s:.8}:{pas:88,s:1.25}),part=tous.slice(v);
  const po=[...Array(h)].map((_,i)=>G.sp(OBJ.poussin,700+(i%3-1)*66,430-Math.floor(i/3)*54,1.05));
  const ch=G.sp(chapeau,700,400,1.35);const q=G.sp(T('?',0,0,130,'#fff'),700,365);
  // Au départ ils sont tous là, puis certains filent ensemble sous le chapeau. Aux rythmes faciles, leur place vide reste dessinée.
  po.forEach(p=>p.set({o:0}));q.set({o:0});ch.devant();q.devant();let pret=false;
  const cache=async()=>{await G.att([1100,900,850,800][G.v]);ch.va({y:300,r:14},200);await G.att(200);FX.whoosh();part.forEach(p=>{if(G.facile)G.sp(`<circle r="${gr?23:34}" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="10 9"/>`,p.x,p.y);p.devant();p.va({x:700,y:425,s:.9},420,'io')});ch.devant();await G.att(430);part.forEach(p=>p.set({o:0}));await ch.va({y:400,r:0},150,'in');FX.frappe();po.forEach(p=>p.set({o:1}));ch.devant();q.devant();q.set({o:1});pret=true;G.attend=false};G.attend=true;G.att(60).then(cache);
  const op=autour(h,3,{min:0,max:gr?20:10,plus:[v===h?null:v,n]}),its=op.map((x,i)=>({v:x,sp:G.sp(R(-84,-54,168,108,30,'#fff')+T(x,0,4,78),290+i*210,566)}));
  const leve=async()=>{q.va({o:0},100);FX.whoosh();await ch.va({y:130,r:12},300);for(const [i,p] of po.entries()){p.bond(1.2,150);const t=G.sp(TO(i+1,0,0,56),p.x,p.y);void t;FX.tic(i);await G.att(170)}await G.att(300)};
  const c=G.choix(its,h,{r:98,tag:x=>x===v?'partie visible':x===n||x===n+v?'tout':'erreur',gagne:leve});
  return{...c,t:9,dire:['caches'],next:()=>pret?c.next():null,aide:async()=>{if(gr){const f=G.sp(pancarte(700,160,'#e0457c'),400,341);G.att(2600+200*n).then(()=>f.oter())}for(let i=0;i<n;i++){const t=G.sp(C(0,0,27,i<v?'#ffd93b':'#fff')+T(i+1,0,2,32),120+i%10*62,310+Math.floor(i/10)*62,.2);t.va({s:1},130,'back');FX.tic(i);G.att(2600+(gr?200*(n-i):0)).then(()=>t.oter());await G.att(200)}await G.att(1000)},montre:async()=>{await leve();await c.montre()}};
}},
{id:'bus',n:'Le bus',v:'Combien dans le bus ?',fam:'problemes',but:'Problèmes : ajouter, enlever',c:'#8bd3ff',m:[0,1,2,3],t:9,f(G){
  G.bg(FOND.ciel('#8bd3ff')+[[-300,260],[-80,180],[120,240],[330,150],[560,220],[770,170],[960,250],[1200,190]].map(([x,h],i)=>R(x,430-h,190,h+200,8,['#b5a6e8','#ffc2a1','#a9e0c8'][i%3],INK,5)).join('')+FOND.sol(500,'#5b5570','#8b86a3')+`<path d="M${B0} 570H${B0+BW}" stroke="#fff" stroke-width="10" stroke-dasharray="70 60"/>`);
  if(G.op==='grand'||G.m>1||G.m===1&&tir(G)>.35)return busPlein(G);
  const M=[6,8,10,10][G.m],a=entre(2,G.m===0?4:6);let e=0,s=0;if(Math.random()<(G.m===0?.5:.35))s=entre(1,Math.min(3,a-1));else{e=entre(1,Math.min(4,M-a));if(G.m&&G.v&&Math.random()<.5)s=entre(1,Math.min(3,a+e-1))}
  const r=a+e-s,b=G.sp(busVide,-500,385),place=[...Array(10)].map((_,i)=>[-258+(i%5)*92,-70+Math.floor(i/5)*68]),L=[];
  // Chaque passager a sa place : l'image montre toujours le nombre exact.
  const assis=k=>{const[x,y]=place[L.length];L.push(Object.assign(G.sp(`<g transform="scale(.7)">${perso(k)}</g>`,x,y,1,0,b.dans),{k}))};for(let i=0;i<a;i++)assis(i);
  const V=[1.35,1.1,.9,.8][G.v],cache=G.v>=1;let rid=null,pret=false;
  // À partir du lapin, le rideau se ferme avant que le bus n'arrive à l'arrêt : il faut calculer.
  const ouvre=()=>{rid?.va({o:0},200);rid=null};
  const flot=(t,c)=>{const z=G.sp(TO(t,0,0,96,c),740,190);z.va({y:120,o:0},900*V,'in').then(()=>z.oter())};
  const joue=async()=>{const eti=G.sp(R(-70,-52,140,104,24,'#fff')+T(a,0,4,80),400,190);eti.set({o:0});await b.va({x:400},700*V);eti.va({o:1},150);for(const q of L)q.bond(1.2,250);await G.att(Math.max(1200,1300*V));
    if(cache){rid=G.sp(R(-306,-110,470,140,16,'#e8385a')+[...Array(7)].map((_,i)=>`<path d="M${-262+i*64} -107V27" stroke="#b81f3e" stroke-width="12"/>`).join('')+TO('?',-71,-38,110),0,0,1,0,b.dans);rid.set({o:0});await rid.va({o:1},200)}eti.va({o:0},200);
    for(let i=0;i<e;i++){const p=G.sp(perso(a+i),1080,470,1.15);await p.va({x:640,y:430},430*V,'lin');p.oter();FX.pose(i);assis(a+i);if(rid)rid.devant();flot('+1','#8effa8');b.bond(1.02,100);await G.att(260*V)}
    if(e&&s)await G.att(450*V);
    for(let i=0;i<s;i++){const q=L.pop(),p=G.sp(perso(q.k),640,430,1.15);q.oter();FX.retire();flot('−1','#ffb3b3');await p.va({x:1100,y:480},480*V,'lin');p.oter();await G.att(180*V)}
    await G.att(Math.max(400,200*V));pret=true;G.attend=false;its.forEach((o,i)=>o.sp.va({y:588},220+i*60,'back'))};
  const its=autour(r,3,{min:0,plus:[a,s&&!e?s:e]}).map((v,i)=>({v,sp:G.sp(R(-84,-50,168,100,30,'#fff')+T(v,0,4,74),280+i*220,900)}));
  const compte=async()=>{ouvre();for(const[i,q]of L.entries()){q.bond(1.3,150);const t=G.sp(TO(i+1,0,0,54),b.x+q.x,b.y+q.y-10,1,0,G.H);FX.tic(i);G.att(1500).then(()=>t.oter());await G.att(230)}await G.att(900)};
  const c=G.choix(its,r,{r:94,tag:v=>v===a?'départ':'erreur',gagne:async()=>{ouvre();await G.att(700);FX.moteur();b.va({x:1700},600,'in');await G.att(300)}});
  G.attend=true;G.att(150).then(joue); // la mèche ne brûle qu'une fois l'histoire finie

  // Après une erreur : l'histoire en nombres, puis les passagers comptés un par un.
  const mont=async()=>{const t=G.sp(pancarte(600,116,'#fff')+T(a,-215,4,76)+(e?T('+',-140,0,60,ORANGE2)+T(e,-70,4,76):'')+(s?T('−',e?0:-140,0,60,'#e8385a')+T(s,e?70:-70,4,76):'')+T('=',e&&s?140:20,0,60)+T(r,e&&s?215:110,4,84),500,170,.2);t.va({s:1},220,'back');await compte();t.va({o:0},150)};
  return{...c,t:4.5,dire:['bus'],next:()=>pret?c.next():null,indice:async()=>{const t=G.sp(pancarte(600,116,'#fff')+T(a+(e?' + '+e:'')+(s?' − '+s:'')+' = ?',0,4,72),500,170,.2);t.va({s:1},220,'back');if(!rid)for(const q of L){q.bond(1.3,150);FX.tic(2);await G.att(200)}await G.att(1500);t.oter()},aide:async()=>{while(!pret)await G.att(100);await mont();if(cache&&!G.demo){}},montre:async()=>{for(let i=0;!pret&&i<90;i++)await G.att(100);await mont();await c.montre()}};
}},
// ===== Espace et mesures =====
{id:'voiture',n:'La route',v:'À gauche !',fam:'espace',but:'Gauche et droite',c:'#5b5570',m:[0,1,2,3],t:7,f(G){
  G.bg(plein('#6cc043')+`<rect x="230" y="${B0}" width="540" height="${BW}" fill="#5b5570"/><path d="M230 ${B0}v${BW}M770 ${B0}v${BW}" stroke="${INK}" stroke-width="8"/><path d="M262 ${B0}v${BW}M738 ${B0}v${BW}" stroke="#fff" stroke-width="8"/>`);
  const tr=G.sp(`<path d="M500 -800V1600" stroke="#fff" stroke-width="16" stroke-dasharray="80 70"/>`,0,0);
  const V=G.sp(voiture(),500,530,1.05);const N=G.facile||G.seul?2:3,sens=[...Array(N)].map(()=>al(2));let i=0,att=true;const X=[365,635];
  const pan=G.sp('',500,235);const annonce=()=>{if(i>=N)return;const d=sens[i];pan.html(R(-190,-56,380,112,30,'#ffd21f')+T(d?'à droite':'à gauche',0,4,66,INK,'class="cri"'));pan.bond(1.12);if(i>0||G.demo)dire(d?'droite':'gauche');att=true};
  const va=d=>{if(!att||G.fini)return;if(d===sens[i]){att=false;V.va({x:X[d],r:d?12:-12},160).then(()=>V.va({r:0},100));FX.moteur();i++;const o=G.sp(`<path d="M-60 40L0 -70L60 40Z" fill="#ff8a1f" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><rect x="-76" y="36" width="152" height="20" rx="8" fill="#ff8a1f" stroke="${INK}" stroke-width="6"/><path d="M-34 -6H34" stroke="#fff" stroke-width="13"/>`,X[1-d],-80);o.va({y:800},620,'lin');
      if(i===N)G.att(420).then(()=>{G.vif=false;FX.moteur();V.va({y:-200},420,'in');G.att(280).then(()=>G.juste({x:500,y:300}))});else G.att(620).then(()=>{V.va({x:500},150);annonce()})}
    else{V.va({x:X[d]},130).then(()=>V.va({x:500},200));G.faux('gauche-droite',V)}};
  const fl=d=>{const s=G.sp(R(-80,-110,160,220,40,'#fff')+`<path d="M${d?-28:28} 0H${d?34:-34}M${d?6:-6} -34L${d?40:-40} 0L${d?6:-6} 34" stroke="${INK}" stroke-width="17" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,d?890:110,440);s.w=90;s.tap=()=>{s.bond(1.08,100);va(d)};return s};
  const F=[fl(0),fl(1)];annonce();
  return{verbe:'Gauche ou droite ?',dire:[sens[0]?'droite':'gauche'],tick(dt){tr.y=(tr.y+dt*[260,320,420,560][G.v])%150;tr.maj()},next:()=>att&&i<N?{x:F[sens[i]].x,y:440,sp:F[sens[i]]}:null,indice:async()=>{dire(sens[i]?'droite':'gauche');pan.bond(1.2,300);await G.att(1300)},montre:async()=>{const f=F[sens[i]??0];G.halo(f,110);await V.va({x:X[sens[i]??0]},300)}};
}},
{id:'course',n:'La course',v:'Le premier !',fam:'nombres',but:'Premier, deuxième, troisième',c:'#ffd9a8',m:[0,1,2,3],t:6,f(G){
  G.bg(plein('#ffd9a8')+FOND.collines(260,'#8fd44e')+`<rect x="${B0}" y="290" width="${BW}" height="250" fill="#e0884a"/><path d="M${B0} 290H${B0+BW}M${B0} 540H${B0+BW}" stroke="#fff" stroke-width="10"/><rect x="${B0}" y="545" width="${BW}" height="1500" fill="#6cc043"/>`);
  const dr=Math.random()<.5,k=G.v===0?4:5,L=mele(Object.keys(ANIMAUX)).slice(0,k),r=entre(1,k),der=r===k&&Math.random()<.5;
  const xa=dr?890:110,ds=dr?-1:1;
  G.sp(`<path d="M0 -170V150" stroke="${INK}" stroke-width="12"/>${[...Array(8)].map((_,i)=>[0,1].map(j=>`<rect x="${j*24}" y="${-170+i*24}" width="24" height="24" fill="${(i+j)%2?'#fff':INK}"/>`).join('')).join('')}`,xa,390);
  const xs=[...Array(k)].map((_,i)=>xa+ds*(130+i*(k===5?152:180)));
  const its=L.map((a,i)=>({v:i+1,sp:G.sp(`<g class="saute" style="animation-delay:${-i*.17}s"><path d="M-22 38L-34 74M20 38L34 72" stroke="${INK}" stroke-width="12" stroke-linecap="round"/>${ANIMAUX[a]}</g>`,xs[i]-ds*-600,410+(i%2)*40-20,1.25)}));
  its.forEach((o,i)=>{o.sp.x=xs[i]+ds*700;o.sp.va({x:xs[i]},500+i*50)});
  const nom=der?'le dernier':['','le premier','le 2e','le 3e','le 4e','le 5e'][r];
  const c=G.choix(its,r,{r:78,tag:v=>v===k+1-r?'sens inversé':'erreur',gagne:async it=>{await it.sp.va({y:it.sp.y-120},180);await it.sp.va({y:it.sp.y+120},160,'in')}});
  const co=async()=>{for(const o of its.slice(0,r)){const t=G.sp(TO(o.v,0,0,76),o.sp.x,o.sp.y-120,.2);t.va({s:1},150,'back');FX.tic(o.v);G.att(1700).then(()=>t.oter());await G.att(280)}await G.att(300)};
  return{...c,verbe:'Touche '+nom+' !',dire:[der?'dernier':'rang'+r],// On compte à partir de l'arrivée.
    indice:async()=>{const f=G.sp(`<circle r="16" fill="#e8385a" stroke="#fff" stroke-width="6"/><path d="M${ds*30} 0H${ds*250}M${ds*214} -30L${ds*254} 0L${ds*214} 30" stroke="#e8385a" stroke-width="16" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,xa,590,.3),h=G.halo({x:xa,y:330},100);f.va({s:1},250,'back');FX.tic(3);await G.att(2000);f.oter();h.oter()},aide:co,montre:async()=>{await co();await c.montre()}};
}},
{id:'serpents',n:'Les serpents',v:'Le plus long !',fam:'mesures',but:'Comparer des longueurs',c:'#ffe066',m:[0,1,2,3],t:5,f(G){
  G.bg(FOND.pois('#ffe39a','#ffd97d',26,110));const court=Math.random()<.4,k=3;
  let L=G.v<=1?mele([240,400,560]):mele([360,440,520]);const y=[200,360,520];
  const its=L.map((l,i)=>{const s=G.sp(serpent(l,VIVES[[0,2,4][i]],8)+`<rect x="-30" y="-52" width="${l+70}" height="104" fill="#0000"/>`,90+al(860-l-60),y[i]);const o={v:l,sp:s,l};return o});
  // Ils ne partent pas du même endroit : c'est la longueur qui compte, pas le bout.
  const b=court?Math.min(...L):Math.max(...L);
  its.forEach(o=>{const s=o.sp;s.w=60});
  const c=G.choix(its,b,{r:70,gagne:async it=>{FX.saut();await it.sp.va({y:it.sp.y-26},120);await it.sp.va({y:it.sp.y+26},140,'in')}});
  const al2=async()=>{its.forEach(o=>o.sp.va({x:90},400));await G.att(450);G.sp(`<path d="M62 130V600" stroke="#e8385a" stroke-width="7" stroke-dasharray="16 12"/>`,0,0);await G.att(700)};
  return{...c,next:()=>{const o=its.find(o=>o.v===b);return{x:o.sp.x+o.l/2,y:o.sp.y,sp:o.sp}},verbe:court?'Le plus court !':'Le plus long !',dire:[court?'court':'long'],aide:al2,montre:async()=>{await al2();const o=its.find(o=>o.v===b);FX.cloche();await o.sp.bond(1.08,400)}};
}},
{id:'chenille',n:'La chenille',v:'Combien de carreaux ?',fam:'mesures',but:'Mesurer une longueur',c:'#8fd44e',m:[1,2,3],t:7,f(G){
  const cm=G.m===3||G.m===2&&Math.random()<.5;G.bg(FOND.uni('#bfe88a')+FOND.pois('#bfe88a','#b1dd78',18,130));
  const n=entre(3,8),u=92,d=G.v>=1?entre(0,Math.max(0,9-n-0>1?1:0)):0,X=86;
  if(!cm)[...Array(9)].forEach((_,i)=>G.sp(R(-44,-44,88,88,8,'#fff',INK,4),X+i*u+46,370));
  else G.sp(R(-24,0,9*u+48,120,14,'#ffe28a')+[...Array(10)].map((_,i)=>`<path d="M${i*u} 0V34" stroke="${INK}" stroke-width="6"/>${T(i,i*u,66,44)}${i<9?`<path d="M${i*u+u/2} 0V20" stroke="${INK}" stroke-width="3"/>`:''}`).join('')+T('cm',9*u-46,100,26),X,330);
  const x0=X+d*u,ch=[];for(let i=0;i<n*2;i++)ch.push(`<circle cx="${23+i*46}" cy="${i%2?-4:4}" r="26" fill="${i%2?'#4fc64f':'#7ee07a'}" stroke="${INK}" stroke-width="5"/>`);
  G.sp(`<path d="M${n*u-30} -24l-6 -36M${n*u-14} -24l10 -34" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>`+ch.join('')+oeil(n*u-30,-4,8,2,0)+oeil(n*u-12,-4,8,2,0),x0,268);
  if(cm||d)G.sp(`<path d="M0 0V${cm?70:140}M${n*u} 0V${cm?70:140}" stroke="#e8385a" stroke-width="5" stroke-dasharray="10 9"/>`,x0,268);
  const its=autour(n,3,{min:1,max:10,plus:[d?n+d:null]}).map((v,i)=>({v,sp:G.sp(R(-96,-54,192,108,30,'#fff')+T(v+(cm?' cm':''),0,4,68),240+i*260,556)}));
  const c=G.choix(its,n,{r:104,tag:v=>d&&v===n+d?'départ oublié':'erreur'});
  const co=async()=>{for(let i=0;i<n;i++){const t=G.sp(C(0,0,30,'#e8385a',INK,4)+T(i+1,0,2,38,'#fff'),x0+i*u+46,cm?300:370,.2);t.va({s:1},130,'back');FX.tic(i);G.att(2600).then(()=>t.oter());await G.att(210)}await G.att(400)};
  return{...c,verbe:cm?'Combien de centimètres ?':'Combien de carreaux ?',dire:[cm?'cm':'carreaux'],indice:async()=>{const l=[];for(let i=0;i<n;i++){l.push(G.sp(C(0,0,20,'#e8385a',INK,4),x0+i*u+46,cm?300:370));FX.tic(2);await G.att(200)}await G.att(1100);l.forEach(s=>s.oter())},aide:co,montre:async()=>{await co();await c.montre()}};
}},
{id:'formes',n:'La chasse aux formes',v:'Tous les triangles !',fam:'espace',but:'Reconnaître les formes planes',c:'#2b2a6b',m:[0,1,2,3],t:7,f(G){
  G.bg(FOND.pois('#2b2a6b','#353480',10,60));
  const F=Object.keys(FORMES),b=un(G.m===0?['triangle','carre','cercle']:F),nb_=entre(2,G.v>=2?4:3),L=mele([...Array(nb_).fill(b),...[...Array(8-nb_)].map(()=>un(F.filter(f=>f!==b&&!(b==='rectangle'&&f==='carre'))))]);
  const pos=[...Array(8)].map((_,i)=>[160+(i%4)*227+entre(-14,14),240+Math.floor(i/4)*250+entre(-14,14)]);let r=nb_;
  const its=L.map((f,i)=>{const s=G.sp(FORMES[f]+` fill="#fff2" stroke="${INK}" stroke-width="26" stroke-linejoin="round"/>`+FORMES[f]+` fill="none" stroke="${VIVES[(i*5+nb_)%6]}" stroke-width="16" stroke-linejoin="round"/>`,...pos[i],.2,G.m===0||f==='cercle'?0:un([0,20,-25,40,180]));s.va({s:.85+Math.random()*.4},250+i*30,'back');s.w=56;s.f=f;s.vr=G.v>=1?(Math.random()-.5)*[0,50,90,140][G.v]:0;
    s.tap=()=>{if(f===b){s.tap=null;s.pris=true;FX.tic((nb_-r)*3);s.va({s:1.5,o:0},180);G.etoiles(s.x,s.y,5);if(--r===0){G.vif=false;G.att(220).then(()=>G.juste(s))}}else{s.tap=null;s.va({o:.2},200);G.faux([f,b].sort().join('/')==='carre/rectangle'?'carré-rectangle':'erreur',s)}};return s});
  return{verbe:'Tous les '+NOMF[b]+' !',dire:['tous_'+b],tick(dt){for(const s of its)if(!s.pris&&s.vr){s.r+=s.vr*dt;s.maj()}},next:()=>{const s=its.find(s=>s.f===b&&!s.pris);return s?{x:s.x,y:s.y,sp:s}:null},indice:()=>G.bulle(330,250,`${FORMES[b]} fill="#ffd21f" stroke="${INK}" stroke-width="10" stroke-linejoin="round" transform="scale(1.35)"/>`,2000),montre:async()=>{for(const s of its)if(s.f===b&&!s.pris)G.halo(s,82);else if(s.f!==b)s.va({o:.15},200);await G.att(800)}};
}},
{id:'copie',n:'Le dessin copié',v:'Copie !',fam:'espace',but:'Reproduire sur un quadrillage',c:'#ff7ab8',m:[0,1,2,3],t:10,f(G){
  G.bg(FOND.bandes('#38305e','#40376b',60,90));
  const K=G.m===0?3:4,z=K===3?120:96,nbp=G.m===0?3:G.v>=2?5:4,S=new Set();
  let c=[al(K),al(K)];S.add(c.join());while(S.size<nbp){const[a,b]=un([...S]).split(',').map(Number),[u,v]=un([[1,0],[-1,0],[0,1],[0,-1],[1,1]]);if(a+u>=0&&a+u<K&&b+v>=0&&b+v<K)S.add([a+u,b+v].join())}
  const gr=(X)=>G.sp(R(-K*z/2-14,-K*z/2-14,K*z+28,K*z+28,20,'#fff7e3'),X,350);
  const P2=(X,a,b)=>[X+(a-(K-1)/2)*z,350+(b-(K-1)/2)*z];gr(255);gr(745);
  for(let a=0;a<K;a++)for(let b=0;b<K;b++)G.sp(R(-z/2+5,-z/2+5,z-10,z-10,10,S.has([a,b].join())?'#ff5f8f':'#fff',INK,4),...P2(255,a,b));
  G.sp(`<path d="M-26 0H22M4 -20L26 0L4 20" stroke="#ffd21f" stroke-width="12" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,500,350);
  let f=0;const its=[];
  for(let a=0;a<K;a++)for(let b=0;b<K;b++){const k=[a,b].join(),s=G.sp(R(-z/2+5,-z/2+5,z-10,z-10,10,'#fff',INK,4),...P2(745,a,b));s.w=z*.4;s.k=k;its.push(s);s.tap=()=>{if(S.has(k)){s.tap=null;s.html(R(-z/2+5,-z/2+5,z-10,z-10,10,'#ff5f8f',INK,4));s.bond(1.15,140);FX.tic(f*3);if(++f===S.size){G.vif=false;G.att(250).then(()=>G.juste({x:745,y:350}))}}else{const m=[K-1-a,b].join();G.faux(S.has(m)?'gauche-droite':'erreur',s)}}}
  return{verbe:'Copie le dessin !',dire:['copie'],next:()=>{const s=its.find(s=>S.has(s.k)&&s.tap);return s?{x:s.x,y:s.y,sp:s,vite:true}:null},indice:async()=>{const s=its.find(s=>S.has(s.k)&&s.tap),[x,y]=P2(255,...s.k.split(',').map(Number)),h=G.halo({x,y},z*.55);FX.tic(3);await G.att(1700);h.oter()},montre:async()=>{for(const s of its)if(S.has(s.k)&&s.tap){s.html(R(-z/2+5,-z/2+5,z-10,z-10,10,'#8effa8',INK,4));s.bond(1.15,140);FX.tic(4);await G.att(170)}}};
}},
{id:'quadrillage',n:'Le petit robot',v:'Va à l’étoile !',fam:'espace',but:'Se déplacer sur un quadrillage',c:'#3bb7a8',m:[1,2,3],t:10,f(G){
  G.bg(FOND.pois('#3bb7a8','#46c4b5',14,80));const K=5,L=4,z=108,X=70,Y=120;
  G.sp(R(0,0,K*z+24,L*z+24,20,'#fff7e3'),X-12,Y-12);const p=(c,l)=>[X+c*z+z/2,Y+l*z+z/2];
  let a,b;do{a=[al(K),al(L)];b=[al(K),al(L)]}while(Math.abs(a[0]-b[0])+Math.abs(a[1]-b[1])<3||a[0]===b[0]||a[1]===b[1]);
  // Deux chemins en L existent : on pose des rochers sans jamais fermer le premier.
  const ch=[];let[c,l]=a;while(c!==b[0]){c+=Math.sign(b[0]-c);ch.push([c,l].join())}while(l!==b[1]){l+=Math.sign(b[1]-l);ch.push([c,l].join())}
  const ro=new Set();let g=0;while(ro.size<(G.facile?3:5)&&g++<99){const q=[al(K),al(L)].join();if(q!==a.join()&&!ch.includes(q))ro.add(q)}
  for(let i=0;i<K;i++)for(let j=0;j<L;j++)G.sp(R(-z/2+3,-z/2+3,z-6,z-6,8,(i+j)%2?'#fff':'#f0e6cf',INK,3)+(ro.has([i,j].join())?`<path d="M-36 30L-28 -14L-4 -32L26 -20L38 28Z" fill="#8b86a3" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><path d="M-20 -4L-4 -18" stroke="#fff" stroke-opacity=".6" stroke-width="7" stroke-linecap="round"/>`:''),...p(i,j));
  G.sp(`<g class="pulse">${OBJ.etoile}</g>`,...p(...b),1.15);const ro_=G.sp(`<g transform="scale(.2)">${robot(VISAGES.content,-1)}</g>`,...p(...a),1);
  let q=[...a],occ=false;const D={h:[0,-1,0],b:[0,1,180],g:[-1,0,270],d:[1,0,90]},B={};
  for(const [k,x,y] of [['h',800,240],['b',800,480],['g',690,360],['d',910,360]]){const s=B[k]=G.sp(R(-54,-54,108,108,28,'#ffd21f')+`<g transform="rotate(${D[k][2]})"><path d="M0 28V-26M-24 -4L0 -30L24 -4" stroke="${INK}" stroke-width="14" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`,x,y);s.w=54;
    s.tap=()=>{if(occ)return;s.bond(1.1,100);const n=[q[0]+D[k][0],q[1]+D[k][1]];if(n[0]<0||n[1]<0||n[0]>=K||n[1]>=L||ro.has(n.join())){G.faux('obstacle',ro_);return}q=n;occ=true;FX.saut();const[x2,y2]=p(...q);ro_.va({x:x2,y:y2},130).then(()=>{occ=false;if(q.join()===b.join()){G.vif=false;G.juste(ro_)}})}}
  // Plus court chemin depuis la case actuelle.
  const route=()=>{const V=new Map([[q.join(),null]]),F=[q];while(F.length){const c=F.shift();if(c.join()===b.join())break;for(const k in D){const n=[c[0]+D[k][0],c[1]+D[k][1]],s=n.join();if(n[0]<0||n[1]<0||n[0]>=K||n[1]>=L||ro.has(s)||V.has(s))continue;V.set(s,[c,k]);F.push(n)}}let r=[],c=b.join();while(V.get(c)){r.unshift(V.get(c)[1]);c=V.get(c)[0].join()}return r};
  return{dire:['etoile'],next:()=>{if(occ)return null;const k=route()[0];return k?{x:B[k].x,y:B[k].y,sp:B[k],vite:true}:null},montre:async()=>{for(const k of route()){q=[q[0]+D[k][0],q[1]+D[k][1]];const[x,y]=p(...q);FX.tic(3);await ro_.va({x,y},190)}}};
}},
{id:'chocolat',n:'Le chocolat',v:'La moitié !',fam:'calcul',but:'Moitiés, puis partage en trois parts égales',c:'#ffcf9e',m:[2,3],t:7,f(G){
  G.bg(FOND.bandes('#ffcf9e','#ffc48a',90,45));
  // Deux parts, un couteau. Avec les grands nombres ou en vitesse rapide, souvent trois parts : deux couteaux à placer.
  const k=(G.m===3||G.v>=2)&&(G.demo||Math.random()<.6)?3:2,trois=k===3;
  const h=entre(2,trois?(G.facile?3:4):G.facile?4:5),L=k*h,z=Math.min(100,740/L),X=500-L*z/2;
  const car=`${R(3,3,z-6,z-6,10,'#7a4522',INK,4)}<rect x="18" y="18" width="${z-36}" height="${z-36}" rx="6" fill="#92582f"/>`;
  const sq=[];for(let i=0;i<L;i++)for(let j=0;j<2;j++)sq.push(Object.assign(G.sp(car,X+i*z,268+j*z),{i}));
  const pos=trois?[1,L-1]:[Math.random()<.5?1:L-1],but=pos.map((_,i)=>(i+1)*h);
  const co=pos.map(p=>{const s=G.sp(`<path d="M0 -40V${2*z+20}" stroke="#fff" stroke-width="8" stroke-dasharray="18 14"/><path d="M-20 -132H20V-70H-20Z" fill="#e8385a" stroke="${INK}" stroke-width="6"/><path d="M-20 -70H20V10L-6 40Q-20 20 -20 -70Z" fill="#e6ebf5" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`,X+z*p,268);s.w=60;return s});
  const ok=G.sp(R(-150,-46,300,92,40,'#e8385a')+T('Couper',0,4,52,'#fff','class="cri"'),trois?780:500,570);ok.w=70;
  G.sp(perso(0),60,340,1.1);G.sp(perso(3),940,340,1.1);if(trois)G.sp(perso(2),500,572,1.1);
  // Le couteau tenu est le plus proche du doigt ; deux couteaux ne se croisent jamais.
  let tenu=-1;
  const mv=x=>{const i=tenu,n=Math.max(i?pos[i-1]+1:1,Math.min(i<k-2?pos[i+1]-1:L-1,Math.round((x-X)/z)));if(n!==pos[i]){pos[i]=n;FX.tic(n)}co[i].set({x:X+pos[i]*z})};
  const part=i=>pos.filter(p=>i>=p).length,juste=()=>pos.every((p,i)=>p===but[i]);
  const coupe=async()=>{FX.croc();sq.forEach(s=>s.va({x:s.x+(part(s.i)-(k-1)/2)*(trois?40:80)},220));await G.att(450)};
  ok.tap=()=>{ok.bond(1.06,120);if(juste()){G.vif=false;coupe().then(()=>G.juste({x:500,y:320}))}else G.faux(trois?'parts inégales':'erreur',co.find((_,i)=>pos[i]!==but[i]))};
  // Le nombre de carrés de chaque part, la plus grande en rouge.
  const compte=(d=0)=>[...Array(k)].map((_,i)=>{const a=i?pos[i-1]:0,b=i<k-1?pos[i]:L,n=2*(b-a),mx=2*Math.max(...[...pos,L].map((p,q)=>p-(q?pos[q-1]:0)));FX.tic(i*3);return G.sp(TO(n,0,0,84,!juste()&&n===mx?'#ffb3b3':'#8effa8'),X+(a+b)/2*z+(i-1)*d,268+z)});
  return{verbe:trois?'La même part pour les trois !':'La même part pour les deux !',dire:[trois?'partage':'moitie'],b:trois?5:0,t:trois?11:0,
    bas:(x,y,s)=>{if(s!==ok&&y>150&&y<515){const d=co.map(c=>Math.abs(c.x-x));tenu=d.indexOf(Math.min(...d));mv(x)}},bouge:x=>{if(tenu>=0)mv(x)},haut:()=>tenu=-1,
    next:()=>{const i=pos.findIndex((p,i)=>p!==but[i]);return i<0?{x:ok.x,y:ok.y,sp:ok}:trois?{de:[co[i].x,330],a:[X+but[i]*z,330],sp:co[i]}:{x:X+h*z,y:330}},
    aide:trois?async()=>{const l=compte();await G.att(1800);l.forEach(s=>s.oter())}:undefined,
    // Ce que donne la coupe choisie, jamais la bonne.
    indice:async()=>{const l=compte();await G.att(2200);l.forEach(s=>s.oter())},
    montre:async()=>{tenu=-1;await Promise.all(co.map((c,i)=>{pos[i]=but[i];return c.va({x:X+but[i]*z},350)}));await coupe();if(trois){compte(40);await G.att(900)}}};
}},
{id:'horloge',n:'L’horloge',v:'Règle l’heure !',fam:'mesures',but:'Lire l’heure',c:'#7fd4ff',m:[2,3],t:8,f(G){
  G.bg(FOND.rayons('#ffb35c','#ffc077',360,350));
  const h=entre(1,12);let v=entre(1,12);while(v===h)v=entre(1,12);
  G.sp(C(0,0,236,'#fff',INK,12)+[...Array(12)].map((_,i)=>T(i+1,190*Math.sin((i+1)*TAU/12),-190*Math.cos((i+1)*TAU/12)+4,50)).join(''),360,360);
  const pt=G.sp(`<path d="M0 14V-150" stroke="${INK}" stroke-width="10" stroke-linecap="round"/>`,360,360),ai=G.sp(`<path d="M0 14V-84" stroke="#e8385a" stroke-width="22" stroke-linecap="round"/><path d="M-26 -78L0 -122L26 -78Z" fill="#e8385a" stroke="#e8385a" stroke-width="8" stroke-linejoin="round"/>`,360,360,1,v*30);G.sp(C(0,0,16,INK),360,360);void pt;
  G.sp(pancarte(290,170,'#2b2540')+T(h+' h',0,6,110,'#ffd21f'),800,230);
  const ok=G.sp(R(-120,-50,240,100,40,'#e8385a')+T('Dring !',0,4,54,'#fff','class="cri"'),800,470);ok.w=70;let t=false;
  const mv=(x,y)=>{let a=Math.round(Math.atan2(x-360,360-y)/TAU*12);a=(a+12)%12||12;if(a!==v){v=a;FX.tic(v)}ai.set({r:v*30})};
  ok.tap=()=>{ok.bond(1.06,120);if(v===h){FX.cloche();G.vif=false;G.att(200).then(()=>G.juste({x:360,y:360}))}else G.faux('erreur',ai)};
  return{verbe:'Mets '+h+(h>1?' heures':' heure')+' !',dire:['mets','h'+h],bas:(x,y,s)=>{if(s!==ok&&Math.hypot(x-360,y-360)<290){t=true;mv(x,y)}},bouge:(x,y)=>{if(t)mv(x,y)},haut:()=>t=false,
    next:()=>v!==h?{x:360+190*Math.sin(h*TAU/12),y:360-190*Math.cos(h*TAU/12)}:{x:ok.x,y:ok.y,sp:ok},indice:async()=>{ai.bond(1.12,300);const s=G.sp(TO(v+' h',0,0,76,'#ffb3b3'),800,364,.3);s.va({s:1},200,'back');await G.att(2000);s.oter()},montre:async()=>{await ai.va({r:h*30},400);v=h;FX.cloche();await G.att(400)}};
}},
{id:'assiettes',n:'Les assiettes',v:'Combien en tout ?',fam:'problemes',but:'Plusieurs fois la même quantité',c:'#ffb3d1',m:[2,3],t:8,f(G){
  G.bg(FOND.damier('#e6455f','#fff3f3',70));
  const k=entre(2,4),n=entre(2,k===4?3:5),s=k*n,xs=pas(k,k===2?320:k===3?210:150,k===2?680:k===3?790:850),l=[];
  xs.forEach(x=>{G.sp(E(0,0,112,100,'#fff')+E(0,0,82,72,'#eef2fb',INK,3),x,270,k===4?.95:1.1);const P3=[[],[[0,0]],[[-28,0],[28,0]],[[-28,18],[28,18],[0,-28]],[[-28,-26],[28,-26],[-28,26],[28,26]],[[-34,-28],[34,-28],[0,0],[-34,28],[34,28]]][n];P3.forEach(([a,b])=>l.push(G.sp(OBJ.biscuit,x+a*1.05,270+b,.78)))});
  const its=autour(s,3,{min:1,plus:[k+n]}).map((v,i)=>({v,sp:G.sp(R(-92,-60,184,120,30,'#fff')+T(v,0,4,80),250+i*250,520)}));
  const c=G.choix(its,s,{r:100,tag:v=>v===k+n?'a ajouté':'erreur'});
  G.sp(R(-150,-34,300,68,24,'#fff')+T(k+' fois '+n,0,3,48),500,415);
  const co=async()=>{for(let i=0;i<k;i++){for(let j=0;j<n;j++)l[i*n+j].bond(1.2,160);const t=G.sp(TO((i+1)*n,0,0,100),xs[i],270,.2);t.va({s:1},160,'back');FX.tic(i*3);G.att(2200).then(()=>t.oter());await G.att(420)}await G.att(400)};
  return{...c,dire:['entout'],indice:async()=>{const l=[];for(let i=0;i<k;i++){l.push(G.sp(TO(n,0,0,90),xs[i],270));FX.tic(3);await G.att(380)}await G.att(1500);l.forEach(s=>s.oter())},aide:co,montre:async()=>{await co();await c.montre()}};
}},
// ===== Géométrie =====
{id:'solides',n:'Plat ou solide ?',v:'Touche !',fam:'espace',but:'Nommer cercle, carré, triangle, rectangle, boule, cube, pyramide…',c:'#3a2f7a',m:[0,1,2,3],t:6,f(G){
  G.bg(FOND.rayons('#3a2f7a','#463a90',500,330)+`<ellipse cx="500" cy="510" rx="470" ry="80" fill="#241c55"/>`);
  const l=G.m===0?['cube','boule','pyramide','carre','cercle','triangle']:G.m===1?['cube','boule','pyramide','carre','cercle','triangle','pave','rectangle','cylindre']:Object.keys(NF),b=un(l),k=G.v===0?3:4;
  const L=[b,JUM[b]];while(L.length<k){const x=un(l);if(!L.includes(x))L.push(x)}
  const xs=pas(k,k===3?210:150,k===3?790:850),co=mele(VIVES),its=mele(L).map((v,i)=>({v,sp:G.sp(`<g class="flotte" style="animation-delay:${-i*.6}s">${(PLAT[v]||SOL[v])(co[i])}</g>`,xs[i],345,.2)}));its.forEach((o,i)=>o.sp.va({s:k===3?1.55:1.3},260+i*60,'back'));
  const noms=async t=>{const z=its.map(o=>G.sp(R(-108,-34,216,68,22,o.v===b?'#8effa8':'#fff')+T(NF[o.v].slice(3),0,3,38),o.sp.x,515,.2));z.forEach(s=>s.va({s:1},180,'back'));
    // Les formes plates tournent comme une feuille de papier, les solides non.
    for(const o of its)if(PLAT[o.v]){const s=o.sp.sx;o.sp.va({sx:s*.06},260,'io').then(()=>o.sp.va({sx:s},260,'io'))}await G.att(t);z.forEach(s=>s.oter())};
  const c=G.choix(its,b,{r:115,tag:v=>{if(!G.demo&&G.v<2)dire('est_'+v);return v===JUM[b]?'plat et solide':'erreur'}});
  return{...c,verbe:'Touche '+NF[b]+' !',dire:['t_'+b],// Les formes plates tournent comme une feuille de papier, les solides non.
    indice:async()=>{await G.att(500);for(let k=0;k<2;k++){for(const o of its)if(PLAT[o.v]){const s=k===2?1:its.length===3?1.55:1.3;o.sp.va({sx:s*.06},300,'io').then(()=>o.sp.va({sx:s},300,'io'))}else o.sp.bond(1.08,500);await G.att(800)}},aide:()=>noms(2300),montre:async()=>{dire('est_'+b);await noms(1500);await c.montre()}};
}},
{id:'objets',n:'Ça ressemble à quoi ?',v:'Quel solide ?',fam:'espace',but:'Reconnaître les solides dans les objets',c:'#ffb35c',m:[0,1,2,3],t:7,f(G){
  G.bg(FOND.bandes('#ffb35c','#ffa844',120,30)+FOND.sol(420,'#8a5cd0','#a678e6'));
  const l=G.m===0?['cube','boule','pyramide']:G.m===1?['cube','boule','pyramide','cylindre','cone']:Object.keys(SOL),b=un(l),L=mele([b,...mele(l.filter(x=>x!==b)).slice(0,2)]);
  const o=G.sp(un(OBJETS[b]),500,-120,1.75);o.va({y:255},420,'in').then(()=>{FX.pose(2);o.va({sy:1.5},70).then(()=>o.va({sy:1.75},120))});
  const its=L.map((v,i)=>({v,sp:G.sp(R(-120,-96,240,192,28,'#fff7e3')+`<g transform="translate(0 -14) scale(.82)">${SOL[v]('#c3c9da')}</g>`+T(NF[v].slice(3),0,72,30),210+i*290,540)}));
  const c=G.choix(its,b,{r:120,tag:v=>{if(!G.demo&&G.v<2)dire('est_'+v);return'erreur'},gagne:async it=>{o.va({x:it.sp.x,y:it.sp.y-14,s:.82},260);await G.att(270);FX.cloche();dire('est_'+b);await G.att(250)}});
  return{...c,dire:['objet'],aide:async()=>{for(const i of its){i.sp.bond(1.08,300);const g=G.sp(`<g opacity=".8">${SOL[i.v]('#fff')}</g>`,i.sp.x,i.sp.y-14,.82);await g.va({x:500,y:255,s:1.75},260);await G.att(420);g.oter()}},montre:async()=>{dire('est_'+b);await c.montre()}};
}},
{id:'faces',n:'Le tampon',v:'Quelle trace ?',fam:'espace',but:'Faces des solides : carré, rectangle, cercle',c:'#8fd3c8',m:[0,1,2,3],t:6,f(G){
  G.bg(plein('#8fd3c8')+FOND.pois('#8fd3c8','#82c9bd',18,100)+`<g transform="translate(500 330)">${R(-330,-60,660,150,20,'#fff')}</g>`);
  const FA={cube:'carre',cylindre:'cercle',pave:'rectangle',cone:'cercle',pyramide:'carre'},s=un(G.m===0?['cube','cylindre']:G.m===1?['cube','cylindre','pave']:Object.keys(FA)),b=FA[s],c0='#e8385a';
  const sol=G.sp(SOL[s]('#ffd21f'),500,215,1.4);const L=[b,...mele(['carre','cercle','triangle','rectangle'].filter(x=>x!==b)).slice(0,2)];
  const its=mele(L).map((v,i)=>({v,sp:G.sp(R(-112,-80,224,160,28,'#fff7e3')+`<g transform="scale(.78)">${PLAT[v](c0)}</g>`,210+i*290,560)}));
  // Le solide saute, retombe, et laisse la trace de sa face du dessous.
  const tamp=async()=>{await sol.va({y:120},220);await sol.va({y:250},130,'in');FX.frappe();const t=G.sp(PLAT[b](c0),500,335,.72);sol.devant();t.set({sy:.5});await G.att(120);await sol.va({x:230,y:215},300);await t.va({sy:.72},200);await G.att(500);return t};
  const c=G.choix(its,b,{r:115,gagne:tamp});
  return{...c,dire:['faces'],// On regarde la face du dessous.
    indice:async()=>{const f=G.sp('<path d="M0 60V-10M-30 18L0 -14L30 18" stroke="#e8385a" stroke-width="17" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',500,360,.3);sol.va({y:180},300);f.va({s:1},250,'back');FX.tic(3);await G.att(1900);f.oter();await sol.va({y:215},200)},aide:async()=>{const t=await tamp();await G.att(700);t.oter();await sol.va({x:500},250)},montre:async()=>{await tamp();await c.montre()}};
}},
{id:'sommets',n:'Sommets et côtés',v:'Touche les sommets !',fam:'espace',but:'Sommets et côtés des formes',c:'#ff6b8f',m:[0,1,2,3],t:6,f(G){
  G.bg(FOND.pois('#ff6b8f','#ff7d9d',18,110));
  const N=un(['triangle','carre','rectangle']),cot=G.m>0&&Math.random()<.5,S={triangle:[[500,150],[790,570],[210,570]],carre:[[310,170],[690,170],[690,550],[310,550]],rectangle:[[200,230],[800,230],[800,520],[200,520]]}[N],n=S.length;
  if(G.m>=2){const a=(Math.random()-.5)*.5;S.forEach(p=>{const x=p[0]-500,y=p[1]-370;p[0]=500+(x*Math.cos(a)-y*Math.sin(a))*.92;p[1]=370+(x*Math.sin(a)+y*Math.cos(a))*.92})}
  G.sp(`<path d="M${S.map(p=>p.map(Math.round).join(' ')).join('L')}Z" fill="#ffd21f" stroke="${INK}" stroke-width="14" stroke-linejoin="round"/>`,0,0);
  const fait=new Set(),mil=i=>[(S[i][0]+S[(i+1)%n][0])/2,(S[i][1]+S[(i+1)%n][1])/2],ou=i=>cot?mil(i):S[i];
  const marque=(i,c='#2bb84f')=>{if(cot){const a=S[i],b=S[(i+1)%n];return G.sp(`<path d="M${a.join(' ')}L${b.join(' ')}" stroke="${c}" stroke-width="22" stroke-linecap="round"/>`,0,0)}return G.sp(C(0,0,26,c),...S[i],.2).set({s:1})};
  const dseg=(x,y,i)=>{const a=S[i],b=S[(i+1)%n],dx=b[0]-a[0],dy=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*dx+(y-a[1])*dy)/(dx*dx+dy*dy)));return Math.hypot(a[0]+t*dx-x,a[1]+t*dy-y)};
  return{verbe:cot?'Touche les côtés !':'Touche les sommets !',dire:[cot?'cotes':'sommets'],bas(x,y){
      const pt=S.findIndex(p=>Math.hypot(p[0]-x,p[1]-y)<72);let i=-1;if(cot){if(pt<0){let m=62;for(let k=0;k<n;k++){const d=dseg(x,y,k);if(d<m){m=d;i=k}}}}else i=pt;
      if(i<0){if(x>120&&x<880&&y>110&&y<630){const z=G.sp(C(0,0,24,'#fff'),x,y);z.va({o:0},600).then(()=>z.oter());G.faux('erreur')}return}
      if(fait.has(i))return;fait.add(i);marque(i);FX.tic(fait.size*3);if(fait.size===n){G.vif=false;G.att(250).then(()=>G.juste({x:500,y:370}))}},
    next:()=>{for(let i=0;i<n;i++)if(!fait.has(i))return{x:ou(i)[0],y:ou(i)[1]};return null},
    indice:async()=>{const m=marque([...Array(n).keys()].find(i=>!fait.has(i)),'#2fb5e8');FX.tic(3);await G.att(1500);m.oter()},aide:async()=>{const l=[];for(let i=0;i<n;i++){l.push(marque(i,'#2fb5e8'));FX.tic(i*3);await G.att(330)}await G.att(600);l.forEach(s=>s.oter())},montre:async()=>{for(let i=0;i<n;i++)if(!fait.has(i)){marque(i);FX.tic(i*3);await G.att(250)}await G.att(500)}};
}},
{id:'aligne',n:'Les canards',v:'Qui n’est pas aligné ?',fam:'espace',but:'Alignement',c:'#4bb6d8',m:[0,1,2,3],t:5,f(G){
  G.bg(FOND.bandes('#4bb6d8','#57c0e0',50,90));
  const k=G.m<2?4:5,a=(G.m?1:.3)*(Math.random()-.5)*.9,f=entre(G.m?1:0,k-1),dec=[120,105,90,78][G.v]*(Math.random()<.5?-1:1),X=pas(k,170,830);
  const P0=x=>[x,360+(x-500)*Math.tan(a)*.75],its=X.map((x,i)=>{const[u,v]=P0(x),z=i===f;return{v:i,sp:G.sp(`<g class="flotte" style="animation-delay:${-i*.0}s"><path d="M-46 14Q-70 -6 -66 -24Q-40 -10 -20 -10Q10 -14 14 -26A30 30 0 1 1 46 4Q52 44 0 46Q-34 46 -46 14Z" fill="#ffd93b" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><circle cx="34" cy="-30" r="5" fill="${INK}"/><path d="M58 -26L84 -18L58 -10Z" fill="#ff7a1a" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/></g>`,u,v+(z?dec:0),1.15)}});
  const regle=async()=>{const g=k===5?6:6;void g;const[a0,b0]=[P0(60),P0(940)],r=G.sp(`<path d="M${a0.join(' ')}L${b0.join(' ')}" stroke="#e8385a" stroke-width="12" stroke-linecap="round" stroke-dasharray="26 18"/>`,0,0);r.set({o:0});await r.va({o:1},200);await G.att(1300);return r};
  const c=G.choix(its,f,{r:85,gagne:async it=>{FX.saut();await it.sp.va({y:P0(it.sp.x)[1]},260,'back');await regle()}});
  return{...c,dire:['intrus'],indice:async()=>{const l=[[-300,X[0]-55],[X[k-1]+55,1300]].map(([a,b])=>G.sp(`<path d="M${P0(a).join(' ')}L${P0(b).join(' ')}" stroke="#e8385a" stroke-width="12" stroke-linecap="round"/>`,0,0));FX.tic(3);await G.att(1900);l.forEach(s=>s.oter())},aide:async()=>(await regle()).oter(),montre:async()=>{await regle();await c.montre()}};
}},
{id:'encastre',n:'La boîte à formes',v:'Range les formes !',fam:'espace',but:'Associer des formes, même tournées ou en miroir',c:'#c98b4e',m:[0,1,2,3],t:8,f(G){
  G.bg(FOND.bandes('#d79a5c','#cf9152',44,0));
  // Quatre sortes : formes simples, silhouettes, formes et leur reflet, pièces en carrés tournées avec leur reflet.
  const so=sorteForme(G),k=G.m===0?3:4,avec=n=>[n,n+'*'],c2=o=>mele(Object.keys(o)),dur=G.v>=2;
  const F=mele(so==='simples'?(k===3?['cercle','carre','triangle']:Object.keys(PLAT)):so==='figures'?c2(FIG_SYM).slice(0,4):so==='miroir'?c2(FIG_COTE).slice(0,2).flatMap(avec):dur?c2(PIECE_COTE).slice(0,2).flatMap(avec):[...avec(c2(PIECE_COTE)[0]),...c2(PIECE_SYM).slice(0,2)]);
  // Une pièce tournée l'est toujours d'un quart de tour, vers la gauche ou la droite ; un reflet ne s'obtient jamais en tournant.
  const angle=f=>so==='simples'?(G.m>=2&&f!=='cercle'?un([0,35,90,-30]):0):so==='tournees'?un([90,-90]):so==='miroir'&&G.v===0&&G.m<3?0:un([-1,1])*entre(15,35);
  const X=pas(k,k===3?230:140,k===3?770:860),tr=F.map((f,i)=>{G.sp(encastrable(f,'#7a4a22')+`<g opacity=".25" transform="translate(0 6) scale(.9)">${encastrable(f,'#000')}</g>`,X[i],245,1.22);return{f,x:X[i],y:245}});
  // Au moins deux formes ne sont pas juste sous leur place.
  let ordre;do ordre=mele(F);while(ordre.every((f,i)=>f===F[i]));
  const co=mele(VIVES),its=ordre.map((f,i)=>({f,sp:G.sp(encastrable(f,co[i]),X[i],520,1.12,angle(f))})),nu=f=>f.replace('*','');let n=0;
  its.forEach(o=>G.glisse(o.sp,()=>tr.filter(t=>!t.ok).map(t=>({...t,r:115,t})),({t})=>{if(t.f===o.f){t.ok=true;o.sp.prise=null;o.fini=true;o.sp.va({x:t.x,y:t.y,s:1.16,r:0},so==='tournees'?260:150);FX.pose(++n*2);if(n===k){G.vif=false;G.att(so==='tournees'?360:250).then(()=>G.juste({x:500,y:260}))}}else{o.sp.maison();G.faux([t.f,o.f].sort().join()==='carre,rectangle'?'carré-rectangle':nu(t.f)===nu(o.f)?'miroir':'erreur')}}));
  const cib=o=>tr.find(t=>t.f===o.f),reflet=F.find(f=>f.endsWith('*'));
  // Indice : les pièces se remettent droites ; s'il y a un reflet, on montre les deux formes de chaque côté d'un miroir.
  const droites=async()=>{its.forEach(o=>o.fini||(o.sp.va({r:0},400),o.sp.bond(1.12,400)));await G.att(900)};
  const indice=async()=>{await droites();if(reflet)await G.bulle(520,270,`<g transform="translate(-125 -28)">${encastrable(nu(reflet),'#fff')}</g><g transform="translate(125 -28)">${encastrable(reflet,'#fff')}</g><path d="M0 -112V56" stroke="#2f8fe8" stroke-width="8" stroke-dasharray="16 12" stroke-linecap="round"/>`+T('Pas du même côté !',0,102,38),2600)};
  return{dire:['encastre'],...{simples:{},figures:{},miroir:{b:7,t:10},tournees:{b:8.5,t:12}}[so],next:()=>{const o=its.find(o=>!o.fini);return o?{de:[o.sp.x,o.sp.y],a:[cib(o).x,cib(o).y],sp:o.sp}:null},indice,montre:async()=>{for(const o of its)if(!o.fini){o.sp.devant();FX.tic(n++*2);await o.sp.va({x:cib(o).x,y:cib(o).y,s:1.16,r:0},so==='tournees'?600:300)}}};
}},
{id:'position',n:'Où est le chat ?',v:'Touche le chat !',fam:'espace',but:'Sur, sous, devant, derrière, à gauche, à droite',c:'#ffd6a0',m:[0,1,2,3],t:5,f(G){
  G.bg(FOND.pois('#ffd6a0','#ffcd8c',14,90)+FOND.sol(560,'#b86b2b','#d08a48'));
  const z0=Math.random(),cais=G.m>=1&&z0<.3,trois=G.m>=1&&z0>.76,nua=!cais&&!trois&&z0>.55,ch=`<g>${ANIMAUX.chat}<path d="M-26 34Q-40 78 0 78T26 34" fill="#8f94b0" stroke="${INK}" stroke-width="5"/></g>`;let P3;
  if(cais){const boite=x=>G.sp(R(-95,-80,190,160,10,'#c9883f')+`<path d="M-95 -30H95M-95 30H95" stroke="${INK}" stroke-width="5"/>`,x,470);
    const d=G.sp(ch,250,360,1.25);boite(250);boite(710);const e=G.sp(ch,710,470,1.25);P3=mele([{v:'derriere',sp:d},{v:'devant',sp:e}])}
  else if(trois){for(const x of [310,690])G.sp(R(-80,-70,160,140,10,'#c9883f')+`<path d="M-80 -26H80M-80 26H80" stroke="${INK}" stroke-width="5"/>`,x,480);P3=[['entre',500],['gauche2',125],['droite2',875]].map(([v,x])=>({v,sp:G.sp(ch,x,480,1.15)}))}
  else if(nua){G.sp(`<g transform="scale(1.35)"><path d="M-90 30Q-120 26 -108 2Q-100 -18 -76 -12Q-66 -50 -28 -42Q0 -70 34 -42Q74 -46 78 -10Q112 -10 106 16Q100 34 80 30Z" fill="#fff" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/></g>`,500,375);const vol=`<path d="M0 -36V-70" stroke="${INK}" stroke-width="5"/>${E(0,-104,32,38,'#ff5f8f',INK,5)}`+ch;P3=[['dessus',500,215],['dessous',500,526]].map(([v,x,y])=>({v,sp:G.sp(vol,x,y+20,.95)}))}
  else{G.sp(R(-190,-20,380,40,10,'#c9583a')+R(-160,20,30,190,4,'#c9583a')+R(130,20,30,190,4,'#c9583a'),500,345);P3=[['sur',500,235],['sous',500,480],['gauche',190,475],['droite',810,475]].map(([v,x,y])=>({v,sp:G.sp(ch,x,y,1.15)}));if(G.m===0&&G.v===0)P3=(s=>{const g=P3.filter(o=>s.includes(o.v));P3.filter(o=>!s.includes(o.v)).forEach(o=>o.sp.oter());return g})(un([['sur','sous'],['sur','sous','gauche']]))}
  const b=un(P3).v,LI={sur:'sur la table',sous:'sous la table',gauche:'à gauche de la table',droite:'à droite de la table',devant:'devant la caisse',derriere:'derrière la caisse',entre:'entre les caisses',gauche2:'à gauche des caisses',droite2:'à droite des caisses',dessus:'au-dessus du nuage',dessous:'en dessous du nuage'};
  const c=G.choix(P3,b,{r:85,tag:v=>/droite.*gauche/.test([v,b].sort().join())?'gauche-droite':'erreur'});
  const noms=async()=>{const z=P3.map(o=>G.sp(R(-88,-28,176,56,20,o.v===b?'#8effa8':'#fff')+T({gauche:'à gauche',droite:'à droite',derriere:'derrière',gauche2:'à gauche',droite2:'à droite',dessus:'au-dessus',dessous:'en dessous'}[o.v]||o.v,0,3,36),o.sp.x+(/dess/.test(o.v)?170:0),o.sp.y+(/dess/.test(o.v)?0:o.v==='derriere'?-110:o.v==='sur'?-85:115),.2));z.forEach(s=>s.va({s:1},180,'back'));dire('pos_'+b);await G.att(2400);z.forEach(s=>s.oter())};
  return{...c,verbe:'Le chat '+LI[b]+' !',dire:['pos_'+b],indice:async()=>{dire('pos_'+b);G.ban.bond(1.12,400);await G.att(1800)},aide:noms,montre:async()=>{await noms();await c.montre()}};
}},
{id:'motif',n:'La guirlande',v:'Et après ?',fam:'espace',but:'Continuer une suite répétitive',c:'#22315c',m:[0,1,2,3],t:6,f(G){
  G.bg(FOND.pois('#22315c','#2c3d70',7,70)+`<path d="M-600 190Q500 300 1600 190" stroke="${INK}" stroke-width="10" fill="none"/>`);
  const M=un(G.m===0?[[0,1],[0,1,2]]:G.m===1?[[0,1,2],[0,0,1],[0,1,1]]:[[0,1,2],[0,0,1],[0,1,1],[0,0,1,1],[0,1,0,2]]),f=mele(Object.keys(PLAT)),co=mele(VIVES),D=[0,1,2].map(i=>PLAT[f[i]](co[i]));
  const n=Math.max(6,M.length*2+entre(0,M.length-1)),k=Math.min(n,7),z=pas(k+1,95,905);
  for(let i=0;i<k;i++)G.sp(`<g class="flotte" style="animation-delay:${-i*.15}s"><g transform="scale(.68)">${D[M[i%M.length]]}</g></g>`,z[i],300);
  const but=G.sp(`<g class="pulse">${C(0,0,50,'#22143a')}${T('?',0,3,58,'#ffd21f')}</g>`,z[k],300),b=M[k%M.length];
  const its=mele([0,1,2]).map((v,i)=>({v,sp:G.sp(R(-84,-74,168,148,28,'#fff7e3')+`<g transform="scale(.8)">${D[v]}</g>`,250+i*250,530)}));
  const c=G.choix(its,b,{r:100,gagne:async()=>{but.html(`<g transform="scale(.72)">${D[b]}</g>`);but.bond(1.3);FX.cloche();await G.att(250)}});
  // Le bloc qui se répète est entouré.
  const bloc=async()=>{const l=[];for(let i=0;i<k;i+=M.length){const e=Math.min(i+M.length,k+1)-1,x0=z[i]-52,x1=z[e]+52;l.push(G.sp(`<rect x="${x0}" y="232" width="${x1-x0}" height="136" rx="30" fill="none" stroke="#ffd21f" stroke-width="9"/>`,0,0));FX.tic(i);await G.att(420)}await G.att(1100);l.forEach(s=>s.oter())};
  return{...c,dire:['motif'],aide:bloc,montre:async()=>{await bloc();await c.montre()}};
}},
{id:'cubes',n:'La tour de cubes',v:'Combien de cubes ?',fam:'espace',but:'Assemblages de cubes',c:'#ffe3a3',m:[0,1,2,3],t:7,f(G){
  G.bg(FOND.damier('#ffe3a3','#ffdb8c',90)+FOND.sol(455,'#7cc6a0','#93d8b3'));
  let H;const k=G.m===0?3:4;do H=[...Array(k)].map(()=>entre(1,3));while(H.reduce((a,b)=>a+b)>(G.m===0?6:10));const n=H.reduce((a,b)=>a+b),L=[];
  // Une seule rangée : aucun cube n'est caché. On dessine de droite à gauche, de bas en haut.
  for(let c=k-1;c>=0;c--)for(let h=0;h<H[c];h++)L.push(Object.assign(G.sp(SOL.cube(VIVES[c]),500+(c-(k-1)/2)*106,425-h*106,1.2),{c,h}));L.sort((a,b)=>a.c-b.c||a.h-b.h);
  const c=G.choix(rep(G,autour(n,3,{min:1}),575,{h:104}),n,{r:98});
  const co=async()=>{for(const[i,s]of L.entries()){const t=G.sp(TO(i+1,0,0,60),s.x-26,s.y+14,.2,0,G.H);t.va({s:1},130,'back');FX.tic(i);G.att(2800).then(()=>t.oter());await G.att(230)}await G.att(700)};
  return{...c,dire:['cubes'],indice:async()=>{for(const s of L){s.bond(1.12,180);FX.tic(2);await G.att(210)}await G.att(500)},aide:co,montre:async()=>{await co();await c.montre()}};
}},
// ===== Mesures, monnaie, tableaux =====
{id:'balance',n:'La balance',v:'Le plus lourd !',fam:'mesures',but:'Comparer des masses',c:'#a9d8ff',m:[0,1,2,3],t:6,f(G){
  G.bg(FOND.bandes('#a9d8ff','#b8e0ff',100,0)+FOND.sol(480,'#6d5cae','#8574c8'));
  const leg=Math.random()<.4,trois=G.m>=1&&(G.m>1||G.v>0),N=trois?3:2,co=mele(VIVES),ordre=mele([...Array(N).keys()]); // ordre[p] : poids croissant
  const cad=i=>`<g transform="scale(.8)">${SOL.cube(co[i])}<path d="M-30 -32H-14V56H-30Z" fill="#fff" stroke="${INK}" stroke-width="4"/></g>`,P4=ordre.map((o,i)=>i),poids=i=>ordre[i],B=[];
  const bal=(x,a,b,s)=>{const f=G.sp(`<path d="M0 0V170M-70 172H70" stroke="${INK}" stroke-width="18" stroke-linecap="round"/>`,x,300,s),fl=G.sp(`<path d="M-150 0H150" stroke="#e8385a" stroke-width="16" stroke-linecap="round"/>${C(0,0,15,'#ffd21f')}`,x,300,s);const pl=[a,b].map((i,k)=>G.sp(`<path d="M-74 0Q0 34 74 0Z" fill="#ffd21f" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><g transform="translate(0 -46)">${cad(i)}</g>`,x+(k?150:-150)*s,300,s));void f;B.push({fl,pl,x,s,sens:poids(b)>poids(a)?1:-1})};
  if(trois){const[p,q,r]=[0,1,2].map(w=>ordre.indexOf(w));bal(265,...mele([p,q]),.95);bal(735,...mele([q,r]),.95)}else bal(500,0,1,1.45);
  let t=0;const its=mele(P4).map((i,z)=>({v:i,sp:G.sp(R(-95,-74,190,148,28,'#fff7e3')+cad(i),trois?250+z*250:350+z*300,570)}));
  const b=ordre.indexOf(leg?0:N-1),c=G.choix(its,b,{r:105,tag:()=>'lourd-léger'});
  return{...c,verbe:leg?'Le plus léger !':'Le plus lourd !',dire:[leg?'leger':'lourd'],
    tick(dt){t+=dt;for(const o of B){const a=o.sens*13*(1-Math.exp(-3*t)*Math.cos(7*t));o.fl.set({r:a});o.pl.forEach((p,k)=>p.set({x:o.x+(k?1:-1)*150*o.s*Math.cos(a*TAU/360),y:300+(k?1:-1)*150*o.s*Math.sin(a*TAU/360)}))}},
    // Une flèche vers le côté qui descend. À l'enfant de dire ce que ça veut dire.
    indice:async()=>{const l=[];for(const o of B){const p=o.pl[o.sens>0?1:0];l.push(G.sp(`<path d="M0 -46V34M-30 6L0 40L30 6" stroke="#e8385a" stroke-width="18" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,p.x,p.y-150*o.s,.9));FX.tic(2);await G.att(500)}await G.att(1500);l.forEach(s=>s.oter())},aide:async()=>{const l=[];for(const o of B){const bas=o.pl[o.sens>0?1:0],haut=o.pl[o.sens>0?0:1];l.push(G.sp(`<path d="M0 -46V34M-30 6L0 40L30 6" stroke="#e8385a" stroke-width="18" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,bas.x,bas.y-150*o.s,.9),G.sp(TO('lourd',0,0,44),bas.x,bas.y+52),G.sp(TO('léger',0,0,44),haut.x,haut.y+52));FX.tic(2);await G.att(800)}await G.att(1300);l.forEach(s=>s.oter())},montre:async()=>{t=9;await c.montre()}};
}},
{id:'trait',n:'Trace le trait',v:'Trace !',fam:'mesures',but:'Tracer un segment en centimètres',c:'#fff3c9',m:[1,2,3],t:7,f(G){
  G.bg(FOND.uni('#fffdf2')+[...Array(50)].map((_,i)=>`<path d="M${-900+i*56} ${B0}V2000M${B0} ${-700+i*56}H3000" stroke="#cfe4f5" stroke-width="4"/>`).join(''));
  // La règle s'allonge avec le niveau : 10 cm, puis parfois 15 ou 20, puis toujours 15 ou 20. Une longue règle demande un trait qui en a besoin. TM.regle : règle imposée, pour les tests.
  const L=TM.regle||(G.demo||G.m<2?10:un(G.m===2?[10,15,20]:[15,20])),lg=L>10,n=L===10?entre(3,9):L===15?entre(8,14):entre(11,19),x0=lg?90:100,u=lg?870/L:84,Y=300;G.sp(pancarte(260,110,'#ffd21f')+T(n+' cm',0,4,76),500,175);
  // Sur une longue règle, les traits de 0, 5, 10, 15 et 20 sont plus longs et leurs nombres plus gros, comme sur une vraie.
  G.sp(R(-30,0,L*u+60,130,14,'#ffe28a')+[...Array(L+1)].map((_,i)=>`<path d="M${i*u} 0V${lg&&i%5?30:38}" stroke="${INK}" stroke-width="${lg&&i%5?5:6}"/>${T(i,i*u,72,!lg?44:i%5?L===20?27:34:L===20?34:44)}${i<L?`<path d="M${i*u+u/2} 0V22" stroke="${INK}" stroke-width="3"/>`:''}`).join('')+T('cm',L*u-42,108,26),x0,Y+24);
  G.sp(`<g class="pulse">${C(0,0,17,'#e8385a')}</g>`,x0,Y);const tr=G.sp('',0,0),et=G.sp('',0,0);let k=0,tient=false;
  const des=(q,c='#2f6fe0')=>tr.html(q?`<path d="M${x0} ${Y}H${x0+q*u}" stroke="${c}" stroke-width="15" stroke-linecap="round"/>${lg?`<path d="M${x0+q*u} ${Y}V${Y+(q%5?52:60)}" stroke="${c}" stroke-width="7" stroke-linecap="round"/>`:''}${C(x0+q*u,Y,15,c)}`:'');
  // Les centimètres d'une longue règle sont serrés : le trait ne change de graduation que si le doigt la dépasse nettement, pour ne pas bouger quand on le lève.
  const mv=x=>{const z=(x-x0)/u,q=Math.max(0,Math.min(L,Math.round(z)));if(q!==k&&(!lg||Math.abs(z-k)>.68)){k=q;FX.tic(q);des(q)}};
  const tn=lg?Math.min(54,u*.66):54,pas=ms=>Math.min(ms,1700/n);
  return{b:L===20?4:L===15?3.5:3,t:L===20?9:L===15?8:7,verbe:'Trace '+n+' cm !',dire:['trait','n'+n],bas:(x,y)=>{if(Math.hypot(x-x0,y-Y)<110){tient=true;k=0}},bouge:x=>{if(tient)mv(x)},
    haut(){if(!tient)return;tient=false;if(!k)return;if(k===n){G.vif=false;FX.cloche();G.att(250).then(()=>G.juste({x:x0+n*u,y:Y}))}else{des(k,'#e8385a');const m=k;G.att(500).then(()=>{if(k===m&&!tient)des(0)});G.faux('erreur')}},
    next:()=>({de:[x0,Y],a:[x0+n*u,Y]}),// On compte les espaces, à partir de 0.
    indice:async()=>{const l=[G.halo({x:x0,y:Y},30)];for(let i=1;i<=Math.min(2,n-1);i++){await G.att(400);l.push(G.sp(TO(i,0,0,tn),x0+(i-.5)*u,Y-44));FX.tic(i)}await G.att(1500);l.forEach(s=>s.oter())},aide:async()=>{const l=[];for(let i=1;i<=n;i++){l.push(G.sp(TO(i,0,0,tn),x0+(i-.5)*u,Y-44));FX.tic(i);await G.att(pas(200))}await G.att(700);l.forEach(s=>s.oter())},montre:async()=>{for(let i=1;i<=n;i++){des(i,'#2bb84f');FX.tic(i);await G.att(pas(130))}await G.att(400)}};
}},
{id:'bourse',n:'Les bourses',v:'Le plus d’argent !',fam:'mesures',but:'Comparer des sommes d’argent',c:'#5a3a86',m:[0,1,2,3],t:7,f(G){
  G.bg(FOND.rayons('#5a3a86','#674596',500,360));const val={b:10,p:1,c:5,v:20},DE={b:billet,p:piece,c:billet5,v:billet20};
  // Le piège : beaucoup de pièces ne valent pas forcément plus que peu de billets.
  const tir=()=>G.m===0?[['b',Math.random()<.5?1:0],['p',entre(1,6)]]:G.m===3?[['v',al(2)],['b',entre(0,2)],['c',al(2)],['p',entre(0,4)]]:[['b',entre(0,3)],['p',entre(1,8)]];
  let A,B,g=0;const som=L=>L.reduce((s,[k,n])=>s+val[k]*n,0),nb2=L=>L.reduce((s,[,n])=>s+n,0);do{A=tir();B=tir()}while(g++<300&&(som(A)===som(B)||!som(A)||!som(B)||(som(A)>som(B))===(nb2(A)>nb2(B))));
  if(som(A)===som(B)){A=[['b',1],['p',1]];B=[['p',5]]}
  const its=[A,B].map((L,i)=>{const s=G.sp(`<path d="M-120 -170Q0 -130 120 -170L92 -118Q230 40 190 150Q170 214 0 214T-190 150Q-230 40 -92 -118Z" fill="${['#ffb35c','#8fd3f4'][i]}" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/><path d="M-98 -120Q0 -92 98 -120" stroke="#e8385a" stroke-width="20" fill="none" stroke-linecap="round"/>`,270+i*460,380,1.05);s.pcs=[];
    const gros=L.filter(([k])=>k!=='p').flatMap(([k,n])=>Array(n).fill(k)),pe=L.find(([k])=>k==='p')[1],lg=Math.ceil(gros.length/2),lp=Math.ceil(pe/4),h=lg*74+lp*56;let y=58-h/2+(lg?34:26);
    gros.forEach((k,j)=>s.pcs.push(Object.assign(G.sp(DE[k](),gros.length%2&&j===gros.length-1?0:(j%2?66:-66),y+Math.floor(j/2)*74,k==='v'?.9:1,0,s.dans),{val:val[k]})));y+=lg*74-(lg?8:0);
    for(let j=0;j<pe;j++)s.pcs.push(Object.assign(G.sp(piece(),((j%4)-(Math.min(4,pe-Math.floor(j/4)*4)-1)/2)*56,y+Math.floor(j/4)*56,1,0,s.dans),{val:1}));return{v:i,sp:s}});
  const b=som(A)>som(B)?0:1,c=G.choix(its,b,{r:200,tag:()=>'nombre de pièces'});
  const co=async()=>{const l=[];for(const o of its){let t=0;const lab=G.sp('',o.sp.x,150,1,0,G.H);l.push(lab);for(const q of o.sp.pcs){t+=q.val;q.bond(1.25,150);lab.html(TO(t+' €',0,0,82,'#ffd21f'));FX.tic(Math.min(20,t));await G.att(q.val>1?380:170)}await G.att(250)}await G.att(900);l.forEach(s=>s.oter())};
  return{...c,dire:['bourse'],indice:async()=>{const l=[];for(const o of its)for(const q of o.sp.pcs){l.push(G.sp(TO(q.val,0,0,q.val>1?46:34),o.sp.x+q.x*o.sp.sx,o.sp.y+q.y*o.sp.sy));FX.tic(q.val);await G.att(90)}await G.att(1900);l.forEach(s=>s.oter())},aide:co,montre:async()=>{await co();c.montre();await G.att(700)}};
}},
{id:'rendu',n:'Rends la monnaie',v:'Rends la monnaie !',fam:'mesures',but:'Rendre la monnaie sur 10, 20, 50 et 100 €',c:'#ffd27a',m:[1,2,3],t:9,f(G){
  G.bg(FOND.bandes('#ffd27a','#ffcb66',90,45)+FOND.sol(430,'#7a4a9a','#955fb8'));
  const p=entre(G.facile?4:2,9),r=10-p,dz=G.m===1?0:G.m===2?un([0,10,10]):un([0,10,40,40,90]),tot=dz+10;G.sp(monstre('#4fc64f','#b9f29a')+gueule(.3),170,270,.9);const jo=G.sp(`<g transform="scale(1.6)">${un([OBJETS.boule[1],OBJETS.cube[1],OBJETS.cone[0]]).replace(/^/,'')}</g>`,470,260,.72);
  G.sp(pancarte(170,90,'#ffd21f')+T(dz+p+' €',0,4,64),470,390,1,-4);void jo;G.sp(T('Il donne',0,-78,36,INK,'class="cri"')+`<g transform="scale(1.5)">${tot===20?billet20():tot===10?billet():grosBillet(tot)}</g>`,790,235);
  let n=0,l=[];const ok=G.bouton(785,545,1.2),lab=G.sp('',790,360);const pc=[...Array(9)].map((_,i)=>G.sp(piece(),85+(i%5)*108+(i>4?54:0),502+Math.floor(i/5)*86,1.35));
  const place=()=>{n=l.length;ok.set({o:n?1:.45});l.forEach((s,i)=>s.va({x:390-(i+1)*22,y:430-(i+1)*6,s:.9},200));lab.html(n&&G.facile?TO(dz+p+n+' €',0,0,74,'#fff'):'')};
  const vide=()=>{l.forEach(s=>s.va({x:s.x0,y:s.y0,s:1.35},250));l=[];place()};
  // On avance depuis le prix : 7, puis 8, 9, 10. C'est l'enfant qui dit quand le compte est bon ; toucher une pièce posée la reprend.
  pc.forEach(s=>{s.x0=s.x;s.y0=s.y;s.w=30;s.tap=()=>{if(l.includes(s)){l=l.filter(q=>q!==s);s.va({x:s.x0,y:s.y0,s:1.35},200);FX.retire()}else{l.push(s);s.devant();FX.piece()}place();lab.bond(1.2,150)}});
  ok.tap=()=>{if(!n){ok.non();return}ok.bond(1.06,120);if(n===r){G.vif=false;lab.html(TO(tot+' €',0,0,84,'#8effa8'));FX.cloche();G.att(300).then(()=>G.juste({x:330,y:400}))}else G.faux(n>r?'trop':'pas assez',ok)};place();
  return{dire:['rendu'],next:()=>{const s=n<r?pc.find(s=>!l.includes(s)):ok;return s?{x:s.x,y:s.y,sp:s,vite:true}:null},indice:()=>G.suite([dz+p+' €',tot+' €'],'+ ?'),aide:async()=>{if(!G.demo)await G.att(300);const t=G.sp('',500,330,1,0,G.H);for(let i=p;i<=10;i++){t.html(TO(dz+i+' €',0,0,130,i===10?'#8effa8':'#fff'));t.bond(1.15,120);FX.tic(i);await G.att(i===p?700:330)}await G.att(600);t.oter()},
    montre:async()=>{vide();for(let i=0;i<r;i++){l.push(pc[i]);place();lab.html(TO(dz+p+n+' €',0,0,74));FX.tic(p+n);await G.att(260)}await G.att(500)}};
}},
{id:'tableau',n:'Le tableau',v:'La case vide !',fam:'mesures',but:'Lire un tableau à double entrée',c:'#6fc3a2',m:[0,1,2,3],t:7,f(G){
  G.bg(FOND.pois('#6fc3a2','#7bcdad',16,90));const K=3,L=G.m===0?2:3,f=mele(Object.keys(PLAT)).slice(0,L),co=mele(VIVES).slice(0,K),zx=150,zy=L===2?150:122,X=70,Y=130,z=[...Array(L*K).keys()],q=un(z),lb=Math.floor(q/K),cb=q%K;
  const mini=(a,b,s)=>`<g transform="scale(${s})">${PLAT[a](b)}</g>`,cx=c=>X+(c+1.5)*zx,cy=l=>Y+(l+1.5)*zy-((zy-122)*.0);
  for(let c=0;c<K;c++)G.sp(R(-zx/2+4,-zy/2+4,zx-8,zy-8,12,'#ffe9b0',INK,4)+C(0,0,34,co[c],INK,5),cx(c),Y+zy/2);
  for(let l=0;l<L;l++)G.sp(R(-zx/2+4,-zy/2+4,zx-8,zy-8,12,'#ffe9b0',INK,4)+mini(f[l],'#fff',.62),X+zx/2,cy(l));
  let but;for(const i of z){const l=Math.floor(i/K),c=i%K;const vid=i!==q&&G.v>=1&&Math.random()<.35;const s=G.sp(R(-zx/2+4,-zy/2+4,zx-8,zy-8,12,'#fff',INK,4)+(i===q?`<g class="pulse">${T('?',0,3,70)}</g>`:vid?'':mini(f[l],co[c],.62)),cx(c),cy(l));if(i===q)but=s}
  const op=mele([[lb,cb],[lb,(cb+1)%K],[(lb+1)%L,cb]]),its=op.map(([l,c],i)=>({v:l*K+c,sp:G.sp(R(-88,-68,176,136,26,'#fff7e3')+mini(f[l],co[c],.75),840,215+i*160)}));
  const c=G.choix(its,q,{r:100,tag:()=>'ligne-colonne',gagne:async()=>{but.html(R(-zx/2+4,-zy/2+4,zx-8,zy-8,12,'#d9ffe0',INK,4)+mini(f[lb],co[cb],.62));but.bond(1.15);FX.cloche();await G.att(250)}});
  const li=async()=>{const a=G.sp(`<rect x="${X+2}" y="${cy(lb)-zy/2+2}" width="${zx*(K+1)-4}" height="${zy-4}" rx="14" fill="#ffd21f55" stroke="#e8385a" stroke-width="9"/>`,0,0);FX.tic(2);await G.att(800);const b=G.sp(`<rect x="${cx(cb)-zx/2+2}" y="${Y+2}" width="${zx-4}" height="${zy*(L+1)-4}" rx="14" fill="#ffd21f55" stroke="#e8385a" stroke-width="9"/>`,0,0);FX.tic(6);await G.att(1300);a.oter();b.oter()};
  return{...c,dire:['tableau'],aide:li,montre:async()=>{await li();await c.montre()}};
}},
{id:'graphique',n:'Les barres',v:'Combien ?',fam:'mesures',but:'Lire un diagramme en barres',c:'#cfd8ff',m:[1,2,3],t:7,f(G){
  G.bg(FOND.uni('#cfd8ff')+FOND.pois('#cfd8ff','#c3cdfb',14,80));const ic=mele([OBJ.pomme,OBJ.etoile,OBJ.poussin,OBJ.biscuit,OBJ.poisson]).slice(0,4),H=mele([1,2,3,4,5,6,7,8]).slice(0,4),q=al(4),u=46,Y0=540,X=130;
  G.sp(R(0,0,500,430,16,'#fff',INK,5)+[...Array(9)].map((_,i)=>`<path d="M0 ${405-i*u}H500" stroke="#9aa4d8" stroke-width="3"/>`).join(''),X,Y0-405);for(let i=0;i<=8;i++)G.sp(T(i,0,2,34),X-32,Y0-i*u);
  const ba=H.map((h,i)=>{const s=G.sp(R(-42,-h*u,84,h*u,6,VIVES[i],INK,5),X+72+i*118,Y0);G.sp(`<g transform="scale(.85)">${ic[i]}</g>`,X+72+i*118,Y0+44);s.set({sy:.05});s.va({sy:1},400+i*80,'back');return s});
  G.sp(pancarte(230,120,'#ffd21f')+T('?',58,4,84)+`<g transform="translate(-42 6) scale(1.3)">${ic[q]}</g>`,810,190);
  const n=H[q],c=G.choix(autour(n,3,{min:1,max:9,plus:[H[(q+1)%4]]}).map((v,i)=>({v,sp:G.sp(R(-94,-48,188,96,28,'#fff')+T(v,0,4,70),810,320+i*112)})),n,{r:98});
  const co=async()=>{const l=[];ba.forEach((s,i)=>s.set({o:i===q?1:.25}));for(let i=1;i<=n;i++){l.push(G.sp(TO(i,0,0,42),X+72+q*118,Y0-(i-.5)*u));FX.tic(i);await G.att(230)}l.push(G.sp(`<path d="M${X} ${Y0-n*u}H${X+72+q*118}" stroke="#e8385a" stroke-width="9" stroke-dasharray="16 10"/>`,0,0));await G.att(1200);l.forEach(s=>s.oter());ba.forEach(s=>s.set({o:1}))};
  return{...c,dire:['graph'],indice:async()=>{ba.forEach((s,i)=>s.set({o:i===q?1:.2}));ba[q].bond(1.05,400);FX.tic(3);await G.att(2200);ba.forEach(s=>s.set({o:1}))},aide:co,montre:async()=>{await co();await c.montre()}};
}},
// ===== Nombres et calcul, fin du programme =====
{id:'mots',n:'Le parchemin',v:'Lis le nombre !',fam:'nombres',but:'Nombres écrits en lettres',c:'#8a5a34',m:[0,1,2,3],t:8,f(G){
  G.bg(FOND.bandes('#8a5a34','#94633b',70,90));const n=G.m===0?entre(1,10):nb(G.m),m=motsN(n);
  if(G.v>=1&&Math.random()<.4){ // le nombre en chiffres, à retrouver en lettres
    G.sp(pancarte(300,190,'#ffd21f')+T(n,0,6,150),250,350);const op=autour(n,3,{min:1,plus:[n>=70?n-10:null]}),c=G.choix(op.map((v,i)=>{const w=motsN(v);return{v,sp:G.sp(R(-245,-62,490,124,22,'#ffefc4')+T(w,0,2,w.length>18?44:w.length>13?52:62),705,190+i*155)}}),n,{r:120,tag:tagInv(n)});
    return{...c,inv:G.m&&n,verbe:'Trouve le mot !',dire:['mots2'],aide:async()=>{dire('n'+n);if(G.m)await G.panneau(n,500,365);else await G.att(1300)},montre:async()=>{dire('n'+n);await c.montre();await G.att(700)}}}
  G.sp(`<path d="M-400 -90H400V90H-400Z" fill="#ffefc4" stroke="${INK}" stroke-width="7"/>${[-400,400].map(x=>R(x-28,-116,56,232,26,'#e6c98a')).join('')}`+T(m,0,4,m.length>18?66:m.length>12?82:100),500,265);
  const h=G.sp(`${R(-40,-36,80,72,22,'#ffd21f')}<path d="M-20 -9V9H-9L6 22V-22L-9 -9ZM15 -11Q24 0 15 11" fill="${INK}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`,890,415);h.w=40;h.tap=()=>dire('n'+n);
  const c=G.choix(rep(G,autour(n,3,{min:1,plus:[n>=70?n-10:null]}),550,{w:200,h:124,z:84}),n,{r:108,tag:tagInv(n)});
  return{...c,inv:G.m&&n,dire:['mots'],indice:async()=>{h.bond(1.2,300);dire('n'+n);await G.att(1800)},aide:async()=>{dire('n'+n);if(G.m)await G.panneau(n,500,365);else await G.att(1300)},montre:async()=>{dire('n'+n);await c.montre();await G.att(700)}};
}},
{id:'droite',n:'La piste',v:'Place le nombre !',fam:'nombres',but:'Placer un nombre sur une ligne graduée',c:'#7fc7ff',m:[0,1,2,3],t:7,f(G){
  G.bg(FOND.ciel()+FOND.sol(455,'#4fc64f','#7ee07a'));const cent=G.m===3&&Math.random()<.4,a=G.m===0||cent?0:entre(1,Math.floor(maxi(G.m)/10))*10,p=cent?10:1,k=un(G.v?[1,2,3,4,6,7,8,9]:[1,2,4,6,8,9]),n=a+k*p,u=84,X=80;
  G.sp(`<path d="M${X-40} 455H${X+10*u+40}" stroke="${INK}" stroke-width="14" stroke-linecap="round"/>`+[...Array(11)].map((_,i)=>`<path d="M${X+i*u} ${i%5?435:425}V${i%5?475:485}" stroke="${INK}" stroke-width="${i%5?7:10}" stroke-linecap="round"/>`).join('')+[0,5,10].map(i=>T(a+i*p,X+i*u,532,52)).join(''),0,0);
  const av=G.sp(`<path d="M-90 -40Q0 -150 90 -40Z" fill="#ff5f8f" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><path d="M-86 -40L-30 26M86 -40L30 26M0 -40V26" stroke="${INK}" stroke-width="4"/>`+R(-56,20,112,84,20,'#fff')+T(n,0,64,62),500,230);
  let t=0,fini=false;const pose=async i=>{fini=true;await av.va({x:X+i*u,y:348},260,'in');FX.pose(4)};
  return{verbe:'Place '+n+' !',dire:['ou','n'+n],tick(dt){t+=dt;if(!fini)av.set({x:500+Math.sin(t*1.1)*60,y:230+Math.sin(t*2.3)*10})},
    bas(x,y){if(fini||y<300)return;const i=Math.max(0,Math.min(10,Math.round((x-X)/u)));if(i===k){G.vif=false;pose(i).then(()=>G.att(200)).then(()=>G.juste(av))}else{
      // On montre quel nombre a été touché.
      const z=G.sp(R(-46,-34,92,68,18,'#ffb3b3')+T(a+i*p,0,3,46),X+i*u,390,.2);z.va({s:1},150,'back');G.att(1500).then(()=>z.oter());G.faux('erreur')}},
    next:()=>fini?null:{x:X+k*u,y:470},// Ce que vaut un pas entre deux traits.
    indice:async()=>{const l=[0,5].map(i=>G.sp(`<path d="M${-u/2} 22Q0 -34 ${u/2} 22" fill="none" stroke="#e8385a" stroke-width="9" stroke-linecap="round"/>`+TO('+'+p,0,-34,46,'#ffd21f'),X+(i+.5)*u,400));FX.tic(3);await G.att(2200);l.forEach(s=>s.oter())},aide:async()=>{const l=[];const s0=k>5?5:0;for(let i=s0;i<=k;i++){l.push(G.sp(TO(a+i*p,0,0,46,i===k?'#ffd21f':'#fff'),X+i*u,400));FX.tic(i);await G.att(280)}await G.att(800);l.forEach(s=>s.oter())},montre:async()=>{await pose(k);await G.att(500)}};
}},
{id:'moins',n:'Les boules de neige',v:'Combien ?',fam:'calcul',but:'Soustractions',plus:true,c:'#bfe6ff',m:[0,1,2,3],t:8,f(G){
  G.bg(FOND.pois('#8fc7ef','#a5d5f6',9,80)+FOND.collines(430,'#e6f4ff')+FOND.collines(600,'#fff'));let a,b;const z=tir(G);
  if(G.op==='vingt')[a,b]=moins20(G);else if(G.m===0||G.m===1&&z<.1){a=entre(4,10);b=entre(1,Math.min(5,a-1))}else if(z<.38){a=entre(11,18);b=entre(Math.max(2,a-10),9)}else if(z<.5){a=nb(G.m);b=a%10===1?1:un([1,2])}else if(G.m===1||z<.75){a=nb(G.m,21);b=G.m===1?10:entre(1,Math.floor((a-1)/10))*10}else if(z<.84||G.op==='doux'){a=entre(3,G.m===3?10:6)*10;b=entre(1,a/10-1)*10}else{a=entre(2,G.m===3?9:6)*10;b=entre(1,9)}
  const r=a-b;G.sp(C(0,120,120,'#fff')+C(0,-46,78,'#fff')+oeil(-24,-60,10,2,2)+oeil(24,-60,10,2,2)+`<path d="M0 -44L64 -30L0 -24Z" fill="#ff8a1f" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><path d="M-60 -104H60M-40 -106V-170H40V-106" fill="${INK}" stroke="${INK}" stroke-width="12" stroke-linejoin="round"/>`,170,350);
  G.sp(pancarte(560,170)+T(a,-150,4,112)+T('−',0,0,100,'#e8385a')+T(b,150,4,112),620,215);
  const its=autour(r,3,{min:0,plus:[a+b<100?a+b:null,b===10?a-1:null]}).map((v,i)=>({v,sp:G.sp(C(0,0,82,'#fff')+`<path d="M-54 30Q-20 62 24 58" stroke="#a9cbe6" stroke-width="9" fill="none" stroke-linecap="round"/>`+T(v,0,4,80),400+i*215,500)}));
  const c=G.choix(its,r,{r:92,tag:v=>v===a+b?'a ajouté':'erreur',gagne:async it=>{FX.whoosh();await it.sp.va({x:170,y:300,s:.5},220);FX.pop();it.sp.va({s:1.4,o:0},150)}});
  // On part de a, puis on barre ou on retire b.
  const mo=async()=>{const f=G.sp(pancarte(720,380,'#fff'),560,390,.2);f.va({s:1},180,'back');const l=[f,G.sp(T(a+' − '+b,0,0,58),330,245)];await G.att(200);
    if(a<=20){const gd=a>10,t=G.tas(bille(gd?27:34),a,560,390,{pas:gd?64:92,col:gd?10:5});l.push(...t);await G.att(500);for(let i=a-1;i>=r;i--){l.push(G.sp(`<path d="M-34 -34L34 34M34 -34L-34 34" stroke="#e8385a" stroke-width="13" stroke-linecap="round"/>`,t[i].x,t[i].y));t[i].set({o:.35});FX.retire();await G.att(280)}for(let i=0;i<r;i++){l.push(G.sp(TO(i+1,0,0,50),t[i].x,t[i].y));FX.tic(i);await G.att(200)}}
    else if(a%10===0&&b<10){const q=G.cadre(G.quantite(a-10,430,390,{ordre:'du'}),300,240,1);l.push(q);for(let i=0;i<10;i++){const s=G.sp(cube(38),690+(i%5)*44,365+Math.floor(i/5)*48);l.push(s);if(i>=10-b)G.att(700).then(()=>{s.set({o:.3});l.push(G.sp(`<path d="M-15 -15L15 15M15 -15L-15 15" stroke="#e8385a" stroke-width="8"/>`,s.x,s.y))})}await G.att(1800)}
    else{const q=G.cadre(G.quantite(a,560,390,{ordre:'du'}),560,260,1);l.push(q);await G.att(600);const e=b>=10?q.big.slice(-b/10):q.pet.length>=b?q.pet.slice(-b):[...q.pet,...q.big.slice(-1)];for(const s of e){s.va({o:.15,y:s.y-22},260);FX.retire();await G.att(300)}await G.att(500)}
    l.push(G.sp(TO(r,0,0,110,'#ffd21f'),850,540));await G.att(1000);l.forEach(s=>s.oter())};
  return{...c,dire:['moins'],indice:()=>G.calcul(a,'−',b),aide:mo,montre:async()=>{await mo();await c.montre()}};
}},
{id:'colonnes',n:'L’addition posée',v:'Pose l’addition !',fam:'calcul',but:'Addition en colonnes, deux ou trois nombres',plus:true,c:'#2f5d50',m:[2,3],t:12,f(G){
  G.bg(plein('#2f5d50')+FOND.bandes('#2f5d50','#336457',160,25));const ret=G.v>=1&&Math.random()<(G.m===3?.5:.25),trois=G.v>=1&&Math.random()<.3;let L;
  // 45 + 37, mais aussi 52 + 6 et 28 + 8 + 56 : les unités sous les unités.
  do{L=[nb(2,12,trois?38:G.m===3?69:49),Math.random()<.25?entre(2,9):nb(2,11,trois?29:G.m===3?39:29)];if(trois)L.splice(1,0,Math.random()<.5?entre(2,9):nb(2,11,25))}while(L.some(x=>x%10===0)||L.reduce((a,b)=>a+b)>99||(L.reduce((a,b)=>a+b%10,0)>9)!==ret||L.reduce((a,b)=>a+b%10,0)>19);
  const s=L.reduce((a,b)=>a+b),ch=[s%10,Math.floor(s/10)],X=[600,420],T2=(v,x,y,c='#fff',z=trois?88:112)=>G.sp(T(v,0,4,z,c),x,y),Y=trois?[198,274,350]:[220,330];
  [[cube(),600],[barre(),420]].forEach(([m,x],i)=>G.sp(`<g transform="${i?'rotate(90) scale(.4)':'scale(1.4)'}">${m}</g>`,x,130));
  L.forEach((n,i)=>{if(n>9)T2(Math.floor(n/10),420,Y[i]);T2(n%10,600,Y[i])});T2('+',280,Y[Y.length-1],'#ffb35c');G.sp(`<path d="M250 402H700" stroke="#fff" stroke-width="10" stroke-linecap="round"/>`,0,0);
  X.forEach(x=>G.sp(R(-62,-58,124,116,20,'#fff2','#fff',5),x,470));const hal=G.sp(`<rect x="-86" y="-280" width="172" height="430" rx="30" fill="none" stroke="#ffd21f" stroke-width="9" stroke-dasharray="22 14"/>`,600,390);let e=0,its=[];
  const etape=()=>{its.forEach(o=>o.sp.oter());const b=ch[e];its=autour(b,3,{min:0,max:9,plus:[e&&ret?b-1:null]}).map((v,i)=>({v,sp:G.sp(R(-62,-62,124,124,26,'#ffd21f')+T(v,0,4,90),860,190+i*160)}));
    its.forEach(o=>{o.sp.w=66;o.sp.tap=()=>{if(o.v!==ch[e]){o.sp.tap=null;o.sp.va({o:.28},200);G.faux(e&&ret&&o.v===ch[1]-1?'retenue oubliée':'erreur',o.sp);return}its.forEach(q=>q.sp.tap=null);const x=X[e];o.sp.va({x,y:470,s:.9},200);its=its.filter(q=>q!==o);FX.pose(e*4+2);
      if(e===0&&ret){const r=G.sp(T('1',0,0,54,'#ffd21f'),600,470);r.va({x:345,y:150},350)}
      if(++e===2){G.vif=false;hal.oter();G.att(300).then(()=>G.juste({x:510,y:470}))}else{hal.va({x:X[e]},220);etape()}}})};etape();
  return{dire:['colonnes'],next:()=>{const o=its.find(o=>o.v===ch[e]);return o&&e<2?{x:o.sp.x,y:o.sp.y,sp:o.sp}:null},
    indice:async()=>{const l=[G.sp(pancarte(230,470,'#fff'),130,390)],ob=e?`<g transform="rotate(90) scale(.62)">${barre()}</g>`:cube(36),tot=L.reduce((a,b)=>a+(e?Math.floor(b/10):b%10),0)+(e&&ret?1:0);for(let i=0;i<tot;i++){l.push(G.sp(ob,e?130:80+(i%3)*50,e?205+i*42:215+Math.floor(i/3)*56));FX.tic(2);await G.att(110)}await G.att(2000);l.forEach(s=>s.oter())},aide:async()=>{const l=[G.sp(pancarte(230,470,'#fff'),130,390)],tot=L.reduce((a,b)=>a+(e?Math.floor(b/10):b%10),0)+(e&&ret?1:0),ob=e?`<g transform="rotate(90) scale(.62)">${barre()}</g>`:cube(36);let n=0;for(let i=0;i<tot;i++){const x=e?130:80+(i%3)*50,y=e?205+i*42:215+Math.floor(i/3)*56;l.push(G.sp(ob,x,y),G.sp(TO(++n,0,0,34),x,y));FX.tic(i);await G.att(170)}await G.att(1000);l.forEach(s=>s.oter())},
    montre:async()=>{its.forEach(o=>o.sp.va({o:.2},150));for(;e<2;e++){hal.set({x:X[e]});T2(ch[e],X[e],470,'#8effa8',112);FX.tic(4+e*4);await G.att(600)}}};
}},
{id:'memepart',n:'Le partage',v:'La même part !',fam:'problemes',but:'Partager en parts égales : trouver la part de chacun',c:'#ffc4d6',m:[1,2,3],t:10,f(G){
  G.bg(FOND.damier('#ffc4d6','#ffb8cd',90)+FOND.sol(590,'#e6789a','#f090ae'));
  // L'enfant prépare une seule assiette, la jaune. « C'est bon ! » sert la même à tous les autres : une part trop grande laisse un monstre sans biscuit,
  // une part trop petite laisse des biscuits sur le plateau. Remplir jusqu'au bout ne fait donc jamais gagner, et rien n'affiche la part cherchée.
  // La première fois, aux vitesses calmes : deux monstres seulement.
  const deja=G.facile?P.sk.memepart?.n||0:9,k=G.demo||G.m===1||!deja?2:G.m===3&&Math.random()<.6?3:entre(2,3),q=G.demo?3:G.m===1?entre(2,5):G.m===2?entre(2,k>2?4:6):entre(3,k>2?5:6),n=k*q;
  const xs=pas(k,k===2?280:190,k===2?720:810),X0=360,VT=[1,.85,.65,.5][G.v];
  // Sept par rangée : jamais la part cherchée, pour qu'une rangée ne donne pas la réponse.
  const pl=G.sp(R(-245,-78,490,156,46,'#fff')+R(-222,-58,444,116,34,'#eef2fb',INK,3),X0,178);pl.w=70;
  const corps=j=>monstre(['#8a4be0','#2fb5e8','#4fc64f'][j],['#c79bff','#a5e4ff','#b9f29a'][j]);
  const mo=xs.map((x,j)=>{const s=G.sp(corps(j)+gueule(.6),x,425,.8);s.w=100;return s});
  const as=xs.map((x,j)=>{const s=G.sp(R(-126,-42,252,84,34,j?'#fff7e3':'#ffd21f')+(j?'':R(-112,-29,224,58,24,'#fff7e3',INK,3)),x,592);s.w=44;return s});
  xs.slice(1).forEach((x,j)=>G.sp(TO('=',0,0,58,'#fff'),(x+xs[j])/2,592));
  const ok=G.bouton(796,178,1.14);
  // Chaque biscuit est soit sur le plateau, soit sur une assiette ; place() range tout d'après ces listes.
  const l=[...Array(n)].map(()=>G.sp(OBJ.biscuit,X0,178,.8)),part=xs.map(()=>[]);let pris=[...l],occ=false,calme_=0;
  const place=(ms=200)=>{calme_=0;ok.set({o:part[0].length?1:.45});pris.forEach((b,i)=>{const g=Math.ceil(n/7);b.va({x:X0+(i%7-3)*60,y:178+(Math.floor(i/7)-(g-1)/2)*(g>2?36:48),s:g>2?.62:.78,o:1},ms);b.w=26});
    part.forEach((p,j)=>{const g=Math.ceil(p.length/6);p.forEach((b,i)=>{const c=Math.min(6,p.length-Math.floor(i/6)*6);b.va({x:xs[j]+(i%6-(c-1)/2)*36,y:592+(Math.floor(i/6)-(g-1)/2)*24,s:.54},ms);b.w=20})})};
  const plus=()=>{if(occ||!pris.length)return;const b=pris.pop();part[0].push(b);b.devant();FX.pose(part[0].length*2);place();if(G.demo)dire('n'+part[0].length)},moins=()=>{if(occ||!part[0].length)return;pris.push(part[0].pop());FX.retire();place()};
  l.forEach(b=>b.tap=()=>pris.includes(b)?plus():part[0].includes(b)&&moins());pl.tap=plus;mo[0].tap=plus;as[0].tap=()=>part[0].length?moins():plus();
  mo.slice(1).forEach(m=>m.tap=()=>{if(!occ){m.non();as[0].bond(1.12,200)}});
  // Les autres reçoivent la même assiette, l'un après l'autre, tant qu'il reste des biscuits.
  const sert=async()=>{const p=part[0].length;for(let j=1;j<k;j++){for(let i=0;i<p&&pris.length;i++){const b=pris.pop();part[j].push(b);b.devant()}place(260);FX.pose(j*4);await G.att(480*VT)}};
  const rend=(ms=260)=>{for(let j=1;j<k;j++){pris.push(...part[j]);part[j]=[]}place(ms)};
  const fini=async()=>{const t=xs.map((x,j)=>{mo[j].bond(1.1);return G.sp(TO(q,0,0,84,'#8effa8'),x,330,.3)});t.forEach(s=>s.va({s:1},200,'back'));FX.croc();await G.att(450)};
  ok.tap=async()=>{if(occ)return;const p=part[0].length;if(!p){ok.non();as[0].bond(1.12,200);return}
    occ=true;G.vif=false;ok.bond(1.06,120);await sert();if(G.fini)return;
    if(p===q){await fini();G.juste({x:500,y:420});return}
    // On voit seulement ce que donne ce choix : une assiette pas pleine, ou des biscuits en trop.
    const e=[],bu=(x,y,t)=>e.push(G.sp(R(-128,-34,256,68,30,'#fff')+T(t,0,3,38,'#d3202f'),x,y,.3,0,G.H));
    if(p>q)part.forEach((c,j)=>{if(c.length<p){mo[j].html(corps(j)+`<path d="M-40 66Q0 26 40 66" stroke="${INK}" stroke-width="10" fill="none" stroke-linecap="round"/>`);mo[j].non();bu(xs[j],320,'Pas assez !')}});
    else{pris.forEach(b=>b.bond(1.25,300));bu(X0,282,'Il en reste !')}
    e.forEach(s=>s.va({s:1},200,'back'));await G.att(G.facile?1500:700);
    G.vif=true;const encore=G.faux('parts inégales');await G.att(300);e.forEach(s=>s.oter());
    mo.forEach((m,j)=>m.html(corps(j)+gueule(.6)));
    if(encore&&!G.fini){rend();occ=false}};
  place(1);
  return{verbe:'La même part pour chacun !',dire:['partage'],
    // Personne ne touche rien : l'assiette à préparer remue.
    tick(dt){if(G.facile&&!G.demo&&!occ&&(calme_+=dt)>5){calme_=0;as[0].bond(1.1,300)}},
    next:()=>{if(occ)return null;const p=part[0].length;return p<q?{x:pris.at(-1).x,y:pris.at(-1).y,sp:pris.at(-1),vite:!G.demo}:p>q?{x:as[0].x,y:as[0].y,sp:as[0],vite:true}:{x:ok.x,y:ok.y,sp:ok}},
    montre:async()=>{occ=true;rend(200);await G.att(250);while(part[0].length>q)pris.push(part[0].pop());while(part[0].length<q)part[0].push(pris.pop());place(300);await G.att(450);await sert();await fini();await G.att(500)}};
}},
{id:'du',n:'d et u',v:'Quel nombre ?',fam:'nombres',but:'« 5 d et 3 u » font 53, dans les deux sens',c:'#ff8a5c',m:[1,2,3],t:6,f(G){
  G.bg(FOND.rayons('#ff8a5c','#ff976d',500,230));let n;do n=nb(G.m);while(n%10===0||inv(n)===n);const D=Math.floor(n/10),U=n%10,ud=Math.random()<.55,im=G.v<2;
  const bl=(v,l,x,d)=>G.sp(R(-170,-130,340,260,34,'#fff7e3')+T(v,-62,im?-34:4,140)+T(l,64,im?-24:14,118,ORANGE2)+(im?`<g transform="translate(0 84)">${d?`<g transform="rotate(90) scale(.62)">${barre()}</g>`:`<g transform="scale(1.7)">${cube()}</g>`}</g>`:''),x,255,.2);
  const a=[bl(ud?U:D,ud?'u':'d',300,!ud),bl(ud?D:U,ud?'d':'u',700,ud)];a.forEach((s,i)=>s.va({s:1},240+i*120,'back'));
  const c=G.choix(rep(G,autour(n,3,{plus:[D+U>9?D+U:null]}),530,{w:200,h:128,z:88}),n,{r:108,tag:tagInv(n)});
  return{...c,inv:n,dire:['du'],indice:()=>G.places(),aide:()=>G.panneau(n,500,360,{ordre:ud?'ud':'du'}),montre:async()=>{await G.panneau(n,500,360,{ordre:'du'});await c.montre()}};
}},
{id:'pareil',n:'Les jumeaux',v:'Le même nombre !',fam:'nombres',but:'Un même nombre en barres, billes, billets, d et u',c:'#7ad0c0',m:[1,2,3],t:9,f(G){
  G.bg(FOND.damier('#7ad0c0','#6fc6b6',100));let n;do n=nb(G.m);while(n%10===0||inv(n)===n);
  const op=autour(n,3),fa=mele(['barres','sachets','euros','du','chiffres'].filter(g=>g!=='sachets'||Math.max(...op)<60)),dess=(v,g,x,y,w,h)=>{if(g==='chiffres')return G.sp(T(v,0,6,h*.72),x,y);if(g==='du'){const d=Math.floor(v/10),u=v%10,o=Math.random()<.5,z=h*.42;return G.sp(o?T(`${u} u`,-w*.25,4,z)+T(`${d} d`,w*.25,4,z):T(`${d} d`,-w*.25,4,z)+T(`${u} u`,w*.25,4,z),x,y)}return G.cadre(G.quantite(v,x,y,{genre:g,ordre:un(['du','ud'])}),w,h,1.3)};
  G.sp(pancarte(430,230,'#ffd21f'),500,220);const q=dess(n,fa[0],500,220,360,175);void q;
  const its=op.map((v,i)=>{const x=190+i*310,s=G.sp(R(-142,-118,284,236,30,'#fff'),x,500);dess(v,fa[1],x,500,236,180);return{v,sp:s}});
  // Le dessin est posé devant sa carte : on touche la carte, ou le dessin, c'est pareil.
  const c=G.choix(its,n,{r:140,tag:tagInv(n)});
  return{...c,inv:n,dire:['pareil'],bas:(x,y,s)=>{if(!s&&y>375){const o=its.find(o=>Math.abs(o.sp.x-x)<142);o?.sp.tap?.()}},indice:()=>q.repere?q.repere():fa[0]==='chiffres'?G.chiffres(n):G.places(),aide:()=>G.panneau(n,500,365,{genre:fa[0]==='sachets'||fa[0]==='euros'?fa[0]:'barres'}),montre:async()=>{const l=its.map(o=>G.sp(TO(o.v,0,0,70,o.v===n?'#8effa8':'#fff'),o.sp.x,622));await G.panneau(n,500,250);G.halo(its.find(o=>o.v===n).sp,145);await G.att(700);void l}};
}},
{id:'frise',n:'La frise à trous',v:'Complète la frise !',fam:'nombres',but:'Suite des nombres, frise à trous',c:'#b7a3ff',m:[0,1,2,3],t:10,f(G){
  G.bg(FOND.bandes('#b7a3ff','#ab96fb',60,0));const K=7,p=G.m>=2&&G.v>=1&&Math.random()<.3?10:1;
  const a=p===10?entre(1,G.m===3?30:9):G.m===0?entre(1,4):Math.max(1,entre(1,Math.floor((maxi(G.m)+1)/10))*10-entre(2,5)-(PLAF?5:0)),V=[...Array(K)].map((_,i)=>a+i*p),k=G.v===0?2:3,z=126,X=i=>122+i*z;
  if(V[K-1]>100)V.forEach((_,i)=>V[i]=100-(K-1-i)*p);
  const tr=mele([1,2,3,4,5,6]).slice(0,k).sort(),bo=V.map((v,i)=>G.sp(R(-58,-66,116,132,16,tr.includes(i)?'#22143a':v%10===0?'#ffd9a8':'#fff',INK,5)+(tr.includes(i)?'':T(v,0,4,v>99?46:58)),X(i),250));void bo;
  const ex=[],b0=V[tr[0]];for(const x of mele([inv(b0),V[tr[k-1]]+p,b0-2*p,V[K-1]+p]))if(ex.length<(G.v===0?1:2)&&x>(G.m?10:0)&&x<=(PLAF||100)&&!V.includes(x)&&!ex.includes(x))ex.push(x);
  const L=mele([...tr.map(i=>V[i]),...ex]),xs=pas(L.length,180,820),fait=new Set(),cib=v=>tr.find(i=>V[i]===v);
  const its=L.map((v,i)=>({v,sp:G.sp(R(-58,-58,116,116,18,'#ffd21f')+T(v,0,4,v>99?46:60),xs[i],510,1,entre(-6,6))}));
  its.forEach(o=>G.glisse(o.sp,()=>tr.filter(i=>!fait.has(i)).map(i=>({x:X(i),y:250,r:95,i})),({i})=>{if(o.v===V[i]){fait.add(i);o.sp.prise=null;o.ok=true;o.sp.va({x:X(i),y:250,r:0,s:1},150);FX.pose(fait.size*2);if(fait.size===k){G.vif=false;G.att(250).then(()=>G.juste({x:500,y:250}))}}else{o.sp.maison();G.faux(o.v===inv(V[i])?'inversion':'erreur')}}));
  const pro=()=>its.find(o=>!o.ok&&cib(o.v)!=null);
  return{dire:['frise'],next:()=>{const o=pro();return o?{de:[o.sp.x,o.sp.y],a:[X(cib(o.v)),250],sp:o.sp}:null},
    indice:async()=>{const l=[];for(let i=0;i<K-1;i++){l.push(G.sp(TO('+'+p,0,0,38),X(i)+z/2,345));FX.tic(i*2);await G.att(130)}await G.att(1700);l.forEach(s=>s.oter())},aide:async()=>{const l=[];for(let i=0;i<K;i++){l.push(G.sp(TO(V[i],0,0,50,tr.includes(i)?'#ffd21f':'#fff'),X(i),355));FX.tic(i*2);await G.att(260)}await G.att(1200);l.forEach(s=>s.oter())},montre:async()=>{let o;while(o=pro()){o.ok=true;o.sp.devant();FX.tic(cib(o.v)*2);await o.sp.va({x:X(cib(o.v)),y:250,r:0},300)}}};
}},
{id:'machine',n:'La machine',v:'Qu’est-ce qui sort ?',fam:'calcul',but:'+1, −1, +10, −10, doubles et moitiés',plus:true,c:'#5fa8e6',m:[0,1,2,3],t:7,f(G){
  G.bg(FOND.pois('#5fa8e6','#6fb3ec',12,70)+FOND.sol(395,'#3f5f9a','#5878b5'));
  const dz=n=>entre(2,n)*10,op=un(MACHINE[G.op]?MACHINE[G.op](dz):G.m===0?['+1','−1','double']:G.m===1?['+1','−1','+10','−10','double']:['+1','−1','+2','+9','+10','−10','+'+entre(2,G.m===3?6:3)*10,'−'+entre(2,G.m===3?5:3)*10,'double','moitié','moitié']);let a,b;const mx=maxi(G.m);
  if(op==='double'){a=G.m>1&&Math.random()<.4?entre(1,G.m===3?5:3)*10:entre(1,G.m===0?5:G.m===1?7:10);b=2*a}else if(op==='moitié'){const z=Math.random();b=z<.45?entre(2,10):z<.65?entre(1,G.m===3?5:3)*10:entre(1,G.m===3?4:3)*10+entre(1,4);a=2*b}else{const k=+op.slice(1),s=op[0]==='+'?1:-1;a=G.m===0?(s>0?entre(1,9):entre(2,10)):s>0?nb(G.m,11,Math.max(20,mx-k)):nb(G.m,Math.max(21,k+1),mx);if(k===9&&a%10===0)a+=entre(2,8);if(k===1&&G.m&&Math.random()<.5)a=s>0?Math.floor(a/10)*10+9:Math.floor(a/10)*10;if(a+s*k>100||a<2||a+s*k<0)a=s>0?19:k+7;b=a+s*k}
  const M=G.sp(R(-190,-130,380,260,40,'#e8385a')+R(-150,-80,300,150,24,'#22143a')+T(op,0,-2,op.length>3?74:110,'#ffd21f','class="cri"')+C(-140,-106,10,'#ffd21f',INK,4)+C(-110,-106,10,'#8effa8',INK,4)+R(-236,-30,60,110,10,'#8d9cc4')+R(176,-30,60,110,10,'#8d9cc4')+`<path d="M60 -130V-172M100 -130V-160" stroke="${INK}" stroke-width="18" stroke-linecap="round"/>`,500,265);
  const boite=v=>R(-62,-50,124,100,18,'#fff')+T(v,0,4,68),e=G.sp(boite(a),110,310),s=G.sp(R(-62,-50,124,100,18,'#22143a')+T('?',0,4,68,'#ffd21f'),890,310);s.cl('pulse');
  const c=G.choix(rep(G,autour(b,3,{min:0,max:100,plus:op==='double'?[a,a+(a>10?10:2)]:op==='moitié'?[a]:op==='+9'?[a+10,a+8]:[+op.slice(1)>=10?a+(op[0]==='+'?1:-1):op[0]==='+'?a-1:a+1]}),550,{w:190,h:120,z:80}),b,{r:105,tag:v=>v===a?'double oublié':v===inv(b)?'inversion':'erreur',gagne:async()=>{M.devant();e.va({x:420},260,'in');await G.att(260);FX.moteur();await M.bond(1.08,260);s.html(boite(b));FX.cloche();await G.att(220)}});
  // L'image du calcul : le double en deux rangées, les autres en barres.
  const mo=async()=>{const l=[G.sp(pancarte(720,360,'#fff'),500,370,.2)];l[0].va({s:1},180,'back');await G.att(200);
    if((op==='double'||op==='moitié')&&Math.max(a,b)>20){const h=op==='double'?a:b;l.push(G.cadre(G.quantite(h,320,340,{ordre:'du'}),290,190,1),G.cadre(G.quantite(h,680,340,{ordre:'du'}),290,190,1),G.sp(`<path d="M500 240V440" stroke="#e8385a" stroke-width="8" stroke-dasharray="18 12"/>`,0,0));FX.tic(4);await G.att(700);l.push(G.sp(TO(`${h} et ${h} : ${2*h}`,0,0,68,'#ffd21f'),500,500));await G.att(1700)}
    else if(op==='+9'){const t=Math.floor(a/10)+1;l.push(G.sp(T(`+ 10, puis − 1`,0,0,60),500,270));await G.att(700);for(const[i,v]of[a,a+10,b].entries()){l.push(G.sp(TO(v,0,0,90,i===2?'#ffd21f':'#fff'),270+i*230,400));if(i)l.push(G.sp(T(i===1?'+10':'−1',0,0,40,ORANGE2),155+i*230,350));FX.tic(i*3);await G.att(600)}await G.att(900);void t}
    else if(op==='double'||op==='moitié'){const h=op==='double'?a:b;for(let r=0;r<2;r++)for(let i=0;i<h;i++){l.push(G.sp(bille(25),500+(i-(h-1)/2)*62,330+r*78));FX.tic(i+r*h);await G.att(90)}await G.att(300);if(op==='moitié')l.push(G.sp(R(-340,-38,680,76,30,'#ffd21f55','#e8385a',7),500,330));l.push(G.sp(TO(b,0,0,96,'#ffd21f'),500,495));await G.att(1300)}
    else if(a>20||b>20){const q=G.cadre(G.quantite(Math.max(a,b),470,370,{ordre:'du'}),520,230,1);l.push(q);const k=+op.slice(1),x=k>=10?q.big.slice(-k/10):q.pet.length?q.pet.slice(-Math.min(k,q.pet.length)):q.big.slice(-1);if(op[0]==='+'){x.forEach(z=>z.set({o:0}));await G.att(700);x.forEach(z=>z.va({o:1},250))}else{await G.att(700);x.forEach(z=>z.va({o:q.pet.length||k>=10?.15:.6},250))}FX.pose(5);await G.att(600);l.push(G.sp(TO(b,0,0,96,'#ffd21f'),800,480));await G.att(1200)}
    else{const N=Math.max(a,b),t=G.tas(bille(25),N,500,360,{pas:62,col:10}),k=Math.abs(b-a);l.push(...t);if(b>a)t.slice(a).forEach(z=>z.set({o:0}));await G.att(600);t.slice(N-k).forEach(z=>z.va({o:b>a?1:.15},250));FX.pose(5);await G.att(500);l.push(G.sp(TO(b,0,0,96,'#ffd21f'),500,490));await G.att(1100)}
    l.forEach(z=>z.oter())};
  return{...c,dire:['machine'],indice:()=>op==='double'?G.calcul(a,'+',a):op==='moitié'?G.bulle(620,300,T('? + ? = '+a,0,-84,76)+`<g transform="translate(0 50) scale(1.5)">${aCompter(a,'+',0)}</g>`):op==='+9'?G.bulle(560,170,T('+ 10, puis − 1',0,4,70)):G.calcul(a,op[0],+op.slice(1)),aide:mo,montre:async()=>{await mo();await c.montre()}};
}},
// ===== Boss =====
{id:'volcan',n:'Le volcan',v:'Grimpe !',boss:true,fam:'nombres',but:'Suite des nombres à toute vitesse',c:'#7a1f3d',m:[0,1,2,3],t:16,f(G){
  {const[a_,b_,c_]=G.bs?.c||['#7a1f3d','#5e1530','#48102a'];G.bg(plein(a_)+FOND.collines(330,b_)+FOND.collines(560,c_))}
  const B=G.bs||{},N=B.N||8,p=1;let a;if(G.m===0)a=entre(1,2);else{const z=entre(G.m===3?6:G.m===2?3:2,Math.floor(maxi(G.m)/10))*10;a=PLAF===20?entre(6,13):z-entre(3,5)}
  const mt=G.couche();let i=0;const cam=new Sprite(G,'',0,0,1,0,mt);
  const pos=[...Array(N)].map((_,k)=>[500,395-k*165]);
  const visage=n=>grenouille+R(-44,30,88,58,18,'#fff',INK,5)+T(n,0,61,String(n).length>3?34:46);const he=G.sp('',500,535,.95,0,cam.dans);he.html(visage(B.suite?B.depart:a-1));
  // Volcan adulte : la question du saut est affichée en haut.
  const ques=B.suite?G.sp('',500,150,1,0,G.g):null;
  G.sp(OBJ.etoile,500,395-N*165,2.4,0,cam.dans);
  const lave=G.sp(`<path d="M${B0} 0${Array.from({length:30},()=>'q35 -34 70 0t70 0').join('')}V1500H${B0}Z" fill="#ff6a1f" stroke="${INK}" stroke-width="8"/><path d="M${B0} 46${Array.from({length:30},()=>'q35 -24 70 0t70 0').join('')}V1500H${B0}Z" fill="#ffb01f"/>`,0,640);
  let its=[],b;
  const etape=()=>{its.forEach(o=>o.sp.oter());its=[];b=B.suite?B.suite[i].b:a+i*p;const[x,y]=pos[i];if(ques){ques.html(pancarte(620,112,'#ffd21f')+T(B.suite[i].q,0,4,B.suite[i].q.length>17?52:66));ques.devant();ques.set({o:1})}
    // La bonne pierre et un leurre de chaque côté.
    const le=B.suite?B.suite[i].le:autour(b,3,{min:0,plus:[b%10===0?b+9:b%10===9?b-9+0:null]}).filter(v=>v!==b).slice(0,G.v>=2?2:1);
    const pl=mele([b,...le]),xs=pl.length===2?[330,670]:[210,500,790];
    pl.forEach((v,k)=>{const s=G.sp(`<path d="M-104 -48Q0 -66 104 -48L92 34Q50 66 0 58Q-60 68 -92 34Z" fill="#ffd9a8" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>`+T(v,0,2,String(v).length>3?66:78),xs[k],y+(k%2)*10-6,.3,0,cam.dans);s.va({s:1},160,'back');s.w=74;s.v=v;s.tap=()=>saute(s);its.push({v,sp:s})});
    // Cauchemar : selon le combat, le calcul s'efface, les pierres se retournent, ou la grenouille cache son nombre.
    const V=G.cacheV,k=i,ici=its;if(B.oubli==='calc')V.vu(2).then(ok=>ok&&k===i&&ques.va({o:0},150));if(B.oubli==='prem')V.vu(2.6).then(ok=>ok&&k===i&&ici.forEach(o=>V.couvre(o.sp)));if(B.oubli==='pas'&&i){ques.set({o:0})}if(B.oubli==='pas')V.vu(1.2).then(ok=>ok&&k===i&&he.html(visage('?')))};
  let occ=false;
  const saute=async s=>{if(occ)return;if(s.v!==b){s.tap=null;s.va({o:.25},150);G.faux(tagInv(b)(s.v));return}occ=true;if(s.voile)G.cacheV.decouvre(s);FX.saut();FX.tic(i*2);its.filter(o=>o.sp!==s).forEach(o=>o.sp.va({o:0},120));s.tap=null;he.devant();await he.va({x:s.x,y:s.y-90},190);he.html(visage(b));i++;
    if(i===N){G.vif=false;await cam.va({y:N*165-60},300);await he.va({x:500,y:440-N*165},260);G.juste({x:500,y:380});return}
    cam.va({y:i*165},260);etape();occ=false};
  etape();
  // Le toucher vise des coordonnées écran : on décale de la caméra.
  const nx=()=>{const o=its.find(o=>o.v===b);return o&&!occ?{x:o.sp.x,y:o.sp.y+cam.y,sp:o.sp}:null};
  return{rang:()=>i,verbe:'Grimpe : quel nombre après ?',dire:['grimpe'],tick(dt){const r=(G.tc||0)/G.tmax;lave.y=720-r*150+Math.sin(performance.now()/300)*6;lave.maj()},next:nx,indice:async()=>{if(!B.suite)await G.suite([b-2,b-1,'?'].filter(v=>v!==0&&v!==-1),'+1')},montre:async()=>{if(B.oubli){ques.set({o:1});if(B.oubli==='pas')he.html(visage(i?B.suite[i-1].b:B.depart))}const o=its.find(o=>o.v===b);G.halo({x:o.sp.x,y:o.sp.y+cam.y},100);await G.att(600)}};
}},
{id:'meteores',n:'La pluie de météorites',v:'Touche les bons calculs !',boss:true,fam:'calcul',but:'Reconnaître vite les calculs qui font un nombre donné',c:'#1b2456',m:[0,1,2,3],t:20,f(G){
  const B=G.bs||{},[c1,c2]=B.c||['#8a4be0','#c79bff'];G.bg(plein(B.f||'#1b2456')+FOND.pois(B.f||'#1b2456','#ffffff22',5,130)+FOND.collines(640,B.f2||'#3a2a6e'));
  const N=B.N||5,mode=B.mode||(G.m===0?'petit':G.m===1?'vingt':'diz');let i=0,fini=false,its=[],dern=0,nid=0;
  // La cible, et des calculs qui la font ou qui la ratent de peu.
  const Tg=B.Tg?B.Tg:mode==='petit'?entre(5,9):mode==='sans'?(tir(G)<.2?entre(7,9):entre(13,17)):mode==='vingt'?un([10,10,11,12,13,14,15,16]):entre(3,PLAF===69?6:8)*10+entre(1,8);
  const fait=t=>{const l=[];if(mode==='diz'){const d=Math.floor(t/10)*10,u=t%10;l.push(t-10+' + 10',t+10+' − 10',d+' + '+u);if(t>30)l.push(t-20+' + 20');if(u>1)l.push(t-1+' + 1')}
    else if(mode==='sans'&&t>10){if(t>11)l.push('10 + '+(t-10));for(let c=1;c<=4;c++){if(t-c>10)l.push(t-c+' + '+c);if(t+c<20)l.push(t+c+' − '+c)}}
    else{for(let a=Math.max(1,t-9);a<=Math.min(9,t-1);a++)l.push(a+' + '+(t-a));if(mode!=='vingt')for(let a=t+1;a<=10;a++)l.push(a+' − '+(a-t))}return l};
  const bons=B.bons||fait(Tg),faux=B.faux||(mode==='diz'?[Tg+10,Tg-10,Tg+1,Tg-1]:[Tg+1,Tg-1,Tg+2,Tg-2]).filter(x=>x>1&&x<100).flatMap(fait).filter(e=>!bons.includes(e));
  const ge=G.sp(`<g class="flotte">${monstre(c1,c2)}${gueule(1)}${B.ch!=null?`<g transform="translate(0 -92) scale(.6)">${CHAPEAUX[B.ch][1]}</g>`:''}</g>`,150,200,.36);
  G.sp(pancarte(300,112)+T('= '+Tg,0,4,84),500,192);
  const vie=G.sp('',850,192),pv=()=>vie.html([...Array(N)].map((_,k)=>C((k-(N-1)/2)*44,0,16,k<i?'#8effa8':'#22143a',INK,5)).join(''));pv();
  // En niveau facile, les quantités sont dessinées sous le calcul.
  const carte=e=>{const t=e.length>9?38:e.length>7?44:52;if(G.v!==0)return R(-100,-44,200,88,30,'#fff')+T(e,0,4,t);const[a,o,c]=e.split(' ');const g=+a>10||+c>=10;return R(-104,-44,208,g?142:110,28,'#fff')+T(e,0,-10,46)+`<g transform="translate(0 ${g?54:+c&&o==='+'?38:36}) scale(${g?.95:1})">${aCompter(+a,o,+c,true)}</g>`};
  const X=[150,383,617,850];let F=3000,vit=110;
  const lance=()=>{const libres=X.filter(x=>!its.some(o=>o.x===x&&o.sp.y<430));if(!libres.length)return;const ok=!its.some(o=>o.ok)&&(G.j.adulte||its.length>0||Math.random()<.5)||Math.random()<.4,e=un((ok?bons:faux).filter(e=>!its.some(o=>o.e===e)));if(!e)return;
    const x=un(libres),sp=G.sp(`<path d="M-50 -40Q-30 -120 0 -150Q30 -120 50 -40Z" fill="#ff8a1f" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><path d="M-24 -44Q-12 -90 0 -108Q12 -90 24 -44Z" fill="#ffd21f"/>`+carte(e),x,318,.3);sp.va({s:1},160,'back');sp.w=96;B.oubli?.(sp,Math.min(2400,(G.tmax||99999)*.14));
    const o={sp,x,e,ok,id:nid++};sp.tap=()=>touche(o);its.push(o)};
  const ote=o=>{its=its.filter(x=>x!==o);o.sp.tap=null};
  const touche=async o=>{if(fini)return;if(!o.ok){G.rate=o;ote(o);o.sp.va({o:.2,s:.8},200).then(()=>o.sp.oter());ge.bond(1.2,200);G.faux('erreur',o.sp);return}
    ote(o);i++;pv();FX.frappe();FX.tic(i*3);G.etoiles(o.sp.x,o.sp.y,7);o.sp.va({s:1.6,o:0},200).then(()=>o.sp.oter());
    if(i===N){fini=true;G.vif=false;its.forEach(x=>x.sp.va({o:0},200));FX.boum();await ge.va({y:-200,r:300,s:.1},600,'in');G.juste({x:500,y:300})}};
  lance();
  return{vus:()=>its.filter(o=>o.ok).map(o=>o.e),verbe:'Touche ce qui fait '+Tg+' !',dire:['meteores','n'+Tg],tick(dt){if(fini)return;F=Math.min(5200,Math.max(2400,(G.tmax||9000)*.3));vit=290/(F/1000);dern+=dt*1000;if(dern>F/3.2&&its.length<4){dern=0;lance()}
    for(const o of [...its]){o.sp.y+=vit*dt;o.sp.maj();if(o.sp.y>612){ote(o);o.sp.va({o:0,s:.6},180).then(()=>o.sp.oter())}}},
    next:()=>{const o=its.find(o=>o.ok&&o.sp.y>330);return fini||!o?null:{x:o.sp.x,y:o.sp.y,sp:o.sp}},indice:async()=>{const m=/^(\d+) ([+−]) (\d+)$/.exec(G.rate?.e||'');if(m)await G.calcul(+m[1],m[2],+m[3])},montre:async()=>{const o=its.find(o=>o.ok);if(o)G.halo(o.sp,110);await G.att(500)}};
}},
{id:'geant',n:'Le géant',v:'Combat final !',boss:true,fam:'calcul',but:'Six questions mélangées',c:'#3a2a6e',m:[0,1,2,3],t:22,f(G){
  const B=G.bs||{},[c1,c2]=B.c||['#e8385a','#ff9ec4'];G.bg(FOND.rayons(B.f||'#3a2a6e',B.f2||'#46338a',500,240));
  const N=B.N||(G.v===0?5:6);let i=0,its=[],q=[],b,occ=false,sol=null,lab=null,img=null,voix=[],ind=null;
  const coiffe=B.ch!=null?`<g transform="translate(0 -92) scale(.6)">${CHAPEAUX[B.ch][1]}</g>`:'';
  const ge=G.sp('',500,250,.9);const tete=(o)=>ge.html(`<g class="flotte">${monstre(c1,c2)}${gueule(o)}${coiffe}</g>`);tete(1);
  const vie=G.sp('',500,112);const pv=()=>vie.html(R(-210,-14,420,28,14,'#22143a',INK,5)+`<rect x="-204" y="-8" width="${408*(N-i)/N}" height="16" rx="8" fill="#ff5f8f"/>`);pv();
  // Un calcul, avec les quantités à compter dessous en niveau facile.
  const cal=(a,o,c,t=110,aide=G.v===0)=>{if(!aide){q.push(G.sp(T(a+' '+o+' '+c,0,4,t),500,430));return}const g=a>10||c>=10;q.push(G.sp(T(a+' '+o+' '+c,0,4,g?80:100),500,g?372:398),G.sp(`<g transform="scale(${g?1.2:1})">${aCompter(a,o,c)}</g>`,500,g?464:490))};
  const ask=()=>{q.forEach(s=>s.oter());its.forEach(o=>o.sp.oter());q=[];const prec=b;
    lab=img=ind=null;voix=[];const type=B.types?un(B.types):G.m===0?un(['tas','dix','plus']):G.m===1?un(['barres','barres','plus10','dit']):un(['barres','barres','plus10','plusd','dit']);
    const f=G.sp(pancarte(430,206),500,425,1);q.push(f);let op,vu=null;
    if(type==='tas'){b=entre(3,9);const l=G.tas(OBJ.poussin,b,500,430,{pas:70,s:.95});q.push(...l);op=autour(b,3,{min:1});vu=()=>l.compte();ind=()=>l.repere()}
    else if(type==='dix'){const a=entre(3,9);b=10-a;const l=[...Array(10)].map((_,k)=>G.sp(C(0,0,27,k<a?ORANGE:'#fff',INK,4),500+(k%5-2)*68,420+Math.floor(k/5)*62));q.push(...l);op=autour(b,3,{min:1,max:9});q.push(G.sp(TO('Pour faire 10 ?',0,0,42),500,325));voix=['q_dix']}
    else if(type==='plus'&&(G.classe||!P.opt.non.plus)){const a=entre(1,5),c=entre(1,5);b=a+c;cal(a,'+',c,110,G.facile);op=autour(b,3,{min:1,max:10})}
    else if(type==='plus10'){const a=nb(G.m,11,maxi(G.m)-10);b=a+10;const z=G.quantite(a,450,430,{ordre:'du',u:16});q.push(z);q.push(G.sp(`<g class="pulse"><g transform="scale(.62)">${barre()}</g></g>`,640,430));q.push(G.sp(TO(a+' et 10 de plus',0,0,40),500,325));op=autour(b,3,{plus:[a+1]});}
    else if(type==='plusd'&&(G.classe||!P.opt.non.plus)){const a=entre(6,9),c=entre(11-a,Math.min(8,a));b=a+c;cal(a,'+',c);op=autour(b,3,{min:9,plus:[a*10+c]})}
    else if(type==='dit'){do b=nb(G.m);while(b%10===0||inv(b)===b);const d=Math.floor(b/10),u=b%10,U=T(u,-54,0,76)+`<g transform="translate(30 0) scale(1.5)">${cube()}</g>`,Dz=T(d,-54,0,76)+`<g transform="translate(30 0) scale(.6)">${barre()}</g>`,g=Math.random()<.6;ind=()=>G.places();q.push(G.sp(g?U:Dz,405,430),G.sp(g?Dz:U,605,430));op=autour(b,3)}
    else if(type==='moinsp'){const a=entre(4,10),c=entre(1,a-1);b=a-c;cal(a,'−',c,110,G.facile);op=autour(b,3,{min:0,max:10,plus:[a+c<=10?a+c:null]})}
    else if(type==='cotes'||type==='sommets'){const F=Object.keys(FORMES),f=un(F);q.push(G.sp(FORMES[f]+` fill="${un(VIVES)}" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>`,500,440,1.25));b={triangle:3,cercle:0}[f]??4;op=mele([0,3,4]);q.push(G.sp(TO(type==='cotes'?'Combien de côtés ?':'Combien de sommets ?',0,0,40),500,325));voix=['q_'+type]}
    else if(type==='solide'){const S=Object.keys(SOL),f=un(S.filter(x=>x!==prec));q.push(G.sp(un(OBJETS[f]),500,440,.85));b=f;op=mele([f,...mele(S.filter(x=>x!==f)).slice(0,2)]);img=v=>`<g transform="translate(4 4) scale(.56)">${SOL[v]('#cfd6e6')}</g>`;q.push(G.sp(TO('Quel solide ?',0,0,40),500,325));voix=['q_solide']}
    else if(type==='cm'){b=entre(2,9);const u=38,x0=-5*u;q.push(G.sp(R(x0,-58,b*u,36,8,un(VIVES))+R(x0-18,-10,10*u+36,74,10,'#ffe28a')+[...Array(11)].map((_,k)=>`<path d="M${x0+k*u} -10V12" stroke="${INK}" stroke-width="4"/>${T(k,x0+k*u,38,26)}`).join(''),500,446));q.push(G.sp(TO('Combien de centimètres ?',0,0,36),500,325));voix=['q_cm'];op=autour(b,3,{min:1,max:10})}
    else if(type==='long'){const l=mele([entre(3,5),entre(6,9)]),u=38,col=mele([['rouge','#e8385a'],['bleu','#2f8fe8']]);b=col[l[0]>l[1]?0:1][0];q.push(G.sp(l.map((n,k)=>R(-190+entre(0,(10-n))*u,-52+k*62,n*u,40,10,col[k][1])).join(''),500,436));q.push(G.sp(TO('Le plus long ?',0,0,40),500,325));op=['rouge','bleu'];img=v=>C(0,0,30,v==='rouge'?'#e8385a':'#2f8fe8',INK,6);voix=['q_long']}
    else if(type==='dizaines'){const a=entre(1,6),c=entre(1,Math.min(4,9-a));b=(a+c)*10;cal(a*10,'+',c*10,100);op=autour(b,3,{plus:[a+c]})}
    else if(type==='deux'){const d1=entre(1,5),u1=entre(1,7),d2=entre(1,8-d1),u2=entre(1,9-u1),a=d1*10+u1,c=d2*10+u2;b=a+c;cal(a,'+',c,100);op=autour(b,3,{plus:[b+10,b-10]})}
    else if(type==='deuxr'){const u1=entre(3,9),u2=entre(11-u1,9),d1=entre(1,4),d2=entre(1,7-d1),a=d1*10+u1,c=d2*10+u2;b=a+c;cal(a,'+',c,100);op=mele([b,b-10,un([b+10,b+1,b-1])])}
    else if(type==='moins2'){const d=entre(2,9),u=entre(3,9),a=d*10+u,c=entre(1,u);b=a-c;cal(a,'−',c,100);op=autour(b,3,{plus:[a+c]})}
    else if(type==='double'||type==='miroir'){let a;do a=G.m===0?entre(1,5):entre(3,9);while(2*a===prec);b=2*a;
      if(type==='double')cal(a,'+',a);else{q.push(G.sp([...Array(a)].map((_,k)=>`<g transform="translate(${(k-(a-1)/2)*44} -32)">${bille(18)}</g>`).join('')+`<path d="M-190 0H190" stroke="#e8385a" stroke-width="5" stroke-dasharray="14 10"/>`+T('?',0,36,58),500,440),G.sp(TO('Le double de '+a+' ?',0,0,42),500,325));voix=['doublede'+a]}
      op=autour(b,3,{min:1,max:20,plus:mele([a,b+1,b-1,b+2])})}
    // Schémas en barres : deux parties et le tout, comme en classe. On cherche le tout, ou une partie.
    else if(type==='tout'||type==='partie'){const z=Math.random();let a,c;if(z<.35){a=entre(1,6);c=entre(1,9-a);a*=10;c*=10}else if(z<.65){a=entre(2,8)*10;c=entre(2,9)}else{a=entre(4,10);c=entre(3,9)}
      const t=a+c,w=Math.max(100,Math.min(280,380*a/t)),bar=(x,l,co,tx)=>R(x,0,l,54,10,co,INK,5)+T(tx,x+l/2,30,40);b=type==='tout'?t:c;
      q.push(G.sp(`<g transform="translate(-190 -72)">${bar(0,380,'#ffd21f',type==='tout'?'?':t)}</g><g transform="translate(-190 -10)">${bar(0,w,'#8fd3f4',a)+bar(w,380-w,type==='tout'?'#8effa8':'#fff',type==='tout'?c:'?')}</g>`,500,462),G.sp(TO(type==='tout'?'Combien en tout ?':'Combien manque-t-il ?',0,0,36),500,325));
      voix=['q_'+type];op=autour(b,3,{min:1,plus:type==='tout'?[Math.abs(a-c)||null]:[a,t+a<100?t+a:null]})}
    else if(type==='sous'){const d=entre(1,5),u=entre(1,6);b=d*10+u;q.push(G.sp([...Array(d)].map((_,k)=>`<g transform="translate(${(k-(d-1)/2)*72} -22) scale(.64)">${billet()}</g>`).join('')+[...Array(u)].map((_,k)=>`<g transform="translate(${(k-(u-1)/2)*46} 44) scale(.78)">${piece()}</g>`).join(''),500,436));q.push(G.sp(TO('Combien d’euros ?',0,0,40),500,325));op=autour(b,3);voix=['q_euros']}
    else if(type==='heure'){b=entre(1,12);const an=b*30;q.push(G.sp(C(0,0,92,'#fff',INK,7)+[...Array(12)].map((_,k)=>`<path d="M0 -84V${k%3?-76:-68}" transform="rotate(${k*30})" stroke="${INK}" stroke-width="${k%3?3:6}"/>`).join('')+T(12,0,-50,26)+T(3,54,2,26)+T(6,0,54,26)+T(9,-54,2,26)+`<path d="M0 0V-70" stroke="${INK}" stroke-width="6" stroke-linecap="round"/><path d="M0 0V-42" transform="rotate(${an})" stroke="#e8385a" stroke-width="11" stroke-linecap="round"/>`+C(0,0,8,INK),500,436));op=autour(b,3,{min:1,max:12});lab=v=>v+' h';voix=['quelleheure']}
    else if(type==='fois'){const k=entre(2,4),n=entre(2,k===4?4:5);b=k*n;q.push(G.sp([...Array(k)].map((_,g)=>{const x=(g-(k-1)/2)*100;return`<ellipse cx="${x}" cy="0" rx="45" ry="45" fill="#fff" stroke="${INK}" stroke-width="5"/>`+[...Array(n)].map((_,e)=>`<g transform="translate(${x+Math.cos(e/n*TAU)*24} ${Math.sin(e/n*TAU)*24})">${bille(10)}</g>`).join('')}).join(''),500,452));q.push(G.sp(TO(k+' fois '+n,0,0,46),500,330));voix=['fois'+k+'x'+n];op=autour(b,3,{min:2,plus:[k+n]})}
    else if(type==='moitie'){b=entre(4,9);q.push(G.sp([...Array(2*b)].map((_,k)=>`<g transform="translate(${(k%b-(b-1)/2)*38} ${k<b?-18:18})">${bille(13)}</g>`).join(''),500,452));q.push(G.sp(TO('La moitié de '+2*b+' ?',0,0,42),500,330));voix=['moitiede'+2*b];op=autour(b,3,{min:1,max:18,plus:[2*b]})}
    else if(type==='manque'){let a=entre(3,9);b=entre(11-a,9);if(G.m===3&&tir(G)>.4){const u=entre(1,6);b=entre(2,9-u);a=entre(1,8)*10+u}q.push(G.sp(T(a+' + ? = '+(a+b),0,4,a>9?72:78),500,430));op=autour(b,3,{min:1,plus:[a+b+a<=20?null:null]})}
    else{if(G.m===0){b=entre(3,9);const l=G.tas(OBJ.pomme,b,500,430,{pas:70,s:.9});q.push(...l);op=autour(b,3,{min:1});vu=()=>l.compte();ind=()=>l.repere()}else{do b=nb(G.m);while(b%10===0);const z=G.quantite(b,500,425,{u:16.5});q.push(z);op=autour(b,3);vu=()=>z.compte();ind=()=>z.repere()}}
    sol=vu;if(i>0&&voix.length)dire(...voix);its=op.map((v,k)=>{const Lb=String(lab?lab(v):v),lg=op.some(x=>String(lab?lab(x):x).length>4);const s=G.sp(R(-124,-46,248,92,30,'#fff')+(lg?'':`<g transform="translate(-66 10) scale(.72)">${tarte}</g>`)+(img?`<g transform="translate(46 0)">${img(v)}</g>`:T(Lb,lg?0:46,4,lg?40:Lb.length>2?50:72)),(op.length===2?355:210)+k*290,588,.3);s.va({s:1},180,'back');s.w=84;s.tap=()=>lance(v,s);return{v,sp:s}})};
  const lance=async(v,s)=>{if(occ)return;if(v!==b){s.tap=null;s.va({o:.25},150);tete(1);G.faux(tagInv(b)(v),ge);return}occ=true;FX.whoosh();const t=G.sp(tarte,s.x,s.y,1.1);await t.va({x:500,y:230,s:1.7,r:340},260);FX.frappe();t.oter();i++;pv();G.etoiles(500,240,8);const sp=G.sp(`<path d="M-70 -20Q-90 -80 -30 -70Q0 -110 40 -72Q96 -76 76 -14Q96 40 40 46Q0 80 -36 46Q-96 40 -70 -20Z" fill="#fff" stroke="${INK}" stroke-width="6"/>`,500,230,1);sp.va({y:300,o:0},700,'in');await ge.bond(1.15,200);
    if(i===N){G.vif=false;FX.boum();await ge.va({y:-300,r:400,s:.2},600,'in');G.juste({x:500,y:250});return}ask();occ=false};
  ask();
  return{verbe:B.verbe||'Lance les tartes !',get dire(){return i?voix:['geant',...voix]},tick(){const r=(G.tc||0)/G.tmax;const z=.9+r*.25;if(!occ)ge.set({s:z})},next:()=>{const o=its.find(o=>o.v===b);return occ||!o?null:{x:o.sp.x,y:o.sp.y,sp:o.sp}},indice:async()=>{if(ind)await ind()},aide:async()=>{if(sol)await sol()},montre:async()=>{if(sol)await sol();const o=its.find(o=>o.v===b);G.halo(o.sp,92);await G.att(500)}};
}},
];
JEUX.forEach((j,i)=>j.i=i);
const FAMILLES={nombres:'Nombres, dizaines et unités',calcul:'Calcul',problemes:'Petits problèmes',espace:'Géométrie et espace',mesures:'Mesures, monnaie et tableaux'};
const ERREURS={'retenue oubliée':'retenue oubliée',inversion:'dizaines et unités inversées','unités comparées':'a comparé les unités','chiffres collés':'a collé les chiffres (9 + 6 = 96)',temps:'temps écoulé','gauche-droite':'gauche et droite','carré-rectangle':'carré pris pour rectangle, ou l’inverse',miroir:'a pris une forme pour son reflet','partie enlevée':'a donné ce qui part, pas ce qui reste','partie visible':'a donné ce qui se voit, pas ce qui est caché',tout:'a donné le total','double oublié':'n’a compté qu’un côté','départ oublié':'a lu le bout de la règle','sens inversé':'a compté depuis la fin',dizaine:'une dizaine d’écart','a ajouté':'a ajouté au lieu de compter tout','trop tôt':'arrêt trop tôt','trop tard':'arrêt trop tard',trop:'a dépassé','pas assez':'n’en a pas mis assez','pas dix':'a emballé moins de 10','plat et solide':'a confondu forme plate et solide (carré et cube)','nombre de pièces':'a compté les pièces, pas leur valeur','lourd-léger':'lourd et léger','ligne-colonne':'tableau : ligne ou colonne','parts inégales':'parts inégales'};
