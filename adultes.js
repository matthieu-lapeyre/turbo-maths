// Mini-jeux du joueur « Adulte ». Mondes 4 (Costaud), 5 (Expert), 6 (Génie). Même contrat que jeux.js.
{
const A=[4,5,6],nv=G=>G.m-4,au=(G,...l)=>l[nv(G)];
// Boss de Survie : de plus en plus durs. force : 0 à 2 comme les niveaux, avec des paliers entre deux. Chaque boss déjà battu (G.dur) ajoute un quart de niveau, jusqu'aux calculs du niveau suivant, pas plus : au-delà, le combat traîne.
// En Facile, les calculs restent faciles : les boss ne grossissent presque pas.
const force=G=>!nv(G)?(G.classe?Math.min(.1,.025*(G.dur||0)):0):G.classe?Math.min(nv(G)+(nv(G)<2?1:.5),nv(G)+.25*(G.dur||0)):nv(G),
  ip=(G,l)=>{const s=force(G),i=Math.min(1,Math.floor(s));return s>2?l[2]*(1+.5*(s-2)):l[i]+(l[i+1]-l[i])*(s-i)},
  tire2=(G,lo,hi)=>entre(Math.round(ip(G,lo)),Math.round(ip(G,hi)));
// b : secondes qu'il faut à un adulte à l'aise pour lire, réfléchir et répondre. Le moteur en déduit le temps donné (MARGE, moteur.js) : même rythme à tous les niveaux,
// et un calcul plus dur a droit à plus de temps. Si on change les nombres d'un jeu, revoir son b.
// En Facile, les calculs restent simples : ce sont l'urgence et les pièges (signe, sens ou consigne qui change) qui font la difficulté.
// En Survie, les pièges deviennent un peu plus fréquents à chaque boss battu, sans dépasser un jeu sur deux ; les nombres, eux, ne grossissent pas.
const piege=(G,p=.4)=>nv(G)===0&&Math.random()<Math.max(p,Math.min(.5,p+.02*(G.classe&&G.dur||0)));
// Ce qui défile (flash, avion) accélère aussi avec la Survie, sans devenir illisible.
const defile=G=>Math.max(.75,Math.min(1,(G.k||1)+.15));
// Tirage en paquet : chaque valeur sort une fois avant de revenir, même d'une partie à l'autre, et jamais deux fois de suite.
const PQ=lis('turbomaths-paquets')||{},paquet=(cle,l)=>{let p=PQ[cle]?.p,der=PQ[cle]?.der;if(!Array.isArray(p)||!p.length||p.some(x=>!l.includes(x))){p=mele(l);if(p[p.length-1]===der)p.reverse()}const x=p.pop();PQ[cle]={p,der:x};try{localStorage.setItem('turbomaths-paquets',JSON.stringify(PQ))}catch{}return x};
const nf=n=>{const[s,d]=String(Math.abs(n)).split('.');return(n<0?'−':'')+s.replace(/\B(?=(\d{3})+$)/g,' ')+(d?','+d:'')};
const pgcd=(a,b)=>b?pgcd(b,a%b):a;
// Ultra hardcore, réponses qu'on ne peut qu'estimer : six propositions au lieu de quatre, sur une ligne.
const six=(G,l,f=nf)=>l.map((v,i)=>{const t=f(v),s=G.sp(R(-68,-60,136,120,26,'#fff')+T(t,0,4,t.length>3?50:62),pas(6,140,860)[i],730);s.va({y:570},240+i*40,'back');return{v,sp:s}});
// Quatre propositions : les pièges donnés d'abord, puis des erreurs de calcul plausibles (même dernier chiffre, une dizaine ou une unité d'écart).
const propose=(n,pieges=[],k=4)=>{const r=[n],aj=x=>{if(x!=null&&Number.isInteger(x)&&!r.includes(x)&&(n<0||x>=0)&&r.length<k)r.push(x)};mele(pieges).slice(0,2).forEach(aj);
  const v=n>=1000?[100,-100,10,-10,200]:n>=100?[10,-10,20,-20,2,-2,100]:n>=20?[10,-10,2,-2,1,-1]:[1,-1,2,-2,3];mele(v).forEach(d=>aj(n+d));let i=1;while(r.length<k)aj(n+i++);return mele(r)};
const touches=(G,l,{y=570,f=nf,c='#fff',w=214}={})=>l.map((v,i)=>{const t=f(v),s=G.sp(R(-w/2,-60,w,120,30,c)+T(t,0,4,t.length>6?46:t.length>4?58:74),pas(l.length,l.length===3?210:140,l.length===3?790:860)[i],y+160);s.va({y},240+i*50,'back');return{v,sp:s}});
// ---------- réponse à taper (Ultra hardcore) ----------
// Aucune proposition : un clavier, et le nombre exact. « Coup d'œil » et « Le compas dans l'œil » gardent leurs propositions : une estimation ne se tape pas. Rien n'indique la longueur de la réponse, et seul OK la valide.
// ext : la touche en plus (virgule, signe moins ou « h »). bon : appelé à chaque bonne réponse quand plusieurs calculs se suivent ; question(n) passe alors au suivant.
const clavier=(G,n,{f=nf,ext=',',gagne,bon,max=7}={})=>{
  let buf='',but=n,occ=false;const heure=ext==='h',u=heure?'':f(1).replace(/[\d,]+/,''),touches_={};
  const lit=()=>{if(heure){const m=buf.match(/^(\d{1,2})h(\d{1,2})$/)||buf.match(/^(\d{0,2}?)(\d{1,2})$/);return m&&+m[2]<60?+m[1]*60+ +m[2]:NaN}return/\d/.test(buf)?parseFloat(buf.replace('−','-').replace(',','.')):NaN};
  const vers=()=>heure?f(but).replace(/ /g,''):String(Math.round(but*1e4)/1e4).replace('-','−').replace('.',',');
  const joli=b=>heure?b.replace('h',' h '):b.replace(/^(−?)(\d+)/,(_,s,d)=>s+d.replace(/\B(?=(\d{3})+$)/g,' '));
  let L_=300,H_=160;const ecran=G.sp('',0,0);
  const montre=(t,c='#fffdf5',co=INK)=>ecran.html(R(-L_/2,-H_/2,L_,H_,26,c,INK,8)+(t?T(t,0,4,Math.min(96,H_*.62,(L_-36)/(t.length*.56)),co):`<path class="pulse" d="M0 ${-H_*.25}V${H_*.25}" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>`));
  const maj=()=>montre(buf?joli(buf)+u:'');
  const presse=k=>{if(occ||G.fini||!G.vif)return;const s=touches_[k];if(!s)return;s.set({s:.88});s.va({s:1},110);
    if(k==='OK'){if(!/\d/.test(buf))return;const v=lit();if(Math.abs(v-but)<1e-6){occ=true;montre(joli(buf)+u,'#8effa8');if(bon)bon();else{G.vif=false;Promise.resolve(gagne?.()).then(()=>G.juste(ecran))}}
      else{montre(joli(buf)+u,'#ffb3c4');G.faux('erreur',ecran);if(!G.fini){buf='';G.att(400).then(()=>{if(!buf&&!G.fini)maj()})}}return}
    FX.clic();if(k==='⌫')buf=buf.slice(0,-1);else if(k==='−')buf=buf[0]==='−'?buf.slice(1):'−'+buf;else if(k===','){if(!buf.includes(','))buf=(buf||'0')+','}else if(k==='h'){if(/^\d{1,2}$/.test(buf))buf+='h'}else if(buf.replace(/\D/g,'').length<max)buf+=k;maj()};
  // En hauteur (téléphone debout), un vrai pavé sous le jeu. Sinon deux rangées en bas du jeu, l'écran à gauche.
  const place=()=>{if(G.mort){removeEventListener('resize',place);return}const z=zone.getBoundingClientRect(),[x0]=point({clientX:z.left,clientY:0}),[x1,y1]=point({clientX:z.right,clientY:z.bottom-22}),h=Math.min(170,(y1-722)/4),pos={};let w,hh;
    if(h>=88){const c=250;w=c-14;hh=h-14;[['1','2','3','⌫'],['4','5','6',ext],['7','8','9','OK'],[null,'0']].forEach((l,j)=>l.forEach((k,i)=>{if(k)pos[k]=[125+i*c,722+h*(j+.5),w,hh]}));pos['0']=[375,722+h*3.5,c*3-14,hh];pos.OK=[875,722+h*3,w,2*h-14];L_=520;H_=124;ecran.set({x:500,y:562})}
    else{const g=Math.max(-130,x0+22),d=Math.min(1130,x1-22),W=d-g;L_=W*.27;H_=160;const c=(W-L_-6)/7,X=g+L_+6;w=c-8;hh=76;['1','2','3','4','5',ext,'⌫'].forEach((k,i)=>pos[k]=[X+c*(i+.5),524,w,hh]);['6','7','8','9','0'].forEach((k,i)=>pos[k]=[X+c*(i+.5),608,w,hh]);pos.OK=[X+c*6,608,c*2-8,hh];ecran.set({x:g+L_/2,y:566})}
    for(const k in pos){const[x,y,a,b]=pos[k],s=touches_[k]=touches_[k]||G.sp('',0,0);s.html(R(-a/2,-b/2,a,b,20,k==='OK'?'#2bb84f':k==='⌫'?'#ffc2cf':k===ext?'#ffe58a':'#fff')+T(k,0,4,Math.min(b*.72,k==='OK'?64:78),k==='OK'?'#fff':INK));s.set({x,y});s.w=Math.min(a,b)/2;s.tap=()=>presse(k)}
    maj()};
  place();addEventListener('resize',place);G.touche=presse;
  return{presse,question(m){but=m;buf='';occ=false;maj()},
    next:()=>{if(occ)return null;const v=vers(),k=buf===v?'OK':v.startsWith(buf)?v[buf.length]:'⌫',s=touches_[k];return{x:s.x,y:s.y,sp:s,vite:true}},
    montre:async()=>{montre(f(but),'#8effa8');FX.pose(4);ecran.set({s:1});ecran.va({s:1.12},160,'back');await G.att(900)}}};
// Réponses écrites d'avance (heures, unités, monnaie) : proposées, ou à taper.
const parmi=(G,l,n,o={})=>G.saisie?clavier(G,n,o):G.choix(touches(G,l,o),n,{r:112});
const reponse=(G,n,pieges,o)=>{if(G.saisie)return clavier(G,n,o);const its=touches(G,propose(n,pieges),o);return G.choix(its,n,{r:112,...o})};
// ---------- Cauchemar : les jeux d'Ultra hardcore, avec quelque chose à retenir ----------
// duree : ce qui s'affiche avant de disparaître raccourcit un peu avec la Survie, sans descendre sous 80 %. Juste de quoi lire : le calcul se fait après, de mémoire.
// vu(G, s) attend s secondes à partir du vrai début du jeu, et rend faux si tout est déjà fini.
const duree=(G,s)=>1000*s*Math.max(.8,Math.min(1,(G.k||1)+.1)),vu=async(G,s)=>{while(!G.vif&&!G.fini)await G.att(40);await G.att(duree(G,s));return!G.fini};
// Tout ce qui est caché revient avant l'explication (G.devoile, appelé par corrige dans moteur.js).
const rendre=(G,f)=>{(G.caches=G.caches||[]).push(f);G.devoile=()=>G.caches.splice(0).forEach(f=>f())};
const efface=(G,...l)=>{for(const s of l){s.va({o:0},200);rendre(G,()=>s.va({o:1},200))}};
// Un cache posé sur une carte : elle reste à sa place, son contenu ne se voit plus. decouvre l'enlève.
const decouvre=s=>{s.voile?.oter();s.voile=null},couvre=(G,s,m)=>{if(s.voile||s.parti)return;s.voile=G.sp(m,0,0,1,0,s.el);rendre(G,()=>decouvre(s))};
const dosC=(w,h,rx=28)=>R(-w/2,-h/2,w,h,rx,'#3a1030',INK,6)+T('?',0,4,Math.min(h*.6,90),'#ff8a5f'),dosR=r=>C(0,0,r,'#3a1030',INK,6)+T('?',0,4,r,'#ff8a5f');
const consigne=(G,V)=>{const w=Math.min(640,120+V.length*27);G.ban.html(R(-w/2,-36,w,72,36,'#ffd21f')+T(V,0,3,V.length>20?34:42,INK,'class="cri"'));G.ban.bond(1.1,300)};
// En deux temps : d'abord ce qu'il faut retenir (la mèche brûle déjà, mais on ne peut pas encore répondre : G.prep, et PREP dans moteur.js), puis la question V, avec de quoi répondre, une fois que tout a disparu.
const apres=(G,V,montrer,fais)=>{let c=null;G.prep=true;(async()=>{await vu(G,.1);await montrer();if(V)consigne(G,V);c=fais();G.prep=false})();
  return{next:()=>c?c.next():null,montre:async()=>{while(!c)await G.att(60);await c.montre()},dire:[],verbe:'Retiens bien !'}};
// Deux quantités retenues : on demande l'une, l'autre, ou un calcul entre les deux, connu seulement à la fin. no : leurs noms.
const surDeux=(a,b,no)=>{const[g,p,G_,P_]=a>b?[a,b,...no]:[b,a,no[1],no[0]];return un([{t:no[0],n:a},{t:no[1],n:b},{t:no.join(' + '),n:a+b,e:`${a} + ${b} = ${a+b}`},{t:G_+' − '+P_,n:g-p,e:`${g} − ${p} = ${g-p}`},{t:no.join(' × '),n:a*b,e:`${a} × ${b} = ${a*b}`}])};
const grand=(G,t,y=280)=>{const s=G.sp(TO(t,0,0,t.length>16?60:76),500,y,.3);s.va({s:1},200,'back');return s};
const op=(G,texte,y=280,c='#fff7e3',w=700,h=240)=>G.sp(pancarte(w,h,c)+T(texte,0,6,texte.length>15?72:texte.length>11?90:texte.length>8?112:140),500,y,.3);
const entree=s=>{s.va({s:1},220,'back');return s};

// ---------- explications après une défaite ----------
// Chaque jeu rend exp() : les lignes du panneau de fin (moteur.js, explique). Une ligne entre crochets est la conclusion.
// det(a, signe, b) : le chemin de tête le plus court pour faire un calcul.
const F=x=>nf(Math.round(x*1e4)/1e4),OPS={'+':(a,b)=>a+b,'−':(a,b)=>a-b,'×':(a,b)=>a*b,'÷':(a,b)=>a/b};
const pasA=(a,s,b)=>{const o=s>0?'+':'−',z=s>0?'−':'+',r=a+s*b,t=`${F(a)} ${o} ${F(b)}`,seul=[[`${t} = ${F(r)}`]],en=(o1,k,o2,q)=>[`${t} = ${F(a)} ${o1} ${F(k)} ${o2} ${F(q)}`,[`= ${F(a+s*k)} ${o2} ${F(q)} = ${F(r)}`]];
  if(b<10){const c=s>0?10-a%10:a%10;return a<10||!c||b<=c?seul:en(o,c,o,b-c)}
  const g=10**(String(b).length-1),d=Math.floor(b/g)*g;return b===d?seul:d+g-b<=.2*g&&(s>0||a>=d+g)?en(o,d+g,z,d+g-b):en(o,d,o,b-d)};
const TABLE={2:x=>[`${x} + ${x}`],5:x=>[`la moitié de 10 × ${x}`,`${10*x} ÷ 2`],9:x=>[`10 × ${x} − ${x}`,`${10*x} − ${x}`],3:x=>[`2 × ${x} + ${x}`,`${2*x} + ${x}`],4:x=>[`le double de 2 × ${x}`,`2 × ${2*x}`],6:x=>[`5 × ${x} + ${x}`,`${5*x} + ${x}`],8:x=>[`10 × ${x} − 2 × ${x}`,`${10*x} − ${2*x}`],7:x=>[`5 × ${x} + 2 × ${x}`,`${5*x} + ${2*x}`]};
const foisA=(a,b)=>{const t=`${F(a)} × ${F(b)}`,r=a*b,seul=[[`${t} = ${F(r)}`]];
  if(a<10&&b<10){const k=[2,5,9,3,4,6,8,7].find(k=>k===a||k===b);if(!k)return seul;const l=TABLE[k](k===a?b:a);return l[1]?[`${t} = ${l[0]}`,[`= ${l[1]} = ${r}`]]:[[`${t} = ${l[0]} = ${r}`]]}
  // On découpe le facteur le plus proche d'une dizaine ; jamais un nombre à un chiffre.
  const e=x=>x<10||x%10===0?99:Math.min(x%10,10-x%10);if(e(a)===99&&e(b)===99)return seul;
  const[x,y]=e(a)<e(b)||e(a)===e(b)&&a>b?[a,b]:[b,a];if(x===25&&y>10)return[`${t} = ${F(y)} × 100 ÷ 4`,[`= ${F(y*100)} ÷ 4 = ${F(r)}`]];
  const u=x%10,haut=u>=8,k=haut?x+10-u:x-u,q=haut?10-u:u,o=haut?'−':'+';return[x===b?`${t} = ${F(a)} × ${F(k)} ${o} ${F(a)} × ${q}`:`${t} = ${F(k)} × ${F(b)} ${o} ${q} × ${F(b)}`,[`= ${F(k*y)} ${o} ${F(q*y)} = ${F(r)}`]]};
const det=(a,o,b)=>o==='+'?(a<b?pasA(b,1,a):pasA(a,1,b)):o==='−'?pasA(a,-1,b):o==='×'?foisA(a,b):[`${F(b)} × ${F(a/b)} = ${F(a)}`,[`donc ${F(a)} ÷ ${F(b)} = ${F(a/b)}`]];
const vraiFaux=(vrai,af,l)=>[vrai?'C’était vrai :':`C’était faux, ce n’est pas ${F(af)} :`,...l];
const facteur=n=>{for(let i=2;i*i<=n;i++)if(n%i===0)return i;return n},compose=n=>`${n} = ${facteur(n)} × ${n/facteur(n)}`;
const deux=l=>{const r=[];for(let i=0;i<l.length;i+=2)r.push([l.slice(i,i+2).join(', ')]);return r};

const CHASSE=[['3 × 5',15],['2 × 7',14],['3 × 7',21],['4 × 7',28],['2 × 9',18],['3 × 11',33],['4!',24,'4 × 3 × 2 × 1'],['5!',120,'5 × 4 × 3 × 2 × 1'],['3! × 2',12,'6 × 2'],['3! × 5',30,'6 × 5'],['3! × 7',42,'6 × 7'],['2⁴',16,'2 × 2 × 2 × 2'],['2⁵',32,'2 × 2 × 2 × 2 × 2'],['3³',27,'3 × 3 × 3'],['6²',36,'6 × 6'],['2² × 5',20,'4 × 5'],['2³ × 3',24,'8 × 3'],['3² × 5',45,'9 × 5'],['5! ÷ 8',15,'120 ÷ 8'],['4! ÷ 2',12,'24 ÷ 2'],['√144',12,'√(12 × 12)'],['√196',14,'√(14 × 14)']];
// Conversions de Cauchemar : [grande unité, petite unité, combien de petites dans une grande, le détail, valeurs imposées (durées, vitesses)].
const CONV=[['m³','L',1e3,'1 m³ = 1 000 dm³, et 1 dm³ = 1 L'],['m³','cL',1e5,'1 m³ = 1 000 L, et 1 L = 100 cL'],['m³','cm³',1e6,'1 m³ = 100 × 100 × 100 cm³'],['L','mm³',1e6,'1 L = 1 dm³ = 100 × 100 × 100 mm³'],['hL','cm³',1e5,'1 hL = 100 L, et 1 L = 1 000 cm³'],
  ['ha','cm²',1e8,'1 ha = 10 000 m², et 1 m² = 10 000 cm²'],['ha','dm²',1e6,'1 ha = 10 000 m², et 1 m² = 100 dm²'],['km²','m²',1e6,'1 km² = 1 000 × 1 000 m²'],['km²','ha',100,'1 km² = 1 000 000 m², et 1 ha = 10 000 m²'],['m²','mm²',1e6,'1 m² = 1 000 × 1 000 mm²'],['t','g',1e6,'1 t = 1 000 kg, et 1 kg = 1 000 g'],
  ['j','s',86400,'1 j = 24 h, et 1 h = 3 600 s',[.25,.5,1.5,2,3]],['sem.','min',10080,'1 semaine = 7 j, et 1 j = 1 440 min',[.5,1.5,2,3]],['m/s','km/h',3.6,'1 m/s = 3 600 m en une heure',[2.5,5,7.5,12.5,15,25,35,45]]];
const L=[
{id:'a_fois',n:'Le dojo',v:'Casse la planche !',fam:'calcul',but:'Multiplications de tête',c:'#7a2f2f',t:8,f(G){
  G.bg(FOND.bandes('#7a2f2f','#873737',150,0)+FOND.sol(640,'#d9a566','#f0c48a'));
  let a,b;if(nv(G)===0){a=un([2,3,4,5,10]);b=entre(3,9)}else if(nv(G)===1){a=entre(12,29);b=entre(3,9)}else{a=entre(12,39);b=un([11,12,13,14,15,16,18,19,21,25])}if(Math.random()<.5)[a,b]=[b,a];const plus=piege(G,.3),n=plus?a+b:a*b;
  const bois=g=>`<path d="${g?'M-360 -110H-10L20 -40L-20 30L14 110H-360Z':'M360 -110H-10L20 -40L-20 30L14 110H360Z'}" fill="#d9a566" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>`;
  const p1=G.sp(bois(1),500,280),p2=G.sp(bois(0),500,280),pl=G.sp(R(-360,-110,720,220,4,'#d9a566',INK,8)+`<path d="M-330 -58H60M-140 62H330M180 -34H330" stroke="#b9813f" stroke-width="6" stroke-linecap="round"/>`,500,280),tx=G.sp(T(a+(plus?' + ':' × ')+b,0,6,140),500,280);
  if(G.inferno)vu(G,1.3).then(ok=>ok&&efface(G,tx));
  const c=reponse(G,n,nv(G)?[a*(b-1),(a-1)*b,a*b+a,n+b]:[plus?a*b:a+b,n+a],{gagne:async()=>{FX.frappe();tx.oter();pl.oter();p1.va({x:330,r:-24,y:360},260);p2.va({x:670,r:24,y:360},260);await G.att(230)}});
  return{...c,exp:()=>plus?['Attention, c’était une addition :',...det(a,'+',b)]:det(a,'×',b),b:au(G,2.6,5.5,10),dire:['combien']};
}},
{id:'a_moins',n:'La presse',v:'Vite, combien ?',fam:'calcul',but:'Soustractions de tête',c:'#33475c',t:8,f(G){
  G.bg(FOND.bandes('#33475c','#3b526a',90,45)+FOND.sol(480,'#22303f','#4e6880'));
  let a,b;if(nv(G)===0){a=entre(12,39);b=entre(2,9)}else if(nv(G)===1){a=entre(121,480);b=entre(35,a-20)}else{a=un([1000,2000,5000,entre(1100,4900)]);b=entre(130,Math.min(a-60,1900))}const plus=piege(G,.3),n=plus?a+b:a-b;
  const pr=G.sp(`<rect x="-60" y="-700" width="120" height="640" fill="#8fa3b5" stroke="${INK}" stroke-width="7"/>`+R(-400,-70,800,80,14,'#e8385a',INK,8)+[...Array(9)].map((_,i)=>`<path d="M${-380+i*86} 10l38 34l38 -34Z" fill="#fff" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`).join(''),500,60);
  const ex=op(G,nf(a)+(plus?' + ':' − ')+nf(b),370,'#fff7e3',660,180).set({s:1});pr.devant();
  // Cauchemar : les deux nombres passent l'un après l'autre, jamais ensemble.
  if(G.inferno){const pa=t=>ex.html(pancarte(660,180,'#fff7e3')+T(t,0,6,112)),tout=ex.dans.innerHTML;pa('');
    return{...apres(G,'Combien ?',async()=>{pa(nf(a));FX.tic(2);await G.att(duree(G,1.1));pa('');await G.att(150);pa('− '+nf(b));FX.tic(4);await G.att(duree(G,1.2));pa('= ?');rendre(G,()=>ex.html(tout))},()=>clavier(G,n,{gagne:async()=>{await pr.va({y:-80},220)}})),exp:()=>det(a,'−',b),b:8,tick(){pr.set({y:60+175*Math.min(1,(G.tc||0)/G.tmax)})}}}
  const c=reponse(G,n,nv(G)===0?[plus?a-b:a+b,n+10]:[n+10,n-10,n+100,Math.abs(Math.floor(a/10)-Math.floor(b/10))*10+Math.abs(a%10-b%10)],{gagne:async()=>{await pr.va({y:-80},220)}});
  return{...c,exp:()=>plus?['Attention, c’était une addition :',...det(a,'+',b)]:det(a,'−',b),b:au(G,2.8,7.5,9),dire:['combien'],tick(){pr.set({y:60+175*Math.min(1,(G.tc||0)/G.tmax)})}};
}},
{id:'a_flash',n:'Le flash',v:'Additionne tout !',fam:'calcul',but:'Additionner des nombres qui défilent',c:'#141033',t:5,f(G){
  G.bg(FOND.rayons('#141033','#1c1747',500,290));const N=au(G,3,4,5),d=au(G,900,1450,2000)*defile(G);
  const l=[...Array(N)].map(()=>nv(G)===0?entre(2,9):nv(G)===1?entre(6,29):entre(12,69)),n=l.reduce((a,b)=>a+b,0);
  G.sp(R(-300,-160,600,320,40,'#050313',INK,10)+`<rect x="-282" y="-142" width="564" height="284" rx="28" fill="none" stroke="#ff5fd0" stroke-width="6"/>`,500,290);
  const e=G.sp('',500,295),pts=G.sp('',500,410);let pret=false,c=null;G.attend=true; // la mèche ne brûle qu'une fois tout affiché
  // Cauchemar : on demande le total sans un des nombres passés, et on n'apprend lequel qu'à la fin. Il faut donc toujours additionner ET retenir.
  const rg=G.inferno?al(N-1):-1,sans='Le total sans le '+(rg?rg+1+'e':'1er')+' ?';
  const mo=(t,co='#8effc0')=>e.html(T(t,0,0,190,co));
  (async()=>{await G.att(G.demo?900:500);for(const[i,x]of l.entries()){mo((i?'+':'')+x,VIVES[i%4]);e.set({s:1.25});e.va({s:1},120);FX.tic(i*2);pts.html(l.map((_,j)=>C((j-(N-1)/2)*34,0,9,j<=i?'#ff5fd0':'#4a4470')).join(''));await G.att(d-90);e.html('');await G.att(90)}
    if(rg>=0){mo('');e.html(T('= ? sans le '+(rg?rg+1+'e':'1er'),0,0,62,'#fff'));pts.html(l.map((_,j)=>C((j-(N-1)/2)*34,0,j===rg?14:9,j===rg?'#ffd21f':'#4a4470')).join(''));consigne(G,sans);c=clavier(G,n-l[rg]);G.attend=false;pret=true;return}
    mo('= ?','#fff');c=reponse(G,n,[n-l[0],n+l[N-1],n+10,n-10]);G.attend=false;pret=true})();
  return{...(G.inferno?{verbe:'Additionne, et retiens tout !'}:{}),exp:()=>{if(rg>=0)return[l.join(' + ')+' = '+n,[`Sans le ${rg?rg+1+'e':'1er'} : ${n} − ${l[rg]} = ${n-l[rg]}`]];let s=0;const c=l.map(x=>s+=x);return['Pas à pas : '+c.join(', '),[l.join(' + ')+' = '+n]]},b:G.inferno?4.5:au(G,1.8,2.5,3.5),dire:[],next:()=>pret?c.next():null,montre:async()=>{while(!pret)await G.att(80);e.html(T(l.join(rg>=0?'  ':'+'),0,0,N>4?58:N>3?72:90,'#fff'));await G.att(900);await c.montre()}};
}},
{id:'a_soldes',n:'Les soldes',v:'Quel prix ?',fam:'mesures',but:'Calculer une remise en pourcentage',c:'#ff5f8f',t:9,f(G){
  G.bg(FOND.rayons('#ff5f8f','#ff7aa2',500,270));let p,r,n;
  do{r=au(G,un([10,20,50,50]),un([10,15,20,25,30,40]),un([5,12,15,35,45,60,70]));p=au(G,entre(2,10)*10,entre(4,50)*5,entre(4,60)*10);n=p*(100-r)/100}while(!Number.isInteger(n));
  // Cauchemar : trois articles, et on n'apprend lequel il faut payer qu'une fois les étiquettes cachées.
  if(G.inferno){const art=mele([['Le pull','du pull'],['Le jean','du jean'],['Le sac','du sac'],['La veste','de la veste'],['Le vélo','du vélo'],['La montre','de la montre']]).slice(0,3),q=al(3),L3=[];
    while(L3.length<3){if(L3.length===q){L3.push([p,r]);continue}const a=entre(4,60)*10,b=un([5,12,15,35,45,60,70]);if(a!==p&&b!==r&&!L3.some(x=>x[0]===a||x[1]===b))L3.push([a,b])}
    const et=L3.map(([a,b],i)=>{const s=G.sp(R(-145,-165,290,330,30,'#ffd21f',INK,8)+T(art[i][0],0,-108,50)+T(a+' €',0,-16,84)+R(-110,50,220,86,22,'#e8243f',INK,6)+T('−'+b+' %',0,96,60,'#fff'),190+i*310,310,.3);s.va({s:1},200+i*60,'back');return s}),re=p*r/100;
    return{...apres(G,`Prix soldé ${art[q][1]} ?`,async()=>{await G.att(duree(G,5.2));efface(G,...et)},()=>{const t=grand(G,art[q][0]+' soldé'+(art[q][0].startsWith('La')?'e':'')+' ?');rendre(G,()=>t.oter());return clavier(G,n,{f:v=>nf(v)+' €'})}),
      b:8.6,exp:()=>[`${art[q][0]} : ${F(p)} €, moins ${r} %`,`${r} % de ${F(p)} € = ${F(re)} €`,[`${F(p)} − ${F(re)} = ${F(n)} €`]]}}
  G.sp(`<path d="M-330 0L-230 -130H330V130H-230Z" fill="#ffd21f" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/><circle cx="-225" r="22" fill="#ff5f8f" stroke="${INK}" stroke-width="7"/>`+T(nf(p)+' €',70,4,130),420,290,1,-4);
  const b=G.sp(`<path d="${[...Array(24)].map((_,i)=>{const q=i%2?92:120,a=i/24*TAU;return(i?'L':'M')+(q*Math.cos(a)).toFixed(0)+' '+(q*Math.sin(a)).toFixed(0)}).join('')}Z" fill="#e8243f" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>`+T('−'+r+' %',0,4,62,'#fff'),800,220,.2,10);b.va({s:1.15},300,'back');
  const c=reponse(G,n,[p*r/100,p-r,n+10,n-10].filter(x=>x>0),{f:v=>nf(v)+' €'});
  const re=p*r/100;return{...c,exp:()=>[...(r===50?[`50 %, c’est la moitié : ${F(re)} €`]:r===25?[`25 %, c’est le quart : ${F(p)} ÷ 4 = ${F(re)} €`]:r===10?[`10 % de ${F(p)} € = ${F(re)} €`]:[`10 % de ${F(p)} € = ${F(p/10)} €`,`${r} % = ${F(r/10)} × ${F(p/10)} = ${F(re)} €`]),[`${F(p)} − ${F(re)} = ${F(n)} €`]],b:au(G,2.8,6.5,8),dire:['combien']};
}},
{id:'a_gros',n:'Le bras de fer',v:'Le plus grand !',fam:'nombres',but:'Comparer fractions, décimaux et pourcentages',c:'#a04be0',t:7,f(G){
  G.bg(FOND.bandes('#a04be0','#ab5ce8',120,60)+FOND.sol(560,'#5b2590','#7a3bb8'));
  const fr=(a,b)=>({x:a/b,t:`${a}/${b} ${Number.isInteger(a/b*100)?'=':'≈'} ${nf(Math.round(a/b*100)/100)}`,m:T(a,0,-52,100)+`<path d="M-56 4H56" stroke="${INK}" stroke-width="10" stroke-linecap="round"/>`+T(b,0,62,100)}),de=x=>({x,t:nf(x),m:T(nf(x),0,4,88)}),pc=x=>({x:x/100,t:`${x} % = ${nf(x/100)}`,m:T(x+' %',0,4,84)});
  const tire1=()=>{const q=Math.random();if(nv(G)===0){return q<.5?fr(...un([[1,2],[1,4],[3,4],[1,5],[1,10]])):de(entre(1,9)/10)}
    if(q<.45){const b=entre(3,nv(G)===1?9:13);return fr(entre(1,b-1),b)}return q<.75?de(entre(11,95)/100):pc(entre(11,95))};
  // Ultra hardcore : les deux plus grands parmi six (une chance sur quinze au hasard, au lieu d'une sur trois).
  if(G.ultra){let l,s,g=0;do{l=[...Array(6)].map(tire1);s=[...l].sort((a,b)=>b.x-a.x);g++}while(g<3000&&(s[1].x-s[2].x<.03||s[1].x-s[2].x>.2||s.some((o,i)=>i&&s[i-1].x-o.x<.004)));
    const bons=s.slice(0,2),its=l.map((o,i)=>({o,sp:G.sp(`<g transform="scale(.72)">${R(-150,-135,300,270,34,VIVES[i%6])+R(-125,-110,250,220,24,'#fff')+o.m}</g>`,200+(i%3)*300,215+(i>2?215:0),.3)}));
    its.forEach((c,i)=>{c.sp.va({s:1},200+i*40,'back');c.sp.w=95;c.sp.tap=()=>{c.sp.tap=null;if(bons.includes(c.o)){c.pris=true;FX.frappe();decouvre(c.sp);c.h=G.halo(c.sp,95);if(its.filter(z=>z.pris).length===2){G.vif=false;G.att(200).then(()=>G.juste(c.sp))}}else{c.sp.va({o:.3},200);G.faux('erreur',c.sp)}}});
    // Cauchemar : les cartes se retournent, puis deux paires changent de place sous les yeux du joueur.
    if(G.inferno)(async()=>{G.prep=true;its.forEach(c=>{const t=c.sp.tap;if(t)c.sp.tap=()=>{if(!G.prep)t()}});if(!await vu(G,7))return;its.forEach(c=>couvre(G,c.sp,dosC(216,194,26)));FX.whoosh();consigne(G,'Suis les cartes !');await G.att(500);
      let der=[];for(let n=0;n<3;n++){let a,b,g=0;do[a,b]=mele(its);while(g++<50&&(!bons.includes(a.o)&&!bons.includes(b.o)||der.includes(a)&&der.includes(b)));der=[a,b];const pa=[a.sp.x,a.sp.y],pb=[b.sp.x,b.sp.y],ms=Math.max(420,duree(G,.65));FX.tic(n*3);a.sp.devant();
        await Promise.all([a.sp,a.h].filter(Boolean).map(s=>s.va({x:pb[0],y:pb[1]},ms,'io')).concat([b.sp,b.h].filter(Boolean).map(s=>s.va({x:pa[0],y:pa[1]},ms,'io'))));await G.att(90)}
      consigne(G,'Les DEUX plus grands !');G.prep=false})();
    const reste=()=>its.filter(c=>bons.includes(c.o)&&!c.pris);
    return{verbe:G.inferno?'Repère les 2 plus grands !':'Les DEUX plus grands !',b:G.inferno?8.5:9.5,dire:[],expy:600,next:()=>{const c=reste()[0];return c?{x:c.sp.x,y:c.sp.y,sp:c.sp}:null},montre:async()=>{reste().forEach(c=>G.halo(c.sp,95));await G.att(900)},exp:()=>['Les suivants : '+s.slice(2,4).map(o=>o.t).join(', '),[bons.map(o=>o.t).join(', ')]]}}
  let l,g=0;const ec=au(G,.12,.05,.03);do{l=[tire1(),tire1(),tire1()];g++}while(g<900&&(()=>{const s=l.map(o=>o.x).sort((a,b)=>b-a);return s[0]-s[1]<ec||s[1]-s[2]<ec||(nv(G)&&s[0]-s[1]>.22)})());
  const petit=piege(G,.4),mx=(petit?Math.min:Math.max)(...l.map(o=>o.x)),its=l.map((o,i)=>{const s=G.sp(R(-125,-150,250,300,34,VIVES[i+(i>1?1:0)])+R(-100,-125,200,250,24,'#fff')+o.m,190+i*310,350,.3);s.va({s:1},220+i*70,'back');return{v:o.x,sp:s}});
  const c=G.choix(its,mx,{r:140,gagne:async it=>{FX.frappe();await it.sp.va({y:it.sp.y-60,s:1.15},200,'back')}});
  return{...c,verbe:petit?'Le plus PETIT !':'Le plus grand !',b:au(G,3,4.5,5.5),dire:[],expy:610,exp:()=>[petit?'On cherchait le plus petit. Tout en décimaux :':'Tout en nombres décimaux :',[[...l].sort((a,b)=>petit?a.x-b.x:b.x-a.x).map(o=>o.t).join(petit?' &lt; ':' &gt; ')]]};
}},
{id:'a_suite',n:'Le code secret',v:'La suite ?',fam:'nombres',but:'Trouver la règle d’une suite',c:'#0f6e6e',t:9,f(G){
  G.bg(FOND.damier('#0f6e6e','#117878',80));
  // S : la suite, sa règle en mots, et le dernier calcul (nombre d'avant, celui d'encore avant, rang).
  const S=(f,regle,fin)=>Object.assign(f,{regle,fin});
  const R0=[()=>{const a=entre(1,12),r=un([2,3,4,5,10]);return S(i=>a+r*i,`On ajoute ${r} à chaque fois.`,p=>`${p} + ${r}`)},()=>{const a=entre(42,60),r=un([2,3,5,10]);return S(i=>a-r*i,`On retire ${r} à chaque fois.`,p=>`${p} − ${r}`)},()=>{const a=entre(1,5);return S(i=>a*2**i,'On double à chaque fois.',p=>`2 × ${p}`)}],R1=[()=>{const a=entre(1,5),q=un([2,3]);return S(i=>a*q**i,q===2?'On double à chaque fois.':'On multiplie par 3 à chaque fois.',p=>`${q} × ${p}`)}],
    R2=[()=>{const a=entre(0,3);return S(i=>(i+1+a)**2,`Des carrés : ${a+1} × ${a+1}, ${a+2} × ${a+2}, ${a+3} × ${a+3}…`,(p,pp,N)=>`${N+1+a} × ${N+1+a}`)},()=>{const a=entre(1,9);return S(i=>a+i*(i+1)/2,'On ajoute 1, puis 2, puis 3, puis 4…',(p,pp,N)=>`${p} + ${N}`)},()=>{const a=entre(1,4),b=entre(2,6),m=[a,b];for(let i=2;i<9;i++)m.push(m[i-1]+m[i-2]);return S(i=>m[i],'Chaque nombre est la somme des deux d’avant.',(p,pp)=>`${pp} + ${p}`)},()=>{const a=entre(1,4),k=entre(1,3),m=[a];for(let i=1;i<9;i++)m.push(m[i-1]*2+k);return S(i=>m[i],`On double, puis on ajoute ${k}.`,p=>`2 × ${p} + ${k}`)}],
    R3=[()=>{const a=entre(2,20),p=entre(4,9),q=entre(1,p-2),m=[a];for(let i=1;i<9;i++)m.push(m[i-1]+(i%2?p:-q));return S(i=>m[i],`On ajoute ${p}, puis on retire ${q}, et on recommence.`,(x,y,N)=>x+(N%2?` + ${p}`:` − ${q}`))},()=>{const a=entre(1,3);return S(i=>(i+a)**3,`Des cubes : ${a} × ${a} × ${a}, ${a+1} × ${a+1} × ${a+1}…`,(p,pp,N)=>`${N+a} × ${N+a} × ${N+a}`)},()=>{const a=entre(1,4),m=[a];for(let i=1;i<9;i++)m.push(i%2?m[i-1]*2:m[i-1]+3);return S(i=>m[i],'On double, puis on ajoute 3, et on recommence.',(p,pp,N)=>N%2?`2 × ${p}`:`${p} + 3`)},()=>{const a=entre(1,4),b=entre(20,40);return S(i=>i%2?b-3*(i>>1):a+4*(i>>1),'Deux suites mêlées : un nombre sur deux, + 4 et − 3.',(p,pp,N)=>pp+(N%2?' − 3':' + 4'))}];
  const g=un(au(G,R0,[...R1,...R2],[...R2,...R3,...R3]))(),N=nv(G)===2?6:4,s=[...Array(N+1)].map((_,i)=>g(i)),n=s[N],w=Math.min(168,900/(N+1)-10);
  const zs=[];s.forEach((x,i)=>{const z=zs[i]=G.sp(R(-w/2,-70,w,140,22,i===N?'#ffd21f':'#eafff6')+(i===N?`<g class="pulse">${T('?',0,4,96)}</g>`:T(nf(x),0,4,String(x).length>3?46:N>5?58:72)),500+(i-N/2)*(w+10),290,.2);z.va({s:1},160+i*60,'back')});
  // Cauchemar : les nombres passent un par un, jamais plus de trois visibles à la fois.
  if(G.inferno){const dos=dosC(w,140,22);zs.slice(0,N).forEach(z=>couvre(G,z,dos));return{...apres(G,'La suite ?',async()=>{for(let i=0;i<=N;i++){if(i<N){decouvre(zs[i]);FX.tic(i*2)}if(i>2)couvre(G,zs[i-3],dos);await G.att(duree(G,i<N?1:.5))}couvre(G,zs[N-2],dos);couvre(G,zs[N-1],dos)},()=>clavier(G,n)),exp:()=>[g.regle,[`${g.fin(s[N-1],s[N-2],N)} = ${nf(n)}`]],b:9}}
  const c=reponse(G,n,[2*s[N-1]-s[N-2],s[N-1]+s[1]-s[0],n+1,n-1].filter(x=>x>0));
  return{...c,exp:()=>[g.regle,[`${g.fin(s[N-1],s[N-2],N)} = ${nf(n)}`]],b:au(G,4,7,10),dire:[]};
}},
{id:'a_signe',n:'Le signe caché',v:'Quel signe ?',fam:'calcul',but:'Retrouver l’opération',c:'#2f6fe0',t:6,f(G){
  G.bg(FOND.pois('#2f6fe0','#3f7dea',18,90));const S={'+':(a,b)=>a+b,'−':(a,b)=>a-b,'×':(a,b)=>a*b,'÷':(a,b)=>a/b};
  // Ultra hardcore : deux signes à trouver, × et ÷ passant avant + et − (une chance sur seize au hasard).
  if(G.ultra){const K=Object.keys(S),fort=o=>o==='×'||o==='÷',ev=(a,o,b,q,c)=>fort(q)&&!fort(o)?S[o](a,S[q](b,c)):S[q](S[o](a,b),c);let a,b,c,o,q,r,g=0;
    do{o=un(K);q=un(K);a=entre(4,40);b=entre(2,12);c=entre(2,9);r=ev(a,o,b,q,c)}while(g++<5000&&(o===q||r<0||r>400||!Number.isInteger(r)||!Number.isInteger(fort(q)&&!fort(o)?S[q](b,c):S[o](a,b))||K.flatMap(x=>K.map(y=>ev(a,x,b,y,c))).filter(z=>Math.abs(z-r)<1e-6).length!==1));
    G.sp(pancarte(920,200),500,270);const nb=[[a,130],[b,370],[c,610],['= '+r,800]].map(([t,x])=>G.sp(T(t,0,4,86),x,270)),bon=[o,q],mis=[];if(G.inferno)vu(G,3).then(ok=>ok&&efface(G,...nb));
    const cs=[250,490].map(x=>G.sp('',x,270)),peins=(co='#ffd21f',l=mis)=>cs.forEach((z,i)=>z.html(R(-46,-52,92,104,18,l[i]?co:i===l.length?'#ffd21f':'#ffe99a',INK,6)+T(l[i]||'?',0,4,74)));peins();
    // Toucher le premier signe posé l'enlève.
    cs[0].w=44;cs[0].tap=()=>{if(mis.length===1){mis.pop();FX.retire();peins()}};
    const its=K.map((k,i)=>({k,sp:G.sp(C(0,0,82,VIVES[i])+T(k,0,2,124,'#fff','stroke="'+INK+'" stroke-width="14" paint-order="stroke"'),155+i*230,540)}));
    its.forEach(t=>{t.sp.w=76;t.sp.tap=()=>{if(mis.length>1)return;mis.push(t.k);t.sp.set({s:.9});t.sp.va({s:1},120);FX.pose(mis.length*3);peins();if(mis.length<2)return;if(mis[0]===o&&mis[1]===q){G.vif=false;peins('#8effa8');FX.cloche();G.att(220).then(()=>G.juste(cs[1]))}else{peins('#ffb3c4');G.faux('erreur',cs[1]);if(!G.fini){mis.length=0;peins()}}}});
    const p=fort(q)&&!fort(o),m=p?S[q](b,c):S[o](a,b);
    return{verbe:'Quels signes ?',b:12,dire:[],next:()=>{if(mis.length>1)return null;const t=its.find(t=>t.k===bon[mis.length]);return{x:t.sp.x,y:t.sp.y,sp:t.sp}},montre:async()=>{peins('#8effa8',bon);await G.att(1100)},exp:()=>[...(p?['× et ÷ passent avant + et −.']:[]),p?`${b} ${q} ${c} = ${m}`:`${a} ${o} ${b} = ${m}`,[p?`${a} ${o} ${m} = ${r}`:`${m} ${q} ${c} = ${r}`]]}}let a,b,c0,s,txt;
  const bon=()=>Object.keys(S).filter(k=>S[k](a,b)===c0);
  do{s=un(Object.keys(S));b=au(G,entre(2,6),entre(2,12),entre(3,19));a=s==='÷'?b*au(G,entre(2,9),entre(3,15),entre(4,24)):au(G,entre(3,12),entre(11,60),entre(15,90));c0=S[s](a,b)}while(bon().length!==1||c0<0||!Number.isInteger(c0));
  // Au niveau Génie, une seconde opération s'ajoute.
  let suite='',k=0;const r0=c0;if(nv(G)===2){k=entre(3,15);suite=' + '+k;c0+=k}
  txt=[String(a),b+suite,'= '+nf(c0)];
  G.sp(pancarte(920,200),500,270);const x=nv(G)===2?[-330,-20,320]:[-280,30,300];txt.forEach((t,i)=>G.sp(T(t,0,4,nv(G)===2?80:104),500+x[i],270));
  const tr=G.sp(R(-46,-52,92,104,18,'#ffd21f',INK,6)+T('?',0,4,74),500+(nv(G)===2?-205:-125),270);
  const its=Object.keys(S).map((k,i)=>({v:k,sp:G.sp(C(0,0,82,VIVES[i])+T(k,0,2,124,'#fff','stroke="'+INK+'" stroke-width="14" paint-order="stroke"'),155+i*230,540)}));
  const c=G.choix(its,s,{r:96,gagne:async it=>{tr.html(R(-46,-52,92,104,18,'#8effa8',INK,6)+T(s,0,4,92));FX.cloche();await tr.bond(1.2,180)}});
  return{...c,exp:()=>k?[`On retire d’abord ${k} : ${c0} − ${k} = ${r0}`,[`${a} ${s} ${b} = ${r0}`]]:['Sinon : '+Object.keys(S).filter(z=>z!==s&&Number.isInteger(S[z](a,b))).map(z=>`${a} ${z} ${b} = ${nf(S[z](a,b))}`).join(', '),[`${a} ${s} ${b} = ${nf(r0)}`]],b:au(G,2.8,4.5,8),dire:[]};
}},
{id:'a_compte',n:'Le compte est bon',v:'Fais le total !',fam:'calcul',but:'Choisir des nombres qui font le total',geste:true,c:'#e0702a',t:10,f(G){
  G.bg(FOND.rayons('#e0702a','#e87d3a',500,170));const N=au(G,2,3,3),K=6,mx=au(G,15,39,79);let l;do l=mele([...Array(80).keys()].slice(au(G,3,5,11),mx+1)).slice(0,K);while(new Set(l).size<K);
  const sol=l.slice(0,N),n=sol.reduce((a,b)=>a+b,0),ti=mele(l);G.sp(pancarte(300,150,'#ffd21f')+T(n,0,4,116),500,185);
  const lab=G.sp('',500,640);const maj=()=>{const s=its.filter(o=>o.on).reduce((a,o)=>a+o.v,0);lab.html(s&&!nuit?TO(s,0,0,52,'#fff'):'');return s};
  let nuit=false;const dos=dosC(240,136,30),dosV=dos.replace('#3a1030','#1c7a3a');const pe=(v,on)=>R(-120,-68,240,136,30,on?'#8effa8':'#fff')+T(v,0,4,84);
  const its=ti.map((v,i)=>({v,on:false,sp:G.sp(pe(v,false),220+(i%3)*280,365+Math.floor(i/3)*165)}));
  its.forEach(o=>{o.sp.w=100;o.sp.tap=()=>{o.on=!o.on;if(nuit){decouvre(o.sp);couvre(G,o.sp,o.on?dosV:dos)}FX.pose(its.filter(x=>x.on).length*3);o.sp.html(pe(o.v,o.on));o.sp.bond(1.08,120);const s=maj();
    if(s===n){its.forEach(x=>x.sp.tap=null);G.vif=false;FX.cloche();G.att(180).then(()=>G.juste({x:500,y:300}))}else if(s>n||nuit&&its.filter(x=>x.on).length===N){G.faux('trop',o.sp);if(!G.fini){its.forEach(x=>{x.on=false;x.sp.html(pe(x.v,false));if(nuit){decouvre(x.sp);couvre(G,x.sp,dos)}});maj()}}}});
  const bon=()=>its.find(o=>sol.includes(o.v)&&!o.on);
  // Cauchemar : les nombres se cachent pour de bon. Une case choisie devient verte, sans montrer son nombre ni le total : sinon il suffirait de les retourner une à une. La troisième case valide la réponse, même si le total est trop petit : pas de tâtonnement gratuit.
  if(G.inferno)vu(G,3.8).then(ok=>{if(ok){nuit=true;FX.whoosh();its.forEach(o=>couvre(G,o.sp,o.on?dosV:dos));lab.html('')}});
  return{expy:185,exp:()=>{const u=sol.map(x=>x%10),t=u.reduce((a,b)=>a+b,0);return[`Unités : ${u.join(' + ')} = ${t}, ça finit par ${n%10}.`,[`${sol.join(' + ')} = ${n}`]]},verbe:'Fais '+n,b:au(G,3.5,7.5,12),dire:[],next:()=>{const m=its.find(o=>o.on&&!sol.includes(o.v))||bon();return m?{x:m.sp.x,y:m.sp.y,sp:m.sp}:null},montre:async()=>{its.forEach(o=>{o.on=sol.includes(o.v);o.sp.html(pe(o.v,o.on))});maj();await G.att(1200)}};
}},
{id:'a_vrai',n:'Le détecteur',v:'Vrai ou faux ?',fam:'calcul',but:'Repérer un calcul faux d’un coup d’œil',c:'#1c7a4a',t:6,f(G){
  G.bg(FOND.rayons('#1c7a4a','#228655',500,260));
  // Ultra hardcore : deux calculs faux à repérer parmi six (une chance sur quinze au hasard, au lieu d'une sur deux).
  if(G.ultra){const vus=new Set(),l=mele(G.inferno?[0,0,1,1]:[0,0,1,1,1,1]).map(ok=>{let a,o,b,r;do{o=un(['×','×','+','−','÷']);if(o==='×'){a=entre(6,19);b=entre(4,9)}else if(o==='÷'){b=entre(4,9);a=b*entre(6,19)}else{a=entre(120,390);b=entre(35,o==='−'?a-40:190)}r=OPS[o](a,b)}while(vus.has(r));vus.add(r);
      const af=ok?r:un(o==='×'?[r+10,r-10,r+b,r-b]:o==='÷'?[r+1,r-1,r+2]:[r+10,r-10,r+1,r-1]);return{ok,a,o,b,r,af}});
    // Cauchemar : quatre calculs sans résultat, puis les quatre résultats sans calcul. Deux sont faux.
    if(G.inferno){const ca=(t,c='#fff7e3')=>R(-215,-85,430,170,30,c)+T(t,0,4,82),its=l.map((o,i)=>{const s=G.sp(ca(`${o.a} ${o.o} ${o.b}`),i%2?730:270,230+(i>>1)*205,.3);s.va({s:1},180+i*40,'back');s.w=80;return{o,sp:s}}),reste=()=>its.filter(z=>!z.o.ok&&!z.pris),d=apres(G,'Trouve les 2 FAUX !',async()=>{await G.att(duree(G,9));FX.whoosh();its.forEach(z=>z.sp.html(ca('= '+z.o.af,'#ffe58a')));rendre(G,()=>its.forEach(z=>z.sp.html(R(-215,-85,430,170,30,'#fff7e3')+T(`${z.o.a} ${z.o.o} ${z.o.b} = ${z.o.af}`,0,4,54))))},()=>{
        its.forEach(z=>z.sp.tap=()=>{z.sp.tap=null;if(!z.o.ok){z.pris=true;FX.frappe();G.sp(`<g transform="scale(.62)">${buzzer('#e8385a',croix)}</g>`,z.sp.x+180,z.sp.y-50);if(!reste().length){G.vif=false;G.att(200).then(()=>G.juste(z.sp))}}else{z.sp.va({o:.35},200);G.faux('erreur',z.sp)}});
        return{next:()=>{const z=reste()[0];return z?{x:z.sp.x,y:z.sp.y,sp:z.sp}:null},montre:async()=>{reste().forEach(z=>G.sp(R(-223,-93,446,186,34,'none','#2bb84f',14),z.sp.x,z.sp.y));await G.att(1000)}}});
      return{...d,verbe:'Calcule et retiens !',b:8,expy:610,exp:()=>['Les deux faux, corrigés :',[l.filter(o=>!o.ok).map(o=>`${o.a} ${o.o} ${o.b} = ${o.r}`).join(', ')]]}}
    const its=l.map((o,i)=>{const t=`${o.a} ${o.o} ${o.b} = ${o.af}`,s=G.sp(R(-215,-62,430,124,28,'#fff7e3')+T(t,0,4,t.length>13?52:60),i%2?730:270,185+(i>>1)*148,.3);s.va({s:1},180+i*40,'back');s.w=60;return{o,sp:s}}),reste=()=>its.filter(z=>!z.o.ok&&!z.pris);
    its.forEach(z=>z.sp.tap=()=>{z.sp.tap=null;if(!z.o.ok){z.pris=true;FX.frappe();G.sp(`<g transform="scale(.62)">${buzzer('#e8385a',croix)}</g>`,z.sp.x+185,z.sp.y-34);if(!reste().length){G.vif=false;G.att(200).then(()=>G.juste(z.sp))}}else{z.sp.va({o:.35},200);G.faux('erreur',z.sp)}});
    return{verbe:'Trouve les 2 calculs FAUX !',b:14,dire:[],expy:610,next:()=>{const z=reste()[0];return z?{x:z.sp.x,y:z.sp.y,sp:z.sp}:null},montre:async()=>{reste().forEach(z=>G.sp(R(-223,-70,446,140,34,'none','#2bb84f',14),z.sp.x,z.sp.y));await G.att(1000)},exp:()=>['Les deux faux, corrigés :',[l.filter(o=>!o.ok).map(o=>`${o.a} ${o.o} ${o.b} = ${o.r}`).join(', ')]]}}
  let a,b,r,t;const q=al(3);
  if(q===0){a=au(G,entre(2,6),entre(6,19),entre(13,29));b=au(G,entre(2,9),entre(4,9),entre(11,19));r=a*b;t=a+' × '+b}
  else if(q===1){a=au(G,entre(11,29),entre(60,300),entre(300,1900));b=au(G,entre(2,9),entre(35,190),entre(150,900));r=a+b;t=nf(a)+' + '+nf(b)}
  else{b=au(G,entre(2,5),entre(4,12),entre(6,18));r=au(G,entre(2,9),entre(6,19),entre(11,29));t=nf(b*r)+' ÷ '+b}
  const vrai=Math.random()<.5,af=vrai?r:propose(r,q===0?[r+a,r-b,r+10]:[r+10,r-10]).find(x=>x!==r);
  G.sp(pancarte(860,250),500,265,.3).va({s:1},200,'back');const s=t+' = '+nf(af);G.sp(T(s,0,4,s.length>17?74:s.length>12?90:118),500,268);
  const its=[{v:true,sp:G.sp(buzzer('#2bb84f',coche),300,535)},{v:false,sp:G.sp(buzzer('#e8385a',croix),700,535)}];
  const c=G.choix(its,vrai,{r:120,gagne:async it=>{FX.frappe();await it.sp.va({sy:.8},70);await it.sp.va({sy:1},90)}});
  return{...c,exp:()=>vraiFaux(vrai,af,q===0?det(a,'×',b):q===1?det(a,'+',b):det(b*r,'÷',b)),b:au(G,2.3,3.5,6),dire:['vrai']};
}},
{id:'a_heure',n:'Le dernier train',v:'Quelle heure ?',fam:'mesures',but:'Ajouter ou retirer une durée',c:'#24304a',t:9,f(G){
  G.bg(plein('#24304a')+FOND.bandes('#24304a','#2a3856',140,90)+FOND.sol(640,'#11182a','#3c4c70'));
  const f=x=>{x=(x%1440+1440)%1440;return Math.floor(x/60)+' h '+String(x%60).padStart(2,'0')};
  const h=entre(6,21)*60+au(G,entre(0,3)*15,entre(0,11)*5,entre(1,58)),moins=nv(G)?Math.random()<.45:piege(G),d=au(G,un([15,30,30,60]),entre(9,27)*5,entre(47,219)),n=((moins?h-d:h+d)%1440+1440)%1440;
  const du=d<60?d+' min':Math.floor(d/60)+' h '+String(d%60).padStart(2,'0');
  const ho=G.sp(R(-330,-90,660,180,26,'#0a0e1a',INK,8)+T(f(h),0,4,130,'#ffb01f'),500,200);const z=G.sp(pancarte(440,120,moins?'#ffb3c4':'#b9ffde')+T((moins?'− ':'+ ')+du,0,4,76),500,385,.2);z.va({s:1},260,'back');
  const op=nv(G)?[n]:[n,((h+(moins?d:-d))%1440+1440)%1440];for(const e of mele([60,-60,10,-10,40,-40,20])){const x=((n+e)%1440+1440)%1440;if(op.length<4&&!op.includes(x))op.push(x)};
  const c=G.inferno?(z.va({o:0},1),apres(G,'Quelle heure ?',async()=>{await G.att(duree(G,1.3));efface(G,ho);await G.att(250);z.va({o:1},150)},()=>{vu(G,2).then(ok=>ok&&efface(G,z));return clavier(G,n,{f,ext:'h'})})):parmi(G,mele(op),n,{f,w:226,ext:'h'});// L'explication passe par les heures entières, puis par l'heure pile.
  const exp=()=>{const s=moins?-1:1,o=moins?'−':'+',l=[];let x=h;const va=(m,t)=>{l.push(`${f(x)} ${o} ${t} = ${f(x+s*m)}`);x+=s*m},H=Math.floor(d/60),M=d%60;if(H)va(H*60,H+' h');if(M){const mm=(x%60+60)%60,c=moins?mm:60-mm;if(c&&c<M){va(c,c+' min');va(M-c,M-c+' min')}else va(M,M+' min')}l.push([l.pop()]);return l};
  return{...c,exp,b:G.inferno?9.5:au(G,4,7.5,10),dire:[]};
}},
// Jamais de point d'exclamation après un nombre dans une consigne : il se lirait comme une factorielle.
// La chasse en Ultra hardcore : le nombre est lui-même à calculer. [énoncé, valeur, détail pour l'explication]
{id:'a_multi',n:'La chasse',v:'Attrape-les tous !',fam:'nombres',but:'Multiples, puis nombres premiers',geste:true,c:'#12507a',t:8,f(G){
  G.bg(plein('#12507a')+FOND.pois('#12507a','#175c8b',26,160)+FOND.collines(690,'#e8c98a'));
  const pr=n=>{if(n<2)return false;for(let i=2;i*i<=n;i++)if(n%i===0)return false;return true},// Cauchemar : jamais une factorielle ET une division, les nombres disparaissent déjà.
    eU=G.ultra&&Math.random()<.7?paquet(G.inferno?'chasseI':'chasseU',CHASSE.map(x=>x[0]).filter(x=>!G.inferno||!/!.*÷/.test(x))):null,U=eU&&CHASSE.find(x=>x[0]===eU),prem=G.ultra?!U:nv(G)===2&&Math.random()<.65||nv(G)===1&&Math.random()<.3,k=U?U[1]:prem?0:paquet('chasse'+nv(G),[[2,3,4,5,10],[6,7,8,9,11,12,13,14,15,16],[7,11,12,13,14,16,17,18,19,23]][nv(G)]);
  const mx=prem?au(G,30,50,99):k*(U?Math.min(12,Math.floor(999/k)):au(G,10,12,12)),ok=prem?pr:n=>n%k===0,B=entre(3,4),l=[];let g=0;while(l.filter(ok).length<B){const x=prem?entre(2,mx):k*entre(2,Math.floor(mx/k));if(ok(x)&&!l.includes(x))l.push(x)}
  // Leurres d'Ultra hardcore : multiples d'un diviseur seulement (5 mais pas 15), jamais repérables au dernier chiffre.
  const dv=U?[2,3,5,7,11].filter(p=>k%p===0).map(p=>k/p).filter(d=>d>1):null;
  while(l.length<9&&g++<900){let x=U?(d=>d*entre(2,Math.floor(mx/d)))(un(dv)):prem?un([entre(2,mx)|1,entre(2,mx)|1,entre(4,mx)]):k*entre(2,Math.floor(mx/k))+un([-2,-1,1,2,3]);if(x>1&&!ok(x)&&!l.includes(x))l.push(x)}
  const its=mele(l).map((v,i)=>({v,sp:G.sp(`<g class="flotte" style="animation-delay:${-i*.4}s"><circle r="80" fill="#dff6ff" stroke="${INK}" stroke-width="6"/><path d="M-52 -34Q-40 -58 -16 -62" stroke="#fff" stroke-width="10" fill="none" stroke-linecap="round"/>${T(v,0,4,String(v).length>2?64:78)}</g>`,220+(i%3)*280,185+Math.floor(i/3)*180,.2)}));
  // Cauchemar : les nombres s'effacent un par un pendant la chasse. Il faut se rappeler où était chacun.
  if(G.inferno)(async()=>{if(!await vu(G,3.5))return;for(const o of mele(its)){if(G.fini)return;if(!o.sp.tap)continue;couvre(G,o.sp,dosR(80));FX.tic(1);await G.att(duree(G,.5))}})();
  its.forEach((o,i)=>{o.sp.va({s:1},180+i*30,'back');o.sp.w=84;o.sp.tap=()=>{o.sp.tap=null;decouvre(o.sp);if(ok(o.v)){FX.pop();o.pris=true;o.sp.va({s:1.5,o:0},180);if(its.every(x=>!ok(x.v)||x.pris)){G.vif=false;G.att(150).then(()=>G.juste(o.sp))}}else{G.rate=o.v;o.sp.va({o:.3},200);G.faux('erreur',o.sp)}}});
  const r=()=>its.filter(o=>ok(o.v)&&!o.pris);
  return{exp:()=>{const x=G.rate,q=Math.floor(x/k),b=its.filter(o=>ok(o.v)).map(o=>o.v).sort((a,b)=>a-b);return prem?[x?`${compose(x)}, donc il n’est pas premier.`:'Un nombre premier ne se divise que par 1 et lui-même.',['Premiers : '+b.join(', ')]]:[...(U?[`${U[0]} = ${U[2]?U[2]+' = ':''}${k}`]:[]),...(x?[`${x} n’en est pas un : ${k} × ${q} = ${k*q}, il reste ${x-k*q}.`]:[]),...deux(b.map(v=>`${k} × ${v/k} = ${v}`))]},verbe:prem?'Les nombres premiers !':'Les multiples de '+(U?U[0]:k),b:U?10.5:au(G,4.5,7,8.5),dire:[],next:()=>{const o=r()[0];return o?{x:o.sp.x,y:o.sp.y,sp:o.sp,vite:true}:null},montre:async()=>{for(const o of r()){G.halo(o.sp,88);FX.tic(3);await G.att(160)}await G.att(900)}};
}},
{id:'a_oeil',n:'Coup d’œil',v:'Combien, à peu près ?',fam:'nombres',but:'Estimer une quantité',c:'#ffc928',t:5,f(G){
  G.bg(FOND.rayons('#ffc928','#ffd556',500,290));const n=au(G,entre(12,30),entre(25,70),entre(50,140)),W=640,H=350;
  // Points posés au hasard sans se toucher.
  const r=au(G,14,11,7.5),l=[];let g=0;while(l.length<n&&g++<60000){const x=(Math.random()-.5)*(W-60),y=(Math.random()-.5)*(H-50);if(l.every(p=>(p[0]-x)**2+(p[1]-y)**2>(2.35*r)**2))l.push([x,y])}
  const N=l.length,co=un(['#e8385a','#2f6fe0','#1c7a4a']);G.sp(R(-W/2,-H/2,W,H,34,'#fff',INK,8),500,280);const pt=G.sp(l.map(([x,y])=>`<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${r}" fill="${co}"/>`).join(''),500,280);
  // Les points restent visibles et les réponses sont très écartées : on gagne en estimant bien, pas au hasard.
  // Ultra hardcore : six réponses un peu plus serrées, jamais tout au bord, et le temps de compter un quart.
  const q=G.ultra?1.4:au(G,1.7,1.6,1.5),k=G.ultra?entre(1,4):al(4),op=[...Array(G.ultra?6:4)].map((_,i)=>i===k?N:Math.round(N*q**(i-k)));
  const c=G.choix(G.ultra?six(G,op):touches(G,op),N,{r:G.ultra?72:112});// L'astuce : compter un quart du cadre (celui qui tombe le plus juste), puis multiplier par 4.
  const quart=[[-1,-1],[1,-1],[-1,1],[1,1]].map(([sx,sy])=>({sx,sy,n:l.filter(([x,y])=>(x<0?-1:1)===sx&&(y<0?-1:1)===sy).length})).sort((a,b)=>Math.abs(a.n*4-N)-Math.abs(b.n*4-N))[0];
  return{...c,b:G.ultra?5.5:au(G,3.2,3.4,4),dire:['combien'],exp:()=>[`Compte un quart, le cadre vert : ${quart.n} points.`,[`4 × ${quart.n} = ${4*quart.n}`+(4*quart.n===N?', le compte est exact.':` ; il y en avait ${N}.`)]],
    montre:async()=>{G.sp(R(quart.sx<0?-W/2:0,quart.sy<0?-H/2:0,W/2,H/2,20,'#2bd46a33','#2bb84f',10),500,280);await c.montre()}};
}},
{id:'a_angle',n:'Le compas dans l’œil',v:'Quel angle ?',fam:'espace',but:'Estimer un angle',c:'#c7e8f7',t:5,f(G){
  G.bg(plein('#c7e8f7')+`<path d="${[...Array(60)].map((_,i)=>`M${-1000+i*50} -900V1700`).join('')}${[...Array(52)].map((_,i)=>`M-1000 ${-900+i*50}H2000`).join('')}" stroke="#a9d4e8" stroke-width="3"/>`);
  const e=G.ultra?15:au(G,40,30,20),a=au(G,un([20,45,60,90,120,150,170]),entre(3,34)*5,entre(12,172)),ro=entre(0,359),r=215,P=t=>{const u=(t-0)*TAU/360;return[r*Math.cos(u),-r*Math.sin(u)]},mi=ro+a/2,cx=500-90*Math.cos(mi*TAU/360),cy=285+80*Math.sin(mi*TAU/360),q=90,[x1,y1]=P(ro),[x2,y2]=P(ro+a);
  const an=G.sp(`<path d="M0 0L${x1*q/r} ${y1*q/r}A${q} ${q} 0 0 0 ${x2*q/r} ${y2*q/r}Z" fill="#ffd21f" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><path d="M${x1} ${y1}L0 0L${x2} ${y2}" fill="none" stroke="#e8385a" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/>`,cx,cy,.4);an.va({s:1},220,'back');
  // Cauchemar : trois angles faciles à reconnaître passent vite, puis on demande la somme de deux. Six réponses au choix : impossible de deviner, au clavier, quels angles le jeu utilise.
  if(G.inferno){an.oter();const noms=['rouge','bleu','vert'],co=['#e8385a','#2f6fe0','#1c9a4a'],v=mele([15,45,90,120,135,180]).slice(0,3),q3=mele([0,1,2]).slice(0,2).sort(),n=v[q3[0]]+v[q3[1]];
    const figs=v.map((w,i)=>{const o=entre(0,359),m=(o+w/2)*TAU/360,pt=t=>{const u=t*TAU/360;return[r*Math.cos(u),-r*Math.sin(u)]},[x1,y1]=pt(o),[x2,y2]=pt(o+w),s=G.sp(`<path d="M0 0L${x1*q/r} ${y1*q/r}A${q} ${q} 0 0 0 ${x2*q/r} ${y2*q/r}Z" fill="#ffd21f" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><path d="M${x1} ${y1}L0 0L${x2} ${y2}" fill="none" stroke="${co[i]}" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/>`,500-90*Math.cos(m),285+80*Math.sin(m));s.set({o:0});s.m=m;return s});
    // Pièges : les sommes avec le troisième angle, puis les sommes possibles les plus proches.
    const BA=[15,45,90,120,135,180],pr=[...new Set(BA.flatMap((x,i)=>BA.slice(i+1).map(y=>x+y)))].filter(x=>x!==n).sort((x,y)=>Math.abs(x-n)-Math.abs(y-n)),op=[n];for(const x of[v[0]+v[1],v[0]+v[2],v[1]+v[2],...mele(pr.slice(0,5)),...pr])if(op.length<6&&!op.includes(x))op.push(x);op.sort((x,y)=>x-y);
    const V=q3.map(i=>noms[i].toUpperCase()).join(' + ')+' ?';
    return{...apres(G,V,async()=>{for(const i of mele([0,1,2])){figs[i].va({o:1},80);FX.tic(3);await G.att(duree(G,.9));figs[i].va({o:0},80);await G.att(180)}
      rendre(G,()=>q3.forEach((i,j)=>{figs[i].set({x:[290,710][j]-60*Math.cos(figs[i].m),y:270+55*Math.sin(figs[i].m),s:.75});figs[i].va({o:1},200)}))},()=>{const t=grand(G,V);rendre(G,()=>t.oter());return G.choix(six(G,op,x=>x+'°'),n,{r:72})}),b:5,exp:()=>[q3.map(i=>`${noms[i][0].toUpperCase()+noms[i].slice(1)} : ${v[i]}°`+({45:' (demi-angle droit)',90:' (angle droit)',180:' (angle plat)'}[v[i]]||'')).join(', '),[`${v[q3[0]]} + ${v[q3[1]]} = ${n}°`]]}}
  let k,op;do{k=al(G.ultra?6:4);op=[...Array(G.ultra?6:4)].map((_,i)=>a+(i-k)*e)}while(op[0]<5||op[op.length-1]>179);
  const fais=()=>G.choix(G.ultra?six(G,op,v=>v+'°'):touches(G,op,{f:v=>v+'°'}),a,{r:G.ultra?72:112}),c=fais();// Repère en pointillés : l'angle droit, ou l'angle plat s'il est plus proche.
  const ref=a>135?180:90;return{...c,b:G.ultra?5:au(G,3.2,3.6,4.2),dire:[],exp:()=>a===90?[['C’est un angle droit, comme le coin d’une feuille : 90°']]:[`En pointillés, un angle ${ref===90?'droit : 90°':'plat : 180°'}`,[`Ici, ${Math.abs(a-ref)}° de ${a<ref?'moins':'plus'} : ${a}°`]],
    montre:async()=>{if(a!==90){const[x,y]=P(ro+ref);G.sp(`<path d="M0 0L${x} ${y}" stroke="${INK}" stroke-width="9" stroke-linecap="round" stroke-dasharray="4 20"/>`,cx,cy)}await c.montre()}};
}},
{id:'a_range',n:'Le podium',v:'Du plus petit au plus grand !',fam:'nombres',but:'Ranger négatifs, décimaux et fractions',geste:true,c:'#5a3fd0',t:8,f(G){
  G.bg(FOND.pois('#5a3fd0','#684edb',9,80)+FOND.sol(600,'#38268a','#7a63e6'));const N=au(G,4,5,5);
  const T1=()=>{const q=Math.random();if(nv(G)===0)return{x:entre(-9,20)};if(nv(G)===1)return q<.5?{x:entre(-39,39)/10}:{x:entre(-399,399)/100};if(q<.35){const b=entre(2,9),a=entre(1,2*b);return pgcd(a,b)===1&&b>1?{x:a/b,t:a+'/'+b}:{x:entre(-19,29)/10}}return{x:q<.7?entre(-19,29)/10:entre(-199,299)/100}};
  // Ultra hardcore : deux ou trois des cinq nombres sont des calculs.
  const TC=()=>{for(;;){const q=al(4),a=entre(2,9),b=entre(2,9),d=entre(11,49)/10,[x,t]=q===0?[a-b,`${a} − ${b}`]:q===1?[a/b,`${a} ÷ ${b}`]:q===2?[b/10*a,`${nf(b/10)} × ${a}`]:[d-a,`${nf(d)} − ${a}`];if(x>-4&&x<4&&x%1!==0||q===0&&x)return{x:Math.round(x*1e6)/1e6,t,c:1}}},nC=G.ultra?entre(2,3):0;
  let l,g=0;do{l=[...Array(N)].map((_,i)=>i<nC?TC():T1());g++;var s=[...l].sort((a,b)=>a.x-b.x)}while(g<999&&s.some((o,i)=>i&&o.x-s[i-1].x<.045));const desc=piege(G,.4);if(desc)s.reverse();
  const w=900/N-14,its=mele(l).map((o,i)=>({...o,sp:G.sp(R(-w/2,-80,w,160,28,'#fff')+T(o.t||nf(o.x),0,4,o.c?Math.min(58,268/o.t.length):w<180?58:74),500+(i-(N-1)/2)*(w+14),260,.2)}));let k=0;
  its.forEach((o,i)=>{o.sp.va({s:1},170+i*40,'back');o.sp.w=w/2.2;o.sp.tap=()=>{if(o.x===s[k].x){o.sp.tap=null;decouvre(o.sp);FX.pose(k*3);o.sp.va({x:500+(k-(N-1)/2)*(w+14),y:500},200);k++;if(k===N){G.vif=false;G.att(240).then(()=>G.juste({x:500,y:400}))}}else G.faux('erreur',o.sp)}});
  if(G.inferno)vu(G,4.5).then(ok=>{if(ok){FX.whoosh();its.forEach(o=>o.sp.tap&&couvre(G,o.sp,dosC(w,160)))}});
  const cur=()=>k<N?its.find(o=>o.x===s[k].x):null;
  return{expy:270,exp:()=>{const fra=s.filter(o=>o.t),neg=s.filter(o=>o.x<0);return[...(desc?['On rangeait du plus grand au plus petit.']:[]),...(fra.length?(nC?[fra.slice(0,3),fra.slice(3)].filter(z=>z.length):[fra.slice(0,3)]).map(z=>z.map(o=>`${o.t} ${Number.isInteger(Math.round(o.x*1e6)/1e4)?'=':'≈'} ${nf(Math.round(o.x*100)/100)}`).join(', ')):[]),...(neg.length>1?['Sous zéro, le plus loin de 0 est le plus petit.']:nv(G)&&!fra.length?['On compare l’entier, puis les dixièmes, puis les centièmes.']:[]),[s.map(o=>nC?nf(Math.round(o.x*100)/100):o.t||nf(o.x)).join(desc?' &gt; ':' &lt; ')]]},verbe:desc?'Du plus GRAND au plus petit !':'Du plus petit au plus grand !',b:nC?10:au(G,4,6,7.5),dire:[desc?'ordred':'ordre'],next:()=>{const o=cur();return o?{x:o.sp.x,y:o.sp.y,sp:o.sp}:null},montre:async()=>{while(k<N){const o=cur();o.sp.va({x:500+(k-(N-1)/2)*(w+14),y:500},200);FX.tic(k*3);k++;await G.att(200)}await G.att(800)}};
}},
{id:'a_unites',n:'Le labo',v:'Convertis !',fam:'mesures',but:'Convertir des unités',c:'#c2f0d8',t:8,f(G){
  G.bg(FOND.pois('#c2f0d8','#b2e6ca',22,120)+FOND.sol(640,'#2fa36b','#5fd09a'));
  // Cauchemar : que des conversions pénibles (volumes, aires, durées, vitesses), dans les deux sens. La quantité passe d'abord, l'unité demandée ensuite.
  if(G.inferno){const cv=paquet('convI',CONV.map(c=>c[0]+c[1])),[a,b,k,det_,vals]=CONV.find(c=>c[0]+c[1]===cv);let x,n,g=0;
    do{x=vals?un(vals):un([entre(11,99),entre(101,999)])/10**entre(0,4);n=Math.round(x*k*1e4)/1e4}while(g++<9000&&(x>999||!Number.isInteger(n)||n<10||n>99999999||!vals&&n%(k/10)===0));
    const env=Math.random()<.5,q=env?n:x,r=env?x:n,[ua,ub]=env?[b,a]:[a,b],ec=t=>T(t,0,4,Math.min(104,720/(t.length*.56)));G.sp(pancarte(800,220),500,280);const tx=G.sp(ec(nf(q)+' '+ua),500,284);
    return{...apres(G,'Convertis !',async()=>{await G.att(duree(G,1.7));tx.html('');await G.att(150);tx.html(ec('= ? '+ub));rendre(G,()=>tx.html(ec(nf(q)+' '+ua+' = ? '+ub)))},()=>clavier(G,r,{max:10})),b:8.5,exp:()=>[det_,`1 ${a} = ${nf(k)} ${b}`,[`${nf(q)} ${ua} ${env?'÷':'×'} ${nf(k)} = ${nf(r)} ${ub}`]]}}
  const U=[['km','m',1000],['m','cm',100],['kg','g',1000],['cm','mm',10],['L','cL',100],['h','min',60],...(nv(G)?[['min','s',60],['t','kg',1000],['m²','cm²',10000],['L','mL',1000]]:[]),...(nv(G)===2?[['m³','L',1000],['ha','m²',10000],['j','h',24]]:[])];
  const[a,b,k]=un(U),x=k===60||k===24?un(nv(G)?[1.5,2,2.5,3,.5,.25,4]:[.5,1.5,2,3]):au(G,entre(1,9)/un([1,1,2]),entre(11,99)/10,entre(3,499)/100),n=Math.round(x*k*1000)/1000,envers=nv(G)>0&&k!==60&&k!==24&&Math.random()<.4;
  const q=envers?n:x,r=envers?x:n,l=[r];for(const m of k===60||k===24?mele([.5,2,1.5,.75,100/k]):mele([10,.1,100,.01])){const y=Math.round(r*m*1e4)/1e4;if(l.length<4&&!l.includes(y)&&y>0)l.push(y)}
  G.sp(pancarte(800,220),500,280,.3).va({s:1},200,'back');const t=nf(q)+' '+(envers?b:a)+' = ? '+(envers?a:b);G.sp(T(t,0,4,t.length>14?82:104),500,284);
  const c=parmi(G,mele(l),r,{w:220});return{...c,exp:()=>[`1 ${a} = ${nf(k)} ${b}`,[envers?`${nf(n)} ${b} = ${nf(n)} ÷ ${nf(k)} = ${nf(x)} ${a}`:`${nf(x)} ${a} = ${nf(x)} × ${nf(k)} = ${nf(n)} ${b}`]],b:au(G,3.8,5,5.8),dire:[]};
}},
{id:'a_x',n:'Le x mystère',v:'Trouve x !',fam:'calcul',but:'Résoudre une petite équation',c:'#2b2540',t:9,f(G){
  G.bg(FOND.bandes('#2b2540','#322b4b',70,30));const x=au(G,entre(2,10),entre(3,15),entre(-9,18)),a=au(G,entre(2,5),entre(3,9),entre(4,12)),b=entre(2,au(G,12,30,60));let t;const q=nv(G)?al(3):0;let pas_=[],k=a;
  if(q===0&&nv(G)===0){if(Math.random()<.5){t=`x + ${b} = ${x+b}`;k=1;pas_=[`On retire ${b} des deux côtés.`,[`x = ${x+b} − ${b} = ${x}`]]}else t=`${a}x = ${a*x}`}
  else if(q<2){const o=q?'−':'+',c=q?a*x-b:a*x+b;t=`${a}x ${o} ${b} = ${nf(c)}`;pas_=[`${a}x = ${nf(c)} ${q?'+':'−'} ${b} = ${nf(a*x)}`]}else{const c=entre(2,a-1),d=(a-c)*x-b,kx=(a-c===1?'':a-c)+'x';k=a-c;pas_=[`On retire ${c}x des deux côtés : ${kx} − ${b} = ${nf(d)}`,k===1?[`x = ${nf(d)} + ${b} = ${nf(x)}`]:`${kx} = ${nf(d)} + ${b} = ${nf(k*x)}`];t=c===1?`${a}x = x + ${nf((a-1)*x)}`:`${a}x − ${b} = ${c}x ${(a-c)*x-b<0?'−':'+'} ${Math.abs((a-c)*x-b)}`}
  const p=op(G,t,270,'#fff7e3',860,220);entree(p);if(G.inferno)vu(G,2.2).then(ok=>ok&&efface(G,p));
  const c=reponse(G,x,[x+1,x-1,x+2,-x].filter(v=>x<0||v>0),{ext:'−'});return{...c,exp:()=>k===1?pas_:[...pas_,[`x = ${nf(k*x)} ÷ ${k} = ${nf(x)}`]],b:au(G,3,6.5,9),dire:[]};
}},
{id:'a_avion',n:'L’avion',v:'Combien à bord ?',fam:'problemes',but:'Suivre les passagers d’escale en escale',c:'#6cc3f5',t:5,f(G){
  G.bg(FOND.ciel('#6cc3f5')+FOND.sol(455,'#5a6472','#8a95a5')+`<path d="M-900 505H1900" stroke="#fff" stroke-width="10" stroke-dasharray="70 50"/>`);
  const N=au(G,2,3,4),d=au(G,1700,2500,3200)*defile(G),VI=mele(['Paris','Rome','Oslo','Madrid','Tokyo','Lima','Dakar','Montréal','Athènes','Berlin','Lisbonne','Le Caire']);
  const dep=au(G,entre(4,9)*10,entre(60,160),entre(120,280)),ev=[];let n=dep;
  while(ev.length<N){const q=Math.random();let t,s;
    if(nv(G)===2&&q<.22&&n%2===0&&n>40&&!ev.some(e=>e.f)){t='la moitié descend';s=-n/2;ev.push({t,s,f:1});n+=s;continue}
    if(nv(G)>0&&q>.8&&!ev.some(e=>e.f)){const r=entre(3,nv(G)===1?6:9),k=entre(3,nv(G)===1?6:8);t='+ '+r+' rangées de '+k;s=r*k;ev.push({t,s,f:1});n+=s;continue}
    const x=au(G,un([2,3,4,5,6,8,10,20]),entre(12,59),entre(17,98)),moins=ev.length&&ev[ev.length-1].s<0?q<.3:q<.6;s=moins?-x:x;if(n+s<8||n+s>400)continue;ev.push({t:(moins?'− ':'+ ')+x,s});n+=s}
  // Cauchemar : une fois sur deux, on demande combien repartaient d'une escale du milieu, jamais la première (un seul calcul : trop facile).
  const mi=G.inferno&&Math.random()<.5?entre(1,N-2):-1,nM=mi<0?n:ev.slice(0,mi+1).reduce((a,e)=>a+e.s,dep);
  const corps=`<path d="M-250 -10L-330 -120H-268L-178 -44Z" fill="#e8385a" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/><path d="M-290 0Q-250 -58 -120 -60H170Q280 -52 318 6Q300 50 180 52H-150Q-262 48 -290 0Z" fill="#fff" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/><path d="M-284 10Q-200 26 316 12Q296 50 180 52H-150Q-258 48 -284 10Z" fill="#e8385a"/><path d="M212 -34Q262 -28 282 -6H214Z" fill="#8fd8ff" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>${[...Array(9)].map((_,i)=>R(-160+i*38,-36,22,28,9,'#33507a',INK,4)).join('')}<path d="M-30 18H70L-70 128H-134Z" fill="#c8d3e0" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>`;
  const av=G.sp(corps,-420,240,.95),pan=G.sp('',500,520);let pret=false,c=null;G.attend=true;
  const ecrit=(ville,x,co)=>{pan.html(pancarte(740,170,co)+T(ville,0,-46,40,INK,'opacity=".75"')+T(x,0,24,x.length>14?62:92));pan.set({s:.5});pan.va({s:1},170,'back')};
  (async()=>{await G.att(G.demo?700:250);av.va({x:470},420,'out');ecrit('Départ : '+VI[0],dep+' à bord','#ffd21f');FX.pose(2);await G.att(d);
    for(const[i,e]of ev.entries()){pan.html('');FX.whoosh();await av.va({x:1450,y:120,r:-10},230,'in');av.set({x:-420,y:120,r:8});await av.va({x:470,y:240,r:0},290,'out');ecrit(VI[i+1],e.t,e.s>0?'#b9ffde':'#ffc2cf');FX.pose(4+i*2);await G.att(d-200)}
    pan.html('');av.va({y:200},200);const b=G.sp(TO(mi<0?G.inferno?'Combien à la fin ?':'Combien à bord ?':'En repartant de '+VI[mi+1]+' ?',0,0,mi<0?64:56),500,410,.3);b.va({s:1},200,'back');if(mi>=0)consigne(G,'Combien après '+VI[mi+1]+' ?');
    if(mi>=0){c=clavier(G,nM);G.attend=false;pret=true;return}
    const der=ev[N-1].s;c=reponse(G,n,[n-2*der,n-ev[0].s,n+10,n-10].filter(x=>x>0));G.attend=false;pret=true})();
  return{...(G.inferno?{verbe:'Retiens chaque escale !'}:{}),b:G.saisie?3.5:au(G,1.8,2.2,2.5),dire:G.inferno?[]:['combien'],next:()=>pret?c.next():null,
    expy:365,exp:()=>{let x=dep;const l=ev.map(e=>{const a=x;x+=e.s;return(e.f?e.s<0?`${a} ÷ 2`:`${a} ${e.t}`.replace(/(\d+) rangées de/,'$1 ×'):`${a} ${e.t}`)+` = ${x}`});if(mi>=0)return[...l.slice(0,mi),[`${VI[mi+1]} : ${l[mi]}`]];const r=l.length>3?[l[0]+', puis '+l[1],l[2]+', puis '+l[3]]:l;return[...r.slice(0,-1),[r[r.length-1]]]},montre:async()=>{while(!pret)await G.att(80);await c.montre()}};
}},
{id:'a_boss',n:'Le grand cerveau',v:'Enchaîne !',fam:'calcul',but:'Garder un résultat en tête',boss:true,c:'#5a1230',t:26,f(G){
  G.bg(FOND.rayons('#5a1230','#681a3b',500,220));const N=6;let i=0,val=entre(3,12),its=[],b,occ=true,quest=null,K=null;
  const ce=G.sp('',500,235,.95);const tete=()=>ce.html(`<g class="flotte">${monstre('#e35fa0','#ffb3d6')}${gueule(.5)}</g>`);tete();
  const vie=G.sp('',500,100);const pv=()=>vie.html(R(-210,-14,420,28,14,'#22143a',INK,5)+`<rect x="-204" y="-8" width="${408*(N-i)/N}" height="16" rx="8" fill="#ffd21f"/>`);pv();
  const bu=G.sp('',500,G.saisie?398:430);
  // Le résultat précédent reste affiché, sauf avec les calculs de génie, où il faut le retenir.
  // Cauchemar : à partir du deuxième calcul, il faut parfois repartir de l'avant-dernier résultat.
  const passe=[val];let loin=false;
  const ask=()=>{its.forEach(o=>o.sp.oter());if(G.inferno){if(i)passe.push(val);loin=i>0&&Math.random()<.5;if(loin)val=passe[passe.length-2]}const l=[];const p=tire2(G,[2,8,14],[9,29,59]);l.push(['+ '+p,val+p,p]);if(val>p+2)l.push(['− '+p,val-p,p]);const f_=force(G),m=f_<.5?2:f_<1.5?un([2,3,4]):un([3,4,5,6]);if(val*m<ip(G,[40,160,420]))l.push(['× '+m,val*m,m],['× '+m,val*m,m]);const d=(nv(G)?[2,3,4,5,6,7,8,9]:[2,3,4,5]).filter(k=>val%k===0&&val/k>2);if(d.length){const k=un(d);l.push(['÷ '+k,val/k,k],['÷ '+k,val/k,k])}
    const[t,r,y]=un(l);b=r;quest=[val,t[0],y];const cache=(nv(G)===2||force(G)>=2.5)&&i>0;const s=(cache?'…':val)+' '+t;bu.html(G.inferno&&i?pancarte(560,160,loin?'#ffb3c4':'#ffd21f')+T(loin?'l’AVANT-DERNIER résultat':'le dernier résultat',0,-48,36)+T(s,0,24,92):pancarte(460,150,'#ffd21f')+T(s,0,4,104));bu.set({s:.6});bu.va({s:1},180,'back');
    if(G.saisie){if(K)K.question(r);else K=clavier(G,r,{bon:()=>touche()});occ=false;return}
    its=touches(G,propose(r,[r+10,r-10]));its.forEach(o=>{o.sp.w=90;o.sp.tap=()=>jette(o)});occ=false};
  const jette=async o=>{if(occ)return;if(o.v!==b){o.sp.tap=null;o.sp.va({o:.25},150);G.faux('erreur',ce);return}occ=true;FX.whoosh();o.sp.devant();await o.sp.va({x:500,y:230,s:.5},200);await touche()};
  const touche=async()=>{occ=true;FX.frappe();val=b;i++;pv();G.etoiles(500,230,7);ce.bond(1.15,180);await G.att(120);
    if(i===N){G.vif=false;FX.boum();await ce.va({y:-300,r:400,s:.2},600,'in');G.juste({x:500,y:250});return}ask()};
  const init=async()=>{const c=G.sp(pancarte(330,190)+T(val,0,4,140),500,430,.2);await c.va({s:1},200,'back');await G.att(G.demo?900:750);c.oter();ask()};init();
  return{...(G.inferno?{verbe:'Retiens les 2 derniers !'}:{}),exp:()=>quest&&[loin?`L’avant-dernier résultat était ${nf(quest[0])}.`:`Tu en étais à ${nf(quest[0])}.`,...det(...quest)],b:ip(G,[14,24,36]),dire:[],next:()=>{if(K)return occ?null:K.next();const o=its.find(o=>o.v===b);return occ||!o?null:{x:o.sp.x,y:o.sp.y,sp:o.sp}},montre:async()=>{if(K)return K.montre();if(its.length){bu.html(pancarte(460,150,'#8effa8')+T('= '+nf(b),0,4,104));const o=its.find(o=>o.v===b);if(o&&!occ)G.halo(o.sp,96)}await G.att(1100)}};
}},
{id:'a_rafale',n:'La rafale',v:'Vrai ou faux ? Vite !',fam:'calcul',but:'Huit calculs vrais ou faux à la suite',boss:true,c:'#0d4f63',t:18,f(G){
  G.bg(FOND.rayons('#0d4f63','#11607a',500,300));const N=G.saisie?5:8;let i=0,vrai,occ=true,r,quest,af,K=null;
  const vie=G.sp('',500,112),pv=()=>vie.html([...Array(N)].map((_,k)=>C((k-(N-1)/2)*52,0,18,k<i?'#8effa8':'#22143a',INK,5)).join(''));pv();
  const ca=G.sp('',500,300);
  const ask=()=>{let a,b,t;const q=al(4);
    if(q===0){a=tire2(G,[2,6,12],[6,16,25]);b=tire2(G,[2,3,4],[9,9,12]);r=a*b;t=a+' × '+b;quest=[a,'×',b]}
    else if(q===1){a=tire2(G,[11,40,150],[29,190,900]);b=tire2(G,[2,25,85],[9,99,600]);r=a+b;t=a+' + '+b;quest=[a,'+',b]}
    else if(q===2){a=tire2(G,[12,90,300],[29,250,999]);b=tire2(G,[2,25,85],[9,85,290]);r=a-b;t=a+' − '+b;quest=[a,'−',b]}
    else{b=tire2(G,[2,3,6],[5,9,15]);r=tire2(G,[2,5,8],[9,15,25]);t=b*r+' ÷ '+b;quest=[b*r,'÷',b]}
    vrai=Math.random()<.5;af=vrai?r:propose(r,[r+10,r-10]).find(x=>x!==r);const s=t+' = '+(G.saisie?'?':af);if(G.inferno)return;if(K)K.question(r);
    ca.html(pancarte(840,220)+T(s,0,4,s.length>16?74:s.length>14?88:112));ca.set({x:1300,o:1});ca.va({x:500},150,'out').then(()=>occ=false)};
  const its=G.saisie?[]:[{v:true,sp:G.sp(buzzer('#2bb84f',coche),300,540)},{v:false,sp:G.sp(buzzer('#e8385a',croix),700,540)}];
  its.forEach(o=>{o.sp.w=110;o.sp.tap=async()=>{if(occ)return;o.sp.bond(1.08,110);
    if(o.v!==vrai){FX.frappe();G.faux('erreur',ca);if(!G.fini){occ=true;await ca.va({x:-400},160,'in');ask()}return}
    occ=true;i++;pv();FX.pose(i*2);if(i===N){G.vif=false;FX.boum();await ca.va({s:1.3,o:0},220);G.juste({x:500,y:300});return}await ca.va({x:-400},130,'in');ask()}});
  // Cauchemar : un calcul de retard. Pendant qu'on tape un résultat, c'est déjà le calcul suivant qui est affiché.
  if(G.inferno){const l=[...Array(N)].map(()=>{ask();return{r,quest}}),carte=(k,bas)=>{const q=l[k]?.quest,s=q?`${nf(q[0])} ${q[1]} ${nf(q[2])}`:'?';ca.html(pancarte(840,220)+T(s,0,bas?-22:4,s.length>12?88:108)+(bas?T(bas,0,70,36,'#c01f45'):''));ca.set({x:1300,o:1});ca.va({x:500},150,'out')};
    return{...apres(G,'Tape le calcul d’AVANT !',async()=>{carte(0);await G.att(duree(G,3));carte(1,'retiens celui-ci, tape celui d’avant')},()=>K=clavier(G,l[0].r,{bon:async()=>{i++;pv();FX.pose(i*2);if(i===N){G.vif=false;FX.boum();await ca.va({s:1.3,o:0},220);G.juste({x:500,y:300});return}
      await ca.va({x:-400},130,'in');carte(i+1,i+1<N?'retiens celui-ci, tape celui d’avant':'tape le dernier');K.question(l[i].r)}})),verbe:'Retiens ce calcul !',b:ip(G,[15,24,35]),exp:()=>det(...l[Math.min(i,N-1)].quest)}}
  ask();
  if(G.saisie){K=clavier(G,r,{bon:async()=>{i++;pv();FX.pose(i*2);if(i===N){G.vif=false;FX.boum();await ca.va({s:1.3,o:0},220);G.juste({x:500,y:300});return}await ca.va({x:-400},130,'in');ask()}});
    return{verbe:'Cinq calculs, vite !',b:ip(G,[15,24,38]),dire:[],next:()=>K.next(),montre:()=>K.montre(),exp:()=>det(...quest)}}
  return{b:ip(G,[15,24,38]),dire:['vrai'],next:()=>{if(occ)return null;const o=its.find(o=>o.v===vrai);return{x:o.sp.x,y:o.sp.y,sp:o.sp}},exp:()=>vraiFaux(vrai,af,det(...quest)),montre:async()=>{G.halo(its.find(o=>o.v===vrai).sp,120);await G.att(700)}};
}},
];
// ---------- deuxième série : gestes et sujets plus variés ----------
// Un calcul de tête à la hauteur du niveau : { t : texte, r : résultat }.
const calc=(G,ops=4)=>{const q=al(ops);let a,b;
  if(q===0){a=tire2(G,[2,7,13],[6,19,29]);b=tire2(G,[3,3,6],[9,9,15]);return{t:a+' × '+b,r:a*b,e:det(a,'×',b)}}
  if(q===1){a=tire2(G,[11,60,250],[29,290,900]);b=tire2(G,[2,35,150],[9,190,800]);return{t:nf(a)+' + '+nf(b),r:a+b,e:det(a,'+',b)}}
  if(q===2){a=tire2(G,[12,120,400],[29,400,1500]);b=tire2(G,[2,35,125],[9,110,390]);return{t:nf(a)+' − '+nf(b),r:a-b,e:det(a,'−',b)}}
  b=tire2(G,[2,4,6],[5,9,15]);const r=tire2(G,[3,8,13],[9,24,39]);return{t:nf(b*r)+' ÷ '+b,r,e:det(b*r,'÷',b)}};
const premier=n=>{if(n<2)return false;for(let i=2;i*i<=n;i++)if(n%i===0)return false;return true};
// L'atterrissage de Cauchemar : les bouts de la ligne s'effacent, puis deux nombres arrivent l'un après l'autre.
const deuxVols=G=>{const X=80,W=840,tol=60,dec=Math.random()<.4,a=dec?entre(-3,6):entre(-30,60)*10,b=a+(dec?entre(2,5):entre(15,90)*10),vol=[];
  while(vol.length<2){const f=.08+Math.random()*.84,v=dec?Math.round((a+f*(b-a))*100)/100:Math.round(a+f*(b-a)),x=(v-a)/(b-a);if(Math.abs(x-.5)<.03||vol.some(o=>Math.abs(o.x-x)<.2))continue;vol.push({v,x,t:nf(v),cx:X+x*W})}
  G.sp(`<path d="M${X+W/2} 440V500" stroke="${INK}" stroke-width="10" stroke-linecap="round"/><path d="M${X} 470H${X+W}" stroke="${INK}" stroke-width="14" stroke-linecap="round"/><path d="M${X} 430V510M${X+W} 430V510" stroke="${INK}" stroke-width="12" stroke-linecap="round"/>`,0,0);
  const corps=(t,c)=>`<path d="M-90 -40Q0 -150 90 -40Z" fill="${c}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><path d="M-86 -40L-40 26M86 -40L40 26M0 -40V26" stroke="${INK}" stroke-width="4"/>`+R(-78,20,156,88,20,'#fff')+T(t,0,66,t.length>4?50:62);
  const bo=G.sp(T(nf(a),X,555,60)+T(nf(b),X+W,555,60),0,0),avs=vol.map((o,i)=>{const s=G.sp(corps(o.t,['#a06bff','#ff8a1f'][i]),500,230);s.set({o:0});return s});let k=0,u=0,occ=false;
  const cible=o=>G.sp('<path d="M0 -34V34" stroke="#2bb84f" stroke-width="16" stroke-linecap="round"/>',o.cx,470),pose=async(s,x)=>{await s.va({x,y:352},240,'in');FX.pose(4)},vient=()=>{avs[k].set({o:1});consigne(G,'Où est '+vol[k].t+' ?')};
  const d=apres(G,'',async()=>{await G.att(duree(G,1.3));efface(G,bo);await G.att(250);vient()},()=>({next:()=>occ?null:{x:vol[k].cx,y:480},montre:async()=>{const r=vol.slice(k);for(const[i,o]of r.entries()){const s=avs[k+i];s.set({o:1});cible(o);await pose(s,o.cx);await G.att(250)}await G.att(600)}}));
  return{...d,expy:165,b:6.5,exp:()=>[`De ${nf(a)} à ${nf(b)}, le milieu est ${nf(Math.round((a+b)*50)/100)}.`,[`${vol[k].t} : à ${Math.round(vol[k].x*100)} % du chemin`]],tick(dt){u+=dt;if(!occ&&!G.fini)avs[k].set({x:500+Math.sin(u*1.1)*60,y:230+Math.sin(u*2.3)*10})},
    bas(px,y){if(occ||G.prep||G.fini||!G.vif||y<300)return;occ=true;const s=avs[k];
      if(Math.abs(px-vol[k].cx)>tol){G.sp('<path d="M-20 -20L20 20M20 -20L-20 20" stroke="#e8385a" stroke-width="14" stroke-linecap="round"/>',px,470);G.faux('erreur');if(!G.fini)occ=false;return}
      const der=k===1;if(der)G.vif=false;pose(s,px).then(async()=>{cible(vol[k]);if(der){await G.att(250);G.juste(s)}else if(!G.fini){s.va({s:.6,o:0},200);k=1;occ=false;vient()}})}}};
// Les cubes de Cauchemar : deux tas, un bleu et un rouge, qui disparaissent ensemble. On demande l'un, l'autre, ou un calcul entre les deux.
const deuxTas=G=>{const K=3,mx=3,u=50,A=u*.87,Bv=u*.5,pt=(i,j,h)=>[(j-i)*A,(i+j)*Bv-h*u],P=(l,f)=>`<path d="M${l.map(p=>p.map(z=>z.toFixed(1)).join(' ')).join('L')}Z" fill="${f}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>`;
  const tas=([c1,c2,c3],x)=>{let H,n,m='';const tops=[];do{H=[...Array(K)].map(()=>Array(K).fill(0));for(let i=0;i<K;i++)for(let j=0;j<K;j++){const h=Math.min(i?H[i-1][j]:mx,j?H[i][j-1]:mx);H[i][j]=Math.max(0,h-(Math.random()<.5?entre(0,2):0))}n=H.flat().reduce((a,b)=>a+b,0)}while(n<6||n>15||H.flat().every(h=>h===H[0][0]));
    for(let i=0;i<K;i++)for(let j=0;j<K;j++)for(let h=0;h<H[i][j];h++){m+=P([pt(i+1,j,h),pt(i+1,j+1,h),pt(i+1,j+1,h+1),pt(i+1,j,h+1)],c1)+P([pt(i,j+1,h),pt(i+1,j+1,h),pt(i+1,j+1,h+1),pt(i,j+1,h+1)],c2)+P([pt(i,j,h+1),pt(i+1,j,h+1),pt(i+1,j+1,h+1),pt(i,j+1,h+1)],c3);if(h===H[i][j]-1)tops.push([...pt(i+.5,j+.5,h+1),h+1])}
    return{n,tops,x,y:300,s:G.sp(m,x,300),et:[0,1,2].map(h=>H.flat().filter(v=>v>h).length).filter(Boolean)}};
  const a=tas(['#2f8fe8','#1f6bb8','#8fd0ff'],280);let b;do{b?.s.oter();b=tas(['#e8385a','#b01f40','#ff9db0'],720)}while(b.n===a.n);
  const Q=surDeux(a.n,b.n,['bleus','rouges']),V=Q.t[0].toUpperCase()+Q.t.slice(1)+' ?',lig=(o,t)=>`${t} : ${o.et.length>1?o.et.join(' + ')+' = ':''}${o.n}`;
  const c=apres(G,V,async()=>{await G.att(duree(G,11));efface(G,a.s,b.s)},()=>{const t=grand(G,V);rendre(G,()=>t.oter());return clavier(G,Q.n)});
  return{...c,verbe:'Compte les deux tas !',b:11,dire:[],exp:()=>{const r=[lig(a,'Bleus, par étage'),lig(b,'Rouges, par étage')];return Q.e?[...r,[Q.e]]:[[r[Q.t==='bleus'?0:1]]]},montre:async()=>{for(const o of[a,b])for(const[x,y,h]of o.tops)G.sp(TO(h,x,y,40),o.x,o.y,1,0,G.H);await G.att(500);await c.montre()}}};
const jeuE=id=>JEUX.find(j=>j.id===id);
// Carte réponse posée en ligne, avec un dessin au lieu d'un nombre.
const cases4=(G,l,y=560,w=216)=>l.map((m,i)=>{const s=G.sp(R(-w/2,-100,w,200,30,'#fff')+m,pas(l.length,135,865)[i],y,.2);s.va({s:1},180+i*50,'back');return{v:i,sp:s}});
L.push(
{id:'a_ninja',n:'Le ninja du calcul',v:'Coupe !',fam:'calcul',but:'Estimer vite si un calcul dépasse un nombre',geste:true,c:'#2b2540',t:10,f(G){
  const s0=au(G,un([20,25,30]),un([80,100,120]),un([200,250,300]));
  const tire=bon=>{for(let g=0;g<500;g++){const a=au(G,entre(2,6),entre(4,19),entre(7,29)),b=au(G,entre(2,9),entre(4,12),entre(6,19)),v=a*b,e=Math.abs(v-s0)/s0;if((v>s0)===!!bon&&e>.06&&e<.6)return{v,txt:a+'×'+b}}return bon?{v:s0*2,txt:s0+'×2'}:{v:s0/2,txt:s0+'÷2'}};
  // Cauchemar : huit calculs, quatre à couper, et chacun ne passe qu'une fois. En laisser tomber un bon, c'est perdu.
  const deja=new Set(),vus=[],eg=o=>`${o.txt.replace(/([×÷])/,' $1 ')} = ${nf(o.v)}`;G.bs={s0,N:G.inferno?4:2,...(G.inferno?{unique:true,oubli:s=>vu(G,1.5).then(ok=>ok&&couvre(G,s,dosR(68)))}:{}),tire:bon=>{let o=tire(bon);if(G.inferno){for(let g=0;g++<200&&(deja.has(o.v)||Math.abs(o.v-s0)/s0<.1);)o=tire(bon);deja.add(o.v)}if(bon)vus.push(o);return o}};const d=jeuE('ninja').f(G);delete G.bs;
  return{...d,exp:()=>[G.rate?.bon?`${eg(G.rate)} : tu l’as laissé passer.`:G.rate?`${eg(G.rate)}, c’est moins que ${s0}.`:`Il fallait couper ce qui dépasse ${s0}.`,...(vus.length?[['À couper : '+vus.slice(-2).map(eg).join(', ')]]:[])],verbe:(G.inferno?'Coupe les 4 qui dépassent ':'Coupe ce qui dépasse ')+s0,dire:[],aide:null,b:au(G,6,7,8)};
}},
{id:'a_paire',n:'Les deux font la paire',v:'Trouve les deux !',fam:'calcul',but:'Retrouver les deux facteurs d’un produit',geste:true,c:'#12708a',t:10,f(G){
  G.bg(FOND.pois('#12708a','#1a7f9b',22,120));let l,n,ti,g=0;const lo=au(G,2,3,6),hi=au(G,9,15,24),duos=()=>{let c=0;for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)if(l[i]*l[j]===n)c++;return c};
  do{l=mele([...Array(hi-lo+1)].map((_,i)=>i+lo)).slice(0,6);n=l[0]*l[1]}while((duos()!==1||!nv(G)&&n>45)&&g++<900);const sol=l.slice(0,2);ti=mele(l);
  G.sp(pancarte(420,150,'#ffd21f')+T('? × ? = '+n,0,4,76),500,185);let pris=null;
  const pe=(v,c)=>C(0,0,82,c)+`<path d="M-50 -34Q-38 -58 -14 -62" stroke="#fff" stroke-width="10" fill="none" stroke-linecap="round"/>`+T(v,0,4,84);
  const its=ti.map((v,i)=>({v,sp:G.sp(pe(v,'#dff6ff'),230+(i%3)*270,365+Math.floor(i/3)*185,.2)}));
  // Cauchemar : les nombres se cachent pour de bon ; une bulle choisie devient verte sans se montrer.
  let nuit=false;const dos=dosR(82),dosV=dos.replace('#3a1030','#1c7a3a');if(G.inferno)vu(G,3.8).then(ok=>{if(ok){nuit=true;FX.whoosh();its.forEach(o=>couvre(G,o.sp,o===pris?dosV:dos))}});
  its.forEach((o,i)=>{o.sp.va({s:1},180+i*30,'back');o.sp.w=88;o.sp.tap=()=>{if(nuit){decouvre(o.sp);couvre(G,o.sp,pris===o?dos:dosV)}if(pris===o){pris=null;o.sp.html(pe(o.v,'#dff6ff'));return}o.sp.html(pe(o.v,'#8effa8'));o.sp.bond(1.1,120);FX.pose(pris?6:2);if(!pris){pris=o;return}
    if(pris.v*o.v===n){its.forEach(x=>x.sp.tap=null);G.vif=false;FX.cloche();G.att(180).then(()=>G.juste({x:500,y:300}))}else{const p=pris;pris=null;G.faux('erreur',o.sp);if(!G.fini)for(const x of[p,o])x.sp.html(pe(x.v,'#dff6ff'))}}});
  return{expy:165,exp:()=>det(...sol[0]<sol[1]?[sol[0],'×',sol[1]]:[sol[1],'×',sol[0]]),verbe:'Quel produit fait '+n+' ?',b:au(G,3.8,6.5,10),dire:[],next:()=>{const m=pris&&!sol.includes(pris.v)?pris:its.find(o=>sol.includes(o.v)&&o!==pris);return{x:m.sp.x,y:m.sp.y,sp:m.sp}},montre:async()=>{its.filter(o=>sol.includes(o.v)).forEach(o=>{o.sp.html(pe(o.v,'#8effa8'));G.halo(o.sp,92)});await G.att(1200)}};
}},
{id:'a_route',n:'La bonne sortie',v:'Prends la bonne voie !',fam:'calcul',but:'Calculer avant d’arriver aux panneaux',c:'#6cc043',t:8,f(G){
  G.bg(plein('#6cc043')+`<rect x="140" y="${B0}" width="720" height="${BW}" fill="#5b5570"/><path d="M140 ${B0}v${BW}M860 ${B0}v${BW}" stroke="${INK}" stroke-width="8"/><path d="M168 ${B0}v${BW}M832 ${B0}v${BW}" stroke="#fff" stroke-width="8"/>`);
  const tr=G.sp(`<path d="M380 -800V1600M620 -800V1600" stroke="#fff" stroke-width="14" stroke-dasharray="80 70"/>`,0,0),{t,r,e}=calc(G),X=[262,500,738],op=G.saisie?[]:propose(r,[r+10,r-10],3);
  const V=G.sp(voiture(),500,G.saisie?390:600,G.saisie?.62:.85),its=op.map((v,i)=>({v,sp:G.sp(R(-108,-54,216,108,20,'#2f6fe0','#fff',8)+T(nf(v),0,4,nf(v).length>4?58:74,'#fff'),X[i],300)}));
  const pn=G.sp(pancarte(520,120)+T(t,0,4,82),500,155);let parti=false;
  const rep=()=>clavier(G,r,{gagne:async()=>{parti=true;FX.moteur();await V.va({y:-160},380,'in')}});
  // Cauchemar : deux sorties annoncées, chacune son calcul ; on apprend laquelle prendre une fois le panneau passé.
  const deuxS=()=>{let z;do z=calc(G);while(z.r===r);const q=al(2),l=q?[z.t,t]:[t,z.t],N2='AB'[q];pn.html(R(-330,-85,660,170,24,'#2f6fe0','#fff',8)+l.map((x,i)=>T('Sortie '+'AB'[i]+' : '+x,0,i?42:-38,54,'#fff')).join(''));pn.set({y:190});V.set({o:0});
    return apres(G,'Sortie '+N2+', combien ?',async()=>{await G.att(duree(G,3));const m=pn.dans.innerHTML;pn.html(R(-200,-60,400,120,24,'#2f6fe0','#fff',8)+T('Sortie '+N2+' ?',0,4,68,'#fff'));pn.set({y:170});V.set({o:1});rendre(G,()=>{pn.html(m);V.set({o:0})})},rep)};
  const c=G.inferno?deuxS():G.saisie?rep():G.choix(its,r,{r:120,gagne:async it=>{parti=true;FX.moteur();await V.va({x:it.sp.x,r:it.sp.x<500?-10:it.sp.x>500?10:0},180);await V.va({y:-160,r:0},320,'in')}});
  return{...c,exp:()=>e,verbe:G.inferno?'Retiens les deux !':G.saisie?'Combien ?':undefined,b:G.inferno?8:au(G,3,6,9),dire:[],tick(dt){tr.y=(tr.y+dt*[260,320,420,560][G.v])%150;tr.maj();if(!parti)for(const o of its){o.sp.y=300+150*Math.min(1,(G.tc||0)/G.tmax);o.sp.maj()}}};
}},
{id:'a_droite',n:'L’atterrissage',v:'Vise juste !',fam:'nombres',but:'Placer un nombre sur une ligne presque sans repères',geste:true,c:'#7fc7ff',t:7,f(G){
  G.bg(FOND.ciel()+FOND.sol(455,'#4fc64f','#7ee07a'));const X=80,W=840,K=au(G,[[0,100],[0,200],[0,50]],[[0,1000],[-50,50],[100,300],[0,1]],[[0,2500],[-200,600],[0,1],[1,2]]),[a,b]=un(K);let v,x,t,g=0;
  // Cauchemar : deux nombres à poser sur la même ligne, dont les bouts changent à chaque fois : le nombre ne les trahit pas.
  if(G.inferno)return deuxVols(G);
  do{const f=.08+Math.random()*.84;if(b-a===1&&Math.random()<.6){const q=entre(3,au(G,5,5,8)),p=entre(1,q-1);if(pgcd(p,q)>1){v=null;continue}v=a+p/q;t=a?(a*q+p)+'/'+q:p+'/'+q}else{v=b-a===1?Math.round((a+f)*100)/100:Math.round(a+f*(b-a));t=nf(v)}x=(v-a)/(b-a)}while((v==null||x<.08||x>.92||Math.abs(x-.5)<.03)&&g++<500);
  const cx=X+x*W,tol=au(G,78,68,60);
  // Repères : le milieu toujours, les quarts en Facile ou après une erreur.
  const quarts=()=>G.sp(`<path d="M${X+W/4} 448V492M${X+W*.75} 448V492" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>`,0,0);if(nv(G)===0)quarts();
  G.sp(`<path d="M${X+W/2} 440V500" stroke="${INK}" stroke-width="10" stroke-linecap="round"/>`,0,0);G.sp(`<path d="M${X} 470H${X+W}" stroke="${INK}" stroke-width="14" stroke-linecap="round"/><path d="M${X} 430V510M${X+W} 430V510" stroke="${INK}" stroke-width="12" stroke-linecap="round"/>`+T(nf(a),X,555,60)+T(nf(b),X+W,555,60),0,0);
  const av=G.sp(`<path d="M-90 -40Q0 -150 90 -40Z" fill="#a06bff" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><path d="M-86 -40L-40 26M86 -40L40 26M0 -40V26" stroke="${INK}" stroke-width="4"/>`+R(-78,20,156,88,20,'#fff')+T(t,0,66,t.length>4?50:62),500,230);let u=0,fini=false;
  const cible=(co='#2bb84f')=>G.sp(`<path d="M0 -34V34" stroke="${co}" stroke-width="16" stroke-linecap="round"/>`,cx,470),pose=async xx=>{fini=true;await av.va({x:xx,y:352},240,'in');FX.pose(4)};
  return{expy:165,exp:()=>[`De ${nf(a)} à ${nf(b)}, le milieu est ${nf((a+b)/2)}.`,[`${t}${t.includes('/')?` ${Number.isInteger(Math.round(v*1e6)/1e4)?'=':'≈'} ${nf(Math.round(v*100)/100)}`:''} : à ${Math.round(x*100)} % du chemin`]],verbe:'Où est '+t+' ?',b:au(G,3,4,4.5),dire:[],tick(dt){u+=dt;if(!fini)av.set({x:500+Math.sin(u*1.1)*60,y:230+Math.sin(u*2.3)*10})},
    bas(px,y){if(fini||y<300)return;if(Math.abs(px-cx)<=tol){G.vif=false;pose(px).then(()=>{cible();return G.att(250)}).then(()=>G.juste(av))}else{const z=G.sp(`<path d="M-20 -20L20 20M20 -20L-20 20" stroke="#e8385a" stroke-width="14" stroke-linecap="round"/>`,px,470);G.att(1200).then(()=>z.oter());if(nv(G)>0)quarts();G.faux('erreur')}},
    next:()=>fini?null:{x:cx,y:480},montre:async()=>{cible();await pose(cx);await G.att(700)}};
}},
{id:'a_code',n:'Le robot perdu',v:'Où arrive-t-il ?',fam:'espace',but:'Suivre un chemin de tête, vu du robot',c:'#ffb01f',t:12,f(G){
  G.bs={suivre:true,N:au(G,3,5,7),...(G.inferno?{defile:async(ca,ro)=>{G.prep=true;ro.set({o:0});await vu(G,5.5);efface(G,...ca);await G.att(300);ro.set({s:.3,o:1});ro.va({s:1},200,'back');FX.pose(3);consigne(G,'Où arrive-t-il ?');G.prep=false}}:{})};const d=jeuE('code').f(G);delete G.bs;return{...d,...(G.inferno?{verbe:'Retiens les ordres !'}:{}),dire:[],aide:null,b:G.inferno?10.5:au(G,5.5,8,11)};
}},
{id:'a_cubes',n:'Le tas de cubes',v:'Combien, cachés compris ?',fam:'espace',but:'Compter aussi les cubes cachés dessous',c:'#ffe3a3',t:9,f(G){
  G.bg(FOND.damier('#ffe3a3','#ffdb8c',90));if(G.inferno)return deuxTas(G);const K=au(G,3,3,4),mx=au(G,2,4,4);let H,n;
  // La hauteur ne fait que descendre vers nous : le dessus de chaque pile reste visible, il n'y a jamais de doute.
  do{H=[...Array(K)].map(()=>Array(K).fill(0));for(let i=0;i<K;i++)for(let j=0;j<K;j++){const h=Math.min(i?H[i-1][j]:mx,j?H[i][j-1]:mx);H[i][j]=Math.max(0,h-(Math.random()<.45?entre(0,2):0))}n=H.flat().reduce((a,b)=>a+b,0)}while(n<au(G,6,13,22)||n>au(G,14,27,46)||H.flat().every(h=>h===H[0][0]));
  const u=K>3?46:54,A=u*.87,Bv=u*.5,pt=(i,j,h)=>[(j-i)*A,(i+j)*Bv-h*u],P=(l,f)=>`<path d="M${l.map(p=>p.map(z=>z.toFixed(1)).join(' ')).join('L')}Z" fill="${f}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>`;let m='';const tops=[];
  for(let i=0;i<K;i++)for(let j=0;j<K;j++)for(let h=0;h<H[i][j];h++){m+=P([pt(i+1,j,h),pt(i+1,j+1,h),pt(i+1,j+1,h+1),pt(i+1,j,h+1)],'#2f8fe8')+P([pt(i,j+1,h),pt(i+1,j+1,h),pt(i+1,j+1,h+1),pt(i,j+1,h+1)],'#1f6bb8')+P([pt(i,j,h+1),pt(i+1,j,h+1),pt(i+1,j+1,h+1),pt(i,j+1,h+1)],'#8fd0ff');if(h===H[i][j]-1){const[x,y]=pt(i+.5,j+.5,h+1);tops.push([x,y,h+1])}}
  const oy=(G.saisie?276:300)-(K*Bv-mx*u/2)+K*Bv/4;const tas=G.sp(m,500,oy);
  const c=reponse(G,n,[n+1,n-1,n+2,n-2]);return{...c,b:au(G,5,8,12),dire:[],montre:async()=>{for(const[x,y,h]of tops)G.sp(TO(h,x,y,40),500,oy,1,0,G.H);await G.att(500);await c.montre()},exp:()=>{const e=[...Array(mx)].map((_,h)=>H.flat().filter(x=>x>h).length).filter(Boolean);return['Compte étage par étage, en partant du bas.',[(e.length>1?e.join(' + ')+' = ':'')+n+' cubes']]}};
}},
{id:'a_rendu',n:'La caisse',v:'Combien je rends ?',fam:'mesures',but:'Rendre la monnaie de tête',c:'#1c7a4a',t:9,f(G){
  G.bg(FOND.bandes('#1c7a4a','#22875a',110,0)+FOND.sol(640,'#8a5a2b','#b07a42'));
  // Cauchemar : deux ou trois articles à additionner, dont un seul avec des centimes, toujours simples. Le ticket disparaît, puis le billet arrive.
  if(G.inferno){const eu=v=>v.toFixed(2).replace('.',',')+' €',b=un([50,100,200]),K=entre(2,3),ac=al(K),ct=un([10,20,25,50,50,75,80,90]),NO=mele(['Le pain','Le livre','Le ballon','La lampe','Le gâteau','La plante','Le jeu','Le thé']).slice(0,K);let e;
    do e=[...Array(K)].map(()=>entre(3,Math.round(b*(K>2?.4:.55))));while(e.reduce((a,x)=>a+x,0)>b-4||e.reduce((a,x)=>a+x,0)<b*.3||new Set(e).size<K);
    const pr=e.map((x,i)=>i===ac?(x*100+ct)/100:x),p=Math.round(pr.reduce((a,x)=>a+x,0)*100)/100,n=Math.round((b-p)*100)/100,pf=v=>Number.isInteger(v)?v+' €':eu(v);
    const tk=G.sp(`<path d="M-270 -120H270V150L225 126L180 150L135 126L90 150L45 126L0 150L-45 126L-90 150L-135 126L-180 150L-225 126L-270 150Z" fill="#fff" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>`+pr.map((v,i)=>{const y=K>2?-66+i*72:-42+i*88;return`<g transform="translate(-118 0)">${T(NO[i],0,y,46)}</g><g transform="translate(142 0)">${T(pf(v),0,y,58)}</g>`}).join(''),500,270),bi=G.sp(R(-170,-92,340,184,18,b===50?'#ffb067':b===100?'#7fd08a':'#ffd94d')+R(-148,-70,296,140,10,'none','#ffffffaa',5)+T(b+' €',0,4,100),500,280,1,4);bi.set({o:0});
    return{...apres(G,'Combien je rends ?',async()=>{await G.att(duree(G,K>2?3.8:3));efface(G,tk);await G.att(250);bi.va({o:1},150);rendre(G,()=>{tk.set({x:330,s:.9});bi.set({x:775,s:.8})})},()=>clavier(G,n,{f:eu})),verbe:'Additionne tout !',b:8.5,dire:[],exp:()=>[`${pr.map(pf).join(' + ')} = ${eu(p)}`,[`${b} € − ${eu(p)} = ${eu(n)}`]]}}
  const b=au(G,un([10,20]),un([20,50]),un([50,100,200])),ct=au(G,un([0,50]),entre(1,19)*5,entre(1,99)),e=entre(Math.ceil(b*.12),b-3),p=e+ct/100,n=Math.round((b-p)*100)/100,eu=v=>v.toFixed(2).replace('.',',')+' €';
  const tk=G.sp(`<path d="M-190 -110H190V120L150 96L110 120L70 96L30 120L-10 96L-50 120L-90 96L-130 120L-190 96Z" fill="#fff" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>`+T('À payer',0,-62,40,INK,'opacity=".7"')+T(eu(p),0,18,82),270,275,1,-3);
  const bi=G.sp(R(-170,-92,340,184,18,b===10?'#f08a72':b===20?'#5aa2f5':b===50?'#ffb067':b===100?'#7fd08a':'#ffd94d')+R(-148,-70,296,140,10,'none','#ffffffaa',5)+T(b+' €',0,4,100),720,280,.2,4);bi.va({s:1},260,'back');
  const op=[n];for(const x of[Math.round((n+1)*100)/100,...mele([n-1,n+.1,n-.1,n+.5,n+10])].map(x=>Math.round(x*100)/100))if(op.length<4&&x>0&&!op.includes(x))op.push(x);
  const c=parmi(G,mele(op),n,{f:eu,w:224});const ro=Math.ceil(p);return{...c,exp:()=>ro===p?[[`${b} − ${p} = ${n} €`]]:[`${eu(p)} + ${eu(ro-p)} = ${ro} €`,`${ro} € + ${b-ro} € = ${b} €`,[`${eu(ro-p)} + ${b-ro} € = ${eu(n)}`]],b:au(G,3.5,5,7),dire:[]};
}},
{id:'a_des',n:'Le lancer de dés',v:'Quel total ?',fam:'calcul',but:'Additionner en regroupant',c:'#8a1f3d',t:7,f(G){
  G.bg(FOND.pois('#8a1f3d','#982a4a',20,110));const N=G.inferno?6:au(G,4,7,9),l=[...Array(N)].map(()=>entre(1,6)),n=l.reduce((a,b)=>a+b,0),PT={1:[[0,0]],2:[[-1,-1],[1,1]],3:[[-1,-1],[0,0],[1,1]],4:[[-1,-1],[1,-1],[-1,1],[1,1]],5:[[-1,-1],[1,-1],[0,0],[-1,1],[1,1]],6:[[-1,-1],[1,-1],[-1,0],[1,0],[-1,1],[1,1]]};
  const ds=[],h=Math.ceil(N/2);l.forEach((v,i)=>{const r=i<h?0:1,k=r?i-h:i,w=r?N-h:h,s=ds[i]=G.sp(R(-62,-62,124,124,26,'#fff',INK,7)+PT[v].map(([x,y])=>`<circle cx="${x*32}" cy="${y*32}" r="12" fill="${v===1?'#e8385a':INK}"/>`).join(''),500+(k-(w-1)/2)*165,-120,1,entre(-200,200));s.va({y:195+r*165,r:entre(-12,12)},300+i*50,'out')});
  // Cauchemar : deux rangées de trois dés disparaissent, puis on demande une rangée, ou un calcul entre les deux.
  if(G.inferno){const H_=l.slice(0,h),B_=l.slice(h),so=l=>l.reduce((a,b)=>a+b,0),Q=surDeux(so(H_),so(B_),['haut','bas']),V=Q.t[0].toUpperCase()+Q.t.slice(1)+' ?';
    return{...apres(G,V,async()=>{await G.att(duree(G,4.5));efface(G,...ds)},()=>{const t=grand(G,V);rendre(G,()=>t.oter());return clavier(G,Q.n)}),verbe:'Retiens chaque rangée !',b:5.8,exp:()=>{const r=[`En haut : ${H_.join(' + ')} = ${so(H_)}`,`En bas : ${B_.join(' + ')} = ${so(B_)}`];return Q.e?[...r,[Q.e]]:[[r[Q.t==='haut'?0:1]]]}}}
  const c=reponse(G,n,[n+1,n-1,n+2,n-2]);const gr=[6,5,4,3,2,1].map(v=>[l.filter(x=>x===v).length,v]).filter(x=>x[0]);return{...c,exp:()=>gr.length===l.length?[[gr.map(x=>x[1]).join(' + ')+' = '+n]]:['Regroupe les dés pareils :',gr.map(([k,v])=>k>1?`${k} × ${v}`:v).join(' + '),[`${gr.length>1?'= '+gr.map(([k,v])=>k*v).join(' + ')+' ':''}= ${n}`]],b:au(G,3.5,5,6),dire:['combien']};
}},
{id:'a_prix',n:'La bonne affaire',v:'Le moins cher à l’unité !',fam:'mesures',but:'Comparer des prix à l’unité',c:'#ff8a1f',t:10,f(G){
  G.bg(FOND.rayons('#ff8a1f','#ff9c40',500,300));
  // Ultra hardcore : plus de choix entre trois paquets, on tape le prix d'une autre quantité.
  if(G.saisie){const eu=v=>(Number.isInteger(v)?v:v.toFixed(2).replace('.',','))+' €',q=entre(4,12),u=entre(3,30)*.25;let q2;do q2=entre(5,25);while(q2%q===0||q2===q);const p=q*u,n=q2*u;
    const ct=[[q,eu(p),310,'#fff'],[q2,'?',690,'#ffd21f']].map(([a,t,x,co],i)=>{const s=G.sp(R(-165,-150,330,300,30,VIVES[i+1])+R(-142,-127,284,254,22,co)+T(a,0,-72,88)+T('pour',0,-8,38,INK,'opacity=".7"')+T(t,0,64,t.length>6?58:72),x,280,.3);s.va({s:1},220+i*70,'back');return s});
    const c=G.inferno?(ct[1].set({o:0}),apres(G,`Combien pour ${q2} ?`,async()=>{await G.att(duree(G,1.5));efface(G,ct[0]);await G.att(250);ct[1].va({o:1},150)},()=>clavier(G,n,{f:eu}))):clavier(G,n,{f:eu});return{...c,verbe:G.inferno?c.verbe:`Combien pour ${q2} ?`,b:G.inferno?10.5:11,dire:[],exp:()=>[`L’unité : ${eu(p)} ÷ ${q} = ${eu(u)}`,[`${q2} × ${eu(u)} = ${eu(n)}`]]}}
  let l,g=0;const e=au(G,.3,.07,.05);
  do{l=[0,1,2].map(()=>{const q=au(G,un([2,3,4,5,10]),entre(3,12),entre(4,24)),u=au(G,entre(2,6),entre(5,40)*.1,entre(20,120)*.05);return{q,p:Math.round(q*u*100)/100}});var s=l.map(o=>o.p/o.q).sort((a,b)=>a-b)}while(g++<900&&(s[1]/s[0]<1+e||s[2]/s[0]>au(G,2.1,1.6,1.6)||new Set(l.map(o=>o.q)).size<3||l.every((o,i)=>!i||o.p>l[0].p===o.q>l[0].q)&&Math.random()<.1));
  const eu=v=>(Number.isInteger(v)?v:v.toFixed(2).replace('.',','))+' €',its=l.map((o,i)=>{const z=G.sp(R(-135,-165,270,330,30,VIVES[[1,2,4][i]])+R(-112,-142,224,284,22,'#fff')+T(o.q,0,-82,92)+T('pour',0,-14,40,INK,'opacity=".7"')+T(eu(o.p),0,64,eu(o.p).length>7?42:eu(o.p).length>6?48:eu(o.p).length>5?56:66),185+i*315,365,.3);z.va({s:1},220+i*70,'back');return{...o,v:o.p/o.q,sp:z}});
  const c=G.choix(its,s[0],{r:145});return{...c,b:au(G,5.5,8.5,11),dire:[],expy:600,exp:()=>[...its].sort((a,b)=>a.v-b.v).map((o,i)=>{const t=`${eu(o.p)} ÷ ${o.q} ${Number.isInteger(Math.round(o.v*1e6)/1e4)?'=':'≈'} ${eu(Math.round(o.v*100)/100)} l’unité`;return i?t:[t]})};
}},
{id:'a_aire',n:'Le terrain',v:'Quelle aire ?',fam:'espace',but:'Aire et périmètre d’une figure',c:'#8fd44e',t:10,f(G){
  G.bg(FOND.bandes('#8fd44e','#99dc5a',90,45));const W=entre(au(G,5,7,11),au(G,9,14,25)),H=entre(au(G,4,5,8),au(G,7,10,16)),w=nv(G)?entre(2,W-2):0,h=nv(G)?entre(2,H-2):0,aire=Math.random()<.6,n=aire?W*H-w*h:2*(W+H),k=Math.min(560/W,250/H),x0=-W*k/2,y0=-H*k/2;
  // En Facile, un simple rectangle. Sinon, coin enlevé en haut à droite. Le périmètre reste celui du grand rectangle.
  const fg=G.sp(`<path d="M${x0} ${y0}H${x0+(W-w)*k}V${y0+h*k}H${-x0}V${-y0}H${x0}Z" fill="${aire||G.inferno?'#ffd21f':'#fff7e3'}" stroke="${aire||G.inferno?INK:'#e8385a'}" stroke-width="${aire||G.inferno?8:14}" stroke-linejoin="round"/>`+TO(W+' m',0,-y0+36,44)+TO(H+' m',x0-62,0,44)+(w?`<path d="M${x0+(W-w)*k} ${y0}H${-x0}V${y0+h*k}" fill="none" stroke="${INK}" stroke-width="5" stroke-dasharray="14 12"/>`+TO(w+' m',x0+(W-w/2)*k,y0-28,40)+TO(h+' m',-x0+62,y0+h*k/2,40):''),500,G.saisie?272:300);
  // Cauchemar : la figure disparaît avant qu'on sache s'il faut l'aire ou le périmètre.
  const c=G.inferno?apres(G,aire?'Quelle aire ?':'Quel périmètre ?',async()=>{await G.att(duree(G,3));efface(G,fg)},()=>{const t=grand(G,aire?'Son aire ?':'Son périmètre ?');rendre(G,()=>t.oter());return clavier(G,n,{f:v=>nf(v)+(aire?' m²':' m')})}):reponse(G,n,aire?[W*H,2*(W+H),W*H-w*h+w]:[W*H-w*h,2*(W+H)-w-h,2*(W+H)+w].filter(x=>x>0&&x!==n),{f:v=>nf(v)+(aire?' m²':' m')});
  return{...c,exp:()=>aire?w?[`Grand rectangle : ${W} × ${H} = ${W*H}`,`Coin enlevé : ${w} × ${h} = ${w*h}`,[`${W*H} − ${w*h} = ${n} m²`]]:['L’aire, c’est la longueur fois la largeur.',[`${W} × ${H} = ${n} m²`]]:[w?'Le coin enlevé ne change pas la longueur du tour.':'Le périmètre, c’est tout le tour.',[`2 × (${W} + ${H}) = 2 × ${W+H} = ${n} m`]],verbe:G.inferno?'Retiens le terrain !':aire?'Quelle aire ?':'Quel périmètre ?',b:G.inferno?11:au(G,4.5,9,12),dire:[]};
}},
{id:'a_jour',n:'Le calendrier',v:'Quel jour ?',fam:'mesures',but:'Compter les jours par semaines',c:'#a9d8ff',t:8,f(G){
  G.bg(FOND.damier('#a9d8ff','#b8e0ff',100));const J=['lundi','mardi','mercredi','jeudi','vendredi','samedi','dimanche'],j=al(7),moins=nv(G)?Math.random()<.4:piege(G,.35);let d,e=null;do{if(G.ultra&&Math.random()<.7){const a=entre(11,29),b=entre(3,9);e=a+' × '+b;d=a*b}else{e=null;d=au(G,moins?entre(1,3):entre(2,8),entre(8,24),entre(15,45))}}while(d%7===0);const n=((j+(moins?-d:d))%7+7)%7;
  const au_=G.sp(R(-230,-125,460,250,30,'#fff')+`<path d="M-230 -60V-95A30 30 0 0 1 -200 -125H200A30 30 0 0 1 230 -95V-60Z" fill="#e8385a" stroke="${INK}" stroke-width="6"/>`+T('Aujourd’hui',0,-92,38,'#fff')+T(J[j],0,34,96),290,270,1,-3);
  const da=G.sp(pancarte(380,190,moins?'#ffb3c4':'#b9ffde')+T(moins?'Il y a':'Dans',0,-42,50)+T((e||d)+(d>1?' jours':' jour'),0,34,e?56:76),735,275,.2,3);da.va({s:1},260,'back');
  const js_=()=>J.map((t,i)=>{const s=G.sp(R(-108,-44,216,88,26,'#fff')+T(t,0,3,42),i<4?155+i*230:270+(i-4)*230,i<4?480:590,.2);s.va({s:1},160+i*25,'back');return{v:i,sp:s}});
  const fais=()=>{const its=js_(),c=G.choix(its,n,{r:62});its.forEach(o=>o.sp.w=50);return c};
  // Cauchemar : aujourd'hui s'efface avant que la durée n'arrive, et elle ne reste pas non plus.
  // Le premier jour trouvé sert de départ à une deuxième durée : au hasard, une chance sur trente-six.
  let et=0,d2;do d2=entre(15,45);while(d2%7===0);const m2=Math.random()<.5,n2=((n+(m2?-d2:d2))%7+7)%7,exJ=(j,moins,d,e,n)=>{const s=Math.floor(d/7),q=d%7;return[...(e?[`${e} = ${d}`]:[]),`${d} = ${s>1?s+' × ':''}7 + ${q}`,[`${J[j]} ${moins?'−':'+'} ${q} jour${q>1?'s':''} = ${J[n]}`]]};
  const suite=()=>{const its=js_(),but=()=>et?n2:n;let occ=false;its.forEach(o=>{o.sp.w=50;o.sp.tap=async()=>{if(occ||!G.vif||G.fini)return;if(o.v!==but()){G.faux('erreur',o.sp);return}
      if(et){G.vif=false;G.juste(o.sp);return}occ=true;et=1;FX.pose(5);da.va({o:0},120);o.sp.bond(1.15,160);consigne(G,'Et à partir de ce jour-là ?');const z=G.sp(pancarte(520,190,m2?'#ffb3c4':'#b9ffde')+T(d2+' jours',0,-36,72)+T(m2?'plus tôt ?':'plus tard ?',0,44,54),500,270,.3);z.va({s:1},200,'back');rendre(G,()=>z.va({x:500,y:400,s:.4},150));await G.att(200);occ=false}});
    return{next:()=>{const o=its[but()];return occ?null:{x:o.sp.x,y:o.sp.y,sp:o.sp}},montre:async()=>{G.halo(its[but()].sp,70);await G.att(1100)}}};
  const c=G.inferno?(da.set({o:0}),apres(G,'Quel jour ?',async()=>{await G.att(duree(G,1));efface(G,au_);await G.att(250);da.va({o:1},150)},()=>{vu(G,3).then(ok=>ok&&efface(G,da));return suite()})):fais();return{...c,b:G.inferno?(e?13:11.5):e?10:au(G,4,6.5,8.5),dire:[],exp:()=>{if(G.inferno)return et?exJ(n,m2,d2,null,n2):exJ(j,moins,d,e,n);const s=Math.floor(d/7),q=d%7,js=q+(q>1?' jours':' jour');return s?[...(e?[`${e} = ${d}`]:[]),`${d} = ${s>1?s+' × ':''}7 + ${q}`,`Tous les 7 jours, on retombe sur ${J[j]}.`,[`${J[j]} ${moins?'−':'+'} ${js} = ${J[n]}`]]:[[J[j]+' : '+[...Array(q)].map((_,i)=>J[((j+(moins?-1:1)*(i+1))%7+7)%7]).join(', ')]]}};
}},
{id:'a_tourne',n:'La pièce tournée',v:'La même, tournée !',fam:'espace',but:'Reconnaître une figure tournée, pas retournée',c:'#5a3fd0',t:9,f(G){
  G.bg(FOND.rayons('#5a3fd0','#684edb',500,230));const N=au(G,5,6,7),norm=c=>{const x=Math.min(...c.map(p=>p[0])),y=Math.min(...c.map(p=>p[1]));return c.map(p=>[p[0]-x,p[1]-y]).sort((a,b)=>a[0]-b[0]||a[1]-b[1])},rot=c=>c.map(([x,y])=>[-y,x]),mir=c=>c.map(([x,y])=>[-x,y]),cle=c=>{const l=[];for(let i=0;i<4;i++){l.push(JSON.stringify(norm(c)));c=rot(c)}return l.sort()[0]};
  const pousse=(c,n)=>{while(c.length<n){const[x,y]=un(c),[a,b]=un([[1,0],[-1,0],[0,1],[0,-1]]);if(!c.some(p=>p[0]===x+a&&p[1]===y+b))c.push([x+a,y+b])}return c},lie=c=>{const v=[c[0]];for(const p of v)for(const q of c)if(!v.includes(q)&&Math.abs(p[0]-q[0])+Math.abs(p[1]-q[1])===1)v.push(q);return v.length===c.length},taille=c=>{const m=norm(c);return Math.max(...m.map(p=>Math.max(...p)))+1},tours=(c,k)=>{while(k--)c=rot(c);return c};
  let f;do f=pousse([[0,0]],N);while(cle(f)===cle(mir(f))||taille(f)>4);
  // Leurres : la figure retournée comme dans un miroir, et des figures où un seul carré a bougé.
  const vus=[cle(f)],faux=[mir(f)];vus.push(cle(faux[0]));let g=0;while(faux.length<(G.ultra?5:3)&&g++<2000){const c=(Math.random()<.5?f:mir(f)).map(p=>[...p]);c.splice(al(N),1);if(!lie(c))continue;pousse(c,N);const k=cle(c);if(!vus.includes(k)&&taille(c)<=4){vus.push(k);faux.push(c)}}
  const des=(c,u,co)=>{const m=norm(c),w=Math.max(...m.map(p=>p[0]))+1,h=Math.max(...m.map(p=>p[1]))+1;return m.map(([x,y])=>`<rect x="${(x-w/2)*u}" y="${(y-h/2)*u}" width="${u}" height="${u}" rx="5" fill="${co}" stroke="${INK}" stroke-width="5"/>`).join('')};
  // Cauchemar : deux modèles à la fois, un bleu et un rouge ; on n'apprend qu'après lequel retrouver. L'autre est parmi les leurres.
  let f2=null,ch;if(G.inferno){do f2=pousse([[0,0]],N);while(cle(f2)===cle(mir(f2))||taille(f2)>4||vus.includes(cle(f2)));ch=al(2)}
  const px=G.inferno?[290,710][ch]:500,C2=['#2f8fe8','#f0506e'];G.sp(pancarte(320,290),px,255);const m2=f2&&(G.sp(pancarte(320,290),1000-px,255),G.sp(des(f2,60,C2[1-ch]),1000-px,255));
  const mod=G.sp(des(f,60,f2?C2[ch]:'#ffd21f'),px,255),qt=entre(1,3),l=mele([{c:tours(f,qt),ok:1},...(G.inferno?[{c:tours(f,qt%3+1),ok:1},{c:tours(f2,al(4))}]:[]),...faux.slice(0,G.inferno?3:9).map(c=>({c:tours(c,al(4))}))]),fais=()=>G.choix(cases4(G,l.map(o=>des(o.c,G.ultra?29:42,'#2fb5e8')),535,G.ultra?136:216),l.findIndex(o=>o.ok),{r:G.ultra?72:112});
  // Cauchemar : les modèles ne sont qu'un éclair, montré une fois le jeu lancé, et parti avant les propositions.
  // Deux bonnes pièces parmi six : une chance sur quinze au hasard, au lieu d'une sur six.
  const deuxP=()=>{const its=cases4(G,l.map(o=>des(o.c,29,'#ffd21f')),535,136),reste=()=>its.filter((o,i)=>l[i].ok&&!o.pris);its.forEach((o,i)=>{o.sp.w=72;o.sp.tap=()=>{if(!G.vif||G.fini)return;o.sp.tap=null;if(l[i].ok){o.pris=true;FX.pose(5);G.halo(o.sp,72);if(!reste().length){G.vif=false;G.att(200).then(()=>G.juste(o.sp))}}else{o.sp.va({o:.35},200);G.faux('erreur',o.sp)}}});
    return{next:()=>{const o=reste()[0];return o?{x:o.sp.x,y:o.sp.y,sp:o.sp}:null},montre:async()=>{reste().forEach(o=>G.halo(o.sp,72));await G.att(900)}}};
  const c=G.inferno?(mod.set({o:0}),m2.set({o:0}),apres(G,`Les DEUX ${['BLEUES','ROUGES'][ch]}, tournées !`,async()=>{await G.att(600);mod.set({o:1});m2.set({o:1});FX.tic(5);await G.att(duree(G,1.3));mod.set({o:0});m2.set({o:0});rendre(G,()=>{mod.va({o:1},200);m2.va({o:1},200)});await G.att(250)},deuxP)):fais();return{...c,...(G.inferno?{verbe:'Ouvre l’œil !'}:{}),exp:()=>G.inferno?['Les autres sont en miroir ou déformées.',['Les deux bonnes sont entourées.']]:['Les autres sont en miroir ou déformées.',[qt===2?'La bonne a fait un demi-tour.':`La bonne a fait un quart de tour vers la ${qt===1?'droite':'gauche'}.`]],montre:async()=>{await c.montre();await mod.va({r:qt===3?-90:qt*90},700,'io');await G.att(500)},b:G.inferno?8:G.ultra?9:au(G,5,5.5,6.5),dire:[]};
}},
// ===== Boss =====
{id:'a_volcan',n:'Le volcan en colère',v:'Grimpe !',fam:'nombres',but:'Sauter de calcul en calcul, ou de nombre premier en nombre premier',boss:true,c:'#7a1f3d',t:24,f(G){
  const s=force(G),q=un(s<.6?['pas','pas','calc']:['pas','calc','prem']),N=q==='pas'?8:6,suite=[];let dep='?';
  if(q==='pas'){const p=un(s<.9?[10,5,11,-5,-10]:s<1.9?[13,17,19,25,-11,-12,-9]:[37,48,29,99,-17,-28,-39]),a=p>0?tire2(G,[12,85,170],[40,190,870]):-p*N+tire2(G,[8,30,90],[40,150,500]);dep=a;
    for(let i=1;i<=N;i++){const b=a+p*i;suite.push({b,e:det(b-p,p>0?'+':'−',Math.abs(p)),q:(p>0?'+ ':'− ')+Math.abs(p)+' à chaque saut',le:mele([b+10,b-10,b+1,b-1,b+2]).filter(x=>x>0).slice(0,2)})}}
  else if(q==='calc'){for(let i=0;i<N;i++){const{t,r,e}=calc(G);suite.push({b:r,e,q:t+' ?',le:propose(r,[r+10,r-10]).filter(x=>x!==r).slice(0,2)})}}
  else{const mx=Math.round(ip(G,[50,90,170])),pr=mele([...Array(mx).keys()].filter(x=>x>10&&premier(x))).slice(0,N).sort((a,b)=>a-b),co=[...Array(mx+20).keys()].filter(x=>x>8&&!premier(x)&&x%2&&x%5);
    for(const b of pr){const le=mele(co.slice().sort((x,y)=>Math.abs(x-b)-Math.abs(y-b)).slice(0,5)).slice(0,2);suite.push({b,le,e:[le.map(compose).join(', '),[`${b} est premier : seuls 1 et ${b} le divisent.`]],q:'Le nombre premier ?'})}}
  G.bs={N,suite,depart:dep,...(G.inferno?{oubli:q}:{})};
  if(G.inferno)G.cacheV={couvre:s=>couvre(G,s,`<path d="M-104 -48Q0 -66 104 -48L92 34Q50 66 0 58Q-60 68 -92 34Z" fill="#3a1030" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>`+T('?',0,2,78,'#ff8a5f')),decouvre,vu:s=>vu(G,s),efface:s=>efface(G,s)};const d=jeuE('volcan').f(G);delete G.bs;
  return{...d,exp:()=>suite[d.rang()]?.e,verbe:q==='pas'?'Compte et grimpe !':q==='calc'?'Calcule et grimpe !':'Que des nombres premiers !',dire:[],b:q==='calc'?ip(G,[15,27,42]):q==='pas'?ip(G,[11,18,24]):ip(G,[12,15,18])};
}},
{id:'a_meteores',n:'La tempête de météorites',v:'Touche les bons calculs !',fam:'calcul',but:'Reconnaître les calculs qui font un nombre donné',boss:true,c:'#3a1456',t:28,f(G){
  const div=t=>{const l=[];for(let a=2;a*a<=t;a++)if(t%a===0)l.push([a,t/a]);return l};let Tg,g=0;do Tg=tire2(G,[12,48,96],[36,150,320]);while(div(Tg).length<2&&g++<300);
  const fait=t=>{const l=[];for(const[a,b]of div(t))l.push(b+' × '+a);for(let i=0;i<4;i++){const x=entre(Math.ceil(t*.2),Math.floor(t*.8)),y=entre(5,Math.max(9,Math.round(t*.6)));l.push(x+' + '+(t-x),(t+y)+' − '+y)}for(const k of mele(nv(G)?[2,3,4,5,6]:[2,3]).slice(0,2))l.push(t*k+' ÷ '+k);return l};
  G.bs={Tg,...(G.inferno?{oubli:(s,ms)=>G.att(ms).then(()=>G.fini||couvre(G,s,dosC(200,88,30)))}:{}),bons:fait(Tg),faux:[Tg+1,Tg-1,Tg+2,Tg-2,Tg+10,Tg-10].filter(x=>x>1).flatMap(fait),c:['#e35fa0','#ffb3d6'],f:'#3a1456',f2:'#5a2a82'};const bons=G.bs.bons,d=jeuE('meteores').f(G);delete G.bs;
  const exp=()=>{const e=G.rate?.e,[a,o,b]=e?e.split(' '):[],v=[...new Set([...d.vus(),...mele(bons)])].slice(0,3);return[...(e?[`${e} = ${OPS[o](+a,+b)}, pas ${Tg}.`]:[]),[`Font ${Tg} : ${v.join(', ')}`]]};
  return{...d,exp,verbe:'Touche ce qui fait '+Tg,dire:[],b:ip(G,[13,20,28])};
}});
// Seulement en Ultra hardcore : la réponse se tape toujours. Rangé en dernier : le numéro des autres jeux (leur musique) ne bouge pas.
L.push({id:'a_trou',n:'Le nombre caché',v:'Quel nombre ?',fam:'calcul',but:'Retrouver le nombre qui manque dans un calcul',saisie:'seul',c:'#2f6fe0',t:9,f(G){
  G.bg(FOND.pois('#2f6fe0','#3f7dea',18,90));const o=un(['+','−','×','÷']);let a,b;
  if(o==='×'){a=entre(6,29);b=entre(6,19)}else if(o==='÷'){b=entre(4,19);a=b*entre(6,29)}else{a=entre(230,900);b=entre(125,o==='−'?a-60:890)}
  const r=OPS[o](a,b),g=Math.random()<.5,n=g?a:b,t=[g?'?':nf(a),o,g?nf(b):'?','=',nf(r)].join(' ');
  // Le calcul qui donne le nombre caché.
  const inv=g?{'+':[r,'−',b],'−':[r,'+',b],'×':[r,'÷',b],'÷':[r,'×',b]}[o]:{'+':[r,'−',a],'−':[a,'−',r],'×':[r,'÷',a],'÷':[a,'÷',r]}[o];
  // Cauchemar : le calcul passe en deux morceaux.
  const ex=entree(op(G,t,280,'#fff7e3',860,230)),tout=ex.dans.innerHTML,pa=x=>ex.html(pancarte(860,230)+T(x,0,6,112)),[g1,g2]=t.split(' = ');
  const c=G.inferno?(pa(g1),apres(G,'Quel nombre ?',async()=>{await G.att(duree(G,1.3));pa('');await G.att(150);pa('= '+g2);FX.tic(4);await G.att(duree(G,1.1));pa('?');rendre(G,()=>ex.html(tout))},()=>clavier(G,n))):clavier(G,n);
  return{...c,b:G.inferno?8.5:9,dire:[],exp:()=>[`Le nombre caché, c’est ${inv.map(x=>typeof x==='number'?nf(x):x).join(' ')}.`,...det(...inv)]};
}});
// Jeux dont la réponse est un nombre : en Ultra hardcore, on la tape. Les autres (comparer, viser, ranger…) y sont tels quels.
const SAISIE=new Set('fois moins flash soldes suite heure unites x avion route cubes rendu des prix aire boss rafale'.split(' ').map(x=>'a_'+x));
L.forEach(j=>{j.m=j.saisie==='seul'?[6]:A;if(SAISIE.has(j.id))j.saisie=true;j.adulte=true;if(j.geste)GESTES[j.id]=1;JEUX.push(j)});JEUX.forEach((j,i)=>j.i=i);
}
