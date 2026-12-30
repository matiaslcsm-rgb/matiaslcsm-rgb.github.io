/* SMU (San Miguel Underground) · radio. Todas las pistas se pueden usar en un juego: CC0 (dominio público) o, las de
   Kevin MacLeod, CC BY 4.0, que pide nombrarlo (sale en Más créditos y en el cartel de la radio). Se cargan de a una. */
const GEN=['Mezcla','Dubstep','Electro','Rock','Calle'];
const PISTAS=[
 {f:'ele5',g:1,t:'Volatile Reaction',a:'Kevin MacLeod',km:1},
 {f:'ele6',g:2,t:'Pyro Flow',a:'Kevin MacLeod',km:1},
 {f:'ele7',g:2,t:'Cut and Run',a:'Kevin MacLeod',km:1},
 {f:'ele8',g:2,t:'Latin Industries',a:'Kevin MacLeod',km:1},
 {f:'roc5',g:3,t:'Exhilarate',a:'Kevin MacLeod',km:1},
 {f:'roc6',g:3,t:'Obliteration',a:'Kevin MacLeod',km:1},
 {f:'roc7',g:3,t:'Highway Fever',a:'HoliznaCC0',w:'https://freemusicarchive.org/music/holiznacc0/jesus-i-love-you-but-i-hate-myself/highway-fever'},
 {f:'roc8',g:3,t:'Mega Metal',a:'Loyalty Freak Music',w:'https://freemusicarchive.org/music/Loyalty_Freak_Music/HYPER_METAL_/'},
 {f:'roc9',g:3,t:'Dizzy Racing',a:'Zane Little Music',w:'https://opengameart.org/node/140078'},
 {f:'cal1',g:4,t:'Hustle',a:'Kevin MacLeod',km:1},
 {f:'cal2',g:4,t:'Raw',a:'Kevin MacLeod',km:1},
 {f:'cal3',g:4,t:'No Frills Cumbia',a:'Kevin MacLeod',km:1},
 {f:'cal4',g:4,t:'Dirt Rhodes',a:'Kevin MacLeod',km:1},
 {f:'dub1',g:1,t:'Eastern Arctic Dubstep',a:'VishwaJai',u:'eastern-arctic-dubstep'},
 {f:'dub2',g:1,t:'Ai Contact',a:'Of Far Different Nature',u:'ai-contact'},
 {f:'dub3',g:1,t:'Final Hour',a:'isaiah658',u:'final-hour'},
 {f:'ele1',g:2,t:'Bouncer',a:'Of Far Different Nature',u:'bouncer-0'},
 {f:'ele2',g:2,t:'Funky House',a:'Of Far Different Nature',u:'funky-house'},
 {f:'ele3',g:2,t:'Trace Agent',a:'vitalezzz',u:'trace-agent'},
 {f:'ele4',g:2,t:'Darkness Road (Climax)',a:'MintoDog',u:'darkness-roadremake'},
 {f:'roc1',g:3,t:'Super Wreck Roadway',a:'Umplix',u:'super-wreck-roadway'},
 {f:'roc2',g:3,t:'Detour',a:'Zane Little Music',u:'detour'},
 {f:'roc3',g:3,t:'Barriers',a:'Zane Little Music',u:'barriers'},
 {f:'roc4',g:3,t:'Megasong',a:'Emma_MA',u:'megasong'}];
const RADIO={el:null,lp:null,ga:null,act:null,cola:[],falla:false,err:0,taller:false};
function radioLista(){const g=save.gen||0,L=PISTAS.filter(p=>p.g&&(!g||p.g==g));for(let i=L.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[L[i],L[j]]=[L[j],L[i]]}if(L.length>1&&L[0]==RADIO.act)L.push(L.shift());return L}
function radioArma(){if(RADIO.el||!AC||RADIO.falla)return;try{const e=RADIO.el=new Audio;e.preload='auto';e.setAttribute('playsinline','');const local=location.protocol=='file:';/* abierto como archivo el navegador no deja pasar la música por los filtros: suena directo */const s=local?AC.createGain():AC.createMediaElementSource(e);RADIO.lp=AC.createBiquadFilter();RADIO.lp.type='lowpass';RADIO.lp.frequency.value=19000;RADIO.ga=AC.createGain();RADIO.ga.gain.value=.7;s.connect(RADIO.lp);RADIO.lp.connect(RADIO.ga);RADIO.ga.connect(au.mu);e.addEventListener('ended',()=>radioSigue());e.addEventListener('playing',()=>{RADIO.err=0});e.addEventListener('error',()=>{if(!e.getAttribute('src'))return;if(++RADIO.err>2){RADIO.falla=true;RADIO.act=null}else radioSigue()})}catch(x){RADIO.falla=true}}
function radioPone(p){radioArma();if(!RADIO.el||RADIO.falla)return;RADIO.act=p;RADIO.el.loop=!p.g;RADIO.el.src='musica/'+p.f+'.mp3';if(save.mus){const q=RADIO.el.play();q&&q.catch(()=>{})}if(p.g&&save.mus)radioCartel(p)}
function radioSigue(){if(!RADIO.cola.length)RADIO.cola=radioLista();radioPone(RADIO.cola.shift())}
// la radio es una sola: suena en el menú y sigue de largo en la calle
function radioModo(taller){if(!AC)return;RADIO.taller=taller;if(!RADIO.act)radioSigue()}
function radioVolumen(){if(!au.mu)return;au.mu.gain.value=save.mus;if(!RADIO.el)return;if(!save.mus)RADIO.el.pause();else if(RADIO.act&&!document.hidden){const q=RADIO.el.play();q&&q.catch(()=>{})}}
let radT=0;function radioCartel(p){const e=$('rad');e.innerHTML='<i></i><b></b><span></span>';e.children[0].textContent=GEN[p.g];e.children[1].textContent=p.t;e.children[2].textContent=p.a;e.classList.add('va');clearTimeout(radT);radT=setTimeout(()=>e.classList.remove('va'),5200)}
document.addEventListener('visibilitychange',()=>{if(!RADIO.el)return;if(document.hidden)RADIO.el.pause();else radioVolumen()});
{const u=$('cru');const l=document.createElement('li');l.textContent='Música de dominio público (CC0), de OpenGameArt y Free Music Archive: ';const L=PISTAS.filter(p=>!p.km),K=PISTAS.filter(p=>p.km);L.forEach((p,i)=>{const a=document.createElement('a');a.href=p.w||'https://opengameart.org/content/'+p.u;a.textContent=p.t+' ('+p.a+')';l.append(a,i<L.length-1?', ':'.')});const m=document.createElement('li'),a=document.createElement('a'),b=document.createElement('a');a.href='https://incompetech.com';a.textContent='incompetech.com';b.href='https://creativecommons.org/licenses/by/4.0/';b.textContent='Creative Commons Atribución 4.0';m.append(K.map(p=>'"'+p.t+'"').join(', ')+', de Kevin MacLeod (',a,'). Licencia ',b,'. Se ajustó el volumen y algunas están recortadas.');u.append(l,m)}
