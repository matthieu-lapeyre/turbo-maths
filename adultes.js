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
// Quatre propositions : les pièges donnés d'abord, puis des erreurs de calcul plausibles (même dernier chiffre, une dizaine ou une unité d'écart).
const propose=(n,pieges=[],k=4)=>{const r=[n],aj=x=>{if(x!=null&&Number.isInteger(x)&&!r.includes(x)&&(n<0||x>=0)&&r.length<k)r.push(x)};mele(pieges).slice(0,2).forEach(aj);
  const v=n>=1000?[100,-100,10,-10,200]:n>=100?[10,-10,20,-20,2,-2,100]:n>=20?[10,-10,2,-2,1,-1]:[1,-1,2,-2,3];mele(v).forEach(d=>aj(n+d));let i=1;while(r.length<k)aj(n+i++);return mele(r)};
const touches=(G,l,{y=570,f=nf,c='#fff',w=214}={})=>l.map((v,i)=>{const t=f(v),s=G.sp(R(-w/2,-60,w,120,30,c)+T(t,0,4,t.length>6?46:t.length>4?58:74),pas(l.length,l.length===3?210:140,l.length===3?790:860)[i],y+160);s.va({y},240+i*50,'back');return{v,sp:s}});
const reponse=(G,n,pieges,o)=>{const its=touches(G,propose(n,pieges),o);return G.choix(its,n,{r:112,...o})};
const op=(G,texte,y=280,c='#fff7e3',w=700,h=240)=>G.sp(pancarte(w,h,c)+T(texte,0,6,texte.length>15?72:texte.length>11?90:texte.length>8?112:140),500,y,.3);
const entree=s=>{s.va({s:1},220,'back');return s};

const L=[
{id:'a_fois',n:'Le dojo',v:'Casse la planche !',fam:'calcul',but:'Multiplications de tête',c:'#7a2f2f',t:8,f(G){
  G.bg(FOND.bandes('#7a2f2f','#873737',150,0)+FOND.sol(640,'#d9a566','#f0c48a'));
  let a,b;if(nv(G)===0){a=un([2,3,4,5,10]);b=entre(3,9)}else if(nv(G)===1){a=entre(12,29);b=entre(3,9)}else{a=entre(12,39);b=un([11,12,13,14,15,16,18,19,21,25])}if(Math.random()<.5)[a,b]=[b,a];const plus=piege(G,.3),n=plus?a+b:a*b;
  const bois=g=>`<path d="${g?'M-360 -110H-10L20 -40L-20 30L14 110H-360Z':'M360 -110H-10L20 -40L-20 30L14 110H360Z'}" fill="#d9a566" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>`;
  const p1=G.sp(bois(1),500,280),p2=G.sp(bois(0),500,280),pl=G.sp(R(-360,-110,720,220,4,'#d9a566',INK,8)+`<path d="M-330 -58H60M-140 62H330M180 -34H330" stroke="#b9813f" stroke-width="6" stroke-linecap="round"/>`,500,280),tx=G.sp(T(a+(plus?' + ':' × ')+b,0,6,140),500,280);
  const c=reponse(G,n,nv(G)?[a*(b-1),(a-1)*b,a*b+a,n+b]:[plus?a*b:a+b,n+a],{gagne:async()=>{FX.frappe();tx.oter();pl.oter();p1.va({x:330,r:-24,y:360},260);p2.va({x:670,r:24,y:360},260);await G.att(230)}});
  return{...c,b:au(G,2.6,5.5,10),dire:['combien']};
}},
{id:'a_moins',n:'La presse',v:'Vite, combien ?',fam:'calcul',but:'Soustractions de tête',c:'#33475c',t:8,f(G){
  G.bg(FOND.bandes('#33475c','#3b526a',90,45)+FOND.sol(480,'#22303f','#4e6880'));
  let a,b;if(nv(G)===0){a=entre(12,39);b=entre(2,9)}else if(nv(G)===1){a=entre(121,480);b=entre(35,a-20)}else{a=un([1000,2000,5000,entre(1100,4900)]);b=entre(130,Math.min(a-60,1900))}const plus=piege(G,.3),n=plus?a+b:a-b;
  const pr=G.sp(`<rect x="-60" y="-700" width="120" height="640" fill="#8fa3b5" stroke="${INK}" stroke-width="7"/>`+R(-400,-70,800,80,14,'#e8385a',INK,8)+[...Array(9)].map((_,i)=>`<path d="M${-380+i*86} 10l38 34l38 -34Z" fill="#fff" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`).join(''),500,60);
  op(G,nf(a)+(plus?' + ':' − ')+nf(b),370,'#fff7e3',660,180).set({s:1});pr.devant();
  const c=reponse(G,n,nv(G)===0?[plus?a-b:a+b,n+10]:[n+10,n-10,n+100,Math.abs(Math.floor(a/10)-Math.floor(b/10))*10+Math.abs(a%10-b%10)],{gagne:async()=>{await pr.va({y:-80},220)}});
  return{...c,b:au(G,2.8,7.5,9),dire:['combien'],tick(){pr.set({y:60+175*Math.min(1,(G.tc||0)/G.tmax)})}};
}},
{id:'a_flash',n:'Le flash',v:'Additionne tout !',fam:'calcul',but:'Additionner des nombres qui défilent',c:'#141033',t:5,f(G){
  G.bg(FOND.rayons('#141033','#1c1747',500,290));const N=au(G,3,4,5),d=au(G,900,1450,2000)*defile(G);
  const l=[...Array(N)].map(()=>nv(G)===0?entre(2,9):nv(G)===1?entre(6,29):entre(12,69)),n=l.reduce((a,b)=>a+b,0);
  G.sp(R(-300,-160,600,320,40,'#050313',INK,10)+`<rect x="-282" y="-142" width="564" height="284" rx="28" fill="none" stroke="#ff5fd0" stroke-width="6"/>`,500,290);
  const e=G.sp('',500,295),pts=G.sp('',500,410);let pret=false,c=null;G.attend=true; // la mèche ne brûle qu'une fois tout affiché
  const mo=(t,co='#8effc0')=>e.html(T(t,0,0,190,co));
  (async()=>{await G.att(G.demo?900:500);for(const[i,x]of l.entries()){mo((i?'+':'')+x,VIVES[i%4]);e.set({s:1.25});e.va({s:1},120);FX.tic(i*2);pts.html(l.map((_,j)=>C((j-(N-1)/2)*34,0,9,j<=i?'#ff5fd0':'#4a4470')).join(''));await G.att(d-90);e.html('');await G.att(90)}
    mo('= ?','#fff');c=reponse(G,n,[n-l[0],n+l[N-1],n+10,n-10]);G.attend=false;pret=true})();
  return{b:au(G,1.8,2.5,3.5),dire:[],next:()=>pret?c.next():null,montre:async()=>{while(!pret)await G.att(80);e.html(T(l.join('+'),0,0,N>4?58:N>3?72:90,'#fff'));await G.att(900);await c.montre()}};
}},
{id:'a_soldes',n:'Les soldes',v:'Quel prix ?',fam:'mesures',but:'Calculer une remise en pourcentage',c:'#ff5f8f',t:9,f(G){
  G.bg(FOND.rayons('#ff5f8f','#ff7aa2',500,270));let p,r,n;
  do{r=au(G,un([10,20,50,50]),un([10,15,20,25,30,40]),un([5,12,15,35,45,60,70]));p=au(G,entre(2,10)*10,entre(4,50)*5,entre(4,60)*10);n=p*(100-r)/100}while(!Number.isInteger(n));
  G.sp(`<path d="M-330 0L-230 -130H330V130H-230Z" fill="#ffd21f" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/><circle cx="-225" r="22" fill="#ff5f8f" stroke="${INK}" stroke-width="7"/>`+T(nf(p)+' €',70,4,130),420,290,1,-4);
  const b=G.sp(`<path d="${[...Array(24)].map((_,i)=>{const q=i%2?92:120,a=i/24*TAU;return(i?'L':'M')+(q*Math.cos(a)).toFixed(0)+' '+(q*Math.sin(a)).toFixed(0)}).join('')}Z" fill="#e8243f" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>`+T('−'+r+' %',0,4,62,'#fff'),800,220,.2,10);b.va({s:1.15},300,'back');
  const c=reponse(G,n,[p*r/100,p-r,n+10,n-10].filter(x=>x>0),{f:v=>nf(v)+' €'});
  return{...c,b:au(G,2.8,6.5,8),dire:['combien']};
}},
{id:'a_gros',n:'Le bras de fer',v:'Le plus grand !',fam:'nombres',but:'Comparer fractions, décimaux et pourcentages',c:'#a04be0',t:7,f(G){
  G.bg(FOND.bandes('#a04be0','#ab5ce8',120,60)+FOND.sol(560,'#5b2590','#7a3bb8'));
  const fr=(a,b)=>({x:a/b,m:T(a,0,-52,100)+`<path d="M-56 4H56" stroke="${INK}" stroke-width="10" stroke-linecap="round"/>`+T(b,0,62,100)}),de=x=>({x,m:T(nf(x),0,4,88)}),pc=x=>({x:x/100,m:T(x+' %',0,4,84)});
  const tire1=()=>{const q=Math.random();if(nv(G)===0){return q<.5?fr(...un([[1,2],[1,4],[3,4],[1,5],[1,10]])):de(entre(1,9)/10)}
    if(q<.45){const b=entre(3,nv(G)===1?9:13);return fr(entre(1,b-1),b)}return q<.75?de(entre(11,95)/100):pc(entre(11,95))};
  let l,g=0;const ec=au(G,.12,.05,.03);do{l=[tire1(),tire1(),tire1()];g++}while(g<900&&(()=>{const s=l.map(o=>o.x).sort((a,b)=>b-a);return s[0]-s[1]<ec||s[1]-s[2]<ec||(nv(G)&&s[0]-s[1]>.22)})());
  const petit=piege(G,.4),mx=(petit?Math.min:Math.max)(...l.map(o=>o.x)),its=l.map((o,i)=>{const s=G.sp(R(-125,-150,250,300,34,VIVES[i+(i>1?1:0)])+R(-100,-125,200,250,24,'#fff')+o.m,190+i*310,350,.3);s.va({s:1},220+i*70,'back');return{v:o.x,sp:s}});
  const c=G.choix(its,mx,{r:140,gagne:async it=>{FX.frappe();await it.sp.va({y:it.sp.y-60,s:1.15},200,'back')}});
  return{...c,verbe:petit?'Le plus PETIT !':'Le plus grand !',b:au(G,3,4.5,5.5),dire:[],montre:async()=>{its.forEach(o=>{const t=G.sp(TO('≈ '+nf(Math.round(o.v*100)/100),0,0,54),o.sp.x,560,.2);t.va({s:1},180,'back')});await c.montre();await G.att(900)}};
}},
{id:'a_suite',n:'Le code secret',v:'La suite ?',fam:'nombres',but:'Trouver la règle d’une suite',c:'#0f6e6e',t:9,f(G){
  G.bg(FOND.damier('#0f6e6e','#117878',80));
  const R0=[()=>{const a=entre(1,12),r=un([2,3,4,5,10]);return i=>a+r*i},()=>{const a=entre(42,60),r=un([2,3,5,10]);return i=>a-r*i},()=>{const a=entre(1,5);return i=>a*2**i}],R1=[()=>{const a=entre(1,5),q=un([2,3]);return i=>a*q**i}],
    R2=[()=>{const a=entre(0,3);return i=>(i+1+a)**2},()=>{const a=entre(1,9);return i=>a+i*(i+1)/2},()=>{const a=entre(1,4),b=entre(2,6),m=[a,b];for(let i=2;i<9;i++)m.push(m[i-1]+m[i-2]);return i=>m[i]},()=>{const a=entre(1,4),k=entre(1,3),m=[a];for(let i=1;i<9;i++)m.push(m[i-1]*2+k);return i=>m[i]}],
    R3=[()=>{const a=entre(2,20),p=entre(4,9),q=entre(1,p-2),m=[a];for(let i=1;i<9;i++)m.push(m[i-1]+(i%2?p:-q));return i=>m[i]},()=>{const a=entre(1,3);return i=>(i+a)**3},()=>{const a=entre(1,4),m=[a];for(let i=1;i<9;i++)m.push(i%2?m[i-1]*2:m[i-1]+3);return i=>m[i]},()=>{const a=entre(1,4),b=entre(20,40);return i=>i%2?b-3*(i>>1):a+4*(i>>1)}];
  const g=un(au(G,R0,[...R1,...R2],[...R2,...R3,...R3]))(),N=nv(G)===2?6:4,s=[...Array(N+1)].map((_,i)=>g(i)),n=s[N],w=Math.min(168,900/(N+1)-10);
  s.forEach((x,i)=>{const z=G.sp(R(-w/2,-70,w,140,22,i===N?'#ffd21f':'#eafff6')+(i===N?`<g class="pulse">${T('?',0,4,96)}</g>`:T(nf(x),0,4,String(x).length>3?46:N>5?58:72)),500+(i-N/2)*(w+10),290,.2);z.va({s:1},160+i*60,'back')});
  const c=reponse(G,n,[2*s[N-1]-s[N-2],s[N-1]+s[1]-s[0],n+1,n-1].filter(x=>x>0));
  return{...c,b:au(G,4,7,10),dire:[]};
}},
{id:'a_signe',n:'Le signe caché',v:'Quel signe ?',fam:'calcul',but:'Retrouver l’opération',c:'#2f6fe0',t:6,f(G){
  G.bg(FOND.pois('#2f6fe0','#3f7dea',18,90));const S={'+':(a,b)=>a+b,'−':(a,b)=>a-b,'×':(a,b)=>a*b,'÷':(a,b)=>a/b};let a,b,c0,s,txt;
  const bon=()=>Object.keys(S).filter(k=>S[k](a,b)===c0);
  do{s=un(Object.keys(S));b=au(G,entre(2,6),entre(2,12),entre(3,19));a=s==='÷'?b*au(G,entre(2,9),entre(3,15),entre(4,24)):au(G,entre(3,12),entre(11,60),entre(15,90));c0=S[s](a,b)}while(bon().length!==1||c0<0||!Number.isInteger(c0));
  // Au niveau Génie, une seconde opération s'ajoute.
  let suite='';if(nv(G)===2){const k=entre(3,15);suite=' + '+k;c0+=k}
  txt=[String(a),b+suite,'= '+nf(c0)];
  G.sp(pancarte(920,200),500,270);const x=nv(G)===2?[-330,-20,320]:[-280,30,300];txt.forEach((t,i)=>G.sp(T(t,0,4,nv(G)===2?80:104),500+x[i],270));
  const tr=G.sp(R(-46,-52,92,104,18,'#ffd21f',INK,6)+T('?',0,4,74),500+(nv(G)===2?-205:-125),270);
  const its=Object.keys(S).map((k,i)=>({v:k,sp:G.sp(C(0,0,82,VIVES[i])+T(k,0,2,124,'#fff','stroke="'+INK+'" stroke-width="14" paint-order="stroke"'),155+i*230,540)}));
  const c=G.choix(its,s,{r:96,gagne:async it=>{tr.html(R(-46,-52,92,104,18,'#8effa8',INK,6)+T(s,0,4,92));FX.cloche();await tr.bond(1.2,180)}});
  return{...c,b:au(G,2.8,4.5,8),dire:[]};
}},
{id:'a_compte',n:'Le compte est bon',v:'Fais le total !',fam:'calcul',but:'Choisir des nombres qui font le total',geste:true,c:'#e0702a',t:10,f(G){
  G.bg(FOND.rayons('#e0702a','#e87d3a',500,170));const N=au(G,2,3,3),K=6,mx=au(G,15,39,79);let l;do l=mele([...Array(80).keys()].slice(au(G,3,5,11),mx+1)).slice(0,K);while(new Set(l).size<K);
  const sol=l.slice(0,N),n=sol.reduce((a,b)=>a+b,0),ti=mele(l);G.sp(pancarte(300,150,'#ffd21f')+T(n,0,4,116),500,185);
  const lab=G.sp('',500,640);const maj=()=>{const s=its.filter(o=>o.on).reduce((a,o)=>a+o.v,0);lab.html(s?TO(s,0,0,52,'#fff'):'');return s};
  const pe=(v,on)=>R(-120,-68,240,136,30,on?'#8effa8':'#fff')+T(v,0,4,84);
  const its=ti.map((v,i)=>({v,on:false,sp:G.sp(pe(v,false),220+(i%3)*280,365+Math.floor(i/3)*165)}));
  its.forEach(o=>{o.sp.w=100;o.sp.tap=()=>{o.on=!o.on;FX.pose(its.filter(x=>x.on).length*3);o.sp.html(pe(o.v,o.on));o.sp.bond(1.08,120);const s=maj();
    if(s===n){its.forEach(x=>x.sp.tap=null);G.vif=false;FX.cloche();G.att(180).then(()=>G.juste({x:500,y:300}))}else if(s>n){G.faux('trop',o.sp);if(!G.fini){its.forEach(x=>{x.on=false;x.sp.html(pe(x.v,false))});maj()}}}});
  const bon=()=>its.find(o=>sol.includes(o.v)&&!o.on);
  return{verbe:'Fais '+n+' !',b:au(G,3.5,7.5,12),dire:[],next:()=>{const m=its.find(o=>o.on&&!sol.includes(o.v))||bon();return m?{x:m.sp.x,y:m.sp.y,sp:m.sp}:null},montre:async()=>{its.forEach(o=>{o.on=sol.includes(o.v);o.sp.html(pe(o.v,o.on))});maj();await G.att(1200)}};
}},
{id:'a_vrai',n:'Le détecteur',v:'Vrai ou faux ?',fam:'calcul',but:'Repérer un calcul faux d’un coup d’œil',c:'#1c7a4a',t:6,f(G){
  G.bg(FOND.rayons('#1c7a4a','#228655',500,260));let a,b,r,t;const q=al(3);
  if(q===0){a=au(G,entre(2,6),entre(6,19),entre(13,29));b=au(G,entre(2,9),entre(4,9),entre(11,19));r=a*b;t=a+' × '+b}
  else if(q===1){a=au(G,entre(11,29),entre(60,300),entre(300,1900));b=au(G,entre(2,9),entre(35,190),entre(150,900));r=a+b;t=nf(a)+' + '+nf(b)}
  else{b=au(G,entre(2,5),entre(4,12),entre(6,18));r=au(G,entre(2,9),entre(6,19),entre(11,29));t=nf(b*r)+' ÷ '+b}
  const vrai=Math.random()<.5,af=vrai?r:propose(r,q===0?[r+a,r-b,r+10]:[r+10,r-10]).find(x=>x!==r);
  G.sp(pancarte(860,250),500,265,.3).va({s:1},200,'back');const s=t+' = '+nf(af);G.sp(T(s,0,4,s.length>17?74:s.length>12?90:118),500,268);
  const its=[{v:true,sp:G.sp(buzzer('#2bb84f',coche),300,535)},{v:false,sp:G.sp(buzzer('#e8385a',croix),700,535)}];
  const c=G.choix(its,vrai,{r:120,gagne:async it=>{FX.frappe();await it.sp.va({sy:.8},70);await it.sp.va({sy:1},90)}});
  return{...c,b:au(G,2.3,3.5,6),dire:['vrai'],montre:async()=>{if(!vrai){const z=G.sp(TO(nf(r),0,0,100,'#8effa8'),500,400,.2);z.va({s:1},180,'back')}await c.montre();await G.att(700)}};
}},
{id:'a_heure',n:'Le dernier train',v:'Quelle heure ?',fam:'mesures',but:'Ajouter ou retirer une durée',c:'#24304a',t:9,f(G){
  G.bg(plein('#24304a')+FOND.bandes('#24304a','#2a3856',140,90)+FOND.sol(640,'#11182a','#3c4c70'));
  const f=x=>{x=(x%1440+1440)%1440;return Math.floor(x/60)+' h '+String(x%60).padStart(2,'0')};
  const h=entre(6,21)*60+au(G,entre(0,3)*15,entre(0,11)*5,entre(1,58)),moins=nv(G)?Math.random()<.45:piege(G),d=au(G,un([15,30,30,60]),entre(9,27)*5,entre(47,219)),n=((moins?h-d:h+d)%1440+1440)%1440;
  const du=d<60?d+' min':Math.floor(d/60)+' h '+String(d%60).padStart(2,'0');
  G.sp(R(-330,-90,660,180,26,'#0a0e1a',INK,8)+T(f(h),0,4,130,'#ffb01f'),500,200);const z=G.sp(pancarte(440,120,moins?'#ffb3c4':'#b9ffde')+T((moins?'− ':'+ ')+du,0,4,76),500,385,.2);z.va({s:1},260,'back');
  const op=nv(G)?[n]:[n,((h+(moins?d:-d))%1440+1440)%1440];for(const e of mele([60,-60,10,-10,40,-40,20])){const x=((n+e)%1440+1440)%1440;if(op.length<4&&!op.includes(x))op.push(x)};
  const c=G.choix(touches(G,mele(op),{f,w:226}),n,{r:112});return{...c,b:au(G,4,7.5,10),dire:[]};
}},
{id:'a_multi',n:'La chasse',v:'Attrape-les tous !',fam:'nombres',but:'Multiples, puis nombres premiers',geste:true,c:'#12507a',t:8,f(G){
  G.bg(plein('#12507a')+FOND.pois('#12507a','#175c8b',26,160)+FOND.collines(690,'#e8c98a'));
  const pr=n=>{if(n<2)return false;for(let i=2;i*i<=n;i++)if(n%i===0)return false;return true},prem=nv(G)===2&&Math.random()<.65||nv(G)===1&&Math.random()<.3,k=prem?0:paquet('chasse'+nv(G),[[2,3,4,5,10],[6,7,8,9,11,12,13,14,15,16],[7,11,12,13,14,16,17,18,19,23]][nv(G)]);
  const mx=prem?au(G,30,50,99):k*au(G,10,12,12),ok=prem?pr:n=>n%k===0,B=entre(3,4),l=[];let g=0;while(l.filter(ok).length<B){const x=prem?entre(2,mx):k*entre(2,Math.floor(mx/k));if(ok(x)&&!l.includes(x))l.push(x)}
  while(l.length<9&&g++<900){let x=prem?un([entre(2,mx)|1,entre(2,mx)|1,entre(4,mx)]):k*entre(2,Math.floor(mx/k))+un([-2,-1,1,2,3]);if(x>1&&!ok(x)&&!l.includes(x))l.push(x)}
  const its=mele(l).map((v,i)=>({v,sp:G.sp(`<g class="flotte" style="animation-delay:${-i*.4}s"><circle r="80" fill="#dff6ff" stroke="${INK}" stroke-width="6"/><path d="M-52 -34Q-40 -58 -16 -62" stroke="#fff" stroke-width="10" fill="none" stroke-linecap="round"/>${T(v,0,4,String(v).length>2?64:78)}</g>`,220+(i%3)*280,185+Math.floor(i/3)*180,.2)}));
  its.forEach((o,i)=>{o.sp.va({s:1},180+i*30,'back');o.sp.w=84;o.sp.tap=()=>{o.sp.tap=null;if(ok(o.v)){FX.pop();o.pris=true;o.sp.va({s:1.5,o:0},180);if(its.every(x=>!ok(x.v)||x.pris)){G.vif=false;G.att(150).then(()=>G.juste(o.sp))}}else{o.sp.va({o:.3},200);G.faux('erreur',o.sp)}}});
  const r=()=>its.filter(o=>ok(o.v)&&!o.pris);
  return{verbe:prem?'Les nombres premiers !':'Les multiples de '+k+' !',b:au(G,4.5,7,8.5),dire:[],next:()=>{const o=r()[0];return o?{x:o.sp.x,y:o.sp.y,sp:o.sp,vite:true}:null},montre:async()=>{for(const o of r()){G.halo(o.sp,88);FX.tic(3);await G.att(160)}await G.att(900)}};
}},
{id:'a_oeil',n:'Coup d’œil',v:'Combien, à peu près ?',fam:'nombres',but:'Estimer une quantité',c:'#ffc928',t:5,f(G){
  G.bg(FOND.rayons('#ffc928','#ffd556',500,290));const n=au(G,entre(12,30),entre(25,70),entre(50,140)),W=640,H=350;
  // Points posés au hasard sans se toucher.
  const r=au(G,14,11,7.5),l=[];let g=0;while(l.length<n&&g++<60000){const x=(Math.random()-.5)*(W-60),y=(Math.random()-.5)*(H-50);if(l.every(p=>(p[0]-x)**2+(p[1]-y)**2>(2.35*r)**2))l.push([x,y])}
  const N=l.length,co=un(['#e8385a','#2f6fe0','#1c7a4a']);G.sp(R(-W/2,-H/2,W,H,34,'#fff',INK,8),500,280);const pt=G.sp(l.map(([x,y])=>`<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${r}" fill="${co}"/>`).join(''),500,280);
  // Les points restent visibles et les réponses sont très écartées : on gagne en estimant bien, pas au hasard.
  const q=au(G,1.7,1.6,1.5),k=al(4),op=[...Array(4)].map((_,i)=>i===k?N:Math.round(N*q**(i-k)));
  const c=G.choix(touches(G,op),N,{r:112});return{...c,b:au(G,3.2,3.4,4),dire:['combien'],montre:async()=>{await c.montre();await G.att(700)}};
}},
{id:'a_angle',n:'Le compas dans l’œil',v:'Quel angle ?',fam:'espace',but:'Estimer un angle',c:'#c7e8f7',t:5,f(G){
  G.bg(plein('#c7e8f7')+`<path d="${[...Array(60)].map((_,i)=>`M${-1000+i*50} -900V1700`).join('')}${[...Array(52)].map((_,i)=>`M-1000 ${-900+i*50}H2000`).join('')}" stroke="#a9d4e8" stroke-width="3"/>`);
  const e=au(G,40,30,20),a=au(G,un([20,45,60,90,120,150,170]),entre(3,34)*5,entre(12,172)),ro=entre(0,359),r=215,P=t=>{const u=(t-0)*TAU/360;return[r*Math.cos(u),-r*Math.sin(u)]},mi=ro+a/2,cx=500-90*Math.cos(mi*TAU/360),cy=285+80*Math.sin(mi*TAU/360),q=90,[x1,y1]=P(ro),[x2,y2]=P(ro+a);
  G.sp(`<path d="M0 0L${x1*q/r} ${y1*q/r}A${q} ${q} 0 0 0 ${x2*q/r} ${y2*q/r}Z" fill="#ffd21f" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><path d="M${x1} ${y1}L0 0L${x2} ${y2}" fill="none" stroke="#e8385a" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/>`,cx,cy,.4).va({s:1},220,'back');
  let k,op;do{k=al(4);op=[...Array(4)].map((_,i)=>a+(i-k)*e)}while(op[0]<5||op[3]>179);
  const c=G.choix(touches(G,op,{f:v=>v+'°'}),a,{r:112});return{...c,b:au(G,3.2,3.6,4.2),dire:[]};
}},
{id:'a_range',n:'Le podium',v:'Du plus petit au plus grand !',fam:'nombres',but:'Ranger négatifs, décimaux et fractions',geste:true,c:'#5a3fd0',t:8,f(G){
  G.bg(FOND.pois('#5a3fd0','#684edb',9,80)+FOND.sol(600,'#38268a','#7a63e6'));const N=au(G,4,5,5);
  const T1=()=>{const q=Math.random();if(nv(G)===0)return{x:entre(-9,20)};if(nv(G)===1)return q<.5?{x:entre(-39,39)/10}:{x:entre(-399,399)/100};if(q<.35){const b=entre(2,9),a=entre(1,2*b);return pgcd(a,b)===1&&b>1?{x:a/b,t:a+'/'+b}:{x:entre(-19,29)/10}}return{x:q<.7?entre(-19,29)/10:entre(-199,299)/100}};
  let l,g=0;do{l=[...Array(N)].map(T1);g++;var s=[...l].sort((a,b)=>a.x-b.x)}while(g<999&&s.some((o,i)=>i&&o.x-s[i-1].x<.045));const desc=piege(G,.4);if(desc)s.reverse();
  const w=900/N-14,its=mele(l).map((o,i)=>({...o,sp:G.sp(R(-w/2,-80,w,160,28,'#fff')+T(o.t||nf(o.x),0,4,w<180?58:74),500+(i-(N-1)/2)*(w+14),260,.2)}));let k=0;
  its.forEach((o,i)=>{o.sp.va({s:1},170+i*40,'back');o.sp.w=w/2.2;o.sp.tap=()=>{if(o.x===s[k].x){o.sp.tap=null;FX.pose(k*3);o.sp.va({x:500+(k-(N-1)/2)*(w+14),y:500},200);k++;if(k===N){G.vif=false;G.att(240).then(()=>G.juste({x:500,y:400}))}}else G.faux('erreur',o.sp)}});
  const cur=()=>k<N?its.find(o=>o.x===s[k].x):null;
  return{verbe:desc?'Du plus GRAND au plus petit !':'Du plus petit au plus grand !',b:au(G,4,6,7.5),dire:[desc?'ordred':'ordre'],next:()=>{const o=cur();return o?{x:o.sp.x,y:o.sp.y,sp:o.sp}:null},montre:async()=>{while(k<N){const o=cur();o.sp.va({x:500+(k-(N-1)/2)*(w+14),y:500},200);FX.tic(k*3);k++;await G.att(200)}await G.att(800)}};
}},
{id:'a_unites',n:'Le labo',v:'Convertis !',fam:'mesures',but:'Convertir des unités',c:'#c2f0d8',t:8,f(G){
  G.bg(FOND.pois('#c2f0d8','#b2e6ca',22,120)+FOND.sol(640,'#2fa36b','#5fd09a'));
  const U=[['km','m',1000],['m','cm',100],['kg','g',1000],['cm','mm',10],['L','cL',100],['h','min',60],...(nv(G)?[['min','s',60],['t','kg',1000],['m²','cm²',10000],['L','mL',1000]]:[]),...(nv(G)===2?[['m³','L',1000],['ha','m²',10000],['j','h',24]]:[])];
  const[a,b,k]=un(U),x=k===60||k===24?un(nv(G)?[1.5,2,2.5,3,.5,.25,4]:[.5,1.5,2,3]):au(G,entre(1,9)/un([1,1,2]),entre(11,99)/10,entre(3,499)/100),n=Math.round(x*k*1000)/1000,envers=nv(G)>0&&k!==60&&k!==24&&Math.random()<.4;
  const q=envers?n:x,r=envers?x:n,l=[r];for(const m of k===60||k===24?mele([.5,2,1.5,.75,100/k]):mele([10,.1,100,.01])){const y=Math.round(r*m*1e4)/1e4;if(l.length<4&&!l.includes(y)&&y>0)l.push(y)}
  G.sp(pancarte(800,220),500,280,.3).va({s:1},200,'back');const t=nf(q)+' '+(envers?b:a)+' = ? '+(envers?a:b);G.sp(T(t,0,4,t.length>14?82:104),500,284);
  const c=G.choix(touches(G,mele(l),{w:220}),r,{r:112});return{...c,b:au(G,3.8,5,5.8),dire:[]};
}},
{id:'a_x',n:'Le x mystère',v:'Trouve x !',fam:'calcul',but:'Résoudre une petite équation',c:'#2b2540',t:9,f(G){
  G.bg(FOND.bandes('#2b2540','#322b4b',70,30));const x=au(G,entre(2,10),entre(3,15),entre(-9,18)),a=au(G,entre(2,5),entre(3,9),entre(4,12)),b=entre(2,au(G,12,30,60));let t;const q=nv(G)?al(3):0;
  if(q===0)t=nv(G)===0?(Math.random()<.5?`x + ${b} = ${x+b}`:`${a}x = ${a*x}`):`${a}x + ${b} = ${nf(a*x+b)}`;else if(q===1)t=`${a}x − ${b} = ${nf(a*x-b)}`;else{const c=entre(2,a-1);t=c===1?`${a}x = x + ${nf((a-1)*x)}`:`${a}x − ${b} = ${c}x ${(a-c)*x-b<0?'−':'+'} ${Math.abs((a-c)*x-b)}`}
  const p=op(G,t,270,'#fff7e3',860,220);entree(p);
  const c=reponse(G,x,[x+1,x-1,x+2,-x].filter(v=>x<0||v>0));return{...c,b:au(G,3,6.5,9),dire:[]};
}},
{id:'a_avion',n:'L’avion',v:'Combien à bord ?',fam:'problemes',but:'Suivre les passagers d’escale en escale',c:'#6cc3f5',t:5,f(G){
  G.bg(FOND.ciel('#6cc3f5')+FOND.sol(455,'#5a6472','#8a95a5')+`<path d="M-900 505H1900" stroke="#fff" stroke-width="10" stroke-dasharray="70 50"/>`);
  const N=au(G,2,3,4),d=au(G,1700,2500,3200)*defile(G),VI=mele(['Paris','Rome','Oslo','Madrid','Tokyo','Lima','Dakar','Montréal','Athènes','Berlin','Lisbonne','Le Caire']);
  const dep=au(G,entre(4,9)*10,entre(60,160),entre(120,280)),ev=[];let n=dep;
  while(ev.length<N){const q=Math.random();let t,s;
    if(nv(G)===2&&q<.22&&n%2===0&&n>40&&!ev.some(e=>e.f)){t='la moitié descend';s=-n/2;ev.push({t,s,f:1});n+=s;continue}
    if(nv(G)>0&&q>.8&&!ev.some(e=>e.f)){const r=entre(3,nv(G)===1?6:9),k=entre(3,nv(G)===1?6:8);t='+ '+r+' rangées de '+k;s=r*k;ev.push({t,s,f:1});n+=s;continue}
    const x=au(G,un([2,3,4,5,6,8,10,20]),entre(12,59),entre(17,98)),moins=ev.length&&ev[ev.length-1].s<0?q<.3:q<.6;s=moins?-x:x;if(n+s<8||n+s>400)continue;ev.push({t:(moins?'− ':'+ ')+x,s});n+=s}
  const corps=`<path d="M-250 -10L-330 -120H-268L-178 -44Z" fill="#e8385a" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/><path d="M-290 0Q-250 -58 -120 -60H170Q280 -52 318 6Q300 50 180 52H-150Q-262 48 -290 0Z" fill="#fff" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/><path d="M-284 10Q-200 26 316 12Q296 50 180 52H-150Q-258 48 -284 10Z" fill="#e8385a"/><path d="M212 -34Q262 -28 282 -6H214Z" fill="#8fd8ff" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>${[...Array(9)].map((_,i)=>R(-160+i*38,-36,22,28,9,'#33507a',INK,4)).join('')}<path d="M-30 18H70L-70 128H-134Z" fill="#c8d3e0" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>`;
  const av=G.sp(corps,-420,240,.95),pan=G.sp('',500,520);let pret=false,c=null;G.attend=true;
  const ecrit=(ville,x,co)=>{pan.html(pancarte(740,170,co)+T(ville,0,-46,40,INK,'opacity=".75"')+T(x,0,24,x.length>14?62:92));pan.set({s:.5});pan.va({s:1},170,'back')};
  (async()=>{await G.att(G.demo?700:250);av.va({x:470},420,'out');ecrit('Départ : '+VI[0],dep+' à bord','#ffd21f');FX.pose(2);await G.att(d);
    for(const[i,e]of ev.entries()){pan.html('');FX.whoosh();await av.va({x:1450,y:120,r:-10},230,'in');av.set({x:-420,y:120,r:8});await av.va({x:470,y:240,r:0},290,'out');ecrit(VI[i+1],e.t,e.s>0?'#b9ffde':'#ffc2cf');FX.pose(4+i*2);await G.att(d-200)}
    pan.html('');av.va({y:200},200);const b=G.sp(TO('Combien à bord ?',0,0,64),500,410,.3);b.va({s:1},200,'back');
    const der=ev[N-1].s;c=reponse(G,n,[n-2*der,n-ev[0].s,n+10,n-10].filter(x=>x>0));G.attend=false;pret=true})();
  return{b:au(G,1.8,2.2,2.5),dire:['combien'],next:()=>pret?c.next():null,
    montre:async()=>{while(!pret)await G.att(80);const l=dep+ev.map(e=>(e.s<0?' − ':' + ')+Math.abs(e.s)).join('')+' = '+n,z=G.sp(pancarte(900,130,'#fff')+T(l,0,4,l.length>24?52:66),500,410,.3);z.va({s:1},200,'back');await G.att(900);await c.montre();await G.att(900)}};
}},
{id:'a_boss',n:'Le grand cerveau',v:'Enchaîne !',fam:'calcul',but:'Garder un résultat en tête',boss:true,c:'#5a1230',t:26,f(G){
  G.bg(FOND.rayons('#5a1230','#681a3b',500,220));const N=6;let i=0,val=entre(3,12),its=[],b,occ=true;
  const ce=G.sp('',500,235,.95);const tete=()=>ce.html(`<g class="flotte">${monstre('#e35fa0','#ffb3d6')}${gueule(.5)}</g>`);tete();
  const vie=G.sp('',500,100);const pv=()=>vie.html(R(-210,-14,420,28,14,'#22143a',INK,5)+`<rect x="-204" y="-8" width="${408*(N-i)/N}" height="16" rx="8" fill="#ffd21f"/>`);pv();
  const bu=G.sp('',500,430);
  // Le résultat précédent reste affiché, sauf avec les calculs de génie, où il faut le retenir.
  const ask=()=>{its.forEach(o=>o.sp.oter());const l=[];const p=tire2(G,[2,8,14],[9,29,59]);l.push(['+ '+p,val+p]);if(val>p+2)l.push(['− '+p,val-p]);const f_=force(G),m=f_<.5?2:f_<1.5?un([2,3,4]):un([3,4,5,6]);if(val*m<ip(G,[40,160,420]))l.push(['× '+m,val*m],['× '+m,val*m]);const d=(nv(G)?[2,3,4,5,6,7,8,9]:[2,3,4,5]).filter(k=>val%k===0&&val/k>2);if(d.length){const k=un(d);l.push(['÷ '+k,val/k],['÷ '+k,val/k])}
    const[t,r]=un(l);b=r;const cache=(nv(G)===2||force(G)>=2.5)&&i>0;const s=(cache?'…':val)+' '+t;bu.html(pancarte(460,150,'#ffd21f')+T(s,0,4,104));bu.set({s:.6});bu.va({s:1},180,'back');
    its=touches(G,propose(r,[r+10,r-10]));its.forEach(o=>{o.sp.w=90;o.sp.tap=()=>jette(o)});occ=false};
  const jette=async o=>{if(occ)return;if(o.v!==b){o.sp.tap=null;o.sp.va({o:.25},150);G.faux('erreur',ce);return}occ=true;FX.whoosh();o.sp.devant();await o.sp.va({x:500,y:230,s:.5},200);FX.frappe();val=b;i++;pv();G.etoiles(500,230,7);ce.bond(1.15,180);await G.att(120);
    if(i===N){G.vif=false;FX.boum();await ce.va({y:-300,r:400,s:.2},600,'in');G.juste({x:500,y:250});return}ask()};
  const init=async()=>{const c=G.sp(pancarte(330,190)+T(val,0,4,140),500,430,.2);await c.va({s:1},200,'back');await G.att(G.demo?900:750);c.oter();ask()};init();
  return{b:ip(G,[14,24,36]),dire:[],next:()=>{const o=its.find(o=>o.v===b);return occ||!o?null:{x:o.sp.x,y:o.sp.y,sp:o.sp}},montre:async()=>{if(its.length){bu.html(pancarte(460,150,'#8effa8')+T('= '+nf(b),0,4,104));const o=its.find(o=>o.v===b);if(o&&!occ)G.halo(o.sp,96)}await G.att(1100)}};
}},
{id:'a_rafale',n:'La rafale',v:'Vrai ou faux ? Vite !',fam:'calcul',but:'Huit calculs vrais ou faux à la suite',boss:true,c:'#0d4f63',t:18,f(G){
  G.bg(FOND.rayons('#0d4f63','#11607a',500,300));const N=8;let i=0,vrai,occ=true,r;
  const vie=G.sp('',500,112),pv=()=>vie.html([...Array(N)].map((_,k)=>C((k-(N-1)/2)*52,0,18,k<i?'#8effa8':'#22143a',INK,5)).join(''));pv();
  const ca=G.sp('',500,300);
  const ask=()=>{let a,b,t;const q=al(4);
    if(q===0){a=tire2(G,[2,6,12],[6,16,25]);b=tire2(G,[2,3,4],[9,9,12]);r=a*b;t=a+' × '+b}
    else if(q===1){a=tire2(G,[11,40,150],[29,190,900]);b=tire2(G,[2,25,85],[9,99,600]);r=a+b;t=a+' + '+b}
    else if(q===2){a=tire2(G,[12,90,300],[29,250,999]);b=tire2(G,[2,25,85],[9,85,290]);r=a-b;t=a+' − '+b}
    else{b=tire2(G,[2,3,6],[5,9,15]);r=tire2(G,[2,5,8],[9,15,25]);t=b*r+' ÷ '+b}
    vrai=Math.random()<.5;const af=vrai?r:propose(r,[r+10,r-10]).find(x=>x!==r),s=t+' = '+af;
    ca.html(pancarte(840,220)+T(s,0,4,s.length>16?74:s.length>14?88:112));ca.set({x:1300,o:1});ca.va({x:500},150,'out').then(()=>occ=false)};
  const its=[{v:true,sp:G.sp(buzzer('#2bb84f',coche),300,540)},{v:false,sp:G.sp(buzzer('#e8385a',croix),700,540)}];
  its.forEach(o=>{o.sp.w=110;o.sp.tap=async()=>{if(occ)return;o.sp.bond(1.08,110);
    if(o.v!==vrai){FX.frappe();G.faux('erreur',ca);if(!G.fini){occ=true;await ca.va({x:-400},160,'in');ask()}return}
    occ=true;i++;pv();FX.pose(i*2);if(i===N){G.vif=false;FX.boum();await ca.va({s:1.3,o:0},220);G.juste({x:500,y:300});return}await ca.va({x:-400},130,'in');ask()}});
  ask();
  return{b:ip(G,[15,24,38]),dire:['vrai'],next:()=>{if(occ)return null;const o=its.find(o=>o.v===vrai);return{x:o.sp.x,y:o.sp.y,sp:o.sp}},montre:async()=>{if(!vrai){const z=G.sp(TO('= '+nf(r),0,0,90,'#8effa8'),500,430,.2);z.va({s:1},160,'back')}G.halo(its.find(o=>o.v===vrai).sp,120);await G.att(900)}};
}},
];
// ---------- deuxième série : gestes et sujets plus variés ----------
// Un calcul de tête à la hauteur du niveau : { t : texte, r : résultat }.
const calc=(G,ops=4)=>{const q=al(ops);let a,b;
  if(q===0){a=tire2(G,[2,7,13],[6,19,29]);b=tire2(G,[3,3,6],[9,9,15]);return{t:a+' × '+b,r:a*b}}
  if(q===1){a=tire2(G,[11,60,250],[29,290,900]);b=tire2(G,[2,35,150],[9,190,800]);return{t:nf(a)+' + '+nf(b),r:a+b}}
  if(q===2){a=tire2(G,[12,120,400],[29,400,1500]);b=tire2(G,[2,35,125],[9,110,390]);return{t:nf(a)+' − '+nf(b),r:a-b}}
  b=tire2(G,[2,4,6],[5,9,15]);const r=tire2(G,[3,8,13],[9,24,39]);return{t:nf(b*r)+' ÷ '+b,r}};
const premier=n=>{if(n<2)return false;for(let i=2;i*i<=n;i++)if(n%i===0)return false;return true};
const jeuE=id=>JEUX.find(j=>j.id===id);
// Carte réponse posée en ligne, avec un dessin au lieu d'un nombre.
const cases4=(G,l,y=560)=>l.map((m,i)=>{const s=G.sp(R(-108,-100,216,200,30,'#fff')+m,pas(l.length,135,865)[i],y,.2);s.va({s:1},180+i*50,'back');return{v:i,sp:s}});
L.push(
{id:'a_ninja',n:'Le ninja du calcul',v:'Coupe !',fam:'calcul',but:'Estimer vite si un calcul dépasse un nombre',geste:true,c:'#2b2540',t:10,f(G){
  const s0=au(G,un([20,25,30]),un([80,100,120]),un([200,250,300]));
  const tire=bon=>{for(let g=0;g<500;g++){const a=au(G,entre(2,6),entre(4,19),entre(7,29)),b=au(G,entre(2,9),entre(4,12),entre(6,19)),v=a*b,e=Math.abs(v-s0)/s0;if((v>s0)===!!bon&&e>.06&&e<.6)return{v,txt:a+'×'+b}}return bon?{v:s0*2,txt:s0+'×2'}:{v:s0/2,txt:s0+'÷2'}};
  G.bs={s0,N:2,tire};const d=jeuE('ninja').f(G);delete G.bs;
  return{...d,verbe:'Coupe ce qui dépasse '+s0+' !',dire:[],aide:null,b:au(G,6,7,8)};
}},
{id:'a_paire',n:'Les deux font la paire',v:'Trouve les deux !',fam:'calcul',but:'Retrouver les deux facteurs d’un produit',geste:true,c:'#12708a',t:10,f(G){
  G.bg(FOND.pois('#12708a','#1a7f9b',22,120));let l,n,ti,g=0;const lo=au(G,2,3,6),hi=au(G,9,15,24),duos=()=>{let c=0;for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)if(l[i]*l[j]===n)c++;return c};
  do{l=mele([...Array(hi-lo+1)].map((_,i)=>i+lo)).slice(0,6);n=l[0]*l[1]}while((duos()!==1||!nv(G)&&n>45)&&g++<900);const sol=l.slice(0,2);ti=mele(l);
  G.sp(pancarte(420,150,'#ffd21f')+T('? × ? = '+n,0,4,76),500,185);let pris=null;
  const pe=(v,c)=>C(0,0,82,c)+`<path d="M-50 -34Q-38 -58 -14 -62" stroke="#fff" stroke-width="10" fill="none" stroke-linecap="round"/>`+T(v,0,4,84);
  const its=ti.map((v,i)=>({v,sp:G.sp(pe(v,'#dff6ff'),230+(i%3)*270,365+Math.floor(i/3)*185,.2)}));
  its.forEach((o,i)=>{o.sp.va({s:1},180+i*30,'back');o.sp.w=88;o.sp.tap=()=>{if(pris===o){pris=null;o.sp.html(pe(o.v,'#dff6ff'));return}o.sp.html(pe(o.v,'#8effa8'));o.sp.bond(1.1,120);FX.pose(pris?6:2);if(!pris){pris=o;return}
    if(pris.v*o.v===n){its.forEach(x=>x.sp.tap=null);G.vif=false;FX.cloche();G.att(180).then(()=>G.juste({x:500,y:300}))}else{const p=pris;pris=null;G.faux('erreur',o.sp);if(!G.fini)for(const x of[p,o])x.sp.html(pe(x.v,'#dff6ff'))}}});
  return{verbe:'Quel produit fait '+n+' ?',b:au(G,3.8,6.5,10),dire:[],next:()=>{const m=pris&&!sol.includes(pris.v)?pris:its.find(o=>sol.includes(o.v)&&o!==pris);return{x:m.sp.x,y:m.sp.y,sp:m.sp}},montre:async()=>{its.filter(o=>sol.includes(o.v)).forEach(o=>{o.sp.html(pe(o.v,'#8effa8'));G.halo(o.sp,92)});await G.att(1200)}};
}},
{id:'a_route',n:'La bonne sortie',v:'Prends la bonne voie !',fam:'calcul',but:'Calculer avant d’arriver aux panneaux',c:'#6cc043',t:8,f(G){
  G.bg(plein('#6cc043')+`<rect x="140" y="${B0}" width="720" height="${BW}" fill="#5b5570"/><path d="M140 ${B0}v${BW}M860 ${B0}v${BW}" stroke="${INK}" stroke-width="8"/><path d="M168 ${B0}v${BW}M832 ${B0}v${BW}" stroke="#fff" stroke-width="8"/>`);
  const tr=G.sp(`<path d="M380 -800V1600M620 -800V1600" stroke="#fff" stroke-width="14" stroke-dasharray="80 70"/>`,0,0),{t,r}=calc(G),X=[262,500,738],op=propose(r,[r+10,r-10],3);
  const V=G.sp(voiture(),500,600,.85),its=op.map((v,i)=>({v,sp:G.sp(R(-108,-54,216,108,20,'#2f6fe0','#fff',8)+T(nf(v),0,4,nf(v).length>4?58:74,'#fff'),X[i],300)}));
  G.sp(pancarte(520,120)+T(t,0,4,82),500,155);let parti=false;
  const c=G.choix(its,r,{r:120,gagne:async it=>{parti=true;FX.moteur();await V.va({x:it.sp.x,r:it.sp.x<500?-10:it.sp.x>500?10:0},180);await V.va({y:-160,r:0},320,'in')}});
  return{...c,b:au(G,3,6,9),dire:[],tick(dt){tr.y=(tr.y+dt*[260,320,420,560][G.v])%150;tr.maj();if(!parti)for(const o of its){o.sp.y=300+150*Math.min(1,(G.tc||0)/G.tmax);o.sp.maj()}}};
}},
{id:'a_droite',n:'L’atterrissage',v:'Vise juste !',fam:'nombres',but:'Placer un nombre sur une ligne presque sans repères',geste:true,c:'#7fc7ff',t:7,f(G){
  G.bg(FOND.ciel()+FOND.sol(455,'#4fc64f','#7ee07a'));const X=80,W=840,K=au(G,[[0,100],[0,200],[0,50]],[[0,1000],[-50,50],[100,300],[0,1]],[[0,2500],[-200,600],[0,1],[1,2]]),[a,b]=un(K);let v,x,t,g=0;
  do{const f=.08+Math.random()*.84;if(b-a===1&&Math.random()<.6){const q=entre(3,au(G,5,5,8)),p=entre(1,q-1);if(pgcd(p,q)>1){v=null;continue}v=a+p/q;t=a?(a*q+p)+'/'+q:p+'/'+q}else{v=b-a===1?Math.round((a+f)*100)/100:Math.round(a+f*(b-a));t=nf(v)}x=(v-a)/(b-a)}while((v==null||x<.08||x>.92||Math.abs(x-.5)<.03)&&g++<500);
  const cx=X+x*W,tol=au(G,78,68,60);
  // Repères : le milieu toujours, les quarts en Facile ou après une erreur.
  const quarts=()=>G.sp(`<path d="M${X+W/4} 448V492M${X+W*.75} 448V492" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>`,0,0);if(nv(G)===0)quarts();
  G.sp(`<path d="M${X+W/2} 440V500" stroke="${INK}" stroke-width="10" stroke-linecap="round"/>`,0,0);G.sp(`<path d="M${X} 470H${X+W}" stroke="${INK}" stroke-width="14" stroke-linecap="round"/><path d="M${X} 430V510M${X+W} 430V510" stroke="${INK}" stroke-width="12" stroke-linecap="round"/>`+T(nf(a),X,555,60)+T(nf(b),X+W,555,60),0,0);
  const av=G.sp(`<path d="M-90 -40Q0 -150 90 -40Z" fill="#a06bff" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><path d="M-86 -40L-40 26M86 -40L40 26M0 -40V26" stroke="${INK}" stroke-width="4"/>`+R(-78,20,156,88,20,'#fff')+T(t,0,66,t.length>4?50:62),500,230);let u=0,fini=false;
  const cible=(co='#2bb84f')=>G.sp(`<path d="M0 -34V34" stroke="${co}" stroke-width="16" stroke-linecap="round"/>`,cx,470),pose=async xx=>{fini=true;await av.va({x:xx,y:352},240,'in');FX.pose(4)};
  return{verbe:'Où est '+t+' ?',b:au(G,3,4,4.5),dire:[],tick(dt){u+=dt;if(!fini)av.set({x:500+Math.sin(u*1.1)*60,y:230+Math.sin(u*2.3)*10})},
    bas(px,y){if(fini||y<300)return;if(Math.abs(px-cx)<=tol){G.vif=false;pose(px).then(()=>{cible();return G.att(250)}).then(()=>G.juste(av))}else{const z=G.sp(`<path d="M-20 -20L20 20M20 -20L-20 20" stroke="#e8385a" stroke-width="14" stroke-linecap="round"/>`,px,470);G.att(1200).then(()=>z.oter());if(nv(G)>0)quarts();G.faux('erreur')}},
    next:()=>fini?null:{x:cx,y:480},montre:async()=>{cible();await pose(cx);await G.att(700)}};
}},
{id:'a_code',n:'Le robot perdu',v:'Où arrive-t-il ?',fam:'espace',but:'Suivre un chemin de tête, vu du robot',c:'#ffb01f',t:12,f(G){
  G.bs={suivre:true,N:au(G,3,5,7)};const d=jeuE('code').f(G);delete G.bs;return{...d,dire:[],aide:null,b:au(G,5.5,8,11)};
}},
{id:'a_cubes',n:'Le tas de cubes',v:'Combien, cachés compris ?',fam:'espace',but:'Compter aussi les cubes cachés dessous',c:'#ffe3a3',t:9,f(G){
  G.bg(FOND.damier('#ffe3a3','#ffdb8c',90));const K=au(G,3,3,4),mx=au(G,2,4,4);let H,n;
  // La hauteur ne fait que descendre vers nous : le dessus de chaque pile reste visible, il n'y a jamais de doute.
  do{H=[...Array(K)].map(()=>Array(K).fill(0));for(let i=0;i<K;i++)for(let j=0;j<K;j++){const h=Math.min(i?H[i-1][j]:mx,j?H[i][j-1]:mx);H[i][j]=Math.max(0,h-(Math.random()<.45?entre(0,2):0))}n=H.flat().reduce((a,b)=>a+b,0)}while(n<au(G,6,13,22)||n>au(G,14,27,46)||H.flat().every(h=>h===H[0][0]));
  const u=K>3?46:54,A=u*.87,Bv=u*.5,pt=(i,j,h)=>[(j-i)*A,(i+j)*Bv-h*u],P=(l,f)=>`<path d="M${l.map(p=>p.map(z=>z.toFixed(1)).join(' ')).join('L')}Z" fill="${f}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>`;let m='';const tops=[];
  for(let i=0;i<K;i++)for(let j=0;j<K;j++)for(let h=0;h<H[i][j];h++){m+=P([pt(i+1,j,h),pt(i+1,j+1,h),pt(i+1,j+1,h+1),pt(i+1,j,h+1)],'#2f8fe8')+P([pt(i,j+1,h),pt(i+1,j+1,h),pt(i+1,j+1,h+1),pt(i,j+1,h+1)],'#1f6bb8')+P([pt(i,j,h+1),pt(i+1,j,h+1),pt(i+1,j+1,h+1),pt(i,j+1,h+1)],'#8fd0ff');if(h===H[i][j]-1){const[x,y]=pt(i+.5,j+.5,h+1);tops.push([x,y,h+1])}}
  const oy=300-(K*Bv-mx*u/2)+K*Bv/4;G.sp(m,500,oy);
  const c=reponse(G,n,[n+1,n-1,n+2,n-2]);return{...c,b:au(G,5,8,12),dire:[],montre:async()=>{for(const[x,y,h]of tops)G.sp(TO(h,x,y,40),500,oy,1,0,G.H);await G.att(700);await c.montre();await G.att(1100)}};
}},
{id:'a_rendu',n:'La caisse',v:'Combien je rends ?',fam:'mesures',but:'Rendre la monnaie de tête',c:'#1c7a4a',t:9,f(G){
  G.bg(FOND.bandes('#1c7a4a','#22875a',110,0)+FOND.sol(640,'#8a5a2b','#b07a42'));const b=au(G,un([10,20]),un([20,50]),un([50,100,200])),ct=au(G,un([0,50]),entre(1,19)*5,entre(1,99)),e=entre(Math.ceil(b*.12),b-3),p=e+ct/100,n=Math.round((b-p)*100)/100,eu=v=>v.toFixed(2).replace('.',',')+' €';
  G.sp(`<path d="M-190 -110H190V120L150 96L110 120L70 96L30 120L-10 96L-50 120L-90 96L-130 120L-190 96Z" fill="#fff" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>`+T('À payer',0,-62,40,INK,'opacity=".7"')+T(eu(p),0,18,82),270,275,1,-3);
  G.sp(R(-170,-92,340,184,18,b===10?'#f08a72':b===20?'#5aa2f5':b===50?'#ffb067':b===100?'#7fd08a':'#ffd94d')+R(-148,-70,296,140,10,'none','#ffffffaa',5)+T(b+' €',0,4,100),720,280,.2,4).va({s:1},260,'back');
  const op=[n];for(const x of[Math.round((n+1)*100)/100,...mele([n-1,n+.1,n-.1,n+.5,n+10])].map(x=>Math.round(x*100)/100))if(op.length<4&&x>0&&!op.includes(x))op.push(x);
  const c=G.choix(touches(G,mele(op),{f:eu,w:224}),n,{r:112});return{...c,b:au(G,3.5,5,7),dire:[]};
}},
{id:'a_des',n:'Le lancer de dés',v:'Quel total ?',fam:'calcul',but:'Additionner en regroupant',c:'#8a1f3d',t:7,f(G){
  G.bg(FOND.pois('#8a1f3d','#982a4a',20,110));const N=au(G,4,7,9),l=[...Array(N)].map(()=>entre(1,6)),n=l.reduce((a,b)=>a+b,0),PT={1:[[0,0]],2:[[-1,-1],[1,1]],3:[[-1,-1],[0,0],[1,1]],4:[[-1,-1],[1,-1],[-1,1],[1,1]],5:[[-1,-1],[1,-1],[0,0],[-1,1],[1,1]],6:[[-1,-1],[1,-1],[-1,0],[1,0],[-1,1],[1,1]]};
  const h=Math.ceil(N/2);l.forEach((v,i)=>{const r=i<h?0:1,k=r?i-h:i,w=r?N-h:h,s=G.sp(R(-62,-62,124,124,26,'#fff',INK,7)+PT[v].map(([x,y])=>`<circle cx="${x*32}" cy="${y*32}" r="12" fill="${v===1?'#e8385a':INK}"/>`).join(''),500+(k-(w-1)/2)*165,-120,1,entre(-200,200));s.va({y:195+r*165,r:entre(-12,12)},300+i*50,'out')});
  const c=reponse(G,n,[n+1,n-1,n+2,n-2]);return{...c,b:au(G,3.5,5,6),dire:['combien']};
}},
{id:'a_prix',n:'La bonne affaire',v:'Le moins cher à l’unité !',fam:'mesures',but:'Comparer des prix à l’unité',c:'#ff8a1f',t:10,f(G){
  G.bg(FOND.rayons('#ff8a1f','#ff9c40',500,300));let l,g=0;const e=au(G,.3,.07,.05);
  do{l=[0,1,2].map(()=>{const q=au(G,un([2,3,4,5,10]),entre(3,12),entre(4,24)),u=au(G,entre(2,6),entre(5,40)*.1,entre(20,120)*.05);return{q,p:Math.round(q*u*100)/100}});var s=l.map(o=>o.p/o.q).sort((a,b)=>a-b)}while(g++<900&&(s[1]/s[0]<1+e||s[2]/s[0]>au(G,2.1,1.6,1.6)||new Set(l.map(o=>o.q)).size<3||l.every((o,i)=>!i||o.p>l[0].p===o.q>l[0].q)&&Math.random()<.1));
  const eu=v=>(Number.isInteger(v)?v:v.toFixed(2).replace('.',','))+' €',its=l.map((o,i)=>{const z=G.sp(R(-135,-165,270,330,30,VIVES[[1,2,4][i]])+R(-112,-142,224,284,22,'#fff')+T(o.q,0,-82,92)+T('pour',0,-14,40,INK,'opacity=".7"')+T(eu(o.p),0,64,eu(o.p).length>7?42:eu(o.p).length>6?48:eu(o.p).length>5?56:66),185+i*315,365,.3);z.va({s:1},220+i*70,'back');return{v:o.p/o.q,sp:z}});
  const c=G.choix(its,s[0],{r:145});return{...c,b:au(G,5.5,8.5,11),dire:[],montre:async()=>{its.forEach(o=>G.sp(TO('≈ '+nf(Math.round(o.v*100)/100)+' €',0,0,50),o.sp.x,590,.2).va({s:1},180,'back'));await c.montre();await G.att(1000)}};
}},
{id:'a_aire',n:'Le terrain',v:'Quelle aire ?',fam:'espace',but:'Aire et périmètre d’une figure',c:'#8fd44e',t:10,f(G){
  G.bg(FOND.bandes('#8fd44e','#99dc5a',90,45));const W=entre(au(G,5,7,11),au(G,9,14,25)),H=entre(au(G,4,5,8),au(G,7,10,16)),w=nv(G)?entre(2,W-2):0,h=nv(G)?entre(2,H-2):0,aire=Math.random()<.6,n=aire?W*H-w*h:2*(W+H),k=Math.min(560/W,250/H),x0=-W*k/2,y0=-H*k/2;
  // En Facile, un simple rectangle. Sinon, coin enlevé en haut à droite. Le périmètre reste celui du grand rectangle.
  G.sp(`<path d="M${x0} ${y0}H${x0+(W-w)*k}V${y0+h*k}H${-x0}V${-y0}H${x0}Z" fill="${aire?'#ffd21f':'#fff7e3'}" stroke="${aire?INK:'#e8385a'}" stroke-width="${aire?8:14}" stroke-linejoin="round"/>`+TO(W+' m',0,-y0+36,44)+TO(H+' m',x0-62,0,44)+(w?`<path d="M${x0+(W-w)*k} ${y0}H${-x0}V${y0+h*k}" fill="none" stroke="${INK}" stroke-width="5" stroke-dasharray="14 12"/>`+TO(w+' m',x0+(W-w/2)*k,y0-28,40)+TO(h+' m',-x0+62,y0+h*k/2,40):''),500,300);
  const c=reponse(G,n,aire?[W*H,2*(W+H),W*H-w*h+w]:[W*H-w*h,2*(W+H)-w-h,2*(W+H)+w].filter(x=>x>0&&x!==n),{f:v=>nf(v)+(aire?' m²':' m')});
  return{...c,verbe:aire?'Quelle aire ?':'Quel périmètre ?',b:au(G,4.5,9,12),dire:[]};
}},
{id:'a_jour',n:'Le calendrier',v:'Quel jour ?',fam:'mesures',but:'Compter les jours par semaines',c:'#a9d8ff',t:8,f(G){
  G.bg(FOND.damier('#a9d8ff','#b8e0ff',100));const J=['lundi','mardi','mercredi','jeudi','vendredi','samedi','dimanche'],j=al(7),moins=nv(G)?Math.random()<.4:piege(G,.35);let d;do d=au(G,moins?entre(1,3):entre(2,8),entre(8,24),entre(15,45));while(d%7===0);const n=((j+(moins?-d:d))%7+7)%7;
  G.sp(R(-230,-125,460,250,30,'#fff')+`<path d="M-230 -60V-95A30 30 0 0 1 -200 -125H200A30 30 0 0 1 230 -95V-60Z" fill="#e8385a" stroke="${INK}" stroke-width="6"/>`+T('Aujourd’hui',0,-92,38,'#fff')+T(J[j],0,34,96),290,270,1,-3);
  G.sp(pancarte(380,190,moins?'#ffb3c4':'#b9ffde')+T(moins?'Il y a':'Dans',0,-42,50)+T(d+(d>1?' jours':' jour'),0,34,76),735,275,.2,3).va({s:1},260,'back');
  const its=J.map((t,i)=>{const s=G.sp(R(-108,-44,216,88,26,'#fff')+T(t,0,3,42),i<4?155+i*230:270+(i-4)*230,i<4?480:590,.2);s.va({s:1},160+i*25,'back');return{v:i,sp:s}});
  const c=G.choix(its,n,{r:62});its.forEach(o=>o.sp.w=50);return{...c,b:au(G,4,6.5,8.5),dire:[],montre:async()=>{const s=Math.floor(d/7);G.sp(TO(d+' = '+s+' × 7 + '+d%7,0,0,56),500,405,.2).va({s:1},180,'back');await c.montre();await G.att(1000)}};
}},
{id:'a_tourne',n:'La pièce tournée',v:'La même, tournée !',fam:'espace',but:'Reconnaître une figure tournée, pas retournée',c:'#5a3fd0',t:9,f(G){
  G.bg(FOND.rayons('#5a3fd0','#684edb',500,230));const N=au(G,5,6,7),norm=c=>{const x=Math.min(...c.map(p=>p[0])),y=Math.min(...c.map(p=>p[1]));return c.map(p=>[p[0]-x,p[1]-y]).sort((a,b)=>a[0]-b[0]||a[1]-b[1])},rot=c=>c.map(([x,y])=>[-y,x]),mir=c=>c.map(([x,y])=>[-x,y]),cle=c=>{const l=[];for(let i=0;i<4;i++){l.push(JSON.stringify(norm(c)));c=rot(c)}return l.sort()[0]};
  const pousse=(c,n)=>{while(c.length<n){const[x,y]=un(c),[a,b]=un([[1,0],[-1,0],[0,1],[0,-1]]);if(!c.some(p=>p[0]===x+a&&p[1]===y+b))c.push([x+a,y+b])}return c},lie=c=>{const v=[c[0]];for(const p of v)for(const q of c)if(!v.includes(q)&&Math.abs(p[0]-q[0])+Math.abs(p[1]-q[1])===1)v.push(q);return v.length===c.length},taille=c=>{const m=norm(c);return Math.max(...m.map(p=>Math.max(...p)))+1},tours=(c,k)=>{while(k--)c=rot(c);return c};
  let f;do f=pousse([[0,0]],N);while(cle(f)===cle(mir(f))||taille(f)>4);
  // Leurres : la figure retournée comme dans un miroir, et des figures où un seul carré a bougé.
  const vus=[cle(f)],faux=[mir(f)];vus.push(cle(faux[0]));let g=0;while(faux.length<3&&g++<2000){const c=(Math.random()<.5?f:mir(f)).map(p=>[...p]);c.splice(al(N),1);if(!lie(c))continue;pousse(c,N);const k=cle(c);if(!vus.includes(k)&&taille(c)<=4){vus.push(k);faux.push(c)}}
  const des=(c,u,co)=>{const m=norm(c),w=Math.max(...m.map(p=>p[0]))+1,h=Math.max(...m.map(p=>p[1]))+1;return m.map(([x,y])=>`<rect x="${(x-w/2)*u}" y="${(y-h/2)*u}" width="${u}" height="${u}" rx="5" fill="${co}" stroke="${INK}" stroke-width="5"/>`).join('')};
  G.sp(pancarte(320,290),500,255);G.sp(des(f,60,'#ffd21f'),500,255);const l=mele([{c:tours(f,entre(1,3)),ok:1},...faux.map(c=>({c:tours(c,al(4))}))]),its=cases4(G,l.map(o=>des(o.c,42,'#2fb5e8')),535),bon=l.findIndex(o=>o.ok);
  const c=G.choix(its,bon,{r:112});return{...c,b:au(G,5,5.5,6.5),dire:[]};
}},
// ===== Boss =====
{id:'a_volcan',n:'Le volcan en colère',v:'Grimpe !',fam:'nombres',but:'Sauter de calcul en calcul, ou de nombre premier en nombre premier',boss:true,c:'#7a1f3d',t:24,f(G){
  const s=force(G),q=un(s<.6?['pas','pas','calc']:['pas','calc','prem']),N=q==='pas'?8:6,suite=[];let dep='?';
  if(q==='pas'){const p=un(s<.9?[10,5,11,-5,-10]:s<1.9?[13,17,19,25,-11,-12,-9]:[37,48,29,99,-17,-28,-39]),a=p>0?tire2(G,[12,85,170],[40,190,870]):-p*N+tire2(G,[8,30,90],[40,150,500]);dep=a;
    for(let i=1;i<=N;i++){const b=a+p*i;suite.push({b,q:(p>0?'+ ':'− ')+Math.abs(p)+' à chaque saut',le:mele([b+10,b-10,b+1,b-1,b+2]).filter(x=>x>0).slice(0,2)})}}
  else if(q==='calc'){for(let i=0;i<N;i++){const{t,r}=calc(G);suite.push({b:r,q:t+' ?',le:propose(r,[r+10,r-10]).filter(x=>x!==r).slice(0,2)})}}
  else{const mx=Math.round(ip(G,[50,90,170])),pr=mele([...Array(mx).keys()].filter(x=>x>10&&premier(x))).slice(0,N).sort((a,b)=>a-b),co=[...Array(mx+20).keys()].filter(x=>x>8&&!premier(x)&&x%2&&x%5);
    for(const b of pr)suite.push({b,q:'Le nombre premier ?',le:mele(co.slice().sort((x,y)=>Math.abs(x-b)-Math.abs(y-b)).slice(0,5)).slice(0,2)})}
  G.bs={N,suite,depart:dep};const d=jeuE('volcan').f(G);delete G.bs;
  return{...d,verbe:q==='pas'?'Compte et grimpe !':q==='calc'?'Calcule et grimpe !':'Que des nombres premiers !',dire:[],b:q==='calc'?ip(G,[15,27,42]):q==='pas'?ip(G,[11,18,24]):ip(G,[12,15,18])};
}},
{id:'a_meteores',n:'La tempête de météorites',v:'Touche les bons calculs !',fam:'calcul',but:'Reconnaître les calculs qui font un nombre donné',boss:true,c:'#3a1456',t:28,f(G){
  const div=t=>{const l=[];for(let a=2;a*a<=t;a++)if(t%a===0)l.push([a,t/a]);return l};let Tg,g=0;do Tg=tire2(G,[12,48,96],[36,150,320]);while(div(Tg).length<2&&g++<300);
  const fait=t=>{const l=[];for(const[a,b]of div(t))l.push(b+' × '+a);for(let i=0;i<4;i++){const x=entre(Math.ceil(t*.2),Math.floor(t*.8)),y=entre(5,Math.max(9,Math.round(t*.6)));l.push(x+' + '+(t-x),(t+y)+' − '+y)}for(const k of mele(nv(G)?[2,3,4,5,6]:[2,3]).slice(0,2))l.push(t*k+' ÷ '+k);return l};
  G.bs={Tg,bons:fait(Tg),faux:[Tg+1,Tg-1,Tg+2,Tg-2,Tg+10,Tg-10].filter(x=>x>1).flatMap(fait),c:['#e35fa0','#ffb3d6'],f:'#3a1456',f2:'#5a2a82'};const d=jeuE('meteores').f(G);delete G.bs;return{...d,dire:[],b:ip(G,[13,20,28])};
}});
L.forEach(j=>{j.m=A;j.adulte=true;if(j.geste)GESTES[j.id]=1;JEUX.push(j)});JEUX.forEach((j,i)=>j.i=i);
}
