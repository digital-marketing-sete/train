// Prépare public/img/voies.json : le tracé des voies ferrées françaises, allégé pour le téléphone.
// Source : SNCF Réseau, « Fichier de formes des lignes du Réseau Ferré National », licence ODbL.
// À relancer seulement si la SNCF met le fichier à jour :
//   curl -o /tmp/rfn.json https://ressources.data.sncf.com/api/explore/v2.1/catalog/datasets/formes-des-lignes-du-rfn/exports/geojson
//   node outils/voies.mjs /tmp/rfn.json
import fs from 'node:fs';
const src=JSON.parse(fs.readFileSync(process.argv[2],'utf8')),TOL=12,JOIN=+(process.env.JOIN||150);
const KX=111320*Math.cos(46.5*Math.PI/180),KY=110574,dst=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
// lignes exploitées seulement, en mètres
const L=src.features.filter(f=>f.geometry&&f.properties.mnemo==='EXPLOITE').map(f=>f.geometry.coordinates.map(([x,y])=>[x*KX,y*KY]).filter((p,i,a)=>!i||dst(p,a[i-1])>.5)).filter(l=>l.length>1);
const proj=(p,a,b)=>{const dx=b[0]-a[0],dy=b[1]-a[1],q=dx*dx+dy*dy,t=q?Math.max(0,Math.min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dy)/q)):0,c=[a[0]+t*dx,a[1]+t*dy];return{t,c,d:dst(p,c)}};
// grille pour retrouver vite les segments proches
const C=1000,G=new Map(),key=(x,y)=>x+','+y;
L.forEach((l,i)=>{for(let j=1;j<l.length;j++){const a=l[j-1],b=l[j];for(let x=Math.floor(Math.min(a[0],b[0])/C);x<=Math.floor(Math.max(a[0],b[0])/C);x++)for(let y=Math.floor(Math.min(a[1],b[1])/C);y<=Math.floor(Math.max(a[1],b[1])/C);y++){const k=key(x,y);G.has(k)||G.set(k,[]);G.get(k).push([i,j])}}});
// raccords : chaque bout de ligne est relié aux lignes voisines, à moins de JOIN mètres
const pts=L.map(l=>l.map((p,j)=>({p,s:j,keep:j===0||j===l.length-1}))),joins=[];
L.forEach((l,i)=>[0,l.length-1].forEach(e=>{const p=l[e],X=Math.floor(p[0]/C),Y=Math.floor(p[1]/C),best=new Map();
  for(let x=X-1;x<=X+1;x++)for(let y=Y-1;y<=Y+1;y++)for(const[k,j]of G.get(key(x,y))||[]){if(k===i)continue;const r=proj(p,L[k][j-1],L[k][j]);if(r.d<=JOIN&&(!best.has(k)||r.d<best.get(k).d))best.set(k,{...r,j})}
  for(const[k,r]of best){let n;if(r.t<=0)n=pts[k].find(q=>q.s===r.j-1);else if(r.t>=1)n=pts[k].find(q=>q.s===r.j);else{n={p:r.c,s:r.j-1+r.t,keep:true};pts[k].push(n)}n.keep=true;const m=pts[i].find(q=>q.s===e);joins.push([i,m,k,n])}}));
// coupures du fichier : deux bouts de ligne face à face (ex. Sète, 400 m) sont reliés jusqu'à BOUT mètres
const BOUT=+(process.env.BOUT||600),ends=L.flatMap((l,i)=>[[i,0],[i,l.length-1]]);
ends.forEach(([i,e],u)=>{for(let v=u+1;v<ends.length;v++){const[k,f]=ends[v];if(k===i)continue;const d=dst(L[i][e],L[k][f]);if(d>JOIN&&d<=BOUT)joins.push([i,pts[i].find(q=>q.s===e),k,pts[k].find(q=>q.s===f)])}});
// simplification (Douglas-Peucker) entre les points à garder
const out=pts.map(a=>{a.sort((x,y)=>x.s-y.s);const dp=(f,t)=>{let w=0,m=-1;for(let i=f+1;i<t;i++){const d=proj(a[i].p,a[f].p,a[t].p).d;if(d>w){w=d;m=i}}if(w>TOL){a[m].keep=true;dp(f,m);dp(m,t)}};let f=0;const K=a.map((x,i)=>x.keep?i:-1).filter(i=>i>=0);for(let i=1;i<K.length;i++)dp(K[i-1],K[i]);const o=a.filter(x=>x.keep);o.forEach((x,i)=>x.n=i);return o});
// codage compact : écarts en 1/100000 de degré, format « encoded polyline »
const enc=v=>{v=v<0?~(v<<1):v<<1;let s='';while(v>=32){s+=String.fromCharCode((32|v&31)+63);v>>=5}return s+String.fromCharCode(v+63)};
const lignes=out.map(l=>{let a=0,b=0,s='';for(const{p}of l){const y=Math.round(p[1]/KY*1e5),x=Math.round(p[0]/KX*1e5);s+=enc(y-a)+enc(x-b);a=y;b=x}return s});
const seen=new Set(),rac=[];for(const[i,m,k,n]of joins){const q=i<k?[i,m.n,k,n.n]:[k,n.n,i,m.n],s=q.join();if(!seen.has(s)){seen.add(s);rac.push(...q)}}
fs.writeFileSync(new URL('../public/img/voies.json',import.meta.url),JSON.stringify({source:'SNCF Réseau, formes des lignes du RFN',licence:'ODbL 1.0',lignes,rac}));
console.log(lignes.length,'lignes,',out.reduce((n,l)=>n+l.length,0),'points,',rac.length/4,'raccords');
