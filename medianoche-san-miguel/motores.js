/* SMU · los motores de cada auto.
   Cada modelo tiene el motor que llevaba el auto que lo inspiró: cilindros, cilindrada, potencia y vueltas. De acá salen
   el sonido (sonido.js), la carátula del cuentavueltas, los CV del taller y los nombres de las mejoras. Nada de marcas.
   Campos: x texto, c cilindros, l litros, v válvulas, h CV, r vueltas de corte, a aspiración (n aspirado, t turbo, d turbodiésel,
   g gasolero sin turbo, k compresor), m marchas de fábrica, t tambores atrás. s1 y s2: los motores que se le ponen en la calle,
   con [texto, cilindros, litros, válvulas, CV, vueltas, aspiración]; s1 entra en el nivel 4 de la línea pareja y s2 en el de más final. */
const E_=(x,c,l,v,h,r,a,m,t,s1,s2,o)=>({x,c,l,v,h,r,a,m,t,s1,s2,o:o||{}});
const MTR={
"Hatch '92":E_('1.6 16v',4,1.6,16,125,7200,'n',5,0,['2.0 16v de alto giro',4,2,16,200,8400,'n'],['2.4 16v turbo',4,2.4,16,380,7800,'t']),
"Cuadrado '88":E_('1.6 doble árbol',4,1.6,8,100,6300,'n',5,1,['2.0 doble árbol a carburadores',4,2,8,165,7000,'n'],['2.0 16v turbo',4,2,16,330,7000,'t'],{B1:'Carburadores más grandes',B3:'Dos carburadores dobles'}),
"Sedán '95":E_('1.8 8v',4,1.8,8,96,5900,'n',5,1,['1.8 20v turbo',4,1.8,20,200,6800,'t'],['2.8 seis en V, doce válvulas',6,2.8,12,290,6800,'t','v']),
"Cupé '98":E_('2.0 16v turbo',4,2,16,200,7200,'t',5,0,['2.5 seis en línea turbo',6,2.5,24,330,7600,'t'],['3.0 seis en línea turbo',6,3,24,520,7400,'t']),
"Pick-up '94":E_('2.8 gasolero',4,2.8,8,91,4200,'g',5,1,['3.0 turbodiésel',4,3,16,210,4500,'d'],['V8 4.0 naftero',8,4,32,340,6600,'n']),
"Deportivo '99":E_('2.6 biturbo, seis en línea',6,2.6,24,280,8000,'t',6,0,['2.8 forjado biturbo',6,2.8,24,560,8200,'t'],['2.8 forjado, turbo único',6,2.8,24,720,8300,'t']),
Gol:E_('1.6 8v',4,1.6,8,92,5900,'n',5,1,['2.0 8v turbo',4,2,8,230,6400,'t'],['2.0 16v turbo',4,2,16,340,7000,'t'],{A3:'Turbo a baja presión',C1:'Turbo de desarme'}),
Corsa:E_('1.6 8v',4,1.6,8,92,6000,'n',5,1,['2.0 16v de cupé',4,2,16,175,6900,'n'],['2.0 16v turbo',4,2,16,310,6900,'t'],{A3:'2.0 8v'}),
Palio:E_('1.6 16v',4,1.6,16,106,6500,'n',5,1,['1.9 armado, bloque y tapa cruzados',4,1.9,16,185,7300,'n'],['2.0 20v turbo, cinco cilindros',5,2,20,310,6900,'t']),
206:E_('1.6 16v',4,1.6,16,110,6500,'n',5,1,['2.0 16v de rally',4,2,16,180,7300,'n'],['1.6 16v turbo',4,1.6,16,290,6900,'t']),
Clio:E_('1.6 16v',4,1.6,16,110,6500,'n',5,1,['2.0 16v deportivo',4,2,16,182,7300,'n'],['2.0 16v turbo',4,2,16,310,6900,'t']),
Uno:E_('1.4 8v',4,1.4,8,71,6100,'n',5,1,['1.9 armado, 8v',4,1.9,8,150,6900,'n'],['2.0 16v turbo',4,2,16,290,6800,'t'],{A2:'1.6 8v del deportivo',C1:'1.4 turbo de los noventa'}),
Ka:E_('1.6 8v',4,1.6,8,95,5900,'n',5,1,['2.0 16v',4,2,16,165,6900,'n'],['2.0 16v turbo',4,2,16,290,6800,'t']),
Fiesta:E_('1.6 16v',4,1.6,16,120,6600,'n',5,1,['2.0 16v',4,2,16,185,7100,'n'],['1.6 16v turbo',4,1.6,16,300,6700,'t']),
Bora:E_('1.8 20v turbo',4,1.8,20,180,6600,'t',5,0,['3.2 seis en V angosta',6,3.2,24,300,7000,'n','v'],['3.0 seis en V angosta, turbo',6,3,24,560,7200,'t','v']),
Civic:E_('2.0 16v de alto giro',4,2,16,192,8000,'n',6,0,['2.4 16v de alto giro',4,2.4,16,280,8200,'n'],['2.0 16v con compresor',4,2,16,390,8400,'k'],{A3:'Turbo a baja presión'}),
Cronos:E_('1.3 8v',4,1.3,8,99,6200,'n',5,1,['1.8 16v',4,1.8,16,165,6700,'n'],['1.4 16v turbo',4,1.4,16,260,6500,'t']),
Corolla:E_('1.8 16v',4,1.8,16,136,6500,'n',5,0,['1.8 16v de alto giro',4,1.8,16,200,8200,'n'],['1.8 16v con compresor',4,1.8,16,310,8200,'k']),
Logan:E_('1.5 turbodiésel',4,1.5,8,85,4700,'d',5,1,['2.0 16v naftero',4,2,16,165,6700,'n'],['2.0 16v turbo naftero',4,2,16,290,6700,'t']),
Prisma:E_('1.2 turbo, tres cilindros',3,1.2,12,132,6200,'t',6,1,['1.4 16v turbo',4,1.4,16,220,6500,'t'],['2.0 16v turbo',4,2,16,320,6800,'t']),
Vento:E_('2.0 16v turbo',4,2,16,230,6700,'t',6,0,['2.0 forjado, turbo grande',4,2,16,430,7200,'t'],['2.5 20v turbo, cinco cilindros',5,2.5,20,560,7200,'t']),
308:E_('1.6 16v turbo',4,1.6,16,165,6500,'t',6,0,['1.6 turbo de pista',4,1.6,16,290,6900,'t'],['2.0 16v turbo',4,2,16,390,7000,'t']),
Focus:E_('2.0 16v',4,2,16,170,6800,'n',5,0,['2.5 20v turbo, cinco cilindros',5,2.5,20,300,6900,'t'],['2.3 16v turbo',4,2.3,16,420,6900,'t']),
Cruze:E_('1.4 16v turbo',4,1.4,16,153,6500,'t',6,0,['2.0 16v turbo',4,2,16,280,6700,'t'],['2.0 forjado, turbo grande',4,2,16,420,7100,'t']),
208:E_('1.6 16v turbo',4,1.6,16,165,6500,'t',6,0,['1.6 turbo de rally',4,1.6,16,280,6900,'t'],['1.6 forjado, turbo grande',4,1.6,16,380,7300,'t']),
Yaris:E_('1.5 16v',4,1.5,16,107,6500,'n',5,1,['1.8 16v de alto giro',4,1.8,16,195,8200,'n'],['1.6 turbo de rally, tres cilindros',3,1.6,12,320,7200,'t']),
Sandero:E_('2.0 16v deportivo',4,2,16,145,6700,'n',6,0,['2.0 16v de copa',4,2,16,215,7600,'n'],['2.0 16v turbo',4,2,16,350,7000,'t']),
Polo:E_('1.4 16v turbo',4,1.4,16,150,6500,'t',6,0,['2.0 16v turbo',4,2,16,300,6800,'t'],['2.0 forjado, turbo grande',4,2,16,430,7300,'t']),
Argo:E_('1.8 16v',4,1.8,16,130,6500,'n',5,1,['1.4 16v turbo',4,1.4,16,220,6600,'t'],['2.0 20v turbo, cinco cilindros',5,2,20,340,6900,'t']),
Scirocco:E_('2.0 16v turbo',4,2,16,211,6800,'t',6,0,['2.0 forjado, turbo grande',4,2,16,430,7300,'t'],['3.6 seis en V angosta, turbo',6,3.6,24,600,7100,'t','v']),
Hilux:E_('2.8 turbodiésel',4,2.8,16,177,4400,'d',6,1,['V6 4.0 naftero',6,4,24,290,6000,'n','v'],['V8 6.0 naftero',8,6,16,450,6500,'n']),
Amarok:E_('V6 3.0 turbodiésel',6,3,24,258,4800,'d',6,0,['V6 3.0 con turbo híbrido',6,3,24,420,5000,'d','v'],['V6 3.0 biturbo de picada',6,3,24,520,5200,'d','v'],{f:'v'}),
Ranger:E_('3.2 turbodiésel, cinco cilindros',5,3.2,20,200,4500,'d',6,1,['V6 3.0 turbodiésel',6,3,24,320,4800,'d','v'],['V8 5.0 naftero',8,5,32,450,7000,'n']),
EcoSport:E_('1.6 8v',4,1.6,8,98,5900,'n',5,1,['2.0 16v',4,2,16,170,6800,'n'],['2.0 16v turbo',4,2,16,290,6800,'t']),
Duster:E_('2.0 16v',4,2,16,138,6400,'n',6,1,['2.0 16v deportivo',4,2,16,205,7300,'n'],['2.0 16v turbo',4,2,16,320,6900,'t']),
Renegade:E_('1.8 16v',4,1.8,16,130,6500,'n',5,0,['1.3 16v turbo',4,1.3,16,220,6400,'t'],['2.0 16v turbo',4,2,16,330,6700,'t']),
Partner:E_('1.6 turbodiésel',4,1.6,16,92,4700,'d',5,1,['2.0 turbodiésel',4,2,16,190,4800,'d'],['2.0 16v turbo naftero',4,2,16,300,6700,'t']),
Escort:E_('1.8 16v',4,1.8,16,115,6600,'n',5,1,['2.0 16v',4,2,16,175,7100,'n'],['2.0 16v turbo de rally',4,2,16,340,7000,'t']),
R12:E_('1.4 8v',4,1.4,8,74,5800,'n',4,1,['1.6 armado, 8v',4,1.6,8,145,7000,'n'],['2.0 16v turbo',4,2,16,290,6800,'t'],{B1:'Carburador de dos bocas',B3:'Dos carburadores dobles',A2:'1.6 8v'}),
Spin:E_('1.8 8v',4,1.8,8,105,5900,'n',5,1,['2.0 16v',4,2,16,180,6900,'n'],['2.0 16v turbo',4,2,16,310,6800,'t']),
Falcon:E_('3.6 seis en línea',6,3.6,12,140,5200,'n',4,1,['3.6 de pista, tres carburadores',6,3.6,12,270,6600,'n'],['4.0 seis en línea turbo',6,4,12,540,6200,'t'],{B1:'Carburador de dos bocas',B2:'Leva brava y múltiple abierto',B3:'Tres carburadores dobles'})};
const DIESEL=a=>a=='d'||a=='g',baseM=C=>MTR[C.n]||MTR.Gol;
/* Nombres de las mejoras de motor cuando se trabaja el que trae. Líneas: A parejo, B más arranque, C más final. */
const RECETA={
n:{A:['Filtro y caño 4 en 1','Leva y tapa trabajada','Turbo a baja presión'],B:['Avance y nafta de más octanos','Leva brava','Cuatro mariposas','Pistones y más cilindrada','Aspirado de picada'],C:['Turbo de desarme','Turbo con intercooler','Turbo y pistones forjados']},
t:{A:['Mapa y escape de tres pulgadas','Intercooler y admisión','Turbo híbrido'],B:['Mapa con más presión abajo','Turbo chico de respuesta rápida','Inyectores y bomba','Metanol y agua','Turbo de doble entrada'],C:['Mapa de final','Turbo un número más grande','Turbo grande y bielas forjadas']},
d:{A:['Mapa y escape libre','Intercooler grande','Turbo híbrido'],B:['Mapa con más par','Inyectores más grandes','Bomba de alta presión','Turbo doble en serie','Gasolero de tiro'],C:['Mapa de final','Turbo un número más grande','Turbo grande e inyectores']},
g:{A:['Bomba regulada y escape libre','Turbo de camión chico','Turbo con intercooler'],B:['Bomba a fondo','Turbo chico','Turbo e inyectores','Turbo doble en serie','Gasolero de tiro'],C:['Turbo de desarme','Turbo con intercooler','Turbo grande e inyectores']}};
const GANA={n:{A:[1.08,1.18,1.4],B:[1.06,1.2,1.36,1.52,1.72],C:[1.38,1.62,2]},t:{A:[1.22,1.36,1.6],B:[1.18,1.28,1.45,1.62,1.85],C:[1.25,1.5,1.85]},d:{A:[1.2,1.34,1.55],B:[1.22,1.38,1.55,1.75,2],C:[1.18,1.45,1.8]},g:{A:[1.12,1.5,1.75],B:[1.1,1.42,1.6,1.85,2.1],C:[1.4,1.6,1.95]}};
/* El motor tal como quedó: el de fábrica más lo que diga la pieza v (1 a 15). */
function motorDe(C,v){const M=baseM(C),n=niv5(v),va='ABC'[var5(v)],o={x:M.x,c:M.c,l:M.l,v:M.v,h:M.h,r:M.r,a:M.a,f:M.o.f||'',n,va:n?va:'',leva:0,tu:M.a=='t'||M.a=='d'?1:0,mar4:0};if(!n)return o;const s=n>3?va=='A'?M.s1:va=='C'?M.s2:null:null;
 if(s){Object.assign(o,{x:s[0],c:s[1],l:s[2],v:s[3],h:s[4],r:s[5],a:s[6],f:s[7]||'',sw:1});if(o.a=='n'){o.leva=n==5?.7:.35;o.mar4=n==5?1:0}o.tu=o.a=='t'||o.a=='d'?n==5?3:2:0;if(n==5){o.h=Math.round(o.h*(va=='A'?1.28:1.22)/5)*5;o.r+=200}return o}
 o.h=Math.round(M.h*GANA[M.a][va][n-1]);
 if(M.a=='n'){if(va=='B'){o.leva=[.1,.55,.6,.8,1][n-1];o.mar4=n>2?1:0;o.r+=[0,300,500,700,1000][n-1];if(n>3)o.l+=.2}else if(va=='A'&&n<3){o.leva=n==2?.35:0;o.r+=n*100}else{o.a='t';o.tu=n==3?2:1}}
 else if(M.a=='g'){if(!(n==1&&va!='C')){o.a='d';o.tu=n>2?2:1}o.r+=100*n}
 else{o.tu=va=='B'?1:n>2?3:n;o.r+=60*n}
 return o}
const CV_=o=>o.h+' CV',vuel=n=>String(n).replace(/\B(?=(\d{3})+$)/,'.');
// nombre de una pieza para un auto: el motor, la caja, los frenos y la suspensión dependen del modelo
function nomP(q,v,k){const o=PARTS[q].o[v];if(!v)return q=='mo'?'De serie':o;const C=CARS[k??kV()];if(esKit(q,v))return nomKit(q,v,C);const M=baseM(C),n=niv5(v),va='ABC'[var5(v)];
 if(q=='mo'){const pr=M.o[va+n];if(pr)return pr;if(n>3&&va!='B')return n==4?M[va=='A'?'s1':'s2'][0].replace(/^./,c=>c.toUpperCase()):(DIESEL(M[va=='A'?'s1':'s2'][6])?'El mismo, con más presión':M[va=='A'?'s1':'s2'][6]=='n'?'El mismo, con levas y cuatro mariposas':M[va=='A'?'s1':'s2'][6]=='k'?'El mismo, compresor grande':'El mismo, turbo más grande');return RECETA[M.a][va][n-1]}
 if(q=='cj'){if(M.m==6&&va=='A'&&n==3)return'Seis marchas más juntas';if(M.m==6&&va=='C'&&n==3)return'Sexta larga';if(M.m==6&&va=='C'&&n==1)return'Sexta un poco más larga';if(M.m==6&&va=='C'&&n==5)return'Ocho de autopista'}
 if(q=='fr'&&M.t&&va=='A'&&n<3)return n==1?'Discos ventilados adelante':'Discos también atrás';if(q=='fr'&&M.t&&va=='C'&&n==1)return'Discos grandes adelante';
 if(q=='su'&&C.caja&&va=='A'&&n<3)return n==1?'Elásticos rebajados':'Elásticos dados vuelta';if(q=='su'&&C.caja&&va=='B'&&n==1)return'Elásticos cortados';return o}
/* Cuánto rinde cada pieza de motor en cada auto: el turbo de fábrica gana mucho con un mapa; el aspirado gana poco hasta que
   le ponen turbo o le cambian el motor, y el que es de alto giro aprovecha mejor las levas. Al nivel 5 todos llegan parecido. */
function rinde(C,v){const M=baseM(C),n=niv5(v),va=var5(v);if(!n)return 1;const e=[0,1,1,.6,.25,0][n];let k=1;if(M.a=='t')k+=(va==1?.18:.28)*e;else if(M.a=='d')k+=(va==1?.26:.18)*e;else if(va==1)k+=M.r>=6700?.2*e+.05:-.06*e;else if(va==0)k-=.14*e;else k+=.06*e;return k}
const consejo=(k,v)=>{const M=baseM(CARS[k]),va=var5(v||0);return M.a=='t'?'Viene con turbo: un mapa ya le saca mucho.':M.a=='d'?'Gasolero con turbo: gana sobre todo abajo.':M.a=='g'?'Gasolero sin turbo: ponerle uno es lo que más lo cambia.':M.r>=6700?'Motor de girar alto: las levas le quedan bien.':'Aspirado: gana poco hasta que le ponés turbo o le cambiás el motor.'};
const fichaMotor=(k,v)=>{const o=motorDe(CARS[k],v);return o.x.replace(/^./,c=>c.toUpperCase())+(o.sw||!o.n?'':' tocado')+' · '+CV_(o)+' · corta a '+vuel(o.r)};
const mtDe=o=>o.a=='t'?'t':DIESEL(o.a)?'d':o.r>=6700&&o.a=='n'?'a':'n';

/* ---------- CÓMO SUENA ----------
   De los datos del motor salen los del sonido: orden y fuerza de las explosiones, largo del caño, cuerpo, aspereza,
   golpeteo gasolero, ralentí desparejo por las levas y ruido de admisión. El escape puesto abre los agudos. */
const FUERZA={3:[1,.88,.95],4:[1,.93,.97,.9],5:[1,.84,.96,.88,1.03],6:[1,.96,.99,.95,.98,.96],v:[1,.8,.97,.76,1,.84],8:[1,.52,.93,.98,.5,.9,.56,.86]};
/* La voz de cada modelo, puesta a mano según cómo es el auto: no son grabaciones.
   [grave (1 normal, menos es más grave), largo del caño, brillo, aspereza, ruido de admisión, tono de la admisión,
    nota propia en Hz, fuerza de esa nota, botadores (tac-tac), ancho del pulso, tono de la caja] */
const VOZ={
Uno:[1.24,.78,.1,.1,.8,1.25,560,1.5,.5,.74,1.12],Gol:[.84,1.02,.04,.18,.9,.75,250,1.4,.6,1.14,.9],Corsa:[1.08,.9,-.06,.02,.7,1.05,430,.8,.3,.95,1.05],Palio:[1.14,.86,.06,0,1,1.2,690,.9,.12,.85,1.08],
206:[1.02,1.04,.1,.03,1,1.1,820,1.1,.1,.82,1.02],Clio:[1.1,.94,.02,-.04,.9,1,610,.7,.1,.9,1.1],Ka:[.98,.84,-.1,.12,.7,.9,370,1.2,.65,1.1,1],Fiesta:[1.16,.92,.1,-.05,1.3,1.3,980,1,.05,.76,1.08],
"Hatch '92":[1.2,1.08,.16,.06,1.5,1.35,1010,1.3,.15,.7,1.15],"Cuadrado '88":[1,1.2,.08,.12,1.9,.75,480,1.4,.4,.92,.9],"Sedán '95":[.88,1.02,-.1,.02,.7,.8,260,.8,.3,1.12,.95],"Cupé '98":[.84,1.25,.08,.06,1,.9,350,1.2,.1,.96,1],
"Pick-up '94":[.84,1.1,-.05,.16,.7,.7,190,1,.3,1.2,.72],"Deportivo '99":[.94,1.3,.18,.04,1.2,1.1,540,1.3,.08,.8,.98],Bora:[.82,1.06,-.08,-.04,.65,.8,230,1.1,.05,1.14,.96],Civic:[1.16,1.16,.2,.02,1.6,1.3,930,1.2,.08,.72,1.12],
Cronos:[1.17,.98,-.08,0,.75,1.1,640,.7,.2,.9,1.08],Corolla:[1.04,1,-.06,-.08,.8,1,510,.45,.05,.94,1.05],Logan:[1.18,.82,-.12,.02,.5,1.05,330,1,.1,.95,.9],Prisma:[1.08,1.05,.02,.02,.8,1.1,450,1.1,.08,.95,1.05],
Vento:[.86,1.22,.08,0,1,.9,390,1.2,.05,.92,1],308:[1.06,1.26,.06,-.02,.9,1.15,700,1.1,.05,.82,1.05],Focus:[.92,1.06,.06,.03,1.15,.95,660,1,.08,.9,.98],Cruze:[.96,1.1,-.08,-.05,.7,.95,310,.6,.05,1.02,.98],
208:[1.22,1,.14,.03,1.05,1.35,1120,1.2,.05,.72,1.1],Yaris:[1.2,.92,0,-.05,1,1.25,720,.7,.06,.84,1.12],Sandero:[.88,.88,.14,.1,1.2,.85,340,1.5,.08,1,.98],Polo:[.98,1.26,-.06,-.06,.65,.95,360,.9,.05,1.06,1.02],
Argo:[1.02,.96,.04,.04,.95,1.1,790,.8,.1,.9,1.03],Scirocco:[.9,1.28,.12,.02,1,1,440,1.4,.05,.86,1],Hilux:[.92,1,-.06,.1,.6,.75,170,1.1,.1,1.15,.76],Amarok:[.88,1.15,.02,-.02,.7,.8,210,1.2,.02,1,.8],
Ranger:[.94,1.08,-.02,.06,.65,.8,230,1.1,.06,1.08,.78],EcoSport:[.94,.94,-.08,.1,.75,.85,350,1,.5,1.06,.94],Duster:[.9,1.02,-.02,.04,.9,.9,410,.8,.12,1,.92],Renegade:[.9,1.24,-.1,.02,.75,.8,270,1,.1,1.1,.94],
Partner:[.96,1.14,.03,.14,.75,.75,190,1.2,.12,1.28,.8],Escort:[.96,1.16,.12,.12,1.35,.9,430,1.4,.28,.92,.98],R12:[1.1,.8,.02,.16,1.5,.8,390,1.5,.95,.96,.84],Spin:[1.02,1.2,-.18,-.04,.55,.95,480,.9,.18,.94,1],Falcon:[.8,1.35,.02,.1,1.5,.6,150,1.5,.55,1.22,.74]};
function sonidoDe(C,tu={}){const o=motorDe(C,tu.mo),es=niv5(tu.es),ev_=var5(tu.es),i_=CARS.findIndex(c=>c.n==C.n)+1,sw=o.sw?.45:1,[zg,zc,zb,za,zi,zt,zn,zf,zq,zp,zj]=VOZ[C.n]||[1,1,0,0,1,1,400,0,0,1,1],q3=(i_*.5698%1)*2-1,/* un toque de cada silenciador */di=DIESEL(o.a),viejo=o.v/o.c<3;
 const f0=(118-6*es*.6)*Math.pow(1.6/o.l,.42)*(1+(zg-1)*(o.sw?.6:1)),lat=C.caja?.9:C.pe<.85?1.08:1,ti=o.tu?1:0,V=(FUERZA[o.f=='v'&&o.c==6?'v':o.c]).map((x,i)=>o.c==4&&viejo?[1,.84,.96,.76][i]:x);
 const br=.5+zb+.16*es-.12*ti+(o.r>7400?.22:0)+(ev_==2?-.06:0),gr=1+(ev_==1?-.12:ev_==2?.14:0);
 return{c:o.c,v:V,l:(4.3+o.l*.95+(C.caja?1.4:0))*zc*(1+es*.03),cu:[[f0*lat,4,gr],[f0*2*lat*(1+q3*.03),5,.86*(1+q3*.3)],[f0*3.45*(1-q3*.06),5.5,(.52+br*.3)*(1-q3*.3)],[f0*6.9*(1+q3*.08),4,(.2+br*.42)],[f0*13.8,3,.08+br*.34],[f0*23,2,.02+br*.2],[zn,6,zf*sw]],
  as:.26+za*sw+.045*es+(viejo?.07:0)+(di?.2:0)-ti*.03,ag:(di?2300:3000+(o.r-5800)*.8)+620*es-(ti?450:0)+(ev_==0?0:ev_==1?260:-180),mx:o.r,ral:di?760:o.c>5?720:o.leva>.5?1000:870,di:di?(C.caja?1:.8):0,le:o.leva,ad:.8*(o.sw?1:zi)+(o.mar4?1.1:0)+o.leva*.4,fa:zt,tq:o.sw?zq*.2:zq,pu:o.sw?(zp+1)/2:zp,cj:zj,/* alto giro: arriba se abre y cambia la voz */vt:o.a!='d'&&o.a!='g'&&o.r>=8000?5300:0,sil:di?(o.tu?1.7:0):1,tf:clamp(1.25-.12*o.l,.72,1.15),ar:di?'arD':viejo&&!o.sw&&zq>=.5?'arV':'arN',ds:o.c==8&&!di?.1:o.f=='v'?.03:0,o}}
const claveM=(C,tu={})=>C.n+'|'+(tu.mo||0)+'|'+(tu.es||0);
