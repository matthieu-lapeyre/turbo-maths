// Mini-jeux où l'on pose soi-même les signes + − < = >, et leur boss. Chargé après adultes.js : le numéro des autres jeux (leur musique) ne change pas.
// Deux règles : plusieurs signes à poser avant de valider, pour ne pas gagner en touchant au hasard ; et l'indice montre ce que veut dire un signe, jamais lequel mettre.
{
const CS={'+':'#8effa8','−':'#ffb3b3','=':'#ffd21f','<':'#9fdcff','>':'#9fdcff'};
const op=(a,s,b)=>s==='+'?a+b:a-b,comp=(a,b)=>a<b?'<':a>b?'>':'=';
// Les signes sont tracés, pas écrits : dans la police du jeu, + et − sont petits et trop bas.
const TR={'+':'M-1 0H1M0 -1V1','−':'M-1 0H1','=':'M-1 -.5H1M-1 .5H1','<':'M.8 -.9L-.8 0L.8 .9','>':'M-.8 -.9L.8 0L-.8 .9'};
const trace=(s,z,c=INK)=>`<path d="${TR[s]}" transform="scale(${z*.33})" stroke="${c}" stroke-width=".52" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;
const tuile=(s,w=120,h=w,z=w*.8)=>R(-w/2,-h/2,w,h,w*.22,CS[s])+trace(s,z);
const trou=(w=100)=>`<rect x="${-w/2}" y="${-w/2}" width="${w}" height="${w}" rx="${w*.22}" fill="#fff" stroke="${INK}" stroke-width="6" stroke-dasharray="15 10"/>`;
// Le signe est la gueule d'un crocodile : elle s'ouvre vers le plus grand, et reste droite quand c'est pareil.
const croc=s=>{
  const m=(d,t)=>`<path d="${d}" stroke="${INK}" stroke-width="32" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="${d}" stroke="#37b34a" stroke-width="20" stroke-linecap="round" stroke-linejoin="round" fill="none"/>${t}`,
    dent=(x,y,k)=>`<path d="M${x-7} ${y}L${x} ${y+13*k}L${x+7} ${y}Z" fill="#fff" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`,oe=(x,y)=>C(x,y,10,'#fff',INK,4)+C(x+2,y,3,INK,INK,1);
  if(s==='=')return m('M-38 -21H38',oe(-24,-38))+m('M-38 21H38','')+[-14,8,30].map(x=>dent(x,-10,.7)).join('');
  return`<g transform="scale(${s==='<'?1:-1} 1)">${m('M40 -38L-38 0L40 38',[-2,20,40].map(x=>dent(x,-(x+38)*.487+13,1)+dent(x,(x+38)*.487-13,-1)).join('')+oe(-12,-32))}</g>`};
const billes=(n,co=ORANGE,p=30,r=12)=>[...Array(n)].map((_,i)=>C((i%5-(Math.min(n,5)-1)/2)*p,(Math.floor(i/5)-(Math.ceil(n/5)-1)/2)*p,r,co,INK,3)).join('');
const bouton=G=>{const s=G.sp(R(-150,-44,300,88,42,'#2bb84f')+T('C’est bon !',-22,4,42,'#fff','class="cri"')+`<path d="M94 2L108 18L132 -16" stroke="#fff" stroke-width="11" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,500,585);s.w=60;return s};
// Ce que veulent dire + et − : des billes arrivent, des billes partent.
const sensPM=G=>G.bulle(800,300,`<path d="M0 -110V110" stroke="${INK}" stroke-width="5" opacity=".25"/><g transform="translate(-195 -62)">${tuile('+',96)}</g><g transform="translate(-195 62)">${aCompter(4,'+',2)}</g><g transform="translate(195 -62)">${tuile('−',96)}</g><g transform="translate(195 62)">${aCompter(6,'−',2)}</g>`,3200);
const sensCroc=G=>G.bulle(860,300,`<path d="M20 -110V110" stroke="${INK}" stroke-width="5" opacity=".25"/><g transform="translate(-350 0)">${billes(2)}</g><g transform="translate(-235 0)">${croc('<')}</g><g transform="translate(-85 0)">${billes(9)}</g><g transform="translate(100 0)">${billes(4)}</g><g transform="translate(218 0)">${croc("=")}</g><g transform="translate(336 0)">${billes(4)}</g>`,3200);
// « = » : la même quantité des deux côtés.
const sensEgal=G=>G.bulle(660,240,`<g transform="translate(-190 0) scale(1.7)">${aCompter(3,'+',2,true)}</g>${tuile('=',96)}<g transform="translate(190 0)">${billes(5)}</g>`,3000);
// Trois signes ou plus à régler, puis « C'est bon ! ». cases : {sp, s (posé), ok(), corrige()}.
const valide=(G,cases,tag,apres)=>{let occ=false,tremble=false;const b=bouton(G),
    // Une secousse à la fois : des touchers répétés décaleraient le bouton.
    non=async()=>{if(!tremble){tremble=true;await b.non();tremble=false}},maj=()=>b.set({o:cases.every(c=>c.s)?1:.45});maj();
  b.tap=async()=>{if(occ)return;const v=cases.filter(c=>!c.s);if(v.length){if(!tremble){non();v.forEach(c=>c.sp.bond(1.2,240))}return}
    if(cases.every(c=>c.ok())){occ=true;G.vif=false;for(const[i,c]of cases.entries()){c.sp.bond(1.25,200);FX.tic(4+i*3);await G.att(130)}FX.cloche();await apres?.();await G.att(200);G.juste({x:500,y:350})}
    else{non();G.faux(tag())}};
  return{b,maj}};
// Nombres d'un calcul a ± k, selon la taille. Le résultat est toujours juste et reste sous la limite.
const paire=(G,s)=>{const mx=G.m===0?10:G.m===1?20:Math.min(maxi(G.m),99);let a,k,n=0;
  do{if(G.m<2){a=entre(G.m?6:2,mx);k=entre(1,G.m?9:5)}else{a=entre(12,mx);k=Math.random()<.5?entre(1,3)*10:entre(2,9)}n++}
  while(n<400&&(op(a,s,k)<1||op(a,s,k)>mx||a===k||G.m===1&&Math.max(a,op(a,s,k))<11||G.m>1&&k<10&&G.m<3&&(s==='+'?a%10+k>9:a%10<k)));return[a,k]};
// Deux nombres à comparer dont la réponse est s.
const duel=(G,s)=>{const mx=maxi(G.m);let a,b;if(G.m===0){a=entre(1,10);do b=entre(1,10);while(b===a)}else{a=nb(G.m);b=un([inv(a),a+10-entre(3,9),a-10+entre(3,9),nb(G.m)].filter(x=>x>9&&x<=mx&&x!==a).concat(a>20?a-10:a+10>mx?a-1:a+10))}
  if(s==='=')return[a,a];return(a<b)===(s==='<')?[a,b]:[b,a]};
const deux=n=>{const d=Math.floor(n/10)*10;return n<11?null:n%10?un([`${d} + ${n%10}`,`${n%10} + ${d}`]):`${n-10} + 10`};

const L=[
{id:'avantapres',n:'Avant, après',v:'Plus ou moins ?',fam:'calcul',but:'Choisir + quand on ajoute, − quand on enlève',plus:true,c:'#ffd6a0',m:[0,1,2,3],t:11,f(G){
  G.bg(FOND.bandes('#ffd6a0','#ffcd8c',90,0));
  const ss=mele(['+','−',un(['+','−'])]),ob=mele([OBJ.pomme,OBJ.poussin,OBJ.etoile,OBJ.biscuit]),xs=[185,500,815];
  // En haut ce qu'il y avait, en bas ce qu'il y a après, dessinés à la même taille (g : plus de 10).
  const dess=(n,o,x,y,g)=>{if(G.m<2){const c=g?10:5,p=g?24:42,l=Math.ceil(n/c);G.sp([...Array(n)].map((_,i)=>`<g transform="translate(${((i%c)-(Math.min(n,c)-1)/2)*p} ${(Math.floor(i/c)-(l-1)/2)*46}) scale(${g?.38:.62})">${o}</g>`).join(''),x,y)}else G.cadre(G.quantite(n,x,y,{ordre:'du'}),230,94,1)};
  const cases=ss.map((s,i)=>{const[a,k]=paire(G,s),r=op(a,s,k),x=xs[i],z=G.m?43:58;
    G.sp(R(-146,-215,292,430,30,'#fff7e3'),x,318);G.sp(R(-128,-60,256,120,18,'#fff',INK,4),x,178);G.sp(R(-128,-60,256,120,18,'#fff',INK,4),x,342);
    G.sp(`<path d="M0 -20V12M-16 0L0 18L16 0" stroke="#e8385a" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,x,260);
    const g=Math.max(a,r)>10;dess(a,ob[i],x,178,g);dess(r,ob[i],x,342,g);const y=468;G.sp(T(a,-115,2,z)+T(k,8,2,z)+`<g transform="translate(54 0)">${trace('=',z*.55)}</g>`+T(r,102,2,z),x,y);
    const sp=G.sp(trou(58),x-51,y);sp.w=52;const c={sp,s:'',a,k,r,x,ok:()=>c.s===s,bon:s};
    c.met=v=>{c.s=v;sp.html(tuile(v,60,60,56));sp.bond(1.15,140)};sp.tap=()=>{FX.clic();c.met(c.s==='+'?'−':'+');V.maj()};return c});
  const V=valide(G,cases,()=>'plus et moins');
  return{b:G.m>1?6.5:5.5,dire:['signe'],indice:()=>sensPM(G),aide:()=>sensPM(G),next:()=>{const c=cases.find(c=>!c.ok()),s=c?c.sp:V.b;return{x:s.x,y:s.y,sp:s}},
    montre:async()=>{for(const c of cases)if(!c.ok()){const h=G.sp(`<rect x="-152" y="-221" width="304" height="442" rx="34" fill="none" stroke="#2bb84f" stroke-width="14"/>`,c.x,318);c.met(c.bon);FX.tic(5);const t=G.sp(TO(c.bon==='+'?'Il y en a plus !':'Il y en a moins !',0,0,36,CS[c.bon]),c.x,262);await G.att(1700);h.oter();t.oter()}await G.att(300)}};
}},
{id:'crocos',n:'Les crocodiles',v:'Tourne les crocos !',fam:'nombres',but:'Poser <, = ou > entre deux nombres',c:'#8fd8c0',m:[0,1,2,3],t:12,f(G){
  G.bg(FOND.bandes('#7fe0c3','#6cd6b7',160,20));
  let ss;do ss=[0,1,2].map(()=>un(['<','<','>','>','=']));while(new Set(ss).size<2);
  const ys=[163,298,433],carte=(v,t,x,y)=>{const s=G.sp(R(-155,-58,310,116,26,'#fff7e3')+(G.m===0&&t===''+v?T(v,-96,4,84)+`<g transform="translate(48 0)">${billes(v,ORANGE,34,14)}</g>`:T(t,0,4,t.length>4?66:88)),x,y);return s};
  const cases=ss.map((s,i)=>{const[a,b]=duel(G,s),y=ys[i];let ta=''+a,tb=''+b;
    // Parfois un calcul à la place d'un nombre : c'est le seul moyen d'avoir « pareil » sans deux écritures identiques.
    if(G.m&&(s==='='||G.v>0&&Math.random()<.35)){const t=s==='='||Math.random()<.5;if(Math.random()<.5)ta=t?deux(a)||ta:ta;else tb=t?deux(b)||tb:tb}
    else if(!G.m&&G.v>0&&s==='='&&a>1){const k=entre(1,a-1);tb=`${k} + ${a-k}`}
    const f=G.sp(R(-460,-66,920,132,34,'#ffffff55','none',0),500,y);carte(a,ta,235,y);carte(b,tb,765,y);
    const sp=G.sp('',500,y),c={sp,s:'',a,b,y,f,bon:s,ok:()=>c.s===s};sp.w=66;
    const des=()=>sp.html(R(-66,-60,132,120,30,c.s?'#fff':'#22143a')+(c.s?croc(c.s):`<g class="pulse">${T('?',0,4,86,'#ffd21f')}</g>`));des();
    c.met=v=>{c.s=v;des();sp.bond(1.12,140)};c.suiv={'':'<','<':'=','=':'>','>':'<'};sp.tap=()=>{FX.clic();c.met(c.suiv[c.s]);V.maj()};return c});
  const V=valide(G,cases,()=>cases.some(c=>!c.ok()&&c.s!=='='&&c.bon!=='=')?'signe inversé':'erreur');
  return{b:7,dire:['signe'],indice:()=>sensCroc(G),aide:()=>sensCroc(G),next:()=>{const c=cases.find(c=>!c.ok()),s=c?c.sp:V.b;return{x:s.x,y:s.y,sp:s,vite:true}},
    montre:async()=>{const F=cases.filter(c=>!c.ok());for(const[i,c]of F.entries()){c.f.html(R(-460,-66,920,132,34,'#8effa8'));if(!i&&G.m)await G.barresSous([{v:c.a,x:235},{v:c.b,x:765}],c.y<350?c.y+165:c.y-165,140,300);c.met(c.bon);FX.tic(5+i);await G.att(1000)}await G.att(300)}};
}},
{id:'repare',n:'Le calcul cassé',v:'Remets les signes !',fam:'calcul',but:'Remettre +, − et = à leur place',plus:true,c:'#b9c7ff',m:[0,1,2,3],t:13,f(G){
  G.bg(FOND.pois('#b9c7ff','#a9b9fb',16,90));
  // m0 : un calcul. Ensuite deux, dont un qui commence par le résultat : 3 = 5 − 2.
  const N=G.m?2:1,ys=N>1?[178,328]:[250],vrai=(l,s,t)=>!!s&&!!t&&(s==='='?t!=='='&&l[0]===op(l[1],t,l[2]):t==='='&&op(l[0],s,l[1])===l[2]);
  const cases=[],rangs=ys.map((y,i)=>{const s=un(['+','−']),[a,k]=paire(G,s),r=op(a,s,k),l=i===1&&Math.random()<.6?[r,a,k]:[a,k,r];
    // Un bon choix parmi neuf, parfois deux : 8 − 5 = 3 et 8 = 5 + 3 sont justes tous les deux.
    G.sp(pancarte(860,N>1?134:180),500,y);const z=N>1?84:120;l.forEach((v,j)=>G.sp(T(v,0,4,z),500+(j-1)*300,y));
    const rg={l,y,juste:()=>vrai(l,rg.c[0].s,rg.c[1].s)};rg.sol=['+','−','='].flatMap(s=>['+','−','='].map(t=>[s,t])).filter(([s,t])=>vrai(l,s,t));
    rg.c=[-150,150].map(dx=>{const w=N>1?96:112,sp=G.sp(trou(w),500+dx,y);sp.w=56;const c={sp,s:'',ok:()=>rg.juste(),met:v=>{c.s=v;sp.html(v?tuile(v,w):trou(w));sp.bond(1.12,140)}};sp.tap=()=>{if(c.s){FX.retire();c.met('');V.maj()}};cases.push(c);return c});return rg});
  const V=valide(G,cases,()=>{const r=rangs.find(r=>!r.juste()),[s,t]=r.c.map(c=>c.s);return(s==='=')===(t==='=')?'signe = mal placé':'plus et moins'});
  const pose=(c,v)=>{c.met(v);FX.pose(cases.indexOf(c)*3);V.maj()};
  // On glisse un signe sur une case, ou on le touche : il va dans la première case vide.
  const its=['+','−','='].map((v,i)=>{const sp=G.sp(tuile(v,120,104,96),320+i*180,N>1?467:432);G.glisse(sp,()=>cases.map(c=>({x:c.sp.x,y:c.sp.y,r:95,c})),k=>{pose(k.c,v);sp.maison()});const lache=sp.lache,prend=sp.prise,x0=sp.x,y0=sp.y;
    // Repris pendant qu'il revient à sa place : on arrête ce retour, sinon il échappe au doigt.
    sp.prise=(x,y)=>{G.tw=G.tw.filter(t=>t.sp!==sp||(t.fin(),false));sp.set({x:x0,y:y0,s:1});prend(x,y)};
    sp.lache=(x,y,tape)=>{if(!tape)return lache(x,y,false);sp.maison();const c=cases.find(c=>!c.s);if(c)pose(c,v);else V.b.bond(1.1,200)};return{v,sp}});
  // L'indice reprend le calcul que l'enfant vient d'écrire, sans son résultat : il voit lui-même que ça ne va pas.
  const ind=()=>{const r=rangs.find(r=>!r.juste());if(!r)return sensPM(G);const[s,t]=r.c.map(c=>c.s),[a,b,c]=r.l;if((s==='=')===(t==='='))return sensEgal(G);const[x,o,y]=s==='='?[b,t,c]:[a,s,b];return o==='−'&&y>=x?sensPM(G):G.calcul(x,o,y)};
  return{b:N>1?8:4.5,dire:['signe'],indice:ind,aide:()=>sensPM(G),
    next:()=>{for(const r of rangs){if(r.juste())continue;const f=r.c.find((c,j)=>c.s&&!r.sol.some(q=>q[j]===c.s&&(j===0||q[0]===r.c[0].s)));if(f)return{x:f.sp.x,y:f.sp.y,sp:f.sp};const j=r.c.findIndex(c=>!c.s),q=r.sol.find(q=>j===0||q[0]===r.c[0].s)||r.sol[0],k=its.find(i=>i.v===q[j]).sp;return{de:[k.x,k.y],a:[r.c[j].sp.x,r.c[j].sp.y],sp:k}}return{x:V.b.x,y:V.b.y,sp:V.b}},
    montre:async()=>{for(const r of rangs)if(!r.juste()){r.c.forEach((c,j)=>c.met(r.sol[0][j]));G.sp(`<rect x="-437" y="${N>1?-74:-97}" width="874" height="${N>1?148:194}" rx="32" fill="none" stroke="#2bb84f" stroke-width="14"/>`,500,r.y);FX.tic(6);await G.att(900);const[s,t]=r.sol[0],[a,b,c]=r.l;await(s==='='?G.calcul(b,t,c):G.calcul(a,s,b))}await G.att(600)}};
}},
];
const BOSS={id:'voleur',n:'Le voleur de signes',v:'Rends les signes !',boss:true,fam:'calcul',but:'Retrouver le signe qui manque : +, −, <, = ou >',c:'#2a3f7a',m:[0,1,2,3],t:22,f(G){
  const B=G.bs||{},[c1,c2]=B.c||['#2fa38f','#b0efe2'];G.bg(FOND.rayons(B.f||'#2a3f7a',B.f2||'#33498a',500,200));
  // Les cinq signes passent, dans le désordre ; les cinq restent proposés à chaque question.
  const N=B.N||(G.v===0?5:6),tous=['+','−','<','=','>'],suite=mele([...tous,...mele(tous).slice(0,Math.max(0,N-5))]);let i=0,q=null,occ=false,l=[],mur=null;
  const coiffe=B.ch!=null?`<g transform="translate(0 -92) scale(.6)">${CHAPEAUX[B.ch][1]}</g>`:'';
  // Le voleur porte un masque et un sac plein de signes.
  const ge=G.sp(`<g class="flotte"><g transform="translate(150 60) rotate(12)"><path d="M-40 -70Q0 -48 40 -70L26 -46Q100 10 74 84Q0 118 -74 84Q-100 10 -26 -46Z" fill="#c9883f" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>${[['+',-32,18],['=',26,58],['<',24,2]].map(([v,x,y])=>`<g transform="translate(${x} ${y})">${trace(v,48,'#fff')}</g>`).join('')}</g>${monstre(c1,c2)}<path d="M-104 -84Q0 -112 104 -84V-22Q50 -4 0 -34Q-50 -4 -104 -22Z" fill="${INK}"/>${oeil(-42,-54,24,5,5)}${oeil(42,-54,24,-5,5)}${gueule(.6)}${coiffe}</g>`,500,228,.72);
  const vie=G.sp('',500,112),pv=()=>vie.html(R(-210,-14,420,28,14,'#22143a',INK,5)+`<rect x="-204" y="-8" width="${408*(N-i)/N}" height="16" rx="8" fill="#ff5f8f"/>`);pv();
  const pose=()=>{l.forEach(s=>s.oter());const s=suite[i];let p;
    if(s==='+'||s==='−'){const[a,k]=paire(G,s),r=op(a,s,k);p=Math.random()<.3?[r,'=',a,0,k]:[a,0,k,'=',r];q={s,a,k,r}}
    // Comparer deux nombres, ou un calcul et un nombre.
    else if(Math.random()<.45||s==='='){let a,k,o,r,c,n=0;const mx=G.m===0?10:G.m===1?20:Math.min(maxi(G.m),99);do{o=un(['+','−']);[a,k]=paire(G,o);r=op(a,o,k);c=s==='='?r:s==='<'?r+entre(1,3):r-entre(1,3);n++}while((c<1||c>mx)&&n<200);p=[a,o,k,0,c];q={s,a,k,o,r,c}}
    else{const[a,b]=duel(G,s);p=[a,0,b];q={s,a,b}}
    const g=p.length>3,z=g?86:120,W=p.map(v=>v===0?120:typeof v==='number'?String(v).length*z*.62+20:70),T0=W.reduce((a,b)=>a+b,0);l=[G.sp(pancarte(Math.max(520,T0+90),156),500,408,.6)];l[0].va({s:1},180,'back');let x=500-T0/2;
    p.forEach((v,j)=>{const X=x+W[j]/2;x+=W[j];if(v===0){mur=G.sp(trou(100),X,408);l.push(mur)}else l.push(G.sp(typeof v==='string'?trace(v,z*.75):T(v,0,4,z),X,408))})};
  const its=tous.map((v,k)=>{const sp=G.sp(tuile(v,146,118,104),164+k*168,575);sp.w=72;sp.tap=()=>lance(v,sp);return{v,sp}});
  const lance=async(v,s)=>{if(occ)return;if(v!==q.s){G.faux('<>'.includes(v)&&'<>'.includes(q.s)?'signe inversé':'+−'.includes(v)&&'+−'.includes(q.s)?'plus et moins':'erreur',s);return}
    occ=true;FX.whoosh();const t=G.sp(tuile(v,146,118,104),s.x,s.y);await t.va({x:mur.x,y:mur.y,s:.72},220);mur.html(tuile(v,100));t.oter();FX.frappe();FX.tic(i*3);i++;pv();G.etoiles(mur.x,408,7);ge.bond(1.15,220);await G.att(G.facile?750:320);
    if(i===N){G.vif=false;FX.boum();await ge.va({y:-300,r:400,s:.2},600,'in');G.juste({x:500,y:250});return}pose();occ=false};
  pose();
  const mq=()=>q.b!=null?G.barresSous([{v:q.a,x:250},{v:q.b,x:750}],408,190,360):null;
  return{q:()=>q,dire:['signe'],next:()=>{if(occ)return null;const s=its.find(o=>o.v===q.s).sp;return{x:s.x,y:s.y,sp:s}},
    indice:()=>q.b!=null?sensCroc(G):q.o?G.calcul(q.a,q.o,q.k):sensPM(G),aide:()=>sensPM(G),
    montre:async()=>{const h=G.facile?mq():null;if(h)await h;else if(G.facile)await G.calcul(q.a,q.o||q.s,q.k);mur.html(tuile(q.s,100));mur.bond(1.3,240);G.halo(mur,78);FX.tic(6);await G.att(900)}};
}};
[...L,BOSS].forEach((j,k)=>{j.i=JEUX.length+k});L.forEach(j=>GESTES[j.id]=1);
JEUX.splice(JEUX.findIndex(j=>j.boss),0,...L);JEUX.splice(JEUX.findIndex(j=>j.id==='geant')+1,0,BOSS);
Object.assign(ERREURS,{'plus et moins':'a confondu + et −','signe = mal placé':'signe = mal placé'});
}
