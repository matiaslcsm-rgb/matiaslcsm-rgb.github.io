/* SMU (San Miguel Underground) · radio. Todas las pistas se pueden usar en un juego si se nombra al autor (sale en Más
   créditos y en el cartel de la radio): Hinkik, Creo, Broke For Free y Punch Deck son CC BY 3.0; White Bat Audio tiene
   licencia propia que permite videojuegos. No poner temas de NCS ni TheFatRat: son libres para videos, no para juegos.
   h:1 = tema fuerte: con uno de esos arranca la radio. Se cargan de a una. */
const GEN=['Mezcla','Electro','Nocturna','Pesada','Calle'];
const PISTAS=[
 {f:'ele1',g:1,t:'Time Leaper',a:'Hinkik',w:'https://soundcloud.com/hinkik/time-leaper',h:1},
 {f:'ele2',g:1,t:'Skystrike',a:'Hinkik',w:'https://soundcloud.com/hinkik/skystrike',h:1},
 {f:'ele3',g:1,t:'Realms',a:'Hinkik y A Himitsu',w:'https://soundcloud.com/hinkik/realms'},
 {f:'ele4',g:1,t:'Dimension',a:'Creo',w:'https://soundcloud.com/creo/dimension',h:1},
 {f:'ele5',g:1,t:'Sphere',a:'Creo',w:'https://soundcloud.com/creo/sphere',h:1},
 {f:'noc1',g:2,t:'Dead Or Alive',a:'Karl Casey @ White Bat Audio',w:'https://whitebataudio.com',h:1},
 {f:'noc2',g:2,t:'Klendathu Drop',a:'Karl Casey @ White Bat Audio',w:'https://whitebataudio.com'},
 {f:'noc3',g:2,t:'Dangerous',a:'Karl Casey @ White Bat Audio',w:'https://whitebataudio.com'},
 {f:'noc4',g:2,t:'Digital Sunset',a:'Karl Casey @ White Bat Audio',w:'https://whitebataudio.com'},
 {f:'noc5',g:2,t:'Galaxy',a:'Karl Casey @ White Bat Audio',w:'https://whitebataudio.com'},
 {f:'noc6',g:2,t:'Eternal Night',a:'Karl Casey @ White Bat Audio',w:'https://whitebataudio.com'},
 {f:'pes1',g:3,t:'Fight Like Hell',a:'Karl Casey @ White Bat Audio',w:'https://whitebataudio.com',h:1},
 {f:'pes2',g:3,t:'Torn Flesh',a:'Karl Casey @ White Bat Audio',w:'https://whitebataudio.com'},
 {f:'pes3',g:3,t:'Catacombs',a:'Karl Casey @ White Bat Audio',w:'https://whitebataudio.com'},
 {f:'pes4',g:3,t:'Sabotage',a:'Karl Casey @ White Bat Audio',w:'https://whitebataudio.com'},
 {f:'pes5',g:3,t:'Replicant Hunter',a:'Karl Casey @ White Bat Audio',w:'https://whitebataudio.com'},
 {f:'cal1',g:4,t:'Night Owl',a:'Broke For Free',w:'https://freemusicarchive.org/music/Broke_For_Free/Directionless_EP/',h:1},
 {f:'cal2',g:4,t:'Nothing Like Captain Crunch',a:'Broke For Free',w:'https://freemusicarchive.org/music/Broke_For_Free/Slam_Funk'},
 {f:'cal3',g:4,t:'Caught In The Beat',a:'Broke For Free',w:'https://freemusicarchive.org/music/Broke_For_Free/Slam_Funk'},
 {f:'cal4',g:4,t:'Covered In Oil',a:'Broke For Free',w:'https://freemusicarchive.org/music/Broke_For_Free/Slam_Funk'},
 {f:'cal5',g:4,t:'Brazilian Street Fight',a:'Punch Deck',w:'https://soundcloud.com/punch-deck/brazilian-street-fight'},
 {f:'cal6',g:4,t:'Bhangra Bass',a:'Punch Deck',w:'https://soundcloud.com/punch-deck/bhangra-bass'}];
const RADIO={el:null,lp:null,ga:null,act:null,cola:[],falla:false,err:0,taller:false};
function radioLista(){const g=save.gen||0,L=PISTAS.filter(p=>p.g&&(!g||p.g==g));for(let i=L.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[L[i],L[j]]=[L[j],L[i]]}if(!RADIO.act){const i=L.findIndex(p=>p.h);i>0&&L.unshift(L.splice(i,1)[0])}if(L.length>1&&L[0]==RADIO.act)L.push(L.shift());return L}
function radioArma(){if(RADIO.el||!AC||RADIO.falla)return;try{const e=RADIO.el=new Audio;e.preload='auto';e.setAttribute('playsinline','');const local=location.protocol=='file:';/* abierto como archivo el navegador no deja pasar la música por los filtros: suena directo */const s=local?AC.createGain():AC.createMediaElementSource(e);RADIO.lp=AC.createBiquadFilter();RADIO.lp.type='lowpass';RADIO.lp.frequency.value=19000;RADIO.ga=AC.createGain();RADIO.ga.gain.value=.7;s.connect(RADIO.lp);RADIO.lp.connect(RADIO.ga);RADIO.ga.connect(au.mu);e.addEventListener('ended',()=>radioSigue());e.addEventListener('playing',()=>{RADIO.err=0});e.addEventListener('error',()=>{if(!e.getAttribute('src'))return;if(++RADIO.err>2){RADIO.falla=true;RADIO.act=null}else radioSigue()})}catch(x){RADIO.falla=true}}
function radioPone(p){radioArma();if(!RADIO.el||RADIO.falla)return;RADIO.act=p;RADIO.el.loop=!p.g;RADIO.el.src='radio/'+p.f+'.mp3';if(save.mus&&save.son){const q=RADIO.el.play();q&&q.catch(()=>{})}if(p.g&&save.mus)radioCartel(p)}
function radioSigue(){if(!RADIO.cola.length)RADIO.cola=radioLista();radioPone(RADIO.cola.shift())}
// la radio es una sola: suena en el menú y sigue de largo en la calle
function radioModo(taller){if(!AC)return;RADIO.taller=taller;if(!RADIO.act)radioSigue()}
function radioVolumen(){if(!au.mu)return;au.mu.gain.value=save.mus*save.son;if(!RADIO.el)return;if(!save.mus||!save.son)RADIO.el.pause();else if(RADIO.act&&!document.hidden){const q=RADIO.el.play();q&&q.catch(()=>{})}}
let radT=0;function radioCartel(p){const e=$('rad');e.innerHTML='<i></i><b></b><span></span>';e.children[0].textContent=GEN[p.g];e.children[1].textContent=p.t;e.children[2].textContent=p.a;e.classList.add('va');clearTimeout(radT);radT=setTimeout(()=>e.classList.remove('va'),5200)}
document.addEventListener('visibilitychange',()=>{if(!RADIO.el)return;if(document.hidden)RADIO.el.pause();else radioVolumen()});
{const u=$('cru'),li=(tx,L,lic,url,fin)=>{const l=document.createElement('li'),k=document.createElement('a');l.append(tx);L.forEach((p,i)=>{const a=document.createElement('a');a.href=p.w;a.textContent='"'+p.t+'"'+(p.g==2||p.g==3?'':' ('+p.a+')');l.append(a,i<L.length-1?', ':'. ')});k.href=url;k.textContent=lic;l.append(k,fin);u.append(l)};
 li('Música: ',PISTAS.filter(p=>p.g==1||p.g==4),'Creative Commons Atribución 3.0','https://creativecommons.org/licenses/by/3.0/','. Se ajustó el volumen y algunas están recortadas.');
 li('Music by Karl Casey @ White Bat Audio: ',PISTAS.filter(p=>p.g==2||p.g==3),'Licencia de White Bat Audio','https://whitebataudio.com/pages/license-agreement','.')}
