// Moteur : horloge, sprites, toucher, mini-jeu en cours, enchaînement façon « micro-jeux ».
const NS='http://www.w3.org/2000/svg',$id=i=>document.getElementById(i),zone=$id('jeu'),svg=$id('repere');
// Numéro affiché en bas de l'accueil : l'augmenter à chaque publication, ici et dans les « ?v= » d'index.html (site).
const VERSION=30;
const TM={rate:1};window.TM=TM; // rate : accélère l'horloge pour les tests
const al=n=>Math.floor(Math.random()*n),entre=(a,b)=>a+al(b-a+1),mele=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=al(i+1);[a[i],a[j]]=[a[j],a[i]]}return a},un=a=>a[al(a.length)];
// Hors iPad et iPhone, les calques séparés font clignoter les transitions (Chrome) : tout est dessiné dans un seul calque, et le robot et les rayons sont animés ici, pas en CSS.
const iOS=!!window.CSS?.supports?.('-webkit-touch-callout','none');if(!iOS)document.body.classList.add('uni');
const calme=matchMedia('(prefers-reduced-motion:reduce)').matches;
const EASE={out:t=>1-(1-t)**3,in:t=>t*t*t,io:t=>t<.5?4*t*t*t:1-(-2*t+2)**3/2,lin:t=>t,back:t=>1+2.7*(t-1)**3+1.7*(t-1)**2};

// ---------- rythmes ----------
const RYTHMES=[
  {n:'Lent',f:3.4,bpm:104,x:1},
  {n:'Moyen',f:2.2,bpm:120,x:2},
  {n:'Rapide',f:1.45,bpm:138,x:3},
  {n:'Extrême',f:1,bpm:156,x:4},
  // Même vitesse et mêmes jeux difficiles qu'Éclair (v:3), avec trois essais. En dernier pour garder les étoiles déjà gagnées.
  {n:'Extrême',f:1,bpm:156,v:3,x:4}, // ancien rythme « Fusée », gardé pour lire les vieux records
];
const MONDES=[
  {n:'1 à 10',max:10,c:'#ff5f8f'},
  {n:'jusqu’à 39',max:39,c:'#2fb5e8'},
  {n:'jusqu’à 69',max:69,c:'#4fc64f'},
  {n:'jusqu’à 100',max:99,c:'#a06bff'},
  // Joueur « Adulte »
  {n:'Costaud',ex:'7×8',max:99,c:'#ff8a1f'},
  {n:'Expert',ex:'17×6',max:99,c:'#ff5f8f'},
  {n:'Génie',ex:'24×15',max:99,c:'#2fb5e8'},
];
// Certains chapitres s'arrêtent à un nombre qui n'est pas dans cette liste (59, 79) : PLAF, posé par le mini-jeu en cours, passe alors devant.
let PLAF=0;const maxi=m=>PLAF||MONDES[m].max;
// Deux choses distinctes. Le droit à l'erreur vaut DANS un mini-jeu : t essais avant qu'il soit perdu, x ce que les points valent en échange.
// Les cœurs comptent les mini-jeux perdus : un cœur permet d'en perdre un. Partie : 3 cœurs. Sans fin : aucun au départ, un par boss battu.
// Niveaux de chaque joueur. m : taille des nombres (un tirage par mini-jeu), v : vitesse, t : essais par mini-jeu (erreurs permises + 1).
// Les nombres grandissent d'abord, la vitesse ensuite. Chaque niveau garde un couple m-v à lui : c'est la clé de son record de Survie.
const NIVEAUX={
  enfant:[{m:[0],v:0,t:3,n:'Petits nombres'},{m:[1,2],v:0,t:2,n:'Nombres moyens'},{m:[3],v:0,t:2,n:'Grands nombres'},{m:[3],v:2,t:2,n:'Rapide'},{m:[3],v:3,t:1,n:'Extrême'}],
  // Adulte : même rythme et même accélération à tous les niveaux (a : l'allure jouée). Seuls changent les calculs et les erreurs permises. v ne sert plus qu'à la clé des records.
  adulte:[{m:[4],v:1,t:3,n:'Facile'},{m:[5],v:2,t:2,n:'Moyen'},{m:[6],v:2,t:2,n:'Difficile'},{m:[6],v:3,t:1,n:'Hardcore'},
    // Ultra hardcore : tous les réglages de Hardcore (calculs, temps, erreurs), mais (s) dès que la réponse est un nombre, rien n'est proposé : on le tape (clavier, adultes.js). Les autres jeux sont ceux de Hardcore.
    // La frappe est comprise dans le temps de Hardcore, mais une réponse à taper garde toujours au moins 4 s. Les jeux qui se gagnaient trop au hasard ont leur version (G.ultra, adultes.js).
    {m:[6],v:4,t:1,s:true,n:'Ultra hardcore'},
    // Cauchemar (i) : Ultra hardcore, avec en plus quelque chose à retenir dans chaque jeu (G.inferno, adultes.js). Le temps pour retenir et le temps pour répondre, ensemble, ne dépassent pas celui d'Ultra hardcore (inferno-temps.js), sauf pour les conversions, plus dures.
    // sans : « Coup d'œil » n'y est pas, il tient plus de la chance que de l'adresse.
    {m:[6],v:5,t:1,s:true,i:true,sans:['a_oeil'],n:'Cauchemar'}].map(L=>({...L,a:2})),
};
// Survie enfant : les trois difficultés de l'Aventure, plus « Extrême ». Les nombres grandissent à chaque boss battu (VAGUES : taille des jeux, plafond), le temps baisse de 20 %.
// d : la vague de départ. Extrême commence aux grands nombres, très vite, avec des calculs qui restent simples : même un adulte s'y amuse.
// sans : les jeux dont la taille va déjà plus haut attendent la vague suivante.
const VAGUES=[{m:1,rg:20,n:20,sans:'puzzle ascenseur ouvre emballe relie droite histoires machine'.split(' ')},{m:2,rg:69,n:69,sans:['cles']},{m:3,n:100}];
const SURVIE=[{n:'Tranquille',v:0,t:3,d:0},{n:'Normal',v:1,t:2,d:0},{n:'Expert',v:2,t:1,d:0},{n:'Extrême',v:3,t:1,d:2}];
const vague=(L,niv)=>VAGUES[Math.min(VAGUES.length-1,L.d+niv-1)];
// Les niveaux de la Survie, leur choix et la clé de leur record, pour les deux joueurs.
const niveauxS=(jo=JO)=>jo==='enfant'?SURVIE:NIVEAUX.adulte,lvS=()=>JO==='enfant'?(SURVIE[P.sv]?P.sv:0):P.lv,cleS=lv=>{const L=niveauxS()[lv];return JO==='enfant'?[SAISON.enfant,3,L.v]:[SAISON.cle,mRef(L),L.v]};
const niveau=(lv=P.lv)=>NIVEAUX[JO][lv]||NIVEAUX[JO][0],mRef=L=>L.m[L.m.length-1];
// L'aventure : quinze chapitres, trois pour chacune des cinq périodes de l'année. Un jeu arrive quand sa notion a pu être vue en classe, jamais avant.
// k : numéro sous lequel les étoiles sont gardées. Il suit le chapitre quand l'ordre change, donc ne jamais le modifier ni réutiliser celui d'un autre (prochain libre : 15).
// j : jeux du chapitre avec leur taille de nombres, puis un réglage après « : », un plafond (59) ou une sorte de calcul (dix). boss : [jeu, taille, réglages].
// « croco2:79 » : le jeu, la taille de ses nombres, son réglage.
const lisJeux=l=>l.split(' ').map(x=>{const[,id,m,rg]=x.match(/^(\w+)(\d)(?::(\w+))?$/);return[id,+m,rg]});
const CHAPITRES=[
  // Période 1
  {k:0,n:'Compter jusqu’à 20',c:'#ff5f8f',j:'ballons0:10 frotte1:20 pluie1:20 croco1:20 ninja1:20 train1:20 grenouille1:20 frise1:20 course0',bn:'Le volcan',boss:['volcan',1,{max:20}]},
  {k:1,n:'Ajouter, enlever, faire 10',c:'#4fc64f',j:'oeufs1:vingt bulles0 taupes1:vingt biscuits1:vingt moins1:vingt eclair1:vingt eclairmoins1:vingt trou1:vingt bus1:vingt avantapres1:vingt repare1:vingt',bn:'Les petites météorites',boss:['meteores',1,{mode:'sans',c:['#4fc64f','#c9f5b0'],f:'#1f5a3a',f2:'#266b45'}]},
  {k:12,n:'Premiers doubles et positions',c:'#2fb5e8',j:'coccinelle1 papillon1 cles1 doubleclair1 position1 voiture0 motif0',bn:'Le géant des doubles',boss:['geant',1,{types:['double','miroir'],c:['#2fb5e8','#b5e8ff'],f:'#2b2a6b',f2:'#353480'}]},
  // Période 2
  {k:3,n:'Les dizaines et la monnaie',c:'#ff8a1f',j:'ouvre1 emballe1 ballons2:59 fusee2:59 flechettes2:59 coffre2:59 cartes2:59 du2:59 pareil2:59 monnaie2:59 portemonnaie2:59',bn:'Le géant des dizaines',boss:['geant',2,{max:59,types:['barres','dit','sous','barres'],c:['#ff8a1f','#ffd09a'],f:'#6b2a14',f2:'#7d341b'}]},
  {k:13,n:'Comparer : plus petit, plus grand',c:'#ffc928',j:'croco2:79 signe2:79 crocos2:79 ninja2:79 train2:79 entre2:79 droite2:79 frise2:79 grenouille2:79',bn:'Le voleur de signes',boss:['voleur',2,{max:79,c:['#ff8a1f','#ffd09a'],f:'#5a2f08',f2:'#6b3a0a'}]},
  {k:4,n:'Les doubles et les tables',c:'#a06bff',j:'coccinelle1:20 papillon1:20 cles1:20 doubleclair1:20 dixplus1 eclair1:20 eclairmoins1:20 trou2 taupes1:20 bulles1:20 avantapres1:20 repare1:20',bn:'La pluie de météorites',boss:['meteores',1,{mode:'vingt',c:['#a06bff','#dcc8ff']}]},
  // Période 3
  {k:6,n:'Les nombres jusqu’à 100',c:'#ff5f8f',j:'puzzle3 ascenseur3 droite3 entre3 signe3 crocos3 fusee3 coffre3:dix cartes3 machine3:dix',bn:'La grande montagne',boss:['volcan',3,{c:['#1f2f7a','#182560','#111a48']}]},
  {k:5,n:'Longueurs et centimètres',c:'#8fd44e',j:'serpents1 crayons1 chenille1 chenille3 trait2 droite2',bn:'Le géant mesureur',boss:['geant',1,{types:['cm','cm','long'],c:['#7ac23a','#d8f7b8'],f:'#24503a',f2:'#2c6046'}]},
  {k:8,n:'Solides et quadrillage',c:'#ffc928',j:'solides2 objets2 faces2 devine2 cubes2 briques2 plan2 copie2',bn:'Le monstre des solides',boss:['geant',2,{types:['solide'],c:['#f2b619','#fff0b0'],f:'#5c3d0a',f2:'#6e4a10'}]},
  // Période 4
  {k:7,n:'Calculer jusqu’à 100',c:'#2fb5e8',j:'colonnes3 machine3 taupes3 moins3 dixplus3 trou3 vrai3 bulles3 oeufs3 avantapres3 repare3',bn:'La tempête de météorites',boss:['meteores',3,{mode:'diz',c:['#2fb5e8','#b5e8ff'],f:'#3a1456',f2:'#5a2a82'}]},
  {k:2,n:'Formes, règle et mètre',c:'#ff8a1f',j:'formes2 encastre2 sommets2 aligne2 regle2 geoplan2 metre2',bn:'Le géant des formes',boss:['geant',2,{types:['cotes','sommets'],c:['#ff8a1f','#ffd09a'],f:'#2b2a6b',f2:'#353480'}]},
  {k:14,n:'Partages, rangs et nombres en lettres',c:'#4fc64f',j:'assiettes2 sachets2 memepart2 chocolat2 papillon2:moitie mots2:59 rang203',bn:'Le géant gourmand',boss:['geant',2,{types:['fois','moitie','manque'],c:['#ff5f8f','#ffc2d6'],f:'#6b1f4a',f2:'#7d2858'}]},
  // Période 5
  {k:9,n:'Heure, balance et monnaie',c:'#a06bff',j:'horloge3 heure3 moment2 balance2 bourse3 appoint3 rendu3',bn:'Le géant pressé',boss:['geant',2,{types:['sous','heure'],c:['#2fa38f','#b0efe2'],f:'#123f4a',f2:'#184c59'}]},
  {k:10,n:'Problèmes, tableaux et robots',c:'#ff8a1f',j:'histoires2 histoires3 bus3:grand cachette3:grand tableau2 graphique2 sondage2 quadrillage2 code2',bn:'Le géant des problèmes',boss:['geant',3,{types:['tout','partie','partie','fois','manque'],c:['#8a4be0','#dcc8ff'],f:'#12405c',f2:'#184e6f'}]},
  {k:11,n:'Le grand final',c:'#ff5f8f',j:'colonnes3 taupes3 moins3 trou3 dixplus3 histoires3 eclair3 eclairmoins3 doubleclair3 machine3 coffre3 crocos3 repare3 heure3 trait3 code2',bn:'Le roi des géants',boss:['geant',3,{types:['deuxr','deuxr','moins2','dit','deux','plusd'],N:7,c:['#5a3fd8','#ffd21f'],f:'#22143a',f2:'#2e1c4e'}]},
].map((c,i)=>({...c,j:lisJeux(c.j),boss:[c.boss[0],c.boss[1],{...c.boss[2],ch:(i*5+2)%16}]}));
// Les cinq périodes, avec leurs trois chapitres. L'Entraînement en prend les boss ; ses jeux viennent de SAVOIRS.
const PERIODES=[0,1,2,3,4].map(p=>CHAPITRES.slice(p*3,p*3+3));
// Entraînement enfant : tout ce qu'il faut savoir faire à une période de l'année. Un savoir commencé revient à toutes les périodes suivantes, avec des nombres ou des calculs plus durs.
// d : sa première période (0 à 4). Puis, pour chaque période à partir de là : [ce qu'on y fait, montré à l'écran ; ses jeux, écrits comme ceux des chapitres].
// Même règle que l'Aventure : une notion arrive après la leçon, jamais avant.
const SAVOIRS=[
  {n:'Les nombres',d:0,l:[
    ['jusqu’à 20','ballons0:10 frotte1:20 pluie1:20 frise1:20 grenouille1:20'],
    ['jusqu’à 79, dizaines et unités','ouvre1 emballe1 ballons2:79 fusee2:79 flechettes2:79 coffre2:79 cartes2:79 du2:79 pareil2:79'],
    ['jusqu’à 100','puzzle3 ascenseur3 fusee3 coffre3:dix cartes3 du3 pareil3 flechettes3 vrai3'],
    ['jusqu’à 100, en lettres, rangs','puzzle3 ascenseur3 fusee3 coffre3 cartes3 pareil3 mots2:59 rang203'],
    ['jusqu’à 100, en lettres, rangs','puzzle3 ascenseur3 fusee3 coffre3 cartes3 pareil3 mots2:59 rang203']]},
  {n:'Comparer, ranger',d:0,l:[
    ['jusqu’à 20','croco1:20 ninja1:20 train1:20'],
    ['jusqu’à 79, signes < >','croco2:79 signe2:79 crocos2:79 ninja2:79 train2:79 entre2:79 droite2:79 frise2:79 grenouille2:79'],
    ...Array(3).fill(['jusqu’à 100','croco3 signe3 crocos3 ninja3 train3 entre3 droite3 frise3 grenouille3'])]},
  {n:'Ajouter',d:0,l:[
    ['6 + 3, 13 + 4','taupes1:vingt eclair1:vingt trou1:vingt bus1:vingt repare1:vingt'],
    ['8 + 5, 34 + 10','taupes1:20 eclair1:20 dixplus1 trou1:20 machine1:plusdix repare1:20'],
    ['47 + 5, 34 + 20','taupes2 eclair2 dixplus2 trou2 machine3:plusdix repare2'],
    ['45 + 23, posée','colonnes2 taupes3 eclair3 dixplus3 trou3 machine3:plus repare3'],
    ['28 + 36, posée','colonnes3 taupes3 eclair3 dixplus3 trou3 machine3:plus repare3']]},
  {n:'Enlever',d:0,l:[
    ['9 − 4, 17 − 3','moins1:vingt biscuits1:vingt eclairmoins1:vingt'],
    ['13 − 5, 34 − 10','moins1 biscuits1 eclairmoins1:20'],
    ['47 − 5, 45 − 20','moins2:doux eclairmoins2 machine3:moinsdix'],
    ['30 − 4, 78 − 30','moins3 eclairmoins3 machine3:moins'],
    ['80 − 7, 96 − 50','moins3 eclairmoins3 machine3:moins']]},
  {n:'Compléter',d:0,l:[
    ['7 + ? = 10','bulles0 oeufs1:vingt'],
    ['13 + ? = 20, 47 + ? = 50','bulles1:20 oeufs2:79'],
    ['13 + ? = 20, 87 + ? = 90','bulles2 oeufs3'],
    ...Array(2).fill(['87 + ? = 90, 30 + ? = 100','bulles3 oeufs3'])]},
  {n:'Doubles',d:0,l:[
    ['de 3 à 10','coccinelle1 papillon1 cles1 doubleclair1'],
    ['de 5 à 10','coccinelle1:20 papillon1:20 cles1:20 doubleclair1:20'],
    ['30 + 30, moitié de 12','papillon2 papillon2:moitie cles2 doubleclair2'],
    ...Array(2).fill(['50 + 50, moitié de 46','papillon2:moitie doubleclair3 machine3:doubles'])]},
  {n:'Problèmes',d:0,l:[
    ['en tout, il reste','histoires0:simple bus1:vingt biscuits1:vingt avantapres1:vingt'],
    ['chercher ce qui manque','histoires1:simple cachette1 bus1:20 avantapres1:20'],
    ['paquets et partages','histoires2:une cachette2 bus2 avantapres2'],
    ['en deux étapes','histoires2 cachette2 bus3 avantapres3'],
    ['nombres jusqu’à 100','histoires3 cachette3:grand bus3:grand avantapres3']]},
  {n:'Se repérer',d:0,l:[
    ['gauche, droite, rangs, suites','position1 voiture0 motif0 course0 rang200'],
    ['gauche, droite, rangs, suites','position1 voiture1 motif1 rang201'],
    ['plan et quadrillage','plan2 copie2 motif2'],
    ['plan et quadrillage','plan2 copie2 motif2'],
    ['guider un robot','quadrillage2 code2 plan3 copie3']]},
  {n:'Monnaie',d:1,l:[
    ['jusqu’à 79 €','monnaie2:79 portemonnaie2:79'],
    ...Array(2).fill(['jusqu’à 100 €','monnaie3 portemonnaie3']),
    ['payer juste, rendre','bourse3 appoint3 rendu3 portemonnaie3']]},
  {n:'Longueurs',d:2,l:[
    ['en centimètres','serpents1 crayons1 chenille1 chenille3 trait2'],
    ['centimètres et mètre','chenille3 trait2 metre2'],
    ['centimètres et mètre','chenille3 trait3 metre3']]},
  {n:'Formes et solides',d:2,l:[
    ['les solides','solides2 objets2 faces2 devine2 cubes2 briques2'],
    ['solides, côtés, règle','solides2 objets2 devine2 formes2 encastre2 sommets2 aligne2 regle2 geoplan2'],
    ['solides, côtés, règle','faces3 devine3 cubes3 formes3 encastre3 sommets3 aligne3 regle3 geoplan3']]},
  {n:'Partager',d:3,l:[
    ['parts égales, moitié','assiettes2 sachets2 memepart2 chocolat2'],
    ['parts égales, moitié, tiers','assiettes3 sachets3 memepart3 chocolat3']]},
  {n:'Heure et balance',d:4,l:[['lire l’heure, peser','horloge3 heure3 moment2 balance2']]},
  {n:'Tableaux et graphiques',d:4,l:[['lire et compléter','tableau2 graphique2 sondage2']]},
].map((s,i)=>({...s,i,l:s.l.map(([ex,j])=>({ex,j:lisJeux(j).map(x=>[...x,i])}))}));
// Les savoirs d'une période, et tous leurs jeux : [jeu, taille, réglage, numéro du savoir].
const savoirsDe=p=>SAVOIRS.filter(s=>s.d<=p).map(s=>({...s.l[p-s.d],n:s.n,i:s.i,neuf:s.d===p})),jeuxPeriode=p=>savoirsDe(p).flatMap(s=>s.j);
// Trois difficultés pour l'aventure : elles règlent la vitesse et le nombre d'essais par mini-jeu. Chacune a sa propre progression : ses chapitres ouverts et ses étoiles (clé « difficulté-chapitre »).
const AVD=[{n:'Tranquille',v:0,t:3,e:'Tout le temps qu’il faut, jusqu’à 2 erreurs permises par mini-jeu, avec un indice après chaque erreur.'},{n:'Normal',v:1,t:2,e:'Un peu moins de temps, des calculs un peu plus durs, 1 erreur permise par mini-jeu au plus.'},{n:'Expert',v:2,t:1,e:'Il faut répondre vite, les calculs sont plus durs, aucune erreur permise.'}];
// Aventure : des sauvegardes (P.slots), une par enfant, chacune avec son nom, sa difficulté et ses étoiles par chapitre.
const SLOTS=3,sauv=(k=P.slot)=>P.slots[k]||null,etAv=(i,k=P.slot)=>sauv(k)?.av[CHAPITRES[i].k]||0,battu=(i,k=P.slot)=>etAv(i,k)>0,
  // Ouvert : le premier, celui qui suit un boss battu, un chapitre déjà réussi, et ceux qu'une ancienne sauvegarde avait ouverts (o).
  ouvert=(i,k=P.slot)=>i===0||battu(i,k)||battu(i-1,k)||!!sauv(k)?.o?.includes(CHAPITRES[i].k);
// Sauvegarde d'avant les 15 chapitres : la liste des chapitres qu'elle avait ouverts, avec l'ancienne règle (6 et 7 ensemble après le 5, 8 après les deux).
const anciensOuverts=av=>{const b=k=>av[k]>0,o=[0];for(let k=1;k<12;k++)if(k===5||k===6?b(4):k===7?b(5)&&b(6):b(k-1))o.push(k);return o};
// Avant les difficultés, une étoile de chapitre valait pour « Tranquille ».
// Ancienne progression (étoiles par « difficulté-chapitre ») : chaque difficulté commencée devient une sauvegarde.
const rangeAv=()=>{if(!Array.isArray(P.slots))P.slots=[];for(const k in P.av)if(!k.includes('-')){P.av['0-'+k]=Math.max(P.av['0-'+k]||0,P.av[k]);delete P.av[k]}
  const ordre=[P.ad||0,0,1,2].filter((d,i,a)=>a.indexOf(d)===i);for(const d of ordre){const av={};for(const k in P.av){const[dd,ch]=k.split('-');if(+dd===d&&P.av[k]>0)av[ch]=P.av[k]}if(Object.keys(av).length){const j=P.slots.findIndex(x=>!x);const o={nom:'',d,av};if(j>=0)P.slots[j]=o;else if(P.slots.length<SLOTS)P.slots.push(o)}}
  if(Object.keys(P.av).length){P.av={};P.avm=1}P.slots=P.slots.slice(0,SLOTS).map(x=>x&&AVD[x.d]?{nom:String(x.nom||'').slice(0,12),d:x.d,av:x.av||{},o:x.o||anciensOuverts(x.av||{})}:null);if(!(P.slot>=0&&P.slot<SLOTS))P.slot=0};
const COEURS=3,COEURS_MAX=5;

// ---------- mémoire ----------
// Deux joueurs, deux mémoires séparées : les parties de l'adulte ne changent ni le suivi ni le tirage des jeux de l'enfant.
const CLES={enfant:'turbomaths',adulte:'turbomaths-adulte'},DOCS={enfant:'etat/progression',adulte:'etat/adulte'};
const lis=k=>{try{return JSON.parse(localStorage.getItem(k)||'null')}catch{return null}};
const NEUF=()=>({pts:0,et:{},vu:{},sk:{},log:[],chap:-1,rec:{},sc:{},der:[],av:{},slots:[],slot:0,pe:0,pd:0,maj:0,opt:{bruits:true,musique:true,voix:true,v:'b',demo:true,chrono:true,non:{}}});
let JO=lis('turbomaths-joueur')==='adulte'?'adulte':'enfant',P,base=null,doc=null;
function charge(){
  const n=NEUF(),o=lis(CLES[JO]);if(JO==='adulte'){Object.assign(n.opt,lis(CLES.enfant)?.opt,{demo:false,non:{}})}
  P=o?{...n,...o,opt:{...n.opt,...o.opt}}:n;
  // L'ancien rythme « Fusée » (Éclair avec trois essais) devient Extrême, erreurs sans limite.
  // Anciens réglages (nombres, vitesse, erreurs) : on retrouve le niveau le plus proche.
  if(P.lv==null){const w=P.w||0,v=P.sp||0;P.lv=!o?0:JO==='adulte'?(w<=3?0:w===4?(v<=1?0:1):w===5?2:v>=3?4:3):w===0?0:w<3?1:v<=1?2:v===2?3:4}
  // Adulte : les cinq anciens niveaux deviennent Facile, Moyen, Difficile, Hardcore.
  if(JO==='adulte'&&P.nv!==2){if(o&&o.nv!==2&&o.lv!=null)P.lv=[0,0,1,2,3][P.lv]??0;P.nv=2}
  // Les étoiles du cinquième niveau adulte d'avant (disparu depuis) ne valent pas pour Ultra hardcore.
  if(JO==='adulte'&&!P.u){delete P.et.n4;delete P.rec.n4;P.u=1}
  if(!NIVEAUX[JO][P.lv])P.lv=0;P.av=P.av||{};P.hs=P.hs||[];rangeAv();
}
charge();
const garde=(loin)=>{P.maj=Date.now();try{localStorage.setItem(CLES[JO],JSON.stringify(P))}catch{}if(loin&&doc)doc.set(JSON.parse(JSON.stringify(P))).catch(()=>{})};
// Copie en ligne, seulement quand l'hébergeur en propose une. Sinon les progrès restent sur l'appareil.
async function relie(){
  const jo=JO;doc=null;
  try{
    base=base||await window.claude?.use?.('db');if(!base)return;
    // Une réponse venue du cache peut être vieille : on redemande avant d'accepter d'écrire.
    const d=base.doc(DOCS[jo]);let s;for(let i=0;i<6;i++){s=await d.get();if(jo!==JO)return;if(!s.metadata?.fromCache)break;await new Promise(r=>setTimeout(r,1500*(i+1)))}
    if(jo!==JO||s.metadata?.fromCache)return;
    if(s.exists)fusion(JSON.parse(JSON.stringify(s.data())));
    doc=d;garde(true);window.majAccueil?.();
  }catch{}
}
relie();
// Vrai si l'appareil garde quelque chose d'une visite à l'autre.
const localOK=(()=>{try{localStorage.setItem('turbomaths-test','1');const r=localStorage.getItem('turbomaths-test')==='1';localStorage.removeItem('turbomaths-test');return r}catch{return false}})();
const memoire=()=>localOK||!!doc;
// Note un score : meilleur par type de partie, niveau et vitesse, et liste des dernières parties.
function noteScore(k,m,v,p){const c=k+'-'+m+'-'+v,avant=P.sc[c]||0;if(p>0)P.der=[{t:Date.now(),c,p},...P.der].slice(0,20);if(p>avant)P.sc[c]=p;return{avant,record:p>avant}}
// ---------- classement commun ----------
// Un tableau partagé par tous les joueurs, gardé dans un projet Supabase. Sans clé, ou sans réseau, le jeu s'en passe.
// Seuls partent : le pseudo choisi, le joueur (enfant ou adulte), le mode, la difficulté et le score.
const CLASSEMENT={url:'https://nqanzdvyvoqteajuvvcz.supabase.co',cle:'sb_publishable_CgItgc6UobMCgnqS2wCRUg_yy-QFBPt'}; // clé publique, faite pour être dans la page
// Si la formule des points change, les anciens scores ne sont plus comparables : changer cle (s2, s3… : les records de l'appareil repartent de zéro, le reste ne bouge pas) et vider la table du classement.
// enfant : les records de la Survie enfant à quatre difficultés. depuis : le classement ne montre que les scores publiés après cette date (à régler le jour de la mise en ligne) ; les plus anciens restent dans la base.
const SAISON={cle:'s2',enfant:'s3',depuis:{enfant:'2026-12-31T21:34:00Z'},mode:'survie'},MUL_MAX=5,K_MIN=.08;
const Monde={
  actif:()=>!!CLASSEMENT.cle,
  propre:t=>String(t||'').replace(/[^\p{L}\p{N} _-]/gu,'').replace(/\s+/g,' ').trim().slice(0,14),
  async appel(chemin,corps){const r=await fetch(CLASSEMENT.url+'/rest/v1/'+chemin,{method:corps?'POST':'GET',headers:{apikey:CLASSEMENT.cle,'Content-Type':'application/json'},body:corps?JSON.stringify(corps):undefined});if(!r.ok)throw Object.assign(new Error('classement '+r.status),{code:r.status});return corps?null:r.json()},
  // Un score part seulement quand le joueur le publie, à la fin d'une partie de Survie.
  // Chaque partie a son numéro au hasard : la renvoyer ne crée pas une deuxième ligne. Une base pas encore à jour répond 404 : on envoie alors sans numéro.
  async publie(pseudo,niveau,points,partie){const c={p_pseudo:pseudo,p_joueur:JO,p_mode:SAISON.mode,p_niveau:niveau,p_points:points};
    try{return await this.appel('rpc/envoie_score',{...c,p_partie:partie})}catch(e){if(e.code!==404)throw e;return this.appel('rpc/envoie_score',c)}},
  numero(){const o=crypto.getRandomValues(new Uint8Array(16));o[6]=o[6]&15|64;o[8]=o[8]&63|128;return[...o].map((x,i)=>([4,6,8,10].includes(i)?'-':'')+x.toString(16).padStart(2,'0')).join('')},
  // Tous les niveaux d'un coup : on sait ainsi où il y a des scores.
  lis(jo=JO){return this.appel(`scores?select=pseudo,points,niveau&joueur=eq.${jo}&mode=eq.${SAISON.mode}${SAISON.depuis[jo]?'&maj=gte.'+SAISON.depuis[jo]:''}&order=points.desc&limit=1000`)},
};
function changeJoueur(j){if(j===JO)return;garde(true);JO=j;try{localStorage.setItem('turbomaths-joueur',JSON.stringify(j))}catch{}charge();relie()}
function fusion(o){
  if(P.gommeA&&P.gommeA>(o.maj||0))return; // effacé ici après la dernière sauvegarde
  if(JO==='adulte'&&!o.u){delete o.et?.n4;delete o.rec?.n4}
  P.pts=Math.max(P.pts,o.pts||0);P.nch=Math.max(P.nch||0,o.nch||0);if(!P.pseudo&&o.pseudo)P.pseudo=o.pseudo;
  for(const k in o.et||{})P.et[k]=Math.max(P.et[k]||0,o.et[k]);if(!P.avm)for(const k in o.av||{})P.av[k]=Math.max(P.av[k]||0,o.av[k]);
  (o.slots||[]).forEach((x,k)=>{if(!x||k>=SLOTS)return;const y=P.slots[k];if(!y){if(!P.gommeS)P.slots[k]=x}else if(y.d===x.d&&y.nom===x.nom){for(const c in x.av||{})y.av[c]=Math.max(y.av[c]||0,x.av[c]);y.o=[...new Set([...y.o||[],...x.o||anciensOuverts(x.av||{})])]}});rangeAv();
  const vd=new Set(P.der.map(x=>x.t));P.der=[...P.der,...(o.der||[]).filter(x=>!vd.has(x.t))].sort((a,b)=>b.t-a.t).slice(0,20);
  for(const k in o.sc||{})P.sc[k]=Math.max(P.sc[k]||0,o.sc[k]);
  for(const k in o.rec||{})P.rec[k]=Math.max(P.rec[k]||0,o.rec[k]);
  P.vu={...o.vu,...P.vu};
  for(const k in o.sk||{})if((P.sk[k]?.n||0)<o.sk[k].n)P.sk[k]=o.sk[k];
  const v=new Set(P.log.map(l=>l.t));P.log=[...P.log,...(o.log||[]).filter(l=>!v.has(l.t))].sort((a,b)=>a.t-b.t).slice(-400);
}

// ---------- sprites et scènes ----------
const scenes=new Set();
class Sprite{
  constructor(sc,m,x=0,y=0,s=1,r=0,par){
    this.sc=sc;this.x=x;this.y=y;this.sx=s;this.sy=s;this.r=r;this.o=1;this.w=70;
    this.el=document.createElementNS(NS,'g');this.dans=document.createElementNS(NS,'g');this.dans.innerHTML=m;this.el.append(this.dans);this.el.__s=this;(par||sc.g).append(this.el);this.sur=par?.parentNode?.__s;this.maj();
  }
  maj(){this.el.setAttribute('transform',`translate(${this.x.toFixed(1)} ${this.y.toFixed(1)}) rotate(${this.r.toFixed(1)}) scale(${this.sx.toFixed(3)} ${this.sy.toFixed(3)})`);if(this.o!==this._o){this.el.setAttribute('opacity',this.o);this._o=this.o}return this}
  set(o){if('s'in o){o={...o,sx:o.s,sy:o.s};delete o.s}Object.assign(this,o);return this.maj()}
  html(m){this.dans.innerHTML=m;return this}
  cl(c,on=true){this.dans.classList.toggle(c,on);return this}
  devant(){this.el.parentNode.append(this.el);return this}
  va(o,ms=300,e='out'){
    if('s'in o){o={...o,sx:o.s,sy:o.s};delete o.s}
    this.sc.tw=this.sc.tw.filter(t=>t.sp!==this||!Object.keys(o).some(k=>k in t.b)||(t.fin(),false));
    const a={};for(const k in o)a[k]=this[k];
    return new Promise(fin=>this.sc.tw.push({sp:this,a,b:o,t:0,ms:Math.max(1,ms),e:EASE[e]||EASE.out,fin}));
  }
  async bond(k=1.25,ms=220){const a=this.sx,b=this.sy;await this.va({sx:a*k,sy:b*k},ms*.4);await this.va({sx:a,sy:b},ms*.6,'back')}
  async non(){const x=this.x;for(const d of [-16,14,-10,7,0])await this.va({x:x+d},55,'lin')}
  oter(){this.el.remove();this.parti=true}
}
class Scene{
  constructor(){this.boite=document.createElement('div');this.boite.className='scene';this.boite.innerHTML='<svg viewBox="0 0 1000 700"></svg><svg viewBox="0 0 1000 700"></svg>';[this.sf,this.sa]=this.boite.children;this.g=document.createElementNS(NS,'g');this.sa.append(this.g);zone.append(this.boite);this.tw=[];this.ti=[];this.up=[];scenes.add(this)}
  sp(m,x,y,s,r,par){return new Sprite(this,m,x,y,s,r,par)}
  couche(){const g=document.createElementNS(NS,'g');this.g.append(g);return g}
  att(ms){return new Promise(r=>this.ti.push({t:ms,r}))}
  tick(dt){
    const ms=dt*1000;
    for(const t of [...this.tw]){t.t+=ms;const k=Math.min(1,t.t/t.ms),e=t.e(k);for(const p in t.b)t.sp[p]=t.a[p]+(t.b[p]-t.a[p])*e;t.sp.maj();if(k>=1){this.tw=this.tw.filter(z=>z!==t);t.fin()}}
    for(const t of [...this.ti])if((t.t-=ms)<=0){this.ti=this.ti.filter(z=>z!==t);t.r()}
    for(const f of this.up)f(dt);
  }
  tue(){scenes.delete(this);this.boite.remove();this.mort=true}
}
let pause=false,avant=performance.now();
function image(now){
  let dt=Math.min(.05,(now-avant)/1000)*TM.rate;avant=now;
  if(!pause)while(dt>0){const d=Math.min(.05,dt);dt-=d;for(const s of [...scenes])if(!s.mort)s.tick(d)}
  requestAnimationFrame(image);
}
requestAnimationFrame(image);

// ---------- toucher ----------
const point=e=>{const m=svg.getScreenCTM().inverse();return[e.clientX*m.a+m.e,e.clientY*m.d+m.f]};
let jeuCourant=null,doigt=null;
zone.addEventListener('pointerdown',e=>{
  e.preventDefault();if(!jeuCourant||pause)return;
  // Une paume posée sur l'écran ne bloque pas le jeu : le nouveau doigt prend la main, sauf si on tient déjà un objet.
  if(doigt!=null){const p=jeuCourant.ptr;if(p?.s?.prise&&!p.s.parti&&performance.now()-p.quand<6000)return;jeuCourant.haut(p?.x??0,p?.y??0,true)}
  doigt=e.pointerId;try{zone.setPointerCapture(e.pointerId)}catch{}
  const[x,y]=point(e);let n=e.target,s=null;
  while(n&&n!==zone){if(n.__s&&(n.__s.tap||n.__s.prise)){s=n.__s;break}n=n.parentNode}
  jeuCourant.bas(x,y,s,true);
});
addEventListener('pointermove',e=>{if(e.pointerId===doigt&&jeuCourant)jeuCourant.bouge(...point(e),true)});
for(const t of ['pointerup','pointercancel'])addEventListener(t,e=>{if(e.pointerId===doigt){doigt=null;if(jeuCourant)jeuCourant.haut(...point(e),true)}});
// Réponse à taper (Ultra hardcore) : le clavier de l'ordinateur marche aussi. Les chiffres du haut se lisent par leur touche : pas besoin de Maj en AZERTY.
addEventListener('keydown',e=>{const G=jeuCourant;if(!G?.saisie||pause||e.ctrlKey||e.metaKey||e.altKey||document.body.dataset.ecran!=='jeu')return;
  const c=/^Digit(\d)$/.exec(e.code),k=c?c[1]:/^\d$/.test(e.key)?e.key:{Enter:'OK',Backspace:'⌫',Delete:'⌫',',':',','.':',','-':'−',h:'h',H:'h',':':'h'}[e.key];if(!k)return;e.preventDefault();
  if(k==='OK'&&G.passe){const f=G.passe;G.passe=null;f();return}if(!(e.repeat&&k!=='⌫'))G.touche?.(k)});
zone.addEventListener('touchstart',e=>e.preventDefault(),{passive:false});zone.addEventListener('contextmenu',e=>e.preventDefault());

// ---------- un mini-jeu ----------
// Jeux enfant où aide() fait réfléchir sans donner la réponse : elle sert aussi d'indice. Les autres ont leur propre indice().
const AIDE_SANS_REPONSE=new Set('croco train grenouille puzzle ninja cachette serpents objets motif tableau metre ouvre'.split(' '));
// Jeux dont montre() désigne la réponse sans dire pourquoi : une fois perdu, on passe d'abord par aide().
const EXPLIQUE=new Set('croco train grenouille puzzle balance signe metre droite objets eclair eclairmoins doubleclair cles colonnes'.split(' '));
class Partie extends Scene{
  constructor(j,o){
    super();Object.assign(this,o);this.j=j;const rg=this.rg??this.bs?.max;PLAF=+rg||(rg==='vingt'?20:0);this.op=+rg?'':rg||'';const ry=RYTHMES[this.v];this.v=ry.v??this.v;this.facile=this.v<=1;this.tent=this.demo?99:(o.tent||99);this.tentMax=this.tent;
    this.vif=false;this.fini=null;this.gel=0;this.tag='';this.cibles=[];this.t=0;
    this.fond=this.sf;const g=this.racine=this.g;this.g=this.couche();
    this.d=j.f(this)||{};const d=this.d;
    // Le temps ne descend jamais sous ce qu'il faut pour lire, réfléchir et faire les gestes.
    // Deux repères : b, le temps qu'il faut à un humain (jeux adultes : dans le jeu ; jeux enfant : table BE), et NT, ce que l'animation impose.
    const lent=this.v<=1,b=1000*(d.b||BE[j.id]||2.5),plein=j.adulte?b*(j.boss?MARGE_BOSS:MARGE):Math.max(lent?0:b*1.6,Math.min(lent?Infinity:b*2.8*ry.f,(d.t||j.t)*ry.f*1000));
    this.tmax=Math.max(plein*(this.k||1),Math.min(plein,Math.max(j.adulte?Math.max(this.saisie?4000:2200,b*tempsMini(this.classe?this.dur||0:0)):b*(lent?1.3:.9),NT[j.id]?.[lent?0:1]||0)));if(this.inferno&&PREP[j.id])this.tmax=Math.max(this.tmax,1000*(PREP[j.id]*Math.max(.8,Math.min(1,(this.k||1)+.1))+(this.saisie?4:3)));this.acc=plein/this.tmax;
    this.hud();
    this.finP=new Promise(r=>this.resous=r);
  }
  bg(m){this.fond.innerHTML=m;zone.style.background=this.j.c}
  hud(){
    const h=this.H=document.createElementNS(NS,'g'),V=this.d.verbe||this.j.v;
    this.racine.append(h);const lw=Math.min(640,120+V.length*27);
    this.ban=this.sp(R(-lw/2,-36,lw,72,36,'#fff')+T(V,0,3,V.length>20?34:42,INK,'class="cri"'),500,48,1,0,h);
    // Un haut-parleur à côté de la consigne la redit : on peut jouer sans savoir lire.
    if(!this.demo&&!this.j.adulte){const hp=this.sp(`<circle r="29" fill="#ffd21f" stroke="${INK}" stroke-width="5"/><path d="M-22 -10V10H-10L6 24V-24L-10 -10ZM16 -12Q26 0 16 12" transform="translate(-1 0) scale(.78)" fill="${INK}" stroke="${INK}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`,500+lw/2+40,48,1,0,h);hp.w=36;hp.tap=()=>{hp.bond(1.15,160);dire(...(this.d.dire||[]))}}
    if(this.demo){this.sp(R(-118,-28,236,56,28,'#ffd21f')+T('Regarde !',0,3,34,INK,'class="cri"'),500,664,1,0,h).cl('pulse');return}
    // Les erreurs permises dans ce mini-jeu : une case par erreur, qui se coche quand on se trompe.
    const nc=this.tentMax>50?0:this.tentMax-1;this.pips=[...Array(nc)].map((_,i)=>this.sp(CASE_E(false),44+i*50,$id('coin').hidden?48:68,1,0,h));
    if(this.chrono){
      this.sp(`<path d="M70 0H960" stroke="${INK}" stroke-width="20" stroke-linecap="round"/>`,0,668,1,0,h);
      this.meche=this.sp(`<path d="M70 0H960" stroke="#fff3dc" stroke-width="9" stroke-linecap="round" pathLength="100" stroke-dasharray="100 200"/>`,0,668,1,0,h);
      this.bombe=this.sp(C(0,0,34,'#33304a')+`<path d="M-18 -14Q-10 -24 2 -24" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round"/>`+T('',0,2,36,'#fff'),52,662,1,0,h);
      this.etinc=this.sp(`<g class="etinc"><path d="M0 -26L7 -8L25 -10L11 3L18 21L0 11L-18 21L-11 3L-25 -10L-7 -8Z" fill="#ffd21f" stroke="#ff5a1f" stroke-width="6" stroke-linejoin="round"/></g>`,960,668,1,0,h);
    }
  }
  bas(x,y,s,vrai){
    if(vrai&&this.passe){const f=this.passe;this.passe=null;f();return}
    if(vrai&&(this.demo||!this.vif))return;
    if(this.fini)return;
    if(!s){let m=62;for(const c of this.tous())if((c.tap||c.prise)&&!c.parti){const q=c.sur,d=Math.hypot((q?q.x+c.x*q.sx:c.x)-x,(q?q.y+c.y*q.sy:c.y)-y)-c.w;if(d<m){m=d;s=c}}if(m>38)s=null}
    this.ptr={x,y,x0:x,y0:y,s,quand:performance.now()};if(s?.tap)s.tap(x,y);if(this.fini)return;s?.prise?.(x,y);this.d.bas?.(x,y,s);
  }
  bouge(x,y,vrai){if(vrai&&this.demo)return;if(!this.ptr||this.fini)return;this.ptr.x=x;this.ptr.y=y;this.ptr.s?.tire?.(x,y);this.d.bouge?.(x,y)}
  haut(x,y,vrai){if(vrai&&this.demo)return;const p=this.ptr;this.ptr=null;if(!p||this.fini)return;p.s?.lache?.(x,y,Math.hypot(x-p.x0,y-p.y0)<14);this.d.haut?.(x,y)}
  tous(){const r=[];const f=n=>{for(const c of n.children){if(c.__s)r.push(c.__s);if(c.tagName==='g')f(c)}};f(this.racine);return r}
  ph(x,y){return[x,y]}
  juste(sp){
    if(this.fini)return;this.fini={ok:true,parfait:this.tent===this.tentMax&&!this.tag,tag:this.tag,ms:Math.round(this.t),reste:this.chrono&&this.depart?Math.max(0,1-(this.tc||0)/this.tmax):this.chrono?1:0};this.vif=false;
    FX.juste();if(sp)this.etoiles(sp.x,sp.y);
    if(!this.demo)this.cri(un(['Oui !','Bravo !','Super !','Génial !']),'#ffd21f');
    this.att(this.demo?700:this.v>=2?Math.max(300,800*(this.e||1)):1100).then(()=>this.resous(this.fini));
  }
  // Mauvaise réponse. Rend vrai s'il reste une tentative.
  faux(tag='erreur',sp){
    if(this.fini)return false;if(!this.tag)this.tag=tag;this.tent--;FX.faux();this.secoue();sp?.non();
    const p=this.pips?.[this.tentMax-this.tent-1];if(p){p.html(CASE_E(true));p.bond(1.5,260)}
    if(this.tent<=0){this.perd();return false}
    // La réponse n'est montrée que si le mini-jeu est perdu : sinon l'enfant la recopie sans chercher.
    // Vitesse lente : un indice. Vitesse moyenne : une courte pause, pour ne pas toucher tout de suite autre chose.
    const souffle=(p,ms)=>{this.gel++;this.vif=false;this.att(ms).then(p).catch(e=>console.error(this.j.id,e)).then(()=>{this.gel--;if(!this.fini)this.vif=true})};
    if(!this.demo&&this.v===0)souffle(()=>this.indice(tag),420);
    else if(!this.demo&&this.v===1)souffle(()=>{},700);
    // Vitesse maximale : juste un souffle et une seconde rendue. La pause évite aussi de perdre deux essais d'un coup.
    else if(this.v===3){this.tc=Math.max(0,(this.tc||0)-1000);souffle(()=>{},350)}
    return true;
  }
  perd(tag){
    if(this.fini)return;if(tag)this.rate=null;if(tag&&!this.tag)this.tag=tag;this.fini={ok:false,parfait:false,tag:this.tag,ms:Math.round(this.t)};this.vif=false;
    FX.perdu();if(this.j.adulte&&!this.demo){this.corrige();return}
    // Jeu enfant perdu : c'est ici, et seulement ici, qu'on explique et qu'on donne la réponse.
    const d=this.d,n=this.tag==='inversion'&&d.inv,m=d.montre||d.aide,explique=async()=>{try{if(this.facile){if(n)await this.oppose(inv(n),n);if(EXPLIQUE.has(this.j.id))await d.aide()}await m?.()}catch(e){console.error(this.j.id,e)}};
    (async()=>{await this.att(350);await Promise.race([explique(),this.att(this.facile?12000:3200)]);await this.att(this.facile?1300:850);this.resous(this.fini)})();
  }
  // ---------- indices : une piste pour chercher, jamais le résultat ----------
  async indice(tag){const d=this.d;if(tag==='inversion'&&d.inv&&!d.pos)return this.places();if(d.indice)return d.indice();if(AIDE_SANS_REPONSE.has(this.j.id))return d.aide?.()}
  // Un panneau avec une ampoule, qui se referme tout seul.
  async bulle(w,h,m,ms=2500){
    const s=this.sp(pancarte(w,h,'#fffdf5')+m+`<g transform="translate(${-w/2+6} ${-h/2+6})">${C(0,0,33,'#ffd21f',INK,5)}<path d="M-8 9Q-16 0 -13 -8A14 14 0 0 1 13 -8Q16 0 8 9ZM-7 16H7" fill="#fff" stroke="${INK}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></g>`,500,365,.2);
    FX.tic(4);await s.va({s:1},200,'back');await this.att(ms);await s.va({o:0},150);s.oter();
  }
  // Où vont les dizaines et les unités : deux cases vides, les barres à gauche, les cubes à droite.
  places(){return this.bulle(430,330,`<g transform="translate(-92 -80) scale(.62)">${barre()}</g><g transform="translate(92 -80) scale(1.7)">${cube()}</g>`+[-92,92].map(x=>R(x-70,12,140,120,18,x<0?'#ffd9a8':'#fff',INK,6)).join(''))}
  // Le nombre demandé, chaque chiffre sous ce qu'il compte.
  chiffres(n,g=`<g transform="scale(.62)">${barre()}</g>`,p=`<g transform="scale(1.7)">${cube()}</g>`){const d=Math.floor(n/10);return this.bulle(430,330,(d?`<g transform="translate(-92 -80)">${g}</g>`:'')+`<g transform="translate(92 -80)">${p}</g>`+(d?R(-162,12,140,120,18,'#ffd9a8',INK,6)+T(d,-92,76,104):'')+R(22,12,140,120,18,'#fff',INK,6)+T(n%10,92,76,104))}
  // Une quantité à compter soi-même.
  async montreQ(n){const f=this.sp(pancarte(520,340,'#fffdf5'),500,365,.2);await f.va({s:1},180,'back');const q=this.cadre(this.quantite(n,500,365,{ordre:'du'}),440,260,1.15);FX.tic(4);await this.att(2600);q.oter();f.oter()}
  // Un calcul et ses quantités, sans le résultat. Pour un moins, ce qui part est barré.
  calcul(a,op,b){
    const moins=op==='−',rang=moins&&a>10&&a<=20,m=rang?[...Array(a)].map((_,i)=>{const x=(i%10-4.5)*36,y=Math.floor(i/10)*36-18,z=i>=a-b;return C(x,y,14,z?'#fff':ORANGE,INK,3)+(z?croixB(x,y,14):'')}).join(''):aCompter(a,op,moins&&a>20&&b%10>a%10?0:b);
    return this.bulle(680,320,T(a+' '+op+' '+b,0,-92,84)+`<g transform="translate(0 52) scale(1.6)">${m}</g>`,3000);
  }
  // Une suite avec son pas : 38, 39, ?
  suite(l,saut){const x=pas(l.length,-(l.length-1)*115,(l.length-1)*115);return this.bulle(l.length*230+60,230,l.map((v,i)=>R(x[i]-72,-28,144,108,18,v==='?'?'#ffd21f':'#fff',INK,6)+T(v,x[i],30,String(v).length>3?46:62)).join('')+x.slice(1).map((b,i)=>`<path d="M${x[i]+20} -40Q${(x[i]+b)/2} -92 ${b-20} -40" fill="none" stroke="#e8385a" stroke-width="8" stroke-linecap="round"/>`+T(saut,(x[i]+b)/2,-84,40,'#e8385a')).join(''))}
  // Jeu adulte perdu : la bonne réponse à l'écran, puis le pourquoi (d.exp, dans adultes.js). Un toucher passe à la suite.
  // Une panne dans une explication ne doit jamais bloquer la partie.
  async corrige(){
    const ou=(p,delai)=>{let fait=false;return Promise.race([p,new Promise(r=>this.att(delai).then(()=>{if(!fait)this.passe=r}))]).then(()=>{fait=true;this.passe=null})},sur=async f=>{try{return await f()}catch(e){console.error(this.j.id,e)}};
    await this.att(350);this.devoile?.();
    await ou(Promise.race([sur(()=>this.d.montre?.()),this.att(7000)]),600);
    const l=await sur(()=>this.d.exp?.());
    if(l?.length){const n=this.explique(l,this.d.expy);await ou(this.att(Math.min(9000,Math.max(3000,1600+60*n))),450)}else await this.att(850);
    this.resous(this.fini);
  }
  // Panneau d'explication : une ligne par étape, celle entre crochets (la conclusion) en vert. Rend le nombre de signes, pour la durée.
  explique(l,y=575){
    const L=l.map(x=>[].concat(x)[0]),s=this.sp(L.map(t=>T(t,0,0,50)).join(''),500,y,1,0,this.H),larg=Math.max(...[...s.dans.children].map(e=>e.getComputedTextLength())),z=Math.min(52,50*860/larg),lh=z*1.25,w=Math.max(480,larg*z/50+90),h=L.length*lh+66;
    s.html(pancarte(w,h,'#fffdf5')+l.map((x,i)=>T(L[i],0,-h/2+24+lh*(i+.5),z,Array.isArray(x)?'#0f7a3a':INK)).join('')+T('Touche pour continuer',0,h/2-28,24,INK,'opacity=".6"'));
    s.set({y:Math.min(y,692-h/2),s:.4});s.va({s:1},200,'back');return L.join('').length;
  }
  async secoue(){if(calme)return;for(const d of [14,-12,8,-5,0]){this.boite.style.transform=`translate(${d}px,${d*.4}px)`;await this.att(40)}this.boite.style.transform=''}
  cri(t,c='#fff',y=350){const s=this.sp(TO(t,0,0,118,c),500,y,.2,-6,this.H);s.va({s:1},260,'back').then(()=>this.att(500)).then(()=>s.va({s:1.3,o:0},200));return s}
  etoiles(x,y,n=14){
    if(calme)return;
    for(let i=0;i<n;i++){const a=i/n*TAU+Math.random(),d=120+Math.random()*190,s=this.sp(i%3?C(0,0,9,un(['#ffd21f','#ff5f8f','#2fb5e8','#fff']),INK,3):OBJ.etoile,x,y,i%3?1:.6,0,this.H);s.va({x:x+Math.cos(a)*d,y:y+Math.sin(a)*d*.8,r:300*(Math.random()-.5),o:0},700+Math.random()*300).then(()=>s.oter())}
  }
  halo(sp,r=90){const h=this.sp(`<circle r="${r}" fill="none" stroke="#fff" stroke-width="22"/><circle r="${r}" fill="none" stroke="#2bd46a" stroke-width="12"/>`,sp.x,sp.y,1.5,0,this.H);h.va({s:1},300,'back');h.cl('pulse');return h}
  tick(dt){
    super.tick(dt);if(!this.vif&&!this.gel||this.fini)return;
    if(this.vif){this.t+=dt*1000;this.d.tick?.(dt)}
    if(this.chrono&&!this.gel&&!this.demo&&this.depart&&!this.attend){
      this.tc=(this.tc||0)+dt*1000;const r=Math.max(0,1-this.tc/this.tmax),x=70+890*r;
      this.meche.dans.firstChild.setAttribute('stroke-dasharray',`${r*100} 200`);this.etinc.set({x});
      const s=Math.ceil((this.tmax-this.tc)/1000);
      if(s<=3&&s!==this.sec){this.sec=s;this.bombe.dans.querySelector('text').textContent=s>0?s:'';this.bombe.bond(1.35);if(s>0)FX.bip(s===1)}
      if(r<=0){FX.boum();this.bombe.va({s:4,o:0},300);this.perd('temps')}
    }
  }

  // ---------- aides pour écrire les mini-jeux ----------
  // Enfant : toujours un essai de moins que de réponses, pour qu'on ne gagne pas en les touchant toutes.
  borne(n){if(!this.j.adulte&&!this.demo&&this.tent===this.tentMax)this.tent=this.tentMax=Math.max(1,Math.min(this.tent,n-1))}
  // Bouton pour dire qu'on a fini : le jeu ne valide jamais tout seul une quantité juste.
  bouton(x,y,k=1){const s=this.sp(R(-150,-46,300,92,42,'#2bb84f')+T('C’est bon !',-22,4,42,'#fff','class="cri"')+`<path d="M94 2L108 18L132 -16" stroke="#fff" stroke-width="11" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,x,y,k);s.w=60*k;return s}
  // Réponses à toucher : une seule est bonne.
  choix(items,bonne,{tag=v=>'erreur',gagne,r=90}={}){
    // Adulte : on ne peut pas gagner en touchant tout. Avec deux réponses, une seule chance ; avec trois, une erreur au plus.
    if(this.j.adulte&&!this.demo&&items.length<=this.tent&&this.tent===this.tentMax)this.tent=this.tentMax=items.length-1;
    this.borne(items.length);
    for(const it of items){
      it.sp.w=r*.8;
      it.sp.tap=()=>{
        if(it.v===bonne){for(const z of items)z.sp.tap=null;if(gagne){this.vif=false;Promise.resolve(gagne(it)).then(()=>this.juste(it.sp))}else{it.sp.bond();this.juste(it.sp)}}
        else{it.sp.tap=null;it.sp.va({o:.28},250);this.faux(tag(it.v),it.sp)}
      };
    }
    const b=()=>items.find(i=>i.v===bonne).sp;
    return{next:()=>({x:b().x,y:b().y,sp:b()}),montre:async()=>{b().devant?.();this.halo(b(),r);await this.att(700)}};
  }
  // Objet à glisser vers une cible ; un simple toucher suffit s'il n'y a qu'une cible.
  glisse(sp,cibles,pose){
    const h={x:sp.x,y:sp.y,s:sp.sx};let dx=0,dy=0;sp.w=60;
    sp.prise=(x,y)=>{dx=sp.x-x;dy=sp.y-y;sp.devant();sp.va({s:h.s*1.12},100);FX.clic()};
    sp.tire=(x,y)=>sp.set({x:x+dx,y:y+dy});
    sp.maison=()=>sp.va({x:h.x,y:h.y,s:h.s},260);
    sp.lache=(x,y,tapote)=>{
      sp.va({s:h.s},100);const cs=cibles();let c=null,m=1e9;
      for(const k of cs){const d=Math.hypot(sp.x-k.x,sp.y-k.y);if(d<(k.r||120)&&d<m){m=d;c=k}}
      if(!c&&tapote&&cs.length===1)c=cs[0];
      if(c)pose(c);else sp.maison();
    };
  }
  // Une quantité en barres, sachets ou euros. ordre : 'du' dizaines à gauche, 'ud' unités à gauche, 'mix'.
  quantite(n,x,y,{ordre=un(this.v?['du','ud','mix']:['du','ud']),genre='barres',u=26,par}={}){
    const d=Math.floor(n/10),r=n%10,big=[],pet=[],g=this.sp('',x,y,1,0,par),k=u/26;
    const M={barres:[barre(26),cube(26),34,32],sachets:[sachet(),bille(14),92,34],euros:[billet(),piece(),112,56]}[genre];
    // dizaines
    const colsD=genre==='barres'?d:genre==='sachets'?Math.min(d,d>4?3:4):d>2?2:1,rowH=genre==='sachets'?186:genre==='euros'?70:0;
    const wD=d?(genre==='barres'?d*M[2]:Math.min(d,colsD)*M[2]):0;
    const col=genre==='euros'?3:5,colsU=Math.ceil(r/col),gapU=M[3],wU=colsU*gapU;
    const poseD=x0=>{const rows=Math.ceil(d/colsD);for(let i=0;i<d;i++){const c=i%colsD,l=Math.floor(i/colsD);big.push(this.sp(M[0],x0+M[2]*(c+.5),genre==='barres'?0:(l-(rows-1)/2)*rowH,1,0,g.dans))}};
    const poseU=(x0,a,b)=>{const m=b-a;for(let i=0;i<m;i++){const c=Math.floor(i/col),l=i%col,h=Math.min(m,col);pet.push(this.sp(M[1],x0+gapU*(c+.5),(l-(h-1)/2)*gapU,1,0,g.dans))}};
    const esp=d&&r?34:0;let W;
    if(ordre==='mix'&&r>1&&d){const a=Math.ceil(r/2),w1=Math.ceil(a/col)*gapU,w2=Math.ceil((r-a)/col)*gapU;W=w1+w2+wD+2*esp;poseU(-W/2,0,a);poseD(-W/2+w1+esp);poseU(W/2-w2,a,r)}
    else if(ordre==='ud'){W=wU+wD+esp;poseU(-W/2,0,r);poseD(-W/2+wU+esp)}
    else{W=wU+wD+esp;poseD(-W/2);poseU(-W/2+wD+esp,0,r)}
    const bu=Math.min(r,col)*gapU;g.set({s:k});g.W=W*k;g.Hh=k*Math.max(bu,d?(genre==='barres'?262:genre==='sachets'?Math.ceil(d/colsD)*186:Math.ceil(d/colsD)*70):0);g.big=big;g.pet=pet;
    // Compte à voix de chiffres : 10, 20, 30, 31, 32…
    g.compte=async()=>{
      const pas=n>30?170:230,L=genre==='barres'?-152:genre==='sachets'?-108:-44;let t=0;const k=g.sx,lab=this.sp('',x,y,1,0,this.H);
      for(const [i,s] of [...big,...pet].entries()){t+=i<d?10:1;s.va({y:s.y-10},90).then(()=>s.va({y:s.y+10},90));FX.tic(i);lab.html(TO(t,0,0,96,'#fff'));lab.set({x:x+s.x*k,y:y+(i<d?s.y*k+(genre==='barres'?-10:0):s.y*k-46)});await this.att(i<d?pas*1.5:pas)}
      lab.va({x,y,s:1.5},250,'back');await this.att(650);lab.va({o:0},200);
    };
    // Indice : ce que vaut chaque objet, sans jamais dire le total.
    g.repere=async()=>{const k=g.sx,l=[];for(const[i,s]of[...big,...pet].entries()){const b=i<d;l.push(this.sp(TO(b?10:1,0,0,Math.min(b?62:44,(b?M[2]:M[3])*k*.82)),x+s.x*k,y+s.y*k,1,0,this.H));s.va({y:s.y-8},80).then(()=>s.va({y:s.y+8},80));FX.tic(b?6:1);await this.att(b?200:90)}await this.att(1500);l.forEach(s=>s.oter())};
    return g;
  }
  // Agrandit une quantité pour qu'elle remplisse son cadre.
  cadre(g,w,h,max=1.9){g.set({s:Math.min(max,w/g.W*g.sx,h/g.Hh*g.sx)});return g}
  // Après une inversion : 53 et 35 côte à côte, avec ce qu'ils valent. On voit que ce ne sont pas les mêmes.
  async oppose(v,n){
    const l=[this.sp(pancarte(880,470),500,365,.2)];l[0].va({s:1},180,'back');await this.att(180);
    for(const [i,x] of [v,n].entries()){
      const X=i?725:275;l.push(this.sp(T(x,0,0,120),X,205,.2));l[l.length-1].va({s:1},180,'back');
      const q=this.cadre(this.quantite(x,X,430,{ordre:'du'}),370,210,.95);l.push(q);FX.tic(i*7);await this.att(850);
      if(!i){l.push(this.sp(`<path d="M-150 0H150" stroke="#e8385a" stroke-width="16" stroke-linecap="round"/>`,X,205,.2,-12));l[l.length-1].va({s:.8},160)}
    }
    FX.pose(5);l.push(this.sp(`<circle r="92" fill="none" stroke="#2bb84f" stroke-width="13"/>`,725,203,.3));l[l.length-1].va({s:1},200,'back');await this.att(1500);l.forEach(s=>s.oter());
  }
  // Un nombre compté dans un panneau qui s'ouvre puis se referme.
  async panneau(n,x=500,y=365,o={}){const f=this.sp(pancarte(520,440),x,y,.2);f.va({s:1},180,'back');const q=this.cadre(this.quantite(n,x,y+15,{ordre:'du',...o}),440,330,1.15);await q.compte();await this.att(250);q.oter();f.oter()}
  // Les barres sous chaque nombre à comparer.
  async barresSous(L,y,h,larg){const l=[];for(const {v,x} of L){l.push(this.sp(pancarte(larg,h+50),x,y,.2));l[l.length-1].va({s:1},160,'back');const q=v>10?this.quantite(v,x,y,{ordre:'du'}):null;if(q)l.push(this.cadre(q,larg-36,h,1.1));else l.push(...this.tas(bille(16),v,x,y,{pas:36}));FX.tic(v/8);await this.att(330)}await this.att(1700);l.forEach(s=>s.oter())}
  // Petits objets en tas lisible, par rangées de 5.
  tas(m,n,x,y,{pas=78,col=5,s=1,par}={}){const l=[];const rows=Math.ceil(n/col);for(let i=0;i<n;i++){const r=Math.floor(i/col),c=i%col,w=Math.min(n-r*col,col);l.push(this.sp(m,x+(c-(col-1)/2)*pas,y+(r-(rows-1)/2)*pas,s,0,par))}
    l.compte=async()=>{const lab=this.sp('',x,y,1,0,this.H);for(const [i,o] of l.entries()){if(o.parti)continue;o.bond(1.25,160);FX.tic(i);lab.html(TO(i+1,0,0,84)).set({x:o.x,y:o.y-20});await this.att(190)}lab.va({s:1.7},200,'back');await this.att(600);lab.va({o:0},200)};
    l.repere=async()=>{for(const o of l)if(!o.parti){o.bond(1.3,170);FX.tic(2);await this.att(200)}await this.att(600)};return l}
  // ---------- jeu automatique : démonstration avec la main, et tests ----------
  async auto(main){
    const h=main?this.sp(main_,760,560,.9,0,this.H):null;
    const vers=async(x,y,ms)=>{if(h)await h.va({x,y},ms,'io')};
    let garde_=0,montre=false;
    while(!this.fini&&garde_++<200){
      const a=this.d.next?.();
      if(!a){await this.att(60);continue}
      // Exemple résolu : on montre d'abord comment compter, puis le geste.
      if(main&&this.d.aide&&!montre){montre=true;await this.att(300);await this.d.aide();await this.att(250);continue}
      if(a.att){await this.att(a.att);continue}
      if(a.de){await vers(...a.de,450);h?.va({s:.8},80);await this.att(120);this.bas(...a.de,a.sp);const n=main?16:4;for(let i=1;i<=n;i++){const k=EASE.io(i/n),x=a.de[0]+(a.a[0]-a.de[0])*k,y=a.de[1]+(a.a[1]-a.de[1])*k;h?.set({x,y});this.bouge(x,y);await this.att(main?32:5)}this.haut(...a.a);h?.va({s:.9},80)}
      else if(a.tiens){await vers(a.x,a.y,450);h?.va({s:.8},80);this.bas(a.x,a.y,a.sp);while(!this.fini&&!a.tiens())await this.att(16);this.haut(a.x,a.y);h?.va({s:.9},80)}
      else{await vers(a.x,a.y,a.vite?90:420);h?.va({s:.76},70);if(main)await this.att(90);this.bas(a.x,a.y,a.sp);this.haut(a.x,a.y);h?.va({s:.9},90)}
      await this.att(main?(a.vite?60:260):30);
    }
    h?.va({o:0},150);
  }
}

const fmt=n=>String(n).replace(/\B(?=(\d{3})+$)/g,'\u202f');
// Coin en haut à gauche : cœurs restants dans tous les modes qui en ont, et points en Survie seulement.
const Coin={montre(vies,pts=null){const c=$id('coin');c.hidden=vies==null;if(vies==null)return;c.querySelector('svg').innerHTML=coeur(vies>0);const a=$id('cvies').textContent,b=$id('cpts').textContent;$id('cvies').textContent=vies;$id('cpts').textContent=pts==null?'':fmt(pts);
  if(!calme&&b!==''&&(a!==String(vies)||b!==$id('cpts').textContent))c.animate?.([{transform:'scale(1)'},{transform:'scale(1.14)'},{transform:'scale(1)'}],{duration:320})}};
// ---------- présentateur : l'écran du robot s'ouvre sur le jeu suivant ----------
class Plateau extends Scene{
  constructor(){
    super();this.teinte();this.sf.setAttribute('class','roue');this.sf.setAttribute('preserveAspectRatio','xMidYMid slice');this.rob=this.sp('',500,372,1);this.z=this.sp('',0,0,1);this.vis('content');this.boite.style.zIndex=1;
    if(!iOS&&!calme){let s=0;const tourne=matchMedia('(hover:hover)').matches;this.up.push(dt=>{if(this.boite.style.display==='none')return;s+=dt;const o=-Math.cos(s*TAU);this.rob.dans.setAttribute('transform',`rotate(${(2.5*o).toFixed(3)}) translate(0 ${(-1-5*o).toFixed(2)})`);if(tourne)this.ray?.setAttribute('transform',`rotate(${(s*360/70%360).toFixed(3)} 500 350)`)})}
  }
  // Une couleur différente à chaque passage.
  teinte(){const[a,b]=[['#ff4f7b','#ff6b8f'],['#2f8fe8','#469df0'],['#a04be0','#ae60e8'],['#ff8a1f','#ff9c40'],['#12a58c','#25b39b']][this.nt=((this.nt??-1)+1)%5];this.sf.innerHTML='<g>'+FOND.rayons(a,b,500,350)+'</g>';this.ray=this.sf.firstChild}
  vis(v,txt){this.v_=v;const e=txt!=null?`<g transform="translate(0 -10)">${TO(txt,0,0,String(txt).length>3?74:150,'#b9ffde','#0a3a3a',.1)}</g>`:VISAGES[v];this.rob.html(robot(e,JO==='adulte'?-1:P.chap));this.rob.cl('danse')}
  coeurs(n,perdu,places=1){this.co?.forEach(c=>c.oter());if(n==null)return;const N=Math.max(1,places,n+(perdu?1:0));this.co=[...Array(N)].map((_,i)=>this.sp(coeur(i<n||(perdu&&i===n)),500+(i-(N-1)/2)*84,96,1.7));if(perdu){const c=this.co[n];FX.retire();c.va({s:2.6},140).then(()=>{c.html(coeur(false));c.va({s:1.7},200)})}}
  // Le score vit dans le coin (Coin) ; ici, seulement le multiplicateur.
  score(x){this.mul?.oter();this.mul=null;if(x>1){this.mul=this.sp(TO('× '+x,0,0,66,'#ffd21f'),855,96,.3,6);this.mul.va({s:1.1},260,'back')}}
  titre(t,c='#ffd21f'){this.ti_?.oter();this.ti_=this.sp(TO(t,0,0,t.length>12?84:120,c),500,640,.3,-4);this.ti_.va({s:1},260,'back')}
  sansTitre(){this.ti_?.oter();this.ti_=null}
  // Zoom avant dans l'écran : la couleur de l'écran devient celle du jeu.
  async entre(c,e=1){const d=Math.max(200,380*e);FX.whoosh();this.co?.forEach(x=>x.va({o:0},120));this.sansTitre();const r=this.rob.dans.querySelectorAll('rect')[2];r.setAttribute('fill',c);await this.rob.va({s:11,y:470},d,'in');this.boite.style.display='none';this.rob.set({s:1,y:372})}
  async sort(e=1){this.teinte();this.rob.set({s:11,y:470});this.boite.style.display='';await this.rob.va({s:1,y:372},Math.max(200,380*e),'out');this.repeins()}
  // Après le grand zoom, certains navigateurs gardent des morceaux de l'image agrandie (robot coupé, chapeau géant).
  // Défaire puis refaire le calque oblige à tout redessiner, sans relancer les animations.
  repeins(){if(!iOS)return;for(const e of [this.sa,this.sf]){e.style.willChange='auto';void e.getBoundingClientRect();e.style.willChange=''}}
}

// Adulte : au départ, on a MARGE fois le temps b qu'il faut à un adulte à l'aise. La Survie le réduit, jusqu'à tempsMini(d) × b.
const MARGE=2,MARGE_BOSS=1.6;
// Survie adulte : chaque boss battu enlève 13 % du temps. Le rythme ne bouge pas entre deux boss.
const PALIER=.87;
// Après le quatrième boss, la Survie adulte serre encore, doucement, puis s'arrête à 0,75 × b : très rapide, mais faisable. Aucun jeu ne descend sous 2,2 s, le temps de lire et de toucher. d : boss déjà battus.
const tempsMini=d=>Math.max(.75,.9-.03*Math.max(0,d-4));
// Plus loin encore, une erreur permise de moins après 6 boss, puis une autre après 9, sans jamais descendre sous un essai.
const essaisLoin=(t,d)=>Math.max(1,t-(d>=6)-(d>=9));
// Enfant : secondes qu'il faut à un bon joueur, avec les nombres les plus grands, pour lire, réfléchir et faire les gestes.
// Aux vitesses rapides, le temps donné est d'au moins 1,6 fois ce repère, et d'au plus 2,8 fois en Extrême et 4 fois en Rapide ; en Survie il ne descend pas sous 0,9 fois (1,3 aux vitesses calmes).
const BE={ballons:3,fusee:6,croco:2.2,train:4.5,grenouille:2.8,pluie:5,puzzle:3,flechettes:1.8,coffre:6,cartes:3.2,vrai:2.8,ascenseur:6.5,ouvre:7,monnaie:6.1,emballe:5.5,ninja:5,relie:5,frotte:4.5,oeufs:3,bulles:4.5,taupes:4,coccinelle:2.3,dixplus:5,biscuits:3,cachette:3,bus:2.8,voiture:3.2,course:2.4,serpents:1.8,chenille:2.3,formes:3.5,copie:5,quadrillage:4.5,chocolat:2.6,horloge:3.4,assiettes:2.6,solides:2.1,objets:2.3,faces:2.5,sommets:3,aligne:1.8,encastre:5.6,position:2,motif:2.5,cubes:3.2,balance:3,trait:3,bourse:3.5,rendu:4.8,tableau:2.8,graphique:2.6,mots:2.7,droite:2.6,moins:3.8,colonnes:7,memepart:5.5,du:2.1,pareil:4.5,frise:4.8,machine:2.6,signe:2.8,rang20:4,entre:2.7,trou:2.8,eclair:2.3,eclairmoins:2.5,doubleclair:2,papillon:2.6,cles:6.5,histoires:3.2,sachets:3.8,metre:2.2,crayons:4.6,appoint:5.5,portemonnaie:4.8,heure:2.1,moment:2.8,devine:2.4,regle:3,geoplan:3,code:7.5,plan:3,briques:6.2,sondage:7,volcan:9,meteores:11,geant:15,avantapres:6,crocos:7,repare:7,voleur:12};
// Temps mesuré (ms) quand l'animation impose son rythme : [vitesses calmes, vitesses rapides].
const NT={pluie:[11000,6500],ascenseur:[12500,7500],ninja:[5000,6500],meteores:[10000,10000],a_ninja:[6500,6500],a_meteores:[12000,12000]};
// Cauchemar : secondes d'observation, mesurées au départ (inferno-temps.js). Elles comptent dans le temps du jeu ; très loin en Survie, il reste toujours environ 3 s pour répondre, 4 s au clavier.
const PREP={a_ninja:7.5,a_moins:2.9,a_soldes:5.6,a_gros:10.2,a_suite:7.3,a_vrai:9.4,a_heure:2.1,a_angle:3.7,a_unites:2.4,a_rafale:3.4,a_route:3.4,a_droite:1.9,a_code:6.1,a_cubes:11.4,a_rendu:4.5,a_des:4.9,a_prix:2.2,a_aire:3.4,a_jour:1.8,a_tourne:2.6,a_trou:3.1};
// ---------- jouer un mini-jeu, avec démonstration la première fois ----------
let tour=0;
const vivant=t=>t===tour;
async function micro(j,o,t,pl){
  const opt={m:o.m,v:o.v,k:o.k||1,tent:o.tent,bs:o.bs,e:o.e,seul:o.seul,rg:o.rg,saisie:o.saisie,ultra:o.ultra,inferno:o.inferno,classe:o.classe,dur:o.dur||0,rude:o.rude||0,chrono:o.classe||P.opt.chrono||j.chronoForce};
  const demo=o.demo;
  if(demo){
    const D=new Partie(j,{...opt,v:0,demo:true,chrono:false});jeuCourant=D;pl.boite.style.display='';await pl.entre(j.c);if(!vivant(t))return;
    $id('saute').hidden=false;let passe=false;$id('saute').onclick=()=>{passe=true;D.resous({ok:true})};
    dire('regarde',D.d.dire||[]);await D.att(900);D.vif=true;D.auto(true);await D.finP;$id('saute').hidden=true;
    if(!vivant(t))return;P.vu[j.id]=1;garde();pl.vis('content','À toi !');await pl.sort();D.tue();dire('atoi');await pl.att(passe?250:900);if(!vivant(t))return;
  }
  const G=new Partie(j,opt);jeuCourant=G;pl.boite.style.display='';await pl.entre(j.c,o.e);if(!vivant(t))return;
  Musique.lance(j.i+1,RYTHMES[o.v].bpm/Math.max(.25,o.k||1)**.6,j.boss?'boss':'jeu');
  // La consigne reste dans le bandeau du haut : elle grossit un instant, sans rien cacher du jeu.
  G.ban.w=0;G.att(120).then(()=>G.ban.bond(1.12,420));
  G.vif=true;const parle=dire(...(G.d.dire||[]));
  // Aux deux rythmes faciles, le temps ne part qu'une fois la consigne dite.
  if(o.v<=1)Promise.race([parle,G.att(4000)]).then(()=>G.depart=true);else G.att(Math.max(250,500*(o.e||1))).then(()=>G.depart=true);
  if(TM.robot)G.auto(false);
  const r=await G.finP;if(!vivant(t))return;
  Musique.arrete();tais();
  note_(j,o,r);
  return{r,G};
}
// Ultra hardcore et Cauchemar ont chacun leur propre suivi : leurs échecs ne changent ni les étoiles ni le tirage des autres niveaux.
const cleSk=(j,s,i)=>i?'i-'+j.id:s?'u-'+j.id:j.id;
function note_(j,o,r){
  const c=cleSk(j,o.ultra,o.inferno),s=P.sk[c]=P.sk[c]||{n:0,ok:0,rec:.5};s.n++;if(r.parfait)s.ok++;s.rec=s.rec*.7+(r.parfait?.3:0);
  P.log.push({t:Date.now(),j:j.id,...(o.ultra?{u:1}:{}),...(o.inferno?{i:1}:{}),m:o.m,v:o.v,ok:r.parfait?1:r.ok?.5:0,e:r.tag||undefined,ms:r.ms});P.log=P.log.slice(-400);garde();
}
// Jeux qui demandent autre chose que toucher une réponse.
const GESTES=Object.fromEntries('fusee train pluie puzzle coffre cartes ascenseur ouvre monnaie bulles taupes coccinelle dixplus voiture formes copie quadrillage chocolat horloge emballe ninja relie frotte sommets encastre memepart rendu trait droite colonnes frise'.split(' ').map(k=>[k,1]));
// tous : en Survie, les familles retirées dans les réglages reviennent, pour que chacun joue aux mêmes jeux.
// Ultra hardcore garde tous les jeux de Hardcore, et ceux marqués « seul » n'existent que là.
const auNiveau=(j,L)=>(!!L.s||j.saisie!=='seul')&&!L.sans?.includes(j.id);
const dispo=(m,tous,L={})=>JEUX.filter(j=>!j.boss&&j.m.includes(m)&&auNiveau(j,L)&&(tous||!P.opt.non[j.fam]&&!(j.plus&&P.opt.non.plus))&&!(j.voix&&!(P.opt.voix)));
// Tirage : jamais deux fois de suite, et ce qui est raté revient plus souvent.
// La valeur des dizaines est la priorité ; hors Survie enfant, six jeux nouveaux au plus par partie.
const PRIORITE=['eclair','eclairmoins','ballons','ouvre','emballe','frotte','du','pareil','frise','fusee','coffre','cartes','vrai','flechettes','monnaie'];
// pool : à l'Entraînement enfant, les jeux d'un savoir de la période, [jeu, taille, réglage].
// Les savoirs passent chacun leur tour, dans le désordre : aucun ne revient tant que tous ne sont pas passés. La file (P.file) continue d'une partie à l'autre.
function savoirSuivant(pe,dernier){
  const ok=x=>{const j=JEUX.find(j=>j.id===x[0]);return!P.opt.non[j.fam]&&!(j.plus&&P.opt.non.plus)},S=savoirsDe(pe).map(s=>({...s,j:s.j.filter(ok)})).filter(s=>s.j.length),L=S.length?S:savoirsDe(pe);
  P.file=P.file||{};let f=(P.file[pe]||[]).filter(i=>L.some(s=>s.i===i));
  if(!f.length){f=mele(L.map(s=>s.i));if(f.length>1&&f[0]===dernier)f.push(f.shift())}
  const i=f.shift();P.file[pe]=f;return L.find(s=>s.i===i);
}
// anciens : Survie enfant, les jeux déjà sortis, d'une partie à l'autre. On tire parmi ceux qui ne sont pas venus depuis le plus longtemps, et les nouveaux ne sont pas limités.
function tire(m,recents,neufs=0,tous=false,pool=null,L={},anciens=null){
  let l=pool?JEUX.filter(j=>pool.some(x=>x[0]===j.id)):dispo(m,tous,L);if(pool){const c=l.filter(j=>!P.opt.non[j.fam]&&!(j.plus&&P.opt.non.plus));if(c.length)l=c}if(anciens){const d=new Map(l.map(j=>[j,anciens.lastIndexOf(j.id)])),s=[...d.values()].sort((a,b)=>a-b)[Math.ceil(l.length*.4)-1];l=l.filter(j=>d.get(j)<=s)}else if(P.opt.demo&&neufs>=6){const c=l.filter(j=>P.vu[j.id]);if(c.length>(pool?0:3))l=c}const f=l.filter(j=>!recents.slice(-Math.min(7,l.length-1)).includes(j.id));if(f.length)l=f;
  // Le geste change le plus souvent possible : pas deux « touche la bonne réponse » de suite.
  const fder=JEUX.find(j=>j.id===recents[recents.length-1])?.fam;
  const der=recents.length&&!GESTES[recents[recents.length-1]];
  const p=l.map(j=>{const s=P.sk[cleSk(j,L.s,L.i)];return(der&&!GESTES[j.id]?.4:1)*(j.fam===fder?.5:1)*(s?1+2.2*(1-s.rec):2)*(m&&PRIORITE.includes(j.id)?1.6:1)});let x=Math.random()*p.reduce((a,b)=>a+b,0);
  for(let i=0;i<l.length;i++)if((x-=p[i])<=0)return l[i];return l[l.length-1];
}

// ---------- une partie complète ----------
let modeEnCours='',enCours=null;
// Quatre sortes de partie. « partie » : l'entraînement, des jeux du niveau puis un boss, des étoiles et pas de points.
// « aventure » : les jeux d'un chapitre puis son boss, à battre pour ouvrir le suivant. « infini » : la Survie, seule à compter des points.
// « solo » : un seul jeu, cinq fois. Partout, un mini-jeu perdu coûte un cœur ; les essais valent dans un mini-jeu.
async function partie({mode='partie',lv=mode==='infini'?lvS():P.lv,jeu,ch=0,dif=sauv()?.d||0,m:mf,rg:rf,pe=P.pe||0,pd=P.pd||0,vd=null}){
  const t=++tour;modeEnCours=mode;enCours=null;[...scenes].forEach(s=>s.tue());document.body.dataset.ecran='jeu';reveille();
  const av=mode==='aventure',inf=mode==='infini',pts=inf,enf=inf&&JO==='enfant',L=inf?niveauxS()[lv]:niveau(lv),C=CHAPITRES[ch],tr=mode==='partie'&&JO==='enfant',AD=av?AVD[dif]:tr?AVD[pd]:mode==='solo'&&vd!=null?AVD[vd]:null,v=AD?AD.v:L.a??L.v,tent=AD?AD.t:L.t,mr=av?C.boss[1]:enf?0:mRef(L);
  const pl=new Plateau(),rec=[],revs=[],revoir=[];let nrev=0,der_;const E=inf?0:mode==='solo'?Infinity:COEURS,compte=isFinite(E);let vies=E,fin=false,score=0,rates=0,n=0,k=1,neufs=0,battu=false;
  // Aventure : six jeux du chapitre, dans l'ordre de la liste.
  const liste=av?mele(C.j.map((x,i)=>i)).slice(0,6).sort((a,b)=>a-b).map(i=>C.j[i]):null,total=mode==='solo'?5:av?liste.length:v===0?8:10;let pointsJeu=0,serie=0,niv=1;
  // Entre deux jeux : l'attente raccourcit avec le temps des jeux. Aux vitesses lentes (enfant), elle part entière et ne perd qu'un tiers.
  // Un jeu perdu et les annonces (boss, cœur gagné, « plus vite ») gardent leur pause.
  const souffle=()=>v>=2?Math.max(.31,.62*k):Math.max(.65,k);
  pl.rob.set({y:900});if(!inf)pl.coeurs(compte?vies:null,false,E);Coin.montre(compte?vies:null,pts?0:null);pl.rob.va({y:372},500,'back');
  pl.titre(mode==='solo'?'5 fois !':inf?'Survie !':av?'Chapitre '+(ch+1):'C’est parti !');dire('parti');Musique.lance(99,RYTHMES[v].bpm,'calme');
  await pl.att(inf?1200:1700);if(!vivant(t))return;
  for(;;){
    const boss=mode==='partie'?n===total:av?n>=total:inf&&n%7===6;
    if(mode==='solo'&&n===total)break;
    const V=enf?vague(L,niv):null;let m=V?V.m:mode==='solo'?(mf??mr):boss?mr:av?liste[n][1]:un(L.m),rg=V?V.rg:mode==='solo'?rf:av&&!boss?liste[n][2]:undefined,Bo=av?C.boss:null;
    if(tr&&boss){const l=PERIODES[pe].map(c=>c.boss);Bo=l[(P.sk.nb=((P.sk.nb|0)+1))%l.length];m=Bo[1]}
    if(boss){pl.vis('vite');pl.titre(av?C.bn+' !':'Attention, boss !','#fff');FX.boss();dire('boss');await pl.att(1900);if(!vivant(t))return}
    // La revanche : un jeu raté revient deux jeux plus tard, avec une autre question.
    const rv=!boss&&!av&&mode!=='solo'&&revs.length&&revs[0].a<=n?revs.shift():null,bosses=boss&&!Bo?JEUX.filter(j=>j.boss&&j.m.includes(m)&&auNiveau(j,L)):[];
    const sv=tr&&!boss&&!rv?savoirSuivant(pe,der_):null,pool=sv?.j;if(sv)der_=sv.i;
    const j=rv?rv.j:mode==='solo'?jeu:boss?(Bo?JEUX.find(x=>x.id===Bo[0]):bosses[(P.sk.nb=((P.sk.nb|0)+1))%bosses.length]):av?JEUX.find(x=>x.id===liste[n][0]):tire(m,rec,neufs,inf,pool,V||L,enf?P.hs:null);if(pool)[,m,rg]=un(pool.filter(x=>x[0]===j.id));rec.push(j.id);if(enf&&!boss)P.hs=[...P.hs,j.id].slice(-200);if(!boss&&!P.vu[j.id])neufs++;
    if(rv){pl.vis('vite');pl.titre('La revanche !');FX.vite();dire('revanche');await pl.att(1500);if(!vivant(t))return}
    pl.vis('',av&&boss?'!':n+1);pl.sansTitre();await pl.att(v>=2?Math.max(140,450*souffle()):650*souffle());if(!vivant(t))return;
    const q=await micro(j,{m:rv?rv.m:m,rg:rv?rv.rg:rg,v,k,e:souffle(),tent:inf&&JO==='adulte'?essaisLoin(tent,niv-1):tent,seul:av||inf,saisie:j.saisie==='seul'||!!(L.s&&j.saisie),ultra:!!L.s,inferno:!!L.i,classe:inf,rude:tr&&pe===4?1:0,dur:inf?niv-1:0,bs:boss&&Bo?Bo[2]:null,demo:P.opt.demo&&!P.vu[j.id]},t,pl);if(!q||!vivant(t))return;
    n++;const{r,G}=q;
    const pt=r.parfait?(rv?3:2):1;if(!r.parfait&&!boss&&!rv&&!av&&mode!=='solo'&&nrev<(inf?99:2)){revs.push({j,m,rg,a:n+2});nrev++}
    // Les points ne comptent qu'en Survie : 100 du premier coup, 50 sinon, jusqu'à 300 de plus selon le temps restant.
    // Le tout est multiplié par l'accélération réelle du jeu (G.acc : temps de départ / temps donné), par 3 pour un boss,
    // et par la série : trois jeux parfaits de suite × 2, six × 3, jusqu'à × MUL_MAX.
    // Changer cette formule rend les anciens scores incomparables : voir SAISON.
    serie=r.parfait?serie+1:0;
    const mul=Math.min(MUL_MAX,1+Math.floor(serie/3)),gain=pts&&r.ok?Math.round(((r.parfait?100:50)+300*r.reste)*G.acc/5)*5*(boss?3:1)*mul:0;pointsJeu+=gain;if(pts)enCours=[...cleS(lv),pointsJeu];
    // Un mini-jeu perdu coûte un cœur. Sans cœur en réserve, il arrête la partie.
    const fautes=r.ok?0:1;if(r.ok){score++;if(mode==='partie'&&JO!=='adulte')P.pts+=pt}else rates++;if(compte){vies-=fautes;if(vies<0){fin=true;vies=0}}if(!r.parfait)revoir.push(j.id);
    pl.vis(r.ok?(r.parfait?'super':'content'):'oups');pl.coeurs(compte&&(!inf||fautes&&!fin)?vies:null,compte&&fautes>0&&!fin,inf?vies:E);Coin.montre(compte?vies:null,pts?pointsJeu:null);await pl.sort(r.ok?souffle():1);G.tue();jeuCourant=null;if(!vivant(t))return;
    Musique.lance(99,RYTHMES[v].bpm/Math.max(.25,k)**.6,'calme');
    if(!r.ok){pl.titre(r.tag==='temps'?'Trop tard !':'Raté !','#fff');fin&&inf?tais():dire(fin?'perdu':un(['rate1','rate2','rate3']))}else pl.titre(pts?(r.parfait&&r.reste>.7?'Éclair ! +':'+')+fmt(gain):r.parfait?un(['Bravo !','Super !','Parfait !']):'Réussi !');if(pts)pl.score(mul);
    await pl.att((v>=2?650:950)*(r.ok&&!boss?souffle():1));if(!vivant(t))return;
    if(fin)break;
    if(boss&&mode==='partie')break;
    if(boss&&av){if(r.ok){battu=true;break}pl.titre('Le boss revient !','#fff');await pl.att(1300);if(!vivant(t))return}
    if(inf&&boss&&r.ok&&vies<COEURS_MAX){vies++;pl.coeurs(vies);Coin.montre(vies,pointsJeu);pl.titre('Un cœur de plus !','#ff9ec4');FX.cloche();await pl.att(900);if(!vivant(t))return}
    const vite=mode==='partie'?v>0&&(n===4||n===7):false;
    // Survie : un boss tous les six jeux, et chaque boss battu fait monter d'un niveau, plus rapide. Côté enfant, on dit « vague », et les nombres grandissent aussi (VAGUES).
    const monte=inf&&boss&&r.ok;if(monte)niv++;
    if(vite&&!boss||monte){k=Math.max(monte?K_MIN:.7,k*(monte?(JO==='adulte'?PALIER:.8):.86));pl.vis('vite');pl.titre(!monte?'Plus vite !':!enf?'Niveau '+niv+' : plus vite !':'Vague '+niv+(vague(L,niv)!==V?' : jusqu’à '+vague(L,niv).n+' !':' : plus vite !'));FX.vite();dire('vite');Musique.lance(99,RYTHMES[v].bpm/Math.max(.25,k)**.6,'calme');await pl.att(1500);if(!vivant(t))return}
  }
  Musique.arrete();
  const fini=mode==='solo'?score>=4:av?battu:mode==='partie'&&!fin;let et=0,mieux=false,avant=0,record=false;
  // Trois étoiles : aucun mini-jeu perdu. Deux : un seul. Une : terminé.
  if(fini&&mode!=='solo'){et=rates===0?3:rates===1?2:1;const T_=av?sauv().av:P.et,c=av?C.k:tr?'p'+pe+'-'+pd:'n'+lv;if(et>(T_[c]||0)){T_[c]=et;mieux=true}}
  enCours=null;const cr=(enf?'v':'n')+lv;if(inf&&score>(P.rec[cr]||0))P.rec[cr]=score;if(pts)({avant,record}=noteScore(...cleS(lv),pointsJeu));
  garde(true);
  ecranFin({niv,pts,points:pointsJeu,avant,record,m:mf,rg:rf,pe,pd,vd,lv,ch,dif,mode,jeu,score,total:n,et,fini,mieux,pl,t,revoir});
}
// Partie arrêtée en route : le score déjà fait compte quand même.
function quitte(){tour++;if(enCours){noteScore(...enCours);enCours=null}tais();Musique.arrete();pause=false;[...scenes].forEach(s=>s.tue());jeuCourant=null;document.body.dataset.ecran='accueil';$id('saute').hidden=true;$id('pause').hidden=true;garde(true);dessineAccueil();return modeEnCours}
