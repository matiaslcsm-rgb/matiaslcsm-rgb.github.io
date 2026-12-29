// Hornea el relieve del centro a partir de la grilla SRTM (NASA, dominio público) que trae "Lluvia".
// Uso: node hornear_relieve.js <carpeta de lluvia> <salida relieve.js>
'use strict';
const vm=require('vm'),fs=require('fs'),[,,LL,OUT]=process.argv,c={};c.window=c;c.self=c;vm.createContext(c);vm.runInContext(fs.readFileSync(LL+'/data/map-sanmiguel.js','utf8'),c);
const t=c.Lluvia.data.maps.sanmiguel.terrain,OX=6110,OY=4704,s=t.step,X0=-2040,Z0=-1800,NX=69,NZ=61,v=(i,j)=>t.dm[Math.max(0,Math.min(t.ny-1,j))*t.nx+Math.max(0,Math.min(t.nx-1,i))];
// mediana de 3x3 (SRTM cuenta techos y copas) y después un promedio gaussiano de unos 85 m
const med=(i,j)=>{const a=[];for(let y=-1;y<2;y++)for(let x=-1;x<2;x++)a.push(v(i+x,j+y));return a.sort((p,q)=>p-q)[4]};
const a=(x,z)=>{const u=(x+OX)/s-.5,w=(z+OY)/s-.5,i=Math.round(u),j=Math.round(w);let S=0,P=0;for(let y=-5;y<=5;y++)for(let q=-5;q<=5;q++){const d=(i+q-u)**2+(j+y-w)**2,k=Math.exp(-d/(2*1.4*1.4));S+=k*med(i+q,j+y);P+=k}return S/P/10};
const o=a(0,0),g=[];for(let j=0;j<NZ;j++)for(let i=0;i<NX;i++)g.push(Math.round((a(X0+i*60,Z0+j*60)-o)*100));
fs.writeFileSync(OUT,'// Relieve del centro de San Miguel, en centímetros respecto de la plaza ('+o.toFixed(1)+' m sobre el mar). Una altura cada 60 m.\n// Fuente: SRTM (NASA, dominio público) vía OpenTopoData, suavizado. Lo genera herramientas/hornear_relieve.js.\nwindow.RELIEVE='+JSON.stringify({x:X0,z:Z0,p:60,nx:NX,nz:NZ,h:g})+';\n');
let m=0;for(let j=0;j<NZ-1;j++)for(let i=0;i<NX-1;i++){const k=j*NX+i;m=Math.max(m,Math.hypot(g[k+1]-g[k],g[k+NX]-g[k])/6000)}console.log('min',Math.min(...g)/100,'max',Math.max(...g)/100,'pendiente máx',(m*100).toFixed(1)+'%');
