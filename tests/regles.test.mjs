// Règles de l'application : type de train, droits, réclamation, sauvegarde, surveillance, notifications
import test from 'node:test';import assert from 'node:assert/strict';import crypto from 'node:crypto';import fs from 'node:fs';import vm from 'node:vm';import * as ece from 'http_ece';
import {trip,feed} from './faux-flux.mjs';import {serveur,page} from './charge.mjs';
process.env.TZ='Europe/Paris';
const N=await serveur(),P=page(N.HTML,['cat','pctOf','short','claimText','csvOut','csvIn','IMG','IMGGRP','tripKey','AIDE','SECRETS','FIAB','SRC','railLoad','railPath','rkm']);
const plat=x=>JSON.parse(JSON.stringify(x)),M=60000;

test('la page et le mode hors connexion ont un code valide',()=>{new vm.Script(N.SW)});
test('type de train et droits',()=>{
  for(const [t,c] of [['TER liO','lio'],['TGV INOUI','tgv'],['INTERCITES','tgv'],['OUIGO','ouigo'],['TER','ter'],['LYRIA','autre'],['EUROSTAR','autre'],['','autre']])assert.equal(P.cat(t),c,t);
  for(const [c,d,p] of [['tgv',29,0],['tgv',30,25],['tgv',120,50],['tgv',180,75],['ouigo',59,0],['ouigo',60,25],['ouigo',120,50],['lio',500,0],['ter',59,0],['ter',60,25],['ter',120,50]])assert.equal(P.pctOf(c,d)||0,p,c+' '+d);
  assert.match(P.short('lio',120,false),/pas d’indemnisation en train liO/);assert.equal(P.short('lio',29,false),'');
});
test('chaque train de la liste a son image, et l’inverse',()=>{
  const f=fs.readdirSync(new URL('../public/img/',import.meta.url)).filter(x=>x.endsWith('.webp')).map(x=>x.slice(0,-5)).sort();assert.deepEqual(Object.keys(P.IMG).sort(),f);
});
const V1={id:'2026-12-20|876111',date:'2026-12-20',num:'876111',type:'TGV INOUI',from:'Agde',to:'Sète; "centre"',dep:Date.parse('2026-12-20T08:12:00+01:00'),arr:Date.parse('2026-12-20T09:00:00+01:00'),arrReal:Date.parse('2026-12-20T09:35:00+01:00'),delay:35,max:40,canceled:false,dist:20,man:true};
test('page Aide : chaque fonction a un titre, une explication et un onglet existant',()=>{
  const noms=[];for(const [t,v,l] of P.AIDE){assert.ok(t&&l.length);assert.ok(N.HTML.includes('id="v-'+v+'"'));for(const x of l){assert.equal(x.length,2);assert.ok(x[0]&&x[1].length>20);noms.push(x[0])}}
  assert.equal(new Set(noms).size,noms.length);
});
test('tracé des voies : trajets d’Occitanie trouvés, longueur crédible',()=>{
  const R=P.railLoad(JSON.parse(fs.readFileSync(new URL('../public/img/voies.json',import.meta.url),'utf8')));
  const G={sete:[43.4128,3.6966],agde:[43.3174,3.4661],beziers:[43.3362,3.2190],narbonne:[43.1903,3.0059],perpignan:[42.6959,2.8794],montpellier:[43.6047,3.8807],nimes:[43.8325,4.3659],toulouse:[43.6112,1.4537],paris:[48.8443,2.3744]};
  for(const [a,b,min,max] of [['montpellier','sete',26,30],['sete','agde',21,25],['agde','beziers',19,24],['beziers','narbonne',24,29],['narbonne','perpignan',60,68],['nimes','montpellier',48,53],['narbonne','toulouse',145,155],['nimes','paris',650,740]]){
    const p=P.railPath(R,G[a],G[b]);assert.ok(p,a+' → '+b);let d=0;for(let i=1;i<p.length;i++)d+=P.rkm(p[i-1],p[i]);assert.ok(d>=min&&d<=max,a+' → '+b+' : '+d.toFixed(1)+' km');
    assert.ok(P.rkm(p[0],G[a])<.7&&P.rkm(p.at(-1),G[b])<.7);
  }
  assert.equal(P.railPath(R,[45,-30],[44,-30]),null);
});
test('secrets du rail : chaque info a une explication et une fiabilité, sans doublon',()=>{
  const noms=[];for(const [t,l] of P.SECRETS){assert.ok(t&&l.length>3);for(const x of l){assert.equal(x.length,3,x[0]);assert.ok(x[1].length>=15,x[0]);assert.ok(P.FIAB[x[2]],x[0]);noms.push(x[0])}}
  assert.equal(new Set(noms).size,noms.length);for(const x of P.SRC)assert.match(x[1],/^https:\/\/[\w.-]+\//);
});
test('réclamation : texte adapté au train',()=>{
  const t=P.claimText(V1);assert.match(t,/retard de 35 min, train 876111 du 20 décembre 2026/);assert.match(t,/départ prévu à 08:12 et arrivée prévue à 09:00/);assert.match(t,/vers 09:35 au lieu de 09:00/);assert.match(t,/garantie G30/);
  assert.match(P.claimText({...V1,type:'TER liO'}),/geste commercial/);assert.doesNotMatch(P.claimText({...V1,type:'TER liO'}),/G30|2021\/782/);
  assert.match(P.claimText({...V1,type:'OUIGO',delay:70}),/conditions OUIGO/);assert.match(P.claimText({...V1,type:'TER',delay:70}),/2021\/782/);
  const c=P.claimText({date:'2026-12-20',num:'5',type:'TER liO',canceled:true});assert.match(c,/a été supprimé/);assert.match(c,/remboursement/);assert.doesNotMatch(c,/undefined|NaN|geste/);
});
test('sauvegarde puis restauration à l’identique',()=>{
  const V2={id:'2026-12-21|9',date:'2026-12-21',num:'9',type:'TER liO',from:'=1+1',canceled:true,delay:0};
  const r=plat(P.csvIn(P.csvOut([V1,V2])));assert.equal(r.length,2);const {ts,...a}=r[0];assert.deepEqual(a,V1);assert.equal(r[1].canceled,true);assert.equal(r[1].from,'1+1');
  assert.throws(()=>P.csvIn('a;b\n1;2'),/pas une sauvegarde/);assert.equal(P.csvIn(P.csvOut([])).length,0);
});
test('lecture du flux SNCF',()=>{
  const now=Date.parse('2026-12-24T09:00:00Z'),F=feed([trip('OCESN876543F','20261224',[{uic:'87777003',arr:now,dep:now+M,dArr:-60,dDep:300}]),trip('OCESN876543F','20261225',[]),trip('OCESN76543F','20261224',[],3)]);
  const a=N.findTrips(F,'876543','2026-12-24');assert.equal(a.length,1);assert.deepEqual(plat(a[0].stops[0]),{id:'StopPoint:OCETrain TER-87777003',skipped:false,uic:'87777003',arr:now,dep:now+M,dArr:-60,dDep:300});assert.equal(N.findTrips(F,'76543','2026-12-24')[0].canceled,true);
});
test('heure de Paris, été comme hiver',()=>{for(const [d,h] of [['2026-12-24','07:12'],['2026-07-01','06:12']])assert.equal(new Date(N.paris(d,'08:12')).toISOString(),d+'T'+h+':00.000Z')});

const noms={1:'Sète',2:'Montpellier St-Roch',3:'Nîmes Centre',4:'Avignon'},nm=u=>noms[u],T0=N.paris('2026-12-24','10:00');
const mk=(us,st,d=0,o={})=>({kind:'',canceled:!!o.can,stops:us.map((u,i)=>({id:'s'+u,uic:String(u),skipped:o.skip===u,arr:st+i*30*M+d*M,dep:st+i*30*M+M+d*M,dArr:d*60,dDep:d*60}))});
const voy=x=>N.cleanVoy({date:'2026-12-24',nums:['876543'],from:'Sete',to:'nimes',...x}),kinds=r=>r.msgs.map(m=>m.kind).join();
test('surveillance d’un voyage, du départ à l’arrivée',()=>{
  const v=voy({time:'10:00'}),go=(d,m)=>N.voyCheck(v,[mk([4,1,2,3],T0-30*M,d)],nm,T0+m*M);
  assert.equal(kinds(N.voyCheck(v,[undefined],nm,T0-90*M)),'');assert.equal(kinds(go(0,-60)),'go');assert.equal(kinds(go(3,-50)),'');assert.equal(kinds(go(12,-40)),'delay');assert.equal(kinds(go(12,-39)),'');
  assert.match(go(1,-30).msgs[0].body,/résorbé/);assert.match(go(35,50).msgs[0].body,/35 min à l’arrivée à Nîmes/);assert.equal(kinds(go(35,90)),'near');assert.equal(kinds(go(35,91)),'');
  const e=go(35,102).ends;assert.equal(e.length,1);assert.equal(e[0].delay,35);assert.equal(e[0].from,'Sète');
});
test('train supprimé, introuvable ou arrêt non desservi',()=>{
  const v=voy({});N.voyCheck(v,[mk([1,2,3],T0)],nm,T0-60*M);assert.equal(kinds(N.voyCheck(v,[mk([1,2,3],T0,0,{can:1})],nm,T0-50*M)),'cancel');assert.equal(kinds(N.voyCheck(v,[mk([1,2,3],T0,0,{can:1})],nm,T0-49*M)),'');
  const w=voy({time:'10:00'});assert.equal(kinds(N.voyCheck(w,[undefined],nm,T0+21*M)),'miss');assert.equal(kinds(N.voyCheck(w,[undefined],nm,T0+25*M)),'');
  assert.match(kinds(N.voyCheck(voy({a:'1',b:'3'}),[mk([1,2,3],T0,0,{skip:3})],nm,T0-9*M)),/skip/);
});
test('correspondance serrée puis menacée',()=>{
  const v=voy({nums:['1001','1002'],to:'Avignon'}),go=(d,m)=>N.voyCheck(v,[mk([1,2],T0,d),mk([2,4],T0+45*M)],nm,T0+m*M);
  assert.doesNotMatch(kinds(go(0,-10)),/conn/);assert.match(go(14,5).msgs.at(-1).body,/serrée.*2 min/);assert.match(go(20,6).msgs.at(-1).body,/menacée/);
});
test('réveils et données invalides',()=>{
  const v=voy({time:'10:00'});assert.equal(N.voyNext(v,T0-60*M),T0-58*M);assert.equal(N.voyNext(v,T0-80*M),T0-75*M);
  for(const x of [null,{},{date:'hier',nums:['876']},{date:'2026-12-24',nums:[]}])assert.equal(N.cleanVoy(x),null);
  assert.equal(N.cleanSub({endpoint:'https://exemple.fr/x',keys:{p256dh:'a',auth:'b'}}),null);
});
test('notification chiffrée et signée selon la norme',async()=>{
  const ua=crypto.createECDH('prime256v1');ua.generateKeys();const auth=crypto.randomBytes(16).toString('base64url'),vk=crypto.generateKeyPairSync('ec',{namedCurve:'P-256'}),vrai=globalThis.fetch;let q;globalThis.fetch=async(u,o)=>{q=o;return new Response('',{status:201})};
  try{await N.pushSend({endpoint:'https://web.push.apple.com/x',p256dh:ua.getPublicKey().toString('base64url'),auth},{jwk:vk.privateKey.export({format:'jwk'}),pub:'x'},'https://exemple.fr',{body:'é'})}finally{globalThis.fetch=vrai}
  assert.deepEqual(JSON.parse(ece.decrypt(Buffer.from(q.body),{version:'aes128gcm',privateKey:ua,authSecret:auth})),{body:'é'});
  const [h,p,s]=q.headers.authorization.match(/t=([^,]+)/)[1].split('.');assert.ok(crypto.verify('sha256',Buffer.from(h+'.'+p),{key:vk.publicKey,dsaEncoding:'ieee-p1363'},Buffer.from(s,'base64url')));
});
