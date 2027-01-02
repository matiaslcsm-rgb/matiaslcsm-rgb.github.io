/* SMU (San Miguel Underground) · radio. Todas las pistas se pueden usar en un juego si se nombra al autor (sale en Más
   créditos y en el cartel de la radio): Hinkik, Creo, Broke For Free y Punch Deck son CC BY 3.0; White Bat Audio tiene
   licencia propia que permite videojuegos. No poner temas de NCS ni TheFatRat: son libres para videos, no para juegos.
   l: '4' CC BY 4.0, '0' dominio público, 'd' permiso del autor en su página. en: momentos en que suena y d: segundo en que
   explota (los usa dj.js). h:1 = tema fuerte: con uno de esos arranca la radio. Se cargan de a una. Se suman con sumar.py. */
const GEN=['Mezcla','Electro','Nocturna','Pesada','Calle'];
const PISTAS=[
 {f:'ele1',g:1,t:'Time Leaper',a:'Hinkik',w:'https://soundcloud.com/hinkik/time-leaper',h:1,en:'ca',d:1.8},
 {f:'ele2',g:1,t:'Skystrike',a:'Hinkik',w:'https://soundcloud.com/hinkik/skystrike',h:1,en:'ca pi',d:1.2},
 {f:'ele3',g:1,t:'Realms',a:'Hinkik y A Himitsu',w:'https://soundcloud.com/hinkik/realms',en:'li ca',d:12.2},
 {f:'ele4',g:1,t:'Dimension',a:'Creo',w:'https://soundcloud.com/creo/dimension',h:1,en:'ca pi'},
 {f:'ele5',g:1,t:'Sphere',a:'Creo',w:'https://soundcloud.com/creo/sphere',h:1,en:'ca',d:1.8},
 {f:'noc1',g:2,t:'Dead Or Alive',a:'Karl Casey @ White Bat Audio',w:'https://whitebataudio.com',h:1,en:'me li'},
 {f:'noc2',g:2,t:'Klendathu Drop',a:'Karl Casey @ White Bat Audio',w:'https://whitebataudio.com',en:'me du',d:15.6},
 {f:'noc3',g:2,t:'Dangerous',a:'Karl Casey @ White Bat Audio',w:'https://whitebataudio.com',en:'me li',d:17.4},
 {f:'noc4',g:2,t:'Digital Sunset',a:'Karl Casey @ White Bat Audio',w:'https://whitebataudio.com',en:'me li',d:4.2},
 {f:'noc5',g:2,t:'Galaxy',a:'Karl Casey @ White Bat Audio',w:'https://whitebataudio.com',en:'me li ta',d:16.0},
 {f:'noc6',g:2,t:'Eternal Night',a:'Karl Casey @ White Bat Audio',w:'https://whitebataudio.com',en:'me li',d:27.1},
 {f:'pes1',g:3,t:'Fight Like Hell',a:'Karl Casey @ White Bat Audio',w:'https://whitebataudio.com',h:1,en:'du pi',d:6.8},
 {f:'pes2',g:3,t:'Torn Flesh',a:'Karl Casey @ White Bat Audio',w:'https://whitebataudio.com',en:'du',d:15.3},
 {f:'pes3',g:3,t:'Catacombs',a:'Karl Casey @ White Bat Audio',w:'https://whitebataudio.com',en:'du',d:25.1},
 {f:'pes4',g:3,t:'Sabotage',a:'Karl Casey @ White Bat Audio',w:'https://whitebataudio.com',en:'du pi',d:41.3},
 {f:'pes5',g:3,t:'Replicant Hunter',a:'Karl Casey @ White Bat Audio',w:'https://whitebataudio.com',en:'du pi',d:1.2},
 {f:'cal1',g:4,t:'Night Owl',a:'Broke For Free',w:'https://freemusicarchive.org/music/Broke_For_Free/Directionless_EP/',h:1,en:'ta li'},
 {f:'cal2',g:4,t:'Nothing Like Captain Crunch',a:'Broke For Free',w:'https://freemusicarchive.org/music/Broke_For_Free/Slam_Funk',en:'ta li ca',d:2.8},
 {f:'cal3',g:4,t:'Caught In The Beat',a:'Broke For Free',w:'https://freemusicarchive.org/music/Broke_For_Free/Slam_Funk',en:'ta li',d:22.6},
 {f:'cal4',g:4,t:'Covered In Oil',a:'Broke For Free',w:'https://freemusicarchive.org/music/Broke_For_Free/Slam_Funk',en:'ta li',d:7.7},
 {f:'cal5',g:4,t:'Brazilian Street Fight',a:'Punch Deck',w:'https://soundcloud.com/punch-deck/brazilian-street-fight',en:'ta ca',d:9.1},
 {f:'cal6',g:4,t:'Bhangra Bass',a:'Punch Deck',w:'https://soundcloud.com/punch-deck/bhangra-bass',en:'ta ca',d:6.0},
 {f:'cal7',g:4,t:"Carpathian Skyline",a:'displaced777',w:'https://playa777.itch.io/free-phonk-wave-game-music',l:'d',en:'de',h:1},
 {f:'cal8',g:4,t:"Frozen Dreams",a:'displaced777',w:'https://playa777.itch.io/free-phonk-wave-game-music',l:'d',en:'de li',d:26.2},
 {f:'cal9',g:4,t:"Apocalypse",a:'displaced777',w:'https://playa777.itch.io/free-phonk-wave-game-music',l:'d',en:'de',d:16.5},
 {f:'cal10',g:4,t:"Metropolis",a:'displaced777',w:'https://playa777.itch.io/free-phonk-wave-game-music',l:'d',en:'de ca'},
 {f:'cal11',g:4,t:"Outlaws",a:'displaced777',w:'https://playa777.itch.io/free-phonk-wave-game-music',l:'d',en:'de'},
 {f:'cal12',g:4,t:"Fire Walk with Me",a:'displaced777',w:'https://playa777.itch.io/free-phonk-wave-game-music',l:'d',en:'ca',d:24.0},
 {f:'noc7',g:2,t:"Transcendental",a:'displaced777',w:'https://playa777.itch.io/free-phonk-wave-game-music',l:'d',en:'me de',d:42.6},
 {f:'noc8',g:2,t:"Lost in the Sunset",a:'displaced777',w:'https://playa777.itch.io/free-phonk-wave-game-music',l:'d',en:'me',d:21.0},
 {f:'noc9',g:2,t:"Drowning",a:'displaced777',w:'https://playa777.itch.io/free-phonk-wave-game-music',l:'d',en:'me li',d:15.6},
 {f:'noc10',g:2,t:"Rain",a:'displaced777',w:'https://playa777.itch.io/free-phonk-wave-game-music',l:'d',en:'li me',d:41.7},
 {f:'noc11',g:2,t:"Nostalgia Ocean",a:'displaced777',w:'https://playa777.itch.io/free-phonk-wave-game-music',l:'d',en:'me ta'},
 {f:'noc12',g:2,t:"Silicon Age",a:'displaced777',w:'https://playa777.itch.io/free-phonk-wave-game-music',l:'d',en:'ta li'},
 {f:'ele6',g:1,t:"Shadows of Chornobyl",a:'displaced777',w:'https://playa777.itch.io/free-phonk-wave-game-music',l:'d',en:'ca pi',d:28.1},
 {f:'ele7',g:1,t:"Comeback",a:'displaced777',w:'https://playa777.itch.io/free-phonk-wave-game-music',l:'d',en:'ca li',d:37.7},
 {f:'ele8',g:1,t:"Midnight Trial",a:'elevchyt',w:'https://elevchyt.itch.io/ps1-era-inspired-jungledrum-bass-music-pack-free',l:'4',en:'ca pi',d:15.0,h:1},
 {f:'ele9',g:1,t:"Sunset Relay",a:'elevchyt',w:'https://elevchyt.itch.io/ps1-era-inspired-jungledrum-bass-music-pack-free',l:'4',en:'ca li'},
 {f:'ele10',g:1,t:"Activez Les Plaisir",a:'elevchyt',w:'https://elevchyt.itch.io/ps1-era-inspired-jungledrum-bass-music-pack-free',l:'4',en:'ca li',d:6.0},
 {f:'ele11',g:1,t:"Jungle Jargon",a:'elevchyt',w:'https://elevchyt.itch.io/ps1-era-inspired-jungledrum-bass-music-pack-free',l:'4',en:'pi ca',d:1.4},
 {f:'ele12',g:1,t:"Short Circuit",a:'elevchyt',w:'https://elevchyt.itch.io/ps1-era-inspired-jungledrum-bass-music-pack-free',l:'4',en:'pi du',d:30.0},
 {f:'ele13',g:1,t:"Rush",a:'Of Far Different Nature',w:'https://fardifferent.bandcamp.com/',l:'4',en:'pi ca',d:20.2,h:1},
 {f:'pes6',g:3,t:"Crypt",a:'Of Far Different Nature',w:'https://fardifferent.bandcamp.com/',l:'4',en:'du',d:31.8},
 {f:'ele14',g:1,t:"Another Step Back",a:'Of Far Different Nature',w:'https://fardifferent.bandcamp.com/',l:'4',en:'pi ca',d:23.0},
 {f:'pes7',g:3,t:"Ritual",a:'Of Far Different Nature',w:'https://fardifferent.bandcamp.com/',l:'4',en:'du',d:37.0},
 {f:'ele15',g:1,t:"Darkness Road (Climax Remake)",a:'MintoDog',w:'https://opengameart.org/content/darkness-roadremeke',l:'0',en:'pi du',d:5.3},
 {f:'pes8',g:3,t:"Super Wreck Roadway",a:'Umplix',w:'https://opengameart.org/content/super-wreck-roadway',l:'0',en:'ca du',d:17.8},
 {f:'pes9',g:3,t:"Hot Rod Hot",a:'Fan Zoo',w:'https://fan-zoo.itch.io/racing-music-pack',l:'4',en:'ca',h:1},
 {f:'pes10',g:3,t:"Night Rockus",a:'Fan Zoo',w:'https://fan-zoo.itch.io/racing-music-pack',l:'4',en:'ca'},
 {f:'pes11',g:3,t:"No Shortcut",a:'Fan Zoo',w:'https://fan-zoo.itch.io/racing-music-pack',l:'4',en:'ca'},
 {f:'pes12',g:3,t:"Panama",a:'Fan Zoo',w:'https://fan-zoo.itch.io/racing-music-pack',l:'4',en:'ca li'},
 {f:'pes13',g:3,t:"Fast Is Fast",a:'Fan Zoo',w:'https://fan-zoo.itch.io/racing-music-pack',l:'4',en:'ca pi'},
 {f:'pes14',g:3,t:"Trigger",a:'Fan Zoo',w:'https://fan-zoo.itch.io/racing-music-pack',l:'4',en:'ca du'},
 {f:'pes15',g:3,t:"Podium",a:'Fan Zoo',w:'https://fan-zoo.itch.io/racing-music-pack',l:'4',en:'fi',h:1},
 {f:'pes16',g:3,t:"Credits",a:'Fan Zoo',w:'https://fan-zoo.itch.io/racing-music-pack',l:'4',en:'fi'}];
const RADIO={el:null,lp:null,ga:null,act:null,cola:[],falla:false,err:0,taller:false};
/* ---------- TU MÚSICA ----------
   Los temas que elige cada uno. Quedan guardados en su navegador (IndexedDB): no se suben ni viajan con el juego. */
const PROPIA={g:GEN.length,L:[],url:null,av:''};GEN.push('Tu música');
const propiaDB=(modo,f)=>new Promise((ok,mal)=>{const q=indexedDB.open('smu-musica',1);q.onupgradeneeded=()=>q.result.createObjectStore('t',{keyPath:'n'});q.onerror=()=>mal(q.error);q.onsuccess=()=>{const d=q.result,t=d.transaction('t',modo),s=t.objectStore('t');let R;const x=f(s);if(x)x.onsuccess=()=>{R=x.result};t.oncomplete=()=>{d.close();ok(R)};t.onerror=t.onabort=()=>{d.close();mal(t.error)}}});
// título y artista, si el archivo los trae (ID3); si no, el nombre del archivo
async function propiaDatos(f){const o={t:f.name.replace(/\.[^.]+$/,'').replace(/_/g,' '),a:''};try{const u=new Uint8Array(await f.slice(0,65536).arrayBuffer());if(u[0]==73&&u[1]==68&&u[2]==51){const v=u[3],S=i=>v==4?u[i]<<21|u[i+1]<<14|u[i+2]<<7|u[i+3]:(u[i]<<24|u[i+1]<<16|u[i+2]<<8|u[i+3])>>>0;let i=10;while(i<u.length-11&&u[i]){const k=String.fromCharCode(...u.slice(i,i+4)),l=S(i+4);if(l<=0||i+10+l>u.length)break;if(k=='TIT2'||k=='TPE1'){const c=u[i+10],x=new TextDecoder(['latin1','utf-16','utf-16be','utf-8'][c]||'utf-8').decode(u.slice(i+11,i+10+l)).replace(/\0+$/,'').trim();if(x)o[k=='TIT2'?'t':'a']=x}i+=10+l}}}catch(e){}
  o.t=o.t.replace(/\s*[\[(][^\])]*(official|oficial|video|audio|lyric|download|soundtrack|\bhd\b|\b4k\b)[^\])]*[\])]/gi,'').trim()||f.name;const m=/^(.{2,40}?)\s+[-–]\s+(.+)$/.exec(o.t);if(m){o.a=m[1];o.t=m[2]}return o}
const propiaOrden=()=>PROPIA.L.sort((a,b)=>a.n<b.n?-1:1);
async function propiaSuma(files){const L=[...files].filter(f=>/^audio\//.test(f.type)||/\.(mp3|m4a|ogg|oga|opus|wav|flac|aac)$/i.test(f.name));let mal=0;for(let i=0;i<L.length;i++){const f=L[i];PROPIA.av='Guardando '+(i+1)+' de '+L.length+'…';propiaVer();const d=await propiaDatos(f),x={n:f.name,t:d.t,a:d.a,b:new Blob([await f.arrayBuffer()],{type:f.type||'audio/mpeg'})};try{await propiaDB('readwrite',s=>s.put(x))}catch(e){mal++}const j=PROPIA.L.findIndex(q=>q.n==x.n);if(j>=0&&PROPIA.L[j].m){x.m=PROPIA.L[j].m;try{await propiaDB('readwrite',s=>s.put(x))}catch(e){}}const p={...x,g:PROPIA.g};j<0?PROPIA.L.push(p):PROPIA.L[j]=p}propiaOrden();
  PROPIA.av=!L.length?'Ahí no hay ningún archivo de audio.':mal?'Suenan ahora, pero '+mal+' no entraron en el navegador: vas a tener que elegirlos de nuevo.':'';if(L.length){save.gen=PROPIA.g;guardar();audio();RADIO.cola=[];RADIO.colas={};radioSigue()}propiaVer()}
async function propiaBorra(){try{await propiaDB('readwrite',s=>s.clear())}catch(e){}PROPIA.L=[];PROPIA.av='';RADIO.cola=[];RADIO.colas={};if(save.gen==PROPIA.g)save.gen=0;guardar();if(RADIO.act&&RADIO.act.b)radioSigue();propiaVer()}
const propiaVer=()=>{for(const id of['aj','pa2'])if($(id)&&$(id).offsetParent&&!(save.ajT||0))ajustes(id)};
try{propiaDB('readonly',s=>s.getAll()).then(R=>{PROPIA.L=(R||[]).map(x=>({...x,g:PROPIA.g}));propiaOrden();if(PROPIA.L.length&&save.gen==PROPIA.g&&RADIO.act&&!RADIO.act.b){RADIO.cola=[];RADIO.colas={};radioSigue()}propiaVer()}).catch(()=>{})}catch(e){}
/* ---------- CADA TEMA EN SU MOMENTO ----------
   1 tranquilo: menú y manejo libre. 2 movido: carreras. 3 pesado: duelos, picadas y persecuciones. Sin marca suena siempre.
   La música libre se reparte por emisora: nocturna tranquila, electro y calle movidas, pesada pesada. */
const momDe=p=>p.b?p.m||0:[0,2,1,3,2][p.g]||0,MOMN=['Siempre','Tranquilo','Carrera','Pesado'];
// las colas quedan guardadas por momento: un tema no se repite hasta que pasaron los demás
function radioMomento(m,yaNo){if(RADIO.mo==m)return;(RADIO.colas=RADIO.colas||{})[RADIO.mo||1]=RADIO.cola;RADIO.mo=m;RADIO.cola=RADIO.colas[m]||[];if(save.mom===0||yaNo||!RADIO.act)return;const a=momDe(RADIO.act);if(a&&a!=m)radioSigue()}
async function propiaMarca(p,m){p.m=m;RADIO.cola=[];RADIO.colas={};try{await propiaDB('readwrite',s=>s.put({n:p.n,t:p.t,a:p.a,b:p.b,m}))}catch(e){}}
function radioLista(){const g=save.gen||0,mio=PROPIA.L,L=g==PROPIA.g&&mio.length?mio.slice():PISTAS.filter(p=>p.g&&(!g||g==PROPIA.g||p.g==g));for(let i=L.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[L[i],L[j]]=[L[j],L[i]]}{/* sólo los del momento, si hay */const m=RADIO.mo||1,q=save.mom===0?L:L.filter(p=>!momDe(p)||momDe(p)==m);if(q.length>1&&q.length<L.length){L.length=0;L.push(...q)}}if(!RADIO.act){const i=L.findIndex(p=>p.h);i>0&&L.unshift(L.splice(i,1)[0])}if(L.length>1&&L[0]==RADIO.act)L.push(L.shift());return L}
function radioArma(){if(RADIO.el||!AC||RADIO.falla)return;try{const e=RADIO.el=new Audio;e.preload='auto';e.setAttribute('playsinline','');const local=RADIO.local=location.protocol=='file:';/* abierto como archivo el navegador no deja pasar la música por los filtros: suena directo */const s=local?AC.createGain():AC.createMediaElementSource(e);RADIO.lp=AC.createBiquadFilter();RADIO.lp.type='lowpass';RADIO.lp.frequency.value=19000;RADIO.ga=AC.createGain();RADIO.ga.gain.value=.7;s.connect(RADIO.lp);RADIO.lp.connect(RADIO.ga);RADIO.ga.connect(au.mu);e.addEventListener('ended',()=>radioSigue());e.addEventListener('playing',()=>{RADIO.err=0});e.addEventListener('error',()=>{if(!e.getAttribute('src'))return;if(++RADIO.err>2){RADIO.falla=true;RADIO.act=null}else radioSigue()})}catch(x){RADIO.falla=true}}
function radioPone(p){radioArma();if(!RADIO.el||RADIO.falla)return;if(RADIO.local)RADIO.el.volume=clamp(save.mus*save.son*.7,0,1);RADIO.act=p;RADIO.el.loop=!p.g;if(PROPIA.url){URL.revokeObjectURL(PROPIA.url);PROPIA.url=null}RADIO.el.src=p.b?PROPIA.url=URL.createObjectURL(p.b):'radio/'+p.f+'.mp3';if(save.mus&&save.son){const q=RADIO.el.play();q&&q.catch(()=>{})}if(p.g&&save.mus)radioCartel(p);temaBoton()}
// el botón de pasar de tema muestra lo que suena; está en la carrera y en el menú
function temaBoton(){const p=RADIO.act,no=!p||RADIO.falla||!save.mus||!save.son;for(const b of document.querySelectorAll('.ptm')){b.hidden=no;if(!no){b.lastChild.textContent=p.t;b.title='Pasar de tema ('+tecN('mu')+')'+(p.a?': '+p.t+', '+p.a:'')}}}
for(const b of document.querySelectorAll('.ptm'))b.onclick=()=>{audio();if(RADIO.el&&!RADIO.falla)radioSigue();b.blur()};
function radioSigue(){if(!RADIO.cola.length)RADIO.cola=radioLista();radioPone(RADIO.cola.shift())}
// la radio es una sola: suena en el menú y sigue de largo en la calle
function radioModo(taller){if(!AC)return;RADIO.taller=taller;radioMomento(taller||typeof ev=='undefined'||!ev||ev.t=='libre'?1:/^(duelo|picada)$/.test(ev.t)?3:2);if(!RADIO.act)radioSigue()}
function radioVolumen(){temaBoton();if(!au.mu)return;au.mu.gain.value=save.mus*save.son;if(!RADIO.el)return;if(RADIO.local)RADIO.el.volume=clamp(save.mus*save.son*.7,0,1);if(!save.mus||!save.son)RADIO.el.pause();else if(RADIO.act&&!document.hidden){const q=RADIO.el.play();q&&q.catch(()=>{})}}
let radT=0;function radioCartel(p){const e=$('rad');e.innerHTML='<i></i><b></b><span></span>';e.children[0].textContent=GEN[p.g];e.children[1].textContent=p.t;e.children[2].textContent=p.a;e.classList.add('va');clearTimeout(radT);radT=setTimeout(()=>e.classList.remove('va'),5200)}
document.addEventListener('visibilitychange',()=>{if(!RADIO.el)return;if(document.hidden)RADIO.el.pause();else radioVolumen()});
{const u=$('cru'),li=(tx,L,lic,url,fin)=>{const l=document.createElement('li'),k=document.createElement('a');l.append(tx);L.forEach((p,i)=>{const a=document.createElement('a');a.href=p.w;a.textContent='"'+p.t+'"'+(!p.l&&(p.g==2||p.g==3)?'':' ('+p.a+')');l.append(a,i<L.length-1?', ':'. ')});k.href=url;k.textContent=lic;l.append(k,fin);u.append(l)};
 const B3=['Creative Commons Atribución 3.0','https://creativecommons.org/licenses/by/3.0/'],B4=['Creative Commons Atribución 4.0','https://creativecommons.org/licenses/by/4.0/'],aj='. Se ajustó el volumen y algunas están recortadas.';
 li('Música: ',PISTAS.filter(p=>!p.l&&(p.g==1||p.g==4)),...B3,aj);li('Música: ',PISTAS.filter(p=>p.l=='4'),...B4,aj);
 li('Music by Karl Casey @ White Bat Audio: ',PISTAS.filter(p=>!p.l&&(p.g==2||p.g==3)),'Licencia de White Bat Audio','https://whitebataudio.com/pages/license-agreement','.');
 li('Música: ',PISTAS.filter(p=>p.l=='d'),'Con permiso del autor, del disco Nostalgia Ocean','https://playa777.itch.io/free-phonk-wave-game-music',aj);
 li('Música: ',PISTAS.filter(p=>p.l=='0'),'CC0, dominio público','https://creativecommons.org/publicdomain/zero/1.0/',aj)}
