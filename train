// Mon Voyage Train v2 (Open Data, sans token) — Worker Cloudflare, un seul fichier à coller
// Aucune clé nécessaire : flux ouverts SNCF (transport.data.gouv.fr + ressources.data.sncf.com)

const HTML = String.raw`<!doctype html>
<html lang="fr"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>Mon Voyage Train</title>
<meta name="theme-color" content="#0b1d3a">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/favicon.ico" sizes="32x32">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/manifest.webmanifest">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="Voyage Train">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css">
<style>
:root{--navy:#0b1d3a;--navy2:#14305c;--red:#c8102e;--bg:#f2f4f8;--card:#fff;--tx:#14213d;--mut:#6b778c;--ok:#1a8f4c;--warn:#e07b00;--bad:#c8102e}
*{box-sizing:border-box}body{margin:0;font-family:system-ui,Segoe UI,Roboto,sans-serif;background:var(--bg);color:var(--tx);padding-bottom:40px}
header{background:var(--navy);color:#fff;padding:calc(14px + env(safe-area-inset-top)) 16px 14px;border-bottom:4px solid var(--red);display:flex;justify-content:space-between;align-items:center}
header h1{font-size:18px;margin:0}header small{opacity:.7}
main{max-width:980px;margin:0 auto;padding:12px}
.card{background:var(--card);border-radius:14px;padding:14px;margin-bottom:12px;box-shadow:0 1px 4px #0001}
h2{font-size:15px;margin:0 0 10px;color:var(--navy);text-transform:uppercase;letter-spacing:.04em}
button,.btn{background:var(--red);color:#fff;border:0;border-radius:10px;padding:11px 16px;font-size:15px;font-weight:600;cursor:pointer}
button.alt{background:var(--navy2)}
input{padding:10px;border:1px solid #ccd3df;border-radius:8px;font-size:15px;width:100%}
.row{display:flex;gap:8px;flex-wrap:wrap}.row>*{flex:1;min-width:130px}
.drop{border:2px dashed #aab4c6;border-radius:12px;padding:22px;text-align:center;color:var(--mut)}
#map{height:min(36vh,300px);border-radius:12px}
.hero{background:linear-gradient(135deg,var(--navy),var(--navy2));color:#fff;border-radius:14px;padding:16px;margin-bottom:12px}
.route{display:flex;justify-content:space-between;align-items:center;gap:8px}
.route b{font-size:20px}.route span{opacity:.75;font-size:13px;display:block}
.badge{display:inline-block;padding:3px 9px;border-radius:20px;font-size:13px;font-weight:700;color:#fff}
.ok{background:var(--ok)}.warn{background:var(--warn)}.bad{background:var(--bad)}.grey{background:var(--mut)}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px}
.kv{background:var(--bg);border-radius:10px;padding:10px}.kv small{color:var(--mut);display:block;font-size:12px}.kv b{font-size:16px}
.dash{display:grid;grid-template-columns:1fr 1.3fr;gap:10px;margin-top:10px;align-items:center}.speed,.remain{text-align:center}.speed .n{font-size:48px;font-weight:800;color:var(--navy);line-height:1}.speed small,.remain small{color:var(--mut)}
.remain .r{font-size:28px;font-weight:800;color:var(--navy);line-height:1.1}.remain .at{font-size:15px;font-weight:600;margin-top:4px}
#live{border-left:5px solid var(--red)}#live p{margin:4px 0;font-size:15px}
.tl{list-style:none;margin:0;padding:0}.tl li{display:flex;gap:12px;padding:9px 0;border-left:3px solid #ccd3df;margin-left:8px;padding-left:14px;position:relative}
.tl li:before{content:"";position:absolute;left:-8px;top:14px;width:13px;height:13px;border-radius:50%;background:#fff;border:3px solid #ccd3df}
.tl li.done{opacity:.5}.tl li.done:before{background:var(--navy);border-color:var(--navy)}
.tl li.next:before{background:var(--red);border-color:var(--red);box-shadow:0 0 0 5px #c8102e33}
.tl .t{min-width:92px;font-variant-numeric:tabular-nums}.tl s{color:var(--mut);font-size:12px;display:block}
#toast{position:fixed;left:12px;right:12px;bottom:14px;background:var(--navy);color:#fff;padding:14px;border-radius:12px;border-left:6px solid var(--red);display:none;z-index:999}
select{padding:10px;border:1px solid #ccd3df;border-radius:8px;font-size:15px;width:100%;background:#fff}.tl li.out{opacity:.4}
#nav{display:flex;gap:6px;margin-bottom:12px}#nav button{flex:1;background:#fff;color:var(--navy);border:1px solid #ccd3df;padding:10px 4px;font-size:14px}#nav button.on{background:var(--navy);color:#fff;border-color:var(--navy)}
details{margin:8px 0;border-top:1px solid #e3e7ef;padding-top:8px}summary{font-weight:700;cursor:pointer;color:var(--navy)}details li,details p{font-size:14px;line-height:1.45}
table{border-collapse:collapse;width:100%;font-size:13px}td,th{border:1px solid #d5dbe6;padding:5px;text-align:left}a{color:var(--navy)}
a.btn{display:inline-block;text-decoration:none;padding:11px 14px;margin:4px 6px 4px 0;font-size:14px}a.btn.alt{background:var(--navy2)}
#gpick{display:grid;gap:8px}#gpick button{background:#fff;color:var(--navy);border:2px solid #ccd3df;text-align:left}#gpick button.on{border-color:var(--red);background:#fff4f6}
#gsteps h3{margin:14px 0 4px;color:var(--navy);font-size:17px}#gsteps ol{padding-left:22px;margin:6px 0}#gsteps li{margin:9px 0;font-size:15px;line-height:1.45}.note{background:#fff7e6;border-left:4px solid var(--warn);padding:8px 10px;font-size:13px;margin:8px 0}
.chip{background:#fff;color:var(--navy);border:2px solid #ccd3df;padding:8px 10px;margin:3px 4px 3px 0;font-size:14px}.chip.on{border-color:var(--red);background:#fff4f6}
.disc{font-size:11px;color:var(--mut);text-align:center;margin-top:16px}
.hidden{display:none}
</style></head><body>
<header><h1>🚆 Mon Voyage Train</h1><small>suivi de trajet · <a href="/logout" style="color:#fff">Déconnexion</a></small></header>
<main>
<nav id="nav"><button data-v="suivi" class="on">🚆 Suivi</button><button data-v="historique">🕘 Historique</button><button data-v="droits">⚖️ Mes droits</button></nav>
<div id="v-suivi">
<section class="card" id="imp">
 <h2>1 · Importer mon billet</h2>
 <label class="drop" style="display:block;cursor:pointer">📄 Touche ici pour choisir un billet (PDF ou photo)
 <input type="file" id="file" accept="application/pdf,image/*" class="hidden"></label>
 <p id="ocr" style="color:var(--mut);font-size:13px"></p>
 <div class="row">
  <div><small>N° de train</small><input id="num" placeholder="ex : 6201" inputmode="numeric"></div>
  <div><small>Date du voyage</small><input id="date" type="date"></div>
  <div><small>Voiture / place</small><input id="seat" placeholder="ex : 12 / 45"></div>
 </div>
 <div class="row" style="margin-top:8px"><div><small>Ma gare de départ (facultatif)</small><input id="gdep" placeholder="ex : Perpignan"></div><div><small>Ma gare d’arrivée (facultatif)</small><input id="garr" placeholder="ex : Agde"></div></div>
 <p><button id="go">Suivre ce train</button></p>
 <label class="drop" style="display:block;cursor:pointer;margin-top:6px">🚆 Importer la composition d’un train : touche ici pour choisir une capture de l’appli SNCF<input type="file" id="cfile" accept="image/*" class="hidden"></label>
 <p id="err" style="color:var(--bad)"></p>
</section>
<section class="card hidden" id="cform"></section>

<div id="trip" class="hidden">
 <div class="hero">
  <div class="route"><div><b id="from">—</b><span id="dep"></span></div><div style="font-size:24px">➜</div><div style="text-align:right"><b id="to">—</b><span id="arr"></span></div></div>
  <p style="margin:12px 0 0"><span class="badge grey" id="status">…</span> <span id="statusTxt" style="margin-left:6px"></span><br><small id="fresh" style="opacity:.75"></small></p>
 </div>
 <div id="live" class="card hidden"></div>
 <section class="card hidden" id="rights" style="border-left:5px solid var(--warn)"><h2>⚖️ Tes droits</h2><div id="rightsB"></div><p style="margin:8px 0 0;font-size:13px">Type de train incorrect ? <select id="rtype" style="width:auto"><option value="">Choisir…</option><option value="tgv">TGV INOUI / Intercités</option><option value="ouigo">OUIGO</option><option value="lio">TER liO (Occitanie)</option><option value="ter">Autre TER ou autre train</option></select></p><p style="margin:8px 0 0"><button class="alt" id="seeR">Voir le détail</button></p></section>
 <section class="card hidden" id="connc"><h2>Correspondance</h2><div id="conn"></div></section>
 <section class="card hidden" id="disc"><h2>Perturbations</h2><div id="dis"></div></section>
 <section class="card"><div id="map"></div><p id="mapmsg" style="font-size:12px;color:var(--mut);margin:6px 0 0"></p>
  <div class="dash"><div class="speed"><div class="n" id="spd">–</div><small id="spdSrc">km/h</small></div>
   <div class="remain"><small>Temps restant</small><div class="r" id="remain">–</div><div class="at" id="arrAt"></div></div></div>
  <p style="margin:10px 0 0"><button class="alt" id="gps">📡 Je suis dans le train (GPS)</button></p></section>
 <section class="card"><h2>Mon trajet</h2><div class="row"><div><small>Je monte à</small><select id="sdep"></select></div><div><small>Je descends à</small><select id="sarr"></select></div></div></section>
 <section class="card"><h2>Le train</h2><div id="compo"></div><div class="grid" id="info"></div></section>
 <section class="card"><h2>Tous les arrêts</h2><ul class="tl" id="tl"></ul></section>
 <p><button class="alt" id="notif">🔔 Activer les alertes retard</button></p>
</div>
<p style="text-align:center;margin:0 0 12px"><a href="https://mmt.vsct.fr/sites/default/files/swt/COCT/2026-03/Re%CC%81seau%20ferroviaire%20Occitanie%20avr%202025%20-%2050x50cm_police%2031%20Nouveau%20logo.pdf" target="_blank" rel="noopener">🗺️ Carte du réseau ferroviaire Occitanie</a></p>
</div>
<div id="v-historique" class="hidden"></div>
<div id="v-droits" class="hidden">
 <section class="card"><h2>🧭 Guide pas à pas · Train liO Occitanie</h2>
  <p style="margin:0 0 8px">Choisis ta situation :</p>
  <div id="gpick"><button data-g="jour">🚨 Mon train est supprimé ou en retard</button><button data-g="annul">❌ Annuler mon billet avant le voyage</button><button data-g="recl">✉️ Réclamer après le voyage</button><button data-g="autre">🚄 J’ai pris un TGV, Intercités, OUIGO ou un TER</button></div>
  <div id="gsteps"></div></section>
 <section class="card"><h2>⚖️ Que dois-je recevoir ?</h2>
  <div class="row"><div><small>Type de train</small><select id="rt"><option value="tgv">TGV INOUI / Intercités</option><option value="ouigo">OUIGO</option><option value="lio">TER liO (Occitanie)</option><option value="ter">Autre TER</option></select></div>
  <div><small>Retard à l’arrivée (min)</small><input id="rd" type="number" min="0" value="0" inputmode="numeric"></div></div>
  <p><label><input type="checkbox" id="rc" style="width:auto"> Train supprimé</label></p>
  <div id="rb"></div>
  <p style="font-size:12px;color:var(--mut)">Pendant un trajet suivi, les champs se remplissent avec la situation de ton train.</p></section>
 <section class="card"><h2>Conditions détaillées</h2>
  <details open><summary>Barème des compensations pour retard</summary>
   <table><tr><th>Retard à l’arrivée</th><th>TGV INOUI national / Intercités (G30)</th><th>OUIGO (bons d’achat)</th><th>Droit européen (minimum)</th></tr>
   <tr><td>moins de 30 min</td><td>rien</td><td>rien</td><td>rien</td></tr>
   <tr><td>30 à 59 min</td><td>25 % (bon d’achat)</td><td>rien</td><td>rien</td></tr>
   <tr><td>60 à 119 min</td><td>25 %</td><td>25 %</td><td>25 %</td></tr>
   <tr><td>120 à 179 min</td><td>50 %</td><td>50 %</td><td>50 %</td></tr>
   <tr><td>180 min et plus</td><td>75 %</td><td>50 %</td><td>50 %</td></tr></table>
   <p>Pourcentages du prix payé pour le trajet retardé. TGV INOUI international : 50 % maximum. Entre 30 min et 1 h, la G30 est versée en bon d’achat ; dès 1 h, en bon d’achat ou virement. Aucune indemnisation n’est versée sous 4 € (droit européen). La G30 se calcule à ta <b>destination finale</b>. D’après les tarifs voyageurs SNCF, elle s’applique quel que soit le motif du retard.</p></details>
  <details><summary>Mon train est supprimé</summary>
   <ul><li>Tu choisis entre le <b>remboursement intégral</b> du billet, un <b>réacheminement gratuit</b> vers ta destination dès que possible, ou un réacheminement <b>plus tard</b> à ta convenance.</li>
   <li><b>Assistance gratuite</b> : repas et boissons en quantité raisonnable ; hébergement et transport gare-hébergement si une nuit est nécessaire (quand c’est matériellement possible).</li>
   <li>Si l’entreprise ferroviaire ne t’indique pas d’option dans les <b>100 minutes</b> après l’heure de départ du train supprimé, tu peux t’organiser seul (autre train, car, taxi) et demander le remboursement des frais appropriés, avec les justificatifs.</li>
   <li>Si tu poursuis ton voyage et arrives avec 60 min de retard ou plus, la compensation pour retard peut s’ajouter.</li></ul></details>
  <details><summary>Retard annoncé de 60 min ou plus / correspondance manquée</summary>
   <ul><li>Dès qu’un retard de 60 min ou plus est attendu à destination, tu choisis entre remboursement (intégral pour la partie non effectuée, et pour la partie effectuée si le voyage ne sert plus à rien) et réacheminement.</li>
   <li>Si tu rates une correspondance à cause d’un retard (même billet), tu as les mêmes droits que pour une annulation : réacheminement ou remboursement, plus assistance.</li>
   <li>Repas et rafraîchissements gratuits dès 60 min d’attente, quand c’est possible.</li>
   <li>Sur un trajet TGV INOUI avec correspondance, la G30 s’applique aussi ; pour les autres trajets avec correspondance, c’est le droit européen (dès 60 min).</li></ul></details>
  <details><summary>Quand il n’y a pas d’indemnisation européenne</summary>
   <ul><li>Le retard était annoncé avant l’achat du billet.</li>
   <li>Tu arrives avec moins de 60 min de retard grâce à un autre train ou à un réacheminement.</li>
   <li>L’entreprise prouve une cause qu’elle ne pouvait pas éviter (circonstances extérieures).</li>
   <li>Le montant à verser est inférieur à 4 € par billet.</li></ul>
   <p>La G30 et OUIGO, plus avantageuses que le minimum européen sur certains paliers, ont leurs propres règles : voir les liens officiels.</p></details>
  <details><summary>TER et trains liO (Occitanie)</summary>
   <ul><li>Pour les autres TER, l’appli applique le droit européen (25 % dès 60 min, 50 % dès 2 h). Certaines Régions ont des garanties plus favorables : vérifie sur le site TER de ta Région.</li>
   <li>D’après la page officielle de réclamation TER Occitanie, la <b>compensation prévue en cas de retard ou de suppression ne s’applique pas aux Trains liO</b>. Les trajets qui incluent un TGV ou un Intercités, même avec une correspondance en Train liO, relèvent d’une autre procédure (voir le lien « Réclamation TER Occitanie »).</li>
   <li>Tu peux demander un <b>justificatif de retard ou de suppression</b> (rubrique dédiée du site TER Occitanie), utile pour ton employeur ou ton école.</li>
   <li>Le billet liO unitaire est valable <b>toute la journée sur tous les trains et cars du trajet choisi</b> (hors tarifs 1 € et AvantagiO’ Futé) : en cas de suppression, prends le prochain train ou car. Ce n’est pas une réservation.</li>
   <li>Les <b>abonnés annuels</b> liO reçoivent parfois une remise : la Région Occitanie reverse les pénalités payées par la SNCF quand les objectifs de ponctualité ne sont pas atteints (un à deux mois d’abonnement remboursés pour 2025). Ce n’est pas prévu pour les billets unitaires.</li></ul></details>
  <details><summary>Annuler ou échanger mon billet avant le départ</summary>
   <ul><li><b>Billet liO unitaire</b> : non échangeable, remboursable <b>jusqu’à la veille du départ</b> (sous réserve de ton tarif). Les tarifs 1 €, Futé et EvasiO’ Culture ne sont ni échangeables ni remboursables. <b>Le jour du voyage et après</b>, le billet n’est ni échangeable ni remboursable.</li>
   <li>Billet acheté sur le site liO : demande dans ton compte client ou « mes commandes », remboursement sur la carte utilisée. Acheté au guichet ou sur un distributeur : au guichet de la gare. Acheté par téléphone : formulaire en ligne avec scan du billet, preuve d’achat et RIB.</li>
   <li>Billets comme le Solidario 75 : la mention du billet indique qu’il est possible, si le tarif le permet, de prendre un autre train ou car TER le même jour sur le même parcours, et d’annuler jusqu’à la veille auprès du canal d’achat.</li>
   <li><b>TGV INOUI, OUIGO</b> : l’échange et l’annulation dépendent du tarif acheté (voir « Échanger ou annuler » sur SNCF Connect).</li></ul></details>
  <details><summary>Comment faire ma demande (TGV, Intercités, OUIGO)</summary>
   <ol><li>Garde ton billet (ou la référence du dossier) et la preuve d’achat ; note l’heure d’arrivée réelle (cette appli l’enregistre dans l’historique).</li>
   <li>Fais la demande dès que possible après le voyage ; les délais varient selon le transporteur.</li>
   <li>TGV INOUI / Intercités : formulaire « Compensation en cas de retard » sur SNCF Connect ou SNCF Voyageurs, en ligne ou par courrier. OUIGO : aucune démarche, versement automatique ; sans nouvelles après 15 jours, contacte le service client.</li>
   <li>Frais supplémentaires (taxi, hôtel, repas) : joins les factures. Un formulaire européen standard de remboursement et d’indemnisation existe (lien ci-dessous).</li>
   <li>Si la demande est refusée, tu peux contester auprès du service client puis saisir la DGCCRF, qui contrôle le respect du règlement européen.</li></ol></details>
 </section>
 <section class="card"><h2>Liens officiels</h2><p style="line-height:1.9">
  <a href="https://www.sncf-connect.com/aide/retard-de-votre-train-et-remboursement" target="_blank" rel="noopener">SNCF Connect : retard et remboursement</a><br>
  <a href="https://www.sncf-voyageurs.com/fr/contactez-nous/demande-et-reclamation/" target="_blank" rel="noopener">SNCF Voyageurs : demande et réclamation (TGV, Intercités, OUIGO, TER)</a><br>
  <a href="https://www.sncf-voyageurs.com/fr/contactez-nous/en-cas-de-retard/tgv-inoui-intercites/" target="_blank" rel="noopener">SNCF Voyageurs : garantie G30</a><br>
  <a href="https://www.ter.sncf.com/occitanie/services-contacts/bulletin-retard" target="_blank" rel="noopener">Justificatif de retard ou de suppression (TER Occitanie)</a><br>
  <a href="https://mmt.vsct.fr/sites/default/files/swt/COCT/2026-12/Conditions%20G%C3%A9n%C3%A9rales%20de%20Vente%20et%20de%20Transport%20au%2001122026%20V3.pdf" target="_blank" rel="noopener">Conditions générales de vente et de transport Train liO (PDF)</a><br>
  <a href="https://www.ter.sncf.com/occitanie/services-contacts/contacts/information-reclamation" target="_blank" rel="noopener">Réclamation TER Occitanie</a><br>
  <a href="https://mmt.vsct.fr/sites/default/files/swt/COCT/2026-03/Re%CC%81seau%20ferroviaire%20Occitanie%20avr%202025%20-%2050x50cm_police%2031%20Nouveau%20logo.pdf" target="_blank" rel="noopener">Carte du réseau ferroviaire Occitanie</a><br>
  <a href="https://www.ter.sncf.com/occitanie/services-contacts/questions-reponses" target="_blank" rel="noopener">Questions-réponses Train liO</a><br>
  <a href="https://www.economie.gouv.fr/particuliers/voyager-et-se-deplacer/voyage-en-train-quels-sont-vos-droits-en-cas-dannulation-ou-de-retard" target="_blank" rel="noopener">Economie.gouv.fr : tes droits en train</a><br>
  <a href="https://europa.eu/youreurope/citizens/travel/passenger-rights/rail/index_fr.htm" target="_blank" rel="noopener">Europa : droits des passagers ferroviaires</a><br>
  <a href="https://europa.eu/youreurope/citizens/files/forms/reimbursement-compensation-railway/reimbursement-form_fr.pdf" target="_blank" rel="noopener">Formulaire européen de remboursement (PDF)</a></p>
  <p style="font-size:12px;color:var(--mut)">Informations relevées sur ces pages officielles le 21 décembre 2026 ; les barèmes et conditions peuvent changer. Contenu informatif : seules les conditions de ton transporteur et de ton tarif font foi.</p></section>
</div>
<p class="disc">Application indépendante, non affiliée à la SNCF. Données : Open Data SNCF (flux temps réel GTFS-RT, trains des ~60 prochaines minutes). Vitesse réelle uniquement via le GPS de ton téléphone ; sinon estimation d'après les horaires.</p>
</main>
<div id="toast"></div>
<script src="https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/tesseract.js@5.1.0/dist/tesseract.min.js"></script>
<script>
const $=s=>document.querySelector(s);
const _f=window.fetch.bind(window);window.fetch=async(...a)=>{const r=await _f(...a);if(r.status===401)location.href='/login';return r};
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const MOIS=['janvier','février','fevrier','mars','avril','mai','juin','juillet','août','aout','septembre','octobre','novembre','décembre','decembre'];
const COMPO={'TGV INOUI':'≈ 8 voitures par rame (jusqu’à 16 en double rame)','OUIGO':'≈ 8 voitures Duplex (jusqu’à 16 en double rame)','INTERCITES':'Composition variable (5 à 12 voitures)','TER':'Composition variable (1 à 3 éléments)','TGV':'≈ 8 voitures par rame (jusqu’à 16)'};
let map,line,trainM,meM,S=[],J={},prev=null,watchId=null,gpsOn=false,gpsSpeed=null,timer=null;

function toast(m){const t=$('#toast');t.textContent=m;t.style.display='block';setTimeout(()=>t.style.display='none',9000)}
function pushLive(m){J.live=(J.live||[]).concat({t:Date.now(),m}).slice(-4);renderLive();try{save()}catch(e){}}
function renderLive(){const l=J.live||[];$('#live').classList.toggle('hidden',!l.length);
 $('#live').innerHTML=l.slice().reverse().map((x,i)=>'<p'+(i?' style="opacity:.6"':'')+'><b>'+hm(x.t)+'</b> · '+x.m+'</p>').join('')}
function alertUser(m){pushLive(m);toast(m);try{navigator.vibrate&&navigator.vibrate([300,150,300])}catch(e){}
 try{if(Notification.permission==='granted')new Notification('Mon Voyage Train',{body:m})}catch(e){}
 try{const u=new SpeechSynthesisUtterance(m);u.lang='fr-FR';speechSynthesis.speak(u)}catch(e){}}

// ---------- Import du billet ----------
$('#file').onchange=async e=>{
 const f=e.target.files[0];if(!f)return;$('#ocr').textContent='Lecture du billet…';let txt='';
 try{
  if(f.type==='application/pdf'){
   pdfjsLib.GlobalWorkerOptions.workerSrc='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
   const pdf=await pdfjsLib.getDocument({data:await f.arrayBuffer()}).promise;
   for(let i=1;i<=pdf.numPages;i++){const p=await pdf.getPage(i);const c=await p.getTextContent();txt+=c.items.map(x=>x.str).join(' ')+'\n'}
   if(txt.trim().length<30){ // PDF scanné : OCR sur l'image de la page
    const p=await pdf.getPage(1),v=p.getViewport({scale:2}),cv=document.createElement('canvas');cv.width=v.width;cv.height=v.height;
    await p.render({canvasContext:cv.getContext('2d'),viewport:v}).promise;
    txt=(await Tesseract.recognize(cv,'fra')).data.text}
  }else{const r=await Tesseract.recognize(f,'fra');txt=r.data.text;lastOcr=r.data}
 }catch(err){$('#ocr').textContent='Lecture impossible, saisis le numéro à la main.';return}
 if(f.type!=='application/pdf'&&/voitures?/i.test(txt)&&/places?/i.test(txt)&&!/utilisable/i.test(txt)){compoStart(f,lastOcr);return}
 parse(txt);
};
function parse(t){
 const T=t.replace(/\s+/g,' ');
 let n=null,m=T.match(/train\s+(?:[lLiI1][iIlL1][oO0]\s*)?(?:n°\s*)?(\d{3,6})/i)||T.match(/(?:TGV\s*INOUI|INOUI|OUIGO|TER|INTERCIT[ÉE]S|TGV|EUROSTAR|ICE)\D{0,20}?(\d{3,6})/i);
 if(m)n=m[1];
 // Date : uniquement « Utilisable le … » ou la ligne d’itinéraire (jamais la date de naissance) ; sinon on garde la date du jour
 let d=null,dm=T.match(/utilisable\s+le\s+(\d{1,2})[\/.\-](\d{1,2})[\/.\-](\d{4})/i);
 if(dm)d=dm[3]+'-'+dm[2].padStart(2,'0')+'-'+dm[1].padStart(2,'0');
 else{dm=T.match(new RegExp('(?:lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche)\\s+(\\d{1,2})\\s+('+MOIS.join('|')+')\\s+(\\d{4})','i'));
  if(dm){const idx={janvier:1,'février':2,fevrier:2,mars:3,avril:4,mai:5,juin:6,juillet:7,'août':8,aout:8,septembre:9,octobre:10,novembre:11,'décembre':12,decembre:12}[dm[2].toLowerCase()];
   if(idx)d=dm[3]+'-'+String(idx).padStart(2,'0')+'-'+dm[1].padStart(2,'0')}}
 const v=T.match(/voiture\s*:?\s*(\d+)/i),p=T.match(/place\s*:?\s*(\d+)/i);
 const hh=[...T.matchAll(/(\d{1,2})h(\d{2})/g)].map(x=>x[1]+'h'+x[2]);
 let st=T.match(/\bDE\s*[:;.]?\s*([A-ZÀ-Ý][A-ZÀ-Ý' \-]{1,40}?)\s+[ÀA4]\s*[:;.]?\s*([A-ZÀ-Ý][A-ZÀ-Ý' \-]{1,40}?)(?=\s+(?:BILLET|TARIF|UTILISABLE|\d)|\s*$)/);
 if(!st){const L2=[...T.matchAll(/\d{1,2}h\d{2}\s+([A-ZÀ-Ý][A-ZÀ-Ý' \-]{1,35}?)(?=\s+[A-ZÀ-Ý][a-zà-ÿ]|\s+\d|\s*$)/g)].map(x=>x[1].split(/\s+(?:DRD|FIXE|PRODUCTION|TCN|REF|BILLET|CLASSE)\b/)[0].trim());if(L2.length>1)st=[0,L2[0],L2[L2.length-1]]}
 if(st){$('#gdep').value=st[1].trim();$('#garr').value=st[2].trim()}
 const all=[...new Set([...T.matchAll(/train\s+(?:[lLiI1][iIlL1][oO0]\s*)?(?:n°\s*)?(\d{3,6})/gi)].map(x=>x[1]))];
 if(!all.length&&n)all.push(n);
 if(all.length)$('#num').value=all.join(' + ');if(d)$('#date').value=d;if(v||p)$('#seat').value=(v?v[1]:'?')+' / '+(p?p[1]:'?');
 J.family=/\bZOU\b/i.test(T)?'zou':/\bli[oO0]\b|Occitanie/i.test(T)?'lio':/R[ée]gion\s*Sud|PACA|Provence/i.test(T)?'tersud':/INTERCIT/i.test(T)?'inter':'';
 J.ticketType=/TGV\s*INOUI/i.test(T)?'TGV INOUI':/OUIGO/i.test(T)?'OUIGO':/INTERCIT/i.test(T)?'INTERCITES':J.family==='lio'?'TER liO':(/\bTER\b|\bZOU\b/i.test(T)||J.family==='zou'||J.family==='tersud')?'TER':/TGV/i.test(T)?'TGV':'';
 $('#ocr').textContent=n?'Billet lu ✔ train '+all.join(' + ')+(hh.length>1?' · '+hh[0]+' → '+hh[1]:'')+(st?' · '+st[1].trim()+' ➜ '+st[2].trim():'')+' · suivi en cours de lancement (tu peux corriger les champs puis relancer).':'Numéro de train non trouvé : saisis-le à la main.';
 if(n&&typeof load==='function')setTimeout(load,500);
}

// ---------- Mon trajet (gare de montée / de descente) ----------
const nrm=s=>(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
const M={a:null,b:null},warned={};
function find(q,from){q=nrm(q);if(!q)return -1;for(let i=Math.max(0,from);i<S.length;i++){const n=nrm(S[i].name);if(n&&(n.includes(q)||q.includes(n)))return i}return -1}
function setMine(){const a=find($('#gdep').value,0),b=find($('#garr').value,a+1);M.a=a>=0?S[a].id:null;M.b=b>=0?S[b].id:null;
 if(($('#gdep').value&&a<0)||($('#garr').value&&b<0))toast('Gare saisie introuvable sur ce train : choisis-la dans « Mon trajet ».')}
function ix(){let a=S.findIndex(x=>x.id===M.a);if(a<0)a=0;let b=S.findIndex(x=>x.id===M.b);if(b<0||b<a)b=S.length-1;return{a,b}}
function fillSel(I){const o=S.map((s,i)=>'<option value="'+i+'">'+s.name+' · '+hm(s.arr)+'</option>').join('');
 $('#sdep').innerHTML=o;$('#sarr').innerHTML=o;$('#sdep').value=I.a;$('#sarr').value=I.b}

// ---------- Données train (flux temps réel Open Data) ----------
const gc=JSON.parse(localStorage.getItem('gares')||'{}');let retry=null,UP=Date.now(),wl=null;
async function gare(u){if(!u)return{};if(gc[u]&&gc[u].lat!=null)return gc[u];try{const r=await(await fetch('/api/gare?uic='+u)).json();if(r.name){gc[u]=r;localStorage.setItem('gares',JSON.stringify(gc))}return r}catch(e){return{}}}
async function fetchTrip(num){num=num||J.num;const r=await fetch('/api/train?num='+encodeURIComponent(num)+'&date='+J.date),j=await r.json();if(j.error)throw new Error(j.error);return(j.trips||[])[0]}
function build(t){J.canceled=!!t.canceled;J.mode=t.route||'';J.headsign=J.num;J.type=J.ticketType||t.kind||(nn(J.num).length>=5?'TER':'');J.compo=t.compo||null;
 S=t.stops.filter(s=>s.arr).map(s=>{const g=gc[s.uic]||{};return{id:s.id,skipped:s.skipped,uic:s.uic,name:g.name||('Gare '+(s.uic||'?')),lat:g.lat,lon:g.lon,arr:s.arr,dep:s.dep,bArr:s.arr-s.dArr*1000,bDep:s.dep-s.dDep*1000,dArr:Math.round(s.dArr/60),dDep:Math.round(s.dDep/60)}});autoType()}
async function stops(t){await Promise.all(t.stops.map(s=>gare(s.uic)))}
// correspondance avec le train suivant du billet
async function findConn(){J.cn=null;if(J.k>=J.nums.length-1)return;
 const nx=J.nums[J.k+1];let t2=null;try{t2=await fetchTrip(nx)}catch(e){}
 if(!t2){J.cn={miss:1,next:nx};return}
 const tr=S.find(x=>x.uic&&t2.stops.some(y=>y.uic===x.uic));if(!tr)return;
 const y=t2.stops.find(z=>z.uic===tr.uic);J.cn={next:nx,name:tr.name,id:tr.id,margin:Math.round((y.dep-tr.arr)/60000)}}
// perturbations signalées pour ce train (textes en français uniquement)
async function alerts(first){try{const j=await(await fetch('/api/alertes?num='+J.num)).json();const al=j.alertes||[];
 const d=al.map(a=>{const hd=a.effet||a.titre||'Perturbation signalée',sub=a.effet&&a.titre&&a.titre!==a.effet?' — '+a.titre:'';return(hd+sub+' · Motif : '+(a.cause||'non communiqué')).replace(/<[^>]*>/g,'')});
 if(!first)d.filter(x=>!(J.dis||[]).includes(x)).forEach(x=>alertUser('Perturbation : '+x));J.dis=d;J.alerts=al}catch(e){}}
function save(){try{localStorage.setItem('last',JSON.stringify({S,J,M,ts:Date.now()}))}catch(e){}try{upHist()}catch(e){}}
async function awake(){try{if('wakeLock' in navigator)wl=await navigator.wakeLock.request('screen')}catch(e){}}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&S.length)awake()});
function start(){UP=Date.now();$('#trip').classList.remove('hidden');draw();if(timer)clearInterval(timer);timer=setInterval(refresh,60000);if(!window._tk)window._tk=setInterval(tick,1000);loadCompo().then(()=>draw(true));awake();save()}
async function load(){
 const date=$('#date').value;$('#err').textContent='';clearTimeout(retry);
 const nums=$('#num').value.split(/[^0-9]+/).filter(x=>x.length>=3);
 if(!nums.length||!date){$('#err').textContent='Renseigne le numéro et la date.';return}
 J={...J,nums,date,dis:[],live:[]};
 try{let t=null;for(let k=0;k<nums.length&&!t;k++){J.k=k;J.num=nums[k];t=await fetchTrip()}
  if(!t){$('#err').textContent='Train pas encore dans le flux (il apparaît environ 1 h avant son passage). Nouvel essai chaque minute…';retry=setTimeout(load,60000);return}
  await stops(t);build(t);
  if(!S.length){if(J.canceled)cancelNoStops(date);else $('#err').textContent='Aucun arrêt exploitable pour ce train.';return}
  M.a=null;M.b=null;setMine();await findConn();if(J.cn&&J.cn.id&&!M.b)M.b=J.cn.id;
  await alerts(true);start();
 }catch(e){$('#err').textContent='Erreur : '+e.message}
}
async function refresh(){try{
 const n=Date.now();
 if(S.length&&n>S[ix().b].arr+90000&&J.k<J.nums.length-1){ // trajet du 1er train fini : on passe au suivant
  J.k++;J.num=J.nums[J.k];M.a=null;M.b=null;const t=await fetchTrip();
  if(t){await stops(t);build(t);await findConn();if(J.cn&&J.cn.id)M.b=J.cn.id;await alerts(true);UP=Date.now();
   alertUser('Train suivant : '+J.num+', '+S[0].name+' vers '+S[S.length-1].name+'.');await loadCompo();draw(true);save()}
  return}
 const old=S,t=await fetchTrip();if(!t)return;await stops(t);build(t);if(!S.length)return;UP=Date.now();
 const L=S[ix().b],oL=old.find(x=>x.id===L.id);
 if(oL&&L.dArr!==oL.dArr){alertUser(L.dArr>0?'Retard de '+L.dArr+' min annoncé à '+L.name+'.':oL.dArr>0?'Le retard est résorbé, arrivée à l’heure à '+L.name+'.':'Arrivée à '+L.name+' avancée.')}
 const nx=nextIdx(),o=nx>=0?old.find(x=>x.id===S[nx].id):null;
 if(o&&S[nx].dArr!==o.dArr&&S[nx].dArr>0)alertUser('Prochain arrêt '+S[nx].name+' : retard de '+S[nx].dArr+' min.');
 {const c=cat(J.type),d=L.dArr,m=short(c,d,!!J.canceled),k='r'+(J.canceled?'c':pctOf(c,d)+(d>=60?'b':d>=30?'t':''));if(m&&!warned[k]){warned[k]=1;alertUser(m)}}
 await findConn();
 if(J.cn&&J.cn.margin!=null){const m=J.cn.margin,k='c'+(m<=0?0:m<4?m:9);
  if(m<4&&!warned[k]){warned[k]=1;alertUser(m<=0?'Correspondance menacée à '+J.cn.name+' : ton train arrive après le départ du train '+J.cn.next+'.':'Correspondance serrée à '+J.cn.name+' : '+m+' min avant le train '+J.cn.next+'.')}}
 await alerts(false);draw(true);save()}catch(e){}}

// ---------- Droits voyageur, historique, navigation ----------
const LK={just:'https://www.ter.sncf.com/occitanie/services-contacts/bulletin-retard',rec:'https://www.ter.sncf.com/occitanie/services-contacts/contacts/information-reclamation',qr:'https://www.ter.sncf.com/occitanie/services-contacts/questions-reponses',sv:'https://www.sncf-voyageurs.com/fr/contactez-nous/demande-et-reclamation/',g30:'https://www.sncf-voyageurs.com/fr/contactez-nous/en-cas-de-retard/tgv-inoui-intercites/'};
const btn=(u,t,alt)=>'<a class="btn'+(alt?' alt':'')+'" href="'+u+'" target="_blank" rel="noopener">'+t+'</a>';
const GUIDE={
 jour:{t:'🚨 Mon train liO est supprimé ou en retard',s:[
  'Garde ton billet. Il est valable <b>toute la journée sur tous les trains et cars liO du même trajet</b> : prends le prochain train ou car, sans racheter de billet.',
  'Si tu hésites, demande à un agent en gare ou au contrôleur quel est le prochain train ou car, ou regarde <b>liO Trafic</b> sur le site TER Occitanie.',
  'Note l’heure à laquelle tu arrives vraiment (l’appli l’enregistre dans l’onglet Historique) et fais une capture d’écran du retard.',
  'Demande ton <b>justificatif de retard ou de suppression</b> avec le bouton ci-dessous. Il prouve le retard auprès de ton employeur, de ton école, ou pour une réclamation.',
  'Si tu veux déposer une réclamation, ouvre le guide « Réclamer après le voyage ».'],
  l:[btn(LK.just,'📄 Demander mon justificatif de retard')],
  n:'À savoir : en Train liO, la compensation automatique pour retard ou suppression (comme la garantie G30 des TGV) n’existe pas. Ta demande est une réclamation, et rien n’assure qu’elle aboutisse.'},
 annul:{t:'❌ Annuler mon billet avant le voyage',s:[
  'Regarde ton tarif : les billets AvantagiO’ 1 €, AvantagiO’ Futé et EvasiO’ Culture ne sont <b>ni échangeables ni remboursables</b>.',
  'Fais ta demande <b>au plus tard la veille du départ</b>. Le jour du voyage et après, le billet n’est plus remboursable.',
  'Va là où tu as acheté. <b>Site liO Train</b> : ton compte client ou « mes commandes » (garde la référence de commande et le nom), remboursement sur ta carte bancaire. <b>Guichet ou distributeur régional</b> : au guichet de la gare. <b>Par téléphone</b> : formulaire en ligne avec le scan du billet, la preuve d’achat et un RIB. <b>Agence de voyage agréée</b> : contacte directement l’agence.',
  'Payé en partie ou en totalité avec un bon d’achat ? Contacte Contact liO Train Occitanie, qui rembourse en bon d’achat.'],
  l:[btn(LK.qr,'❓ Questions-réponses liO')]},
 recl:{t:'✉️ Réclamer après le voyage (Train liO)',s:[
  'Prépare tes pièces : <b>ton billet</b> (PDF), ta <b>preuve d’achat</b>, la date, l’heure et le numéro du train, ton heure d’arrivée réelle et ton justificatif de retard. <b>Un dossier incomplet n’est pas étudié.</b>',
  'Ouvre la page « Demande d’information et réclamation » avec le premier bouton ci-dessous.',
  'Descends jusqu’à « Votre demande concerne un voyage effectué », puis choisis <b>« En Train liO (hors FAIRTIQ) »</b>, ligne « Vous souhaitez déposer une réclamation concernant un retard ou une suppression ».',
  'Remplis le formulaire, joins tes pièces et envoie. Garde l’accusé de réception.',
  'Payé avec l’appli <b>Fairtiq</b> (formules +=0, +=Flex, +=-) ? Choisis plutôt la rubrique « En Train liO avec FAIRTIQ » sur la même page. Acheté via une agence de voyage agréée ? Contacte directement cette agence.'],
  l:[btn(LK.rec,'✉️ Ouvrir la page de réclamation TER Occitanie'),btn(LK.just,'📄 Justificatif de retard',1)],
  n:'Le formulaire s’affiche sur le site et je n’ai pas pu en lire le détail : suis les champs qu’il te demande.'},
 autre:{t:'🚄 J’ai pris un TGV, Intercités, OUIGO ou un TER (seul ou avec une correspondance liO)',s:[
  'La page TER Occitanie renvoie ces voyages vers le site <b>SNCF Voyageurs</b>.',
  'Ouvre la page « Demande et réclamation » de SNCF Voyageurs avec le premier bouton ci-dessous et choisis ton type de train.',
  '<b>TGV INOUI ou Intercités</b> : si tu arrives à ta destination finale avec 30 min de retard ou plus, la garantie G30 donne 25 %, 50 % ou 75 % du billet. Demande en ligne ou par courrier (bouton G30).',
  '<b>OUIGO</b> : rien à demander, le versement est automatique dès 60 min de retard ; sans nouvelles 15 jours après le voyage, contacte le service client OUIGO.',
  'Garde ton billet et ta preuve d’achat.'],
  l:[btn(LK.sv,'🚄 SNCF Voyageurs : demande et réclamation'),btn(LK.g30,'💶 Garantie G30',1)],
  n:'Cette page se charge dynamiquement et je n’ai pas pu en lire le détail : suis les choix qu’elle te propose.'}};
function guide(k){const g=GUIDE[k];if(!g)return;
 $('#gsteps').innerHTML='<h3>'+g.t+'</h3><ol>'+g.s.map(x=>'<li>'+x+'</li>').join('')+'</ol><p>'+g.l.join('')+'</p>'+(g.n?'<p class="note">'+g.n+'</p>':'');
 document.querySelectorAll('#gpick button').forEach(b=>b.classList.toggle('on',b.dataset.g===k))}
function cat(t){t=(t||'').toUpperCase();return/OUIGO/.test(t)?'ouigo':/INOUI|INTERCIT|^TGV/.test(t)?'tgv':/LI[O0]/.test(t)?'lio':/TER|R[ÉE]GION/.test(t)?'ter':'autre'}
function pctOf(c,d){return c==='tgv'?(d>=180?75:d>=120?50:d>=30?25:0):c==='ouigo'?(d>=120?50:d>=60?25:0):c==='lio'?0:(d>=120?50:d>=60?25:0)}
const NOMS={tgv:'TGV INOUI / Intercités',ouigo:'OUIGO',lio:'TER liO (Occitanie)',ter:'TER ou autre train',autre:'Type non détecté'};
function regle(c){return c==='tgv'?'Garantie G30 : 25 % dès 30 min, 50 % dès 2 h, 75 % dès 3 h de retard à l’arrivée.':c==='ouigo'?'OUIGO : 25 % dès 1 h, 50 % dès 2 h de retard à l’arrivée, en bons d’achat.':c==='lio'?'Train liO : aucune compensation pour un simple retard ; remboursement possible uniquement en cas de suppression.':'Droit européen : 25 % dès 60 min, 50 % dès 2 h de retard à l’arrivée.'}
function short(c,d,can){if(can)return c==='lio'?'Train supprimé : demande le remboursement de ton billet (voir « Mes droits »).':'Train supprimé : remboursement intégral ou réacheminement gratuit possibles (voir « Mes droits »).';
 const p=pctOf(c,d);
 if(p)return(c==='tgv'?'Garantie G30 : ':c==='ouigo'?'OUIGO : ':'Droit européen : ')+'retard de '+d+' min, soit environ '+p+' % du prix du billet'+(c==='ouigo'?' en bons d’achat':'')+(c==='tgv'?'. Active la garantie dans « Mes droits ».':'.');
 if(c==='lio'&&d>=30)return'Retard de '+d+' min : aucune compensation en Train liO pour un simple retard. Demande un justificatif de retard.';
 return''}
function droitsHtml(c,d,can,compact){const it=[],p=pctOf(c,d);
 const head='<div style="background:var(--bg);border-radius:10px;padding:9px 11px;font-size:14px;line-height:1.55"><b>Type de train :</b> '+NOMS[c]+(c==='autre'?' <i>(droit européen appliqué par défaut)</i>':'')+'<br><b>Règle appliquée :</b> '+regle(c)+'<br><b>Taux estimé :</b> '+(can?'voir ci-dessous':p?'<b>'+p+' %</b> du prix du billet':'0 % (seuil pas atteint)')+'</div>';
 if(can){
  if(c==='lio'){it.push('<b>Train supprimé</b> : demande le <b>remboursement de ton billet</b> par une réclamation. La page officielle TER Occitanie ne garantit aucune compensation.');
   it.push('Ton billet liO est valable <b>toute la journée sur tous les trains et cars du trajet</b> : prends le prochain train ou car.');
   it.push(btn(LK.just,'📄 Mon justificatif de suppression')+btn(LK.rec,'✉️ Ma réclamation',1))}
  else{it.push('<b>Train supprimé</b> : tu choisis entre le <b>remboursement intégral</b> de ton billet et un <b>réacheminement gratuit</b> vers ta destination (au plus tôt, ou plus tard à ta convenance).');
   it.push('Assistance gratuite : repas et boissons en quantité raisonnable, hébergement et transport si une nuit est nécessaire (quand c’est possible).');
   it.push('Si rien ne t’est proposé dans les <b>100 min</b> après l’heure de départ du train supprimé, tu peux t’organiser seul (autre train, car, taxi) et demander le remboursement des frais appropriés.')}}
 else if(c==='tgv'){if(d>=30)it.push('Retard de <b>'+d+' min</b> : tu peux <b>activer la garantie G30</b>. Elle se demande sur le site officiel de la SNCF, en ligne ou par courrier.<br>'+btn(LK.g30,'💶 Activer la garantie G30'));else if(d>0)it.push('Pas encore de compensation : la garantie G30 démarre à <b>30 min</b> de retard à l’arrivée.')}
 else if(c==='ouigo'){if(p)it.push('Retard de <b>'+d+' min</b> : compensation en <b>bons d’achat</b>, versée automatiquement ; sans nouvelles 15 jours après le voyage, contacte le service client OUIGO.');else if(d>0)it.push('Pas encore de compensation : OUIGO démarre à <b>60 min</b> de retard.')}
 else if(c==='lio'){if(d>=30)it.push('Retard de <b>'+d+' min</b> : <b>aucune compensation</b> pour un simple retard en Train liO. Demande un <b>justificatif de retard</b>.<br>'+btn(LK.just,'📄 Mon justificatif de retard')+btn(LK.rec,'✉️ Ma réclamation',1));else if(d>0)it.push('Retard de '+d+' min : rien à demander à ce stade.')}
 else{if(d>=60)it.push('Retard de <b>'+d+' min</b> : tu peux demander le <b>remboursement</b> (si le voyage ne sert plus) ou un <b>réacheminement</b>, avec repas et boissons quand c’est possible. La compensation de <b>'+p+' %</b> se demande au transporteur.');else if(d>0)it.push('Pas encore de compensation : le droit européen démarre à <b>60 min</b> de retard.')}
 if(!it.length)it.push('Aucun retard : rien à réclamer pour l’instant.');
 return head+'<ul style="margin:8px 0 0;padding-left:18px">'+(compact?it.slice(0,2):it).map(x=>'<li style="margin:6px 0">'+x+'</li>').join('')+'</ul>'}
function rightsCard(L){const c=cat(J.type),d=L.dArr,can=!!J.canceled,on=can||d>=30;$('#rights').classList.toggle('hidden',!on);if(on){$('#rightsB').innerHTML=droitsHtml(c,d,can,true);$('#rtype').value=c==='autre'?'':c}}

function simu(){$('#rb').innerHTML=droitsHtml($('#rt').value,+$('#rd').value||0,$('#rc').checked)}
// historique (enregistré dans le navigateur de l'appareil)
function histGet(){try{return JSON.parse(localStorage.getItem('hist')||'[]')}catch(e){return[]}}
function histSet(h){try{localStorage.setItem('hist',JSON.stringify(h.slice(0,200)))}catch(e){}}
let hcloud=null,hsent={};
function histPut(r){const h=histGet(),i=h.findIndex(x=>x.id===r.id);let m;if(i>=0){m=h[i]={...h[i],...r,max:Math.max(h[i].max||0,r.delay||0)}}else{m={...r,max:r.delay||0};h.unshift(m)}histSet(h);cloudPut(m)}
function cloudPut(r){if(hcloud===false)return;const sig=[r.delay,r.canceled,r.arrReal,r.from,r.to].join('|');if(hsent[r.id]===sig)return;hsent[r.id]=sig;
 fetch('/api/hist',{method:'PUT',headers:{'content-type':'application/json'},body:JSON.stringify(r)}).then(x=>{if(!x.ok){delete hsent[r.id];if(x.status===503)hcloud=false}}).catch(()=>{delete hsent[r.id]})}
async function syncHist(){try{const r=await fetch('/api/hist');if(r.status===503){hcloud=false;if(!$('#v-historique').classList.contains('hidden'))renderHist();return}if(!r.ok)return;hcloud=true;
 const del=JSON.parse(localStorage.getItem('hdel')||'[]');
 if(del.length){for(const id of del)await fetch('/api/hist?id='+encodeURIComponent(id),{method:'DELETE'});localStorage.removeItem('hdel');return syncHist()}
 const c=(await r.json()).hist||[],m={},up=[];for(const x of c)m[x.id]=x;
 for(const x of histGet()){const y=m[x.id];if(!y||(x.ts||0)>(y.ts||0)){m[x.id]=x;up.push(x)}}
 if(up.length)await fetch('/api/hist',{method:'PUT',headers:{'content-type':'application/json'},body:JSON.stringify(up)});
 histSet(Object.values(m).sort((a,b)=>(b.date||'').localeCompare(a.date||'')||(b.ts||0)-(a.ts||0)));
 if(!$('#v-historique').classList.contains('hidden'))renderHist()}catch(e){}}
async function histDel(ids,all){histSet(all?[]:histGet().filter(x=>!ids.includes(x.id)));
 try{const rs=all?[await fetch('/api/hist?all=1',{method:'DELETE'})]:await Promise.all(ids.map(id=>fetch('/api/hist?id='+encodeURIComponent(id),{method:'DELETE'})));if(rs.some(x=>!x.ok&&x.status!==503))throw 0}
 catch(e){localStorage.setItem('hdel',JSON.stringify(JSON.parse(localStorage.getItem('hdel')||'[]').concat(ids)))}}
function upHist(){if(!S.length||!J.num)return;const I=ix(),F=S[I.a],L=S[I.b];let dist=0;for(let i=I.a+1;i<=I.b;i++){const d=km(S[i-1],S[i]);if(d==d)dist+=d}
 histPut({id:J.date+'|'+J.num,date:J.date,num:J.num,type:J.type||'',from:F.name,to:L.name,dep:F.bDep,arr:L.bArr,arrReal:L.arr,delay:L.dArr,canceled:!!J.canceled,dist:Math.round(dist),ts:Date.now()})}
function cancelNoStops(date){$('#err').textContent='Ce train est signalé comme SUPPRIMÉ. Consulte l’onglet « Mes droits ».';
 histPut({id:date+'|'+J.num,date,num:J.num,type:J.type||J.ticketType||'',from:$('#gdep').value,to:$('#garr').value,canceled:true,delay:0,ts:Date.now()});
 alertUser(short(cat(J.ticketType),0,true));$('#rc').checked=true;if(J.ticketType&&cat(J.ticketType)!=='autre')$('#rt').value=cat(J.ticketType);show('droits')}
function renderHist(){const h=histGet(),el=$('#v-historique'),dn=h.filter(x=>!x.canceled),tk=h.reduce((a,x)=>a+(x.dist||0),0),late=dn.filter(x=>(x.delay||0)>=5).length;
 let o='<section class="card"><h2>🕘 Mes voyages</h2>';
 if(!h.length)o+='<p>Aucun voyage enregistré pour l’instant. Chaque train suivi est ajouté ici automatiquement.</p>';
 else o+='<div class="grid"><div class="kv"><small>Voyages</small><b>'+h.length+'</b></div><div class="kv"><small>Distance suivie</small><b>'+tk+' km</b></div><div class="kv"><small>À l’heure (moins de 5 min)</small><b>'+(dn.length?Math.round(100*(dn.length-late)/dn.length):0)+' %</b></div><div class="kv"><small>Retards / suppressions</small><b>'+late+' / '+(h.length-dn.length)+'</b></div></div>';
 o+='</section>';
 o+=h.map(x=>{const d=x.delay||0,b=x.canceled?'<span class="badge bad">Supprimé</span>':(x.arrReal&&x.arrReal>Date.now())?'<span class="badge grey">En cours</span>':d>=5?'<span class="badge '+(d>=30?'bad':'warn')+'">+'+d+' min</span>':'<span class="badge ok">À l’heure</span>';
  const g=short(cat(x.type),d,x.canceled),dt=new Date(x.date+'T12:00:00').toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long',year:'numeric'});
  return'<div class="card"><div style="display:flex;justify-content:space-between;gap:8px"><b>'+dt+'</b>'+b+'</div><div style="font-size:18px;font-weight:700;margin:4px 0">'+esc(x.from||'?')+' ➜ '+esc(x.to||'?')+'</div><small style="color:var(--mut)">Train '+esc(x.num)+(x.type?' · '+esc(x.type):'')+(x.dep?' · prévu '+hm(x.dep)+' → '+hm(x.arr):'')+(d>0&&x.arrReal?' · arrivée réelle '+hm(x.arrReal):'')+(x.dist?' · '+x.dist+' km':'')+((x.max||0)>d?' · retard max '+x.max+' min':'')+'</small>'+(g?'<p style="margin:6px 0;color:var(--warn);font-weight:600">'+g+'</p>':'')+'<p style="margin:8px 0 0">'+(g&&cat(x.type)==='lio'?'<button data-rec="1">Faire ma réclamation</button> ':'')+'<button class="alt" data-del="'+esc(x.id)+'">Supprimer</button></p></div>'}).join('');
 if(h.length)o+='<p><button class="alt" id="hclr">Tout effacer</button></p>';
 o+='<p class="disc">'+(hcloud===false?'⚠️ Le stockage Cloudflare (TRAIN_KV) n’est pas configuré : l’historique reste uniquement sur cet appareil.':'Historique enregistré dans ton espace Cloudflare, synchronisé entre tes appareils.')+'</p>';
 el.innerHTML=o}
function show(v){for(const x of['suivi','historique','droits'])$('#v-'+x).classList.toggle('hidden',x!==v);
 document.querySelectorAll('#nav button').forEach(b=>b.classList.toggle('on',b.dataset.v===v));
 if(v==='historique'){renderHist();syncHist()}
 if(v==='droits'){if(S.length){const c=cat(J.type);if(c!=='autre')$('#rt').value=c;$('#rd').value=Math.max(0,S[ix().b].dArr);$('#rc').checked=!!J.canceled}simu();guide(S.length&&(J.canceled||S[ix().b].dArr>=15)?'jour':'recl')}
 if(v==='suivi'&&map)setTimeout(()=>map.invalidateSize(),60);
 try{history.replaceState(null,'','#'+v)}catch(e){}window.scrollTo(0,0)}

// ---------- Composition du train (depuis une capture de l'appli SNCF) ----------
let lastOcr=null,C0=null;
const SV={prises:['🔌','Prises électriques'],velos:['🚲','Emplacements vélos'],clim:['❄️','Climatisation'],wifi:['📶','Wi-Fi'],pmr:['♿','Accessibilité PMR']};
const nn=s=>String(s==null?'':s).replace(/\D/g,'').replace(/^0+/,'');
function parseCompo(d){const T=(d.text||'').replace(/\s+/g,' '),c={services:[],stops:[]};
 const L=(d.lines||[]).filter(l=>l.text&&l.bbox).map(l=>({t:l.text.trim(),x0:l.bbox.x0,x1:l.bbox.x1,y0:l.bbox.y0,y1:l.bbox.y1}));
 let m=T.match(/Train\s+(?:[lLiI1][iIlL1][oO0]\s+)?(\d{3,7})/i);c.num=m?m[1]:'';
 m=T.match(/Train\s+(court|moyen|long)/i);c.gabarit=m?'Train '+m[1].toLowerCase():'';
 m=T.match(/(\d+)\s*(?:trains?|rames?)\s*\W{0,3}([A-Za-z][A-Za-z0-9 \-]{1,20}?)\W{0,3}\s*[-–—]\s*(\d+)\s*voitures?\s*[-–—]?\s*(\d+)\s*places?/i);
 if(m){c.rames=+m[1];c.materiel=m[2].trim();c.cars=+m[3];c.places=+m[4]}
 else{m=T.match(/(\d+)\s*voitures?/i);if(m)c.cars=+m[1];m=T.match(/(\d+)\s*places?/i);if(m)c.places=+m[1];m=T.match(/(\d+)\s*(?:trains?|rames?)/i);if(m)c.rames=+m[1]}
 m=T.match(/Destination\s+(.+?)\s+Op[ée]r[ée]/i)||T.match(/Destination\s+(.+?)(?:\s+\d{1,2}[:h]\d{2}|$)/i);c.dest=m?m[1].trim():'';
 m=T.match(/Op[ée]r[ée] par\s+(.+?)\s*(?:[—–-]\s*\d+)?(?=\s+\d{1,2}[:h]\d{2}|$)/i);c.op=m?m[1].trim():'';
 const dl=L.find(l=>/^Destination/i.test(l.t)),minY=Math.max(dl?dl.y1:0,150),rows=[];
 for(const l of L){if(l.y0<minY)continue;const q=l.t.match(/^(\d{1,2})[:h.](\d{2})(?:\s+(.+))?$/);if(q)rows.push({t:q[1].padStart(2,'0')+':'+q[2],name:q[3]||'',y0:l.y0,xs:q[3]?l.x0:l.x1})}
 rows.sort((a,b)=>a.y0-b.y0);
 rows.forEach((r,i)=>{const lim=rows[i+1]?rows[i+1].y0-15:Infinity;
  for(const l of L){if(l.y0<r.y0-30||l.y0>=lim||l.x0<r.xs||/^\d{1,2}[:h.]\d{2}/.test(l.t))continue;
   const v=l.t.match(/^Voie\s*([A-Za-z0-9]+)/i),a=l.t.match(/(\d+)\s*min\.?\s*d.?arr[êe]t/i);
   if(v)r.voie=v[1];else if(a)r.arret=a[1];else if(!r.name)r.name=l.t.replace(/[|_]+/g,' ').trim()}});
 c.stops=rows.filter(r=>r.name).map(r=>({t:r.t,name:r.name,voie:r.voie||'',arret:r.arret||''}));
 return c}
// photo du train : zone entre « Train moyen » et « Services à bord », recadrée au plus juste
async function cropPhoto(f,lines){const img=await createImageBitmap(f),W=img.width,H=img.height,L=lines||[];
 const tm=L.find(l=>/Train\s+(court|moyen|long)/i.test(l.text)),sv=L.find(l=>/Services\s+[àa]\s+bord/i.test(l.text));
 let y0=tm?tm.bbox.y1+12:Math.round(H*.18),y1=sv?sv.bbox.y0-100:Math.round(H*.30);if(y1-y0<60){y0=Math.round(H*.18);y1=Math.round(H*.30)}
 const x0=Math.round(W*.06),cw=Math.round(W*.88),ch=y1-y0,cv=document.createElement('canvas');cv.width=cw;cv.height=ch;
 const g=cv.getContext('2d');g.drawImage(img,x0,y0,cw,ch,0,0,cw,ch);const d=g.getImageData(0,0,cw,ch).data;
 const px=(x,y)=>{const i=(y*cw+x)*4;return[d[i],d[i+1],d[i+2]]},top=px(cw>>1,3),bot=px(cw>>1,ch-3);
 const near=(p,b)=>Math.abs(p[0]-b[0])+Math.abs(p[1]-b[1])+Math.abs(p[2]-b[2])<60;
 let minX=cw,maxX=0,minY=ch,maxY=0,cx0=cw;
 for(let y=0;y<ch;y++)for(let x=0;x<cw;x++){const p=px(x,y);if(p[2]>200&&p[1]>170&&p[0]<150){if(x<cx0)cx0=x;continue}
  if(near(p,top)||near(p,bot))continue;if(x<minX)minX=x;if(x>maxX)maxX=x;if(y<minY)minY=y;if(y>maxY)maxY=y}
 if(maxX<=minX||maxY<=minY)return null;if(cx0>cw*.8)maxX=Math.min(maxX,cx0-6);
 minX=Math.max(0,minX-8);minY=Math.max(0,minY-8);maxX=Math.min(cw,maxX+8);maxY=Math.min(ch,maxY+8);
 const w=maxX-minX,h=maxY-minY,sc=Math.min(1,700/w),o=document.createElement('canvas');o.width=Math.round(w*sc);o.height=Math.round(h*sc);
 o.getContext('2d').drawImage(cv,minX,minY,w,h,0,0,o.width,o.height);return o.toDataURL('image/jpeg',.85)}
// schéma recréé : voitures numérotées, nez aux deux extrémités de la composition
function trainSvg(rames,cars,k){rames=Math.max(1,rames||1);const per=[];let rest=cars;for(let r=0;r<rames;r++){const n=Math.ceil(rest/(rames-r));per.push(n);rest-=n}
 const col={lio:['#d4002a','#ffd200'],ouigo:['#e6007e','#fff'],tgv:['#1f3a6b','#c8102e']}[k]||['#6b778c','#ffd200'];
 const cw=62,h=38,y=4,gap=3,rg=12,W=cars*(cw+gap)+(rames-1)*rg+12;let x=6,n=0,o='';
 per.forEach((q,ri)=>{for(let i=0;i<q;i++){n++;const f=ri===0&&i===0,l=ri===rames-1&&i===q-1,b=y+h-8;
  const body=f?'M'+x+' '+b+' L'+x+' '+(y+16)+' L'+(x+20)+' '+y+' L'+(x+cw)+' '+y+' L'+(x+cw)+' '+b+' Z':l?'M'+x+' '+y+' L'+(x+cw-20)+' '+y+' L'+(x+cw)+' '+(y+16)+' L'+(x+cw)+' '+b+' L'+x+' '+b+' Z':'M'+x+' '+y+' L'+(x+cw)+' '+y+' L'+(x+cw)+' '+b+' L'+x+' '+b+' Z';
  o+='<path d="'+body+'" fill="'+col[0]+'"/><rect x="'+x+'" y="'+b+'" width="'+cw+'" height="8" fill="#8a8f9a"/>'
   +'<rect x="'+(x+(f?26:8))+'" y="'+(y+8)+'" width="12" height="12" rx="2" fill="#243246"/><rect x="'+(x+cw-(l?34:20))+'" y="'+(y+8)+'" width="12" height="12" rx="2" fill="#243246"/>'
   +'<rect x="'+(x+cw/2-6)+'" y="'+(y+6)+'" width="12" height="'+(h-14)+'" rx="2" fill="'+col[1]+'"/>'
   +'<circle cx="'+(x+12)+'" cy="'+(y+h)+'" r="5" fill="#2b2f36"/><circle cx="'+(x+cw-12)+'" cy="'+(y+h)+'" r="5" fill="#2b2f36"/>'
   +'<text x="'+(x+cw/2)+'" y="'+(y+h+20)+'" font-size="11" text-anchor="middle" fill="#6b778c">'+n+'</text>';x+=cw+gap}x+=rg-gap});
 return'<svg viewBox="0 0 '+W+' '+(h+28)+'" width="'+W+'" height="'+(h+28)+'" role="img" aria-label="Schéma du train">'+o+'</svg>'}
const IMG={lio:'Train liO',lio2:'Train liO (autre livrée)',zou:'ZOU ! Région Sud',tersud:'TER Région Sud',inter:'Intercités'},IMGORD=['lio','lio2','zou','tersud','inter'];
const IMGTYPE={lio:'TER liO',lio2:'TER liO',zou:'TER',tersud:'TER',inter:'INTERCITES'};
// région d'un TER : chaque gare est rattachée au point de repère le plus proche (Occitanie ou Provence-Alpes-Côte d'Azur), vote à la majorité
const REGREF={occ:[[43.60,1.45],[44.0,1.35],[43.93,2.14],[43.6,2.24],[43.21,2.35],[43.18,3.0],[42.70,2.88],[43.34,3.21],[43.31,3.47],[43.40,3.70],[43.60,3.88],[43.83,4.36],[44.13,4.08],[43.68,4.13],[43.23,0.07],[43.10,-0.05],[43.65,0.59],[44.45,1.44],[44.35,2.57],[44.10,3.08],[44.52,3.5],[42.96,1.6],[42.46,1.78],[42.44,3.17],[44.61,2.03],[43.11,0.72],[43.32,1.95],[43.2,2.76],[42.59,2.36],[43.81,4.64],[44.26,4.65]],
 paca:[[43.30,5.38],[43.52,5.44],[43.68,4.63],[43.94,4.79],[43.58,5.0],[43.8,4.66],[43.13,5.93],[43.12,6.13],[43.70,7.26],[43.55,7.02],[43.58,7.12],[43.78,7.5],[43.47,6.48],[43.42,6.77],[44.56,6.08],[44.09,6.23],[44.9,6.64],[44.14,4.81],[43.83,5.04],[43.83,5.78],[44.19,5.94],[43.29,5.57],[43.17,5.6],[43.4,5.05]]};
function regionOf(st){const v={occ:0,paca:0};
 for(const s of st){if(typeof s.lat!=='number'||typeof s.lon!=='number')continue;let bk='',bd=1.1;
  for(const k in REGREF)for(const r of REGREF[k]){const d=Math.hypot(s.lat-r[0],(s.lon-r[1])*0.73);if(d<bd){bd=d;bk=k}}
  if(bk)v[bk]++}
 return v.occ>v.paca?'occ':v.paca>v.occ?'paca':''}
function autoType(){J.region=regionOf(S);if(!J.ticketType&&/^TER$/i.test(J.type)&&J.region==='occ')J.type='TER liO'}
// image : choix manuel, sinon billet, sinon type et région détectés d'après le numéro ; vide si aucune illustration ne correspond
function imgKey(){if(J.imgKey&&IMG[J.imgKey])return J.imgKey;const f=J.family||'',t=(J.type||'').toUpperCase();
 if(f==='lio'||cat(J.type)==='lio')return'lio';if(f==='zou')return'zou';if(f==='tersud')return'tersud';if(f==='inter'||/INTERCIT/.test(t))return'inter';
 if(/^TER$/.test(t)&&J.region==='paca')return'zou';return''}
function applyImg(k){J.imgKey=k;J.ticketType=IMGTYPE[k];J.type=J.ticketType;save();draw(true)}
function picHtml(c){const k=imgKey();
 if(c&&c.img)return'<div style="margin-bottom:8px"><img src="'+c.img+'" alt="Photo du train" style="width:min(100%,220px);border-radius:10px;background:#0f1426"><p style="margin:2px 0;font-size:12px;color:var(--mut)">Photo issue de ta capture</p></div>';
 if(!k)return'<p style="margin:0 0 10px;font-size:12px;color:var(--mut)">Type de train non reconnu. <select id="cpick" style="width:auto;padding:4px"><option value="">Choisir…</option><option value="lio">Train liO</option><option value="zou">ZOU ! Région Sud</option><option value="tersud">TER Région Sud</option><option value="inter">Intercités</option><option value="tgv">TGV INOUI</option><option value="ouigo">OUIGO</option></select></p>';
 return'<div style="display:flex;align-items:center;gap:10px;margin-bottom:10px"><img src="/img/'+k+'.webp" alt="'+esc(IMG[k])+'" style="width:130px;height:auto;flex:none"><div style="font-size:12px;color:var(--mut);line-height:1.5"><b style="color:var(--navy);font-size:13px">'+esc(IMG[k])+'</b><br>'+(J.imgKey?'choisi par toi':J.family?'reconnu d’après le billet':'reconnu d’après le numéro')+'<br><button class="alt" id="cimg" style="padding:4px 10px;font-size:12px;margin-top:3px">Changer</button></div></div>'}
function compoHtml(c){if(!c||!(c.cars>0))return'';const bits=[];
 if(c.gabarit)bits.push(esc(c.gabarit));if(c.rames)bits.push(c.rames+' train'+(c.rames>1?'s':'')+(c.materiel?' « '+esc(c.materiel)+' »':''));bits.push(c.cars+' voiture'+(c.cars>1?'s':''));if(c.places)bits.push(c.places+' places');
 const sv=(c.services||[]).filter(x=>SV[x]).map(x=>'<span class="badge grey" style="margin:2px 4px 2px 0">'+SV[x][0]+' '+SV[x][1]+'</span>').join('');
 return'<div style="margin-bottom:14px">'
 +'<p style="margin:8px 0 2px;font-weight:700;font-size:15px">'+bits.join(' · ')+'</p>'+(sv?'<p style="margin:2px 0">'+sv+'</p>':'')
 +(c.dest?'<p style="margin:2px 0;font-size:14px">Destination <b>'+esc(c.dest)+'</b></p>':'')+(c.op?'<p style="margin:2px 0;font-size:13px;color:var(--mut)">Opéré par '+esc(c.op)+'</p>':'')
 +'<div style="overflow-x:auto;margin-top:8px">'+trainSvg(c.rames,c.cars,cat(J.type))+'</div>'
 +'<p style="margin:6px 0 0;font-size:12px;color:var(--mut)">Composition issue d’une capture de l’appli SNCF'+(c.ts?' du '+new Date(c.ts).toLocaleDateString('fr-FR'):'')+'. Schéma recréé, hors échelle.</p>'
 +'<p style="margin:8px 0 0"><button class="alt" id="cre">Remplacer</button> <button class="alt" id="cdel">Supprimer</button></p></div>'}
function cinfo(s){const c=((J.compo&&J.compo.stops)||[]).find(x=>nrm(x.name)===nrm(s.name));
 return c&&(c.voie||c.arret)?'<br><small style="color:var(--mut)">'+(c.voie?'Voie '+esc(c.voie)+' (capture)':'')+(c.voie&&c.arret?' · ':'')+(c.arret?esc(c.arret)+' min d’arrêt':'')+'</small>':''}
async function loadCompo(){const n=nn(J.num);let c=null;if(!n){J.compo=null;return}
 try{const r=await fetch('/api/compo?num='+n);if(r.ok)c=(await r.json()).compo}catch(e){}
 if(!c){try{c=JSON.parse(localStorage.getItem('compo:'+n)||'null')}catch(e){}}J.compo=c||null}
function renderForm(c){const v=k=>esc(c[k]==null?'':c[k]),f=(id,l,k,ph,im)=>'<div><small>'+l+'</small><input id="cf-'+id+'" value="'+v(k)+'"'+(ph?' placeholder="'+ph+'"':'')+(im?' inputmode="numeric"':'')+'></div>';
 $('#cform').innerHTML='<h2>🚆 Composition du train</h2>'+(c.img?'<img src="'+c.img+'" alt="Photo du train" style="width:100%;border-radius:12px;background:#0f1426;margin-bottom:8px">':'<p style="color:var(--mut);font-size:13px">Photo non extraite de la capture.</p>')
 +(c.read&&c.read!==c.num?'<p style="font-size:13px;color:var(--mut)">Numéro lu sur la capture : '+esc(c.read)+'. Il est enregistré sous le numéro du train suivi ; corrige-le si besoin.</p>':'')
 +'<div class="row">'+f('num','N° de train','num','',1)+f('gab','Gabarit','gabarit','Train moyen')+'</div>'
 +'<div class="row">'+f('mat','Matériel','materiel','AGC')+f('rames','Nombre de trains (rames)','rames','',1)+'</div>'
 +'<div class="row">'+f('cars','Nombre de voitures','cars','',1)+f('places','Nombre de places','places','',1)+'</div>'
 +'<div class="row">'+f('dest','Destination','dest')+f('op','Opéré par','op')+'</div>'
 +'<p style="margin:10px 0 2px"><small>Services à bord : les icônes ne se lisent pas automatiquement, touche ceux affichés sur ta capture.</small></p>'
 +'<div id="cf-sv">'+Object.keys(SV).map(k=>'<button type="button" class="chip'+((c.services||[]).includes(k)?' on':'')+'" data-sv="'+k+'">'+SV[k][0]+' '+SV[k][1]+'</button>').join('')+'</div>'
 +(c.stops&&c.stops.length?'<p style="font-size:13px;color:var(--mut)">'+c.stops.length+' arrêts lus sur la capture (voies et durées d’arrêt) seront affichés dans la liste des arrêts.</p>':'')
 +'<p style="margin:12px 0 0"><button id="cf-save">Enregistrer</button> <button class="alt" id="cf-cancel">Annuler</button></p>';
 $('#cform').classList.remove('hidden');try{$('#cform').scrollIntoView({behavior:'smooth'})}catch(e){}}
async function compoStart(f,data){$('#ocr').textContent='Lecture de la composition…';
 try{if(!data)data=(await Tesseract.recognize(f,'fra')).data;
  const c=parseCompo(data);c.img=await cropPhoto(f,data.lines);c.ts=Date.now();c.read=c.num;if(J.num)c.num=J.num;C0=c;renderForm(c);
  $('#ocr').textContent=c.cars?'Composition lue ✔ vérifie les champs puis enregistre.':'Composition non reconnue : remplis les champs à la main.'}
 catch(e){$('#ocr').textContent='Lecture impossible : '+e.message}}
function compoSave(){const g=id=>$('#cf-'+id).value.trim(),n=x=>+String(x).replace(/\D/g,'')||0;
 const c={...C0,num:nn(g('num')),gabarit:g('gab'),materiel:g('mat'),rames:n(g('rames')),cars:n(g('cars')),places:n(g('places')),dest:g('dest'),op:g('op'),services:[...document.querySelectorAll('#cf-sv .chip.on')].map(b=>b.dataset.sv),ts:Date.now()};delete c.read;
 if(!c.num||!c.cars){toast('Indique au moins le numéro de train et le nombre de voitures.');return}
 try{localStorage.setItem('compo:'+c.num,JSON.stringify(c))}catch(e){}
 fetch('/api/compo',{method:'PUT',headers:{'content-type':'application/json'},body:JSON.stringify(c)}).catch(()=>{});
 $('#cform').classList.add('hidden');if(J.num&&nn(J.num)===c.num){J.compo=c;draw(true);save()}
 toast('Composition enregistrée pour le train '+c.num+'.')}

// ---------- Affichage ----------
const hm=t=>new Date(t).toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'});
const km=(a,b)=>{const R=6371,r=x=>x*Math.PI/180,dl=r(b.lat-a.lat),dn=r(b.lon-a.lon),h=Math.sin(dl/2)**2+Math.cos(r(a.lat))*Math.cos(r(b.lat))*Math.sin(dn/2)**2;return 2*R*Math.asin(Math.sqrt(h))};
function nextIdx(){const n=Date.now();return S.findIndex(s=>s.arr>n)}
function badge(d){return d>0?'<span class="badge '+(d>=15?'bad':'warn')+'">+'+d+' min</span>':'<span class="badge ok">à l’heure</span>'}
function draw(soft){
 const I=ix(),F=S[I.a],L=S[I.b];
 $('#from').textContent=F.name;$('#to').textContent=L.name;
 $('#dep').textContent='Départ '+hm(F.dep)+(F.dDep>0?' (prévu '+hm(F.bDep)+')':'');
 $('#arr').textContent='Arrivée '+hm(L.arr)+(L.dArr>0?' (prévu '+hm(L.bArr)+')':'');
 let dist=0;for(let i=I.a+1;i<=I.b;i++){const d=km(S[i-1],S[i]);if(d==d)dist+=d}
 const dur=(L.arr-F.dep)/3600000,key=Object.keys(COMPO).find(k=>(J.type||'').toUpperCase().includes(k));
 const kv=[['Type de train',J.type||'non détecté'],['Numéro',J.headsign],['Terminus du train',S[S.length-1].name],
  ['Voiture / place',$('#seat').value||'—'],
  ['Arrêts sur mon trajet',(I.b-I.a+1)+' (dont '+Math.max(0,I.b-I.a-1)+' intermédiaires)'],['Distance (à vol d’oiseau)',Math.round(dist)+' km'],
  ['Durée prévue',Math.floor(dur)+' h '+String(Math.round(dur%1*60)).padStart(2,'0')],['Vitesse moyenne',Math.round(dist/dur)+' km/h'],
  ['Retard à l’arrivée',L.dArr>0?'+'+L.dArr+' min':'aucun'],['Perturbations',J.dis&&J.dis.length?J.dis.length+' signalée(s)':'aucune signalée']];
 $('#info').innerHTML=kv.map(x=>'<div class="kv"><small>'+x[0]+'</small><b>'+x[1]+'</b></div>').join('');
 rightsCard(L);renderLive();$('#connc').classList.toggle('hidden',!J.cn);
 if(J.cn)$('#conn').innerHTML=J.cn.miss?'Train suivant '+J.cn.next+' : pas encore dans le flux (visible environ 1 h avant).':'À <b>'+J.cn.name+'</b> avec le train <b>'+J.cn.next+'</b> : <span class="badge '+(J.cn.margin<=0?'bad':J.cn.margin<4?'warn':'ok')+'">'+(J.cn.margin<=0?'ratée':J.cn.margin+' min')+'</span>';
 const nt=v=>String(v||'').replace(/<[^>]*>/g,'').trim(),al=(J.alerts||[]).map(a=>({effet:nt(a.effet),titre:nt(a.titre),texte:nt(a.texte),cause:nt(a.cause)})),on=al.length||L.dArr>=5||J.canceled;$('#disc').classList.toggle('hidden',!on);
 if(on)$('#dis').innerHTML=al.length?al.map(a=>{const hd=a.effet||a.titre||'Perturbation signalée',sub=a.effet&&a.titre&&a.titre!==a.effet?a.titre:'';return'<p style="margin:6px 0">⚠️ <b>'+esc(hd)+'</b>'+(sub?' — '+esc(sub):'')+(a.texte?'<br>'+esc(a.texte).replace(/\n/g,'<br>'):'')+'<br><i>Motif : '+(a.cause?esc(a.cause):'non communiqué par la source de données')+'</i></p>'}).join(''):'<p style="margin:6px 0">'+(J.canceled?'Train supprimé.':'Retard de '+L.dArr+' min.')+'<br><i>Motif : non communiqué par la source de données.</i></p>';
 $('#compo').innerHTML=picHtml(J.compo)+compoHtml(J.compo);
 fillSel(I);if(!soft||!map)drawMap();tick();
}
function drawMap(){
 if(!map){map=L.map('map',{zoomControl:false}).setView([46.6,2.5],5);L.control.zoom({zoomInTitle:'Zoom avant',zoomOutTitle:'Zoom arrière'}).addTo(map);L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{attribution:'© OpenStreetMap'}).addTo(map)}
 if(line)map.removeLayer(line);const pts=S.filter(s=>s.lat).map(s=>[s.lat,s.lon]);
 if(!pts.length){$('#mapmsg').textContent='Positions des gares introuvables : le tracé de la ligne est impossible. Active le GPS pour te voir sur le plan.';return}
 $('#mapmsg').textContent='';
 line=L.layerGroup([L.polyline(pts,{color:'#0b1d3a',weight:5}),...S.filter(s=>s.lat).map((s,i)=>L.circleMarker([s.lat,s.lon],{radius:i%(S.length-1)?4:7,color:'#c8102e',fillColor:'#fff',fillOpacity:1}).bindTooltip(s.name))]).addTo(map);
 map.invalidateSize();map.fitBounds(pts,{padding:[20,20]});setTimeout(()=>{map.invalidateSize();map.fitBounds(pts,{padding:[20,20]})},300);
 if(!trainM)trainM=L.marker(pts[0],{icon:L.divIcon({html:'<div style="font-size:26px">🚆</div>',className:'',iconSize:[28,28]})}).addTo(map);
}
function tick(){
 if(!S.length)return;const n=Date.now(),I=ix(),F=S[I.a],L=S[I.b];let st,txt,pos,v=null;
 if(n<F.dep){const m=Math.round((F.dep-n)/60000);st=['AVANT DÉPART','grey'];txt='Départ dans '+(m>=60?Math.floor(m/60)+' h '+m%60+' min':m+' min')+(F.dDep>0?' · retard de '+F.dDep+' min':' · à l’heure');pos=F}
 else if(n>L.arr){st=['ARRIVÉ','ok'];txt='Arrivée à '+L.name;pos=L}
 else{let i=S.findIndex(s=>s.arr>n);if(i<0)i=S.length-1;const a=S[i-1],b=S[i];
  if(n<a.dep){st=['EN GARE','warn'];txt='À '+a.name+' · départ '+hm(a.dep);pos=a;v=0}
  else{const f=(n-a.dep)/(b.arr-a.dep);pos={lat:a.lat+(b.lat-a.lat)*f,lon:a.lon+(b.lon-a.lon)*f};
   const d=b.dArr;st=[d>0?'RETARD +'+d+' MIN':'À L’HEURE',d>=15?'bad':d>0?'warn':'ok'];txt='Prochain arrêt : '+b.name+' à '+hm(b.arr);
   v=Math.round(km(a,b)*1.08/((b.arr-a.dep)/3600000))}}
 {const mn=Math.floor((n-UP)/60000);$('#fresh').textContent='Données mises à jour '+(mn<1?'à l’instant':'il y a '+mn+' min')+(mn>=3?' · réseau faible ? affichage estimé':'')}
 $('#status').textContent=st[0];$('#status').className='badge '+st[1];$('#statusTxt').textContent=txt;
 if(!warned[L.id]&&n>=F.dep&&L.arr>n&&L.arr-n<=5*60000){warned[L.id]=1;alertUser('Préparez-vous : descente à '+L.name+' dans '+Math.max(1,Math.round((L.arr-n)/60000))+' min.')}
 if(trainM&&isFinite(pos.lat))trainM.setLatLng([pos.lat,pos.lon]);
 {const f=ms=>{const m=Math.round(ms/60000);return m<1?'moins d’1 min':m>=60?Math.floor(m/60)+' h '+String(m%60).padStart(2,'0')+' min':m+' min'};
  $('#remain').textContent=L.arr<=n?'Arrivé':f(L.arr-n);
  $('#arrAt').textContent=L.arr<=n?L.name:'Arrivée à '+hm(L.arr)+' · '+L.name}
 if(gpsOn&&gpsSpeed!==null){$('#spd').textContent=Math.round(gpsSpeed);$('#spdSrc').textContent='km/h · GPS réel'}
 else{$('#spd').textContent=v===null?'–':v;$('#spdSrc').textContent='km/h · estimée d’après les horaires'}
 const nx=nextIdx();$('#tl').innerHTML=S.map((s,i)=>'<li class="'+(s.dep<n?'done':i===nx?'next':'')+(i<I.a||i>I.b?' out':'')+'"><div class="t"><b>'+hm(s.arr)+'</b>'+(s.dArr>0?'<s>prévu '+hm(s.bArr)+'</s>':'')+'</div><div style="flex:1">'+s.name+(i===I.a?' <span class="badge ok">Je monte</span>':i===I.b?' <span class="badge bad">Je descends</span>':'')+(s.skipped?' <span class="badge bad">non desservi</span>':'')+cinfo(s)+'</div><div>'+badge(s.dArr)+'</div></li>').join('');
}

// ---------- GPS & alertes ----------
$('#gps').onclick=()=>{
 if(gpsOn){navigator.geolocation.clearWatch(watchId);gpsOn=false;gpsSpeed=null;$('#gps').textContent='📡 Je suis dans le train (GPS)';return}
 if(!navigator.geolocation){toast('GPS indisponible');return}
 gpsOn=true;$('#gps').textContent='📡 GPS actif (toucher pour arrêter)';
 watchId=navigator.geolocation.watchPosition(p=>{gpsSpeed=p.coords.speed==null?null:p.coords.speed*3.6;
  if(!meM){meM=L.circleMarker([p.coords.latitude,p.coords.longitude],{radius:8,color:'#fff',fillColor:'#1a73e8',fillOpacity:1,weight:3}).addTo(map);if(!S.some(x=>x.lat))map.setView([p.coords.latitude,p.coords.longitude],12)}
  meM.setLatLng([p.coords.latitude,p.coords.longitude]);tick()},e=>toast('GPS refusé : '+e.message),{enableHighAccuracy:true,maximumAge:1000});
};
$('#notif').onclick=async()=>{try{const r=await Notification.requestPermission();toast(r==='granted'?'Alertes activées (garde l’appli ouverte).':'Notifications refusées : les alertes restent affichées + voix.')}catch(e){toast('Alertes à l’écran et à la voix activées.')}};
$('#go').onclick=load;
window.addEventListener('resize',()=>{if(map)map.invalidateSize()});
$('#sdep').onchange=()=>{M.a=S[+$('#sdep').value].id;draw(true)};
$('#sarr').onchange=()=>{M.b=S[+$('#sarr').value].id;draw(true)};
(()=>{const x=new Date();$('#date').value=x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0')+'-'+String(x.getDate()).padStart(2,'0')})();
try{const c=JSON.parse(localStorage.getItem('last')||'null');
 if(c&&c.S&&c.S.length&&Date.now()-c.ts<6*3600000&&c.S[c.S.length-1].arr>Date.now()-3600000){
  J=c.J;S=c.S;M.a=c.M.a;M.b=c.M.b;UP=c.ts;$('#num').value=J.nums.join(' + ');$('#date').value=J.date;
  $('#trip').classList.remove('hidden');draw();timer=setInterval(refresh,60000);window._tk=setInterval(tick,1000);awake()}}catch(e){}
document.querySelectorAll('#nav button').forEach(b=>b.onclick=()=>show(b.dataset.v));
document.querySelectorAll('#gpick button').forEach(b=>b.onclick=()=>guide(b.dataset.g));
$('#rtype').onchange=()=>{const v=$('#rtype').value;if(!v)return;J.ticketType={tgv:'TGV INOUI',ouigo:'OUIGO',lio:'TER liO',ter:'TER'}[v];J.type=J.ticketType;save();draw(true)};
$('#cfile').onchange=e=>{const f=e.target.files[0];e.target.value='';if(f)compoStart(f)};
$('#cform').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.sv)b.classList.toggle('on');else if(b.id==='cf-save')compoSave();else if(b.id==='cf-cancel')$('#cform').classList.add('hidden')});
$('#compo').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.id==='cimg'){applyImg(IMGORD[(IMGORD.indexOf(imgKey())+1)%IMGORD.length]);return}if(b.id==='cre')$('#cfile').click();if(b.id==='cdel'&&confirm('Supprimer la composition enregistrée ?')){const n=nn(J.num);try{localStorage.removeItem('compo:'+n)}catch(x){}fetch('/api/compo?num='+n,{method:'DELETE'}).catch(()=>{});J.compo=null;draw(true);save()}});
$('#compo').addEventListener('change',e=>{if(e.target.id!=='cpick')return;const v=e.target.value;if(!v)return;if(IMG[v])applyImg(v);else{J.ticketType=v==='tgv'?'TGV INOUI':'OUIGO';J.type=J.ticketType;J.imgKey='';save();draw(true)}});
$('#rt').onchange=simu;$('#rd').oninput=simu;$('#rc').onchange=simu;$('#seeR').onclick=()=>show('droits');
$('#v-historique').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.rec){show('droits');guide('recl');return}if(b.dataset.del){histDel([b.dataset.del]);renderHist()}else if(b.id==='hclr'&&confirm('Effacer tout l’historique ?')){histDel(histGet().map(x=>x.id),true);renderHist()}});
show(({'#historique':'historique','#droits':'droits'})[location.hash]||'suivi');
syncHist();
</script></body></html>`;

// ---------- Serveur : flux GTFS-RT ouvert de la SNCF, décodé à la main (aucune clé) ----------
const RT = "https://proxy.transport.data.gouv.fr/resource/sncf-gtfs-rt-trip-updates";
const ODS = "https://ressources.data.sncf.com/api/explore/v2.1/catalog/datasets/";
const J = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { "content-type": "application/json", "cache-control": "no-store" } });

function rd(b) { // lecteur protobuf minimal -> [[champ, type, valeur]]
  let p = 0; const out = [];
  const v = () => { let r = 0n, s = 0n, c; do { c = b[p++]; r |= BigInt(c & 127) << s; s += 7n; } while (c & 128); return r; };
  while (p < b.length) {
    const k = Number(v()), f = k >> 3, w = k & 7; let x;
    if (w === 0) x = Number(BigInt.asIntN(64, v()));
    else if (w === 2) { const l = Number(v()); x = b.subarray(p, p + l); p += l; }
    else if (w === 1) { p += 8; x = 0; } else if (w === 5) { p += 4; x = 0; } else break;
    out.push([f, w, x]);
  }
  return out;
}
const g = (a, f) => a.filter(e => e[0] === f).map(e => e[2]);
const str = u => new TextDecoder().decode(u || new Uint8Array());

// Type de train déduit des identifiants du flux (meilleur effort)
const kindOf = (...a) => { const t = a.join(" "); return /OUIGO/i.test(t) ? "OUIGO" : /INOUI/i.test(t) ? "TGV INOUI" : /INTERCIT/i.test(t) ? "INTERCITES" : /\bTER\b/i.test(t) ? "TER" : ""; };
async function train(num, date) {
  const r = await fetch(RT, { cf: { cacheTtl: 30 } });
  if (!r.ok) throw new Error("Flux SNCF indisponible (" + r.status + ")");
  const buf = new Uint8Array(await r.arrayBuffer());
  const re = numRe(num);
  const trips = [];
  for (const e of g(rd(buf), 2)) {
    const tb = g(rd(e), 3)[0]; if (!tb) continue;
    const T = rd(tb), dsc = g(T, 1)[0]; if (!dsc) continue;
    const D = rd(dsc), tid = str(g(D, 1)[0]), sd = str(g(D, 3)[0]), rid = str(g(D, 5)[0]), sr = g(D, 4)[0];
    if (!re.test(tid)) continue;
    if (date && sd && sd !== date.replace(/-/g, "")) continue;
    const stops = g(T, 2).map(sb => {
      const U = rd(sb);
      const ev = k => { const x = g(U, k)[0]; if (!x) return {}; const Q = rd(x); return { d: g(Q, 1)[0], t: g(Q, 2)[0] }; };
      const a = ev(2), d = ev(3), sid = str(g(U, 4)[0]), m = sid.match(/(\d{8})(?!.*\d{8})/);
      return { id: sid, skipped: g(U, 5)[0] === 1, uic: m ? m[1] : "", arr: (a.t || d.t || 0) * 1000, dep: (d.t || a.t || 0) * 1000, dArr: a.d ?? d.d ?? 0, dDep: d.d ?? a.d ?? 0 };
    }).sort((x, y) => x.arr - y.arr);
    trips.push({ trip_id: tid, route: rid, start_date: sd, canceled: sr === 3, kind: kindOf(tid, rid, stops.map(x => x.id).join(" ")), compo: null /* composition : absente des flux ouverts */, stops });
  }
  return trips;
}

function pick(x) { // cherche un nom et des coordonnées, quels que soient les noms de champs
  let name, lat, lon;
  for (const [k, v] of Object.entries(x)) {
    const kl = k.toLowerCase();
    if (!name && typeof v === "string" && /^(nom|libelle|intitule|gare)/.test(kl) && v.length < 70) name = v;
    if (v && typeof v === "object" && !Array.isArray(v) && v.lat != null && v.lon != null) { lat = v.lat; lon = v.lon; }
    else if (Array.isArray(v) && v.length === 2 && /geo|coord|position/.test(kl)) { lat = v[0]; lon = v[1]; }
    else if (/^(y_wgs84|latitude|lat)$/.test(kl) && !isNaN(+v) && v !== null) lat = +v;
    else if (/^(x_wgs84|longitude|lon|lng)$/.test(kl) && !isNaN(+v) && v !== null) lon = +v;
  }
  return { name, lat, lon };
}
async function gare(uic) {
  let best = {};
  for (const ds of ["gares-de-voyageurs", "liste-des-gares", "referentiel-gares-voyageurs"]) {
    try {
      const r = await fetch(ODS + ds + "/records?limit=3&where=" + encodeURIComponent('"' + uic + '"'), { cf: { cacheTtl: 86400 } });
      const j = await r.json();
      for (const x of j.results || []) { const p = pick(x); if (p.name && !best.name) best = { ...p }; if (p.lat != null && p.lon != null) { return { name: p.name || best.name, lat: +p.lat, lon: +p.lon }; } }
    } catch (e) {}
  }
  return best;
}

// ---------- Alertes de service (perturbations) ----------
const SA = "https://proxy.transport.data.gouv.fr/resource/sncf-gtfs-rt-service-alerts";
const CAUSE = { 3: "problème technique", 4: "grève", 5: "manifestation", 6: "accident", 7: "jour férié", 8: "conditions météorologiques", 9: "travaux d’entretien", 10: "travaux", 11: "intervention des forces de l’ordre", 12: "urgence médicale" };
const EFF = { 1: "Train supprimé", 2: "Service réduit", 3: "Votre train a du retard", 4: "Itinéraire dévié", 5: "Service supplémentaire", 6: "Trajet modifié", 9: "Arrêt déplacé" };
const DE = { "ihr zug hat verspätung": "Votre train a du retard", "ihr zug hat verspaetung": "Votre train a du retard" };
const numRe = n => new RegExp("(?:^|\\D)0*" + String(n).replace(/\D/g, "") + "(?:\\D|$)");
// On ne garde que les textes en français : langue annoncée « fr », ou, sans langue indiquée, texte qui ressemble à du français
const frOk = (lang, t) => lang ? /^fr/i.test(lang) : (/[éèêàçùôî]|\b(le|la|les|du|des|votre|train|retard|ligne|suite|trafic)\b/i.test(t) && !/\b(der|die|das|ihr|zug|und|nicht|ist|wegen|the|your|delay|due)\b/i.test(t));
// Les textes de la source contiennent du HTML (<p>, <br>…) : on le retire et on garde les retours à la ligne
const cleanTxt = t => String(t || "")
  .replace(/<\s*br\s*\/?>/gi, "\n").replace(/<\/\s*(p|div|li|h\d)\s*>/gi, "\n").replace(/<[^>]*>/g, "")
  .replace(/&#x([0-9a-f]+);/gi, (m, h) => String.fromCodePoint(parseInt(h, 16))).replace(/&#(\d+);/g, (m, d) => String.fromCodePoint(+d))
  .replace(/&(nbsp|lt|gt|quot|apos|laquo|raquo|rsquo|lsquo|hellip|ndash|mdash|euro|eacute|egrave|ecirc|agrave|acirc|ccedil|ocirc|ucirc|icirc|amp);/gi, (m, n) => ({ nbsp: " ", lt: "<", gt: ">", quot: '"', apos: "'", laquo: "«", raquo: "»", rsquo: "’", lsquo: "‘", hellip: "…", ndash: "–", mdash: "—", euro: "€", eacute: "é", egrave: "è", ecirc: "ê", agrave: "à", acirc: "â", ccedil: "ç", ocirc: "ô", ucirc: "û", icirc: "î", amp: "&" })[n.toLowerCase()])
  .replace(/[ \t\u00a0]+/g, " ").replace(/ *\n */g, "\n").replace(/\n{2,}/g, "\n").trim();
function frText(b) {
  if (!b) return "";
  const tr = g(rd(b), 1).map(t => { const T = rd(t); return { txt: cleanTxt(str(g(T, 1)[0])), lang: str(g(T, 2)[0]) }; });
  for (const x of tr) if (x.txt && frOk(x.lang, x.txt)) return x.txt;
  for (const x of tr) { const k = x.txt.trim().toLowerCase().replace(/[.!\s]+$/, ""); if (DE[k]) return DE[k]; }
  return "";
}
async function alertes(num) {
  const r = await fetch(SA, { cf: { cacheTtl: 60 } }); if (!r.ok) return [];
  const buf = new Uint8Array(await r.arrayBuffer()), re = numRe(num), out = [];
  for (const e of g(rd(buf), 2)) {
    const ab = g(rd(e), 5)[0]; if (!ab) continue;
    const A = rd(ab);
    const hit = g(A, 5).some(ib => { const tr = g(rd(ib), 4)[0]; return tr && re.test(str(g(rd(tr), 1)[0])); });
    if (!hit) continue;
    const titre = frText(g(A, 10)[0]); let motif = "";
    const keep = [];
    for (const l of frText(g(A, 11)[0]).split("\n")) { const m = l.match(/^\s*(?:Cause|Motif)\s*:\s*(.+)$/i); if (m && !motif) motif = m[1].trim().replace(/[.\s]+$/, ""); else if (l.trim()) keep.push(l.trim()); }
    const texte = keep.join("\n");
    out.push({ titre, texte: texte === titre ? "" : texte, cause: motif || CAUSE[g(A, 6)[0]] || "", effet: EFF[g(A, 7)[0]] || "" });
  }
  return out;
}

// ---------- Icônes (favicon + icône d'application) ----------
const SVG = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024"><rect width="1024" height="1024" fill="#0b1d3a"/><rect x="292" y="200" width="440" height="520" rx="120" fill="#fff"/><rect x="344" y="270" width="336" height="200" rx="46" fill="#14305c"/><rect x="344" y="505" width="336" height="15" fill="#c8102e"/><circle cx="404" cy="610" r="38" fill="#c8102e"/><circle cx="620" cy="610" r="38" fill="#c8102e"/><rect x="232" y="775" width="560" height="36" rx="18" fill="#c8102e"/><rect x="372" y="735" width="40" height="40" rx="8" fill="#fff"/><rect x="612" y="735" width="40" height="40" rx="8" fill="#fff"/></svg>';
const PNG = { "32": "iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAIAAAD8GO2jAAADiUlEQVR42u2WQWgcVRjHv+97M7OTndlES6uhGEs1aky1hE0raRBE60HiwSL2UNSDF60NbfXiRUqxB2+iIj2ICIIXjYWKBkRRESxkRalSoaiodYutSkN2Nzub3Zn33vd5MC3r7uw0K1QQnOubmd/83////d9gMDINV/IiuMLXfx/gZC8joiISEeleAkBEy5y2uDYAERpjo+oyOAqpU6uwgDF+GLiuw8x9A4gwbiWFMP/U3oen75jwcx5i29sF4iQpfXXq1TeOVWuR7+d6MTA1pohojSmEwQfvHC1uHctQ+e3pH+97aN9SddlxndS9SlegFEWVxvOHDhS3js3Nn/jimx9yntv+PCLGid52+417Hrjr0DOPP3nwyNC6q4y1a1UAgInW3y0cE3TH7501xhJRB4BFEODUh68MBe7o9l1KUR8eiIirVH7AL5+vKqXWrxtk2ymfFC1V6heWasPrr3NdZS13fMRlTBYAZnEcBSDGWOYugAiAOI7KDqqTOQRgLSOiUoTYBSBCJGu5PV39AVikEPgrUdMkGgAB5O90iJtxIfD/4aApRY1G69abNr30wtMnvjzt5zpT1Ir1VPGWiS03lMvnlKJec9BbgQg6jtTqsxsLsw/uSL/HslRq6DrQW4ST3UTCvPjbBXcwlDgBAcCLAUCgnJcsRxvGRiHTBCfj7aw1XT00vHvG1huqEHR+/XKkBkMA4PK5DAZlFakwiPzx5vHSNeM/7X1WLIs2orVYPnPwudK147+//jaIoAj2Bji9m65VrzdYRFdrulXRi0uoCBAEAIn0YkW3KrpSY5F61Gg2Y9fpq4uIdDN+672PJ4u3De97NJgYz2+52Ri7aibLpqNHNjyxJ9wxSURz738SN1b8PrsIAMAa89rLhx/ZPZPh4dy7Hz02exgVdYzJ5er6rzpjbjZbu2bu3nnntmaiifBSjNjyQM77bOHk8flPczmPlJIe85a+RU1EFvFcl+sRFYKpe6Yni/eDIBCu7pIxpZPzC9//bGKtBsNEG0L00xCdCghgBXF/K96pdYOItR65fuPmzSOl0tftUWGWqamJs2fPl3/5lVw3z/y567zo5wYEOBuAABpgu7Wj1iaAhJhoHcdJGOZXR+xiE0XRiue5nuexiAdyhlTJUW6XEykeIECjvTwRARG6q4YIRC6VBAIEaTY4qSdBKILtB3x6yGzn+bF2k/n/X8d/EfAntGzC4PvUnDUAAAAASUVORK5CYII=", "180": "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", "192": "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", "512": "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" };
const png = k => Uint8Array.from(atob(PNG[k]), c => c.charCodeAt(0));
const MANIFEST = { name: "Mon Voyage Train", short_name: "Voyage Train", description: "Suivi de train en temps réel : arrêts, retards, plan et vitesse.", lang: "fr", start_url: "/", scope: "/", display: "standalone", orientation: "portrait", background_color: "#0b1d3a", theme_color: "#0b1d3a",
  icons: [{ src: "/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" }, { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" }, { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" }] };
const CC = { "cache-control": "public, max-age=86400" };
function asset(p) {
  if (p === "/favicon.svg") return new Response(SVG, { headers: { "content-type": "image/svg+xml", ...CC } });
  if (p === "/favicon.ico") return new Response(png("32"), { headers: { "content-type": "image/png", ...CC } });
  if (p === "/apple-touch-icon.png") return new Response(png("180"), { headers: { "content-type": "image/png", ...CC } });
  if (p === "/icon-192.png") return new Response(png("192"), { headers: { "content-type": "image/png", ...CC } });
  if (p === "/icon-512.png") return new Response(png("512"), { headers: { "content-type": "image/png", ...CC } });
  if (p === "/manifest.webmanifest") return new Response(JSON.stringify(MANIFEST), { headers: { "content-type": "application/manifest+json", ...CC } });
  return null;
}

// ---------- Mot de passe, session et historique Cloudflare KV ----------
// Il faut : le secret APP_PASSWORD (mot de passe du site) et la liaison KV TRAIN_KV (historique).
const COOKIE = "session";
const te = new TextEncoder();
const b64u = b => btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const unb64u = s => Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/")), c => c.charCodeAt(0));
const hkey = env => crypto.subtle.importKey("raw", te.encode(env.APP_PASSWORD + "|train-v1"), { name: "HMAC", hash: "SHA-256" }, false, ["sign", "verify"]);
const sign = async (env, txt) => b64u(await crypto.subtle.sign("HMAC", await hkey(env), te.encode(txt)));
const makeSession = async env => { const exp = String(Date.now() + 30 * 864e5); return exp + "." + await sign(env, exp); };
async function okSession(req, env) {
  const m = (req.headers.get("cookie") || "").match(/(?:^|;\s*)session=([^;]+)/); if (!m) return false;
  const [exp, sig] = m[1].split("."); if (!exp || !sig || +exp < Date.now()) return false;
  try { return await crypto.subtle.verify("HMAC", await hkey(env), unb64u(sig), te.encode(exp)); } catch (e) { return false; }
}
async function samePw(env, input) { // comparaison à temps constant
  const k = await hkey(env);
  const a = new Uint8Array(await crypto.subtle.sign("HMAC", k, te.encode("pw|" + input)));
  const b = new Uint8Array(await crypto.subtle.sign("HMAC", k, te.encode("pw|" + env.APP_PASSWORD)));
  let d = 0; for (let i = 0; i < a.length; i++) d |= a[i] ^ b[i]; return d === 0;
}
function shell(body, status = 200) {
  const h = '<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><meta name="theme-color" content="#0b1d3a"><title>Connexion · Mon Voyage Train</title><link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="/apple-touch-icon.png"><link rel="manifest" href="/manifest.webmanifest"><style>*{box-sizing:border-box}body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;background:#0b1d3a;font-family:system-ui,Segoe UI,Roboto,sans-serif;padding:16px}.c{background:#fff;border-radius:16px;padding:26px 22px;width:100%;max-width:380px;text-align:center;border-top:5px solid #c8102e}h1{font-size:20px;color:#0b1d3a;margin:10px 0 4px}p{color:#6b778c;font-size:14px;margin:6px 0 16px}input{width:100%;padding:13px;font-size:17px;border:1px solid #ccd3df;border-radius:10px;margin-bottom:12px}button{width:100%;background:#c8102e;color:#fff;border:0;border-radius:10px;padding:13px;font-size:16px;font-weight:700;cursor:pointer}.e{color:#c8102e;font-weight:600;margin:0 0 12px}</style></head><body><div class="c"><img src="/icon-192.png" width="72" height="72" alt="" style="border-radius:16px">' + body + '</div></body></html>';
  return new Response(h, { status, headers: { "content-type": "text/html;charset=utf-8", "cache-control": "no-store" } });
}
const loginPage = (msg, status = 200) => shell('<h1>Mon Voyage Train</h1><p>Entre ton mot de passe pour continuer.</p>' + (msg ? '<p class="e">' + msg + '</p>' : '') + '<form method="post" action="/login"><input type="password" name="password" placeholder="Mot de passe" autocomplete="current-password" autofocus required><button type="submit">Se connecter</button></form>', status);
async function login(req, env) {
  if (req.method !== "POST") {
    if (await okSession(req, env)) return new Response(null, { status: 302, headers: { location: "/", "cache-control": "no-store" } });
    return loginPage("");
  }
  const kv = env.TRAIN_KV, rk = "rl:" + (req.headers.get("cf-connecting-ip") || "x");
  const n = kv ? (+(await kv.get(rk)) || 0) : 0;
  if (n >= 5) return loginPage("Trop d’essais. Réessaie dans 15 minutes.", 429);
  const f = await req.formData().catch(() => null), pw = String((f && f.get("password")) || "").slice(0, 200);
  if (pw && await samePw(env, pw)) {
    if (kv) await kv.delete(rk);
    return new Response(null, { status: 303, headers: { location: "/", "cache-control": "no-store", "set-cookie": COOKIE + "=" + await makeSession(env) + "; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=2592000" } });
  }
  if (kv) await kv.put(rk, String(n + 1), { expirationTtl: 900 });
  return loginPage("Mot de passe incorrect.", 401);
}
const FIELDS = { id: "s", date: "s", num: "s", type: "s", from: "s", to: "s", dep: "n", arr: "n", arrReal: "n", delay: "n", max: "n", dist: "n", ts: "n", canceled: "b" };
function clean(r) {
  if (!r || typeof r.id !== "string" || r.id.length > 80) return null;
  const o = {};
  for (const k in FIELDS) { const v = r[k]; if (v == null) continue; if (FIELDS[k] === "s") o[k] = String(v).slice(0, 80); else if (FIELDS[k] === "n") { if (isFinite(+v)) o[k] = +v; } else o[k] = !!v; }
  return o;
}
async function histApi(req, env, u) {
  const kv = env.TRAIN_KV; if (!kv) return J({ error: "TRAIN_KV non configuré" }, 503);
  let h = []; try { h = JSON.parse((await kv.get("hist")) || "[]"); } catch (e) {}
  if (req.method === "GET") return J({ hist: h });
  if (req.method === "PUT") {
    if (+(req.headers.get("content-length") || 0) > 100000) return J({ error: "trop gros" }, 413);
    const body = await req.json().catch(() => null);
    for (const r of (Array.isArray(body) ? body : [body]).slice(0, 200).map(clean).filter(Boolean)) {
      const i = h.findIndex(x => x.id === r.id);
      if (i >= 0) { if ((r.ts || 0) >= (h[i].ts || 0)) h[i] = { ...h[i], ...r, max: Math.max(h[i].max || 0, r.max || 0, r.delay || 0) }; }
      else h.push({ ...r, max: Math.max(r.max || 0, r.delay || 0) });
    }
    h.sort((a, b) => (b.date || "").localeCompare(a.date || "") || (b.ts || 0) - (a.ts || 0));
    h = h.slice(0, 200); await kv.put("hist", JSON.stringify(h)); return J({ hist: h });
  }
  if (req.method === "DELETE") {
    const id = u.searchParams.get("id");
    h = u.searchParams.get("all") ? [] : h.filter(x => x.id !== id);
    await kv.put("hist", JSON.stringify(h)); return J({ hist: h });
  }
  return J({ error: "méthode non permise" }, 405);
}

// ---------- Composition des trains (enregistrée dans KV) ----------
const SVC = ["prises", "velos", "clim", "wifi", "pmr"];
const nn = s => String(s || "").replace(/\D/g, "").replace(/^0+/, "").slice(0, 8);
function cleanCompo(c) {
  const num = nn(c && c.num); if (!num) return null;
  const ni = (v, max) => { v = Math.round(+v); return isFinite(v) && v >= 0 && v <= max ? v : 0; };
  const sx = (v, n) => String(v || "").slice(0, n);
  const o = { num, gabarit: sx(c.gabarit, 40), materiel: sx(c.materiel, 40), rames: ni(c.rames, 12), cars: ni(c.cars, 40), places: ni(c.places, 5000), dest: sx(c.dest, 80), op: sx(c.op, 80), services: (Array.isArray(c.services) ? c.services : []).filter(x => SVC.includes(x)), ts: ni(c.ts, 9e15) || Date.now() };
  o.stops = (Array.isArray(c.stops) ? c.stops : []).slice(0, 40).map(x => ({ t: sx(x.t, 6), name: sx(x.name, 60), voie: sx(x.voie, 6), arret: sx(x.arret, 4) }));
  if (typeof c.img === "string" && c.img.length <= 250000 && /^data:image\/jpeg;base64,[A-Za-z0-9+\/=]+$/.test(c.img)) o.img = c.img;
  return o.cars ? o : null;
}
async function compoApi(req, env, u) {
  const kv = env.TRAIN_KV; if (!kv) return J({ error: "TRAIN_KV non configuré" }, 503);
  const num = nn(u.searchParams.get("num"));
  if (req.method === "GET") { let c = null; if (num) { try { c = JSON.parse((await kv.get("compo:" + num)) || "null"); } catch (e) {} } return J({ compo: c }); }
  if (req.method === "PUT") {
    if (+(req.headers.get("content-length") || 0) > 400000) return J({ error: "trop gros" }, 413);
    const c = cleanCompo(await req.json().catch(() => null)); if (!c) return J({ error: "composition invalide" }, 400);
    await kv.put("compo:" + c.num, JSON.stringify(c)); return J({ ok: true });
  }
  if (req.method === "DELETE") { if (num) await kv.delete("compo:" + num); return J({ ok: true }); }
  return J({ error: "méthode non permise" }, 405);
}

// ---------- Illustrations des trains (WebP, servies après connexion) ----------
const IMGS = {
  lio: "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",
  lio2: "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",
  zou: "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",
  tersud: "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",
  inter: "UklGRiAXAABXRUJQVlA4WAoAAAAQAAAAowEAQQAAQUxQSJsIAAABCYaNJLXRYnBc918wGRqI6P8EwKmUrVOVGGN0II8NYweFadwxDDSfE+8tCB59xUmMcIVucwJFW2wQPiCa/QUKmNlnpdgGDLVt2zD0/5c7ZY8IAUmCA6Ib5J7iRCnP/Nq+dsZcjtJIkqLJP1MCwIK9j8FGTMAEeMK27ZBkbf/O8450ZSm7XI2ltrVs28ZjP0M/z/CZP6Nl27Zt2227q7rSkXGfg8pKVFRHZs8iYgKIR3YvmtNCwt/Kr/x8g4e9KgW0T4pgbytrPXnWWuvJsxb0kE9wLMkvkf1PWOpYTICbn7nzs5yPyAqkcaLOo4+b3OJwr5PN5NK5bCabzWayuUw6nU0jLDSWXxmZekw/APmPSL9z66tD8o1UATg+ksuPT2BvbCDZ0R6sSrIl5RCwCA8MxjnK3bVx2NZA9aNSy03RM6T/IKRfv/HttPxB0zbQFSIAlbaty0Bkvdgye3EBErjX8SxAECBAEEQmYYHUsmOnRwUAyr599btuDWDq5iVmJIeFidLueuH6L/L+0OA5RySFMls+ePldQKqTM7h4yJMh9u5CXQkJ0YOOWW4wtvvFrc/usFXJRd1jc2bswsQBb/sT13/lj/6lpogK01//6ugU6+P0Ls0UEWhJgAPLjhooABoL7s61u6uyuU1rR2xd2HpgKG3BiQN243uf7Lbjz6QGtrlSBcRhv7h0dhxk7djS7UoMLDQAWuYdM7sEQDAVNJQS0LvshP0psVaQVQjBVeK0I45sLwECDCqWoKoIsk4CwIlFAP0ggBUBEDH83rOvRSHWxOlfvDOP4MrOucfNSAMQDMan6kRMxPIDUUOByH18eBegWoRa+3MIrGxbcvKABQQYNL4C7fTzzp8ZqUUYgBhQaOYflgYEg4bZ9M9LWVuDUGZHtDsUUExyxkYrEg20bHFkKGOrw8aPuxe1gYEEiaiLRpv0hofytirTMTWTRiBVqXVqRg0XpO0vvzHMasI9c3YrmMCEExaNeH7DurRVNTBEEKXcxGASfz7y1m1RVuGMrNhQCCJCe1+Cn2Y337azwMqw7om3R6TgQUQ7Io2a0h/EjaqAZxFAbaFtShyN+45E0WMVRAClk2iLGjZubl8fbBWB1JYSfXGigY/HQw4DDuF19EbQ0If7JhU9Bhu0hOKJMBs6hru6Iwo2JrXQemj03Z+/HFKQYcdCpNXw2eH167MVKWhEBwaGhMa/uO6HEVZAxwQKOv3LMl4zAMU1n+8eS8WhEcsAgUnLUBCaApt+2qkx7IYnXxtCcDStB3aOCM1Bu/1nx5RTYWdaQaJr8R6LJqGKG2xBZcDS9p2lwMDuhZk8moaljR0RlLcbHnt2q6dgwPjkgTSaiMXTjupxysBd/1nr8k4J/Uu3eWLTQJp55oGhcshvynR3Oeg9qJRHUzHWOSnGMsTQZ+7CQ8HUWSNoLkYXXbk4XkYqrvg2uVwGTtlYbDKYziMvmRcFwNak09oyssHgkhE0G5ma3efAJOadtjCRHYLDEp1mA2zJAs7ko4TgSDQfSRIw4ZIFQQfNyPw7/38zH4lYF0RQpGk+lFY8eP+GBYvXlxAcn/g4q2YDil/cnjtvGEHyq/UlNh1sZijegUDpeK6aDgH054feGVHzQWCwSG8aFpsPgZNDn/+U074Ob+v3PTOj+zqA3I7wpPA+DtpNn6YWtHLfhlQoRGIGzUVBAMHg0No3mFyVRnNSqoLgXuu/y8Ku0Gx0t67ID/Z3hFC16CeNoj+ouTk0HUurnnz623zXwPTBSCVO14IZnWH4Xho/LEPSeiUWGAabC+7K++9bgRqa/unzTjqsi33cjMtYEuPSCUOwgGDdgpvzHBgBqkAACPpN1XCiUVX0lyCAIABBAEFv7fubCIBVSACmn3fZbH+IuY8f+2SP031gpwEY7ZuSChGAPLdQyOzallNFtIVCsZCPRuPRcMiJGQCCSI5FjBZA/wgw1QgAJwoJZFUC6COirCASZWVBCbUkLef+9bywL7jzlafezqPSRIRlJOt5BdTfcVCht2dHAUx2tcDPxIROYoJVbkfaRie1OwDs7p1Fk+xKxGIOUWvTetgf46xCUHUEKxPd1c+8xRIrsajS1EqjNGr39pWfrHVVRvlcSU7n/tMPObTPN97KN79MSxWxZfbh05NmYiht/OGHFSO2CsZnHT0n5hd35TMfb/ISk3vbp3VvW7l6Q9ZJ7X/g/ls2l2oGpk7sCLMCAQY1FSsQufW5h9YbVM5qVKtK//dVBNXzmH8c7xOlP3wni+ojC35zQZeZAORteuMjCtWnzv/dghj9gV2rWUT1jlXtYLraE1Q5kUBxV856IxmFIqFSOB4CYOIdMVS65/WHvib8vsYDWYEAEKHZvz7HHUsC6yVyDLvt9pwx1Sm2/A+ndfiP3P5+LkJWRw5c8dv9DMtIYL0Ecgy7eyiVyAEEJBICQMlDXU20MxmCZEFTWvfpJ+tW7LbWdWUcY03IEDDdR5x9cHIMu+mZF3aB9BspqwrGjC/7W0EaJRDjUhwld/VdSXrVgYlj/3BCi++w+gMbI2pIdF/xlwNRbryKZUqrv23FuKfR0LBIwn793PcR1Day9Jfn9JUpfXvfpw4p+F1CLZ3eM77zKAnEpp9/XDli6+F0L1vWBwggNt1/e5SoJWPzTlmSpK+U/X5dr0FtGV905TkDEABmVq74fktJdWB82qwZU0IQQHfVz9NC4w/y9vz80bfbVqz9fmMbYABVRzlTTzt9cYdj0x/d/QoxcbPn7EuWtQPY9tG7a4h6p5accfp0A2jVBwojPmx8FkY9zf4XXDkrDGDdk3fnUffU0VcdMwnAno/fT8Gvkf7UnpgBCA81T01pMza7cUdpMiA254JDkpkfXpMBDVgPSeg55bQpoey3q/oMwgnB7wRUM7Bj8YmLO+2W155dCwOwDoIUmXHWUZ1201fFGH1CCKMJi5pTmFgBAFZQOCBeDgAAMEgAnQEqpAFCAD5VKI9Go6KhISOVW4hwColDE+TySqLM36H8lul76y8CdHSgHsB/PfdB80PSJ/l/UA/VTp3fst6gP15/1/9j94D8APdZ6AH8y/3HWhegj5Yf7gfB/+6P7he0Bmvf9a7ev8B0wfsr2uylP7LzW8O/VP6gXrr/Sb8eAT83/pf+68P3U+yAP1P+6TnQfRvYH/oP+H/7fqAf+H+t9H/5//qP/X7h/83/sf/Z4FX9wFva3E0Be5EJ9j2B2gEY03rBMk7gvn1VJ88nGVtzs5BZLzV1iLxmLap59NoGI/ntOYfCAQnuAgVif8J+WIBRmztyIIuyR2vLImaHn24nu6fZcabnN1KeiG+FWD97OxYCmC0Edk4N7Ll6vGyyk4X2jkyf+1juJ+kuxk1HPMrcV2C8xX26ty5e91WK/xGLIMZ9gDfx1y/4BD1VGjXpt/K5CPF3We8tZQMkMiynPlDSzlM/lQvAh1uVAsoG9ifYP3vAZJoYuOgeYfbl6PiyZbL9Wjyu7O9X6Tsdit5mWNt4HqaMOsMoPQ76SiZVLss3vwMTRDNduYYbiQnatS1tvMYWl3QhXWGuBAgjO2Hx7iHranVQx9qrxk/wQiTVH3ZJe52wDTrN8LLMFJh9T/CPV2AAkAT9sQ6DboxIeZTV+wDMx9gkLTDwc10GLr5u9cJyFd0YKqyZjP/dGvrgm+ZrpNfRRCaq/HwyIfowoG+3T/eG32yKdBhfxT21NnrNDHUlnYVuNq91C7BJ7egaH7p4iG9lrVd6sbUJwAD++T6+Xv6PrHexBrIKq4zqN+SfUklo4aSP+M/m6XrVWdztLQOZBVmRK1qYWYDDu/XLQuWZUkYp2az5vV8pG/8wIqB5ai7odG5RO+GSWa9R5cNB6pQsanxpY57zG0bIIs7Dt+5Kkzz+ouENc4jbCKJxFCj9ocTXP3Jzd6KPMzKENB6eixRadKiv2dOGJthbWA9l+XbczMoKBb01CSUDtkxqNmdQ7+2iFEd6HykjajkTWpNvSzzE/CM4O8KAsN9utiLN3UtVvp5dKEjT2ZsBZ4az3CHW1fNXpiS9MtkM1UTKCnj/xrWKlN7ATEmpru+uLYvWu6iLVXyAwJquZMXOAtX1FnblJjwfVi/8+HCu//x4gRkAvkfKhgA2EpkvE4RpSCAf3iTbG0sNsaT8NGkPvQez8BsS2GPy30vCDmiMLhh41J+mEOr4E/DaBvTEIjwKk9KrbZRQIJEEB0b9d9g4UkVJ2tfRK4n90eJVFCxUNWVLyDDfk3shnoC5rbhbDoTHPtNU/AgXevzLmpYruIp71k5NPMvLToVrlcXv10PyzRIkLUbZ35G4l7sDkc6qlqtl51/tHCy8l2pcjDBtadtLTta9LBd8nrRYWUeyRy2UyAzkr31AeAu6F8tovOh8K9ACFdZOESZHl6KU3HhXC4gGCcQLSll6FicP6J+lnmb31i/6iqzBIIRglabdbHI3izojyIzLFDxTsJHqySGUXoEvVrV2g+mflxW96IdLqLGDdO7pD1zn7gZ22TtFhptVChEQ6ciRq75XyYLESCqYLWItuSNEJxEkaF9IZiYSXDgU5EXiXlHe/n/Al/RZADR2v0r3BV4YVzS41kkpAVLvuZu5UTVhgQ1xP0ar9PnCixHL5TZ2W/HQdUsqieE450lN4jLZnC+P0iICrAvD73JMs7BYmOt/EWkuQoNZsvD5wucAXX/jB/74L/35mKAA3sudT610HqrieMRNrnJcLC5k3k6Qlb7jzU1f9JAl2zHXV1Lw0+XSt5zKHASS3KlDSVGitxbXTH72UzGs0Fe6rmlXQwAl4HcMCVFGTeTrwXtfT3qP6yO2d+fWplksacdlBYMkBjmBEgZ4iYkBnA6CjYZr5bU3uekoYa9WENlyPosLiURFs/g3Lox9FtR/5HDAgb1C7RIrP8bTYdqxGOInMbErad0P1cKAvWXUDYG3Epv/fzANfDl0K0ogzCRfmg0j+rNiNCK1tY8YM2QaIAS+ytTBFUmWxW5I0M2sAnBzhgPyTQg+H8UFI/kSMMrRDcofY3LE1LRteveePNp96rfu5lble4M5kzu0dTNIYuxh2mI7uIVnD9mP9d2u0dorTm+rwX6GH+73QkME5xSzn9VJnD8EWodzW2nGO1j9D8ao4/K+viE6yuJee9y3KGOD2dSGJv74Tw2z15XtUX9lfMAne1U0p5aMMF4Di15w50yxK/l1+I4gMMLTxeK7tIru0rbfU+7V9qVlTcF2n0Tl7hut3skmfBaXjPHqsz0QX77FQRs1pX3LZLJm00BJ9b+zcjhq5rEUBw8vOvJNB5jBsx2B3IS9JevAKbmIpdOVQ8MPFVXr+rfNbNd3wdvvHRKjuFvYdSEXt+9p1Ehh34nbtF9UuNg1zTHYP9DM9W4LafoTOvHoHRsrpjvC5vzBHeG9A/FU4wqXIt7TkNICZCD8WWweQegZH8WKZylqM3LKnPYsUAOLVKo383MFg9CeMIGuKByCcCVxm28vFSDnqg0Me/vu2TQPwMD+ecxHhn9LrLdNJMloyneh3fPOWhrypPsxIcIgBMmp0GfLPU/4xPyGzE0ZXxu79nG6dV4BADHdUJI0GtlXt+/+Uyr2GoFo+Ri68d95Rl/Iu/+oXKO44B0Ui616BNuUKugQNv6Jw9SJnZKm1LNJ81bmHhY4IqDfrahzMdoz/OuEKPasJXTmjN9UCi3LPkm4OvGVy8fGY7DttUWZiaOuVYtNmGk8GWPC4ww00M0Re6K6I6X6qFHUrmBFvRjso/8Py0Ga2MJIsW/NnXXy1FoQrsJlUFQL8nqCJj++aKrmZiCWFjja6YwwVdovn+lnVCMiSHNGI73Z0mXgXa5uq0BKMFRe7UnVUwlRfjZQmDCIdanGPIcsRLf5eHwFazGKvRWjr6GhJopDH9h1wm/Hu2/RbsAQNPGtfsbdjSkZO3ehnNXFlBtxtQ86TIRd2LqA5xJFEF/CBnPrN8fyM/oUpT1olM+umrfY6hcTLIf8F/9JX0SlcdOlyjbR4fxe4Qasf4eRQH2KVJx+g9uHWjRg6G43agw4HXLBNDCeKYNWh/00Ba09q/b9lvGh85ku3C8FvW9jccobvoVbcruEt/shEaJjioKp4IM/JaUlfS1E5Art8EtR840LH6IPN6rIVNmFRe+YATl5jzscl6VI0CsBf+cSi8p2i56kuKXi91p7FDp95Yf787ikxC4i0OS5n9rJT94WGFoHlZerNNigtK9tsRry6gKSN/kqiwwZmIB1JpGjNTSv+W7BSEdQ2IarZGePjWgaOSLG7KV9jbmxzh95u28c0wK2uCeFqMvaKqbtQaE7tVMujhW6WabQIKJPipmovmnIE9QnhKRDk0ac7pdIzwqwXf9rfIDY6wAZqPazr6OvE0fa5RofT5eWo2t2kndBqP9f4lz04AjWcGBVXAL7xiAyz/6PzUR5YLd6RlKR1bEac62mCKwywz2hYL3h9ix6derSvgSmLfslEZed+AvT25SSklCXBYxqeo5QxEG3npnp8YOufDXZtIZqXL2TjWgT2ZgWfUgS811TZ52WQyyQ5Xztk93hACCIo05RJw0uvTqRtxl+gtDQ8NNI9jk5FF21eUTb1xdcUm91+ZSHXx2i6hikTJctfNxfbZNBctrEkYhrRbps88eJX+x0TksGLB9kkwk1irfXBH0fN0l0HwMMxA0B3LuLAgWvTnbqsS63iXU91J/Es3cYC+1O9NAktLil6wbSwP2vzgd57FMNN7nuU8xsEjndELRG//THTgV/yG0z/Lhsqdf6/6ghfnSPUi2BgT9MYdQI/86jJ6cKb+6PUY+M2iLLWbiSOUP1WMK1jWOggepk2dMvwgmfdgmD+mWf5zzgUXe12QUsEZh1KvjQXTqYlfy61DL9lpA7IWi2zM+dxB0dbSI0KncJGjrW4ed0AVGr6739pAXEKIAn37dsldZ3ge2x+5MCo2nPLXX2UHa5us0yDepShdaAC/9fFv4brpNiCsSyEzyWtViOFwg8GE0lWnEGkv3Xvr9TvG6iRdw3Q84BKwNeLlP/9LeIqg2BSesd1ZVIV/g1/9WsGMjpTpXLhnzeEcm67Sj1G/vWkDjYS3+RAqxrS1uivK8NQjvIBQWX55E1Q3pp1RPt/HRoXX1ewX+pjMrSWiOrXbIgEh0TbDviZG9KrchMWMYEdj++MOOj31nBzP67HdqsSjnfaBNG/pEFr5DGdfy+RCnTnTrj0mKEAjYNOVwD4TfAlDs8SWkYxn5X72H0ybqk1tIWVmbiwG3p29CherLfuxGtLNc+JAaSkreFDBcOKTPkdFKg7JUifQq86Cc2IeoAggNgh/uy7+oj4FsCtX/ebpKMxzu/fKQor8lX7DrxeY8vvtXilai7CBWQYO0edKJ0A31o0H2HYs3SdvsDEHnfo0WsbzokU40X5C/BCYbWkUzVpaSTnivM7MHKenfM5iSSMZIyLdqwSBx2POYKLSXivGc6DAUd+yG9WpjhV+FvS8oeu2d37px0NU4Gt+sfDMS2v77TPX0HBYpEUz23KDNeTX5nv9VgjIH3iZ5LBDFiFfkORjee72gM/mf5S3H/x23ZiN3eOzaicBjfrZsxagDKOyX8Rnql44O41ewFmn+0Za8jB7NtquQE5mcegtvOctMxCuE1RoVhQUNDrB2/2a1UMSVwAA9Y6BFV76l/7H2N1t26GSiN/wVX1WQtWlMU1XQtcCLO7kbUYggQCpKUdssxYguUEp3jax+nA4QrJfXOq2/NHr/hFUXIhpcuy1qYCbLgkI/5/ijOiF7SW6OAQhCp7RHQtKo/k+r2d302/DhHhWhlT4TrbBv/MRgAAT+7T8lzz9KaH/2NYyxQMZvTwvux/zMENe/HE3iVXF6NSktb485qMK6AprOJXhf5oIAAAAAA"
};
const imgBytes = k => Uint8Array.from(atob(IMGS[k]), c => c.charCodeAt(0));

export default {
  async fetch(req, env) {
    const u = new URL(req.url), p = u.pathname;
    const a = asset(p); if (a) return a;
    if (!env.APP_PASSWORD) return shell('<h1>Configuration</h1><p>Le mot de passe n’est pas encore défini. Dans Cloudflare, ajoute le secret <b>APP_PASSWORD</b> à ce Worker, puis déploie à nouveau.</p>', 503);
    if (p === "/login") return login(req, env);
    if (p === "/logout") return new Response(null, { status: 302, headers: { location: "/login", "cache-control": "no-store", "set-cookie": COOKIE + "=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0" } });
    if (!(await okSession(req, env))) return p.startsWith("/api/") ? J({ error: "non connecté" }, 401) : new Response(null, { status: 302, headers: { location: "/login", "cache-control": "no-store" } });
    const im = p.match(/^\/img\/(\w+)\.webp$/);
    if (im && IMGS[im[1]]) return new Response(imgBytes(im[1]), { headers: { "content-type": "image/webp", "cache-control": "private, max-age=604800" } });
    try {
      if (p === "/api/hist") return await histApi(req, env, u);
      if (p === "/api/compo") return await compoApi(req, env, u);
      if (p === "/api/train") return J({ trips: await train(u.searchParams.get("num") || "", u.searchParams.get("date") || "") });
      if (p === "/api/alertes") return J({ alertes: await alertes(u.searchParams.get("num") || "") });
      if (p === "/api/gare") return J(await gare((u.searchParams.get("uic") || "").replace(/\D/g, "")));
    } catch (e) { return J({ error: e.message }, 500); }
    return new Response(HTML, { headers: { "content-type": "text/html;charset=utf-8", "cache-control": "no-store" } });
  },
};
