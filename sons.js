// Sons : voix enregistrée, bruitages et musique, tout passe par un seul AudioContext (débloqué au premier toucher sur iPad).
let ac=null,bus_={};
const Son={bruits:true,musique:true,voix:true,muet:false};
try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch{}
// Fabrique un contexte tout neuf, puis ferme l'ancien. Si le navigateur refuse, on garde l'ancien.
let malade=false,figes=0,essais=0,vides=0,sans=0,muetDepuis=0,parti=false,grave=false,horloge=-1,vraie=0,soin=false,ne=0;
// Journal des pannes, affiché dans Réglages : il reste sur l'appareil, avec l'heure, et survit à un rechargement.
let JS=[];try{JS=JSON.parse(localStorage.getItem('turbomaths-son')||'[]')}catch{}if(!Array.isArray(JS))JS=[];
const noteSon=x=>{JS.push(new Date().toLocaleTimeString('fr-FR')+' '+x);JS=JS.slice(-40);try{localStorage.setItem('turbomaths-son',JSON.stringify(JS))}catch{}};
const etatSon=()=>`version ${typeof VERSION==='undefined'?'?':VERSION}, contexte ${ac?ac.state:'absent'}, horloge ${ac?ac.currentTime.toFixed(1):'-'}, session ${navigator.audioSession?navigator.audioSession.state+' '+navigator.audioSession.type:'non gérée'}, recréé ${Math.max(0,nbCree)} fois, voix ${Object.keys(VO).length}. ${JS.slice().reverse().join(' ; ')||'Aucune coupure repérée'}`;
// La session audio de la page peut rester bloquée après une interruption, même avec un contexte neuf : on la rend, on la reprend, et un son vide la réveille.
// Ce son vide est une vraie balise audio : tant qu'elle existe, même finie, iOS garde son lecteur sur l'écran verrouillé (« 0:00 »).
// Elle est donc vidée et retirée de la page dès qu'elle a fini, et au plus tard quand la page est cachée.
let muet_=null,vide_='';
function jette(){const m=muet_;muet_=null;if(!m)return;try{m.pause();m.removeAttribute('src');m.load()}catch{}m.remove()}
function session(){
  try{const s=navigator.audioSession;if(s){s.type='auto';s.type='playback'}}catch{}
  if(!iOS)return;
  try{jette();if(!vide_){const n=2205,b=new Uint8Array(44+n*2),v=new DataView(b.buffer),w=(o,t)=>[...t].forEach((c,i)=>b[o+i]=c.charCodeAt(0));w(0,'RIFF');v.setUint32(4,36+n*2,true);w(8,'WAVEfmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,22050,true);v.setUint32(28,44100,true);v.setUint16(32,2,true);v.setUint16(34,16,true);w(36,'data');v.setUint32(40,n*2,true);vide_=URL.createObjectURL(new Blob([b],{type:'audio/wav'}))}
    const m=muet_=new Audio(vide_);m.onended=()=>{if(m===muet_)jette()};document.body.append(m);m.play()?.catch(e=>{if(m===muet_){noteSon('réveil refusé '+e.name);jette()}})}catch{}
}
let nbCree=-1,relais=null,sonde=null;
const mesure=new Float32Array(2048);
function fabrique(){
  const n=new(window.AudioContext||window.webkitAudioContext)(),b={};
  const c=n.createDynamicsCompressor();c.threshold.value=-12;c.connect(n.destination);
  // La sonde écoute ce que le jeu envoie : elle distingue un jeu qui n'envoie rien d'un iPhone qui ne joue pas ce qu'on lui envoie.
  const o=n.createAnalyser();o.fftSize=2048;c.connect(o);
  for(const [k,v] of [['bruits',2.4],['musique',.62],['voix',1.25]]){const g=n.createGain();g.gain.value=v;g.connect(c);b[k]=g}
  return{n,b,o};
}
function adopte({n,b,o}){n.addEventListener('statechange',interruption);ac=n;bus_=b;sonde=o;ne=performance.now();parti=malade=grave=false;figes=essais=vides=0;horloge=-1}
const ferme=c=>{try{c.close().catch(()=>{})}catch{}};
// Le contexte en place marche-t-il ? S'il est mort, ou au retour d'une interruption (grave), on le ferme d'abord et on reprend la session : c'est ce qui débloque iOS.
// S'il marche, le nouveau démarre à côté et ne prend le relais qu'une fois en route : sinon chaque renouvellement fait un trou d'une seconde ou plus.
const vivant_=()=>ac&&ac.state==='running'&&parti&&!figes;
function cree(force){
  if(relais&&!force)return;
  nbCree++;
  if(!vivant_()||grave||force){if(nbCree){noteSon('recréé');session()}const vieux=ac;relais=null;if(vieux)ferme(vieux);adopte(fabrique());return}
  const f=relais=fabrique(),vieux=ac,motif=malade,debut=performance.now();f.n.resume().catch(()=>{});
  const suit=()=>{
    if(relais!==f||ac!==vieux||pause||document.hidden||performance.now()-debut>5000){if(relais===f){relais=null;ne=performance.now();malade=!vivant_()}ferme(f.n);return}
    if(f.n.state!=='running'||f.n.currentTime<.05||parle){setTimeout(suit,60);return}
    relais=null;adopte(f);if(motif)noteSon('relais pris');setTimeout(()=>ferme(vieux),1500);
  };
  setTimeout(suit,60);
}
// geste : vrai à la fin d'un toucher, seul moment où l'iPhone accepte de démarrer un contexte neuf.
function reveille(geste){
  if((pause||document.hidden)&&ac)return;
  try{
    // Sur iPhone et iPad, une panne muette ne se voit pas toujours : on renouvelle aussi le contexte de temps en temps, hors d'une phrase.
    const age=performance.now()-ne;if(!ac||geste===true&&(malade&&age>(vivant_()&&!grave?10000:3000)||iOS&&!parle&&age>40000))cree();
    if(ac.state!=='running')ac.resume().catch(()=>{});
  }catch{}
}
// Sur iPad et iPhone, le son peut mourir sans prévenir : contexte interrompu, horloge arrêtée, ou contexte « en marche » mais muet.
// On surveille l'horloge. Arrêtée : on arrête et on relance. En retard, même un court instant : il y a eu une coupure, le prochain toucher recrée tout.
const delai=(p,ms)=>Promise.race([Promise.resolve(p).catch(()=>{}),new Promise(r=>setTimeout(r,ms))]);
async function soigne(){
  if(soin||!ac)return;soin=true;const a=ac;
  try{await delai(a.suspend(),400);if(!pause&&!document.hidden&&a===ac)await delai(a.resume(),400)}catch{}
  noteSon('relancé, '+a.state);malade=true;essais++;figes=0;horloge=-1;soin=false;
}
setInterval(()=>{
  if(!ac||soin||pause||document.hidden){figes=vides=sans=0;horloge=-1;muetDepuis=0;return}
  const t=ac.currentTime,p=performance.now()/1000,age=performance.now()-ne;
  // Un contexte neuf peut mettre une à deux secondes à démarrer sur iPhone : ce n'est pas une panne, le relancer à ce moment-là crée la coupure.
  if(!parti){if(ac.state==='running'&&t>0){parti=true;if(age>800)noteSon('démarré en '+(age/1000).toFixed(1)+' s')}else if(age<3500)return}
  if(horloge<0){horloge=t;vraie=p;return}
  const arrete=ac.state!=='running'||t===horloge;if(p-vraie-(t-horloge)>.25){if(!malade)noteSon('horloge en retard, '+ac.state);malade=true}horloge=t;vraie=p;
  if(!arrete){if(muetDepuis){noteSon('son revenu après '+(p-muetDepuis).toFixed(1)+' s');muetDepuis=0}figes=0;essais=0}else{muetDepuis=muetDepuis||p;if(++figes>=2&&essais<3)soigne()}
  // Horloge en marche : la musique est-elle lancée, et sort-elle vraiment du jeu ?
  const jeu=document.body.dataset.ecran==='jeu'&&Son.musique&&!Son.muet;
  if(jeu&&!arrete&&Musique.joue){sonde.getFloatTimeDomainData(mesure);if(mesure.some(x=>Math.abs(x)>1e-4))vides=0;else if(++vides===5){noteSon('musique lancée mais signal vide');malade=true}}else vides=0;
  if(jeu&&!Musique.joue){if(++sans===10)noteSon('aucune musique lancée par le jeu')}else sans=0;
},400);
// Notification, appel, écouteurs, retour dans la page : on relance tout de suite, et le prochain toucher recrée tout.
let coupe=false;
const interruption=()=>{const i=ac?.state==='interrupted'||navigator.audioSession?.state==='interrupted';if(coupe&&!i&&!pause&&!document.hidden){essais=0;setTimeout(soigne,150)}if(i!==coupe)noteSon(i?'interrompu':'fin d’interruption');if(i)malade=grave=true;coupe=i};
try{navigator.audioSession?.addEventListener?.('statechange',()=>{if(!document.hidden)noteSon('session '+navigator.audioSession.state);interruption()})}catch{}
try{navigator.mediaDevices?.addEventListener?.('devicechange',()=>{noteSon('sortie audio changée');malade=true})}catch{}
// Page cachée (écran verrouillé, autre application) : on coupe tout et on rend la session audio, sinon iOS croit que la page joue encore
// et affiche son lecteur sur l'écran verrouillé. Au retour : session reprise, son relancé (sauf en pause), et le prochain toucher recrée tout.
let cachee=false;
function pageCachee(){
  if(cachee||!ac)return;cachee=malade=true;noteSon('page cachée');tais();
  try{ac.suspend().catch(()=>{})}catch{}
  jette();
  try{if(navigator.audioSession)navigator.audioSession.type='auto'}catch{}
}
function pageRevenue(){
  if(!cachee)return;cachee=false;malade=grave=true;essais=0;noteSon('page revenue');
  try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch{}
  reveille();
}
document.addEventListener('visibilitychange',()=>document.hidden?pageCachee():pageRevenue());
addEventListener('pagehide',pageCachee);addEventListener('pageshow',e=>{if(e.persisted)malade=true;if(!document.hidden)pageRevenue()});
addEventListener('pointerdown',()=>reveille(),true);addEventListener('pointerup',()=>reveille(true),true);addEventListener('touchend',()=>reveille(true),true);
const actif=k=>ac&&ac.state==='running'&&!Son.muet&&Son[k];

// ---------- voix ----------
let VO={},paquet=null,tourVoix=0,source=null,parle=false;
const paquets={};
const chargeVoix=v=>paquets[v]=paquets[v]||fetch('voix-'+v+'.json').then(r=>{if(!r.ok)throw 0;return r.json()}).catch(()=>{delete paquets[v];return{}});
async function choisisVoix(v){paquet=v;const met=o=>{if(paquet===v)for(const k in o)VO[k]={b:o[k]}};met(await chargeVoix(v));chargeVoix(v+'3').then(met).then(()=>chargeVoix(v+'2')).then(met)}
async function tampon(k){
  const o=VO[k];if(!o||!ac)return null;
  if(!o.a){const u=Uint8Array.from(atob(o.b),c=>c.charCodeAt(0));o.a=await new Promise((r,j)=>{setTimeout(j,3000);const p=ac.decodeAudioData(u.buffer,r,j);p&&p.catch&&p.catch(()=>{})}).catch(()=>null)}
  return o.a;
}
const tais=()=>{tourVoix++;try{source&&source.stop()}catch{}source=null;parle=false;baisse(false)};
const baisse=b=>{if(ac)bus_.musique.gain.setTargetAtTime(b?.2:.62,ac.currentTime,.06)};
// Dit une suite d'extraits. Rend la main à la fin, ou tout de suite si la voix est coupée.
async function dire(...ks){
  ks=ks.flat().filter(Boolean);tais();
  // « fabrique » + « n42 » : on prend la phrase entière si elle existe.
  for(let i=0;i<ks.length-1;i++)if(VO[ks[i]+'+'+ks[i+1]])ks.splice(i,2,ks[i]+'+'+ks[i+1]);
  const t=tourVoix;if(!ks.length)return false;
  // Contexte en train de démarrer : on lui laisse un instant plutôt que de perdre la consigne.
  for(let i=0;i<15&&ac&&ac.state!=='running'&&Son.voix&&!Son.muet&&!pause&&!document.hidden;i++){await new Promise(r=>setTimeout(r,80));if(t!==tourVoix)return false}
  if(!actif('voix'))return false;
  baisse(true);parle=true;
  for(const k of ks){
    const b=await tampon(k);if(t!==tourVoix)return false;if(!b)continue;
    await new Promise(r=>{const s=ac.createBufferSource();s.buffer=b;s.connect(bus_.voix);s.onended=r;source=s;s.start();setTimeout(r,b.duration*1000+400)});
    if(t!==tourVoix)return false;
  }
  parle=false;baisse(false);return true;
}

// ---------- bruitages ----------
const demi=(f,n)=>f*2**(n/12);
function note(f,at=0,len=.18,type='triangle',vol=.16,to=0,dest='bruits'){
  if(!actif(dest))return;const t=Math.max(ac.currentTime,at>100?at-100:ac.currentTime+at),o=ac.createOscillator(),g=ac.createGain();
  o.type=type;o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+len);
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+.008);g.gain.exponentialRampToValueAtTime(.0001,t+len);
  o.connect(g).connect(bus_[dest]);o.start(t);o.stop(t+len+.03);
}
let bruitBlanc=null;
function souffle(at=0,len=.1,vol=.2,f=4000,q=1,dest='bruits'){
  if(!actif(dest))return;
  if(!bruitBlanc){bruitBlanc=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);const d=bruitBlanc.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}
  const t=Math.max(ac.currentTime,at>100?at-100:ac.currentTime+at),s=ac.createBufferSource(),b=ac.createBiquadFilter(),g=ac.createGain();s.buffer=bruitBlanc;b.type='bandpass';b.frequency.value=f;b.Q.value=q;
  g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0001,t+len);s.connect(b).connect(g).connect(bus_[dest]);s.start(t);s.stop(t+len+.02);
}
const FX={
  clic:()=>note(660,0,.07,'square',.06,880),
  pose:(i=0)=>{note(demi(330,i*2),0,.1,'triangle',.2,demi(330,i*2-5));souffle(0,.04,.12,2500)},
  retire:()=>note(520,0,.13,'sine',.14,240),
  tic:(i=0)=>note(demi(523,Math.min(i,24)),0,.12,'triangle',.18),
  juste:()=>{[0,4,7,12].forEach((n,i)=>note(demi(587,n),i*.06,.22,'square',.07));[24,28].forEach((n,i)=>note(demi(587,n),.26+i*.05,.25,'sine',.08))},
  faux:()=>{note(220,0,.16,'sawtooth',.1,150);note(165,.13,.28,'sawtooth',.1,90)},
  perdu:()=>{[0,-1,-2,-3].forEach((n,i)=>note(demi(330,n),i*.14,i===3?.5:.13,'square',.07,i===3?demi(330,-6):0))},
  pop:()=>{souffle(0,.09,.5,1500,.6);note(900,0,.08,'sine',.25,200)},
  croc:()=>{souffle(0,.06,.5,900,.8);souffle(.13,.06,.4,1100,.8);note(120,0,.12,'square',.1,70)},
  saut:()=>note(260,0,.22,'sine',.22,720),
  plouf:()=>{souffle(0,.3,.35,700,.7);note(400,0,.25,'sine',.15,90)},
  whoosh:()=>{souffle(0,.32,.28,1200,.6);note(180,0,.3,'sine',.12,700)},
  decolle:()=>{souffle(0,1.1,.5,500,.4);note(90,0,1,'sawtooth',.1,420)},
  frappe:()=>{souffle(0,.07,.6,500,.7);note(160,0,.13,'square',.16,60)},
  cloche:()=>{note(1318,0,.5,'sine',.16);note(1976,.02,.4,'sine',.07)},
  piece:()=>{note(1568,0,.1,'square',.05);note(2093,.07,.25,'square',.05)},
  moteur:()=>note(80,0,.4,'sawtooth',.1,130),
  bip:u=>note(u?1318:880,0,.08,'square',.07),
  boum:()=>{souffle(0,.6,.8,220,.5);note(140,0,.5,'sine',.4,35)},
  vite:()=>{for(let i=0;i<8;i++)note(demi(440,i*2),i*.07,.1,'square',.07);[0,4,7].forEach(n=>note(demi(880,n),.6,.4,'square',.05))},
  boss:()=>{for(let i=0;i<4;i++){note(110,i*.28,.24,'sawtooth',.12);note(155,i*.28,.24,'sawtooth',.08)}},
  tada:()=>{[[0,0],[0,.13],[0,.26],[5,.39],[4,.62],[7,.75]].forEach(([n,t])=>[0,4,7].forEach(h=>note(demi(392,n+h),t,.32,'triangle',.09)));[12,16,19,24].forEach(n=>note(demi(392,n),1,.9,'triangle',.08))},
};

// ---------- musique : petites boucles générées, le tempo suit la vitesse du jeu ----------
const GAMMES=[[0,2,4,7,9],[0,3,5,7,10],[0,2,5,7,9],[0,4,5,7,11]],SUITES=[[0,5,7,5],[0,-3,5,7],[0,7,-3,5],[0,3,5,-2]];
const Musique={
  id:0,joue:null,
  lance(graine,bpm=126,genre='jeu'){
    this.arrete();if(!ac)return;
    let s=graine*7919+13;const h=()=>(s=(s*16807)%2147483647)/2147483647;
    const g=GAMMES[Math.floor(h()*4)],su=SUITES[Math.floor(h()*4)],base=[110,123.5,98,130.8][Math.floor(h()*4)],mel=Array.from({length:16},()=>h()<.62?g[Math.floor(h()*5)]+(h()<.3?12:0):null),onde=['square','triangle','sawtooth'][Math.floor(h()*3)],contre=h()<.5;
    let pas=0,t=ac.currentTime+.05;
    const coup=()=>{
      if(!ac||ac.state!=='running')return;const d=60/bpm/4;if(t<ac.currentTime-.3||t>ac.currentTime+1)t=ac.currentTime+.03;
      while(t<ac.currentTime+.14){
        const i=pas%16,m=su[Math.floor(pas/16)%4],a=100+t;
        if(i%4===0){note(130,a,.1,'sine',.5,45,'musique')}
        if(i%8===4)souffle(a,.09,.34,1900,.7,'musique');
        if(contre?i%4===2:i%2===0)souffle(a,.03,.16,8000,1,'musique');
        if(i%4===0||i%8===6||(genre==='boss'&&i%2===0))note(demi(base/2,m+(i%8===6?7:0)),a,d*1.7,'sawtooth',.2,0,'musique');
        if(genre!=='calme'&&mel[i]!=null)note(demi(base*4,m+mel[i]),a,d*1.3,onde,onde==='triangle'?.2:.08,0,'musique');
        if(genre==='calme'&&i%4===2)[0,4,7].forEach(n=>note(demi(base*2,m+n),a,d*1.5,'triangle',.1,0,'musique'));
        t+=d;pas++;
      }
    };
    coup();this.joue=setInterval(coup,30);
  },
  arrete(){clearInterval(this.joue);this.joue=null},
};
