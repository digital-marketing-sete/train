// Parcours complet dans un vrai navigateur, avec un faux flux SNCF et un faux service de notification
import {Miniflare,Response as R} from 'miniflare';import fs from 'fs';import crypto from 'crypto';import * as ece from 'http_ece';import {createRequire} from 'module';import {trip,feed} from './faux-flux.mjs';
const {chromium}=createRequire(import.meta.url)('playwright');const ICI=new URL('.',import.meta.url).pathname,S=process.env.CAPTURES,M=60000;const photo=(p,n)=>S?p.screenshot({path:S+'/'+n,fullPage:true}):0;
const ua=crypto.createECDH('prime256v1');ua.generateKeys();const auth=crypto.randomBytes(16);const got=[];let DELAY=0,ST=201,t0=Date.now()+20*M,CAN=0;
const NM={87773002:'Montpellier Saint-Roch',87777003:'Sète',87775007:'Nîmes Centre'},pos={87777003:[43.41,3.69],87773002:[43.6,3.88],87775007:[43.83,4.36]};
const day=new Date(Date.now()).toLocaleDateString('sv',{timeZone:'Europe/Paris'}),d8=day.replace(/-/g,'');
const mf=new Miniflare({modules:true,script:fs.readFileSync(ICI+'../worker.js','utf8'),compatibilityDate:'2026-01-01',port:8798,bindings:{APP_PASSWORD:'test-local'},kvNamespaces:['TRAIN_KV'],durableObjects:{SUIVI:{className:'Suivi',useSQLite:true}},
 serviceBindings:{ASSETS:async q=>new R(fs.readFileSync(ICI+'../public'+new URL(q.url).pathname),{headers:{'content-type':q.url.includes('.json')?'application/json':'image/webp'}})},
 outboundService:async q=>{const u=new URL(q.url);if(u.hostname.endsWith('push.apple.com')){got.push(JSON.parse(ece.decrypt(Buffer.from(await q.arrayBuffer()),{version:'aes128gcm',privateKey:ua,authSecret:auth.toString('base64url')})));return new R('',{status:ST})}
  if(u.pathname.includes('trip-updates')){const s=[87777003,87773002,87775007].map((x,i)=>({uic:x,arr:t0+i*25*M+DELAY*M,dep:t0+i*25*M+M+DELAY*M,dArr:DELAY*60,dDep:DELAY*60}));return new R(feed([trip('OCESN876543F',d8,s,CAN?3:0)]))}
  if(u.pathname.includes('service-alerts'))return new R(feed([]));
  const m=decodeURIComponent(u.search).match(/\d{8}/);return m&&NM[m[0]]?R.json({results:[{nom:NM[m[0]],position_geographique:{lat:pos[m[0]][0],lon:pos[m[0]][1]}}]}):R.json({results:[]})}});
await mf.ready;let ko=0;const ck=(l,c,x='')=>{if(!c)ko++;console.log(c?'OK ':'KO ',l,x)};const wait=ms=>new Promise(r=>setTimeout(r,ms));
const B='http://localhost:8798';ck('API fermée sans connexion',(await fetch(B+'/api/voyages')).status===401&&(await fetch(B+'/api/push',{method:'POST',body:'{}'})).status===401);
const b=await chromium.launch(),c=await b.newContext({viewport:{width:393,height:852},deviceScaleFactor:2,isMobile:true,hasTouch:true,timezoneId:'Europe/Paris',locale:'fr-FR'});
await c.route(u=>!u.href.startsWith(B),r=>{const u=r.request().url();return u.includes('leaflet')?r.fulfill({path:ICI+'node_modules/leaflet/dist/'+(u.endsWith('css')?'leaflet.css':'leaflet.js'),headers:{'access-control-allow-origin':'*','content-type':u.endsWith('css')?'text/css':'text/javascript'}}):r.abort()});
await c.addInitScript(([k,a])=>{const sub={endpoint:'https://web.push.apple.com/tel',toJSON(){return{endpoint:this.endpoint,keys:{p256dh:k,auth:a}}},unsubscribe(){localStorage.removeItem('_s');return Promise.resolve(true)}};
 if(!window.PushManager)return;PushManager.prototype.getSubscription=async()=>localStorage.getItem('_s')?sub:null;PushManager.prototype.subscribe=async o=>{if(o.applicationServerKey.length!==65)throw new Error('clé');localStorage.setItem('_s','1');return sub};Object.defineProperty(Notification,'permission',{get:()=>localStorage.getItem('_s')||localStorage.getItem('_p')?'granted':'default'});Notification.requestPermission=async()=>{localStorage.setItem('_p','1');return'granted'}},[ua.getPublicKey().toString('base64url'),auth.toString('base64url')]);
const p=await c.newPage(),er=[];p.on('pageerror',e=>er.push(e.message));p.on('dialog',d=>d.accept());
await p.goto(B+'/login');await p.fill('input[name=password]','test-local');await p.click('button');await p.waitForURL(B+'/*');await wait(800);
ck('carte des voyages vide',(await p.textContent('#voyL')).includes('Aucun voyage'));
ck('bouton de la carte',await p.locator('.carte').isVisible()&&await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));await p.locator('.carte').evaluate(e=>e.scrollIntoView({block:'center'}));if(S)await p.screenshot({path:S+'/carte.png'});
await p.click('#notif');await wait(700);ck('notification de test reçue',got[0]?.kind==='test',await p.textContent('#notifMsg'));
// voyage futur
await p.fill('#num','876999');await p.fill('#date',new Date(Date.now()+3*864e5).toISOString().slice(0,10));await p.fill('#gtime','08:12');await p.fill('#gdep','Agde');await p.fill('#garr','Sète');await p.click('#plan');await wait(500);
ck('voyage futur enregistré',/876999 · Agde ➜ Sète/.test(await p.textContent('#voyL')));
// voyage du jour
await p.fill('#num','876543');await p.fill('#date',day);await p.fill('#gdep','Sete');await p.fill('#garr','Nimes');await p.click('#plan');await wait(3500);
ck('le serveur trouve le train et prévient',got.some(x=>x.kind==='go'&&/Sète.*Nîmes Centre/.test(x.body)),JSON.stringify(got.at(-1)));
await photo(p,'voyages.png');
await p.goto('about:blank');await p.goto(B+'/');await wait(2500);
ck('reprise automatique à l’ouverture',!(await p.locator('#trip').getAttribute('class')).includes('hidden')&&await p.textContent('#from')==='Sète'&&await p.textContent('#to')==='Nîmes Centre');
let api=await p.evaluate(async()=>(await fetch('/api/voyages')).json());ck('gares transmises au serveur',api.trips.find(x=>x.live)?.b==='87775007'&&api.trips.length===2);
// plein écran et mode voyage
const dans=()=>p.evaluate(()=>{const o=document.querySelector('#fs').getBoundingClientRect(),q=document.querySelector('#fs-pan').getBoundingClientRect(),m=document.querySelector('#map').getBoundingClientRect();return{plein:o.width===innerWidth&&o.height===innerHeight,pan:q.bottom<=innerHeight+1&&[...document.querySelectorAll('#fs-pan *')].every(e=>{const b=e.getBoundingClientRect();return b.right<=innerWidth+1&&b.bottom<=innerHeight+1}),carte:Math.round(m.height),fs:!!document.querySelector('#fs-map #map')}});
await p.click('#mapfs');await wait(500);let z=await dans();ck('plan en plein écran',z.plein&&z.fs&&z.carte>700,JSON.stringify(z));if(S)await p.screenshot({path:S+'/fs-plan.png'});ck('vrai tracé des voies',await p.evaluate(()=>{let n=0,c=0;map.eachLayer(l=>{if(l instanceof L.Polyline&&!(l instanceof L.CircleMarker))n=l.getLatLngs().length});for(let i=1;i<S.length;i++)c+=legKm(S[i-1],S[i])/km(S[i-1],S[i])/(S.length-1);return n>30&&c>1.01&&c<1.4}));
await p.evaluate(()=>document.fullscreenElement&&document.exitFullscreen());await wait(300);ck('sortie du plein écran système : le plan reste ouvert',await p.locator('#fs').isVisible());await p.click('#fs-m');await wait(400);
// voyage en cours : on recule le trajet pour être en route, sur la page seulement
await p.evaluate(()=>{window._dec=S[0].dep-Date.now()+12*60000;for(const s of S)for(const k of['arr','dep','bArr','bDep'])s[k]-=_dec;$('#seat').value='12 / 45';J.cn={next:'6201',name:'Nîmes Centre',margin:3};alertUser('Retard de 12 min annoncé à Nîmes Centre.');tick()});await wait(300);
ck('mode voyage : infos',/km\/h/.test(await p.textContent('#fs-vs'))&&/\d/.test(await p.textContent('#fs-v'))&&/12 \/ 45/.test(await p.textContent('#fs-ch'))&&/km restants/.test(await p.textContent('#fs-ch')),await p.textContent('#fs-nx')+' | '+await p.textContent('#fs-ch'));
ck('alerte visible en plein écran',await p.evaluate(()=>{const t=document.querySelector('#toast'),b=t.getBoundingClientRect();return t.contains(document.elementFromPoint(b.left+30,b.top+10))})&&/Retard de 12 min/.test(await p.textContent('#fs-al')));
if(S)await p.screenshot({path:S+'/fs-alerte.png'});await p.evaluate(()=>{$('#toast').style.display='none'});
for(const [w,h,n] of [[393,852,'fs-voyage'],[320,568,'fs-petit'],[852,393,'fs-paysage']]){await p.setViewportSize({width:w,height:h});await wait(350);z=await dans();ck('tout tient en '+w+'×'+h,z.plein&&z.pan&&z.carte>=(h<400?250:120),JSON.stringify(z));if(S)await p.screenshot({path:S+'/'+n+'.png'})
 // même contrôle avec une police plus large, comme sur d'autres téléphones
 await p.evaluate(()=>{document.querySelector('#fs').style.letterSpacing='.06em'});await wait(150);z=await dans();ck('… et avec une police plus large',z.pan&&z.plein,JSON.stringify(z));await p.evaluate(()=>{document.querySelector('#fs').style.letterSpacing=''})}
await p.setViewportSize({width:393,height:852});await p.click('#fs-c');ck('toute la ligne',/Suivre le train/.test(await p.textContent('#fs-c')));
await p.goBack();await wait(300);ck('retour ferme le plein écran',await p.locator('#fs').isHidden()&&await p.locator('#mapbox #map').isVisible());await p.evaluate(()=>{Element.prototype.requestFullscreen=undefined});await p.click('#voyfs');await wait(200);await p.click('#fs-x');await wait(300);ck('croix ferme le plein écran',await p.locator('#fs').isHidden()&&await p.evaluate(()=>!history.state));
await p.evaluate(()=>{for(const s of S)for(const k of['arr','dep','bArr','bDep'])s[k]+=_dec;J.cn=null;$('#seat').value='';save()});
// retard, appli fermée
const o=mf;DELAY=40;await p.goto('about:blank');console.log('… attente du réveil automatique (1 min)');for(let i=0;i<66&&!got.some(x=>x.kind==='delay');i++)await wait(1000);
ck('retard signalé appli fermée',got.some(x=>x.kind==='delay'&&/40 min/.test(x.body)),JSON.stringify(got.at(-1)));
// hors connexion
await p.goto(B+'/');await wait(1500);await c.setOffline(true);await p.goto(B+'/').catch(e=>er.push('nav '+e.message));await wait(1500);
ck('ouverture hors connexion',await p.textContent('#from').catch(()=>'')==='Sète'&&!(await p.locator('#off').getAttribute('class')).includes('hidden'));ck('image du train hors connexion',await p.evaluate(()=>{const i=document.querySelector('.tpic');return !i||i.naturalWidth>0}));
await c.setOffline(false);await wait(1500);ck('bandeau retiré au retour du réseau',(await p.locator('#off').getAttribute('class')).includes('hidden'));
// historique
await p.evaluate(()=>{histPut({id:'2026-12-20|876111',date:'2026-12-20',num:'876111',type:'TGV INOUI',from:'Agde',to:'Sète',dep:Date.now()-3*864e5,arr:Date.now()-3*864e5+6e5,arrReal:Date.now()-3*864e5+45*6e4,delay:35,ts:Date.now()})});await wait(500);
await p.click('#nav [data-v=historique]');await wait(400);await p.click('[data-ed="2026-12-20|876111"]');await p.selectOption('#he-t','TER liO');await p.click('[data-ok]');await wait(700);
const h=await p.evaluate(async()=>(await fetch('/api/hist')).json());const e=h.hist.find(x=>x.num==='876111');ck('historique corrigé et synchronisé',e.type==='TER liO'&&e.man===true&&e.delay===35,JSON.stringify(e));ck('texte des droits mis à jour',/pas d’indemnisation en train liO/.test(await p.textContent('#v-historique')));
// réclamation et sauvegarde
ck('pas de réclamation pour un train encore en route',await p.locator('[data-cl]').count()===1);await p.click('[data-cl="2026-12-20|876111"]');ck('réclamation préparée',/geste commercial/.test(await p.inputValue('#cl-t')));await photo(p,'reclamation.png');
await c.grantPermissions(['clipboard-read','clipboard-write'],{origin:B});await p.click('[data-cp]');await wait(200);ck('texte copié',/train 876111/.test(await p.evaluate(()=>navigator.clipboard.readText())));await p.click('[data-no]');
await p.evaluate(()=>{Object.defineProperty(navigator,'canShare',{value:undefined})});const [dl]=await Promise.all([p.waitForEvent('download'),p.click('#hsav')]),csv=await dl.path();
await p.click('[data-del="2026-12-20|876111"]');await wait(500);const lire=()=>p.evaluate(async()=>(await(await fetch('/api/hist')).json()).hist);ck('voyage effacé partout',!(await lire()).some(x=>x.num==='876111'));
await p.setInputFiles('#hres',{name:'v.csv',mimeType:'text/csv',buffer:fs.readFileSync(csv)});await wait(700);const rs=(await lire()).filter(x=>x.num==='876111');ck('voyage restauré',rs.length===1&&rs[0].delay===35&&rs[0].type==='TER liO');
await p.setInputFiles('#hres',{name:'v.csv',mimeType:'text/csv',buffer:fs.readFileSync(csv)});await wait(500);ck('pas de doublon',(await lire()).length===2);
// page Aide
await p.click('#nav [data-v=aide]');await wait(200);ck('page Aide affichée',await p.locator('#aideL details').count()>30);await photo(p,'aide.png');await p.fill('#aq','reclamation');await wait(100);ck('recherche dans l’aide',await p.locator('#aideL details[open]').count()>0&&await p.locator('#aideL details').count()<8);
await p.click('#aseg [data-a=rail]');await wait(150);ck('secrets du rail affichés',await p.locator('#aideL details').count()>50&&await p.inputValue('#aq')==='');await photo(p,'secrets.png');await p.fill('#aq','bips');await wait(100);const nb=await p.locator('#aideL details[open]').count();ck('recherche dans les secrets',nb>=3&&nb<12,String(nb));if(S)await p.screenshot({path:S+'/secrets2.png'});ck('les secrets ne débordent pas',await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));await p.click('#aseg [data-a=appli]');await wait(100);
ck('rien ne déborde',await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));await p.click('#aideL button');await wait(200);ck('bouton vers l’onglet',await p.locator('#v-aide').isHidden());
// suppression, coupure des notifications, abonnement périmé
await p.click("#nav [data-v=suivi]");await p.click('#voyL [data-rm^="876999"]');await wait(400);ck('voyage supprimé',!/876999/.test(await p.textContent('#voyL')));
ck('faux service de notification refusé',await p.evaluate(async()=>(await fetch('/api/push',{method:'POST',body:JSON.stringify({endpoint:'https://exemple.fr/x',keys:{p256dh:'a',auth:'b'}})})).status)===400);
await p.click('#notif');await wait(500);ck('notifications coupées',/coupées/.test(await p.textContent('#notifMsg')));
await p.goto(B+'/logout');await wait(400);await c.setOffline(true);ck('rien de lisible hors connexion après déconnexion',await p.goto(B+'/').then(()=>false,()=>true));
console.log('erreurs JS :',er,'| échecs :',ko);await b.close();await mf.dispose();process.exit(ko||er.length?1:0);
