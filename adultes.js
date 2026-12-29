// Mini-jeux du joueur « Adulte ». Mondes 4 (Costaud), 5 (Expert), 6 (Génie). Même contrat que jeux.js.
{
const A=[4,5,6],nv=G=>G.m-4,au=(G,...l)=>l[nv(G)];
// Boss de Survie : de plus en plus durs. force : 0 à 2 comme les niveaux, avec des paliers entre deux, jusqu'à 3. Chaque boss déjà battu (G.dur) ajoute un demi-niveau.
const force=G=>G.classe?Math.min(3,nv(G)+.3+.5*(G.dur||0)):nv(G),
  ip=(G,l)=>{const s=force(G),i=Math.min(1,Math.floor(s));return s>2?l[2]*(1+.5*(s-2)):l[i]+(l[i+1]-l[i])*(s-i)},
  tire2=(G,lo,hi)=>entre(Math.round(ip(G,lo)),Math.round(ip(G,hi)));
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
  let a,b;if(nv(G)===0){a=entre(3,9);b=entre(4,9)}else if(nv(G)===1){a=entre(12,29);b=entre(3,9)}else{a=entre(12,39);b=un([11,12,13,14,15,16,18,19,21,25])}if(Math.random()<.5)[a,b]=[b,a];const n=a*b;
  const bois=g=>`<path d="${g?'M-360 -110H-10L20 -40L-20 30L14 110H-360Z':'M360 -110H-10L20 -40L-20 30L14 110H360Z'}" fill="#d9a566" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>`;
  const p1=G.sp(bois(1),500,280),p2=G.sp(bois(0),500,280),pl=G.sp(R(-360,-110,720,220,4,'#d9a566',INK,8)+`<path d="M-330 -58H60M-140 62H330M180 -34H330" stroke="#b9813f" stroke-width="6" stroke-linecap="round"/>`,500,280),tx=G.sp(T(a+' × '+b,0,6,140),500,280);
  const c=reponse(G,n,[a*(b-1),(a-1)*b,a*b+a,n+b],{gagne:async()=>{FX.frappe();tx.oter();pl.oter();p1.va({x:330,r:-24,y:360},260);p2.va({x:670,r:24,y:360},260);await G.att(230)}});
  return{...c,t:au(G,5,8,13),dire:['combien']};
}},
{id:'a_moins',n:'La presse',v:'Vite, combien ?',fam:'calcul',but:'Soustractions de tête',c:'#33475c',t:8,f(G){
  G.bg(FOND.bandes('#33475c','#3b526a',90,45)+FOND.sol(480,'#22303f','#4e6880'));
  let a,b;if(nv(G)===0){a=entre(41,99);b=entre(12,a-9)}else if(nv(G)===1){a=entre(121,480);b=entre(35,a-20)}else{a=un([1000,2000,5000,entre(1100,4900)]);b=entre(130,Math.min(a-60,1900))}const n=a-b;
  const pr=G.sp(`<rect x="-60" y="-700" width="120" height="640" fill="#8fa3b5" stroke="${INK}" stroke-width="7"/>`+R(-400,-70,800,80,14,'#e8385a',INK,8)+[...Array(9)].map((_,i)=>`<path d="M${-380+i*86} 10l38 34l38 -34Z" fill="#fff" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`).join(''),500,60);
  op(G,nf(a)+' − '+nf(b),370,'#fff7e3',660,180).set({s:1});pr.devant();
  const c=reponse(G,n,[n+10,n-10,n+100,Math.abs(Math.floor(a/10)-Math.floor(b/10))*10+Math.abs(a%10-b%10)],{gagne:async()=>{await pr.va({y:-80},220)}});
  return{...c,t:au(G,7,10,14),dire:['combien'],tick(){pr.set({y:60+175*Math.min(1,(G.tc||0)/G.tmax)})}};
}},
{id:'a_flash',n:'Le flash',v:'Additionne tout !',fam:'calcul',but:'Additionner des nombres qui défilent',c:'#141033',t:5,f(G){
  G.bg(FOND.rayons('#141033','#1c1747',500,290));const N=au(G,3,4,5),d=[1250,1000,820,680][G.v]*au(G,1,1.15,1.3);
  const l=[...Array(N)].map(()=>nv(G)===0?entre(2,15):nv(G)===1?entre(6,29):entre(12,69)),n=l.reduce((a,b)=>a+b,0);
  G.sp(R(-300,-160,600,320,40,'#050313',INK,10)+`<rect x="-282" y="-142" width="564" height="284" rx="28" fill="none" stroke="#ff5fd0" stroke-width="6"/>`,500,290);
  const e=G.sp('',500,295),pts=G.sp('',500,410);let pret=false,c=null;G.attend=true; // la mèche ne brûle qu'une fois tout affiché
  const mo=(t,co='#8effc0')=>e.html(T(t,0,0,190,co));
  (async()=>{await G.att(G.demo?900:500);for(const[i,x]of l.entries()){mo((i?'+':'')+x,VIVES[i%4]);e.set({s:1.25});e.va({s:1},120);FX.tic(i*2);pts.html(l.map((_,j)=>C((j-(N-1)/2)*34,0,9,j<=i?'#ff5fd0':'#4a4470')).join(''));await G.att(d-90);e.html('');await G.att(90)}
    mo('= ?','#fff');c=reponse(G,n,[n-l[0],n+l[N-1],n+10,n-10]);G.attend=false;pret=true})();
  return{t:au(G,4.5,6,8),dire:[],next:()=>pret?c.next():null,montre:async()=>{while(!pret)await G.att(80);e.html(T(l.join('+'),0,0,N>4?58:N>3?72:90,'#fff'));await G.att(900);await c.montre()}};
}},
{id:'a_soldes',n:'Les soldes',v:'Quel prix ?',fam:'mesures',but:'Calculer une remise en pourcentage',c:'#ff5f8f',t:9,f(G){
  G.bg(FOND.rayons('#ff5f8f','#ff7aa2',500,270));let p,r,n;
  do{r=au(G,un([10,20,50,25]),un([10,15,20,25,30,40]),un([5,12,15,35,45,60,70]));p=au(G,entre(2,20)*10,entre(4,50)*5,entre(4,60)*10);n=p*(100-r)/100}while(!Number.isInteger(n));
  G.sp(`<path d="M-330 0L-230 -130H330V130H-230Z" fill="#ffd21f" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/><circle cx="-225" r="22" fill="#ff5f8f" stroke="${INK}" stroke-width="7"/>`+T(nf(p)+' €',70,4,130),420,290,1,-4);
  const b=G.sp(`<path d="${[...Array(24)].map((_,i)=>{const q=i%2?92:120,a=i/24*TAU;return(i?'L':'M')+(q*Math.cos(a)).toFixed(0)+' '+(q*Math.sin(a)).toFixed(0)}).join('')}Z" fill="#e8243f" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>`+T('−'+r+' %',0,4,62,'#fff'),800,220,.2,10);b.va({s:1.15},300,'back');
  const c=reponse(G,n,[p*r/100,p-r,n+10,n-10].filter(x=>x>0),{f:v=>nf(v)+' €'});
  return{...c,t:au(G,7,9,13),dire:['combien']};
}},
{id:'a_gros',n:'Le bras de fer',v:'Le plus grand !',fam:'nombres',but:'Comparer fractions, décimaux et pourcentages',c:'#a04be0',t:7,f(G){
  G.bg(FOND.bandes('#a04be0','#ab5ce8',120,60)+FOND.sol(560,'#5b2590','#7a3bb8'));
  const fr=(a,b)=>({x:a/b,m:T(a,0,-52,100)+`<path d="M-56 4H56" stroke="${INK}" stroke-width="10" stroke-linecap="round"/>`+T(b,0,62,100)}),de=x=>({x,m:T(nf(x),0,4,88)}),pc=x=>({x:x/100,m:T(x+' %',0,4,84)});
  const tire1=()=>{const q=Math.random();if(nv(G)===0){return q<.5?fr(...un([[1,2],[1,4],[3,4],[1,3],[2,3],[1,5],[4,5],[1,10]])):de(entre(1,9)/10)}
    if(q<.45){const b=entre(3,nv(G)===1?9:13);return fr(entre(1,b-1),b)}return q<.75?de(entre(11,95)/100):pc(entre(11,95))};
  let l,g=0;const ec=au(G,.08,.05,.03);do{l=[tire1(),tire1(),tire1()];g++}while(g<900&&(()=>{const s=l.map(o=>o.x).sort((a,b)=>b-a);return s[0]-s[1]<ec||s[1]-s[2]<ec||(nv(G)&&s[0]-s[1]>.22)})());
  const mx=Math.max(...l.map(o=>o.x)),its=l.map((o,i)=>{const s=G.sp(R(-125,-150,250,300,34,VIVES[i+(i>1?1:0)])+R(-100,-125,200,250,24,'#fff')+o.m,190+i*310,350,.3);s.va({s:1},220+i*70,'back');return{v:o.x,sp:s}});
  const c=G.choix(its,mx,{r:140,gagne:async it=>{FX.frappe();await it.sp.va({y:it.sp.y-60,s:1.15},200,'back')}});
  return{...c,t:au(G,5,7,9),dire:[],montre:async()=>{its.forEach(o=>{const t=G.sp(TO('≈ '+nf(Math.round(o.v*100)/100),0,0,54),o.sp.x,560,.2);t.va({s:1},180,'back')});await c.montre();await G.att(900)}};
}},
{id:'a_suite',n:'Le code secret',v:'La suite ?',fam:'nombres',but:'Trouver la règle d’une suite',c:'#0f6e6e',t:9,f(G){
  G.bg(FOND.damier('#0f6e6e','#117878',80));
  const R1=[()=>{const a=entre(1,20),r=entre(3,12);return i=>a+r*i},()=>{const a=entre(60,99),r=entre(3,9);return i=>a-r*i},()=>{const a=entre(1,5),q=un([2,3]);return i=>a*q**i}],
    R2=[()=>{const a=entre(0,3);return i=>(i+1+a)**2},()=>{const a=entre(1,9);return i=>a+i*(i+1)/2},()=>{const a=entre(1,4),b=entre(2,6),m=[a,b];for(let i=2;i<9;i++)m.push(m[i-1]+m[i-2]);return i=>m[i]},()=>{const a=entre(1,4),k=entre(1,3),m=[a];for(let i=1;i<9;i++)m.push(m[i-1]*2+k);return i=>m[i]}],
    R3=[()=>{const a=entre(2,20),p=entre(4,9),q=entre(1,p-2),m=[a];for(let i=1;i<9;i++)m.push(m[i-1]+(i%2?p:-q));return i=>m[i]},()=>{const a=entre(1,3);return i=>(i+a)**3},()=>{const a=entre(1,4),m=[a];for(let i=1;i<9;i++)m.push(i%2?m[i-1]*2:m[i-1]+3);return i=>m[i]},()=>{const a=entre(1,4),b=entre(20,40);return i=>i%2?b-3*(i>>1):a+4*(i>>1)}];
  const g=un(au(G,R1,[...R1.slice(2),...R2],[...R2,...R3,...R3]))(),N=nv(G)===2?6:4,s=[...Array(N+1)].map((_,i)=>g(i)),n=s[N],w=Math.min(168,900/(N+1)-10);
  s.forEach((x,i)=>{const z=G.sp(R(-w/2,-70,w,140,22,i===N?'#ffd21f':'#eafff6')+(i===N?`<g class="pulse">${T('?',0,4,96)}</g>`:T(nf(x),0,4,String(x).length>3?46:N>5?58:72)),500+(i-N/2)*(w+10),290,.2);z.va({s:1},160+i*60,'back')});
  const c=reponse(G,n,[2*s[N-1]-s[N-2],s[N-1]+s[1]-s[0],n+1,n-1].filter(x=>x>0));
  return{...c,t:au(G,7,10,14),dire:[]};
}},
{id:'a_signe',n:'Le signe caché',v:'Quel signe ?',fam:'calcul',but:'Retrouver l’opération',c:'#2f6fe0',t:6,f(G){
  G.bg(FOND.pois('#2f6fe0','#3f7dea',18,90));const S={'+':(a,b)=>a+b,'−':(a,b)=>a-b,'×':(a,b)=>a*b,'÷':(a,b)=>a/b};let a,b,c0,s,txt;
  const bon=()=>Object.keys(S).filter(k=>S[k](a,b)===c0);
  do{s=un(Object.keys(S));b=au(G,entre(2,9),entre(2,12),entre(3,19));a=s==='÷'?b*au(G,entre(2,9),entre(3,15),entre(4,24)):au(G,entre(3,20),entre(11,60),entre(15,90));c0=S[s](a,b)}while(bon().length!==1||c0<0||!Number.isInteger(c0));
  // Au niveau Génie, une seconde opération s'ajoute.
  let suite='';if(nv(G)===2){const k=entre(3,15);suite=' + '+k;c0+=k}
  txt=[String(a),b+suite,'= '+nf(c0)];
  G.sp(pancarte(920,200),500,270);const x=nv(G)===2?[-330,-20,320]:[-280,30,300];txt.forEach((t,i)=>G.sp(T(t,0,4,nv(G)===2?80:104),500+x[i],270));
  const tr=G.sp(R(-46,-52,92,104,18,'#ffd21f',INK,6)+T('?',0,4,74),500+(nv(G)===2?-205:-125),270);
  const its=Object.keys(S).map((k,i)=>({v:k,sp:G.sp(C(0,0,82,VIVES[i])+T(k,0,2,124,'#fff','stroke="'+INK+'" stroke-width="14" paint-order="stroke"'),155+i*230,540)}));
  const c=G.choix(its,s,{r:96,gagne:async it=>{tr.html(R(-46,-52,92,104,18,'#8effa8',INK,6)+T(s,0,4,92));FX.cloche();await tr.bond(1.2,180)}});
  return{...c,t:au(G,4.5,6,9),dire:[]};
}},
{id:'a_compte',n:'Le compte est bon',v:'Fais le total !',fam:'calcul',but:'Choisir des nombres qui font le total',geste:true,c:'#e0702a',t:10,f(G){
  G.bg(FOND.rayons('#e0702a','#e87d3a',500,170));const N=au(G,2,3,3),K=6,mx=au(G,19,39,79);let l;do l=mele([...Array(80).keys()].slice(au(G,3,5,11),mx+1)).slice(0,K);while(new Set(l).size<K);
  const sol=l.slice(0,N),n=sol.reduce((a,b)=>a+b,0),ti=mele(l);G.sp(pancarte(300,150,'#ffd21f')+T(n,0,4,116),500,185);
  const lab=G.sp('',500,640);const maj=()=>{const s=its.filter(o=>o.on).reduce((a,o)=>a+o.v,0);lab.html(s?TO(s,0,0,52,'#fff'):'');return s};
  const pe=(v,on)=>R(-120,-68,240,136,30,on?'#8effa8':'#fff')+T(v,0,4,84);
  const its=ti.map((v,i)=>({v,on:false,sp:G.sp(pe(v,false),220+(i%3)*280,365+Math.floor(i/3)*165)}));
  its.forEach(o=>{o.sp.w=100;o.sp.tap=()=>{o.on=!o.on;FX.pose(its.filter(x=>x.on).length*3);o.sp.html(pe(o.v,o.on));o.sp.bond(1.08,120);const s=maj();
    if(s===n){its.forEach(x=>x.sp.tap=null);G.vif=false;FX.cloche();G.att(180).then(()=>G.juste({x:500,y:300}))}else if(s>n){G.faux('trop',o.sp);if(!G.fini){its.forEach(x=>{x.on=false;x.sp.html(pe(x.v,false))});maj()}}}});
  const bon=()=>its.find(o=>sol.includes(o.v)&&!o.on);
  return{verbe:'Fais '+n+' !',t:au(G,7,12,16),dire:[],next:()=>{const m=its.find(o=>o.on&&!sol.includes(o.v))||bon();return m?{x:m.sp.x,y:m.sp.y,sp:m.sp}:null},montre:async()=>{its.forEach(o=>{o.on=sol.includes(o.v);o.sp.html(pe(o.v,o.on))});maj();await G.att(1200)}};
}},
{id:'a_vrai',n:'Le détecteur',v:'Vrai ou faux ?',fam:'calcul',but:'Repérer un calcul faux d’un coup d’œil',c:'#1c7a4a',t:6,f(G){
  G.bg(FOND.rayons('#1c7a4a','#228655',500,260));let a,b,r,t;const q=al(3);
  if(q===0){a=au(G,entre(3,9),entre(6,19),entre(13,29));b=au(G,entre(3,9),entre(4,9),entre(11,19));r=a*b;t=a+' × '+b}
  else if(q===1){a=au(G,entre(15,60),entre(60,300),entre(300,1900));b=au(G,entre(12,39),entre(35,190),entre(150,900));r=a+b;t=nf(a)+' + '+nf(b)}
  else{b=au(G,entre(2,9),entre(4,12),entre(6,18));r=au(G,entre(3,9),entre(6,19),entre(11,29));t=nf(b*r)+' ÷ '+b}
  const vrai=Math.random()<.5,af=vrai?r:propose(r,q===0?[r+a,r-b,r+10]:[r+10,r-10]).find(x=>x!==r);
  G.sp(pancarte(860,250),500,265,.3).va({s:1},200,'back');const s=t+' = '+nf(af);G.sp(T(s,0,4,s.length>17?74:s.length>12?90:118),500,268);
  const its=[{v:true,sp:G.sp(buzzer('#2bb84f',coche),300,535)},{v:false,sp:G.sp(buzzer('#e8385a',croix),700,535)}];
  const c=G.choix(its,vrai,{r:120,gagne:async it=>{FX.frappe();await it.sp.va({sy:.8},70);await it.sp.va({sy:1},90)}});
  return{...c,t:au(G,5,6.5,9),dire:['vrai'],montre:async()=>{if(!vrai){const z=G.sp(TO(nf(r),0,0,100,'#8effa8'),500,400,.2);z.va({s:1},180,'back')}await c.montre();await G.att(700)}};
}},
{id:'a_heure',n:'Le dernier train',v:'Quelle heure ?',fam:'mesures',but:'Ajouter ou retirer une durée',c:'#24304a',t:9,f(G){
  G.bg(plein('#24304a')+FOND.bandes('#24304a','#2a3856',140,90)+FOND.sol(640,'#11182a','#3c4c70'));
  const f=x=>{x=(x%1440+1440)%1440;return Math.floor(x/60)+' h '+String(x%60).padStart(2,'0')};
  const h=entre(6,21)*60+au(G,entre(0,11)*5,entre(0,11)*5,entre(1,58)),moins=nv(G)>0&&Math.random()<.45,d=au(G,entre(4,11)*5,entre(9,27)*5,entre(47,219)),n=((moins?h-d:h+d)%1440+1440)%1440;
  const du=d<60?d+' min':Math.floor(d/60)+' h '+String(d%60).padStart(2,'0');
  G.sp(R(-330,-90,660,180,26,'#0a0e1a',INK,8)+T(f(h),0,4,130,'#ffb01f'),500,200);const z=G.sp(pancarte(440,120,moins?'#ffb3c4':'#b9ffde')+T((moins?'− ':'+ ')+du,0,4,76),500,385,.2);z.va({s:1},260,'back');
  const op=[n];for(const e of mele([60,-60,10,-10,40,-40,20]))if(op.length<4)op.push(((n+e)%1440+1440)%1440);
  const c=G.choix(touches(G,mele(op),{f,w:226}),n,{r:112});return{...c,t:au(G,7,10,14),dire:[]};
}},
{id:'a_multi',n:'La chasse',v:'Attrape-les tous !',fam:'nombres',but:'Multiples, puis nombres premiers',geste:true,c:'#12507a',t:8,f(G){
  G.bg(plein('#12507a')+FOND.pois('#12507a','#175c8b',26,160)+FOND.collines(690,'#e8c98a'));
  const pr=n=>{if(n<2)return false;for(let i=2;i*i<=n;i++)if(n%i===0)return false;return true},prem=nv(G)===2&&Math.random()<.65||nv(G)===1&&Math.random()<.3,k=au(G,entre(3,9),un([6,7,8,9,12]),un([7,11,13,17]));
  const mx=prem?au(G,30,50,99):k*au(G,10,12,12),ok=prem?pr:n=>n%k===0,B=entre(3,4),l=[];let g=0;while(l.filter(ok).length<B){const x=prem?entre(2,mx):k*entre(2,Math.floor(mx/k));if(ok(x)&&!l.includes(x))l.push(x)}
  while(l.length<9&&g++<900){let x=prem?un([entre(2,mx)|1,entre(2,mx)|1,entre(4,mx)]):k*entre(2,Math.floor(mx/k))+un([-2,-1,1,2,3]);if(x>1&&!ok(x)&&!l.includes(x))l.push(x)}
  const its=mele(l).map((v,i)=>({v,sp:G.sp(`<g class="flotte" style="animation-delay:${-i*.4}s"><circle r="80" fill="#dff6ff" stroke="${INK}" stroke-width="6"/><path d="M-52 -34Q-40 -58 -16 -62" stroke="#fff" stroke-width="10" fill="none" stroke-linecap="round"/>${T(v,0,4,String(v).length>2?64:78)}</g>`,220+(i%3)*280,185+Math.floor(i/3)*180,.2)}));
  its.forEach((o,i)=>{o.sp.va({s:1},180+i*30,'back');o.sp.w=84;o.sp.tap=()=>{o.sp.tap=null;if(ok(o.v)){FX.pop();o.pris=true;o.sp.va({s:1.5,o:0},180);if(its.every(x=>!ok(x.v)||x.pris)){G.vif=false;G.att(150).then(()=>G.juste(o.sp))}}else{o.sp.va({o:.3},200);G.faux('erreur',o.sp)}}});
  const r=()=>its.filter(o=>ok(o.v)&&!o.pris);
  return{verbe:prem?'Les nombres premiers !':'Les multiples de '+k+' !',t:au(G,7,9,11),dire:[],next:()=>{const o=r()[0];return o?{x:o.sp.x,y:o.sp.y,sp:o.sp,vite:true}:null},montre:async()=>{for(const o of r()){G.halo(o.sp,88);FX.tic(3);await G.att(160)}await G.att(900)}};
}},
{id:'a_oeil',n:'Coup d’œil',v:'Combien, à peu près ?',fam:'nombres',but:'Estimer une quantité',c:'#ffc928',t:5,f(G){
  G.bg(FOND.rayons('#ffc928','#ffd556',500,290));const n=au(G,entre(12,30),entre(25,70),entre(50,140)),W=640,H=350;
  // Points posés au hasard sans se toucher.
  const r=au(G,14,11,7.5),l=[];let g=0;while(l.length<n&&g++<60000){const x=(Math.random()-.5)*(W-60),y=(Math.random()-.5)*(H-50);if(l.every(p=>(p[0]-x)**2+(p[1]-y)**2>(2.35*r)**2))l.push([x,y])}
  const N=l.length,co=un(['#e8385a','#2f6fe0','#1c7a4a']);G.sp(R(-W/2,-H/2,W,H,34,'#fff',INK,8),500,280);const pt=G.sp(l.map(([x,y])=>`<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${r}" fill="${co}"/>`).join(''),500,280);
  // Les points restent visibles et les réponses sont très écartées : on gagne en estimant bien, pas au hasard.
  const q=au(G,1.7,1.6,1.5),k=al(4),op=[...Array(4)].map((_,i)=>i===k?N:Math.round(N*q**(i-k)));
  const c=G.choix(touches(G,op),N,{r:112});return{...c,t:au(G,5,5.5,6),dire:['combien'],montre:async()=>{await c.montre();await G.att(700)}};
}},
{id:'a_angle',n:'Le compas dans l’œil',v:'Quel angle ?',fam:'espace',but:'Estimer un angle',c:'#c7e8f7',t:5,f(G){
  G.bg(plein('#c7e8f7')+`<path d="${[...Array(60)].map((_,i)=>`M${-1000+i*50} -900V1700`).join('')}${[...Array(52)].map((_,i)=>`M-1000 ${-900+i*50}H2000`).join('')}" stroke="#a9d4e8" stroke-width="3"/>`);
  const e=au(G,40,30,20),a=au(G,un([20,45,60,90,120,150,170]),entre(3,34)*5,entre(12,172)),ro=entre(0,359),r=215,P=t=>{const u=(t-0)*TAU/360;return[r*Math.cos(u),-r*Math.sin(u)]},mi=ro+a/2,cx=500-90*Math.cos(mi*TAU/360),cy=285+80*Math.sin(mi*TAU/360),q=90,[x1,y1]=P(ro),[x2,y2]=P(ro+a);
  G.sp(`<path d="M0 0L${x1*q/r} ${y1*q/r}A${q} ${q} 0 0 0 ${x2*q/r} ${y2*q/r}Z" fill="#ffd21f" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><path d="M${x1} ${y1}L0 0L${x2} ${y2}" fill="none" stroke="#e8385a" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/>`,cx,cy,.4).va({s:1},220,'back');
  let k,op;do{k=al(4);op=[...Array(4)].map((_,i)=>a+(i-k)*e)}while(op[0]<5||op[3]>179);
  const c=G.choix(touches(G,op,{f:v=>v+'°'}),a,{r:112});return{...c,t:au(G,5,5.5,6),dire:[]};
}},
{id:'a_range',n:'Le podium',v:'Du plus petit au plus grand !',fam:'nombres',but:'Ranger négatifs, décimaux et fractions',geste:true,c:'#5a3fd0',t:8,f(G){
  G.bg(FOND.pois('#5a3fd0','#684edb',9,80)+FOND.sol(600,'#38268a','#7a63e6'));const N=au(G,4,5,5);
  const T1=()=>{const q=Math.random();if(nv(G)===0)return{x:entre(-20,30)};if(nv(G)===1)return q<.5?{x:entre(-39,39)/10}:{x:entre(-399,399)/100};if(q<.35){const b=entre(2,9),a=entre(1,2*b);return pgcd(a,b)===1&&b>1?{x:a/b,t:a+'/'+b}:{x:entre(-19,29)/10}}return{x:q<.7?entre(-19,29)/10:entre(-199,299)/100}};
  let l,g=0;do{l=[...Array(N)].map(T1);g++;var s=[...l].sort((a,b)=>a.x-b.x)}while(g<999&&s.some((o,i)=>i&&o.x-s[i-1].x<.045));
  const w=900/N-14,its=mele(l).map((o,i)=>({...o,sp:G.sp(R(-w/2,-80,w,160,28,'#fff')+T(o.t||nf(o.x),0,4,w<180?58:74),500+(i-(N-1)/2)*(w+14),260,.2)}));let k=0;
  its.forEach((o,i)=>{o.sp.va({s:1},170+i*40,'back');o.sp.w=w/2.2;o.sp.tap=()=>{if(o.x===s[k].x){o.sp.tap=null;FX.pose(k*3);o.sp.va({x:500+(k-(N-1)/2)*(w+14),y:500},200);k++;if(k===N){G.vif=false;G.att(240).then(()=>G.juste({x:500,y:400}))}}else G.faux('erreur',o.sp)}});
  const cur=()=>k<N?its.find(o=>o.x===s[k].x):null;
  return{t:au(G,6,9,12),dire:['ordre'],next:()=>{const o=cur();return o?{x:o.sp.x,y:o.sp.y,sp:o.sp}:null},montre:async()=>{while(k<N){const o=cur();o.sp.va({x:500+(k-(N-1)/2)*(w+14),y:500},200);FX.tic(k*3);k++;await G.att(200)}await G.att(800)}};
}},
{id:'a_unites',n:'Le labo',v:'Convertis !',fam:'mesures',but:'Convertir des unités',c:'#c2f0d8',t:8,f(G){
  G.bg(FOND.pois('#c2f0d8','#b2e6ca',22,120)+FOND.sol(640,'#2fa36b','#5fd09a'));
  const U=[['km','m',1000],['m','cm',100],['kg','g',1000],['cm','mm',10],['L','cL',100],['h','min',60],...(nv(G)?[['min','s',60],['t','kg',1000],['m²','cm²',10000],['L','mL',1000]]:[]),...(nv(G)===2?[['m³','L',1000],['ha','m²',10000],['j','h',24]]:[])];
  const[a,b,k]=un(U),x=k===60||k===24?un([1.5,2,2.5,3,.5,.25,4]):au(G,entre(1,9)/un([1,2]),entre(11,99)/10,entre(3,499)/100),n=Math.round(x*k*1000)/1000,envers=nv(G)>0&&k!==60&&k!==24&&Math.random()<.4;
  const q=envers?n:x,r=envers?x:n,l=[r];for(const m of k===60||k===24?mele([.5,2,1.5,.75,100/k]):mele([10,.1,100,.01])){const y=Math.round(r*m*1e4)/1e4;if(l.length<4&&!l.includes(y)&&y>0)l.push(y)}
  G.sp(pancarte(800,220),500,280,.3).va({s:1},200,'back');const t=nf(q)+' '+(envers?b:a)+' = ? '+(envers?a:b);G.sp(T(t,0,4,t.length>14?82:104),500,284);
  const c=G.choix(touches(G,mele(l),{w:220}),r,{r:112});return{...c,t:au(G,6,8,9),dire:[]};
}},
{id:'a_x',n:'Le x mystère',v:'Trouve x !',fam:'calcul',but:'Résoudre une petite équation',c:'#2b2540',t:9,f(G){
  G.bg(FOND.bandes('#2b2540','#322b4b',70,30));const x=au(G,entre(2,12),entre(3,15),entre(-9,18)),a=au(G,entre(2,5),entre(3,9),entre(4,12)),b=entre(2,au(G,15,30,60));let t;const q=nv(G)?al(3):al(2);
  if(q===0)t=(nv(G)===0&&Math.random()<.5)?`x + ${b} = ${x+b}`:`${a}x + ${b} = ${nf(a*x+b)}`;else if(q===1)t=`${a}x − ${b} = ${nf(a*x-b)}`;else{const c=entre(2,a-1);t=c===1?`${a}x = x + ${nf((a-1)*x)}`:`${a}x − ${b} = ${c}x ${(a-c)*x-b<0?'−':'+'} ${Math.abs((a-c)*x-b)}`}
  const p=op(G,t,270,'#fff7e3',860,220);entree(p);
  const c=reponse(G,x,[x+1,x-1,x+2,-x].filter(v=>x<0||v>0));return{...c,t:au(G,7,10,14),dire:[]};
}},
{id:'a_avion',n:'L’avion',v:'Combien à bord ?',fam:'problemes',but:'Suivre les passagers d’escale en escale',c:'#6cc3f5',t:5,f(G){
  G.bg(FOND.ciel('#6cc3f5')+FOND.sol(455,'#5a6472','#8a95a5')+`<path d="M-900 505H1900" stroke="#fff" stroke-width="10" stroke-dasharray="70 50"/>`);
  const N=au(G,2,3,4),d=[2500,2000,1650,1400][G.v]*au(G,1,1.12,1.3),VI=mele(['Paris','Rome','Oslo','Madrid','Tokyo','Lima','Dakar','Montréal','Athènes','Berlin','Lisbonne','Le Caire']);
  const dep=au(G,entre(4,9)*10,entre(60,160),entre(120,280)),ev=[];let n=dep;
  while(ev.length<N){const q=Math.random();let t,s;
    if(nv(G)===2&&q<.22&&n%2===0&&n>40&&!ev.some(e=>e.f)){t='la moitié descend';s=-n/2;ev.push({t,s,f:1});n+=s;continue}
    if(nv(G)>0&&q>.8&&!ev.some(e=>e.f)){const r=entre(3,nv(G)===1?6:9),k=entre(3,nv(G)===1?6:8);t='+ '+r+' rangées de '+k;s=r*k;ev.push({t,s,f:1});n+=s;continue}
    const x=au(G,entre(3,19),entre(12,59),entre(17,98)),moins=ev.length&&ev[ev.length-1].s<0?q<.3:q<.6;s=moins?-x:x;if(n+s<8||n+s>400)continue;ev.push({t:(moins?'− ':'+ ')+x,s});n+=s}
  const corps=`<path d="M-250 -10L-330 -120H-268L-178 -44Z" fill="#e8385a" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/><path d="M-290 0Q-250 -58 -120 -60H170Q280 -52 318 6Q300 50 180 52H-150Q-262 48 -290 0Z" fill="#fff" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/><path d="M-284 10Q-200 26 316 12Q296 50 180 52H-150Q-258 48 -284 10Z" fill="#e8385a"/><path d="M212 -34Q262 -28 282 -6H214Z" fill="#8fd8ff" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>${[...Array(9)].map((_,i)=>R(-160+i*38,-36,22,28,9,'#33507a',INK,4)).join('')}<path d="M-30 18H70L-70 128H-134Z" fill="#c8d3e0" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>`;
  const av=G.sp(corps,-420,240,.95),pan=G.sp('',500,520);let pret=false,c=null;G.attend=true;
  const ecrit=(ville,x,co)=>{pan.html(pancarte(740,170,co)+T(ville,0,-46,40,INK,'opacity=".75"')+T(x,0,24,x.length>14?62:92));pan.set({s:.5});pan.va({s:1},170,'back')};
  (async()=>{await G.att(G.demo?700:250);av.va({x:470},420,'out');ecrit('Départ : '+VI[0],dep+' à bord','#ffd21f');FX.pose(2);await G.att(d);
    for(const[i,e]of ev.entries()){pan.html('');FX.whoosh();await av.va({x:1450,y:120,r:-10},230,'in');av.set({x:-420,y:120,r:8});await av.va({x:470,y:240,r:0},290,'out');ecrit(VI[i+1],e.t,e.s>0?'#b9ffde':'#ffc2cf');FX.pose(4+i*2);await G.att(d-200)}
    pan.html('');av.va({y:200},200);const b=G.sp(TO('Combien à bord ?',0,0,64),500,410,.3);b.va({s:1},200,'back');
    const der=ev[N-1].s;c=reponse(G,n,[n-2*der,n-ev[0].s,n+10,n-10].filter(x=>x>0));G.attend=false;pret=true})();
  return{t:au(G,5,6,7.5),dire:['combien'],next:()=>pret?c.next():null,
    montre:async()=>{while(!pret)await G.att(80);const l=dep+ev.map(e=>(e.s<0?' − ':' + ')+Math.abs(e.s)).join('')+' = '+n,z=G.sp(pancarte(900,130,'#fff')+T(l,0,4,l.length>24?52:66),500,410,.3);z.va({s:1},200,'back');await G.att(900);await c.montre();await G.att(900)}};
}},
{id:'a_boss',n:'Le grand cerveau',v:'Enchaîne !',fam:'calcul',but:'Garder un résultat en tête',boss:true,c:'#5a1230',t:26,f(G){
  G.bg(FOND.rayons('#5a1230','#681a3b',500,220));const N=6;let i=0,val=entre(3,12),its=[],b,occ=true;
  const ce=G.sp('',500,235,.95);const tete=()=>ce.html(`<g class="flotte">${monstre('#e35fa0','#ffb3d6')}${gueule(.5)}</g>`);tete();
  const vie=G.sp('',500,100);const pv=()=>vie.html(R(-210,-14,420,28,14,'#22143a',INK,5)+`<rect x="-204" y="-8" width="${408*(N-i)/N}" height="16" rx="8" fill="#ffd21f"/>`);pv();
  const bu=G.sp('',500,430);
  // Le résultat précédent reste affiché, sauf avec les calculs de génie, où il faut le retenir.
  const ask=()=>{its.forEach(o=>o.sp.oter());const l=[];const p=tire2(G,[3,8,14],[9,29,59]);l.push(['+ '+p,val+p]);if(val>p+2)l.push(['− '+p,val-p]);const f_=force(G),m=f_<.5?2:f_<1.5?un([2,3,4]):un([3,4,5,6]);if(val*m<ip(G,[60,160,420]))l.push(['× '+m,val*m],['× '+m,val*m]);const d=[2,3,4,5,6,7,8,9].filter(k=>val%k===0&&val/k>2);if(d.length){const k=un(d);l.push(['÷ '+k,val/k],['÷ '+k,val/k])}
    const[t,r]=un(l);b=r;const cache=(nv(G)===2||force(G)>=2.5)&&i>0;const s=(cache?'…':val)+' '+t;bu.html(pancarte(460,150,'#ffd21f')+T(s,0,4,104));bu.set({s:.6});bu.va({s:1},180,'back');
    its=touches(G,propose(r,[r+10,r-10]));its.forEach(o=>{o.sp.w=90;o.sp.tap=()=>jette(o)});occ=false};
  const jette=async o=>{if(occ)return;if(o.v!==b){o.sp.tap=null;o.sp.va({o:.25},150);G.faux('erreur',ce);return}occ=true;FX.whoosh();o.sp.devant();await o.sp.va({x:500,y:230,s:.5},200);FX.frappe();val=b;i++;pv();G.etoiles(500,230,7);ce.bond(1.15,180);await G.att(120);
    if(i===N){G.vif=false;FX.boum();await ce.va({y:-300,r:400,s:.2},600,'in');G.juste({x:500,y:250});return}ask()};
  const init=async()=>{const c=G.sp(pancarte(330,190)+T(val,0,4,140),500,430,.2);await c.va({s:1},200,'back');await G.att(G.demo?900:750);c.oter();ask()};init();
  return{t:ip(G,[20,27,36]),dire:[],next:()=>{const o=its.find(o=>o.v===b);return occ||!o?null:{x:o.sp.x,y:o.sp.y,sp:o.sp}},montre:async()=>{if(its.length){bu.html(pancarte(460,150,'#8effa8')+T('= '+nf(b),0,4,104));const o=its.find(o=>o.v===b);if(o&&!occ)G.halo(o.sp,96)}await G.att(1100)}};
}},
{id:'a_rafale',n:'La rafale',v:'Vrai ou faux ? Vite !',fam:'calcul',but:'Huit calculs vrais ou faux à la suite',boss:true,c:'#0d4f63',t:18,f(G){
  G.bg(FOND.rayons('#0d4f63','#11607a',500,300));const N=8;let i=0,vrai,occ=true,r;
  const vie=G.sp('',500,112),pv=()=>vie.html([...Array(N)].map((_,k)=>C((k-(N-1)/2)*52,0,18,k<i?'#8effa8':'#22143a',INK,5)).join(''));pv();
  const ca=G.sp('',500,300);
  const ask=()=>{let a,b,t;const q=al(4);
    if(q===0){a=tire2(G,[3,6,12],[9,16,25]);b=tire2(G,[3,3,4],[9,9,12]);r=a*b;t=a+' × '+b}
    else if(q===1){a=tire2(G,[12,40,150],[60,190,900]);b=tire2(G,[8,25,85],[39,99,600]);r=a+b;t=a+' + '+b}
    else if(q===2){a=tire2(G,[30,90,300],[99,250,999]);b=tire2(G,[8,25,85],[28,85,290]);r=a-b;t=a+' − '+b}
    else{b=tire2(G,[2,3,6],[9,9,15]);r=tire2(G,[3,5,8],[9,15,25]);t=b*r+' ÷ '+b}
    vrai=Math.random()<.5;const af=vrai?r:propose(r,[r+10,r-10]).find(x=>x!==r),s=t+' = '+af;
    ca.html(pancarte(840,220)+T(s,0,4,s.length>16?74:s.length>14?88:112));ca.set({x:1300,o:1});ca.va({x:500},150,'out').then(()=>occ=false)};
  const its=[{v:true,sp:G.sp(buzzer('#2bb84f',coche),300,540)},{v:false,sp:G.sp(buzzer('#e8385a',croix),700,540)}];
  its.forEach(o=>{o.sp.w=110;o.sp.tap=async()=>{if(occ)return;o.sp.bond(1.08,110);
    if(o.v!==vrai){FX.frappe();G.faux('erreur',ca);if(!G.fini){occ=true;await ca.va({x:-400},160,'in');ask()}return}
    occ=true;i++;pv();FX.pose(i*2);if(i===N){G.vif=false;FX.boum();await ca.va({s:1.3,o:0},220);G.juste({x:500,y:300});return}await ca.va({x:-400},130,'in');ask()}});
  ask();
  return{t:ip(G,[17,21,30]),dire:['vrai'],next:()=>{if(occ)return null;const o=its.find(o=>o.v===vrai);return{x:o.sp.x,y:o.sp.y,sp:o.sp}},montre:async()=>{if(!vrai){const z=G.sp(TO('= '+nf(r),0,0,90,'#8effa8'),500,430,.2);z.va({s:1},160,'back')}G.halo(its.find(o=>o.v===vrai).sp,120);await G.att(900)}};
}},
];
L.forEach(j=>{j.m=A;j.adulte=true;if(j.geste)GESTES[j.id]=1;JEUX.push(j)});JEUX.forEach((j,i)=>j.i=i);
}
