/* SMU (San Miguel Underground) · radio: pistas CC0 (dominio público) de OpenGameArt. Se cargan de a una. */
const GEN=['Mezcla','Dubstep','Electro','Rock'];
const PISTAS=[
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
 {f:'roc4',g:3,t:'Megasong',a:'Emma_MA',u:'megasong'},
 {f:'men1',g:0,t:'Midnight Cruiser',a:'Zane Little Music',u:'midnight-cruiser'}];
const RADIO={el:null,lp:null,ga:null,act:null,cola:[],falla:false,err:0,taller:false};
function radioLista(){const g=save.gen||0,L=PISTAS.filter(p=>p.g&&(!g||p.g==g));for(let i=L.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[L[i],L[j]]=[L[j],L[i]]}if(L.length>1&&L[0]==RADIO.act)L.push(L.shift());return L}
function radioArma(){if(RADIO.el||!AC||RADIO.falla)return;try{const e=RADIO.el=new Audio;e.preload='auto';e.setAttribute('playsinline','');const local=location.protocol=='file:';/* abierto como archivo el navegador no deja pasar la música por los filtros: suena directo */const s=local?AC.createGain():AC.createMediaElementSource(e);RADIO.lp=AC.createBiquadFilter();RADIO.lp.type='lowpass';RADIO.lp.frequency.value=19000;RADIO.ga=AC.createGain();RADIO.ga.gain.value=.7;s.connect(RADIO.lp);RADIO.lp.connect(RADIO.ga);RADIO.ga.connect(au.mu);e.addEventListener('ended',()=>radioSigue());e.addEventListener('playing',()=>{RADIO.err=0});e.addEventListener('error',()=>{if(!e.getAttribute('src'))return;if(++RADIO.err>2){RADIO.falla=true;RADIO.act=null}else radioSigue()})}catch(x){RADIO.falla=true}}
function radioPone(p){radioArma();if(!RADIO.el||RADIO.falla)return;RADIO.act=p;RADIO.el.loop=!p.g;RADIO.el.src='musica/'+p.f+'.mp3';if(save.mus){const q=RADIO.el.play();q&&q.catch(()=>{})}if(p.g&&save.mus)radioCartel(p)}
function radioSigue(){if(RADIO.taller){radioPone(PISTAS[PISTAS.length-1]);return}if(!RADIO.cola.length)RADIO.cola=radioLista();radioPone(RADIO.cola.shift())}
// en el taller suena el tema tranquilo; al largar, la emisora elegida
function radioModo(taller){if(!AC)return;if(RADIO.act&&RADIO.taller==taller)return;RADIO.taller=taller;radioSigue()}
function radioVolumen(){if(!au.mu)return;au.mu.gain.value=save.mus;if(!RADIO.el)return;if(!save.mus)RADIO.el.pause();else if(RADIO.act&&!document.hidden){const q=RADIO.el.play();q&&q.catch(()=>{})}}
let radT=0;function radioCartel(p){const e=$('rad');e.innerHTML='<i></i><b></b><span></span>';e.children[0].textContent=GEN[p.g];e.children[1].textContent=p.t;e.children[2].textContent=p.a;e.classList.add('va');clearTimeout(radT);radT=setTimeout(()=>e.classList.remove('va'),5200)}
document.addEventListener('visibilitychange',()=>{if(!RADIO.el)return;if(document.hidden)RADIO.el.pause();else radioVolumen()});
{const u=$('cru');const l=document.createElement('li');l.textContent='Música, toda de dominio público (CC0), de OpenGameArt: ';PISTAS.forEach((p,i)=>{const a=document.createElement('a');a.href='https://opengameart.org/content/'+p.u;a.textContent=p.t+' ('+p.a+')';l.append(a,i<PISTAS.length-1?', ':'.')});u.append(l)}
