// Mini-jeux ajoutés le 29 déc. 2026 après relecture du programme officiel du CP (BO du 31 oct. 2024) : ce que les 60 premiers ne travaillaient pas.
{
const lt={'<':'&lt;','=':'=','>':'&gt;'};
const piece2=()=>piece().replace('>1 €<','>2 €<');
const ARG={20:[billet20,.86],10:[billet,1],5:[billet5,1.1],2:[piece2,1.2],1:[piece,1.1]};
const argent=(v,k=1)=>`<g transform="scale(${ARG[v][1]*k})">${ARG[v][0]()}</g>`;
const fleche=(r=0,c=INK)=>`<g transform="rotate(${r})"><path d="M0 26V-24M-22 -4L0 -28L22 -4" stroke="${c}" stroke-width="12" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`;
const cadran=(h,{r=100,chif='tous',aig='#e8385a'}={})=>C(0,0,r,'#fff',INK,r*.06)+[...Array(12)].map((_,i)=>{const a=(i+1)*TAU/12,k=.8*r,q=chif==='tous'||(i+1)%3===0;return q?T(i+1,k*Math.sin(a),-k*Math.cos(a)+2,r*.21):`<circle cx="${k*Math.sin(a)}" cy="${-k*Math.cos(a)}" r="${r*.035}" fill="${INK}"/>`}).join('')+`<path d="M0 0V${-r*.64}" stroke="${INK}" stroke-width="${r*.05}" stroke-linecap="round"/><g transform="rotate(${h*30})"><path d="M0 0V${-r*.36}" stroke="${aig}" stroke-width="${r*.1}" stroke-linecap="round"/><path d="M${-r*.11} ${-r*.33}L0 ${-r*.52}L${r*.11} ${-r*.33}Z" fill="${aig}"/></g>`+C(0,0,r*.07,INK);
const vide=l=>l.forEach(s=>s.oter());
// Schéma en barre d'un problème : le tout en haut, les parties en dessous.
async function schema(G,p,indice=false){ // indice : sans le résultat
  const[ty,N,r]=[p.ty,p.n,p.r],l=[G.sp(pancarte(860,400),500,370,.2)];l[0].va({s:1},180,'back');await G.att(200);
  const bo=(x,w,y,t,q)=>{const s=G.sp(R(-w/2,-44,w,88,12,q?'#ffd21f':'#cfe6ff',INK,5)+T(t,0,4,58),x,y,.3);s.va({s:1},200,'back');l.push(s);FX.tic(l.length*2);return s},W=700;
  if(ty==='deux'){const e=[N[0]];N.slice(1).forEach(k=>e.push(e[e.length-1]+k));const xs=pas(3,210,790);for(let i=0;i<3;i++){bo(xs[i],140,370,indice&&i?'?':e[i],i===2);if(i<2)l.push(G.sp(TO((N[i+1]<0?'−':'+')+Math.abs(N[i+1]),0,0,60,N[i+1]<0?'#ffb3b3':'#8effa8'),(xs[i]+xs[i+1])/2,300));await G.att(750)}}
  else{
    const parts=ty==='tout'||ty==='ajout'?[N[0],N[1]]:ty==='partie'||ty==='retrait'?[N[1],r]:ty==='fois'?Array(N[0]).fill(N[1]):ty==='parts'?Array(N[1]).fill(r):Array(r).fill(N[1]);
    const T0=parts.reduce((a,b)=>a+b,0),haut=ty==='tout'||ty==='ajout'||ty==='fois';
    bo(500,W,275,haut?'?':T0,haut);await G.att(600);let x=500-W/2;const min=Math.max(.16,0),som=parts.reduce((a,b)=>a+Math.max(min,b/T0),0);
    for(const[i,v]of parts.entries()){if(indice&&ty==='sachets'&&i){bo(x+(500+W/2-x)/2,500+W/2-x-4,385,'?',true);break}const w=W*Math.max(min,v/T0)/som,q=(ty==='partie'||ty==='retrait')&&i===1||ty==='parts';bo(x+w/2,w-4,385,q?'?':v,q);x+=w;await G.att(parts.length>3?260:480)}
    const c=ty==='tout'||ty==='ajout'?`${N[0]} + ${N[1]} = ${r}`:ty==='fois'?`${N[0]} fois ${N[1]} = ${r}`:ty==='parts'?`${N[1]} parts de ${r}`:ty==='sachets'?`${r} paquets de ${N[1]}`:`${T0} − ${N[1]} = ${r}`;
    await G.att(400);if(!indice)l.push(G.sp(TO(c,0,0,72,'#ffd21f'),500,505))}
  await G.att(1700);vide(l);
}
// Problèmes : [niveau, type, nombres, réponse, énoncé, question, dessin]. Chacun est lu à voix haute (voix-x3.json, clé p0, p1…).
const HIST=[
[0,'tout',[4,3],7,'Zoé a 4 billes rouges|et 3 billes bleues.','Combien de billes en tout ?','bille'],
[0,'ajout',[5,2],7,'Léo a 5 biscuits.|On lui en donne 2.','Combien de biscuits maintenant ?','biscuit'],
[0,'retrait',[8,3],5,'Il y a 8 poussins.|3 poussins partent.','Combien de poussins restent ?','poussin'],
[0,'partie',[9,5],4,'Il y a 9 enfants.|5 sont des filles.','Combien de garçons ?','enfant'],
[0,'partie',[10,6],4,'Dans la boîte, il y a 10 œufs.|6 œufs sont cassés.','Combien d’œufs ne sont pas cassés ?','oeuf'],
[0,'tout',[6,4],10,'Il y a 6 pommes dans le panier|et 4 pommes sur la table.','Combien de pommes en tout ?','pomme'],
[0,'fois',[2,3],6,'Il y a 2 nids.|Dans chaque nid, il y a 3 œufs.','Combien d’œufs en tout ?','oeuf'],
[0,'retrait',[7,2],5,'Lila a 7 euros.|Elle donne 2 euros.','Combien d’euros lui reste-t-il ?','piece'],
[1,'tout',[12,5],17,'Il y a 12 poissons rouges|et 5 poissons bleus.','Combien de poissons en tout ?','poisson'],
[1,'retrait',[18,6],12,'Il y a 18 biscuits.|On en mange 6.','Combien de biscuits restent ?','biscuit'],
[1,'partie',[20,12],8,'Il y a 20 enfants dans la classe.|12 sont des filles.','Combien de garçons ?','enfant'],
[1,'ajout',[23,10],33,'Milo a 23 billes.|Il en gagne 10.','Combien de billes maintenant ?','bille'],
[1,'fois',[3,5],15,'Il y a 3 paquets.|Dans chaque paquet, il y a 5 biscuits.','Combien de biscuits en tout ?','biscuit'],
[1,'parts',[10,2],5,'2 enfants se partagent 10 pommes.|Ils ont la même part.','Combien de pommes pour chacun ?','pomme'],
[1,'sachets',[15,5],3,'On a 15 billes.|On met 5 billes dans chaque sachet.','Combien de sachets ?','bille'],
[1,'deux',[8,4,-2],10,'8 enfants sont dans le bus.|4 montent, puis 2 descendent.','Combien d’enfants dans le bus ?','enfant'],
[1,'partie',[30,20],10,'Il y a 30 œufs.|20 sont blancs, les autres sont bruns.','Combien d’œufs bruns ?','oeuf'],
[1,'partie',[15,9],6,'Un livre coûte 15 euros.|Nina a 9 euros.','Combien d’euros lui manque-t-il ?','piece'],
[2,'tout',[32,20],52,'La fermière a 32 poussins jaunes|et 20 poussins noirs.','Combien de poussins en tout ?','poussin'],
[2,'partie',[47,30],17,'Il y a 47 enfants.|30 mangent à la cantine.','Combien ne mangent pas à la cantine ?','enfant'],
[2,'retrait',[45,5],40,'Il y a 45 pommes sur l’arbre.|5 pommes tombent.','Combien de pommes restent sur l’arbre ?','pomme'],
[2,'ajout',[28,12],40,'Adam a 28 billes.|Il en gagne 12.','Combien de billes maintenant ?','bille'],
[2,'partie',[60,40],20,'Il y a 60 étoiles.|40 sont jaunes, les autres sont bleues.','Combien d’étoiles bleues ?','etoile'],
[2,'fois',[5,4],20,'Il y a 5 tables.|À chaque table, il y a 4 enfants.','Combien d’enfants en tout ?','enfant'],
[2,'parts',[12,3],4,'3 enfants se partagent 12 biscuits.|Ils ont la même part.','Combien de biscuits pour chacun ?','biscuit'],
[2,'sachets',[20,5],4,'On a 20 œufs.|On met 5 œufs dans chaque boîte.','Combien de boîtes ?','oeuf'],
[2,'deux',[15,10,-5],20,'Lou a 15 euros. On lui donne 10 euros.|Puis Lou dépense 5 euros.','Combien d’euros à la fin ?','piece'],
[2,'deux',[20,-8,-2],10,'Il y a 20 poissons.|8 partent, puis encore 2.','Combien de poissons restent ?','poisson'],
[2,'partie',[36,16],20,'Il y a 36 pommes.|16 sont rouges, les autres sont vertes.','Combien de pommes vertes ?','pomme'],
[3,'tout',[45,32],77,'Il y a 45 billes dans le sac|et 32 billes dans la boîte.','Combien de billes en tout ?','bille'],
[3,'partie',[85,50],35,'Il y a 85 œufs.|50 sont vendus.','Combien d’œufs ne sont pas vendus ?','oeuf'],
[3,'retrait',[90,20],70,'Un jeu coûte 90 euros.|Le prix baisse de 20 euros.','Quel est le nouveau prix ?','piece'],
[3,'ajout',[67,9],76,'Il y a 67 personnes dans le train.|9 personnes montent.','Combien de personnes maintenant ?','enfant'],
[3,'partie',[100,60],40,'Il y a 100 étoiles.|60 brillent, les autres sont éteintes.','Combien d’étoiles éteintes ?','etoile'],
[3,'fois',[6,5],30,'Il y a 6 paquets.|Dans chaque paquet, il y a 5 biscuits.','Combien de biscuits en tout ?','biscuit'],
[3,'fois',[3,7],21,'Il y a 3 bocaux.|Dans chaque bocal, il y a 7 poissons.','Combien de poissons en tout ?','poisson'],
[3,'parts',[18,3],6,'3 enfants se partagent 18 billes.|Ils ont la même part.','Combien de billes pour chacun ?','bille'],
[3,'sachets',[30,10],3,'On a 30 œufs.|On met 10 œufs dans chaque boîte.','Combien de boîtes ?','oeuf'],
[3,'deux',[30,-10,6],26,'Il y a 30 poussins.|10 partent, puis 6 arrivent.','Combien de poussins maintenant ?','poussin'],
[3,'partie',[50,42],8,'Un ballon coûte 50 euros.|Tom a 42 euros.','Combien d’euros lui manque-t-il ?','piece'],
[3,'tout',[38,25],63,'Il y a 38 pommes rouges|et 25 pommes vertes.','Combien de pommes en tout ?','pomme'],
];
window.HIST=HIST;
const DES={bille:bille(30),enfant:`<g transform="scale(.8)">${perso(0)}</g>`,piece:`<g transform="scale(1.3)">${piece()}</g>`,...OBJ};
// Objets à mesurer : la bonne longueur et deux qui ne vont pas du tout.
const LONG=[
['une porte',R(-60,-120,120,240,8,'#c9883f')+C(38,6,9,'#ffd21f',INK,4),'2 m',['2 cm','20 cm']],
['une trousse',R(-110,-42,220,84,34,'#8a4be0')+`<path d="M-84 -20H84" stroke="#ffd21f" stroke-width="9" stroke-dasharray="14 7"/>`,'20 cm',['2 cm','2 m']],
['un bus',`<g transform="scale(.62)">${bus()}</g>`,'10 m',['10 cm','1 m']],
['une fourmi',`<g transform="scale(1.2)">${C(-38,0,20,'#5c3216',INK,5)+C(0,4,15,'#5c3216',INK,5)+C(34,-4,19,'#5c3216',INK,5)}<path d="M-10 16L-24 42M2 18V44M14 16L28 42M44 -20L58 -44M34 -22L36 -48" stroke="${INK}" stroke-width="6" stroke-linecap="round"/></g>`,'1 cm',['50 cm','1 m']],
['un lit',R(-130,-10,260,50,10,'#c9883f')+R(-120,-46,250,44,16,'#8fd3f4')+R(-116,-60,70,40,16,'#fff')+`<path d="M-130 -80V74M130 -30V74" stroke="${INK}" stroke-width="14" stroke-linecap="round"/>`,'2 m',['2 cm','20 cm']],
['une gomme',R(-80,-38,160,76,14,'#ff9ec4')+R(-10,-38,90,76,14,'#2fb5e8'),'4 cm',['40 cm','4 m']],
['un arbre',R(-20,30,40,90,8,'#8a5a34')+C(0,-40,82,'#4fc64f'),'10 m',['10 cm','1 cm']],
['un crayon',`<path d="M-120 -20H80L122 0L80 20H-120Z" fill="#ffc928" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><path d="M104 -9L122 0L104 9Z" fill="${INK}"/>`+R(-140,-20,30,40,8,'#ff9ec4'),'15 cm',['1 cm','15 m']],
['une maison',`<path d="M-90 100V-20L0 -100L90 -20V100Z" fill="#ffe3a3" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/><path d="M-112 0L0 -106L112 0" fill="none" stroke="#e8385a" stroke-width="20" stroke-linecap="round" stroke-linejoin="round"/>`+R(-22,36,44,64,4,'#8a5a34'),'8 m',['8 cm','80 cm']],
];
const MOM=[['lever','Je me lève',7,[12,4],'#ffd9a8'],['ecole','L’école commence',9,[4,1],'#8bd3ff'],['midi','Je mange à midi',12,[9,5],'#7fd4ff'],['gouter','C’est le goûter',4,[9,12],'#ffcf6b'],['diner','Je dîne',7,[4,1],'#c98be0'],['lit','Je vais au lit',9,[4,2],'#4a4a9a']];

const L=[
{id:'signe',n:'Le bon signe',v:'Quel signe ?',fam:'nombres',but:'Comparer avec les signes <, = et >',c:'#6ad0ff',m:[0,1,2,3],t:6,f(G){
  G.bg(FOND.rayons('#6ad0ff','#7ed8ff',500,250));let a,b;const ega=Math.random()<.25;
  if(G.m===0){a=entre(1,10);do b=entre(1,10);while(b===a)}else{a=nb(G.m);const c=[inv(a),a+10-entre(3,9),a-10+entre(3,9),nb(G.m)].filter(x=>x>9&&x<=maxi(3)&&x!==a);b=un(c)}
  if(ega)b=a;const ex=G.m>0&&(ega||G.v>0&&Math.random()<.4),dit=v=>ex&&v%10?un([`${Math.floor(v/10)*10} + ${v%10}`,`${v%10} + ${Math.floor(v/10)*10}`]):''+v;
  const[[ta,va],[tb,vb]]=mele([[ex?dit(a):''+a,a],[''+b,b]]);
  const bo=(t,x)=>{const s=G.sp(R(-170,-90,340,180,34,'#fff7e3')+T(t,0,6,t.length>4?82:130),x,250,.2);s.va({s:1},240,'back');return s};bo(ta,215);bo(tb,785);
  const mi=G.sp(`<g class="pulse">${C(0,0,74,'#22143a')}${T('?',0,4,90,'#ffd21f')}</g>`,500,250),r=va<vb?'<':va>vb?'>':'=';
  const its=['<','=','>'].map((v,i)=>({v,sp:G.sp(R(-100,-66,200,132,34,'#ffd21f')+T(lt[v],0,2,120),230+i*270,530)}));
  const met=()=>{mi.html(C(0,0,74,'#2bb84f')+T(lt[r],0,0,116,'#fff'));mi.bond(1.25)};
  const c=G.choix(its,r,{r:115,tag:v=>v==='='||r==='='?'erreur':'signe inversé',gagne:async()=>{met();FX.cloche();await G.att(300)}});
  return{...c,dire:['signe'],indice:()=>G.barresSous([{v:va,x:215},{v:vb,x:785}],470,150,360),aide:async()=>{await G.barresSous([{v:va,x:215},{v:vb,x:785}],470,150,360);
      // Le côté ouvert est toujours du côté du plus grand.
      if(r!=='='){const l=[G.sp(TO('petit',0,0,54,'#8fd3f4'),r==='<'?215:785,390),G.sp(TO('grand',0,0,80,'#ffd21f'),r==='<'?785:215,390)];met();await G.att(1500);vide(l)}else{met();await G.att(900)}mi.html(C(0,0,74,'#22143a')+T('?',0,4,90,'#ffd21f'))},
    montre:async()=>{met();await c.montre();await G.att(500)}};
}},
{id:'rang20',n:'La grande file',v:'Quel rang ?',fam:'nombres',but:'Rangs jusqu’au vingtième',c:'#b6e36b',m:[0,1,2,3],t:9,f(G){
  G.bg(FOND.bandes('#b6e36b','#abd960',90,0));const N=G.m===0?10:20,lettres=G.m>0&&Math.random()<.35,ty=Math.random()<.5?'touche':Math.random()<.55?'quel':'devant',r=G.m===0?entre(4,10):Math.random()<.75?entre(9,20):entre(4,8);
  const X=i=>150+(i%10)*83,Y=i=>N===10?320:220+Math.floor(i/10)*160,an=Object.keys(ANIMAUX),mo=mele([...'ABCDEF']).slice(0,entre(2,3)),its=[];
  // On commence toujours à gauche ; la deuxième ligne continue la première.
  for(let l=0;l<N/10;l++)G.sp(`<path d="M96 ${Y(l*10)+58}H940" stroke="#6da32f" stroke-width="12" stroke-linecap="round"/>`+`<g transform="translate(66 ${Y(l*10)})">${fleche(90,l?'#6da32f':'#e8385a')}</g>`,0,0);
  for(let i=0;i<N;i++){const s=G.sp(lettres?C(0,0,35,VIVES[mo[i%mo.length].charCodeAt(0)%6],INK,5)+T(mo[i%mo.length],0,3,44,'#fff'):`<g transform="scale(.82)">${ANIMAUX[an[(i*5+r)%an.length]]}</g>`,X(i),Y(i));s.w=30;its.push({v:i+1,sp:s});if(G.v===0&&(i+1)%5===0)G.sp(T(i+1,0,0,30,'#4d7a18'),X(i),Y(i)+84)}
  const eme=n=>n===1?'1er':n+'e',debut=async()=>{const l=[];for(let i=0;i<3;i++){l.push(G.sp(TO(i+1,0,0,40),X(i),Y(i)-52));FX.tic(i);await G.att(300)}await G.att(1300);vide(l)},compte=async()=>{const l=[];for(let i=0;i<r;i++){l.push(G.sp(TO(i+1,0,0,40,i===r-1?'#ffd21f':'#fff'),X(i),Y(i)-52));FX.tic(i);await G.att(r>10?120:200)}await G.att(1300);vide(l)};
  if(ty==='touche'){const c=G.choix(its,r,{r:40,tag:v=>v===N+1-r?'sens inversé':'rang décalé'});
    return{...c,verbe:'Touche le '+eme(r)+' !',dire:['rang'+r],indice:debut,aide:compte,montre:async()=>{await compte();G.halo(its[r-1].sp,46);await G.att(500)}}}
  const p=its[r-1].sp;G.sp(`<circle r="48" fill="none" stroke="#e8385a" stroke-width="11"/>`,p.x,p.y).cl('pulse');G.sp(`<path d="M0 -14V-44M-14 -28L0 -10L14 -28" stroke="#e8385a" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,p.x,p.y-52);
  const b=ty==='quel'?r:r-1,op=autour(b,3,{min:1,max:20,plus:[ty==='devant'?r:r-1,r+1]}),c=G.choix(op.map((v,i)=>({v,sp:G.sp(R(-100,-56,200,112,30,'#fff')+T(ty==='quel'?eme(v):v,0,4,76),240+i*260,N===10?530:555)})),b,{r:105,tag:()=>'rang décalé'});
  return{...c,verbe:ty==='quel'?'Il est le combientième ?':'Combien sont devant ?',dire:[ty==='quel'?'quelrang':'devantlui'],indice:debut,aide:compte,montre:async()=>{await compte();await c.montre()}};
}},
{id:'entre',n:'Le pont',v:'Qui va entre les deux ?',fam:'nombres',but:'Encadrer et intercaler des nombres',c:'#7fd4ff',m:[0,1,2,3],t:7,f(G){
  G.bg(FOND.ciel('#7fd4ff')+FOND.sol(470,'#2fb5e8','#7fdcff')+`<path d="M-1600 330H270V900H-1600ZM730 330H2600V900H730Z" fill="#7bc043" stroke="${INK}" stroke-width="8"/>`);
  const diz=G.m>0&&Math.random()<.4;let a,b,c,op,tx=v=>v;
  if(diz){do b=nb(G.m,11,Math.min(98,maxi(G.m)));while(b%10===0);const d=Math.floor(b/10)*10,s=new Set([d]);for(const x of [Math.floor(inv(b)/10)*10,d+10,d-10,d+20,d-20])if(s.size<3&&x>=0&&x<=(PLAF?PLAF-9:90))s.add(x);op=mele([...s]);tx=v=>v+' et '+(v+10);
    G.sp(pancarte(220,150,'#ffd21f')+T(b,0,4,110),500,210);const pi=[190,810].map(x=>G.sp(pancarte(200,130)+T('?',0,4,90),x,240));
    const k=G.choix(op.map((v,i)=>({v,sp:G.sp(R(-135,-56,270,112,30,'#fff')+T(tx(v),0,4,58),190+i*310,570)})),d,{r:120,tag:v=>v===Math.floor(inv(b)/10)*10?'inversion':'dizaine',gagne:async()=>{pi[0].html(pancarte(200,130,'#d9ffe0')+T(d,0,4,90));pi[1].html(pancarte(200,130,'#d9ffe0')+T(d+10,0,4,90));FX.cloche();await G.att(350)}});
    const li=async()=>{const l=[G.sp(pancarte(900,170),500,400)];for(let i=0;i<=10;i++){l.push(G.sp(T(d+i,0,0,d+i>99?34:46,i===b-d?'#e8385a':i%10?INK:ORANGE2),100+i*80,400));FX.tic(i);await G.att(130)}await G.att(1500);vide(l)};
    return{...k,verbe:b+' est entre…',dire:['entred'],indice:()=>G.chiffres(b),aide:li,montre:async()=>{await li();await k.montre()}}}
  const g=G.m===0?entre(2,4):entre(3,9);a=G.m===0?entre(1,10-g):nb(G.m,undefined,maxi(G.m)-g);c=a+g;b=a+entre(1,g-1);
  const m0=[inv(b),c+entre(1,4),a-entre(1,4),c+10,a-10,c+5,c+6].filter((x,i,l)=>x>=0&&x<=(PLAF||100)&&(x<a||x>c)&&l.indexOf(x)===i&&(G.m||x<=14));op=mele([b,...m0.slice(0,2)]);
  G.sp(pancarte(180,130)+T(a,0,4,100),150,245);G.sp(pancarte(180,130)+T(c,0,4,100),850,245);const tr=G.sp(`<g class="pulse">${R(-110,-22,220,44,12,'#22143a55')}${T('?',0,-62,90,'#fff')}</g>`,500,340);
  const k=G.choix(op.map((v,i)=>({v,sp:G.sp(R(-105,-56,210,112,22,'#d9964a')+T(v,0,4,80,'#fff','stroke="'+INK+'" stroke-width="12" paint-order="stroke"'),220+i*280,570)})),b,{r:115,tag:v=>v===inv(b)?'inversion':'erreur',gagne:async it=>{tr.set({o:0});it.sp.devant();await it.sp.va({x:500,y:345},260);FX.pose(4);await G.att(200)}});
  const li=async()=>{const n=c-a,l=[G.sp(pancarte(940,150),500,400)];for(let i=0;i<=n;i++){l.push(G.sp(T(a+i,0,0,46,i===b-a?'#e8385a':INK),500+(i-n/2)*Math.min(100,840/n),400));FX.tic(i);await G.att(150)}await G.att(1400);vide(l)};
  return{...k,verbe:`Entre ${a} et ${c} !`,dire:['entre'],indice:()=>G.bulle(900,150,[...Array(c-a+1)].map((_,i)=>{const x=(i-(c-a)/2)*Math.min(100,800/(c-a));return i===0||i===c-a?T(i?c:a,x,4,58):C(x,0,13,'#cfe6ff',INK,4)}).join('')),aide:li,montre:async()=>{await li();await k.montre()}};
}},
{id:'trou',n:'Le nombre caché',v:'Quel nombre est caché ?',fam:'calcul',but:'Tables d’addition dans les deux sens : 8 + ? = 13',plus:true,c:'#ff8a5c',m:[0,1,2,3],t:8,f(G){
  G.bg(FOND.damier('#ff8a5c','#ff976d',110));let a,x,s,ty=un(G.m===0?['+','+','g']:['+','+','g','-']);
  if(G.op==='vingt'){if(ty==='-'){[s,x]=moins20(G);a=s-x}else[a,x]=plus20(G)}
  else if(G.m===3&&tir(G)>.55){a=entre(2,8)*10;x=Math.random()<.5?entre(2,9):entre(1,9-a/10)*10||10;ty=un(['+','g'])}
  else{const mx=G.m===0?10:G.m===1?Math.random()<.4?15:20:20,mn=G.m===0||G.m===1&&Math.random()<.25?2:11;do{a=entre(1,10);x=entre(1,10)}while(a+x>mx||a+x<mn)}s=a+x;
  const cle=`<g class="pulse">${R(-70,-72,140,144,26,'#22143a')}${T('?',0,4,110,'#ffd21f')}</g>`,E=ty==='+'?[a,'+',0,'=',s]:ty==='g'?[0,'+',a,'=',s]:[s,'−',0,'=',a];let bo;
  G.sp(pancarte(920,210),500,240);[150,320,490,660,845].forEach((X,i)=>{if(E[i]===0)bo=G.sp(cle,X,240);else G.sp(T(E[i],0,4,i%2?90:118,i===1?ORANGE2:INK),X,240)});
  const its=rep(G,autour(x,3,{min:1,max:Math.max(20,x+12),plus:[ty==='-'?a:s,x===a?null:a]}),540,{w:190,h:124,z:84}),c=G.choix(its,x,{r:108,tag:v=>v===s?'tout':'erreur',gagne:async()=>{bo.html(R(-70,-72,140,144,26,'#2bb84f')+T(x,0,4,x>9?92:110,'#fff'));FX.cloche();await G.att(300)}});
  const mo=async()=>{if(s>20){await G.panneau(s,500,400);return}const l=[G.sp(pancarte(860,270),500,420)],P2=i=>[500+(i%10-4.5)*74,370+Math.floor(i/10)*78];for(let i=0;i<s;i++){const q=G.sp(i<a?bille(30):C(0,0,30,'#fff',INK,4),...P2(i));l.push(q);FX.tic(i);await G.att(i<a?70:20)}await G.att(400);for(let i=a;i<s;i++){l.push(G.sp(T(i-a+1,0,2,36),...P2(i)));FX.tic(i);await G.att(220)}l.push(G.sp(T(`${a} et ${x} font ${s}`,0,0,44),500,522));await G.att(1500);vide(l)};
  return{...c,dire:['trou'],// Les billes qu'on a, et les places vides à compter.
    indice:()=>s>20?G.montreQ(s):G.bulle(840,230,[...Array(s)].map((_,i)=>C((i%10-4.5)*74,(Math.floor(i/10)-(Math.ceil(s/10)-1)/2)*80,29,i<a?ORANGE:'#fff',INK,4)).join(''),3000),aide:mo,montre:async()=>{await mo();await c.montre()}};
}},
// Les petits calculs à savoir par cœur : un seul en Aventure et en Survie (l'enchaînement y est réservé aux boss), plusieurs à la suite en Entraînement, sans rien à compter à l'écran. Le but est l'automatisme, pas le calcul sur les doigts.
// Trois mini-jeux séparés : un pour +, un pour −, un pour les doubles (x2 : 6 + 6, puis 30 + 30).
...['+','−','x2'].map(op=>({id:{'+':'eclair','−':'eclairmoins',x2:'doubleclair'}[op],n:{'+':'Les additions éclair','−':'Les soustractions éclair',x2:'Les doubles éclair'}[op],v:'Ça fait combien ?',fam:'calcul',but:{'+':'Petites additions à savoir par cœur (6 + 3, 5 + 5)','−':'Petites soustractions à savoir par cœur (9 − 3, 10 − 5)',x2:'Doubles à savoir par cœur (6 + 6, 30 + 30)'}[op],plus:true,c:{'+':'#ffb01f','−':'#5fc9f8',x2:'#ff7ab8'}[op],m:[0,1,2,3],t:11,f(G){
  const D=op==='x2',P=D||op==='+';G.bg(D?FOND.rayons('#ff7ab8','#ff8dc3',500,240):P?FOND.rayons('#ffb01f','#ffc341',500,240):FOND.rayons('#5fc9f8','#7fd6fb',500,240));const N=G.seul?1:G.demo?2:Math.min(D&&G.m===0?5:6,[4,5,5,6][G.v]),L=[];if(N===1)G.borne(3);let g=0;
  while(L.length<N&&g++<400){let a,b;
    const z=tir(G);if(D)a=b=G.m===0?entre(1,5):G.m>1&&z>.6?entre(2,5)*10:entre(G.m>1||PLAF===20?5:3,10);
    else if(P){
      if(G.m===0){a=entre(1,9);b=entre(1,10-a)}
      else if(G.op==='vingt')[a,b]=plus20(G,z);
      // Les petits calculs restent (6 + 3), mais l'essentiel dépasse 10 : 10 + 6, 13 + 4, 8 + 5, puis 34 + 5 et 40 + 30.
      else if(G.m===1&&z<.6){[a,b]=plus20(G,z/.6);if(Math.random()<.3)[a,b]=[b,a]}
      else if(G.m===1||z<[,,.7,.45][G.m]){a=entre(3,9);b=entre(11-a,9);if(a<3||b<2)continue}
      else if(Math.random()<.5){const u=entre(1,7);a=entre(2,9)*10+u;b=entre(2,9-u)}else{a=entre(1,8)*10;b=entre(1,9-a/10)*10}
    }else{
      // a − b : dans 10 d'abord, puis sans changer de dizaine (15 − 3) et les moitiés (12 − 6), puis toutes les tables à l'envers (13 − 5).
      if(G.m===0){a=entre(2,10);b=entre(1,a-1)}
      else if(G.op==='vingt')[a,b]=moins20(G,z);
      else if(G.m===1&&z<.6)[a,b]=moins20(G,z/.6);
      else if(G.m===1||z<[,,.7,.45][G.m]){b=entre(3,9);a=entre(11,b+9)}
      else if(Math.random()<.5){const u=entre(3,9);a=entre(2,9)*10+u;b=entre(2,u)}else{a=entre(3,10)*10;b=entre(1,a/10-1)*10}
    }
    if(!L.some(q=>q[0]===a&&q[1]===b||P&&q[0]===b&&q[1]===a))L.push([a,b])}
  const calc=(a,b)=>P?a+b:a-b;
  const carte=G.sp('',500,235),pts=G.sp('',500,395),its=[280,500,720].map(x=>({v:0,ok:false,sp:G.sp('',x,545)}));let i=-1,bon=0;
  const points=()=>N>1&&pts.html(L.map((_,j)=>C((j-(N-1)/2)*46,0,13,j<i?'#2bb84f':j===i?'#fff':'#22143a40',INK,4)).join(''));
  // Les pièges habituels : un de trop ou de moins, les deux chiffres collés (6 + 3 = 63), ou + à la place de −.
  const piege=(a,b)=>P?(a<10&&b<10?a*10+b:null):a+b;
  const pose=()=>{i++;points();if(i>=N){its.forEach(o=>o.sp.tap=null);G.juste(carte);return}
    const[a,b]=L[i];bon=calc(a,b);carte.html(pancarte(600,210)+T(a,-165,6,140)+T(D?'+':op,0,2,104,P?ORANGE2:'#e8385a')+T(b,165,6,140));carte.set({s:.7});carte.va({s:1},150,'back');
    const pr=mele((b>=10&&bon%10===0&&bon!==20?[bon-10,bon+10,a]:[bon-1,bon+1,bon-2,bon+2]).filter(x=>x>=(P?1:0))).slice(0,2),pg=piege(a,b);if(G.m&&pg!=null&&pg!==bon&&!pr.includes(pg)&&Math.random()<.3)pr[1]=pg;const o=mele([bon,...pr]);
    its.forEach((it,k)=>{it.v=o[k];it.ok=true;it.sp.html(R(-92,-58,184,116,30,'#fff')+T(o[k],0,4,84));it.sp.set({o:1,s:.8});it.sp.va({s:1},140,'back')})};
  its.forEach(it=>{it.sp.w=100;it.sp.tap=()=>{if(!it.ok||i>=N)return;const[a,b]=L[i];if(it.v===bon){FX.pose(i);it.sp.bond(1.15,120);pose()}else{it.ok=false;it.sp.va({o:.28},200);G.faux(it.v===piege(a,b)?(P?'chiffres collés':'plus pour moins'):'erreur',it.sp)}}});
  G.att(G.demo?500:250).then(pose);
  // Après une erreur : les quantités en billes, rangées par 5, puis le résultat. Pour −, les billes enlevées pâlissent.
  const aide=async()=>{if(i<0||i>=N)return;const[a,b]=L[i],l=[G.sp(pancarte(820,196),500,392)];
    if(P&&(a>10||b>10)){l.push(G.quantite(a,300,418,{ordre:'du',u:12}),G.quantite(b,700,418,{ordre:'du',u:12}));FX.tic(2);await G.att(900)}
    else if(P){l.push(...G.tas(bille(22),a,300,420,{pas:50}),...G.tas(bille(22),b,700,420,{pas:50}));FX.tic(2);await G.att(900)}
    else if(a>20){const q=G.quantite(a,500,418,{ordre:'du',u:12});l.push(q);await G.att(600);for(const s of b>=10?q.big.slice(-b/10):q.pet.slice(-b)){s.va({o:.2},120);FX.tic(2);await G.att(110)}await G.att(300)}
    else{const t=G.tas(bille(a>10?17:22),a,500,420,{pas:a>10?40:50,col:10});l.push(...t);await G.att(600);for(let k=0;k<b;k++){t[a-1-k].va({o:.22},120);FX.tic(k);await G.att(110)}await G.att(300)}
    l.push(G.sp(T(P?`${a} et ${b} font ${a+b}`:`${a} moins ${b} font ${a-b}`,0,0,44),500,330));await G.att(1500);vide(l)};
  const b=()=>its.find(o=>o.v===bon&&o.ok)?.sp;
  return{dire:['eclair'],g:N,...(N===1?{t:4}:{}),next:()=>{const s=i>=0&&i<N&&b();return s?{x:s.x,y:s.y,sp:s}:null},indice:()=>{const[a,b]=L[i];return G.calcul(a,P?'+':'−',b)},aide,montre:async()=>{const s=b();if(s){G.halo(s,100);await G.att(900)}}};
}})),
// Doubles : une seule aile se voit, on ne peut donc pas tout compter. Plus tard, le total est donné et on cherche une aile (la moitié).
{id:'papillon',n:'Le papillon',v:'Combien de points en tout ?',fam:'calcul',but:'Doubles et moitiés : deux ailes pareilles, une seule se voit',c:'#a9e5c4',m:[0,1,2,3],t:7,f(G){
  G.bg(FOND.ciel('#a9e5f5','#c4eefa')+FOND.collines(560,'#6cc043'));
  const moitie=G.op==='moitie'||G.m>=2&&Math.random()<.45,n=G.m===0?entre(1,5):entre(G.m>1||PLAF===20?5:3,10),tot=2*n,b=moitie?n:tot,X=500,Y=290;
  // Les points, par deux, comme sur un dé : la même place sur les deux ailes, en miroir.
  const pl=i=>{const rg=Math.ceil(n/2),l=Math.floor(i/2),seul=n%2&&i===n-1;return[165+(seul?0:i%2?32:-32),(l-(rg-1)/2)*52]};
  const aile=(d,c)=>`<g transform="scale(${d} 1)"><path d="M14 -20Q70 -190 220 -165Q320 -140 285 0Q320 130 215 160Q80 180 14 20Z" fill="${c}" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/></g>`;
  const pt=(d,i,c=ORANGE)=>{const[x,y]=pl(i);return G.sp(C(0,0,20,c,INK,4),X+d*x,Y+y)};
  G.sp(aile(-1,'#fff3c4')+aile(1,moitie?'#fff3c4':'#ffd9ee'),X,Y);
  G.sp(`<path d="M-8 -84Q-30 -150 -58 -160M8 -84Q30 -150 58 -160" stroke="${INK}" stroke-width="7" fill="none" stroke-linecap="round"/>`+E(0,0,24,96,'#8a4be0')+C(0,-88,28,'#a874f0')+oeil(-10,-92,6,0,1)+oeil(10,-92,6,0,1),X,Y);
  const caches=[];if(moitie)G.sp(pancarte(230,96,'#ffd21f')+T(tot+' en tout',0,4,46),X,Y+186);else for(let i=0;i<n;i++)pt(-1,i);
  for(const d of moitie?[-1,1]:[1])caches.push(G.sp(`<g class="pulse">${T('?',0,0,130,INK)}</g>`,X+d*165,Y));
  const op=autour(b,3,{min:1,max:PLAF||22,plus:moitie?mele([tot,n+1,n-1]):mele([n,n,tot+2,tot-2,tot+1,tot-1])});if(!op.includes(b))op[0]=b;
  const its=rep(G,op,592,{w:180,h:110,z:78}),c=G.choix(its,b,{r:104,tag:v=>v===(moitie?tot:n)?'double oublié':'erreur'});
  // Les points de l'autre aile apparaissent un par un, et on continue de compter.
  const mo=async()=>{const l=[];caches.forEach(s=>s.set({o:0}));
    if(moitie){for(let i=0;i<n;i++)for(const d of [-1,1]){l.push(pt(d,i));FX.tic(i*2+(d>0));await G.att(130)}await G.att(300);for(const d of [-1,1])l.push(G.sp(TO(n,0,0,100,'#ffd21f'),X+d*385,Y));l.push(G.sp(TO(`${n} et ${n} font ${tot}`,0,0,54),X,120))}
    else{l.push(G.sp(TO(n,0,0,100),X-385,Y));FX.tic(2);await G.att(500);for(let i=0;i<n;i++){l.push(pt(1,i));const[x,y]=pl(i);l.push(G.sp(T(n+i+1,0,1,24,'#fff'),X+x,Y+y));FX.tic(n+i);await G.att(210)}l.push(G.sp(TO(`${n} et ${n} font ${tot}`,0,0,54,'#ffd21f'),X,120))}
    await G.att(1500);vide(l);caches.forEach(s=>s.set({o:1}))};
  return{...c,verbe:moitie?'Combien sur une aile ?':'Combien de points en tout ?',dire:[moitie?'papillon2':'papillon'],indice:async()=>{const l=[];caches.forEach(s=>s.set({o:0}));if(moitie)for(let i=0;i<2;i++)for(const d of [-1,1]){l.push(pt(d,i));FX.tic(i*2+(d>0));await G.att(330)}else for(let i=0;i<n;i++){l.push(pt(1,i));FX.tic(i);await G.att(150)}await G.att(1300);vide(l);caches.forEach(s=>s.set({o:1}))},aide:mo,montre:async()=>{await mo();await c.montre()}};
}},
{id:'cles',n:'Les clés',v:'Ouvre les cadenas !',fam:'calcul',but:'Associer un nombre et son double',c:'#5b6fd6',m:[0,1,2,3],t:10,f(G){
  G.bg(FOND.bandes('#5b6fd6','#6a7de0',110,45)+FOND.sol(430,'#8a5a34','#a87245'));
  const k=G.v===0?2:3,L=[];let g=0;while(L.length<k&&g++<300){const a=G.m===0?entre(1,5):G.m>1&&tir(G)>.6?entre(2,5)*10:entre(G.m>1||PLAF===20?5:3,10);if(!L.includes(a))L.push(a)}
  // Un cadenas de trop, dès le début : le nombre d'une clé, ou un double presque juste. Il ne va avec aucune clé.
  const D=L.map(a=>2*a),pr=mele([L[0],D[0]+1,D[1]-1,D[1]+2]).find(x=>x>0&&x<=(PLAF||100)&&!D.includes(x)),V=mele([...D,pr]),xs=pas(k+1,k===2?230:160,k===2?770:840);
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
}},
{id:'histoires',n:'Les histoires',v:'Écoute l’histoire !',fam:'problemes',but:'Problèmes lus : tout, partie, partage, deux étapes',c:'#ffcf6b',m:[0,1,2,3],t:9,f(G){
  G.bg(FOND.bandes('#ffcf6b','#ffd67f',80,50));const w=G.m===0||Math.random()<.75?G.m:G.m-1,non={simple:['fois','parts','sachets','deux'],une:['deux']}[G.op]||[],l=HIST.map((h,i)=>({h,i})).filter(o=>o.h[0]===w&&!non.includes(o.h[1])&&(o.i!==G.constructor.der_));const o=un(l);G.constructor.der_=o.i;
  const[,ty,n,r,t,q,d]=o.h,p={ty,n,r};G.attend=true;
  // Livre ouvert : l'énoncé d'abord, la question ensuite, puis les réponses.
  G.sp(R(-460,-165,920,330,30,'#fffaf0')+`<path d="M-430 -140V140" stroke="#ff9ec4" stroke-width="8" stroke-linecap="round"/>`,500,270);const li=t.split('|');
  li.forEach((x,i)=>G.sp(T(x,0,0,Math.min(50,1500/x.length)),500,165+i*66));const Q=G.sp(T(q,0,0,Math.min(48,1450/q.length),'#c22b4a'),500,320);
  G.sp(`<g transform="translate(-92 0) scale(.8)">${DES[d]}</g>${DES[d]}<g transform="translate(92 0) scale(.8)">${DES[d]}</g>`,500,394,.8);
  const h=G.sp(`${R(-46,-40,92,80,24,'#ffd21f')}<path d="M-22 -10V10H-10L6 24V-24L-10 -10ZM16 -12Q26 0 16 12" fill="${INK}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`,900,390);h.w=46;h.tap=()=>dire('p'+o.i);
  const[a,b]=n,le=ty==='tout'||ty==='ajout'?[Math.abs(a-b),a]:ty==='fois'?[a+b,r+b]:ty==='deux'?[a,a+Math.abs(n[1])+Math.abs(n[2])]:ty==='parts'||ty==='sachets'?[a-b,a+b]:[a+b,b];
  const its=rep(G,autour(r,3,{min:1,max:150,plus:le}),555,{w:200,h:120,z:80}),c=G.choix(its,r,{r:108,tag:v=>v===a+b&&(ty==='partie'||ty==='retrait')?'a tout additionné':'erreur'});its.forEach(z=>z.sp.set({y:820}));let pret=false;
  G.att(Math.max(900,t.length*[62,50,36,24][G.v])).then(()=>{Q.bond(1.06);pret=true;its.forEach((z,i)=>z.sp.va({y:555},220+i*60,'back'));G.attend=false});
  return{...c,dire:['p'+o.i],next:()=>pret?c.next():null,indice:()=>schema(G,p,true),aide:()=>schema(G,p),montre:async()=>{await schema(G,p);its.forEach(z=>z.sp.set({y:555}));await c.montre()}};
}},
{id:'sachets',n:'Les paquets',v:'Combien de paquets ?',fam:'problemes',but:'Chercher le nombre de parts',c:'#9fe0c8',m:[1,2,3],t:9,f(G){
  G.bg(FOND.pois('#9fe0c8','#aee6d1',20,120));const p=un(G.m===1?[2,5]:[2,3,4,5,10]),k=entre(p<4&&G.m>1?4:2,Math.min(G.m===1?4:6,Math.floor((p===10?30:G.m===1?20:30)/p))),n=p*k,o=un([OBJ.pomme,OBJ.oeuf,OBJ.biscuit]);
  G.sp(pancarte(700,290),370,270);const t=G.tas(o,n,370,270,{pas:n<9?80:64,col:Math.min(n,10),s:n<9?1:.82});G.sp(R(-110,-130,220,260,24,'#ffd21f')+T(p,0,-58,110)+T('dans chaque',0,28,34)+T('paquet',0,70,34),862,270);
  const c=G.choix(rep(G,autour(k,3,{min:1,plus:[p,n-p<20?n-p:null]}),545),k,{r:98});
  const mo=async()=>{const l=[],pc=k<=3?k:Math.ceil(k/2),lg=Math.ceil(k/pc);for(let j=0;j<k;j++){const x=370+(j%pc-(pc-1)/2)*(680/pc),y=270+(Math.floor(j/pc)-(lg-1)/2)*142,co=p>5?5:p>3?3:p;for(let i=0;i<p;i++)t[j*p+i].va({x:x+(i%co-(Math.min(p,co)-1)/2)*40,y:y+(Math.floor(i/co)-(Math.ceil(p/co)-1)/2)*44,s:.6},300);await G.att(320);const z=G.sp(R(-680/pc/2+8,-64,680/pc-16,128,26,'none','#e8385a',7),x,y);l.push(z,G.sp(TO(j+1,0,0,58),x+680/pc/2-34,y-44));FX.tic(j*3);await G.att(260)}await G.att(1300)};let fait=false;
  return{...c,dire:['paquets'],// Un premier paquet est entouré.
    indice:async()=>{if(fait)return;const g=n<9?80:64,y=t[0].y,r=G.sp(R(t[0].x-g/2+3,y-g/2+1,p*g-6,g-2,24,'none','#e8385a',8),0,0);r.o=0;r.maj();r.va({o:1},250);FX.tic(3);await G.att(2100);r.oter()},aide:async()=>{if(!fait){fait=true;await mo()}else await G.att(900)},montre:async()=>{if(!fait){fait=true;await mo()}await c.montre()}};
}},
{id:'metre',n:'Centimètre ou mètre',v:'Quelle longueur ?',fam:'mesures',but:'Longueurs de référence, 1 m = 100 cm',c:'#a6e3ff',m:[1,2,3],t:7,f(G){
  G.bg(FOND.uni('#a6e3ff')+FOND.sol(430,'#e0b478','#edc894'));const eq=G.m>=2&&Math.random()<.2;let o=un(LONG);if(eq)o=['1 mètre','','100 cm',['10 cm','1 cm']];
  if(eq){G.sp(pancarte(620,170,'#ffd21f')+T('1 m = ?',0,4,120),500,260)}else{G.sp(pancarte(430,300),380,265);G.sp(o[1],380,265,1);G.sp(R(-150,-46,300,92,26,'#ffd21f')+T(o[0],0,3,44),770,235);G.sp(T('mesure…',0,0,44),770,330)}
  const its=mele([o[2],...o[3]]).map((v,i)=>({v,sp:G.sp(R(-125,-60,250,120,30,'#fff')+T(v,0,4,66),210+i*290,545)})),c=G.choix(its,o[2],{r:120,tag:()=>'centimètre et mètre'});
  // Repères : un doigt fait environ 1 cm, un grand pas 1 m.
  const mo=async()=>{const l=[G.sp(pancarte(860,260),500,300,.2)];l[0].va({s:1},180,'back');await G.att(200);l.push(G.sp(`<path d="M-16 60V-40Q-16 -62 0 -62T16 -40V60Z" fill="#ffd3b0" stroke="${INK}" stroke-width="6"/><path d="M-16 -78H16" stroke="#e8385a" stroke-width="8"/>`+T('1 cm : la largeur d’un doigt',370,0,40),140,240,.85),G.sp(`<path d="M-46 40L0 -40L46 40" stroke="${INK}" stroke-width="14" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`+T('1 m = 100 cm : un très grand pas',385,6,38),140,365));FX.tic(3);await G.att(2800);vide(l)};
  return{...c,verbe:eq?'1 mètre, c’est…':'Quelle longueur ?',dire:[eq?'unmetre':'longueur'],aide:mo,montre:async()=>{await c.montre();await G.att(500)}};
}},
{id:'crayons',n:'Les crayons',v:'Du plus court au plus long !',fam:'mesures',but:'Ranger des longueurs',c:'#ffb3d1',m:[0,1,2,3],t:8,f(G){
  G.bg(FOND.damier('#ffb3d1','#ffbdd8',80));const k=G.v===0?3:G.v===1?4:5,ec=G.v>=2?64:90,b=250,Ls=mele([...Array(k)].map((_,i)=>b+i*ec+entre(0,12))),tri=[...Ls].sort((a,b)=>a-b),yy=pas(k,150,585);let i=0;
  const its=Ls.map((l,z)=>{const x=G.v===0?120:entre(80,Math.max(81,900-l)),c=VIVES[z%6],s=G.sp(`<path d="M0 -27H${l-44}L${l} 0L${l-44} 27H0Z" fill="${c}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><path d="M${l-44} -27L${l} 0L${l-44} 27Z" fill="#ffe3c0" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><path d="M${l-16} -9L${l} 0L${l-16} 9Z" fill="${INK}"/><path d="M0 -8H${l-50}" stroke="#fff" stroke-opacity=".45" stroke-width="8"/><rect x="-20" y="-48" width="${l+40}" height="96" fill="#0000"/>`,x,yy[z]);s.l=l;s.w=50;
    s.tap=()=>{if(l===tri[i]){s.tap=null;i++;FX.tic(i*3);G.sp(C(0,0,32,'#fff',INK,5)+T(i,0,3,44),s.x+l/2-20,s.y,.2).va({s:1},180,'back');if(i===k){G.vif=false;G.att(300).then(()=>G.juste({x:500,y:360}))}}else G.faux('erreur',s)};return s});
  const pro=()=>its.find(s=>s.l===tri[i]&&s.tap),al2=async()=>{its.forEach(s=>s.va({x:100},350));const m=G.sp(`<path d="M100 110V625" stroke="#e8385a" stroke-width="7" stroke-dasharray="16 12"/>`,0,0);await G.att(1500);m.oter()};
  return{dire:['crayons'],next:()=>{const s=pro();return s?{x:s.x+s.l/2,y:s.y,sp:s}:null},indice:al2,aide:i?null:async()=>{if(i===0)await al2();else{const s=pro();G.halo({x:s.x+s.l/2,y:s.y},70);await G.att(700)}},montre:async()=>{let s;while(s=pro()){s.tap=null;i++;FX.tic(i*3);G.sp(C(0,0,32,'#8effa8',INK,5)+T(i,0,3,44),s.x+s.l/2-20,s.y);await G.att(350)}await G.att(500)}};
}},
{id:'appoint',n:'Le compte juste',v:'Paye !',fam:'mesures',but:'Payer jusqu’à 100 € avec 20, 10, 5, 2 et 1',c:'#4cc48a',m:[1,2,3],t:10,f(G){
  G.bg(FOND.bandes('#4cc48a','#58cd95',70,40)+FOND.sol(440,'#b86b2b','#d08a48'));const V=G.m===1?[10,5,1]:G.m===2?[20,10,5,1]:[20,10,5,2,1],p=G.m===3?Math.random()<.12?100:entre(31,99):nb(G.m),min=G.m>1&&G.v>0&&Math.random()<.4;
  const glo=(q,vs=V)=>{const r=[];for(const v of vs)while(q>=v){r.push(v);q-=v}return r};let tot=0,M=[],reste=glo(p);
  G.sp(R(-150,-62,300,124,26,'#ffd21f')+T(p+' €',0,4,92),200,180);G.sp(R(-280,-120,560,240,24,'#fff7e3'),660,240);const lab=G.sp('',200,320);const ecrit=()=>lab.html(G.facile&&tot?TO(tot+' €',0,0,70,tot===p?'#8effa8':'#fff'):'');
  const xs=pas(V.length,V.length>4?110:150,V.length>4?890:850),B=V.map((v,i)=>{const s=G.sp(R(-78,-62,156,124,24,'#fff7e3')+argent(v,1.15),xs[i],545);s.v=v;s.w=70;return s});
  const place=s=>{const i=M.length;s.va({x:440+(i%5)*110,y:180+Math.floor(i/5)*62,s:.82},200)},net=()=>{M.forEach(s=>s.va({y:560,o:0},260,'in'));M=[];tot=0;reste=glo(p);ecrit()};
  const met=v=>{const b=B.find(s=>s.v===v),s=G.sp(argent(v),b.x,b.y);place(s);M.push(s);tot+=v;reste=min?(reste.splice(reste.indexOf(v),1),reste):glo(p-tot);FX.piece();ecrit()};
  B.forEach(b=>b.tap=()=>{b.bond(1.08,100);if(tot+b.v>p){if(G.faux('trop',b))G.att(300).then(net);return}if(min&&!reste.includes(b.v)){G.faux('trop de pièces',b);return}if(M.length>=19){G.faux('trop de pièces',b);G.att(300).then(net);return}met(b.v);if(tot===p){G.vif=false;G.att(350).then(()=>{FX.cloche();G.juste({x:660,y:240})})}});
  return{verbe:min?'Le moins de pièces possible !':'Paye '+p+' € !',dire:min?['moinsdepieces']:['donne','n'+p],next:()=>{const v=reste[0],b=B.find(s=>s.v===v);return b?{x:b.x,y:b.y,sp:b,vite:true}:null},
    // Par quoi commencer : la plus grosse valeur qui ne dépasse pas.
    indice:async()=>{const b=B.find(s=>s.v===glo(p-tot)[0]);if(!b)return;const h=G.halo(b,82);FX.tic(3);await G.att(1600);h.oter()},aide:async()=>{const l=glo(p),z=[G.sp(pancarte(900,190),500,400)];let t=0;for(const[i,v]of l.entries()){z.push(G.sp(argent(v,l.length>8?.7:.9),500+(i-(l.length-1)/2)*Math.min(104,820/l.length),375));t+=v;z.push(G.sp(T(t,0,0,l.length>8?28:36),500+(i-(l.length-1)/2)*Math.min(104,820/l.length),445));FX.tic(i*2);await G.att(280)}await G.att(1500);vide(z)},
    montre:async()=>{net();for(const v of glo(p)){met(v);await G.att(170)}lab.html(TO(p+' €',0,0,70,'#8effa8'));await G.att(500)}};
}},
{id:'portemonnaie',n:'Le porte-monnaie',v:'Combien d’argent ?',fam:'mesures',but:'Trouver la valeur de pièces et de billets',c:'#ff9a76',m:[1,2,3],t:9,f(G){
  G.bg(FOND.rayons('#ff9a76','#ffa687',400,300));const V=G.m===1?[10,5,1]:G.m===2?[20,10,5,1]:[20,10,5,2,1],mx=maxi(G.m);let l,s;do{l=[...Array(entre(3,G.v?7:5))].map(()=>un(V));s=l.reduce((a,b)=>a+b,0)}while(s>mx||s<6||new Set(l).size<2);l.sort((a,b)=>b-a);const ord=[...l];if(G.v)l=mele(l);
  G.sp(R(-330,-190,660,380,60,'#8a4be0')+R(-300,-160,600,320,44,'#a874f0',INK,4),370,330);G.sp(`<path d="M-330 0Q0 -90 330 0" fill="none" stroke="${INK}" stroke-width="8"/>`+C(0,-50,20,'#ffd21f'),370,150);
  const Z=l.map((v,i)=>{const pl=[4,l.length-4],r=i<4?0:1,n=r?pl[1]:Math.min(4,l.length);return Object.assign(G.sp(argent(v,1.15),370+((r?i-4:i)-(n-1)/2)*142,l.length>4?270+r*130:335),{v})});
  const c=G.choix(autour(s,3,{min:1,max:PLAF||130,plus:[l.length,s+5,s-1].slice(G.v?0:1)}).map((v,i)=>({v,sp:G.sp(R(-115,-56,230,112,30,'#fff')+T(v+' €',0,4,68),855,190+i*150)})),s,{r:105,tag:v=>v===l.length?'nombre de pièces':'erreur'});
  // On compte les gros billets d'abord.
  const co=async()=>{let t=0;const lab=G.sp('',370,520,1,0,G.H),f=[...Z];for(const v of ord){const i=f.findIndex(z=>z.v===v),z=f.splice(i,1)[0];t+=v;z.bond(1.25,180);lab.html(TO(t+' €',0,0,84,'#ffd21f'));FX.tic(Math.min(20,t/3));await G.att(430)}await G.att(1100);lab.oter()};
  return{...c,dire:['argent'],indice:async()=>{const f=[...Z];for(const v of ord){f.splice(f.findIndex(z=>z.v===v),1)[0].bond(1.3,250);FX.tic(v/2);await G.att(360)}await G.att(500)},aide:co,montre:async()=>{await co();await c.montre()}};
}},
{id:'heure',n:'Quelle heure ?',v:'Quelle heure est-il ?',fam:'mesures',but:'Lire une heure entière',c:'#c9b6ff',m:[1,2,3],t:6,f(G){
  G.bg(FOND.rayons('#c9b6ff','#d3c3ff',330,350));const h=entre(1,12);G.sp(cadran(h,{r:235,chif:G.v>=2?'quart':'tous'}),330,355);
  const pl=h===12?[6,1,11]:[12,h+1>12?1:h+1,h>1?h-1:12],op=mele([h,...pl.filter((x,i)=>x!==h&&pl.indexOf(x)===i).slice(0,2)]);
  const c=G.choix(op.map((v,i)=>({v,sp:G.sp(R(-130,-60,260,120,30,'#fff')+T(v+' h',0,4,82),800,190+i*155)})),h,{r:110,tag:v=>v===12?'grande et petite aiguille':'erreur'});
  const mo=async()=>{const a=h*TAU/12,s=G.sp(`<circle r="52" fill="#ffd21f66" stroke="#e8385a" stroke-width="10"/>`,330+188*Math.sin(a),355-188*Math.cos(a),.2);s.va({s:1},250,'back');const t=G.sp(TO('La petite aiguille : '+h+' h',0,0,50,'#ffd21f'),330,622);FX.tic(4);await G.att(2200);vide([s,t])};
  return{...c,dire:['quelleheure'],indice:async()=>{const a=h*TAU/12,s=G.sp('<circle r="50" fill="#ffd21f55" stroke="#e8385a" stroke-width="10"/>',330+76*Math.sin(a),355-76*Math.cos(a),.2),t=G.sp(TO('la petite aiguille',0,0,46,'#ffd21f'),330,622);s.va({s:1},250,'back');FX.tic(4);await G.att(2200);vide([s,t])},aide:mo,montre:async()=>{await mo();await c.montre()}};
}},
{id:'moment',n:'La journée',v:'Quelle horloge ?',fam:'mesures',but:'Associer une heure à un moment de la journée',c:'#ffd27a',m:[0,1,2,3],t:7,f(G){
  const[k,t,h,mau,ci]=un(MOM);G.bg(plein(ci)+(h===9&&k==='lit'?`<path d="M150 90A70 70 0 1 0 210 200A80 80 0 0 1 150 90Z" fill="#ffe9a8" stroke="${INK}" stroke-width="6"/>`:C(150,150,56,'#ffd21f'))+FOND.collines(560,k==='lit'?'#2d5a4a':'#6cc043'));
  G.sp(pancarte(640,130)+T(t,0,4,68),570,165);const its=mele([h,...mau]).map((v,i)=>({v,sp:G.sp(cadran(v,{r:122}),190+i*310,390)})),c=G.choix(its,h,{r:130});
  const mo=async indice=>{const l=its.map(o=>G.sp(R(-70,-36,140,72,22,o.v===h&&!indice?'#8effa8':'#fff')+T(o.v===12?'midi':o.v+' h',0,3,46),o.sp.x,572));FX.tic(3);await G.att(2300);vide(l)};
  return{...c,dire:['m_'+k],indice:()=>mo(true),aide:()=>mo(),montre:async()=>{await mo();await c.montre()}};
}},
{id:'devine',n:'Qui suis-je ?',v:'Qui suis-je ?',fam:'espace',but:'Faces du cube et du pavé',c:'#9d8cff',m:[1,2,3],t:7,f(G){
  G.bg(FOND.pois('#9d8cff','#aa9bff',24,110));const q=un(['carres','rects','roule','nb','nb']),nbq=q==='nb',so=nbq?un(['cube','pave']):{carres:'cube',rects:'pave',roule:'boule'}[q];
  const tx={carres:['J’ai 6 faces.','Ce sont des carrés.'],rects:['J’ai 6 faces.','Ce sont des rectangles.'],roule:['Je roule partout.','Je n’ai pas de face plate.']}[q];let c;
  if(nbq){G.sp(SOL[so]('#ffd21f'),500,270,1.9);c=G.choix(rep(G,mele([6,3,un([4,8])]),545),6,{r:98,tag:v=>v===3?'faces cachées oubliées':'erreur'})}
  else{G.sp(pancarte(680,210)+T(tx[0],0,-40,58)+T(tx[1],0,42,52),500,220);const L2=[so,...mele(['cube','pave','boule','cylindre','cone'].filter(x=>x!==so)).slice(0,2)],co=mele(VIVES);c=G.choix(mele(L2).map((v,i)=>({v,sp:G.sp(SOL[v](co[i]),210+i*290,490,1.35)})),so,{r:115})}
  // Le solide déplié : on voit et on compte toutes ses faces.
  const pat=async indice=>{const l=[G.sp(pancarte(760,440),500,370,.2)];l[0].va({s:1},180,'back');await G.att(200);if(so==='boule'){l.push(G.sp(SOL.boule('#ffd21f'),500,350,1.6),G.sp(T('Aucune face plate',0,0,54),500,530));await G.att(1800)}else{const W=so==='cube'?104:128,H=so==='cube'?104:72,D=so==='cube'?104:72,X=so==='cube'?450:470,F=[[0,0,W,H],[0,-(H+D)/2,W,D],[0,(H+D)/2,W,D],[-(W+D)/2,0,D,H],[(W+D)/2,0,D,H],[W+D,0,W,H]];const F2=so==='cube'?F:F.map(f=>f[2]===D&&f[3]===H?[f[0]*(1),f[1],D,H]:f);for(const[i,[x,y,w,h]]of F2.entries()){const s=G.sp(R(-w/2,-h/2,w,h,4,'#ffd21f',INK,5)+(indice?'':T(i+1,0,3,48)),X+x,360+y,.2);s.va({s:1},180,'back');l.push(s);FX.tic(i*2);await G.att(330)}if(!indice)l.push(G.sp(T('6 faces',0,0,50),730,250));await G.att(1500)}vide(l)};
  return{...c,verbe:nbq?'Combien de faces ?':'Qui suis-je ?',dire:[nbq?'nbfaces':'q_'+q],indice:async()=>{if(so==='boule'){dire('q_'+q);await G.att(2200)}else await pat(true)},aide:()=>pat(),montre:async()=>{await pat();await c.montre()}};
}},
{id:'regle',n:'La règle',v:'Trace la droite !',fam:'espace',but:'Tracer une droite qui passe par deux points',c:'#ffe9b0',m:[0,1,2,3],t:7,f(G){
  G.bg(FOND.uni('#fffdf2')+[...Array(50)].map((_,i)=>`<path d="M${-900+i*56} ${B0}V2000M${B0} ${-700+i*56}H3000" stroke="#d6e6f2" stroke-width="3"/>`).join(''));
  const k=G.v===0?2:G.m===0?3:G.v>=2?5:4,Pt=[];let g=0;while(Pt.length<k&&g++<999){const p=[entre(130,870),entre(150,570)];if(Pt.every(q=>Math.hypot(q[0]-p[0],q[1]-p[1])>230-g*.12))Pt.push(p)}
  const no=mele([...'ABCDEFG']).slice(0,k).sort(),[u,w]=[0,1],tr=G.sp('',0,0),d=(a,b,c='#2f6fe0',inf)=>{let[x1,y1]=a,[x2,y2]=b;if(inf){const f=1600/Math.max(1,Math.hypot(x2-x1,y2-y1)),dx=(x2-x1)*f,dy=(y2-y1)*f;[x1,y1,x2,y2]=[x1-dx,y1-dy,x2+dx,y2+dy]}tr.html(`<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${c}" stroke-width="12" stroke-linecap="round"/>`)};
  const pts=Pt.map((p,i)=>G.sp(`<path d="M-16 -16L16 16M16 -16L-16 16" stroke="${i<2&&G.v===0?'#e8385a':INK}" stroke-width="10" stroke-linecap="round"/>`+T(no[i],34,-34,58,'#e8385a'),...p));
  // Trois gestes valent : glisser d'un point à l'autre, tracer un trait qui passe par les deux (même en dépassant), ou toucher un point puis l'autre.
  // Sur un petit écran, la zone autour d'un point grandit pour garder la taille d'un doigt.
  const ray=Math.min(115,Math.max(80,46/(svg.getScreenCTM()?.a||1))),pres=(x,y)=>{let m=ray,r=-1;Pt.forEach((p,i)=>{const z=Math.min(Math.hypot(p[0]-x,p[1]-y),Math.hypot(p[0]+34-x,p[1]-34-y)+12);if(z<m){m=z;r=i}});return r};
  const loin=(p,a,b)=>{const X=b[0]-a[0],Y=b[1]-a[1],t=Math.max(0,Math.min(1,((p[0]-a[0])*X+(p[1]-a[1])*Y)/(X*X+Y*Y||1)));return Math.hypot(a[0]+t*X-p[0],a[1]+t*Y-p[1])};
  let dep=null,de=-1,choisi=-1;const rond=i=>tr.html(`<circle cx="${Pt[i][0]}" cy="${Pt[i][1]}" r="36" fill="#2f6fe033" stroke="#2f6fe0" stroke-width="8"/>`);
  const juge=(a,f)=>{choisi=-1;if(a<2&&f<2){d(Pt[0],Pt[1],'#2bb84f',true);G.vif=false;FX.cloche();G.att(300).then(()=>G.juste({x:(Pt[0][0]+Pt[1][0])/2,y:(Pt[0][1]+Pt[1][1])/2}))}else{d(Pt[a],Pt[f],'#e8385a');G.att(500).then(()=>{if(!dep&&choisi<0&&!G.fini)tr.html('')});G.faux('erreur')}};
  return{verbe:`La droite ${no[0]} ${no[1]} !`,dire:['droite2','l'+no[0]+no[1]],bas(x,y){dep=[x,y];de=pres(x,y);if(de>=0){FX.clic();if(choisi<0)rond(de)}},bouge(x,y){if(dep&&Math.hypot(x-dep[0],y-dep[1])>=30)d(de>=0?Pt[de]:dep,[x,y])},
    haut(x,y){if(!dep)return;const s=dep,a=de,f=pres(x,y);dep=null;de=-1;
      if(Math.hypot(x-s[0],y-s[1])<30||a>=0&&a===f){if(a<0){choisi=-1;tr.html('')}else if(choisi>=0&&choisi!==a)juge(choisi,a);else{choisi=a;rond(a)}return}
      if([0,1].every(i=>loin(Pt[i],s,[x,y])<45))return juge(0,1);
      if(a>=0&&f>=0)return juge(a,f);
      const l=Pt.map((p,i)=>[loin(p,a>=0?Pt[a]:s,f>=0?Pt[f]:[x,y]),i]).filter(o=>o[0]<ray*.8).sort((p,q)=>p[0]-q[0]).map(o=>o[1]);
      if(l.includes(0)&&l.includes(1))juge(0,1);else if(l.length>1)juge(l[0],l[1]);else{choisi=-1;tr.html('');pts.forEach(p=>p.bond(1.25,260))}},
    next:()=>({de:Pt[u],a:Pt[w]}),indice:async()=>{const h=G.halo({x:Pt[0][0],y:Pt[0][1]},44);FX.tic(3);await G.att(1600);h.oter()},montre:async()=>{d(Pt[0],Pt[1],'#2bb84f',true);FX.tic(5);await G.att(900)}};
}},
{id:'geoplan',n:'Le dernier coin',v:'Finis la figure !',fam:'espace',but:'Construire un carré, un rectangle',c:'#7b6cf0',m:[0,1,2,3],t:6,f(G){
  G.bg(FOND.uni('#7b6cf0'));const K=8,L3=5,z=100,X=i=>150+i*z,Y=j=>150+j*100;let S,car;
  for(let i=0;i<K;i++)for(let j=0;j<L3;j++)G.sp(`<circle r="9" fill="#fff" stroke="${INK}" stroke-width="4"/>`,X(i),Y(j));
  do{car=Math.random()<.5;let u,v;if(G.m>=2&&G.v>=1&&Math.random()<.45){const[a,b]=un([[1,1],[2,1],[1,2]]),k=car?1:un([1,2]);u=[a,b];v=[-b*k,a*k];if(!car&&k===1)car=true}else{const a=entre(1,4),b=car?a:entre(1,4);if(!car&&a===b)continue;u=[a,0];v=[0,b]}
    const o=[al(K),al(L3)];S=[o,[o[0]+u[0],o[1]+u[1]],[o[0]+u[0]+v[0],o[1]+u[1]+v[1]],[o[0]+v[0],o[1]+v[1]]]}while(!S||S.some(([a,b])=>a<0||b<0||a>=K||b>=L3)||Math.hypot(S[1][0]-S[0][0],S[1][1]-S[0][1])+Math.hypot(S[2][0]-S[1][0],S[2][1]-S[1][1])<2.8);
  const r=al(4);S=[1,2,3,0].map(i=>S[(i+r)%4]);const B=S[3],q=S.map(([a,b])=>[X(a),Y(b)]),li=(l,c,f)=>`<path d="M${l.map(p=>p.join(' ')).join('L')}${f?'Z':''}" fill="${f?c+'55':'none'}" stroke="${c}" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/>`;
  const fig=G.sp(li([q[0],q[1],q[2]],'#ffd21f')+q.slice(0,3).map(p=>C(p[0],p[1],15,'#ffd21f')).join(''),0,0);fig.el.style.pointerEvents='none';const fin=c=>fig.html(li(q,c,true)+q.map(p=>C(p[0],p[1],15,c)).join(''));
  return{verbe:car?'Finis le carré !':'Finis le rectangle !',dire:[car?'fincarre':'finrect'],bas(x,y){const i=Math.round((x-150)/z),j=Math.round((y-150)/100);if(i<0||j<0||i>=K||j>=L3||Math.hypot(X(i)-x,Y(j)-y)>56||S.slice(0,3).some(s=>s[0]===i&&s[1]===j))return;
      if(i===B[0]&&j===B[1]){G.vif=false;fin('#4fe07a');FX.cloche();G.att(350).then(()=>G.juste({x:(q[0][0]+q[2][0])/2,y:(q[0][1]+q[2][1])/2}))}else{const e=G.sp(li([q[0],[X(i),Y(j)],q[2]],'#ff5f8f'),0,0);G.att(700).then(()=>e.oter());G.faux('erreur')}},
    next:()=>({x:q[3][0],y:q[3][1]}),// Le côté qui manque part dans la même direction que celui d'en face.
    indice:async()=>{const dx=q[0][0]-q[1][0],dy=q[0][1]-q[1][1],m=900/Math.hypot(dx,dy),s=G.sp(`<path d="M${q[2].join(' ')}l${dx*m} ${dy*m}" stroke="#ffd21f" stroke-width="9" stroke-linecap="round" stroke-dasharray="4 20"/>`,0,0);s.el.style.pointerEvents='none';FX.tic(3);await G.att(2100);s.oter()},montre:async()=>{fin('#8effa8');FX.tic(6);await G.att(900)}};
}},
{id:'code',n:'Le robot obéit',v:'Où arrive le robot ?',fam:'espace',but:'Avancer, tourner à droite, tourner à gauche',c:'#ffb01f',m:[1,2,3],t:12,f(G){
  G.bg(FOND.pois('#ffb01f','#ffba3b',14,80));const K=5,Lg=4,z=112,X=50,Y=110,p=(c,l)=>[X+c*z+z/2,Y+l*z+z/2],DV=[[0,-1],[1,0],[0,1],[-1,0]],suivre=G.bs?.suivre||(G.m===1?Math.random()<.5:Math.random()<.65),OK=(c,l)=>c>=0&&l>=0&&c<K&&l<Lg;let S,cmd,e;
  // Chaque ordre est vu du robot : sa droite n'est pas toujours la nôtre.
  const N=G.bs?.N||[3,3,4,5][G.v]+(G.m===3?1:0);for(let t=0;;t++){S=[al(K),al(Lg),al(4)];e=[...S];cmd=[];let bon=true,tour_=0;while(cmd.length<N){if(cmd.length%2===0){const k=entre(1,2),c=e[0]+DV[e[2]][0]*k,l=e[1]+DV[e[2]][1]*k;if(!OK(c,l)){bon=false;break}e=[c,l,e[2]];cmd.push(k)}else{const g=un(['D','G']);e=[e[0],e[1],(e[2]+(g==='D'?1:3))%4];cmd.push(g);tour_++}}if(bon&&(e[0]!==S[0]||e[1]!==S[1])||t>900)break}
  if(typeof cmd[cmd.length-1]==='string')cmd.pop();
  G.sp(R(-12,-12,K*z+24,Lg*z+24,20,'#fff7e3'),X,Y);const cases=[];for(let i=0;i<K;i++)for(let j=0;j<Lg;j++){const s=G.sp(R(-z/2+3,-z/2+3,z-6,z-6,8,(i+j)%2?'#fff':'#f0e6cf',INK,3),...p(i,j));s.w=30;cases.push({v:i+','+j,sp:s})}
  const but=e[0]+','+e[1],ro=G.sp(R(-34,-30,68,66,18,'#2fb5e8')+`<path d="M-22 -30L0 -56L22 -30Z" fill="#ffd21f" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`+oeil(-14,-10,9,0,-3)+oeil(14,-10,9,0,-3)+C(-40,6,9,'#8d9cc4',INK,4)+C(40,6,9,'#8d9cc4',INK,4),...p(S[0],S[1]),1,S[2]*90);ro.el.style.pointerEvents='none';
  const tourne=d=>`<path d="${d==='D'?'M-18 24V2Q-18 -14 -2 -14H16M4 -30L22 -14L4 2':'M18 24V2Q18 -14 2 -14H-16M-4 -30L-22 -14L-4 2'}" stroke="${INK}" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  let q=[...S];const va=async(c,ms=300)=>{if(typeof c==='number')for(let i=0;i<c;i++){q=[q[0]+DV[q[2]][0],q[1]+DV[q[2]][1],q[2]];const[x,y]=p(q[0],q[1]);FX.tic(4);await ro.va({x,y},ms)}else{const s=c==='D'?1:-1;q=[q[0],q[1],(q[2]+s+4)%4];FX.clic();await ro.va({r:ro.r+s*90},ms)}},remet=()=>{q=[...S];const[x,y]=p(S[0],S[1]);ro.set({x,y,r:S[2]*90})};
  if(suivre){const h=Math.min(92,500/cmd.length),ca=cmd.map((c,i)=>G.sp(R(-150,-h/2+4,300,h-8,16,typeof c==='number'?'#fff':'#ffd9e6')+`<g transform="translate(-108 0) scale(${h/100})">${typeof c==='number'?fleche(0):tourne(c)}</g>`+T(typeof c==='number'?'avance de '+c:c==='D'?'à droite':'à gauche',34,3,38),810,125+h/2+i*h));
    const jo=async(nb=99)=>{remet();for(const[i,c]of cmd.slice(0,nb).entries()){ca[i].bond(1.06,200);await va(c,260);await G.att(140)}await G.att(600)},c=G.choix(cases,but,{r:36,gagne:()=>jo(),tag:()=>'erreur'});
    const mir=[...S];cmd.forEach(k=>{if(typeof k==='number'){mir[0]+=DV[mir[2]][0]*k;mir[1]+=DV[mir[2]][1]*k}else mir[2]=(mir[2]+(k==='D'?3:1))%4});cases.forEach(o=>{const t=o.sp.tap;o.sp.tap=()=>{if(o.v===mir[0]+','+mir[1]&&o.v!==but)G.faux('gauche-droite',o.sp);else t()}});
    // Cauchemar : les ordres s'affichent tous d'un coup puis disparaissent, et le robot n'arrive qu'après : on ne peut pas suivre le trajet en même temps.
    if(G.bs?.defile){cases.forEach(o=>{const t=o.sp.tap;o.sp.tap=()=>{if(!G.attend)t()}});const x=c.next;c.next=()=>G.attend?null:x();G.bs.defile(ca,ro)}
    // Adulte : le chemin se dessine sous le robot, et l'explication dit où il finit.
    const trace=()=>{const q0=q;q=[...S];const l=[p(q[0],q[1])];for(const k of cmd)if(typeof k==='number'){q=[q[0]+DV[q[2]][0]*k,q[1]+DV[q[2]][1]*k,q[2]];l.push(p(q[0],q[1]))}else q=[q[0],q[1],(q[2]+(k==='D'?1:3))%4];q=q0;G.sp(`<path d="M${l.map(x=>x.join(' ')).join('L')}" fill="none" stroke="#2bb84f" stroke-width="14" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="2 26"/>`,0,0);ro.devant()};
    const dx=e[0]-S[0],dy=e[1]-S[1],ca_=(n,o)=>Math.abs(n)+(Math.abs(n)>1?' cases ':' case ')+o,exp=()=>['Droite et gauche : du point de vue du robot.',['Arrivée : '+[dx&&ca_(dx,dx>0?'à droite':'à gauche'),dy&&ca_(dy,dy>0?'plus bas':'plus haut')].filter(Boolean).join(' et ')+' du départ'.replace('du',dy?'que le':'du')]];
    return{...c,exp,expy:e[1]>1?170:620,dire:['suis'],indice:async()=>{await jo(2);remet()},aide:async()=>{await jo();remet()},montre:async()=>{if(G.j.adulte)trace();await jo();G.halo(cases.find(o=>o.v===but).sp,54);await G.att(500)}}}
  G.sp(`<g class="pulse">${OBJ.etoile}</g>`,...p(e[0],e[1]),1.2);ro.devant();let occ=false;const fin=()=>{if(q[0]===e[0]&&q[1]===e[1]){G.vif=false;G.juste(ro)}};
  const B=[['G',685],['A',810],['D',935]].map(([k,x])=>{const s=G.sp(R(-56,-90,112,180,28,k==='A'?'#fff':'#ffd9e6')+(k==='A'?fleche():tourne(k))+T(k==='A'?'avance':k==='D'?'droite':'gauche',0,64,29),x,330);s.k=k;s.w=52;s.tap=()=>{if(occ)return;s.bond(1.08,90);if(k==='A'&&!OK(q[0]+DV[q[2]][0],q[1]+DV[q[2]][1])){G.faux('obstacle',ro);return}occ=true;va(k==='A'?1:k,130).then(()=>{occ=false;fin()})};return s});
  const route=()=>{const V=new Map([[q.join(),null]]),F=[q];while(F.length){const c=F.shift();if(c[0]===e[0]&&c[1]===e[1]){let r=[],k=c.join();while(V.get(k)){r.unshift(V.get(k)[1]);k=V.get(k)[0]}return r}for(const k of ['A','D','G']){const n=k==='A'?[c[0]+DV[c[2]][0],c[1]+DV[c[2]][1],c[2]]:[c[0],c[1],(c[2]+(k==='D'?1:3))%4];if(!OK(n[0],n[1])||V.has(n.join()))continue;V.set(n.join(),[c.join(),k]);F.push(n)}}return[]};
  return{verbe:'Guide le robot !',dire:['guide'],next:()=>{if(occ)return null;const k=route()[0],s=B.find(s=>s.k===k);return s?{x:s.x,y:s.y,sp:s,vite:true}:null},montre:async()=>{while(occ)await G.att(50);for(const k of route())await va(k==='A'?1:k,200)}};
}},
{id:'plan',n:'Le plan de la classe',v:'Où est-ce sur le plan ?',fam:'espace',but:'Se repérer sur un plan',c:'#a9d8a0',m:[0,1,2,3],t:7,f(G){
  G.bg(FOND.uni('#cfe8f7')+`<rect x="${B0}" y="300" width="${BW}" height="2000" fill="#e6c492"/><path d="M${B0} 300H3000" stroke="${INK}" stroke-width="6"/>`);const Lg=G.m===0?2:3,Kc=3,cible=al(Lg*Kc),tete=G.m>=2&&G.v>=2&&Math.random()<.5;
  // À gauche la classe vue de derrière : le tableau est au fond. À droite, le plan vu du plafond.
  G.sp(R(-120,-44,240,88,8,'#2f5d50','#8a5a34',9)+T('12',0,2,40,'#fff'),250,190);const PY=Lg===2?[340,490]:[320,415,535],PS=Lg===2?[.75,1.1]:[.6,.8,1.05];
  for(let l=0;l<Lg;l++)for(let c=0;c<Kc;c++){const i=l*Kc+c,x=255+(c-1)*150*PS[l],y=PY[l],s=G.sp((i===cible?`<g transform="translate(0 -60) scale(.95)">${perso(0)}</g>`:'')+`<path d="M-62 -8H62L74 18H-74Z" fill="#d9964a" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><path d="M-66 18V62M66 18V62" stroke="${INK}" stroke-width="8"/>`,x,y,PS[l]);if(i===cible)s.cl('saute')}
  G.sp(R(-215,-245,430,490,16,'#fff')+T('PLAN',0,tete?-218:222,28,'#8b86a3'),750,360);const yT=tete?548:162;G.sp(R(-100,-17,200,34,6,'#2f5d50',INK,5)+T('tableau',0,2,24,'#fff'),750,yT);
  const its=[];for(let l=0;l<Lg;l++)for(let c=0;c<Kc;c++){const h=Lg===2?150:112;its.push({v:l*Kc+c,sp:G.sp(R(-52,-34,104,68,10,'#ffe3a3',INK,5),750+(c-1)*(tete?-128:128),tete?478-l*h:Lg===2?265+l*h:245+l*h)})}
  const ty=v=>{const a=v%Kc,b=cible%Kc;return Math.floor(v/Kc)===Math.floor(cible/Kc)&&a+b===2?'gauche-droite':'erreur'},c=G.choix(its,cible,{r:56,tag:ty,gagne:async it=>{it.sp.html(R(-52,-34,104,68,10,'#8effa8',INK,5)+`<g transform="scale(.5)">${perso(0)}</g>`);FX.pose(5);await G.att(250)}});
  const li=async()=>{const r=Math.floor(cible/Kc),q=['au premier rang','au deuxième rang','au troisième rang'][r],w=['à gauche','au milieu','à droite'][cible%Kc],l=[G.sp(TO(q,0,0,50),500,590),G.sp(TO(w,0,0,50,'#ffd21f'),500,640)];its.filter(o=>Math.floor(o.v/Kc)===r).forEach(o=>o.sp.bond(1.15,400));FX.tic(3);await G.att(2200);vide(l)};
  return{...c,dire:['plan'],indice:async()=>{const h=[G.halo({x:250,y:190},90),G.halo({x:750,y:yT},60)];FX.tic(3);await G.att(1900);vide(h)},aide:li,montre:async()=>{await li();await c.montre()}};
}},
{id:'briques',n:'Le même château',v:'Construis pareil !',fam:'espace',but:'Reproduire un assemblage de cubes',c:'#8fd3f4',m:[0,1,2,3],t:9,f(G){
  G.bg(FOND.ciel('#8fd3f4')+FOND.sol(560,'#e6c98a','#f3dca8'));const K=G.m===0?3:4,H=[...Array(K)].map(()=>entre(1,G.m===0?3:4)),z=K===3?96:84,u=z/88*.98,y0=520,xg=i=>240+(i-(K-1)/2)*z,xd=i=>750+(i-(K-1)/2)*z,n=Array(K).fill(0),co=mele(VIVES);if(new Set(H).size===1)H[0]=H[0]%3+1;
  // Couleurs par étage au départ, une seule couleur quand c'est plus dur.
  const cub=(x,i,h)=>G.sp(SOL.cube(G.v>=2?co[0]:co[i]),x,y0-h*z,u);for(let i=K-1;i>=0;i--)for(let h=0;h<H[i];h++)cub(xg(i),i,h).devant();const ligne=H.map((_,i)=>i);void ligne;
  G.sp(T('modèle',0,0,40),240,600);G.sp(`<path d="M-26 0H22M4 -20L26 0L4 20" stroke="#e8385a" stroke-width="13" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,492,400);
  const B=H.map((_,i)=>{const s=G.sp(R(-z/2+3,-(z*4+40),z-6,z*4+100,14,'#ffffff55',INK,3)+T('+',0,34,56),xd(i),y0+10);s.w=0;return s}),pile=G.sp('',0,0);const pose=(i,c)=>{n[i]++;const l=[];for(let a=K-1;a>=0;a--)for(let h=0;h<n[a];h++)l.push(`<g transform="translate(${xd(a)} ${y0-h*z}) scale(${u})">${SOL.cube(c||(G.v>=2?co[0]:co[a]))}</g>`);pile.html(l.join(''));FX.pose(n[i]*2)};pile.el.style.pointerEvents='none';
  B.forEach((b,i)=>b.tap=()=>{if(n[i]>=H[i]){er=i;G.faux(H[K-1-i]>n[i]?'gauche-droite':'trop',b);return}pose(i);if(n.every((v,j)=>v===H[j])){G.vif=false;G.att(300).then(()=>G.juste({x:750,y:400}))}});
  let er=0;const pro=()=>n.findIndex((v,i)=>v<H[i]);
  return{dire:['briques'],next:()=>{const i=pro();return i<0?null:{x:xd(i),y:y0+30,sp:B[i],vite:true}},indice:async()=>{const h=G.sp(R(-z/2-6,-H[er]*z-28,z+12,H[er]*z+66,18,'none','#e8385a',9),xg(er),y0+10);FX.tic(3);await G.att(2000);h.oter()},aide:async()=>{const l=[];for(let i=0;i<K;i++){l.push(G.sp(TO(H[i],0,0,60,'#ffd21f'),xg(i),y0-H[i]*z-20));FX.tic(i*3);await G.att(330)}await G.att(1100);vide(l)},montre:async()=>{let i;while((i=pro())>=0){pose(i);await G.att(150)}await G.att(500)}};
}},
{id:'sondage',n:'L’enquête',v:'Monte les barres !',fam:'mesures',but:'Construire un diagramme en barres',c:'#d7c8ff',m:[0,1,2,3],t:12,f(G){
  G.bg(FOND.uni('#d7c8ff')+FOND.pois('#d7c8ff','#cdbcfb',14,80));const K=G.m===0?2:3,ic=mele([OBJ.pomme,OBJ.etoile,OBJ.poussin,OBJ.poisson]).slice(0,K),H=mele([1,2,3,4,5,6]).slice(0,K),u=62,Y0=540,X=555,lx=i=>X+(i+.5)*(400/K);
  G.sp(R(-225,-235,450,470,24,'#fff'),265,360);const tous=mele(H.flatMap((h,i)=>Array(h).fill(i))),ob=tous.map((i,k)=>Object.assign(G.sp(ic[i],115+(k%4)*100+entre(-8,8),195+Math.floor(k/4)*(tous.length>12?82:100)+entre(-6,6),.92),{i}));
  G.sp(R(0,0,400,u*6+14,10,'#fff',INK,5)+[...Array(6)].map((_,i)=>`<path d="M0 ${14+i*u}H400" stroke="#9aa4d8" stroke-width="3"/>`).join(''),X,Y0-u*6-14);for(let i=0;i<=6;i++)G.sp(T(i,0,2,34),X-26,Y0-i*u);const ba=H.map((_,i)=>{G.sp(`<g transform="scale(.9)">${ic[i]}</g>`,lx(i),Y0+48);return G.sp('',lx(i),Y0)}),fait=new Set();
  const met=(i,h,c)=>ba[i].html(h?R(-46,-h*u,92,h*u,6,c,INK,5):'');
  return{dire:['sondage'],bas(x,y){if(x<X||x>X+400||y<Y0-u*6-30||y>Y0+20)return;const i=Math.min(K-1,Math.floor((x-X)/(400/K))),h=Math.max(1,Math.min(6,Math.ceil((Y0-y)/u)));if(fait.has(i))return;if(h===H[i]){fait.add(i);met(i,h,VIVES[i]);FX.tic(h*2);ba[i].bond(1.05);if(fait.size===K){G.vif=false;G.att(300).then(()=>G.juste({x:755,y:380}))}}else{met(i,h,'#ffb3b3');G.att(600).then(()=>fait.has(i)||met(i,0));G.faux('erreur')}},
    next:()=>{const i=H.findIndex((_,i)=>!fait.has(i));return i<0?null:{x:lx(i),y:Y0-(H[i]-.5)*u}},
    indice:async()=>{const i=H.findIndex((_,i)=>!fait.has(i));ob.forEach(o=>o.set({o:o.i===i?1:.2}));for(const o of ob)if(o.i===i){o.bond(1.25,180);FX.tic(2);await G.att(220)}await G.att(1100);ob.forEach(o=>o.set({o:1}))},aide:async()=>{const i=H.findIndex((_,i)=>!fait.has(i));let n=0;const l=[];ob.forEach(o=>o.set({o:o.i===i?1:.2}));for(const o of ob)if(o.i===i){l.push(G.sp(TO(++n,0,0,50),o.x,o.y));FX.tic(n);await G.att(260)}await G.att(1000);vide(l);ob.forEach(o=>o.set({o:1}))},montre:async()=>{for(let i=0;i<K;i++){met(i,H[i],'#8effa8');FX.tic(H[i]);await G.att(300)}await G.att(500)}};
}},
];
L.forEach(j=>{if('crayons appoint regle geoplan code briques sondage rang20 cles'.split(' ').includes(j.id))GESTES[j.id]=1});
// Avant les deux boss, pour garder l'ordre des familles dans la page « Tous les jeux ».
JEUX.splice(JEUX.findIndex(j=>j.boss),0,...L);JEUX.forEach((j,i)=>j.i=i);
Object.assign(ERREURS,{'plus pour moins':'a additionné au lieu de soustraire','signe inversé':'signes < et > inversés','rang décalé':'s’est trompé d’un rang','a tout additionné':'a additionné tous les nombres du problème','centimètre et mètre':'centimètre et mètre','trop de pièces':'n’a pas pris le moins de pièces','grande et petite aiguille':'a lu la grande aiguille','faces cachées oubliées':'n’a pas compté les faces cachées'});
}
