// Survie enfant : les jeux tels qu'ils étaient avant les nombres au-delà de 10 dans l'Aventure et l'Entraînement.
// Provisoire : à supprimer (avec ses deux appels dans moteur.js) quand la Survie enfant aura ses nouvelles difficultés.
function busPleinSurvie(G){
  const mo=Math.random()<.45,k=Math.random()<.5?entre(1,3)*10:entre(2,9);let a;do a=nb(3,21,89);while(a%10===0||a+(mo?-k:k)<10||a+(mo?-k:k)>99||mo&&k<10&&k>a%10);const r=mo?a-k:a+k,V=[1.35,1.1,.9,.8][G.v];let pret=false;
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
const SURVIE={
croco(G){
  const petit=Math.random()<(G.v?.4:.25);G.bg(petit?FOND.pois('#ffd0e4','#ffb3d1',20,110):FOND.bandes('#7fe0c3','#5fd0b0',160,20));
  const k=G.v>=2||G.m>=2?3:2;let L=[];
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
},
pluie(G){
  G.bg(FOND.ciel('#8f7bff','#b3a5ff')+FOND.sol(625,'#4fc64f','#7ee07a'));
  const n=G.m===0?entre(1,10):nb(G.m),pa=G.sp(panier,500,575);
  const h=G.sp(`<g class="pulse">${R(-46,-42,92,84,26,'#ffd21f')}<path d="M-22 -10V10H-10L6 24V-24L-10 -10ZM16 -12Q26 0 16 12" fill="${INK}" stroke="${INK}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></g>`,80,560);h.w=50;h.tap=()=>dire('n'+n);
  let ob=[],t=.2,suite=[],pris=false;const leurres=autour(n,5,{plus:[n>=70?n-10:n>=60?n+10:null]}).filter(v=>v!==n);const vit=[95,125,170,215][G.v];
  const lache=()=>{if(!suite.length)suite=mele([n,n,...leurres.slice(0,3)]);const v=suite.pop();let x=0,e=0;do x=entre(150,850);while(e++<30&&ob.some(o=>o.y<230&&Math.abs(o.x-x)<170));const s=G.sp(C(0,0,58,VIVES[v%6])+T(v,0,4,66,'#fff','stroke="'+INK+'" stroke-width="12" paint-order="stroke" stroke-linejoin="round"'),x,30);s.v=v;s.vit=vit*(.9+Math.random()*.25);ob.push(s)};
  const vise=x=>pa.set({x:Math.max(110,Math.min(890,x))});let cible=500;
  return{verbe:'Attrape '+(G.facile&&!Son.voix?n:'!'),dire:['attrape','n'+n,'n'+n],bas:(x,y,s)=>{if(s!==h)cible=x},bouge:x=>cible=x,
    tick(dt){
      vise(pa.x+(cible-pa.x)*Math.min(1,dt*16));t-=dt;if(t<=0){lache();t=[1.25,1.0,.8,.62][G.v]}
      for(const o of ob){o.set({y:o.y+o.vit*dt});if(!o.pris&&o.y>520&&o.y<572&&Math.abs(o.x-pa.x)<(o.v===n?98:60)){o.pris=true;if(o.v===n){o.va({x:pa.x,y:560,s:.6},120);if(!pris){pris=true;G.juste(pa)}}else{o.va({y:120,x:o.x+(o.x<500?-400:400),r:300,o:0},500);G.faux(tagInv(n)(o.v),pa)}}else if(o.y>640&&!o.pris){o.pris=true;o.va({o:0},150)}}
      ob=ob.filter(o=>o.o>0||!o.pris);
    },
    next(){const o=ob.filter(o=>!o.pris&&o.v===n).sort((a,b)=>b.y-a.y)[0];const x=o?o.x:pa.x,gene=ob.find(z=>!z.pris&&z.v!==n&&z.y>380&&z.y<580&&(!o||z.y>o.y-30)&&Math.abs(z.x-x)<95);if(gene){const d=gene.x>=x?-1:1;let c=gene.x+d*125;if(c<115||c>885)c=gene.x-d*125;return{x:c,y:580,vite:true}}return o?{x:o.x,y:580,vite:true}:null},
    indice:async()=>{dire('n'+n);await G.montreQ(n)},montre:async()=>{dire('n'+n);const s=G.sp(TO(n,0,0,190),500,330,.3);await s.va({s:1},300,'back');await G.att(900)}};
},
monnaie(G){
  G.bg(FOND.bandes('#7be0a8','#6ad49a',140,90)+FOND.sol(400,'#b86b2b','#8f4e1b'));
  const n=nb(G.m,G.m===3?31:11,Math.min(79,maxi(G.m))),D=Math.floor(n/10),U=n%10;
  G.sp(monstre('#2fb5e8','#a5e4ff')+gueule(.3),180,255,.95);G.sp(pancarte(240,130,'#fff')+T(n+' €',0,4,88),430,190,1,-3);
  const tir=G.sp(R(-190,-95,380,190,24,'#5c3216')+R(-170,-75,340,150,16,'#7d431a',INK,4),770,250);
  let d=0,u=0;const M=[];
  const P1=[],nd=D+Math.min(2,6-Math.min(5,D)),nu=Math.min(9,U+2);for(let i=0;i<nd;i++)P1.push(1);for(let i=0;i<nu;i++)P1.push(0);
  const l1=P1.filter(x=>x).length;let id=0,iu=0;const inverse=Math.random()<.6; // pièces à gauche, comme dans les cas où l’enfant inverse
  for(const b of P1){const i=b?id++:iu++;const col=b?i%4:i%5,li=b?Math.floor(i/4):Math.floor(i/5);const x=b?(inverse?520:90)+col*122:(inverse?90:650)+col*68;
    const s=G.sp(b?billet():piece(),x,b?480+li*84:480+li*76,b?1.05:1.15);s.b=b;s.w=b?44:26;M.push(s);
    s.tap=()=>{if(b?d+1>D:u+1>U){G.faux(b&&d+1===U||!b&&u+1===D?'inversion':'erreur',s);return}s.tap=null;const k=b?d++:u++;FX.piece();s.va(b?{x:645+(k%3)*28+Math.floor(k/3)*8,y:215+(k%3)*22+Math.floor(k/3)*14,s:.8}:{x:830+(k%3)*42,y:200+Math.floor(k/3)*48,s:.8},220);s.devant();if(d===D&&u===U){G.vif=false;G.att(280).then(()=>{FX.piece();return G.att(150)}).then(()=>G.juste(tir))}}}
  void l1;
  const pr=()=>M.find(s=>s.tap&&(s.b?d<D:u<U));
  return{verbe:'Donne '+n+' €',dire:['donne','n'+n],next:()=>{const s=d<D?M.find(s=>s.tap&&s.b):u<U?M.find(s=>s.tap&&!s.b):null;return s?{x:s.x,y:s.y,sp:s,vite:true}:null},
    indice:()=>G.chiffres(n,billet(),piece()),montre:async()=>{let k=0,s;while((s=pr())&&k<20){const b=s.b,q=b?d++:u++;s.tap=null;FX.tic(k++);s.va(b?{x:645+(q%3)*28,y:215+(q%3)*22,s:.8}:{x:830+(q%3)*42,y:200+Math.floor(q/3)*48,s:.8},160);await G.att(130)}}};
},
ninja(G){
  G.bg(FOND.rayons('#2b2540','#352d50',500,700)+`<circle cx="780" cy="190" r="110" fill="#ffe9a8"/>`+FOND.collines(690,'#1d1830'));
  const B=G.bs||{},s0=B.s0||(G.m===0?5:G.m===1?20:G.m===2?un([20,30,40,50]):un([60,70,80,90])),mx=maxi(G.m),N=B.N||(G.v===0?2:3);
  G.sp(pancarte(330,120,'#ffd21f')+T('plus que',-62,4,42,INK,'class="cri"')+T(s0,96,4,s0>99?64:82),500,150);
  let ob=[],t=.1,suite=[],n=0,g=0;const vg=[210,270,360,470][G.v];
  const lance=()=>{if(!suite.length)suite=mele(G.v===0?[1,0,1]:[1,1,0,0]);const bon=suite.pop();let v,txt,e=0;
    // Le piège : 29 a une grande unité, mais 30 est plus grand.
    if(B.tire)({v,txt}=B.tire(bon));else do v=bon?entre(s0+1,mx):G.m&&Math.random()<.6?s0-entre(1,3)-(Math.random()<.3?10:0):entre(1,s0-1);while(e++<20&&(v===s0||v<1||ob.some(o=>o.v===v)));
    let x,k=0;do x=entre(170,830);while(k++<20&&ob.some(o=>!o.mort&&Math.abs(o.sp.x-x)<190));
    const c=VIVES[g++%6],sp=G.sp(C(0,0,68,c)+`<path d="M4 -66Q10 -92 34 -96" stroke="${INK}" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M8 -78Q-18 -104 -42 -88Q-22 -66 8 -78Z" fill="#4fc64f" stroke="${INK}" stroke-width="5"/>`+T(txt||v,0,5,txt?txt.length>4?40:50:74,'#fff','stroke="'+INK+'" stroke-width="13" paint-order="stroke" stroke-linejoin="round"'),x,790);
    const H=entre(410,480);ob.push({v,txt,bon,sp,c,vy:-Math.sqrt(2*vg*H),vx:(500-x)*.12*Math.sqrt(vg/400)})};
  const lame=G.sp('',0,0,1,0,G.H);let eff=0;
  const coupe=(x0,y0,x,y)=>{if(!G.vif)return;for(const o of ob){if(o.mort)continue;const dx=x-x0,dy=y-y0,q=dx*dx+dy*dy,r=q?Math.max(0,Math.min(1,((o.sp.x-x0)*dx+(o.sp.y-y0)*dy)/q)):0;if(Math.hypot(o.sp.x-x0-r*dx,o.sp.y-y0-r*dy)>72)continue;
      if(!o.bon){o.mort=true;G.rate=o;o.sp.va({o:0,s:.8},260).then(()=>o.sp.oter());G.faux(G.m&&o.v%10>5?'unités comparées':'erreur');return}
      o.mort=true;FX.croc();o.sp.oter();for(const z of [-1,1]){const d=G.sp(`<path d="M0 -68A68 68 0 0 ${z<0?0:1} 0 68Z" fill="${o.c}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><path d="M0 -52A52 52 0 0 ${z<0?0:1} 0 52Z" fill="#fff3dc"/>`,o.sp.x,o.sp.y);d.va({x:o.sp.x+z*110,y:o.sp.y+240,r:z*120,o:0},600,'in').then(()=>d.oter())}
      G.etoiles(o.sp.x,o.sp.y,5);n++;if(n===N){G.vif=false;G.att(250).then(()=>G.juste({x,y}));return}}};
  let px=0,py=0;
  return{verbe:'Coupe plus grand que '+s0+' !',dire:['plusque','n'+s0],bas:(x,y)=>{px=x;py=y;coupe(x,y,x,y)},
    bouge(x,y){lame.html(`<path d="M${px} ${py}L${x} ${y}" stroke="#fff" stroke-width="14" stroke-linecap="round"/>`);eff=.12;coupe(px,py,x,y);px=x;py=y},
    tick(dt){if((eff-=dt)<0&&eff>-1){lame.html('');eff=-2}
      t-=dt;if(t<=0&&ob.filter(o=>!o.mort).length<(G.demo?2:4)){lance();t=[1.15,.85,.62,.45][G.v]}
      for(const o of ob){if(o.mort)continue;if(G.demo&&o.vy>=-20){o.vy=0;if(o.bon)continue}o.vy+=vg*dt;o.sp.set({x:o.sp.x+o.vx*dt,y:o.sp.y+o.vy*dt,r:o.vx*.12});if(o.sp.y>860&&o.vy>0){o.mort=true;o.sp.oter()}}ob=ob.filter(o=>!o.mort)},
    next(){const o=ob.filter(o=>o.bon&&!o.mort&&o.sp.y<600&&o.sp.y>200&&(!G.demo||o.vy===0)).find(o=>!ob.some(z=>!z.bon&&!z.mort&&Math.hypot(z.sp.x-o.sp.x,z.sp.y-o.sp.y)<(G.demo?150:125)));return!o?null:G.demo?{de:[o.sp.x-110,o.sp.y+70],a:[o.sp.x+90,o.sp.y-60]}:{x:o.sp.x,y:o.sp.y,vite:true}},
    montre:async()=>{if(B.tire){ob.filter(o=>!o.mort).forEach(o=>o.bon&&G.halo(o.sp,84));await G.att(1200);return}ob.forEach(o=>o.sp.oter());const l=[...new Set([s0-1,s0,s0+1,Math.min(mx,s0+(G.m?10:3))])];for(const [i,v] of l.entries()){G.sp(R(-78,-58,156,116,28,v>s0?'#8effa8':'#fff')+T(v,0,4,78),200+i*200,380,.2).va({s:1},160,'back');FX.tic(i*2);await G.att(260)}await G.att(1000)},
    aide:async()=>{const l=[];const X=[s0-1,s0,s0+1,Math.min(mx,s0+(G.m?10:3))];ob=ob.filter(o=>!o.mort);ob.forEach(o=>o.sp.set({o:.25}));for(const [i,v] of X.entries()){const s=G.sp(R(-78,-58,156,116,28,v>s0?'#8effa8':'#fff')+T(v,0,4,78)+(v>s0?`<path d="M-30 82L-8 104L36 62" stroke="#8effa8" stroke-width="16" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`:''),200+i*200,380,.2);l.push(s);s.va({s:1},160,'back');FX.tic(i*2);await G.att(300)}await G.att(1300);l.forEach(s=>s.oter());ob.forEach(o=>o.sp.set({o:1}))}};
},
oeufs(G){
  G.bg(FOND.damier('#ffd6e4','#ffc6da',80));
  const n=entre(G.facile?4:2,9),b=10-n,tr=(i,x,y)=>[x+(i%5-2)*104,y+(Math.floor(i/5)-.5)*112];
  G.sp(R(-290,-130,580,260,36,'#b9a3e0')+[...Array(10)].map((_,i)=>{const[x,y]=tr(i,0,0);return `<ellipse cx="${x}" cy="${y+8}" rx="42" ry="44" fill="#8d74bd" stroke="${INK}" stroke-width="5"/>`}).join(''),500,250);
  // 47 et combien pour 50 : les boîtes pleines sont à gauche, la dernière est à finir.
  const dz=G.m>=2&&Math.random()<.6?entre(1,G.m===3?9:5):0;
  if(dz){for(let i=0;i<dz;i++)G.sp(R(-46,-22,92,44,10,'#b9a3e0',INK,5)+T('10',0,2,34),60+Math.floor(i/5)*100,372-(i%5)*52);G.sp(pancarte(150,100,'#fff')+T(dz*10+n,0,4,68),895,205);G.sp(pancarte(150,100,'#ffd21f')+T((dz+1)*10,0,4,68),895,320)}
  const oe=[...Array(n)].map((_,i)=>G.sp(OBJ.oeuf,...tr(i,500,250),1.18));
  const op=autour(b,3,{min:1,max:9});
  const its=op.map((v,i)=>{const s=G.sp(R(-130,-92,260,184,30,'#fff7e3')+T(v,-84,4,80),200+i*300,530);s.oe=[...Array(v)].map((_,k)=>G.sp(OBJ.oeuf,24+(k%3-1)*42+18,(Math.floor(k/3)-(Math.ceil(v/3)-1)/2)*(v>6?52:56),v>6?.62:.68,0,s.dans));return{v,sp:s}});
  const pose=async it=>{for(let i=0;i<b;i++){const[x,y]=tr(n+i,500,250);it.sp.oe[i]?.oter();const s=G.sp(OBJ.oeuf,it.sp.x+30,it.sp.y,.7);s.va({x,y,s:1.18},200);FX.tic(n+i);await G.att(110)}};
  const c=G.choix(its,b,{r:140,gagne:async it=>{await pose(it);FX.cloche();await G.att(200)}});void oe;
  return{...c,verbe:dz?`Va jusqu’à ${(dz+1)*10} !`:'Remplis la boîte !',dire:['boite'],indice:async()=>{for(let i=n;i<10;i++){const[x,y]=tr(i,500,250),s=G.sp('<ellipse rx="42" ry="44" fill="none" stroke="#ffd21f" stroke-width="11"/>',x,y+8,.4);s.va({s:1},150,'back');FX.tic(i-n);G.att(1700).then(()=>s.oter());await G.att(200)}await G.att(1300)},aide:async()=>{for(let i=n;i<10;i++){const[x,y]=tr(i,500,250),s=G.sp(TO(i-n+1,0,0,64),x,y,.3);s.va({s:1},150,'back');FX.tic(i-n);G.att(1300).then(()=>s.va({o:0},150));await G.att(220)}await G.att(700)},montre:async()=>{c.montre();await G.att(300);await pose(its.find(i=>i.v===b))}};
},
bulles(G){
  G.bg(plein('#17607a')+FOND.pois('#17607a','#1d7190',30,170)+FOND.collines(700,'#e8c98a'));
  const a=entre(1,5),b=10-a,L=[a,b],k=G.v===0?4:G.v===3?6:5;let gd=0;
  while(L.length<k&&gd++<200){const x=entre(1,9);if(!L.some(y=>y+x===10)&&L.filter(y=>y===x).length<1)L.push(x)}
  const pos=mele([[190,220],[500,190],[810,230],[250,470],[560,460],[830,500]]).slice(0,L.length);
  const pts=v=>{const r=[];for(let i=0;i<v;i++)r.push(`<circle cx="${(i%5-2)*18}" cy="${40+Math.floor(i/5)*18}" r="7" fill="${ORANGE}" stroke="${INK}" stroke-width="2.500"/>`);return r.join('')};
  const its=mele(L).map((v,i)=>({v,sp:G.sp(`<g class="flotte" style="animation-delay:${-i*.6}s"><circle r="84" fill="#dff6ff" fill-opacity=".92" stroke="${INK}" stroke-width="6"/><path d="M-56 -34Q-42 -60 -16 -64" stroke="#fff" stroke-width="11" fill="none" stroke-linecap="round"/>${T(v,0,-12,82)}${G.v<2?pts(v):''}</g>`,...pos[i],.2)}));
  its.forEach((o,i)=>{o.sp.w=76;o.sp.va({s:1},240+i*60,'back')});let sel=null,er=[a,b];const an=G.sp('<circle r="92" fill="none" stroke="#ffd21f" stroke-width="14"/>',-400,0);
  its.forEach(o=>o.sp.tap=()=>{if(!sel){sel=o;an.set({x:o.sp.x,y:o.sp.y});FX.clic();return}if(sel===o){sel=null;an.set({x:-400});return}
    const p=sel;sel=null;an.set({x:-400});if(p.v+o.v===10){its.forEach(q=>q.sp.tap=null);G.vif=false;const x=(p.sp.x+o.sp.x)/2,y=(p.sp.y+o.sp.y)/2;p.sp.va({x,y},220);o.sp.va({x,y},220).then(()=>{FX.pop();p.sp.oter();o.sp.html(`<circle r="110" fill="#ffd21f" stroke="${INK}" stroke-width="8"/>`+T(10,0,6,120));return G.att(350)}).then(()=>G.juste(o.sp))}else{er=[p.v,o.v];p.sp.non();G.faux('erreur',o.sp)}});
  const B=v=>its.find(o=>o.v===v&&o!==sel);
  return{dire:['fais10'],next:()=>{const A=its.find(o=>o.v===a),Z=its.filter(o=>o.v===b&&o!==A)[0];const t=!sel?A:sel===A?Z:sel===Z?A:sel;return{x:t.sp.x,y:t.sp.y,sp:t.sp}},// Les deux bulles choisies dans une boîte de 10 : on voit qu'il en manque, ou que ça déborde.
    indice:()=>G.bulle(560,330,T(er[0]+' et '+er[1],0,-118,56)+[...Array(Math.max(10,er[0]+er[1]))].map((_,i)=>C((i%5-2)*62,-52+Math.floor(i/5)*62,24,i<er[0]?ORANGE:i<er[0]+er[1]?'#2f8fe8':'#fff',INK,4)).join('')+`<rect x="-162" y="-86" width="324" height="130" rx="18" fill="none" stroke="${INK}" stroke-width="6"/>`),montre:async()=>{const A=its.find(o=>o.v===a),Z=its.find(o=>o.v===b&&o!==A);G.halo(A.sp,96);await G.att(250);G.halo(Z.sp,96);await G.att(600);void B}};
},
taupes(G){
  G.bg(plein('#9ee05e')+FOND.pois('#9ee05e','#8fd44e',12,70)+`<rect x="${B0}" y="${B0}" width="${BW}" height="1800" fill="#7fd4ff"/>`+FOND.collines(330,'#7bc043'));
  let a,b;const w=G.m,z=Math.random();
  if(PLAF===20){if(z<.3){a=10;b=entre(2,9)}else{a=entre(3,9);b=entre(2,9)}}
  else if(w===0){a=entre(1,6);b=entre(1,Math.min(5,10-a))}
  else if(w===1){if(z<.45){a=10;b=entre(2,9)}else if(z<.75){a=entre(1,2)*10+entre(1,8);b=10}else{a=entre(2,9);b=un([1,2])}}
  else if(w===2){if(z<.5){a=entre(6,9);b=entre(11-a,Math.min(9,a))}else if(z<.65){a=nb(2,11,49);b=un([10,20])}else if(z<.8){a=entre(1,5)*10;b=entre(2,9)}else{a=entre(1,5)*10+entre(3,8);b=Math.random()<.4?9:entre(11-a%10,9)}}
  else{if(z<.2){a=entre(1,5)*10;b=entre(1,Math.min(4,9-a/10))*10}else if(z<.5){a=nb(2,11,69);b=entre(1,Math.floor((99-a)/10))*10}else if(z<.75){a=entre(1,8)*10+entre(2,8);b=Math.random()<.35?9:entre(Math.min(9,11-a%10),9)}else{do{a=nb(2,12,69);b=nb(2,11,48)}while(a+b>99||a%10===0||b%10===0)}}
  const s=a+b,colle=b<10&&a<10?a*10+b:null; // 9 + 6 = 96 : le piège des chiffres collés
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
},
coccinelle(G){
  G.bg(FOND.ciel('#c8f0ff')+FOND.collines(420,'#8fd44e')+FOND.collines(620,'#6cc043'));
  const n=G.m===0?entre(1,5):entre(3,10),b=2*n;
  const op=autour(b,3,{min:1,max:22,plus:[n,b+2,b-2]}).slice(0,3);if(!op.includes(b))op[0]=b;
  const fl=mele(op).map((v,i)=>({v,sp:G.sp(fleur(VIVES[[0,4,3][i]])+T(v,0,4,64),[470,680,890][i],[330,270,350][i])}));
  const co=G.sp(coccinelle(n),190,400,1.25);const nt=G.sp(R(-120,-40,240,80,30,'#fff')+T(n+' et '+n,0,4,56),190,580);
  const ba=async()=>{for(let i=1;i<=2;i++){const s=G.sp(TO(n*i,0,0,110),190+(i*2-3)*55,390,.2);s.va({s:1},180,'back');FX.tic(i*4);G.att(1100).then(()=>s.oter());await G.att(450)}await G.att(500)};
  G.glisse(co,()=>fl.filter(f=>!f.mort).map(f=>({x:f.sp.x,y:f.sp.y,r:125,f})),({f})=>{if(f.v===b){co.prise=null;co.va({x:f.sp.x,y:f.sp.y-70,s:.7},180);FX.cloche();G.vif=false;G.att(200).then(()=>G.juste(f.sp))}else{f.mort=true;f.sp.va({o:.3},200);co.maison();G.faux(f.v===n?'double oublié':'erreur')}});void nt;
  const c=fl.find(f=>f.v===b).sp;fl.forEach(f=>{f.sp.w=70;f.sp.tap=()=>{if(co.prise&&!f.mort){co.va({x:f.sp.x,y:f.sp.y-60},200);const h=f;setTimeout(()=>0,0);if(h.v===b){co.prise=null;fl.forEach(q=>q.sp.tap=null);FX.cloche();G.vif=false;G.att(260).then(()=>G.juste(h.sp))}else{h.mort=true;h.sp.va({o:.3},200);G.att(220).then(()=>co.va({x:190,y:400,s:1.25},220));G.faux(h.v===n?'double oublié':'erreur')}}}});
  return{verbe:'Compte tous les points !',dire:['double'],next:()=>co.prise?{de:[co.x,co.y],a:[c.x,c.y],sp:co}:null,indice:()=>G.calcul(n,'+',n),aide:ba,montre:async()=>{await ba();co.va({x:c.x,y:c.y-70,s:.7},300);G.halo(c,95);await G.att(500)}};
},
dixplus(G){
  G.bg(FOND.bandes('#ffb3cc','#ffa3c0',120,60));
  const a=entre(6,9),b=entre(11-a,Math.min(8,a)),s=a+b,X=i=>[300+(i%5-2)*84,330+(Math.floor(i/5)-.5)*88];
  G.sp(R(-225,-105,450,210,28,'#fff7e3')+[...Array(10)].map((_,i)=>C((i%5-2)*84,(Math.floor(i/5)-.5)*88,36,'#e9dcc0',INK,3)).join(''),300,330);
  G.sp(pancarte(330,100,'#fff')+T(a,-105,4,76)+T('+',-35,0,66,ORANGE2)+T(b,35,4,76)+T('= ?',115,2,60),300,165);
  [...Array(a)].forEach((_,i)=>G.sp(bille(33),...X(i)));let n=a,rest=b;
  const l=[...Array(b)].map((_,i)=>{const q=G.sp(bille(33),650+(i%4)*84,300+Math.floor(i/4)*88);q.w=36;return q});
  let phase=0,its=[],c=null;
  const deux=()=>{phase=1;FX.cloche();const e=G.sp(R(-225,-105,450,210,28,'#ff8a1f')+T('10',0,6,130,'#fff'),300,330,.2);e.va({s:1},220,'back');G.sp(TO('et '+rest,0,0,80),760,440,.2).va({s:1},200,'back');
    its=autour(s,3,{min:11,max:19,plus:[s-1,s+1]}).map((v,i)=>({v,sp:G.sp(R(-88,-58,176,116,30,'#fff')+T(v,0,4,78),250+i*250,560,.2)}));its.forEach(o=>o.sp.va({s:1},200,'back'));c=G.choix(its,s,{r:98,tag:v=>v===inv(s)?'inversion':'erreur'})};
  l.forEach(q=>q.tap=()=>{if(phase||n>=10)return;q.tap=null;q.va({x:X(n)[0],y:X(n)[1]},180);FX.tic(n);n++;rest--;if(n===10)G.att(280).then(deux)});
  const nx=()=>phase?c&&c.next():n<10?(q=>({x:q.x,y:q.y,sp:q,vite:true}))(l.find(q=>q.tap)):null;
  return{dire:['remplis10'],next:nx,indice:()=>G.calcul(10,'+',rest),montre:async()=>{while(n<10){const q=l.find(q=>q.tap);q.tap=null;q.va({x:X(n)[0],y:X(n)[1]},120);n++;rest--;FX.tic(n);await G.att(130)}if(!phase)deux();await G.att(400);await c.montre()}};
},
biscuits(G){
  G.bg(FOND.rayons('#5b2bb0','#6636bd',230,330));
  const n=G.m===0?entre(4,10):entre(6,10+(G.m>=2?4:0)),k=entre(1,Math.min(G.m===0?4:6,n-1)),r=n-k;
  const mo=G.sp('',200,340,1.05);mo.html(monstre()+gueule(1));
  G.sp(pancarte(540,300),690,260);const l=G.tas(OBJ.biscuit,n,690,260,{pas:82,s:1.05});
  let pret=false;const mange=async()=>{for(let i=0;i<k;i++){const b=l[n-1-i];b.parti=true;b.va({x:200,y:395,s:.4},[380,300,240,180][G.v],'in').then(()=>{b.set({o:0});FX.croc();mo.bond(1.06,120)});const [x,y]=[b.x,b.y];G.sp(`<circle r="30" fill="none" stroke="${INK}" stroke-opacity=".35" stroke-width="4" stroke-dasharray="9 9"/>`,x,y);await G.att([430,330,260,190][G.v])}mo.html(monstre()+`<path d="M-50 40Q0 84 50 40" stroke="${INK}" stroke-width="9" fill="none" stroke-linecap="round"/>`);
    // Le temps de voir ce qui reste, une fois le dernier biscuit avalé, avant de tout cacher.
    if(!G.facile){await G.att(700+70*r);G.sp(pancarte(540,300,'#ffb01f')+T('?',0,8,190,'#fff'),690,-300).va({y:260},260,'back')}
    pret=true;G.attend=false};
  G.attend=true;G.att(G.demo?1300:G.facile?900:700).then(mange);
  const op=autour(r,3,{min:0,plus:[k===r?null:k,n]}),its=op.map((v,i)=>({v,sp:G.sp(R(-84,-56,168,112,30,'#fff')+T(v,0,4,78),470+i*215,550)}));
  const c=G.choix(its,r,{r:98,tag:v=>v===k?'partie enlevée':v===n?'tout':'erreur'});
  const com=async()=>{const q=[...Array(r)].map((_,i)=>l[i]);if(!G.facile){const f=G.sp(pancarte(540,300),690,260);q.forEach(b=>b.devant());void f}for(const [i,b] of q.entries()){b.bond(1.2,150);const t=G.sp(TO(i+1,0,0,60),b.x,b.y);G.att(1500).then(()=>t.oter());FX.tic(i);await G.att(190)}await G.att(400)};
  return{...c,dire:['reste'],next:()=>pret?c.next():null,indice:async()=>{for(let i=0;i<r;i++){l[i].bond(1.3,180);FX.tic(i);await G.att(220)}await G.att(700)},aide:com,montre:async()=>{await com();await c.montre()}};
},
cachette(G){
  G.bg(FOND.rayons('#d6336c','#e0457c',700,400)+FOND.sol(600,'#7d1f45','#a02e5c'));
  const gr=G.op==='grand',n=gr?entre(11,18):G.m===0?entre(4,8):entre(6,10),h=gr?entre(3,9):entre(1,n-1),v=n-h;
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
},
bus(G){
  G.bg(FOND.ciel('#8bd3ff')+[[-300,260],[-80,180],[120,240],[330,150],[560,220],[770,170],[960,250],[1200,190]].map(([x,h],i)=>R(x,430-h,190,h+200,8,['#b5a6e8','#ffc2a1','#a9e0c8'][i%3],INK,5)).join('')+FOND.sol(500,'#5b5570','#8b86a3')+`<path d="M${B0} 570H${B0+BW}" stroke="#fff" stroke-width="10" stroke-dasharray="70 60"/>`);
  if(G.op==='grand')return busPleinSurvie(G);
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
},
balance(G){
  G.bg(FOND.bandes('#a9d8ff','#b8e0ff',100,0)+FOND.sol(480,'#6d5cae','#8574c8'));
  const leg=Math.random()<.4,trois=G.m>=1&&G.v>=1&&Math.random()<.6,N=trois?3:2,co=mele(VIVES),ordre=mele([...Array(N).keys()]); // ordre[p] : poids croissant
  const cad=i=>`<g transform="scale(.8)">${SOL.cube(co[i])}<path d="M-30 -32H-14V56H-30Z" fill="#fff" stroke="${INK}" stroke-width="4"/></g>`,P4=ordre.map((o,i)=>i),poids=i=>ordre[i],B=[];
  const bal=(x,a,b,s)=>{const f=G.sp(`<path d="M0 0V170M-70 172H70" stroke="${INK}" stroke-width="18" stroke-linecap="round"/>`,x,300,s),fl=G.sp(`<path d="M-150 0H150" stroke="#e8385a" stroke-width="16" stroke-linecap="round"/>${C(0,0,15,'#ffd21f')}`,x,300,s);const pl=[a,b].map((i,k)=>G.sp(`<path d="M-74 0Q0 34 74 0Z" fill="#ffd21f" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><g transform="translate(0 -46)">${cad(i)}</g>`,x+(k?150:-150)*s,300,s));void f;B.push({fl,pl,x,s,sens:poids(b)>poids(a)?1:-1})};
  if(trois){const[p,q,r]=[0,1,2].map(w=>ordre.indexOf(w));bal(265,...mele([p,q]),.95);bal(735,...mele([q,r]),.95)}else bal(500,0,1,1.45);
  let t=0;const its=mele(P4).map((i,z)=>({v:i,sp:G.sp(R(-95,-74,190,148,28,'#fff7e3')+cad(i),trois?250+z*250:350+z*300,570)}));
  const b=ordre.indexOf(leg?0:N-1),c=G.choix(its,b,{r:105,tag:()=>'lourd-léger'});
  return{...c,verbe:leg?'Le plus léger !':'Le plus lourd !',dire:[leg?'leger':'lourd'],
    tick(dt){t+=dt;for(const o of B){const a=o.sens*13*(1-Math.exp(-3*t)*Math.cos(7*t));o.fl.set({r:a});o.pl.forEach((p,k)=>p.set({x:o.x+(k?1:-1)*150*o.s*Math.cos(a*TAU/360),y:300+(k?1:-1)*150*o.s*Math.sin(a*TAU/360)}))}},
    // Une flèche vers le côté qui descend. À l'enfant de dire ce que ça veut dire.
    indice:async()=>{const l=[];for(const o of B){const p=o.pl[o.sens>0?1:0];l.push(G.sp(`<path d="M0 -46V34M-30 6L0 40L30 6" stroke="#e8385a" stroke-width="18" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,p.x,p.y-150*o.s,.9));FX.tic(2);await G.att(500)}await G.att(1500);l.forEach(s=>s.oter())},aide:async()=>{const l=[];for(const o of B){const bas=o.pl[o.sens>0?1:0],haut=o.pl[o.sens>0?0:1];l.push(G.sp(`<path d="M0 -46V34M-30 6L0 40L30 6" stroke="#e8385a" stroke-width="18" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,bas.x,bas.y-150*o.s,.9),G.sp(TO('lourd',0,0,44),bas.x,bas.y+52),G.sp(TO('léger',0,0,44),haut.x,haut.y+52));FX.tic(2);await G.att(800)}await G.att(1300);l.forEach(s=>s.oter())},montre:async()=>{t=9;await c.montre()}};
},
rendu(G){
  G.bg(FOND.bandes('#ffd27a','#ffcb66',90,45)+FOND.sol(430,'#7a4a9a','#955fb8'));
  const p=entre(G.facile?4:2,9),r=10-p,dz=G.m===1?0:G.m===2?un([0,10,10]):un([0,10,40,40,90]),tot=dz+10;G.sp(monstre('#4fc64f','#b9f29a')+gueule(.3),170,270,.9);const jo=G.sp(`<g transform="scale(1.6)">${un([OBJETS.boule[1],OBJETS.cube[1],OBJETS.cone[0]]).replace(/^/,'')}</g>`,470,260,.72);
  G.sp(pancarte(170,90,'#ffd21f')+T(dz+p+' €',0,4,64),470,390,1,-4);void jo;G.sp(T('Il donne',0,-78,36,INK,'class="cri"')+`<g transform="scale(1.5)">${tot===20?billet20():tot===10?billet():grosBillet(tot)}</g>`,790,235);
  let n=0,fin=0,l=[];const lab=G.sp('',790,360);const pc=[...Array(9)].map((_,i)=>G.sp(piece(),250+(i%5)*125+(i>4?62:0),500+Math.floor(i/5)*82,1.35));
  const vide=()=>{l.forEach(s=>s.va({x:s.x0,y:s.y0,s:1.35},250));l=[];n=0;lab.html('')};
  // On avance depuis le prix : 7, puis 8, 9, 10.
  pc.forEach(s=>{s.x0=s.x;s.y0=s.y;s.w=30;s.tap=()=>{if(l.includes(s))return;l.push(s);n++;fin=0;FX.piece();s.va({x:330+(n-1)%5*0+n*-22+60,y:430-n*6,s:.9},220);if(G.facile)lab.html(TO(dz+p+n+' €',0,0,74,n===r?'#8effa8':'#fff'));lab.bond(1.2,150);if(n>r){if(G.faux('trop',s))G.att(350).then(vide)}}});
  return{dire:['rendu'],tick(dt){if(n===r){fin+=dt;if(fin>.65){G.vif=false;lab.html(TO(tot+' €',0,0,84,'#8effa8'));FX.cloche();G.att(300).then(()=>G.juste({x:330,y:400}))}}},
    next:()=>{const s=n<r&&pc.find(s=>!l.includes(s));return s?{x:s.x,y:s.y,sp:s,vite:true}:null},indice:()=>G.suite([dz+p+' €',tot+' €'],'+ ?'),aide:async()=>{if(!G.demo)await G.att(300);const t=G.sp('',500,330,1,0,G.H);for(let i=p;i<=10;i++){t.html(TO(dz+i+' €',0,0,130,i===10?'#8effa8':'#fff'));t.bond(1.15,120);FX.tic(i);await G.att(i===p?700:330)}await G.att(600);t.oter()},
    montre:async()=>{vide();for(let i=0;i<r;i++){const s=pc[i];n++;l.push(s);s.va({x:390-n*22,y:430-n*6,s:.9},160);lab.html(TO(dz+p+n+' €',0,0,74));FX.tic(p+n);await G.att(260)}await G.att(500)}};
},
moins(G){
  G.bg(FOND.pois('#8fc7ef','#a5d5f6',9,80)+FOND.collines(430,'#e6f4ff')+FOND.collines(600,'#fff'));let a,b;const z=Math.random();
  if(G.m===0||z<.15){a=entre(4,10);b=entre(1,Math.min(5,a-1))}else if(z<.38){a=entre(11,18);b=entre(Math.max(2,a-10),9)}else if(z<.5){a=nb(G.m);b=a%10===1?1:un([1,2])}else if(G.m===1||z<.75){a=nb(G.m,21);b=G.m===1?10:entre(1,Math.floor((a-1)/10))*10}else if(z<.84){a=entre(3,G.m===3?10:6)*10;b=entre(1,a/10-1)*10}else{a=entre(2,G.m===3?9:6)*10;b=entre(1,9)}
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
},
trou(G){
  G.bg(FOND.damier('#ff8a5c','#ff976d',110));let a,x,s,ty=un(G.m===0?['+','+','g']:['+','+','g','-']);
  if(G.m===3&&Math.random()<.35){a=entre(2,8)*10;x=Math.random()<.5?entre(2,9):entre(1,9-a/10)*10||10;ty=un(['+','g'])}
  else{const mx=G.m===0?10:G.m===1?Math.random()<.6?10:15:20;do{a=entre(1,10);x=entre(1,10)}while(a+x>mx||G.m>1&&a+x<9)}s=a+x;
  const cle=`<g class="pulse">${R(-70,-72,140,144,26,'#22143a')}${T('?',0,4,110,'#ffd21f')}</g>`,E=ty==='+'?[a,'+',0,'=',s]:ty==='g'?[0,'+',a,'=',s]:[s,'−',0,'=',a];let bo;
  G.sp(pancarte(920,210),500,240);[150,320,490,660,845].forEach((X,i)=>{if(E[i]===0)bo=G.sp(cle,X,240);else G.sp(T(E[i],0,4,i%2?90:118,i===1?ORANGE2:INK),X,240)});
  const its=rep(G,autour(x,3,{min:1,max:Math.max(20,x+12),plus:[ty==='-'?a:s,x===a?null:a]}),540,{w:190,h:124,z:84}),c=G.choix(its,x,{r:108,tag:v=>v===s?'tout':'erreur',gagne:async()=>{bo.html(R(-70,-72,140,144,26,'#2bb84f')+T(x,0,4,x>9?92:110,'#fff'));FX.cloche();await G.att(300)}});
  const mo=async()=>{if(s>20){await G.panneau(s,500,400);return}const l=[G.sp(pancarte(860,270),500,420)],P2=i=>[500+(i%10-4.5)*74,370+Math.floor(i/10)*78];for(let i=0;i<s;i++){const q=G.sp(i<a?bille(30):C(0,0,30,'#fff',INK,4),...P2(i));l.push(q);FX.tic(i);await G.att(i<a?70:20)}await G.att(400);for(let i=a;i<s;i++){l.push(G.sp(T(i-a+1,0,2,36),...P2(i)));FX.tic(i);await G.att(220)}l.push(G.sp(T(`${a} et ${x} font ${s}`,0,0,44),500,522));await G.att(1500);vide(l)};
  return{...c,dire:['trou'],// Les billes qu'on a, et les places vides à compter.
    indice:()=>s>20?G.montreQ(s):G.bulle(840,230,[...Array(s)].map((_,i)=>C((i%10-4.5)*74,(Math.floor(i/10)-(Math.ceil(s/10)-1)/2)*80,29,i<a?ORANGE:'#fff',INK,4)).join(''),3000),aide:mo,montre:async()=>{await mo();await c.montre()}};
},
papillon(G){
  G.bg(FOND.ciel('#a9e5f5','#c4eefa')+FOND.collines(560,'#6cc043'));
  const moitie=G.op==='moitie'||G.m>=2&&Math.random()<.45,n=G.m===0?entre(1,5):entre(3,10),tot=2*n,b=moitie?n:tot,X=500,Y=290;
  // Les points, par deux, comme sur un dé : la même place sur les deux ailes, en miroir.
  const pl=i=>{const rg=Math.ceil(n/2),l=Math.floor(i/2),seul=n%2&&i===n-1;return[165+(seul?0:i%2?32:-32),(l-(rg-1)/2)*52]};
  const aile=(d,c)=>`<g transform="scale(${d} 1)"><path d="M14 -20Q70 -190 220 -165Q320 -140 285 0Q320 130 215 160Q80 180 14 20Z" fill="${c}" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/></g>`;
  const pt=(d,i,c=ORANGE)=>{const[x,y]=pl(i);return G.sp(C(0,0,20,c,INK,4),X+d*x,Y+y)};
  G.sp(aile(-1,'#fff3c4')+aile(1,moitie?'#fff3c4':'#ffd9ee'),X,Y);
  G.sp(`<path d="M-8 -84Q-30 -150 -58 -160M8 -84Q30 -150 58 -160" stroke="${INK}" stroke-width="7" fill="none" stroke-linecap="round"/>`+E(0,0,24,96,'#8a4be0')+C(0,-88,28,'#a874f0')+oeil(-10,-92,6,0,1)+oeil(10,-92,6,0,1),X,Y);
  const caches=[];if(moitie)G.sp(pancarte(230,96,'#ffd21f')+T(tot+' en tout',0,4,46),X,Y+186);else for(let i=0;i<n;i++)pt(-1,i);
  for(const d of moitie?[-1,1]:[1])caches.push(G.sp(`<g class="pulse">${T('?',0,0,130,INK)}</g>`,X+d*165,Y));
  const op=autour(b,3,{min:1,max:22,plus:moitie?mele([tot,n+1,n-1]):mele([n,n,tot+2,tot-2,tot+1,tot-1])});if(!op.includes(b))op[0]=b;
  const its=rep(G,op,592,{w:180,h:110,z:78}),c=G.choix(its,b,{r:104,tag:v=>v===(moitie?tot:n)?'double oublié':'erreur'});
  // Les points de l'autre aile apparaissent un par un, et on continue de compter.
  const mo=async()=>{const l=[];caches.forEach(s=>s.set({o:0}));
    if(moitie){for(let i=0;i<n;i++)for(const d of [-1,1]){l.push(pt(d,i));FX.tic(i*2+(d>0));await G.att(130)}await G.att(300);for(const d of [-1,1])l.push(G.sp(TO(n,0,0,100,'#ffd21f'),X+d*385,Y));l.push(G.sp(TO(`${n} et ${n} font ${tot}`,0,0,54),X,120))}
    else{l.push(G.sp(TO(n,0,0,100),X-385,Y));FX.tic(2);await G.att(500);for(let i=0;i<n;i++){l.push(pt(1,i));const[x,y]=pl(i);l.push(G.sp(T(n+i+1,0,1,24,'#fff'),X+x,Y+y));FX.tic(n+i);await G.att(210)}l.push(G.sp(TO(`${n} et ${n} font ${tot}`,0,0,54,'#ffd21f'),X,120))}
    await G.att(1500);vide(l);caches.forEach(s=>s.set({o:1}))};
  return{...c,verbe:moitie?'Combien sur une aile ?':'Combien de points en tout ?',dire:[moitie?'papillon2':'papillon'],indice:async()=>{const l=[];caches.forEach(s=>s.set({o:0}));if(moitie)for(let i=0;i<2;i++)for(const d of [-1,1]){l.push(pt(d,i));FX.tic(i*2+(d>0));await G.att(330)}else for(let i=0;i<n;i++){l.push(pt(1,i));FX.tic(i);await G.att(150)}await G.att(1300);vide(l);caches.forEach(s=>s.set({o:1}))},aide:mo,montre:async()=>{await mo();await c.montre()}};
},
cles(G){
  G.bg(FOND.bandes('#5b6fd6','#6a7de0',110,45)+FOND.sol(430,'#8a5a34','#a87245'));
  const k=G.v===0?2:3,L=[];let g=0;while(L.length<k&&g++<300){const a=G.m===0?entre(1,5):G.m>1&&Math.random()<.35?entre(2,5)*10:entre(2,10);if(!L.includes(a))L.push(a)}
  // Un cadenas de trop, dès le début : le nombre d'une clé, ou un double presque juste. Il ne va avec aucune clé.
  const D=L.map(a=>2*a),pr=mele([L[0],D[0]+1,D[1]-1,D[1]+2]).find(x=>x>0&&!D.includes(x)),V=mele([...D,pr]),xs=pas(k+1,k===2?230:160,k===2?770:840);
  const cad=(v,ouvre,c='#ffd21f')=>`<path d="M-42 -30V-66A42 42 0 0 1 42 -66V${ouvre?-52:-30}" transform="${ouvre?'translate(0 -14)':''}" fill="none" stroke="${INK}" stroke-width="28" stroke-linecap="round"/><path d="M-42 -30V-66A42 42 0 0 1 42 -66V${ouvre?-52:-30}" transform="${ouvre?'translate(0 -14)':''}" fill="none" stroke="#cfd6e6" stroke-width="14" stroke-linecap="round"/>`+R(-80,-40,160,128,24,c)+T(v,0,28,80);
  const ca=V.map((v,i)=>({v,x:xs[i],y:250,sp:G.sp(cad(v),xs[i],250)}));
  const kx=pas(k,k===2?320:210,k===2?680:790),its=mele(L).map((a,i)=>({a,sp:G.sp(R(-84,-54,168,108,46,VIVES[i])+T(a,0,4,72,'#fff','stroke="'+INK+'" stroke-width="13" paint-order="stroke" stroke-linejoin="round"')+`<path d="M84 0H140M118 0V26M138 0V26" stroke="${INK}" stroke-width="24" stroke-linecap="round"/><path d="M84 0H140M118 0V26M138 0V26" stroke="${VIVES[i]}" stroke-width="11" stroke-linecap="round"/>`,kx[i]-20,560)}));let n=0;
  const cib=o=>ca.find(c=>c.v===2*o.a),pro=()=>its.find(o=>!o.ok);
  its.forEach(o=>G.glisse(o.sp,()=>ca.filter(c=>!c.ok).map(c=>({x:c.x,y:c.y+20,r:125,c})),({c})=>{if(c.v===2*o.a){c.ok=o.ok=true;o.sp.prise=null;o.sp.va({x:c.x-14,y:c.y+128,s:.62},180);c.sp.html(cad(c.v,true,'#8effa8'));c.sp.bond(1.12,220);FX.pose(++n*2);if(n===k){G.vif=false;FX.cloche();G.att(350).then(()=>G.juste({x:500,y:280}))}}else{o.sp.maison();G.faux(c.v===o.a?'double oublié':'erreur',c.sp)}}));
  // Pour la clé qui reste : son nombre deux fois, puis le total.
  const mo=async()=>{const o=pro();if(!o)return;const a=o.a,l=[G.sp(pancarte(780,250),500,395,.2)];l[0].va({s:1},180,'back');await G.att(200);
    if(a>10)l.push(G.quantite(a,330,365,{ordre:'du',u:17}),G.quantite(a,670,365,{ordre:'du',u:17}));else l.push(...G.tas(bille(22),a,320,365,{pas:50}),...G.tas(bille(22),a,680,365,{pas:50}));
    FX.tic(3);await G.att(800);l.push(G.sp(T(`${a} et ${a} font ${2*a}`,0,0,56),500,480));FX.tic(8);await G.att(1600);vide(l)};
  return{dire:['cles'],next:()=>{const o=pro();return o?{de:[o.sp.x,o.sp.y],a:[cib(o).x,cib(o).y+20],sp:o.sp}:null},indice:async()=>{const o=pro();if(o)await G.calcul(o.a,'+',o.a)},aide:mo,
    montre:async()=>{let o;while(o=pro()){const c=cib(o);o.ok=c.ok=true;o.sp.devant();FX.tic(4);await o.sp.va({x:c.x-14,y:c.y+128,s:.62},320);c.sp.html(cad(c.v,true,'#8effa8'));await G.att(200)}await G.att(500)}};
},
sachets(G){
  G.bg(FOND.pois('#9fe0c8','#aee6d1',20,120));const p=un(G.m===1?[2,5]:[2,3,4,5,10]),k=entre(2,Math.min(G.m===1?4:6,Math.floor((p===10?30:G.m===1?20:30)/p))),n=p*k,o=un([OBJ.pomme,OBJ.oeuf,OBJ.biscuit]);
  G.sp(pancarte(700,290),370,270);const t=G.tas(o,n,370,270,{pas:n<9?80:64,col:Math.min(n,10),s:n<9?1:.82});G.sp(R(-110,-130,220,260,24,'#ffd21f')+T(p,0,-58,110)+T('dans chaque',0,28,34)+T('paquet',0,70,34),862,270);
  const c=G.choix(rep(G,autour(k,3,{min:1,plus:[p,n-p<20?n-p:null]}),545),k,{r:98});
  const mo=async()=>{const l=[],pc=k<=3?k:Math.ceil(k/2),lg=Math.ceil(k/pc);for(let j=0;j<k;j++){const x=370+(j%pc-(pc-1)/2)*(680/pc),y=270+(Math.floor(j/pc)-(lg-1)/2)*142,co=p>5?5:p>3?3:p;for(let i=0;i<p;i++)t[j*p+i].va({x:x+(i%co-(Math.min(p,co)-1)/2)*40,y:y+(Math.floor(i/co)-(Math.ceil(p/co)-1)/2)*44,s:.6},300);await G.att(320);const z=G.sp(R(-680/pc/2+8,-64,680/pc-16,128,26,'none','#e8385a',7),x,y);l.push(z,G.sp(TO(j+1,0,0,58),x+680/pc/2-34,y-44));FX.tic(j*3);await G.att(260)}await G.att(1300)};let fait=false;
  return{...c,dire:['paquets'],// Un premier paquet est entouré.
    indice:async()=>{if(fait)return;const g=n<9?80:64,y=t[0].y,r=G.sp(R(t[0].x-g/2+3,y-g/2+1,p*g-6,g-2,24,'none','#e8385a',8),0,0);r.o=0;r.maj();r.va({o:1},250);FX.tic(3);await G.att(2100);r.oter()},aide:async()=>{if(!fait){fait=true;await mo()}else await G.att(900)},montre:async()=>{if(!fait){fait=true;await mo()}await c.montre()}};
},
volcan(G){
  {const[a_,b_,c_]=G.bs?.c||['#7a1f3d','#5e1530','#48102a'];G.bg(plein(a_)+FOND.collines(330,b_)+FOND.collines(560,c_))}
  const B=G.bs||{},N=B.N||8,p=1;let a;if(G.m===0)a=entre(1,2);else{const z=entre(G.m===3?6:G.m===2?3:2,Math.floor(maxi(G.m)/10))*10;a=z-entre(3,5)}
  const mt=G.couche();let i=0;const cam=new Sprite(G,'',0,0,1,0,mt);
  const pos=[...Array(N)].map((_,k)=>[500,395-k*165]);
  const visage=n=>grenouille+R(-44,30,88,58,18,'#fff',INK,5)+T(n,0,61,String(n).length>3?34:46);const he=G.sp('',500,535,.95,0,cam.dans);he.html(visage(B.suite?B.depart:a-1));
  // Volcan adulte : la question du saut est affichée en haut.
  const ques=B.suite?G.sp('',500,150,1,0,G.g):null;
  G.sp(OBJ.etoile,500,395-N*165,2.4,0,cam.dans);
  const lave=G.sp(`<path d="M${B0} 0${Array.from({length:30},()=>'q35 -34 70 0t70 0').join('')}V1500H${B0}Z" fill="#ff6a1f" stroke="${INK}" stroke-width="8"/><path d="M${B0} 46${Array.from({length:30},()=>'q35 -24 70 0t70 0').join('')}V1500H${B0}Z" fill="#ffb01f"/>`,0,640);
  let its=[],b;
  const etape=()=>{its.forEach(o=>o.sp.oter());its=[];b=B.suite?B.suite[i].b:a+i*p;const[x,y]=pos[i];if(ques){ques.html(pancarte(620,112,'#ffd21f')+T(B.suite[i].q,0,4,B.suite[i].q.length>17?52:66));ques.devant()}
    // La bonne pierre et un leurre de chaque côté.
    const le=B.suite?B.suite[i].le:autour(b,3,{min:0,plus:[b%10===0?b+9:b%10===9?b-9+0:null]}).filter(v=>v!==b).slice(0,G.v>=2?2:1);
    const pl=mele([b,...le]),xs=pl.length===2?[330,670]:[210,500,790];
    pl.forEach((v,k)=>{const s=G.sp(`<path d="M-104 -48Q0 -66 104 -48L92 34Q50 66 0 58Q-60 68 -92 34Z" fill="#ffd9a8" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>`+T(v,0,2,String(v).length>3?66:78),xs[k],y+(k%2)*10-6,.3,0,cam.dans);s.va({s:1},160,'back');s.w=74;s.v=v;s.tap=()=>saute(s);its.push({v,sp:s})})};
  let occ=false;
  const saute=async s=>{if(occ)return;if(s.v!==b){s.tap=null;s.va({o:.25},150);G.faux(tagInv(b)(s.v));return}occ=true;FX.saut();FX.tic(i*2);its.filter(o=>o.sp!==s).forEach(o=>o.sp.va({o:0},120));s.tap=null;he.devant();await he.va({x:s.x,y:s.y-90},190);he.html(visage(b));i++;
    if(i===N){G.vif=false;await cam.va({y:N*165-60},300);await he.va({x:500,y:440-N*165},260);G.juste({x:500,y:380});return}
    cam.va({y:i*165},260);etape();occ=false};
  etape();
  // Le toucher vise des coordonnées écran : on décale de la caméra.
  const nx=()=>{const o=its.find(o=>o.v===b);return o&&!occ?{x:o.sp.x,y:o.sp.y+cam.y,sp:o.sp}:null};
  return{rang:()=>i,verbe:'Grimpe : quel nombre après ?',dire:['grimpe'],tick(dt){const r=(G.tc||0)/G.tmax;lave.y=720-r*150+Math.sin(performance.now()/300)*6;lave.maj()},next:nx,indice:async()=>{if(!B.suite)await G.suite([b-2,b-1,'?'].filter(v=>v!==0&&v!==-1),'+1')},montre:async()=>{const o=its.find(o=>o.v===b);G.halo({x:o.sp.x,y:o.sp.y+cam.y},100);await G.att(600)}};
},
meteores(G){
  const B=G.bs||{},[c1,c2]=B.c||['#8a4be0','#c79bff'];G.bg(plein(B.f||'#1b2456')+FOND.pois(B.f||'#1b2456','#ffffff22',5,130)+FOND.collines(640,B.f2||'#3a2a6e'));
  const N=B.N||5,mode=B.mode||(G.m===0?'petit':G.m===1?'vingt':'diz');let i=0,fini=false,its=[],dern=0,nid=0;
  // La cible, et des calculs qui la font ou qui la ratent de peu.
  const Tg=B.Tg?B.Tg:mode==='petit'?entre(5,9):mode==='vingt'?un([10,10,11,12,13,14,15,16]):entre(3,8)*10+entre(1,8);
  const fait=t=>{const l=[];if(mode==='diz'){const d=Math.floor(t/10)*10,u=t%10;l.push(t-10+' + 10',t+10+' − 10',d+' + '+u);if(t>30)l.push(t-20+' + 20');if(u>1)l.push(t-1+' + 1')}
    else{for(let a=Math.max(1,t-9);a<=Math.min(9,t-1);a++)l.push(a+' + '+(t-a));if(mode==='petit')for(let a=t+1;a<=10;a++)l.push(a+' − '+(a-t))}return l};
  const bons=B.bons||fait(Tg),faux=B.faux||(mode==='diz'?[Tg+10,Tg-10,Tg+1,Tg-1]:[Tg+1,Tg-1,Tg+2,Tg-2]).filter(x=>x>1&&x<100).flatMap(fait).filter(e=>!bons.includes(e));
  const ge=G.sp(`<g class="flotte">${monstre(c1,c2)}${gueule(1)}${B.ch!=null?`<g transform="translate(0 -92) scale(.6)">${CHAPEAUX[B.ch][1]}</g>`:''}</g>`,150,200,.36);
  G.sp(pancarte(300,112)+T('= '+Tg,0,4,84),500,192);
  const vie=G.sp('',850,192),pv=()=>vie.html([...Array(N)].map((_,k)=>C((k-(N-1)/2)*44,0,16,k<i?'#8effa8':'#22143a',INK,5)).join(''));pv();
  // En niveau facile, les quantités sont dessinées sous le calcul.
  const carte=e=>{const t=e.length>9?38:e.length>7?44:52;if(G.v!==0)return R(-100,-44,200,88,30,'#fff')+T(e,0,4,t);const[a,o,c]=e.split(' ');const g=+a>10||+c>=10;return R(-104,-44,208,g?142:110,28,'#fff')+T(e,0,-10,46)+`<g transform="translate(0 ${g?54:+c&&o==='+'?38:36}) scale(${g?.95:1})">${aCompter(+a,o,+c,true)}</g>`};
  const X=[150,383,617,850];let F=3000,vit=110;
  const lance=()=>{const libres=X.filter(x=>!its.some(o=>o.x===x&&o.sp.y<430));if(!libres.length)return;const ok=!its.some(o=>o.ok)||Math.random()<.4,e=un((ok?bons:faux).filter(e=>!its.some(o=>o.e===e)));if(!e)return;
    const x=un(libres),sp=G.sp(`<path d="M-50 -40Q-30 -120 0 -150Q30 -120 50 -40Z" fill="#ff8a1f" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><path d="M-24 -44Q-12 -90 0 -108Q12 -90 24 -44Z" fill="#ffd21f"/>`+carte(e),x,318,.3);sp.va({s:1},160,'back');sp.w=96;
    const o={sp,x,e,ok,id:nid++};sp.tap=()=>touche(o);its.push(o)};
  const ote=o=>{its=its.filter(x=>x!==o);o.sp.tap=null};
  const touche=async o=>{if(fini)return;if(!o.ok){G.rate=o;ote(o);o.sp.va({o:.2,s:.8},200).then(()=>o.sp.oter());ge.bond(1.2,200);G.faux('erreur',o.sp);return}
    ote(o);i++;pv();FX.frappe();FX.tic(i*3);G.etoiles(o.sp.x,o.sp.y,7);o.sp.va({s:1.6,o:0},200).then(()=>o.sp.oter());
    if(i===N){fini=true;G.vif=false;its.forEach(x=>x.sp.va({o:0},200));FX.boum();await ge.va({y:-200,r:300,s:.1},600,'in');G.juste({x:500,y:300})}};
  lance();
  return{vus:()=>its.filter(o=>o.ok).map(o=>o.e),verbe:'Touche ce qui fait '+Tg+' !',dire:['meteores','n'+Tg],tick(dt){if(fini)return;F=Math.min(5200,Math.max(2400,(G.tmax||9000)*.3));vit=290/(F/1000);dern+=dt*1000;if(dern>F/3.2&&its.length<4){dern=0;lance()}
    for(const o of [...its]){o.sp.y+=vit*dt;o.sp.maj();if(o.sp.y>612){ote(o);o.sp.va({o:0,s:.6},180).then(()=>o.sp.oter())}}},
    next:()=>{const o=its.find(o=>o.ok&&o.sp.y>330);return fini||!o?null:{x:o.sp.x,y:o.sp.y,sp:o.sp}},indice:async()=>{const m=/^(\d+) ([+−]) (\d+)$/.exec(G.rate?.e||'');if(m)await G.calcul(+m[1],m[2],+m[3])},montre:async()=>{const o=its.find(o=>o.ok);if(o)G.halo(o.sp,110);await G.att(500)}};
},
geant(G){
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
    else if(type==='double'||type==='miroir'){let a;do a=G.m===0?entre(1,5):entre(2,9);while(2*a===prec);b=2*a;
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
    else if(type==='moitie'){b=entre(2,9);q.push(G.sp([...Array(2*b)].map((_,k)=>`<g transform="translate(${(k%b-(b-1)/2)*38} ${k<b?-18:18})">${bille(13)}</g>`).join(''),500,452));q.push(G.sp(TO('La moitié de '+2*b+' ?',0,0,42),500,330));voix=['moitiede'+2*b];op=autour(b,3,{min:1,max:18,plus:[2*b]})}
    else if(type==='manque'){const a=entre(2,8);b=entre(1,9);q.push(G.sp(T(a+' + ? = '+(a+b),0,4,92),500,430));op=autour(b,3,{min:1,plus:[a+b+a<=20?null:null]})}
    else{if(G.m===0){b=entre(3,9);const l=G.tas(OBJ.pomme,b,500,430,{pas:70,s:.9});q.push(...l);op=autour(b,3,{min:1});vu=()=>l.compte();ind=()=>l.repere()}else{do b=nb(G.m);while(b%10===0);const z=G.quantite(b,500,425,{u:16.5});q.push(z);op=autour(b,3);vu=()=>z.compte();ind=()=>z.repere()}}
    sol=vu;if(i>0&&voix.length)dire(...voix);its=op.map((v,k)=>{const Lb=String(lab?lab(v):v),lg=op.some(x=>String(lab?lab(x):x).length>4);const s=G.sp(R(-124,-46,248,92,30,'#fff')+(lg?'':`<g transform="translate(-66 10) scale(.72)">${tarte}</g>`)+(img?`<g transform="translate(46 0)">${img(v)}</g>`:T(Lb,lg?0:46,4,lg?40:Lb.length>2?50:72)),(op.length===2?355:210)+k*290,588,.3);s.va({s:1},180,'back');s.w=84;s.tap=()=>lance(v,s);return{v,sp:s}})};
  const lance=async(v,s)=>{if(occ)return;if(v!==b){s.tap=null;s.va({o:.25},150);tete(1);G.faux(tagInv(b)(v),ge);return}occ=true;FX.whoosh();const t=G.sp(tarte,s.x,s.y,1.1);await t.va({x:500,y:230,s:1.7,r:340},260);FX.frappe();t.oter();i++;pv();G.etoiles(500,240,8);const sp=G.sp(`<path d="M-70 -20Q-90 -80 -30 -70Q0 -110 40 -72Q96 -76 76 -14Q96 40 40 46Q0 80 -36 46Q-96 40 -70 -20Z" fill="#fff" stroke="${INK}" stroke-width="6"/>`,500,230,1);sp.va({y:300,o:0},700,'in');await ge.bond(1.15,200);
    if(i===N){G.vif=false;FX.boum();await ge.va({y:-300,r:400,s:.2},600,'in');G.juste({x:500,y:250});return}ask();occ=false};
  ask();
  return{verbe:B.verbe||'Lance les tartes !',get dire(){return i?voix:['geant',...voix]},tick(){const r=(G.tc||0)/G.tmax;const z=.9+r*.25;if(!occ)ge.set({s:z})},next:()=>{const o=its.find(o=>o.v===b);return occ||!o?null:{x:o.sp.x,y:o.sp.y,sp:o.sp}},indice:async()=>{if(ind)await ind()},aide:async()=>{if(sol)await sol()},montre:async()=>{if(sol)await sol();const o=its.find(o=>o.v===b);G.halo(o.sp,92);await G.att(500)}};
},
...Object.fromEntries([['eclair','+'],['eclairmoins','−'],['doubleclair','x2']].map(([id,op])=>[id,function(G){
  const D=op==='x2',P=D||op==='+';G.bg(D?FOND.rayons('#ff7ab8','#ff8dc3',500,240):P?FOND.rayons('#ffb01f','#ffc341',500,240):FOND.rayons('#5fc9f8','#7fd6fb',500,240));const N=G.seul?1:G.demo?2:Math.min(D&&G.m===0?5:6,[4,5,5,6][G.v]),L=[];let g=0;
  while(L.length<N&&g++<400){let a,b;
    if(D)a=b=G.m===0?entre(1,5):G.m>1&&Math.random()<.35?entre(2,5)*10:Math.random()<.75?entre(3,10):entre(1,10);
    else if(P){
      if(G.m===0){a=entre(1,9);b=entre(1,10-a)}
      else if(G.m===1){const r=Math.random();if(r<.55){a=entre(1,9);b=entre(1,10-a)}else if(r<.8){a=b=entre(3,9)}else{a=10;b=entre(1,9);if(Math.random()<.5)[a,b]=[b,a]}}
      else{a=entre(2,9);b=entre(2,9);if(a+b<8&&Math.random()<.7)continue}
    }else{
      // a − b : dans 10 d'abord, puis sans changer de dizaine (15 − 3) et les moitiés (12 − 6), puis toutes les tables à l'envers (13 − 5).
      if(G.m===0){a=entre(2,10);b=entre(1,a-1)}
      else if(G.m===1){const r=Math.random();if(r<.55){a=entre(3,10);b=entre(1,a-1)}else if(r<.8){b=entre(1,8);a=10+entre(b,9)}else{b=entre(3,9);a=2*b}}
      else{b=entre(2,9);a=b+entre(2,9);if(a<9&&Math.random()<.7)continue}
    }
    if(!L.some(q=>q[0]===a&&q[1]===b||P&&q[0]===b&&q[1]===a))L.push([a,b])}
  const calc=(a,b)=>P?a+b:a-b;
  const carte=G.sp('',500,235),pts=G.sp('',500,395),its=[280,500,720].map(x=>({v:0,ok:false,sp:G.sp('',x,545)}));let i=-1,bon=0;
  const points=()=>N>1&&pts.html(L.map((_,j)=>C((j-(N-1)/2)*46,0,13,j<i?'#2bb84f':j===i?'#fff':'#22143a40',INK,4)).join(''));
  // Les pièges habituels : un de trop ou de moins, les deux chiffres collés (6 + 3 = 63), ou + à la place de −.
  const piege=(a,b)=>P?(a<10&&b<10?a*10+b:null):a+b;
  const pose=()=>{i++;points();if(i>=N){its.forEach(o=>o.sp.tap=null);G.juste(carte);return}
    const[a,b]=L[i];bon=calc(a,b);carte.html(pancarte(600,210)+T(a,-165,6,140)+T(D?'+':op,0,2,104,P?ORANGE2:'#e8385a')+T(b,165,6,140));carte.set({s:.7});carte.va({s:1},150,'back');
    const pr=mele((a>10&&D?[bon-10,bon+10,a]:[bon-1,bon+1,bon-2,bon+2]).filter(x=>x>=(P?1:0))).slice(0,2),pg=piege(a,b);if(G.m&&pg!=null&&pg!==bon&&!pr.includes(pg)&&Math.random()<.3)pr[1]=pg;const o=mele([bon,...pr]);
    its.forEach((it,k)=>{it.v=o[k];it.ok=true;it.sp.html(R(-92,-58,184,116,30,'#fff')+T(o[k],0,4,84));it.sp.set({o:1,s:.8});it.sp.va({s:1},140,'back')})};
  its.forEach(it=>{it.sp.w=100;it.sp.tap=()=>{if(!it.ok||i>=N)return;const[a,b]=L[i];if(it.v===bon){FX.pose(i);it.sp.bond(1.15,120);pose()}else{it.ok=false;it.sp.va({o:.28},200);G.faux(it.v===piege(a,b)?(P?'chiffres collés':'plus pour moins'):'erreur',it.sp)}}});
  G.att(G.demo?500:250).then(pose);
  // Après une erreur : les quantités en billes, rangées par 5, puis le résultat. Pour −, les billes enlevées pâlissent.
  const aide=async()=>{if(i<0||i>=N)return;const[a,b]=L[i],l=[G.sp(pancarte(820,196),500,392)];
    if(a>10&&D){l.push(G.quantite(a,300,412,{ordre:'du',u:14}),G.quantite(b,700,412,{ordre:'du',u:14}));FX.tic(2);await G.att(900)}
    else if(P){l.push(...G.tas(bille(22),a,300,420,{pas:50}),...G.tas(bille(22),b,700,420,{pas:50}));FX.tic(2);await G.att(900)}
    else{const t=G.tas(bille(a>10?17:22),a,500,420,{pas:a>10?40:50,col:10});l.push(...t);await G.att(600);for(let k=0;k<b;k++){t[a-1-k].va({o:.22},120);FX.tic(k);await G.att(110)}await G.att(300)}
    l.push(G.sp(T(P?`${a} et ${b} font ${a+b}`:`${a} moins ${b} font ${a-b}`,0,0,44),500,330));await G.att(1500);vide(l)};
  const b=()=>its.find(o=>o.v===bon&&o.ok)?.sp;
  return{dire:['eclair'],g:N,...(N===1?{t:4}:{}),next:()=>{const s=i>=0&&i<N&&b();return s?{x:s.x,y:s.y,sp:s}:null},indice:()=>{const[a,b]=L[i];return G.calcul(a,P?'+':'−',b)},aide,montre:async()=>{const s=b();if(s){G.halo(s,100);await G.att(900)}}};
}])),
};
// Temps de repère d'origine de ces jeux (voir BE dans moteur.js).
const BE_SURVIE={monnaie:5.5,bulles:4,dixplus:4.5,biscuits:2,cachette:2.2,bus:1.8,rendu:4.2,eclair:1.9,eclairmoins:2};
