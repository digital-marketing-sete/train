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
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css">
<style>
:root{--navy:#0b1d3a;--navy2:#14305c;--red:#c8102e;--bg:#f2f4f8;--card:#fff;--tx:#14213d;--mut:#6b778c;--ok:#1a8f4c;--warn:#e07b00;--bad:#c8102e}
/* iPhone : bandeau collé en haut et fond de page bleu, pour que la zone de la Dynamic Island soit bleue.
   Ne pas remettre « black-translucent » : iOS 26 ajoute alors un voile flou clair en haut. */
html{background:var(--navy);scroll-padding-top:calc(90px + env(safe-area-inset-top))}
*{box-sizing:border-box}body{margin:0;min-height:100vh;display:flex;flex-direction:column;font-family:system-ui,Segoe UI,Roboto,sans-serif;background:var(--navy);color:var(--tx)}
header{position:sticky;top:0;z-index:1100;background-color:var(--navy);color:#fff;padding:calc(14px + env(safe-area-inset-top)) 16px 14px;border-bottom:4px solid var(--red);display:flex;justify-content:space-between;align-items:center}
/* appli installée sur iPhone : iOS floute le haut du bandeau, on descend le titre et le bouton sous ce flou */
@supports (-webkit-touch-callout:none){@media (display-mode:standalone){header{padding-top:calc(32px + env(safe-area-inset-top));padding-bottom:10px}html{scroll-padding-top:calc(105px + env(safe-area-inset-top))}}}
.carte{display:flex;align-items:center;gap:14px;background:linear-gradient(135deg,var(--navy),var(--navy2));color:#fff;border-radius:14px;padding:14px 16px;margin:0 0 14px;text-decoration:none;box-shadow:0 3px 10px #0b1c3d33}.carte i{font-style:normal;font-size:28px;line-height:1}.carte span{flex:1;font-size:16px;font-weight:700;line-height:1.3}.carte small{display:block;font-size:13px;font-weight:400;opacity:.8}.carte::after{content:"›";font-size:28px;line-height:1}.carte:active{opacity:.8}
header h1{font-size:18px;margin:0}header small{opacity:.7}
main{flex:1 0 auto;width:100%;background:var(--bg);padding:12px max(12px,calc(50% - 478px)) 52px}
.card{background:var(--card);border-radius:14px;padding:14px;margin-bottom:12px;box-shadow:0 1px 4px #0001}
h2{font-size:15px;margin:0 0 10px;color:var(--navy);text-transform:uppercase;letter-spacing:.04em}
button,.btn{background:var(--red);color:#fff;border:0;border-radius:10px;padding:11px 16px;font-size:15px;font-weight:600;cursor:pointer}
button.alt{background:var(--navy2)}
input{padding:10px;border:1px solid #ccd3df;border-radius:8px;font-size:15px;width:100%}
input[type=date],input[type=time]{-webkit-appearance:none;appearance:none;display:block;min-width:0;max-width:100%;height:42px;background:#fff;color:var(--tx);font-family:inherit}input[type=date]::-webkit-date-and-time-value,input[type=time]::-webkit-date-and-time-value{text-align:left}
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
#nav{display:flex;gap:6px;margin-bottom:12px}#nav button{flex:1;background:#fff;color:var(--navy);border:1px solid #ccd3df;padding:8px 2px;font-size:13px;line-height:1.3}#nav button i{display:block;font-style:normal;font-size:18px}#nav button.on{background:var(--navy);color:#fff;border-color:var(--navy)}
details{margin:8px 0;border-top:1px solid #e3e7ef;padding-top:8px}summary{font-weight:700;cursor:pointer;color:var(--navy)}details li,details p{font-size:14px;line-height:1.45}
table{border-collapse:collapse;width:100%;font-size:13px}td,th{border:1px solid #d5dbe6;padding:5px;text-align:left}a{color:var(--navy)}
a.btn{display:inline-block;text-decoration:none;padding:11px 14px;margin:4px 6px 4px 0;font-size:14px}a.btn.alt{background:var(--navy2)}
#aseg{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:12px}#aseg .chip{margin:0;padding:12px 6px;font-size:15px}
#gpick{display:grid;gap:8px}#gpick button{background:#fff;color:var(--navy);border:2px solid #ccd3df;text-align:left}#gpick button.on{border-color:var(--red);background:#fff4f6}
#gsteps h3{margin:14px 0 4px;color:var(--navy);font-size:17px}#gsteps ol{padding-left:22px;margin:6px 0}#gsteps li{margin:9px 0;font-size:15px;line-height:1.45}.note{background:#fff7e6;border-left:4px solid var(--warn);padding:8px 10px;font-size:13px;margin:8px 0}
.chip{background:#fff;color:var(--navy);border:2px solid #ccd3df;padding:8px 10px;margin:3px 4px 3px 0;font-size:14px}.chip.on{border-color:var(--red);background:#fff4f6}
.disc{font-size:11px;color:var(--mut);text-align:center;margin-top:16px}
.tpic{display:block;width:100%;max-width:620px;height:auto;margin:2px auto 8px}.tpic.cut{-webkit-mask-image:linear-gradient(90deg,#000 92%,transparent);mask-image:linear-gradient(90deg,#000 92%,transparent)}
/* plein écran : plan seul (.plan) ou mode voyage */
#toast{z-index:1300}
#mapbox{position:relative}#mapbox>button{position:absolute;right:10px;top:10px;z-index:500;background:#fff;color:var(--navy);padding:9px 12px;font-size:14px;box-shadow:0 1px 6px #0005}
html.fs-on,html.fs-on body{overflow:hidden}
#fs{position:fixed;inset:0;z-index:1200;background:var(--navy);display:flex;flex-direction:column;color:var(--tx)}#fs.hidden{display:none}
#fs-top{display:flex;align-items:center;gap:8px;color:#fff;padding:calc(8px + env(safe-area-inset-top)) calc(10px + env(safe-area-inset-right)) 8px calc(12px + env(safe-area-inset-left))}
#fs-top>div{flex:1;min-width:0}#fs-top b{display:block;font-size:15px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#fs-top small{display:block;font-size:12px;opacity:.8;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#fs-top button{flex:none;width:44px;height:44px;padding:0;font-size:19px;background:#ffffff1f}
#fs-main{flex:1;min-height:0;display:flex;flex-direction:column}
#fs-map{flex:1;min-height:0;position:relative;background:#dfe5ee}#fs-map #map{height:100%;border-radius:0}
#fs-no{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;text-align:center;padding:20px;color:var(--mut)}
#fs-no.hidden{display:none}.fs-on #toast{bottom:auto;top:calc(72px + env(safe-area-inset-top))}
#fs-btn{position:absolute;right:10px;bottom:24px;z-index:500;display:flex;flex-direction:column;gap:8px;align-items:flex-end}#fs-btn button{background:#fff;color:var(--navy);padding:10px 12px;font-size:14px;box-shadow:0 1px 6px #0005}#fs-btn button.on{background:#1a73e8;color:#fff}
#fs-pan{background:var(--card);padding:10px calc(14px + env(safe-area-inset-right)) calc(10px + env(safe-area-inset-bottom)) calc(14px + env(safe-area-inset-left))}
.plan #fs-pan{display:none}
#fs-al{background:#fff7e6;border-left:4px solid var(--warn);border-radius:8px;padding:7px 10px;font-size:14px;line-height:1.35;margin-bottom:8px}
#fs-2{display:grid;grid-template-columns:1fr 1.25fr;gap:8px;text-align:center}#fs-2 small{display:block;color:var(--mut);font-size:12px}#fs-2 b{display:block;font-size:42px;line-height:1.05;font-weight:800;color:var(--navy);font-variant-numeric:tabular-nums}#fs-2 #fs-r{font-size:30px;line-height:44px;white-space:nowrap}
#fs-bar{height:8px;border-radius:9px;background:#dfe5ee;margin:10px 0 4px;overflow:hidden}#fs-bar i{display:block;height:100%;width:0;background:var(--red)}
.fs-l{display:flex;justify-content:space-between;gap:10px;font-size:13px;color:var(--mut)}.fs-l span:last-child{text-align:right}
#fs-nx{display:flex;justify-content:space-between;align-items:center;gap:8px;background:var(--bg);border-radius:10px;padding:8px 10px;margin:8px 0 0}#fs-nx small{display:block;color:var(--mut);font-size:12px}#fs-nx b{font-size:17px}#fs-nx>div:last-child{text-align:right;flex:none}
#fs-ch{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}#fs-ch span{background:var(--bg);border-radius:20px;padding:5px 10px;font-size:13px;font-weight:600}#fs-ch .w{background:#fff0e0;color:#a35400}
@media (max-height:600px) and (orientation:portrait){#fs-2 b{font-size:32px}#fs-2 #fs-r{font-size:24px;line-height:34px}#fs-ch span{padding:3px 8px;font-size:12px}}
@media (orientation:landscape){#fs-main{flex-direction:row}#fs-pan{width:46%;max-width:480px;overflow:auto;padding-left:14px}#fs-map{min-width:0}}
@media (orientation:landscape) and (max-height:480px){#fs-top{padding-top:calc(4px + env(safe-area-inset-top));padding-bottom:4px}#fs-top button{height:38px}#fs-pan{padding-top:8px;padding-bottom:calc(6px + env(safe-area-inset-bottom))}#fs-al{font-size:13px;padding:4px 8px;margin-bottom:5px}#fs-2 b{font-size:30px}#fs-2 #fs-r{font-size:24px;line-height:32px}#fs-bar{margin:6px 0 3px;height:6px}#fs-nx{padding:5px 10px;margin-top:5px}#fs-nx b{font-size:15px}#fs-ch{margin-top:6px;gap:4px}#fs-ch span{padding:3px 8px;font-size:12px}}
@supports (-webkit-touch-callout:none){@media (display-mode:standalone) and (orientation:portrait){#fs-top{padding-top:calc(24px + env(safe-area-inset-top))}.fs-on #toast{top:calc(88px + env(safe-area-inset-top))}}}
.hidden{display:none}
</style></head><body>
<header style="display:flex;align-items:center;justify-content:space-between;gap:10px"><div><h1>🚆 Mon Voyage Train</h1><small>suivi de trajet · <a href="/logout" style="color:#fff">Déconnexion</a></small></div><button id="snd" type="button" style="flex:none;background:transparent;color:#fff;border:1px solid #ffffff80;padding:9px 12px;font-size:14px;white-space:nowrap">🔊 Son activé</button></header>
<main>
<nav id="nav"><button data-v="suivi" class="on"><i>🚆</i>Suivi</button><button data-v="historique"><i>🕘</i>Historique</button><button data-v="droits"><i>⚖️</i>Mes droits</button><button data-v="aide"><i>📖</i>Aide</button></nav>
<p id="off" class="hidden" style="margin:0 0 12px;background:#fff7e6;border-left:4px solid var(--warn);padding:10px 12px;border-radius:8px;font-size:14px">📶 Pas de connexion : tu vois les derniers horaires connus. Ils se mettront à jour au retour du réseau.</p>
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
 <div class="row" style="margin-top:8px"><div><small>Ma gare de départ (facultatif)</small><input id="gdep" placeholder="ex : Perpignan"></div><div><small>Ma gare d’arrivée (facultatif)</small><input id="garr" placeholder="ex : Agde"></div><div><small>Heure de départ (facultatif)</small><input id="gtime" type="time"></div></div>
 <p style="display:flex;flex-wrap:wrap;gap:8px"><button id="go">Suivre ce train</button><button class="alt" id="plan">📅 Enregistrer pour plus tard</button></p>
 <label class="drop" style="display:block;cursor:pointer;margin-top:6px">🚆 Importer la composition d’un train : touche ici pour choisir une capture de l’appli SNCF<input type="file" id="cfile" accept="image/*" class="hidden"></label>
 <p id="err" style="color:var(--bad)"></p>
</section>
<section class="card hidden" id="cform"></section>
<section class="card" id="voy"><h2>📅 Mes prochains voyages</h2><div id="voyL"></div>
 <p style="margin:10px 0 0"><button class="alt" id="notif">🔔 Activer les notifications</button></p>
 <p id="notifMsg" style="margin:6px 0 0;font-size:12px;color:var(--mut);line-height:1.5"></p></section>

<div id="trip" class="hidden">
 <div class="hero">
  <div class="route"><div><b id="from">—</b><span id="dep"></span></div><div style="font-size:24px">➜</div><div style="text-align:right"><b id="to">—</b><span id="arr"></span></div></div>
  <p style="margin:12px 0 0"><span class="badge grey" id="status">…</span> <span id="statusTxt" style="margin-left:6px"></span><br><small id="fresh" style="opacity:.75"></small></p>
 </div>
 <div id="live" class="card hidden"></div>
 <section class="card hidden" id="rights" style="border-left:5px solid var(--warn)"><h2>⚖️ Tes droits</h2><div id="rightsB"></div><p style="margin:8px 0 0;font-size:13px">Type de train incorrect ? <select id="rtype" style="width:auto"><option value="">Choisir…</option><option value="tgv">TGV INOUI / Intercités</option><option value="ouigo">OUIGO</option><option value="lio">TER liO (Occitanie)</option><option value="ter">Autre TER ou autre train</option></select></p><p style="margin:8px 0 0"><button class="alt" id="seeR">Voir le détail</button></p></section>
 <section class="card hidden" id="connc"><h2>Correspondance</h2><div id="conn"></div></section>
 <section class="card hidden" id="disc"><h2>Perturbations</h2><div id="dis"></div></section>
 <section class="card"><div id="mapbox"><div id="map"></div><button type="button" id="mapfs">⛶ Plein écran</button></div><p id="mapmsg" style="font-size:12px;color:var(--mut);margin:6px 0 0"></p>
  <div class="dash"><div class="speed"><div class="n" id="spd">–</div><small id="spdSrc">km/h</small></div>
   <div class="remain"><small>Temps restant</small><div class="r" id="remain">–</div><div class="at" id="arrAt"></div></div></div>
  <p style="margin:10px 0 0;display:flex;flex-wrap:wrap;gap:8px"><button id="voyfs">🚄 Mode voyage</button><button class="alt" id="gps">📡 Je suis dans le train (GPS)</button></p></section>
 <section class="card"><h2>Mon trajet</h2><div class="row"><div><small>Je monte à</small><select id="sdep"></select></div><div><small>Je descends à</small><select id="sarr"></select></div></div></section>
 <section class="card"><h2>Le train</h2><div id="compo"></div><div class="grid" id="info"></div></section>
 <section class="card"><h2>Tous les arrêts</h2><ul class="tl" id="tl"></ul></section>
</div>
<a class="carte" href="https://mmt.vsct.fr/sites/default/files/swt/COCT/2026-03/Re%CC%81seau%20ferroviaire%20Occitanie%20avr%202025%20-%2050x50cm_police%2031%20Nouveau%20logo.pdf" target="_blank" rel="noopener"><i>🗺️</i><span>Carte du réseau Occitanie<small>Toutes les lignes de train, en PDF</small></span></a>
</div>
<div id="v-historique" class="hidden"></div>
<div id="v-aide" class="hidden"><div id="aseg"><button type="button" class="chip on" data-a="appli">📱 L’appli</button><button type="button" class="chip" data-a="rail">🤫 Secrets du rail</button></div><section class="card"><h2 id="aideT">📖 Tout ce que fait l’appli</h2><p style="margin:0 0 10px;font-size:14px;line-height:1.5">Touche un titre pour ouvrir l’explication.</p><input id="aq" type="search" placeholder="Rechercher : retard, billet, GPS…" aria-label="Rechercher une fonction"></section><div id="aideL"></div></div>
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
<div id="fs" class="hidden" role="dialog" aria-label="Plein écran">
 <div id="fs-top"><div><b id="fs-t"></b><small id="fs-s"></small></div><button type="button" id="fs-m"></button><button type="button" id="fs-snd"></button><button type="button" id="fs-x" title="Quitter le plein écran" aria-label="Quitter le plein écran">✕</button></div>
 <div id="fs-main"><div id="fs-map"><div id="fs-no">Plan indisponible hors connexion.</div><div id="fs-btn"><button type="button" id="fs-g">📡 GPS</button><button type="button" id="fs-c"></button></div></div>
 <div id="fs-pan"><div id="fs-al" class="hidden"></div>
  <div id="fs-2"><div><small id="fs-vs">km/h</small><b id="fs-v">–</b></div><div><small id="fs-rl">Temps restant</small><b id="fs-r">–</b></div></div>
  <div id="fs-bar"><i></i></div><div class="fs-l"><span id="fs-a"></span><span id="fs-b"></span></div>
  <div id="fs-nx"></div><div id="fs-ch"></div></div></div>
</div>
<div id="toast" role="status"></div>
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

function toast(m){const t=$('#toast');t.textContent=m;t.style.display='block';clearTimeout(toast.t);toast.t=setTimeout(()=>t.style.display='none',9000)}
function pushLive(m){J.live=(J.live||[]).concat({t:Date.now(),m}).slice(-4);renderLive();try{save()}catch(e){}}
function renderLive(){const l=J.live||[];$('#live').classList.toggle('hidden',!l.length);
 $('#live').innerHTML=l.slice().reverse().map((x,i)=>'<p'+(i?' style="opacity:.6"':'')+'><b>'+hm(x.t)+'</b> · '+x.m+'</p>').join('')}
// son des alertes (voix + notifications) : choix gardé sur l'appareil
let muted=false;try{muted=localStorage.getItem('muet')==='1'}catch(e){}
function sndShow(){const b=$('#snd');b.textContent=muted?'🔇 Son coupé':'🔊 Son activé';b.title=muted?'Toucher pour activer le son':'Toucher pour couper le son';b.style.opacity=muted?'.75':'1';const f=$('#fs-snd');f.textContent=muted?'🔇':'🔊';f.title=b.title;f.setAttribute('aria-label',b.title)}
$('#snd').onclick=()=>{muted=!muted;try{localStorage.setItem('muet',muted?'1':'0');if(muted)speechSynthesis.cancel()}catch(e){}sndShow();toast(muted?'Son coupé : les alertes restent affichées à l’écran.':'Son activé : les alertes seront lues à voix haute.')};
sndShow();
function alertUser(m){pushLive(m);toast(m);try{navigator.vibrate&&navigator.vibrate([300,150,300])}catch(e){}
 try{if(!pushOn&&Notification.permission==='granted')new Notification('Mon Voyage Train',{body:m,silent:muted})}catch(e){}
 if(!muted)try{const u=new SpeechSynthesisUtterance(m);u.lang='fr-FR';speechSynthesis.speak(u)}catch(e){}}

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
 $('#gtime').value=hh[0]?hh[0].replace('h',':').padStart(5,'0'):'';
 if(st){$('#gdep').value=st[1].trim();$('#garr').value=st[2].trim()}
 const all=[...new Set([...T.matchAll(/train\s+(?:[lLiI1][iIlL1][oO0]\s*)?(?:n°\s*)?(\d{3,6})/gi)].map(x=>x[1]))];
 if(!all.length&&n)all.push(n);
 if(all.length)$('#num').value=all.join(' + ');if(d)$('#date').value=d;if(v||p)$('#seat').value=(v?v[1]:'?')+' / '+(p?p[1]:'?');
 J.scan=all.length?tripKey(all,$('#date').value):'?'; // « ? » : numéro illisible, le billet vaut pour le prochain numéro saisi
 J.family=/\bZOU\b/i.test(T)?'zou':/\bli[oO0]\b|Occitanie/i.test(T)?'lio':/R[ée]gion\s*Sud|PACA|Provence/i.test(T)?'tersud':/\bNOMAD\b/i.test(T)?'nomad':/OUIGO\s+Train\s+Classique/i.test(T)?'ouigoclassique':/INTERCIT[ÉE]S?\s+de\s+nuit/i.test(T)?'nuit':/INTERCIT/i.test(T)?'inter':/LYRIA/i.test(T)?'lyria':/EUROSTAR|THALYS/i.test(T)?'eurostar':/FRECCIAROSSA/i.test(T)?'frecciarossa':/\bAVLO\b/i.test(T)?'avlo':/\bRENFE\b/i.test(T)?'ave':'';
 J.ticketType=/TGV\s*INOUI/i.test(T)?'TGV INOUI':/OUIGO/i.test(T)?'OUIGO':/INTERCIT/i.test(T)?'INTERCITES':J.family==='lio'?'TER liO':(/\bTER\b|\bZOU\b/i.test(T)||J.family==='zou'||J.family==='tersud'||J.family==='nomad')?'TER':/TGV/i.test(T)?'TGV':'';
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
// choix manuel du train (image et type) : mémorisé par voyage (date + numéro), jamais repris pour un autre voyage
const tripKey=(n,d)=>n.map(nn).join('+')+'|'+d;
function picks(){try{return JSON.parse(localStorage.getItem('picks')||'{}')||{}}catch(e){return{}}}
function pickSet(v){const a=picks(),id=J.date+'|'+nn(J.num);a[id]={...a[id],...v,ts:Date.now()};
 try{localStorage.setItem('picks',JSON.stringify(Object.fromEntries(Object.entries(a).sort((x,y)=>y[1].ts-x[1].ts).slice(0,50))))}catch(e){}pickLoad()}
function pickLoad(){const v=picks()[J.date+'|'+nn(J.num)]||{};J.imgKey=v.k||'';J.man=v.t||''}
// infos lues sur un billet : valables seulement pour ce billet
function scanCheck(){if(J.scan==='?')J.scan=tripKey(J.nums||[],J.date);if(J.scan!==tripKey(J.nums||[],J.date)){J.family='';J.ticketType='';J.scan=''}}
function build(t){pickLoad();J.canceled=!!t.canceled;J.mode=t.route||'';J.headsign=J.num;J.type=J.man||J.ticketType||t.kind||(nn(J.num).length>=5?'TER':'');J.compo=t.compo||null;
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
function start(){UP=Date.now();$('#trip').classList.remove('hidden');draw();if(timer)clearInterval(timer);timer=setInterval(refresh,60000);if(!window._tk)window._tk=setInterval(tick,1000);loadCompo().then(()=>draw(true));awake();save();voyFollow()}
async function load(){
 const date=$('#date').value;$('#err').textContent='';clearTimeout(retry);
 const nums=$('#num').value.split(/[^0-9]+/).filter(x=>x.length>=3);
 if(!nums.length||!date){$('#err').textContent='Renseigne le numéro et la date.';return}
 J={...J,nums,date,dis:[],live:[]};scanCheck();
 try{let t=null;for(let k=0;k<nums.length&&!t;k++){J.k=k;J.num=nums[k];t=await fetchTrip()}
  if(!t){$('#err').textContent='Train pas encore dans le flux (il apparaît environ 1 h avant son passage). '+(pushOn?'Il est enregistré : tu peux fermer l’appli, une notification te préviendra.':'Nouvel essai chaque minute… Tu peux aussi toucher « Enregistrer pour plus tard ».');if(pushOn)voyPut();retry=setTimeout(load,60000);return}
  await stops(t);build(t);
  if(!S.length){if(J.canceled)cancelNoStops(date);else $('#err').textContent='Aucun arrêt exploitable pour ce train.';return}
  M.a=null;M.b=null;setMine();await findConn();if(J.cn&&J.cn.id&&!M.b)M.b=J.cn.id;
  await alerts(true);start();
 }catch(e){$('#err').textContent=navigator.onLine===false||/fetch|load failed|network/i.test(e.message)?'Pas de connexion : réessaie quand le réseau revient.':'Erreur : '+e.message}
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
 if(c==='lio'&&d>=30)return'Retard de '+d+' min : pas d’indemnisation en train liO. Si tu dois prouver ton retard (travail, école, rendez-vous), tu peux demander un justificatif.';
 return''}
function droitsHtml(c,d,can,compact){const it=[],p=pctOf(c,d);
 const head='<div style="background:var(--bg);border-radius:10px;padding:9px 11px;font-size:14px;line-height:1.55"><b>Type de train :</b> '+NOMS[c]+(c==='autre'?' <i>(droit européen appliqué par défaut)</i>':'')+'<br><b>Règle appliquée :</b> '+regle(c)+'<br><b>Taux estimé :</b> '+(can?'voir ci-dessous':p?'<b>'+p+' %</b> du prix du billet':c==='lio'?'0 % (non prévu en train liO)':'0 % (seuil pas atteint)')+'</div>';
 if(can){
  if(c==='lio'){it.push('<b>Train supprimé</b> : demande le <b>remboursement de ton billet</b> par une réclamation. La page officielle TER Occitanie ne garantit aucune compensation.');
   it.push('Ton billet liO est valable <b>toute la journée sur tous les trains et cars du trajet</b> : prends le prochain train ou car.');
   it.push(btn(LK.just,'📄 Mon justificatif de suppression')+btn(LK.rec,'✉️ Ma réclamation',1))}
  else{it.push('<b>Train supprimé</b> : tu choisis entre le <b>remboursement intégral</b> de ton billet et un <b>réacheminement gratuit</b> vers ta destination (au plus tôt, ou plus tard à ta convenance).');
   it.push('Assistance gratuite : repas et boissons en quantité raisonnable, hébergement et transport si une nuit est nécessaire (quand c’est possible).');
   it.push('Si rien ne t’est proposé dans les <b>100 min</b> après l’heure de départ du train supprimé, tu peux t’organiser seul (autre train, car, taxi) et demander le remboursement des frais appropriés.')}}
 else if(c==='tgv'){if(d>=30)it.push('Retard de <b>'+d+' min</b> : tu peux <b>activer la garantie G30</b>. Elle se demande sur le site officiel de la SNCF, en ligne ou par courrier.<br>'+btn(LK.g30,'💶 Activer la garantie G30'));else if(d>0)it.push('Pas encore de compensation : la garantie G30 démarre à <b>30 min</b> de retard à l’arrivée.')}
 else if(c==='ouigo'){if(p)it.push('Retard de <b>'+d+' min</b> : compensation en <b>bons d’achat</b>, versée automatiquement ; sans nouvelles 15 jours après le voyage, contacte le service client OUIGO.');else if(d>0)it.push('Pas encore de compensation : OUIGO démarre à <b>60 min</b> de retard.')}
 else if(c==='lio'){if(d>=30)it.push('Retard de <b>'+d+' min</b> : <b>pas d’indemnisation</b> en train liO. Si tu dois <b>prouver ton retard</b> (travail, école, rendez-vous), tu peux demander un <b>justificatif</b>. Il ne donne pas droit à un remboursement.<br>'+btn(LK.just,'📄 Mon justificatif de retard')+btn(LK.rec,'✉️ Ma réclamation',1));else if(d>0)it.push('Retard de '+d+' min : rien à demander à ce stade.')}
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
function cloudPut(r){if(hcloud===false)return;const sig=[r.type,r.delay,r.canceled,r.arrReal,r.from,r.to].join('|');if(hsent[r.id]===sig)return;hsent[r.id]=sig;
 fetch('/api/hist',{method:'PUT',headers:{'content-type':'application/json'},body:JSON.stringify(r)}).then(x=>{if(!x.ok){delete hsent[r.id];if(x.status===503)hcloud=false}}).catch(()=>{delete hsent[r.id]})}
async function syncHist(){try{const r=await fetch('/api/hist');if(r.status===503){hcloud=false;if(!$('#v-historique').classList.contains('hidden'))renderHist();return}if(!r.ok)return;hcloud=true;
 const del=JSON.parse(localStorage.getItem('hdel')||'[]');
 if(del.length){for(const id of del)await fetch('/api/hist?id='+encodeURIComponent(id),{method:'DELETE'});localStorage.removeItem('hdel');return syncHist()}
 const c=(await r.json()).hist||[],m={},up=[];for(const x of c)m[x.id]=x;
 for(const x of histGet()){const y=m[x.id];if(!y||(x.ts||0)>(y.ts||0)){m[x.id]=x;up.push(x)}}
 if(up.length)await fetch('/api/hist',{method:'PUT',headers:{'content-type':'application/json'},body:JSON.stringify(up)});
 histSet(Object.values(m).sort((a,b)=>(b.date||'').localeCompare(a.date||'')||(b.ts||0)-(a.ts||0)));
 if(!histEd&&!histCl&&!$('#v-historique').classList.contains('hidden'))renderHist()}catch(e){}}
async function histDel(ids,all){histSet(all?[]:histGet().filter(x=>!ids.includes(x.id)));
 try{const rs=all?[await fetch('/api/hist?all=1',{method:'DELETE'})]:await Promise.all(ids.map(id=>fetch('/api/hist?id='+encodeURIComponent(id),{method:'DELETE'})));if(rs.some(x=>!x.ok&&x.status!==503))throw 0}
 catch(e){localStorage.setItem('hdel',JSON.stringify(JSON.parse(localStorage.getItem('hdel')||'[]').concat(ids)))}}
function upHist(){if(!S.length||!J.num)return;const I=ix(),F=S[I.a],L=S[I.b];let dist=0;for(let i=I.a+1;i<=I.b;i++){const d=legKm(S[i-1],S[i]);if(d==d)dist+=d}
 if((histGet().find(x=>x.id===J.date+'|'+J.num)||{}).man)return;
 histPut({id:J.date+'|'+J.num,date:J.date,num:J.num,type:J.type||'',from:F.name,to:L.name,dep:F.bDep,arr:L.bArr,arrReal:L.arr,delay:L.dArr,canceled:!!J.canceled,dist:Math.round(dist),ts:Date.now()})}
function cancelNoStops(date){$('#err').textContent='Ce train est signalé comme SUPPRIMÉ. Consulte l’onglet « Mes droits ».';
 histPut({id:date+'|'+J.num,date,num:J.num,type:J.type||J.ticketType||'',from:$('#gdep').value,to:$('#garr').value,canceled:true,delay:0,ts:Date.now()});
 alertUser(short(cat(J.type),0,true));$('#rc').checked=true;if(cat(J.type)!=='autre')$('#rt').value=cat(J.type);show('droits')}
// réclamation préparée : texte à copier dans le formulaire officiel
let histCl='';
function claimText(x){const c=cat(x.type),d=x.delay||0,can=!!x.canceled,dt=new Date(x.date+'T12:00:00').toLocaleDateString('fr-FR',{day:'numeric',month:'long',year:'numeric'}),V=[];
 V.push('Objet : '+(can?'train supprimé':'retard de '+d+' min')+', train '+x.num+' du '+dt,'','Bonjour,','');
 V.push('Le '+dt+', j’avais un billet pour le train '+(x.type?x.type+' ':'')+'n° '+x.num+(x.from&&x.to?', de '+x.from+' à '+x.to:'')+(x.dep?', départ prévu à '+hm(x.dep)+(x.arr?' et arrivée prévue à '+hm(x.arr):''):'')+'.');
 V.push(can?'Ce train a été supprimé.':'Je suis arrivé(e) avec environ '+d+' min de retard'+(x.arrReal?', vers '+hm(x.arrReal)+' au lieu de '+hm(x.arrReal-d*60000):'')+'.','');
 V.push(can?'Je vous demande le remboursement de mon billet, ainsi que toute compensation à laquelle j’ai droit.':
  c==='tgv'?'Je vous demande la compensation prévue par la garantie G30.':c==='ouigo'?'Je vous demande la compensation prévue par les conditions OUIGO pour ce retard.':
  c==='lio'?'Je sais que les trains liO ne prévoient pas de compensation automatique pour un retard. Au vu du désagrément subi, je vous demande d’étudier un geste commercial.':
  'Je vous demande l’indemnisation prévue pour ce retard, notamment par le règlement (UE) 2021/782 s’il s’applique à ce trajet.');
 V.push('','Référence du dossier ou du billet : [à compléter]','Prix payé : [à compléter]','','Vous trouverez mon billet en pièce jointe.','','Cordialement,','[Prénom et nom]');return V.join('\n')}
function claimForm(x){const c=cat(x.type),u={tgv:LK.g30,ouigo:LK.sv,ter:LK.sv,lio:LK.rec}[c];
 return'<div style="border-top:1px solid #e3e7ef;margin-top:10px;padding-top:10px"><p style="margin:0 0 6px;font-size:13px;line-height:1.5">Vérifie le texte et remplace les passages entre [ ]. '+(c==='ouigo'&&!x.canceled?'<b>OUIGO verse normalement la compensation sans démarche</b> : écris seulement si tu n’as rien reçu après 15 jours. ':c==='lio'&&!x.canceled?'<b>Aucune compensation n’est prévue</b> pour un retard liO : c’est une simple demande de geste commercial. ':'')+'Les heures viennent de l’appli : compare-les à ton billet.</p><textarea id="cl-t" rows="16" style="width:100%;padding:10px;border:1px solid #ccd3df;border-radius:8px;font:14px/1.45 inherit;font-family:inherit">'+esc(claimText(x))+'</textarea><p style="margin:8px 0 0"><button data-cp="1">📋 Copier le texte</button> '+(u?btn(u,'Ouvrir le formulaire officiel',1):'<br><small style="color:var(--mut)">À envoyer au service client du transporteur indiqué sur ton billet.</small> ')+(c==='lio'?'<button class="alt" data-rec="1">Voir les étapes</button> ':'')+'<button class="alt" data-no="1">Fermer</button></p></div>'}
async function claimCopy(){const t=$('#cl-t');try{await navigator.clipboard.writeText(t.value)}catch(e){t.focus();t.select();if(!document.execCommand('copy')){toast('Copie impossible : sélectionne le texte à la main.');return}}toast('Texte copié ✔ Colle-le dans le formulaire officiel.')}
// sauvegarde de l'historique : fichier CSV lisible dans Excel ou Numbers, et restauration
const CSV=[['Date','date'],['Train','num'],['Type','type'],['Départ','from'],['Arrivée','to'],['Départ prévu','dep','t'],['Arrivée prévue','arr','t'],['Arrivée réelle','arrReal','t'],['Retard (min)','delay','n'],['Retard max (min)','max','n'],['Supprimé','canceled','b'],['Distance (km)','dist','n'],['Corrigé à la main','man','b']];
const p2=n=>String(n).padStart(2,'0'),tCsv=v=>{const d=new Date(v);return d.getFullYear()+'-'+p2(d.getMonth()+1)+'-'+p2(d.getDate())+' '+p2(d.getHours())+':'+p2(d.getMinutes())};
function csvOut(h){const q=v=>'"'+String(v).replace(/^[=+@\-\t]+/,'').replace(/"/g,'""')+'"';
 return'\ufeff'+[CSV.map(c=>q(c[0]))].concat(h.map(x=>CSV.map(([,k,t])=>{const v=x[k];return t==='b'?q(v?'oui':'non'):v==null||v===''?'""':t==='t'?q(tCsv(v)):t==='n'?String(Math.round(+v)||0):q(v)}))).map(l=>l.join(';')).join('\r\n')+'\r\n'}
function csvIn(txt){txt=txt.replace(/^\ufeff/,'');const L=[];let l=[],v='',q=false;const sep=(txt.split('\n')[0].match(/;/g)||[]).length?';':',';
 for(let i=0;i<txt.length;i++){const c=txt[i];if(q){if(c==='"'){if(txt[i+1]==='"'){v+='"';i++}else q=false}else v+=c}else if(c==='"')q=true;else if(c===sep){l.push(v);v=''}else if(c==='\n'){l.push(v);L.push(l);l=[];v=''}else if(c!=='\r')v+=c}
 if(v||l.length){l.push(v);L.push(l)}
 const H=L.shift()||[],ix=CSV.map(c=>H.indexOf(c[0]));if(ix[0]<0||ix[1]<0)throw new Error('ce fichier n’est pas une sauvegarde de l’appli');
 return L.map(a=>{const x={};CSV.forEach(([,k,t],j)=>{const y=ix[j]<0?'':(a[ix[j]]||'').trim();if(!y)return;if(t==='b')x[k]=/^(oui|true|vrai)$/i.test(y);else if(t==='t'){const m=Date.parse(y.replace(' ','T'));if(m)x[k]=m}else if(t==='n')x[k]=+y||0;else x[k]=y});
  return/^\d{4}-\d{2}-\d{2}$/.test(x.date||'')&&/^\d{1,8}$/.test(x.num||'')?{...x,id:x.date+'|'+x.num,ts:Date.now()}:null}).filter(Boolean)}
async function histSaveFile(){const h=histGet(),n='voyages-train-'+tCsv(Date.now()).slice(0,10)+'.csv',f=new File([csvOut(h)],n,{type:'text/csv'});
 if(/iphone|ipad|android/i.test(navigator.userAgent)&&navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f]});return}catch(e){if(e.name==='AbortError')return}}
 const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=n;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000);toast('Sauvegarde créée : '+h.length+' voyage(s).')}
// restauration : ajoute seulement les voyages absents, ne remplace jamais un voyage existant
async function histRestore(f){try{const have=new Set(histGet().map(x=>x.id)),add=csvIn(await f.text()).filter(x=>!have.has(x.id)&&have.add(x.id));
 if(!add.length){toast('Rien à restaurer : tous ces voyages sont déjà là.');return}
 histSet(histGet().concat(add).sort((a,b)=>(b.date||'').localeCompare(a.date||'')||(b.ts||0)-(a.ts||0)));renderHist();
 toast(add.length+' voyage(s) restauré(s) ✔');await fetch('/api/hist',{method:'PUT',headers:{'content-type':'application/json'},body:JSON.stringify(add)})}catch(e){if(!/fetch|load failed|network/i.test(e.message))toast('Restauration impossible : '+e.message+'.')}}
let histEd='';const HT=['TER liO','TER','TGV INOUI','OUIGO','INTERCITES','LYRIA','EUROSTAR','FRECCIAROSSA','RENFE AVE','RENFE AVLO'];
function histForm(x){const t=x.type||'',o=(t&&!HT.includes(t)?[t]:[]).concat(HT);
 return'<div style="border-top:1px solid #e3e7ef;margin-top:10px;padding-top:10px"><div class="row"><div><small>Type de train</small><select id="he-t"><option value="">Inconnu</option>'+o.map(v=>'<option'+(v===t?' selected':'')+'>'+esc(v)+'</option>').join('')+'</select></div><div><small>Retard à l’arrivée (min)</small><input id="he-d" type="number" min="0" max="1440" inputmode="numeric" value="'+Math.max(0,+x.delay||0)+'"></div></div><label style="display:block;margin:10px 0;font-size:14px"><input type="checkbox" id="he-c" style="width:auto"'+(x.canceled?' checked':'')+'> Train supprimé</label><button data-ok="'+esc(x.id)+'">Enregistrer</button> <button class="alt" data-no="1">Annuler</button></div>'}
function histSave(id){const x=histGet().find(y=>y.id===id);if(!x)return;const d=Math.min(1440,Math.max(0,Math.round(+$('#he-d').value||0)));
 const ty=$('#he-t').value,run=x.arrReal>Date.now()&&!$('#he-c').checked;
 if(run&&J.num&&id===J.date+'|'+J.num&&ty){pickSet({t:ty});J.type=ty;draw(true)}
 histPut({id,type:ty,delay:d,canceled:$('#he-c').checked,arrReal:x.arr?x.arr+d*60000:x.arrReal,man:!run,ts:Date.now()});toast('Voyage corrigé ✔')}
function renderHist(){const h=histGet(),el=$('#v-historique'),dn=h.filter(x=>!x.canceled),tk=h.reduce((a,x)=>a+(x.dist||0),0),late=dn.filter(x=>(x.delay||0)>=5).length;
 let o='<section class="card"><h2>🕘 Mes voyages</h2>';
 if(!h.length)o+='<p>Aucun voyage enregistré pour l’instant. Chaque train suivi est ajouté ici automatiquement.</p>';
 else o+='<div class="grid"><div class="kv"><small>Voyages</small><b>'+h.length+'</b></div><div class="kv"><small>Distance suivie</small><b>'+tk+' km</b></div><div class="kv"><small>À l’heure (moins de 5 min)</small><b>'+(dn.length?Math.round(100*(dn.length-late)/dn.length):0)+' %</b></div><div class="kv"><small>Retards / suppressions</small><b>'+late+' / '+(h.length-dn.length)+'</b></div></div>';
 o+='</section>';
 o+=h.map(x=>{const d=x.delay||0,b=x.canceled?'<span class="badge bad">Supprimé</span>':(x.arrReal&&x.arrReal>Date.now())?'<span class="badge grey">En cours</span>':d>=5?'<span class="badge '+(d>=30?'bad':'warn')+'">+'+d+' min</span>':'<span class="badge ok">À l’heure</span>';
  const g=!x.type&&(d>=30||x.canceled)?'Type de train inconnu : touche « Modifier » pour voir tes droits.':short(cat(x.type),d,x.canceled),dt=new Date(x.date+'T12:00:00').toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long',year:'numeric'});
  return'<div class="card"><div style="display:flex;justify-content:space-between;gap:8px"><b>'+dt+'</b>'+b+'</div><div style="font-size:18px;font-weight:700;margin:4px 0">'+esc(x.from||'?')+' ➜ '+esc(x.to||'?')+'</div><small style="color:var(--mut)">Train '+esc(x.num)+(x.type?' · '+esc(x.type):'')+(x.dep?' · prévu '+hm(x.dep)+' → '+hm(x.arr):'')+(d>0&&x.arrReal?' · arrivée réelle '+hm(x.arrReal):'')+(x.dist?' · '+x.dist+' km':'')+((x.max||0)>d?' · retard max '+x.max+' min':'')+'</small>'+(g?'<p style="margin:6px 0;color:var(--warn);font-weight:600">'+g+'</p>':'')+'<p style="margin:8px 0 0">'+(g&&x.type&&(x.canceled||!(x.arrReal>Date.now()))?'<button data-cl="'+esc(x.id)+'">✉️ Préparer ma réclamation</button> ':'')+'<button class="alt" data-ed="'+esc(x.id)+'">Modifier</button> <button class="alt" data-del="'+esc(x.id)+'">Supprimer</button></p>'+(histEd===x.id?histForm(x):histCl===x.id?claimForm(x):'')+'</div>'}).join('');
 o+='<section class="card"><h2>💾 Sauvegarde</h2><p style="margin:0 0 10px;font-size:14px;line-height:1.5">Garde une copie de tes voyages dans un fichier, lisible dans Excel ou Numbers. « Restaurer » remet seulement les voyages absents.</p>'+(h.length?'<button id="hsav">Sauvegarder</button> ':'')+'<label class="btn" style="display:inline-block;background:var(--navy2)">Restaurer<input type="file" id="hres" accept=".csv,text/csv" class="hidden"></label>'+(h.length?' <button class="alt" id="hclr">Tout effacer</button>':'')+'</section>';
 o+='<p class="disc">'+(hcloud===false?'⚠️ Le stockage Cloudflare (TRAIN_KV) n’est pas configuré : l’historique reste uniquement sur cet appareil.':'Historique enregistré dans ton espace Cloudflare, synchronisé entre tes appareils.')+'</p>';
 el.innerHTML=o}
// page Aide : à compléter à chaque nouvelle fonction. [titre, onglet concerné, [[fonction, explication], …]]
const AIDE=[
['🎫 Préparer un voyage','suivi',[
 ['Importer un billet','Choisis un PDF ou une photo : le numéro du train, la date, les gares, l’heure et la place sont remplis quand ils sont lisibles. Vérifie-les avant de continuer.'],
 ['Saisir un train à la main','Le numéro et la date suffisent. Les gares, l’heure et la place sont facultatives.'],
 ['Voyage avec correspondance','Écris les numéros à la suite, par exemple « 876543 + 6201 ». L’appli passe au train suivant toute seule.'],
 ['Enregistrer pour plus tard','Le voyage est gardé dans « Mes prochains voyages » et surveillé automatiquement le jour venu.'],
 ['Reprise automatique','Quand tu ouvres l’appli pendant un voyage enregistré, son suivi s’affiche tout seul.']]],
['🚆 Suivre mon train','suivi',[
 ['Horaires en temps réel','Départ, arrivée, retard et prochain arrêt, mis à jour chaque minute. Le train apparaît environ 1 h avant son passage.'],
 ['Temps restant','Le temps qu’il reste avant ta gare d’arrivée, avec l’heure prévue.'],
 ['Plan','Le vrai tracé des voies, les gares et la position estimée du train. Si un tracé manque, une ligne droite relie les gares.'],
 ['Plan en plein écran','Le bouton « Plein écran » sur le plan l’agrandit. « Suivre le train » garde le train au centre.'],
 ['Mode voyage','Tout ton trajet sur un seul écran : plan, vitesse, temps restant, prochain arrêt, distance, place et correspondance. Les alertes s’y affichent aussi. La croix ou le retour ferme le plein écran.'],
 ['Vitesse et GPS','La vitesse est estimée d’après les horaires. Touche « Je suis dans le train (GPS) » pour voir ta vitesse réelle et ta position.'],
 ['Mon trajet','Choisis où tu montes et où tu descends : tout est recalculé pour ces gares.'],
 ['Tous les arrêts','La liste complète, avec l’heure et le retard de chaque gare, et les arrêts non desservis.'],
 ['Correspondance','Le temps que tu as pour changer de train, et une alerte si c’est trop court.'],
 ['Perturbations','Le motif du retard ou de la suppression, quand la SNCF le communique.'],
 ['Écran allumé','L’écran reste allumé pendant le suivi, si ton téléphone le permet.']]],
['🚄 Le train','suivi',[
 ['Illustration du train','20 trains dessinés. L’appli choisit d’après le billet ou le numéro ; « Changer de train… » permet de corriger, pour ce voyage seulement.'],
 ['Composition du train','Importe une capture de l’appli SNCF : nombre de voitures, places, services et voies sont gardés pour ce train.'],
 ['Fiche du train','Type, numéro, terminus, place, distance, durée et vitesse moyenne.']]],
['🔔 Être prévenu','suivi',[
 ['Notifications appli fermée','Quand le train apparaît, s’il est supprimé, si le retard change d’au moins 5 min, si ta correspondance est menacée et juste avant ta descente. Sur iPhone, l’appli doit être installée sur l’écran d’accueil.'],
 ['Alertes à voix haute','Quand l’appli est ouverte, les alertes s’affichent et sont lues.'],
 ['Couper le son','Le bouton en haut à droite coupe la voix. Les messages restent affichés. Il ne coupe pas les notifications.']]],
['🕘 Mon historique','historique',[
 ['Voyages enregistrés','Chaque train suivi est ajouté tout seul, avec ses horaires et son retard. Les 200 derniers sont gardés et synchronisés entre tes appareils.'],
 ['Statistiques','Nombre de voyages, distance, part de trains à l’heure, retards et suppressions.'],
 ['Modifier un voyage','Corrige le type de train, le retard ou une suppression.'],
 ['Préparer ma réclamation','Un texte adapté à ton train, à compléter, à copier et à coller dans le formulaire officiel.'],
 ['Sauvegarder et restaurer','Télécharge tes voyages dans un fichier. « Restaurer » remet seulement les voyages absents.'],
 ['Supprimer','Efface un voyage, ou tout l’historique. C’est définitif.']]],
['⚖️ Mes droits','droits',[
 ['Tes droits pendant le voyage','Dès 30 min de retard ou en cas de suppression, le suivi t’indique ce que tu peux demander.'],
 ['Que dois-je recevoir ?','Un calcul selon le type de train et le retard : TGV INOUI, Intercités, OUIGO, liO ou autre TER.'],
 ['Guide pas à pas','Les étapes selon ta situation : retard, suppression, annulation ou réclamation.'],
 ['Conditions détaillées','Barème des compensations, correspondance manquée, échange et annulation.'],
 ['Liens officiels','Justificatif de retard, réclamation, garantie G30 et conditions de vente.']]],
['📱 L’appli','suivi',[
 ['Sans réseau','L’appli s’ouvre avec les derniers horaires connus de ton trajet récent. Le fond de carte peut manquer.'],
 ['Installer sur iPhone','Dans Safari : Partager, puis « Sur l’écran d’accueil ».'],
 ['Secrets du rail','En haut de cet onglet Aide : les bips, les signaux, les annonces, les métiers et le jargon des trains, avec la fiabilité de chaque info.'],
 ['Accès protégé','Un mot de passe est demandé. Il l’est de nouveau après 30 jours ou si tu touches « Déconnexion ».'],
 ['Carte du réseau Occitanie','Le bouton en bas de l’onglet Suivi ouvre la carte officielle en PDF.']]]];
// « Secrets du rail » : [thème, [[titre, explication, fiabilité], …]]. o = texte officiel de sécurité, s = site de la SNCF, p = presse, Wikipédia ou cheminots, u = usage courant
const FIAB={o:['✅','Texte officiel'],s:['🚆','Info publiée par la SNCF'],p:['📰','Presse, Wikipédia ou témoignages'],u:['💡','Explication courante, sans source officielle trouvée']};
const SECRETS=[
['🔔 Les bips et les sons',[
 ['3 bips dans un TGV','Le conducteur appelle le contrôleur sur le téléphone interne du train. Le contrôleur décroche un combiné sur une plateforme. C’est souvent banal : tout va bien, petit retard, ralentissement ou arrêt en plus.','p'],
 ['5 bips dans un TGV','En général, ils accompagnent l’accrochage de deux rames. Pas de quoi s’inquiéter.','p'],
 ['Et les autres nombres de bips ?','Des codes avec un nombre précis de coups ont existé, mais des cheminots disent qu’ils ne servent plus vraiment. Je n’ai trouvé aucune liste officielle publique : méfie-toi des tableaux trouvés sur internet. Les bips changent aussi d’un modèle de train à l’autre.','p'],
 ['Sonnerie dans tout le TGV','Quand quelqu’un tire le signal d’alarme, une sonnerie retentit dans le train. Le conducteur reçoit en plus un signal lumineux et sonore dans sa cabine.','s'],
 ['Bip des portes','Il annonce que les portes vont se fermer. Avant chaque départ, les voyageurs doivent être prévenus par une annonce, un signal sonore ou lumineux, ou des coups de sifflet. À ce moment-là, ne monte plus.','o'],
 ['Son répété près d’une porte','Sur certains trains, un son aide les personnes aveugles ou malvoyantes à trouver la porte. Ce n’est pas le signal de fermeture.','p'],
 ['Coups de sifflet sur le quai','Plusieurs coups brefs : l’agent qui autorise le départ prévient les voyageurs et le personnel que le train va partir.','o'],
 ['Le klaxon du train','Les cheminots disent « le sifflet ». Le conducteur s’en sert chaque fois qu’il le juge nécessaire, par exemple s’il voit quelqu’un près des voies.','o'],
 ['2 coups de sifflet brefs, répétés','Signal d’urgence très rare : le conducteur prévient que son train n’arrive pas à s’arrêter normalement.','o'],
 ['Le jingle des gares','Quatre notes créées en 2005 par Michaël Boumendil et son agence Sixième Son. David Gilmour, de Pink Floyd, les a reprises en 2015 dans « Rattle That Lock ».','p'],
 ['La voix des annonces','C’est celle de Simone Hérault, la voix de la SNCF depuis 1981.','p']]],
['🧑‍✈️ Le chef de bord',[
 ['Son vrai nom : ASCT','Agent du service commercial trains. On dit aussi contrôleur ou chef de bord. Ses missions : sécurité, sûreté, service et vérification des billets.','p'],
 ['Bien plus que les billets','Dans les textes, c’est un « agent d’accompagnement » : il a des tâches de sécurité, et il aide le conducteur.','o'],
 ['Au moment du départ','Il s’assure que la montée et la descente sont finies, participe à la fermeture des portes et vérifie qu’elles sont bien verrouillées. Le détail dépend du train et de la gare, et les règles ont évolué depuis fin 2019.','p'],
 ['Titulaire, B, X et Y','Le titulaire est responsable du train et l’agent B est le deuxième. Dans un TGV double, X s’occupe de la rame arrière, avec Y si besoin.','p'],
 ['Pourquoi il annonce « n’ouvrez pas les portes »','Sur beaucoup de trains, les portes peuvent se déverrouiller quand le train est arrêté. En dehors d’une gare, descendre est très dangereux : un autre train peut passer.','p'],
 ['Un train sans contrôleur','C’est l’« équipement à agent seul », ou EAS. Le conducteur surveille les portes avec des caméras, des écrans ou des miroirs.','o'],
 ['Si le conducteur ne peut plus agir','Le contrôleur est formé pour prendre les premières mesures de sécurité et protéger le train.','p']]],
['🕹️ Le conducteur',[
 ['La veille automatique (VACMA)','Il doit prouver qu’il est bien là : il garde une commande appuyée et la relâche régulièrement. Sans action pendant environ une minute, une alarme sonne. Il a alors environ 3 secondes pour réagir, sinon le train s’arrête tout seul.','p'],
 ['Le crocodile','Une plaque de métal entre les rails, près de certains signaux. Elle envoie l’information en cabine, avec un son ou une lampe. Si le signal est fermé, le conducteur doit appuyer sur un bouton, sinon le train freine.','o'],
 ['Le KVB','Contrôle de vitesse par balises. Si le train va trop vite, ne freine pas assez ou passe certains signaux d’arrêt, le système coupe la traction et arrête le train. Impossible de l’annuler avant l’arrêt complet.','o'],
 ['Pas de feux sur les lignes à grande vitesse','Au-delà de 220 km/h, un signal au bord de la voie ne peut plus être lu correctement. Les consignes de vitesse s’affichent donc en cabine, grâce à la TVM ou à l’ETCS.','o'],
 ['La marche à vue','Le conducteur avance assez lentement pour s’arrêter devant tout obstacle visible, et jamais à plus de 30 km/h. C’est souvent l’explication d’un train qui se traîne.','o'],
 ['Lumières ou clim coupées un instant','Entre deux zones électriques, le train passe un court tronçon sans courant, sur son élan. C’est officiel ; que la clim ou la lumière s’arrête un instant à ce moment-là en est l’explication courante.','u'],
 ['L’alerte radio','Un bouton permet de prévenir les trains du secteur en cas de danger immédiat. Ils peuvent alors s’arrêter, même loin du problème.','o']]],
['🚦 Lire les signaux',[
 ['🔴🔴 Carré','Arrêt absolu : le conducteur s’arrête avant le signal. Il protège surtout les aiguillages. La nuit et le jour, on voit deux feux rouges.','o'],
 ['🔴 Sémaphore','Arrêt : la portion de voie devant est normalement occupée par un autre train. Sur certaines lignes, le conducteur peut ensuite repartir très prudemment.','o'],
 ['🔴 Rouge clignotant','Le train peut passer sans s’arrêter, mais très lentement et en étant prêt à stopper.','u'],
 ['🟡 Avertissement','Un feu jaune : prépare-toi à t’arrêter au prochain signal.','o'],
 ['🟡 Jaune clignotant','L’arrêt est annoncé plus loin, mais la distance de freinage sera courte.','o'],
 ['🟡🟡 Ralentissement','Deux jaunes côte à côte : 30 km/h sur les aiguillages à venir. S’ils clignotent : 60 km/h.','p'],
 ['🟢 Vert et vert clignotant','Vert : voie libre. Vert clignotant : un train qui roule à plus de 160 km/h doit redescendre à 160.','o'],
 ['🟣 Carré violet','Arrêt aussi, le plus souvent sur les voies de service.','o'],
 ['Plaques F, PR et Nf','Elles aident à identifier un feu rouge. F et PR : c’est un sémaphore. Nf : si la petite lampe, l’œilleton, est éteinte, le conducteur le traite comme un carré.','o'],
 ['Pancartes Z et R','Z marque le début d’une zone à vitesse limitée, R la fin.','o'],
 ['Petits feux blancs alignés','Ils indiquent la direction à une bifurcation : leur nombre donne la direction, en comptant depuis la gauche.','o']]],
['🏛️ La gare et les voies',[
 ['Quand la voie s’affiche','En général 20 minutes avant le départ. Pour un TGV INOUI, l’accès est possible jusqu’à 2 minutes avant.','s'],
 ['Numéro de train pair ou impair','Pair : le train va vers Paris. Impair : il s’en éloigne. Sur les autres lignes, le repère est la gare d’origine de la ligne. Un train qui change de direction peut changer de numéro.','p'],
 ['Voie 1 et voie 2','En pleine ligne, la voie 1 sert au sens impair et la voie 2 au sens pair. Les numéros des quais, eux, dépendent de chaque gare.','p'],
 ['Les trains roulent à gauche','C’est la règle sur la plupart des lignes françaises à deux voies, avec des exceptions comme l’Alsace et la Moselle.','u'],
 ['Rouler à contresens','C’est prévu : des installations de sécurité appelées IPCS permettent de passer sur l’autre voie, par exemple pour contourner des travaux ou un train en panne.','o'],
 ['Les places des TGV INOUI','Depuis décembre 2025, chaque siège a un numéro à trois chiffres, sur le même principe que les OUIGO.','p'],
 ['PK, le point kilométrique','Les petites bornes au bord des voies donnent la distance depuis le début de la ligne. Elles servent à situer un incident avec précision.','u']]],
['📢 Traduire les annonces',[
 ['« Régulation du trafic »','Le régulateur organise la circulation des trains. Il peut ralentir ou arrêter le tien pour laisser passer un autre train ou garder une distance.','u'],
 ['« Arrêt en pleine voie »','Le train est arrêté entre deux gares. Reste à bord, même si la porte peut s’ouvrir.','o'],
 ['« Divagation d’animaux »','Des animaux sont sur les voies ou tout près. Plus de 8 000 trains sont touchés chaque année. Après un choc, le conducteur s’arrête pour vérifier le train.','s'],
 ['« Bagage abandonné »','La zone est bloquée le temps de vérifier. Des milliers de trains sont touchés chaque année : garde toujours tes affaires avec toi.','p'],
 ['« Réutilisation tardive »','Ton train doit d’abord finir son trajet précédent. S’il arrive en retard, il repart en retard.','u'],
 ['« Accident de personne »','Une personne a été heurtée par un train. Les secours et la police doivent intervenir, et l’attente dépasse souvent une heure.','u'],
 ['« Panne de signalisation »','Par sécurité, les signaux restent fermés. Les trains avancent alors lentement, avec des autorisations spéciales.','u']]],
['🗣️ Le jargon des cheminots',[
 ['UM (unité multiple)','Deux rames ou plus accrochées et conduites depuis une seule cabine. Vérifie ta voiture : on ne passe pas toujours d’une rame à l’autre.','o'],
 ['Sillon','Le créneau réservé à un train : un trajet précis à une heure précise. Un train très en retard perd le sien et doit se glisser entre les autres.','o'],
 ['Régulateur et agent-circulation','Le régulateur surveille et coordonne les trains d’une zone. L’agent-circulation gère la circulation sur place.','o'],
 ['Haut-le-pied (HLP)','Une locomotive qui roule seule, sans wagons ni voitures.','o'],
 ['Canton','Un morceau de ligne prévu pour un seul train à la fois. Sur les lignes chargées, il fait en général 2,8 km au maximum. Ailleurs, il peut dépasser 15 km.','o'],
 ['BAL et BAPR','Deux systèmes automatiques qui gardent la distance entre les trains. Le BAL a des cantons courts et laisse passer beaucoup de trains. Le BAPR a des cantons longs.','o'],
 ['PN','Passage à niveau.','u'],
 ['Pantographe et caténaire','La caténaire est l’ensemble des câbles au-dessus de la voie. Le pantographe est le bras du train qui y prend le courant. En France : surtout 1 500 ou 25 000 volts.','o'],
 ['Suge','La police ferroviaire de la SNCF, appelée aussi Sûreté ferroviaire.','u']]],
['🆘 En cas de problème',[
 ['3117 et 31177','Agression, vol ou malaise : appelle le 3117, ou envoie un SMS au 31177 si tu ne peux pas parler. Le service répond 24 h/24. Donne le numéro du train et ta place dans la rame. En danger immédiat : 17, 15, 18 ou 112.','s'],
 ['Tirer le signal d’alarme','Seulement en cas de vrai danger. Le train ne s’arrête pas toujours tout de suite : le conducteur choisit un endroit où les secours peuvent venir, et évite les tunnels et les viaducs. Un abus est puni d’une amende.','o'],
 ['L’interphone près de la porte','Sur certains trains, il s’active avec le signal d’alarme et permet de parler au conducteur.','o'],
 ['Ne descends jamais sur les voies','Un train peut arriver sans bruit et ne peut pas s’arrêter à temps. Attends toujours les consignes du personnel.','u']]]];
const SRC=[['Agence de sécurité ferroviaire (EPSF) : guide d’exploitation d’un train, 2026','https://www.securite-ferroviaire.fr/sites/default/files/reglementations/pdf/2026-02/EXP-GUID-040-V1-%20Exploitation%20d%27un%20train_1.pdf'],['EPSF : vocabulaire de la sécurité des circulations, 2026','https://www.securite-ferroviaire.fr/sites/default/files/reglementations/pdf/2026-02/EXP-GUID-041-V3__Vocabulaire_0.pdf'],['EPSF : les signaux et l’espacement des trains','https://www.securite-ferroviaire.fr/sites/default/files/reglementations/pdf/2023-03/document-pedagogique-signaux-regimes-exploitation-v1.pdf'],['Ouest-France : les bips du TGV','https://www.ouest-france.fr/leditiondusoir/2026-01-09/vous-avez-deja-entendu-ces-mysterieux-bips-sonner-dans-le-tgv-voici-leur-signification-32d405b9-5fda-4316-86f6-73dc8f05b3c3'],['Groupe SNCF : le signal d’alarme (en anglais)','https://www.groupe-sncf.com/en/group/behind-the-scenes/traffic-flows/onboard-alarms'],['Wikipédia : veille automatique','https://fr.wikipedia.org/wiki/Veille_automatique'],['Wikipédia : le contrôleur (ASCT)','https://fr.wikipedia.org/wiki/Agent_du_service_commercial_trains']];
let aideV='appli';
function renderSecrets(){const q=nrm($('#aq').value),ok=x=>!q||q.split(' ').every(m=>nrm(x.join(' ')).includes(m)),h=SECRETS.map(([t,l])=>{const f=l.filter(x=>ok([t,x[0],x[1]]));return f.length?'<section class="card"><h2>'+t+'</h2>'+f.map(x=>'<details'+(q?' open':'')+'><summary>'+x[0]+'</summary><p style="margin:6px 0 4px">'+x[1]+'</p><small style="color:var(--mut)">'+FIAB[x[2]].join(' ')+'</small></details>').join('')+'</section>':''}).join('');
 $('#aideL').innerHTML=(h||'<section class="card"><p style="margin:0">Rien trouvé. Essaie un autre mot.</p></section>')+'<section class="card"><h2>📚 D’où viennent ces infos ?</h2><p style="margin:0 0 8px;font-size:14px;line-height:1.5">Recherchées en décembre 2026. Le symbole sous chaque explication dit d’où elle vient. Les règles changent et varient selon les trains : les consignes du personnel passent toujours avant cette page.</p>'+Object.values(FIAB).map(x=>'<p style="margin:3px 0;font-size:13px">'+x.join(' ')+'</p>').join('')+'<p style="margin:10px 0 0;font-size:13px;line-height:1.9">'+SRC.map(x=>'<a href="'+x[1]+'" target="_blank" rel="noopener">'+x[0]+'</a>').join('<br>')+'</p></section>'}
function renderAide(){document.querySelectorAll('#aseg button').forEach(b=>b.classList.toggle('on',b.dataset.a===aideV));$('#aideT').textContent=aideV==='rail'?'🤫 Les secrets du rail':'📖 Tout ce que fait l’appli';$('#aq').placeholder=aideV==='rail'?'Rechercher : bip, signal, alarme…':'Rechercher : retard, billet, GPS…';if(aideV==='rail'){renderSecrets();return}
 const q=nrm($('#aq').value),ok=x=>!q||q.split(' ').every(m=>nrm(x.join(' ')).includes(m));
 $('#aideL').innerHTML=AIDE.map(([t,v,l])=>{const f=l.filter(x=>ok([t,...x]));return f.length?'<section class="card"><h2>'+t+'</h2>'+f.map(x=>'<details'+(q?' open':'')+'><summary>'+x[0]+'</summary><p style="margin:6px 0 2px">'+x[1]+'</p></details>').join('')+'<p style="margin:12px 0 0"><button class="alt" data-v="'+v+'" style="padding:8px 12px;font-size:14px">Ouvrir l’onglet '+({suivi:'Suivi',historique:'Historique',droits:'Mes droits'})[v]+'</button></p></section>':''}).join('')||'<section class="card"><p style="margin:0">Aucune fonction trouvée. Essaie un autre mot.</p></section>'}
function show(v){for(const x of['suivi','historique','droits','aide'])$('#v-'+x).classList.toggle('hidden',x!==v);
 document.querySelectorAll('#nav button').forEach(b=>b.classList.toggle('on',b.dataset.v===v));
 if(v==='historique'){renderHist();syncHist()}
 if(v==='aide')renderAide();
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
// illustrations (public/img/<clé>.webp) : clé → [nom, type de train, bord droit coupé]. Type « TER? » : garde les droits liO si le train est déjà liO
const IMGGRP={'Grande vitesse':{inoui:['TGV INOUI','TGV INOUI',1],inouireseau:['TGV INOUI Réseau (livrée Lacroix)','TGV INOUI'],tgvm:['TGV M / Avelia Horizon','TGV INOUI',1],ouigo:['OUIGO TGV Dasye','OUIGO',1],ouigorose:['OUIGO rose et bleu','OUIGO']},
 'Intercités et trains classiques':{inter:['Intercités Corail et BB 22200','INTERCITES',1],nuit:['Intercités de nuit','INTERCITES',1],oxygene:['Oxygène (nouvel Intercités)','INTERCITES'],ouigoclassique:['OUIGO Train Classique','OUIGO']},
 'TER':{lio:['TER AGC liO Occitanie','TER liO',1],zou:['TER Régiolis ZOU ! Région Sud','TER',1],nomad:['TER NOMAD Normandie','TER'],regio2n:['TER Regio 2N','TER?',1],ter2n:['TER 2N NG','TER?'],x73500:['Autorail X 73500','TER?']},
 'International':{lyria:['TGV Lyria','LYRIA',1],eurostar:['Eurostar (ex-Thalys)','EUROSTAR',1],frecciarossa:['Frecciarossa','FRECCIAROSSA'],ave:['Renfe AVE','RENFE AVE'],avlo:['Renfe Avlo','RENFE AVLO',1]}};
const IMG=Object.assign({},...Object.values(IMGGRP)),IMGOLD={lio2:'x73500',tersud:'ter2n'};
// région d'un TER : chaque gare est rattachée au point de repère le plus proche (Occitanie ou Provence-Alpes-Côte d'Azur), vote à la majorité
const REGREF={occ:[[43.60,1.45],[44.0,1.35],[43.93,2.14],[43.6,2.24],[43.21,2.35],[43.18,3.0],[42.70,2.88],[43.34,3.21],[43.31,3.47],[43.40,3.70],[43.60,3.88],[43.83,4.36],[44.13,4.08],[43.68,4.13],[43.23,0.07],[43.10,-0.05],[43.65,0.59],[44.45,1.44],[44.35,2.57],[44.10,3.08],[44.52,3.5],[42.96,1.6],[42.46,1.78],[42.44,3.17],[44.61,2.03],[43.11,0.72],[43.32,1.95],[43.2,2.76],[42.59,2.36],[43.81,4.64],[44.26,4.65]],
 paca:[[43.30,5.38],[43.52,5.44],[43.68,4.63],[43.94,4.79],[43.58,5.0],[43.8,4.66],[43.13,5.93],[43.12,6.13],[43.70,7.26],[43.55,7.02],[43.58,7.12],[43.78,7.5],[43.47,6.48],[43.42,6.77],[44.56,6.08],[44.09,6.23],[44.9,6.64],[44.14,4.81],[43.83,5.04],[43.83,5.78],[44.19,5.94],[43.29,5.57],[43.17,5.6],[43.4,5.05]]};
function regionOf(st){const v={occ:0,paca:0};
 for(const s of st){if(typeof s.lat!=='number'||typeof s.lon!=='number')continue;let bk='',bd=1.1;
  for(const k in REGREF)for(const r of REGREF[k]){const d=Math.hypot(s.lat-r[0],(s.lon-r[1])*0.73);if(d<bd){bd=d;bk=k}}
  if(bk)v[bk]++}
 return v.occ>v.paca?'occ':v.paca>v.occ?'paca':''}
function autoType(){J.region=regionOf(S);if(!J.man&&!J.ticketType&&/^TER$/i.test(J.type)&&J.region==='occ')J.type='TER liO'}
// image : choix manuel, sinon billet, sinon type et région détectés d'après le numéro ; vide si aucune illustration ne correspond
function imgKey(){const m=IMGOLD[J.imgKey]||J.imgKey;if(m&&IMG[m])return m;const f=IMGOLD[J.family]||J.family||'',t=(J.type||'').toUpperCase();
 if(IMG[f])return f;if(cat(J.type)==='lio')return'lio';if(/OUIGO/.test(t))return'ouigo';if(/INTERCIT/.test(t))return'inter';if(/LYRIA/.test(t))return'lyria';if(/INOUI|^TGV/.test(t))return'inoui';
 if(/^TER$/.test(t)&&J.region==='paca')return'zou';return''}
function applyImg(k){const t=IMG[k][1];pickSet({k,t:t==='TER?'?(cat(J.type)==='lio'?'TER liO':'TER'):t});J.type=J.man;save();draw(true)}
function pickSel(label){return'<select id="cpick" aria-label="Choisir le train" style="width:auto;max-width:100%;padding:6px"><option value="">'+label+'</option>'+Object.keys(IMGGRP).map(g=>'<optgroup label="'+esc(g)+'">'+Object.keys(IMGGRP[g]).map(k=>'<option value="'+k+'">'+esc(IMG[k][0])+'</option>').join('')+'</optgroup>').join('')+'</select>'}
function picHtml(c){const k=imgKey();
 if(c&&c.img)return'<div style="margin-bottom:8px"><img src="'+c.img+'" alt="Photo du train" style="width:min(100%,220px);border-radius:10px;background:#0f1426"><p style="margin:2px 0;font-size:12px;color:var(--mut)">Photo issue de ta capture</p></div>';
 if(!k)return'<p style="margin:0 0 10px;font-size:12px;color:var(--mut)">Type de train non reconnu. '+pickSel('Choisir…')+'</p>';
 return'<div style="margin-bottom:12px"><img class="tpic'+(IMG[k][2]?' cut':'')+'" src="/img/'+k+'.webp?v=2" alt="'+esc(IMG[k][0])+'"><div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:6px 12px;font-size:12px;color:var(--mut);line-height:1.5"><div><b style="color:var(--navy);font-size:14px">'+esc(IMG[k][0])+'</b><br>'+(J.imgKey?'choisi par toi':J.family?'reconnu d’après le billet':'reconnu d’après le numéro')+'</div>'+pickSel('Changer de train…')+'</div></div>'}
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
 let dist=0;for(let i=I.a+1;i<=I.b;i++){const d=legKm(S[i-1],S[i]);if(d==d)dist+=d}
 const dur=(L.arr-F.dep)/3600000,key=Object.keys(COMPO).find(k=>(J.type||'').toUpperCase().includes(k));
 const kv=[['Type de train',J.type||'non détecté'],['Numéro',J.headsign],['Terminus du train',S[S.length-1].name],
  ['Voiture / place',$('#seat').value||'—'],
  ['Arrêts sur mon trajet',(I.b-I.a+1)+' (dont '+Math.max(0,I.b-I.a-1)+' intermédiaires)'],[RAIL?'Distance par les voies':'Distance (à vol d’oiseau)',Math.round(dist)+' km'],
  ['Durée prévue',Math.floor(dur)+' h '+String(Math.round(dur%1*60)).padStart(2,'0')],['Vitesse moyenne',Math.round(dist/dur)+' km/h'],
  ['Retard à l’arrivée',L.dArr>0?'+'+L.dArr+' min':'aucun'],['Perturbations',J.dis&&J.dis.length?J.dis.length+' signalée(s)':'aucune signalée']];
 $('#info').innerHTML=kv.map(x=>'<div class="kv"><small>'+x[0]+'</small><b>'+x[1]+'</b></div>').join('');
 rightsCard(L);renderLive();$('#connc').classList.toggle('hidden',!J.cn);
 if(J.cn)$('#conn').innerHTML=J.cn.miss?'Train suivant '+J.cn.next+' : pas encore dans le flux (visible environ 1 h avant).':'À <b>'+J.cn.name+'</b> avec le train <b>'+J.cn.next+'</b> : <span class="badge '+(J.cn.margin<=0?'bad':J.cn.margin<4?'warn':'ok')+'">'+(J.cn.margin<=0?'ratée':J.cn.margin+' min')+'</span>';
 const nt=v=>String(v||'').replace(/<[^>]*>/g,'').trim(),al=(J.alerts||[]).map(a=>({effet:nt(a.effet),titre:nt(a.titre),texte:nt(a.texte),cause:nt(a.cause)})),on=al.length||L.dArr>=5||J.canceled;$('#disc').classList.toggle('hidden',!on);
 if(on)$('#dis').innerHTML=al.length?al.map(a=>{const hd=a.effet||a.titre||'Perturbation signalée',sub=a.effet&&a.titre&&a.titre!==a.effet?a.titre:'';return'<p style="margin:6px 0">⚠️ <b>'+esc(hd)+'</b>'+(sub?' — '+esc(sub):'')+(a.texte?'<br>'+esc(a.texte).replace(/\n/g,'<br>'):'')+'<br><i>Motif : '+(a.cause?esc(a.cause):'non communiqué par la source de données')+'</i></p>'}).join(''):'<p style="margin:6px 0">'+(J.canceled?'Train supprimé.':'Retard de '+L.dArr+' min.')+'<br><i>Motif : non communiqué par la source de données.</i></p>';
 const cs=document.activeElement;if(!(cs&&cs.id==='cpick'))$('#compo').innerHTML=picHtml(J.compo)+compoHtml(J.compo);
 fillSel(I);if(!soft||!map)drawMap();tick();
}
// ---------- Vrai tracé des voies (public/img/voies.json, préparé par outils/voies.mjs) ----------
let RAIL=null,railAsk=false;const RP=new Map();
function railLoad(d){const P=[],L=[],off=[];for(const s of d.lignes){let i=0,a=0,b=0;const n=()=>{let r=0,k=0,c;do{c=s.charCodeAt(i++)-63;r|=(c&31)<<k;k+=5}while(c>=32);return r&1?~(r>>1):r>>1};off.push(P.length);while(i<s.length){a+=n();b+=n();P.push([a/1e5,b/1e5])}L.push(P.length)}
 const N=P.map(()=>[]),add=(a,b)=>{const w=rkm(P[a],P[b]);N[a].push([b,w]);N[b].push([a,w])};off.forEach((o,k)=>{for(let i=o+1;i<L[k];i++)add(i-1,i)});
 for(let i=0;i<d.rac.length;i+=4)add(off[d.rac[i]]+d.rac[i+1],off[d.rac[i+2]]+d.rac[i+3]);return{P,N,off,L}}
function rkm(a,b){const x=(b[1]-a[1])*Math.cos((a[0]+b[0])*Math.PI/360),y=b[0]-a[0];return Math.sqrt(x*x+y*y)*111.2}
// points d'accès : le plus proche sur chaque ligne passant à moins de 700 m de la gare
function railSnap(R,q){const kx=Math.cos(q[0]*Math.PI/180),o=[];R.off.forEach((f,k)=>{let b=null;for(let i=f+1;i<R.L[k];i++){const A=R.P[i-1],B=R.P[i];if(Math.min(A[0],B[0])>q[0]+.01||Math.max(A[0],B[0])<q[0]-.01||Math.min(A[1],B[1])>q[1]+.014||Math.max(A[1],B[1])<q[1]-.014)continue;
  const dx=(B[1]-A[1])*kx,dy=B[0]-A[0],z=dx*dx+dy*dy,t=z?Math.max(0,Math.min(1,((q[1]-A[1])*kx*dx+(q[0]-A[0])*dy)/z)):0,p=[A[0]+t*dy,A[1]+t*(B[1]-A[1])],d=rkm(p,q);if(d<.7&&(!b||d<b.d))b={d,p,i}}if(b)o.push(b)});return o}
function railPath(R,a,b){const cf=rkm(a,b),A=railSnap(R,a),B=railSnap(R,b);if(!A.length||!B.length)return null;
 const max=cf*1.9+6,D=new Map(),F=new Map(),H=[],up=(n,d,f)=>{if(d+rkm(R.P[n],b)>max||D.has(n)&&D.get(n)<=d)return;D.set(n,d);F.set(n,f);let i=H.length;H.push([d,n]);while(i){const j=i-1>>1;if(H[j][0]<=H[i][0])break;[H[i],H[j]]=[H[j],H[i]];i=j}};
 const pop=()=>{const t=H[0],l=H.pop();if(H.length){H[0]=l;let i=0;for(;;){let j=2*i+1;if(j>=H.length)break;if(j+1<H.length&&H[j+1][0]<H[j][0])j++;if(H[i][0]<=H[j][0])break;[H[i],H[j]]=[H[j],H[i]];i=j}}return t};
 let best=max,end=null;for(const s of A){for(const n of[s.i-1,s.i])up(n,s.d*3+rkm(s.p,R.P[n]),s);for(const t of B)if(t.i===s.i){const d=(s.d+t.d)*3+rkm(s.p,t.p);if(d<best){best=d;end={t,s}}}}
 const T=new Map();for(const t of B)for(const n of[t.i-1,t.i]){T.has(n)||T.set(n,[]);T.get(n).push(t)}
 while(H.length){const[d,n]=pop();if(d>D.get(n))continue;if(d>=best)break;for(const t of T.get(n)||[]){const x=d+t.d*3+rkm(t.p,R.P[n]);if(x<best){best=x;end={t,n}}}for(const[m,w]of R.N[n])up(m,d+w,n)}
 if(!end)return null;const o=[end.t.p];if(end.s)o.push(end.s.p);else{let n=end.n;while(typeof n==='number'){o.push(R.P[n]);n=F.get(n)}o.push(n.p)}return o.reverse()}
// chemin d'un arrêt au suivant : {p:points, c:distances cumulées} ; null = ligne droite
function legPath(a,b){if(!RAIL||a.lat==null||b.lat==null)return null;const k=a.lat+','+a.lon+'>'+b.lat+','+b.lon;if(RP.has(k))return RP.get(k);
 let v=null;try{const p=railPath(RAIL,[a.lat,a.lon],[b.lat,b.lon]);if(p&&p.length>1){const c=[0];for(let i=1;i<p.length;i++)c.push(c[i-1]+rkm(p[i-1],p[i]));v={p,c}}}catch(e){}RP.set(k,v);return v}
const legKm=(a,b)=>{const l=legPath(a,b);return l?l.c[l.c.length-1]:km(a,b)};
function legAt(a,b,f){const l=legPath(a,b);if(!l)return{lat:a.lat+(b.lat-a.lat)*f,lon:a.lon+(b.lon-a.lon)*f};const x=f*l.c[l.c.length-1];let i=1;while(i<l.c.length-1&&l.c[i]<x)i++;const w=l.c[i]-l.c[i-1],t=w?(x-l.c[i-1])/w:0,A=l.p[i-1],B=l.p[i];return{lat:A[0]+(B[0]-A[0])*t,lon:A[1]+(B[1]-A[1])*t}}
// distance restante jusqu'à b en suivant la voie, depuis un point (train estimé ou GPS)
function legLeft(a,b,me){const l=legPath(a,b);if(!l)return km(me,b);let m=1e9,z=0;const kx=Math.cos(me.lat*Math.PI/180);for(let i=1;i<l.p.length;i++){const A=l.p[i-1],B=l.p[i],dx=(B[1]-A[1])*kx,dy=B[0]-A[0],q=dx*dx+dy*dy,t=q?Math.max(0,Math.min(1,((me.lon-A[1])*kx*dx+(me.lat-A[0])*dy)/q)):0,d=rkm([A[0]+t*dy,A[1]+t*(B[1]-A[1])],[me.lat,me.lon]);if(d<m){m=d;z=l.c[i-1]+t*(l.c[i]-l.c[i-1])}}
 return m>3?km(me,b):l.c[l.c.length-1]-z}
async function railInit(){if(railAsk)return;railAsk=true;try{const r=await fetch('/img/voies.json?v=1');if(!r.ok)throw 0;RAIL=railLoad(await r.json());if(S.length){draw(true);drawMap()}}catch(e){railAsk=false}}
function mapFit(){if(!map)return;map.invalidateSize();if(fsMode&&fsFol){fsCenter();return}const pts=S.filter(s=>s.lat).map(s=>[s.lat,s.lon]);if(pts.length)map.fitBounds(pts,{padding:[20,20],animate:false})}
function drawMap(){
 railInit();
 if(typeof L==='undefined'){$('#mapmsg').textContent='Plan indisponible hors connexion.';return}
 if(!map){map=L.map('map',{zoomControl:false}).setView([46.6,2.5],5);L.control.zoom({zoomInTitle:'Zoom avant',zoomOutTitle:'Zoom arrière'}).addTo(map);L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{attribution:'© OpenStreetMap · Voies : SNCF Réseau (ODbL)'}).addTo(map)}
 if(line)map.removeLayer(line);const pts=S.filter(s=>s.lat).map(s=>[s.lat,s.lon]);
 if(!pts.length){$('#mapmsg').textContent='Positions des gares introuvables : le tracé de la ligne est impossible. Active le GPS pour te voir sur le plan.';return}
 $('#mapmsg').textContent='';
 const tr=[];S.filter(s=>s.lat).forEach((s,i,a)=>{const l=i?legPath(a[i-1],s):null;if(l)tr.push(...l.p);tr.push([s.lat,s.lon])});
 line=L.layerGroup([L.polyline(tr,{color:'#0b1d3a',weight:5}),...S.filter(s=>s.lat).map((s,i)=>L.circleMarker([s.lat,s.lon],{radius:i%(S.length-1)?4:7,color:'#c8102e',fillColor:'#fff',fillOpacity:1}).bindTooltip(s.name))]).addTo(map);
 mapFit();setTimeout(mapFit,300);
 if(!trainM)trainM=L.marker(pts[0],{icon:L.divIcon({html:'<div style="font-size:26px">🚆</div>',className:'',iconSize:[28,28]})}).addTo(map);
}
// ---------- Plein écran : plan seul ou mode voyage ----------
let fsMode='',fsFol=false,fsPos=null;
function fsCenter(){const p=gpsOn&&meM?meM.getLatLng():fsPos&&isFinite(fsPos.lat)?[fsPos.lat,fsPos.lon]:null;if(p)map.setView(p,Math.max(map.getZoom(),11),{animate:false})}
function fsBtns(){const m=$('#fs-m');m.textContent=fsMode==='plan'?'🚄':'🗺️';m.title=fsMode==='plan'?'Mode voyage':'Plan seul';m.setAttribute('aria-label',m.title);$('#fs-c').textContent=fsFol?'↔️ Toute la ligne':'🎯 Suivre le train'}
function fsSet(m){fsMode=m;$('#fs').className=m==='plan'?'plan':'';fsBtns();tick();setTimeout(mapFit,60)}
function fsOpen(m){if(fsMode||!S.length)return;$('#fs-map').prepend($('#map'));$('#fs-no').classList.toggle('hidden',!!map);document.documentElement.classList.add('fs-on');fsFol=m==='voy';fsSet(m);
 try{history.pushState({fs:1},'')}catch(e){}
 // iPhone : pas de vrai plein écran possible pour une page, l'écran de l'appli suffit
 try{const q=document.documentElement.requestFullscreen;if(q&&matchMedia('(pointer:coarse)').matches)q.call(document.documentElement).catch(()=>{})}catch(e){}
 awake();$('#fs-x').focus({preventScroll:true})}
function fsClose(back){if(!fsMode)return;fsMode='';fsFol=false;$('#fs').className='hidden';document.documentElement.classList.remove('fs-on');$('#mapbox').prepend($('#map'));
 try{if(document.fullscreenElement)document.exitFullscreen().catch(()=>{})}catch(e){}
 if(!back&&history.state&&history.state.fs)history.back();setTimeout(mapFit,60)}
function fsTick(n,pos,st,v){fsPos=pos;if(!fsMode)return;const I=ix(),F=S[I.a],L=S[I.b],av=n<F.dep,fin=n>=L.arr,set=(k,t)=>{const e=$(k);if(e.textContent!==t)e.textContent=t},html=(k,t)=>{const e=$(k);if(e._h!==t){e._h=t;e.innerHTML=t}};
 const f=ms=>{const m=Math.max(0,Math.round(ms/60000));return m<1?'< 1 min':m>=60?Math.floor(m/60)+' h '+String(m%60).padStart(2,'0'):m+' min'};
 set('#fs-t',F.name+' ➜ '+L.name);set('#fs-s',hm(n)+' · Train '+J.headsign+' · '+(J.canceled?'SUPPRIMÉ':st[0].toLowerCase())+(n-UP>=180000?' · données d’il y a '+Math.floor((n-UP)/60000)+' min':''));
 $('#fs-g').classList.toggle('on',gpsOn);set('#fs-g',gpsOn?'📡 GPS actif':'📡 GPS');
 if(map&&fsFol)fsCenter();if(fsMode==='plan')return;
 const gps=gpsOn&&gpsSpeed!==null;set('#fs-v',gps?String(Math.round(gpsSpeed)):v===null?'–':String(v));set('#fs-vs',gps?'km/h · GPS réel':'km/h · estimée');
 set('#fs-rl',av?'Départ dans':'Temps restant');set('#fs-r',fin?'Arrivé':f((av?F.dep:L.arr)-n));
 $('#fs-bar i').style.width=(av?0:fin?100:Math.round((n-F.dep)/(L.arr-F.dep)*1000)/10)+'%';
 set('#fs-a',hm(F.dep)+' '+F.name);set('#fs-b',hm(L.arr)+(L.dArr>0?' (+'+L.dArr+') ':' ')+L.name);
 let k=av?I.a:S.findIndex((s,i)=>i>I.a&&!s.skipped&&s.arr>n);if(k<0||k>I.b)k=I.b;const X=S[k],t=av?X.dep:X.arr,d=av?X.dDep:X.dArr;
 html('#fs-nx','<div><small>'+(fin?'Terminé':av?'Tu montes à':k===I.b?'Tu descends à':'Prochain arrêt')+'</small><b>'+esc(X.name)+'</b></div><div><b>'+hm(t)+'</b> '+badge(d)+(fin?'':'<small>dans '+f(t-n)+'</small>')+'</div>');
 // distance restante : du train (ou du GPS) au prochain arrêt, puis d'arrêt en arrêt
 let r=0;if(!fin){const g=gpsOn&&meM?meM.getLatLng():null,me=g?{lat:g.lat,lon:g.lng}:pos;r=av?0:k>0?legLeft(S[k-1],X,me):km(me,X);for(let i=k+1;i<=I.b;i++){const y=legKm(S[i-1],S[i]);if(y===y)r+=y}}
 const nb=S.filter((s,i)=>i>=(av?I.a+1:k)&&i<=I.b&&!s.skipped).length,c=[];
 if(J.canceled)c.push(['⛔ Train supprimé',1]);if(!fin&&r>0)c.push(['📏 '+Math.round(r)+' km restants']);if(!fin)c.push([nb>1?'🚉 Descente dans '+nb+' arrêts':'🚉 Descente au prochain arrêt']);
 if($('#seat').value.trim())c.push(['💺 '+$('#seat').value.trim()]);
 if(J.cn&&!J.cn.miss)c.push(['🔁 '+(J.cn.margin<=0?'Correspondance ratée':J.cn.margin+' min pour changer')+' à '+J.cn.name,J.cn.margin<4]);
 const w=(J.alerts||[]).map(a=>a.cause).find(Boolean);if(w)c.push(['⚠️ '+String(w).replace(/<[^>]*>/g,''),1]);
 if(navigator.onLine===false)c.push(['📶 Pas de réseau',1]);
 html('#fs-ch',c.map(x=>'<span'+(x[1]?' class="w"':'')+'>'+esc(x[0])+'</span>').join(''));
 const a=(J.live||[]).slice(-1)[0],on=a&&n-a.t<600000;$('#fs-al').classList.toggle('hidden',!on);if(on)html('#fs-al','🔔 <b>'+hm(a.t)+'</b> · '+esc(a.m))}
$('#mapfs').onclick=()=>fsOpen('plan');$('#voyfs').onclick=()=>fsOpen('voy');$('#fs-x').onclick=()=>fsClose();
$('#fs-m').onclick=()=>{const m=fsMode==='plan'?'voy':'plan';fsFol=m==='voy';fsSet(m)};$('#fs-snd').onclick=()=>$('#snd').click();$('#fs-g').onclick=()=>{$('#gps').click();tick()};
$('#fs-c').onclick=()=>{fsFol=!fsFol;fsBtns();mapFit()};
$('#fs-map').addEventListener('pointermove',e=>{if(fsFol&&e.buttons&&e.target.closest('#map')){fsFol=false;fsBtns()}});
window.addEventListener('popstate',()=>fsClose(true));document.addEventListener('keydown',e=>{if(e.key==='Escape')fsClose()});
function tick(){
 if(!S.length)return;const n=Date.now(),I=ix(),F=S[I.a],L=S[I.b];let st,txt,pos,v=null;
 if(n<F.dep){const m=Math.round((F.dep-n)/60000);st=['AVANT DÉPART','grey'];txt='Départ dans '+(m>=60?Math.floor(m/60)+' h '+m%60+' min':m+' min')+(F.dDep>0?' · retard de '+F.dDep+' min':' · à l’heure');pos=F}
 else if(n>L.arr){st=['ARRIVÉ','ok'];txt='Arrivée à '+L.name;pos=L}
 else{let i=S.findIndex(s=>s.arr>n);if(i<0)i=S.length-1;const a=S[i-1],b=S[i];
  if(n<a.dep){st=['EN GARE','warn'];txt='À '+a.name+' · départ '+hm(a.dep);pos=a;v=0}
  else{const f=(n-a.dep)/(b.arr-a.dep);pos=legAt(a,b,f);
   const d=b.dArr;st=[d>0?'RETARD +'+d+' MIN':'À L’HEURE',d>=15?'bad':d>0?'warn':'ok'];txt='Prochain arrêt : '+b.name+' à '+hm(b.arr);
   v=Math.round((legPath(a,b)?legKm(a,b):km(a,b)*1.08)/((b.arr-a.dep)/3600000))}}
 {const mn=Math.floor((n-UP)/60000);$('#fresh').textContent='Données mises à jour '+(mn<1?'à l’instant':'il y a '+mn+' min')+(mn>=3?' · réseau faible ? affichage estimé':'')}
 $('#status').textContent=st[0];$('#status').className='badge '+st[1];$('#statusTxt').textContent=txt;
 if(!warned[L.id]&&n>=F.dep&&L.arr>n&&L.arr-n<=5*60000){warned[L.id]=1;alertUser('Préparez-vous : descente à '+L.name+' dans '+Math.max(1,Math.round((L.arr-n)/60000))+' min.')}
 if(trainM&&isFinite(pos.lat))trainM.setLatLng([pos.lat,pos.lon]);
 {const f=ms=>{const m=Math.round(ms/60000);return m<1?'moins d’1 min':m>=60?Math.floor(m/60)+' h '+String(m%60).padStart(2,'0')+' min':m+' min'};
  $('#remain').textContent=L.arr<=n?'Arrivé':f(L.arr-n);
  $('#arrAt').textContent=L.arr<=n?L.name:'Arrivée à '+hm(L.arr)+' · '+L.name}
 if(gpsOn&&gpsSpeed!==null){$('#spd').textContent=Math.round(gpsSpeed);$('#spdSrc').textContent='km/h · GPS réel'}
 else{$('#spd').textContent=v===null?'–':v;$('#spdSrc').textContent='km/h · estimée d’après les horaires'}
 fsTick(n,pos,st,v);
 const nx=nextIdx();$('#tl').innerHTML=S.map((s,i)=>'<li class="'+(s.dep<n?'done':i===nx?'next':'')+(i<I.a||i>I.b?' out':'')+'"><div class="t"><b>'+hm(s.arr)+'</b>'+(s.dArr>0?'<s>prévu '+hm(s.bArr)+'</s>':'')+'</div><div style="flex:1">'+s.name+(i===I.a?' <span class="badge ok">Je monte</span>':i===I.b?' <span class="badge bad">Je descends</span>':'')+(s.skipped?' <span class="badge bad">non desservi</span>':'')+cinfo(s)+'</div><div>'+badge(s.dArr)+'</div></li>').join('');
}

// ---------- GPS & alertes ----------
$('#gps').onclick=()=>{
 if(gpsOn){navigator.geolocation.clearWatch(watchId);gpsOn=false;gpsSpeed=null;$('#gps').textContent='📡 Je suis dans le train (GPS)';return}
 if(!navigator.geolocation){toast('GPS indisponible');return}
 gpsOn=true;$('#gps').textContent='📡 GPS actif (toucher pour arrêter)';
 watchId=navigator.geolocation.watchPosition(p=>{gpsSpeed=p.coords.speed==null?null:p.coords.speed*3.6;
  if(!map){tick();return}
  if(!meM){meM=L.circleMarker([p.coords.latitude,p.coords.longitude],{radius:8,color:'#fff',fillColor:'#1a73e8',fillOpacity:1,weight:3}).addTo(map);if(!S.some(x=>x.lat))map.setView([p.coords.latitude,p.coords.longitude],12)}
  meM.setLatLng([p.coords.latitude,p.coords.longitude]);tick()},e=>{toast(e.code===1?'GPS refusé : autorise la position dans les réglages du téléphone.':'GPS : signal introuvable pour l’instant.');if(e.code===1&&gpsOn)$('#gps').click()},{enableHighAccuracy:true,maximumAge:1000});
};
// ---------- Voyages enregistrés et notifications (même appli fermée) ----------
let VOY={trips:[],key:''},pushOn=false,voySig='';
const keyBytes=k=>Uint8Array.from(atob(k.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
async function voyApi(m,q,b){const r=await fetch('/api/voyages'+(q||''),{method:m,headers:{'content-type':'application/json'},body:b?JSON.stringify(b):undefined}),j=await r.json();if(!r.ok)throw new Error(j.error||'erreur');VOY=j;voyShow()}
function voyForm(){const nums=$('#num').value.split(/[^0-9]+/).filter(x=>x.length>=3),date=$('#date').value,k=tripKey(nums,date),sc=J.scan==='?'||J.scan===k;
 return{nums,date,time:$('#gtime').value,from:$('#gdep').value.trim(),to:$('#garr').value.trim(),seat:$('#seat').value.trim(),fam:sc?J.family||'':'',typ:sc?J.ticketType||'':''}}
function voyPut(x){const v={...voyForm(),...x},g=JSON.stringify(v);if(g===voySig)return;voySig=g;voyApi('PUT','',v).catch(()=>{voySig=''})}
// train suivi maintenant : le serveur prend le relais si l'appli est fermée
function voyFollow(){if(!pushOn||!S.length||S[ix().b].arr<Date.now())return;const I=ix(),f=J.k===0,l=J.k===J.nums.length-1,x={nums:J.nums,date:J.date,quiet:1};
 if(f){x.a=S[I.a].uic;x.from=S[I.a].name}if(l){x.b=S[I.b].uic;x.to=S[I.b].name}voyPut(x)}
function voyShow(){const t=VOY.trips||[];$('#voyL').innerHTML=t.length?t.map(x=>{const d=new Date(x.date+'T12:00:00').toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'});
  return'<div class="kv" style="margin-bottom:8px"><div style="display:flex;justify-content:space-between;gap:8px"><b>'+esc(d)+(x.time?' · '+esc(x.time.replace(':','h')):'')+'</b>'+(x.live?'<span class="badge ok">En cours</span>':'')+'</div><small style="font-size:13px;margin:2px 0 8px">Train '+esc(x.nums.join(' + '))+(x.from||x.to?' · '+esc(x.from||'?')+' ➜ '+esc(x.to||'?'):'')+'</small><button data-go="'+esc(x.id)+'" style="padding:8px 12px;font-size:14px">Suivre</button> <button class="alt" data-rm="'+esc(x.id)+'" style="padding:8px 12px;font-size:14px">Supprimer</button></div>'}).join('')
  :'<p style="margin:0;font-size:14px;color:var(--mut)">Aucun voyage enregistré. Remplis le numéro et la date au-dessus, puis touche « Enregistrer pour plus tard ».</p>'}
function voyGo(t){$('#num').value=t.nums.join(' + ');$('#date').value=t.date;$('#gtime').value=t.time||'';$('#gdep').value=t.from||'';$('#garr').value=t.to||'';$('#seat').value=t.seat||'';
 J.family=t.fam||'';J.ticketType=t.typ||'';J.scan=t.fam||t.typ?tripKey(t.nums,t.date):'';load()}
// à l'ouverture : reprend tout seul le voyage en cours, sauf si un autre trajet est affiché ou en cours de saisie
function voyAuto(){const idle=$('#trip').classList.contains('hidden')?!$('#num').value.trim():S.length&&J.k>=J.nums.length-1&&S[ix().b].arr<Date.now()-600000;if(!idle)return;
 const cur=(J.nums||[]).length?tripKey(J.nums,J.date):'',t=(VOY.trips||[]).find(x=>x.live&&x.id!==cur);if(t)voyGo(t)}
async function voySync(){try{const r=await fetch('/api/voyages');if(!r.ok)return;VOY=await r.json();voyShow();voyAuto()}catch(e){voyShow()}}
$('#plan').onclick=async()=>{const v=voyForm();$('#err').textContent='';if(!v.nums.length||!v.date){$('#err').textContent='Renseigne le numéro et la date.';return}
 try{clearTimeout(retry);await voyApi('PUT','',v);for(const k of['num','gdep','garr','gtime','seat'])if($('#trip').classList.contains('hidden'))$('#'+k).value='';
  toast(pushOn?'Voyage enregistré ✔ Tu seras prévenu, même appli fermée.':'Voyage enregistré ✔ Active les notifications pour être prévenu appli fermée.');$('#voy').scrollIntoView({behavior:'smooth'})}
 catch(e){$('#err').textContent=/fetch|load failed|network/i.test(e.message)?'Pas de connexion : le voyage n’est pas enregistré.':'Voyage non enregistré : '+e.message+'.'}};
$('#voyL').addEventListener('click',async e=>{const b=e.target.closest('button');if(!b)return;const t=VOY.trips.find(x=>x.id===(b.dataset.go||b.dataset.rm));if(!t)return;
 if(b.dataset.go){voyGo(t);return}if(!confirm('Supprimer ce voyage enregistré ?'))return;try{await voyApi('DELETE','?id='+encodeURIComponent(t.id));voySig=''}catch(x){toast('Suppression impossible sans connexion.')}});
const canPush=()=>'serviceWorker' in navigator&&'PushManager' in window&&'Notification' in window;
function pushShow(m){$('#notif').textContent=pushOn?'🔕 Couper les notifications':'🔔 Activer les notifications';
 $('#notifMsg').textContent=m||(pushOn?'Notifications actives sur cet appareil : retard, suppression, correspondance et arrivée, même appli fermée.':'Pour être prévenu d’un retard ou d’une suppression même quand l’appli est fermée.')}
async function pushSave(sub){const r=await fetch('/api/push',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(sub)});if(!r.ok)throw new Error('enregistrement refusé');return r.json()}
async function pushInit(){pushShow();if(!('serviceWorker' in navigator))return;
 try{await navigator.serviceWorker.register('/sw.js');if(!canPush())return;const sub=await(await navigator.serviceWorker.ready).pushManager.getSubscription();
  if(sub&&Notification.permission==='granted'){pushOn=true;pushShow();voyFollow();await pushSave(sub)}}catch(e){}}
$('#notif').onclick=async()=>{
 if(!canPush()){pushShow(/iphone|ipad/i.test(navigator.userAgent)?'Sur iPhone, les notifications marchent seulement depuis l’icône de l’écran d’accueil : dans Safari, touche Partager puis « Sur l’écran d’accueil ».':'Ce navigateur ne permet pas les notifications appli fermée.');return}
 try{const reg=await navigator.serviceWorker.ready;
  if(pushOn){const sub=await reg.pushManager.getSubscription();if(sub){await fetch('/api/push',{method:'DELETE',headers:{'content-type':'application/json'},body:JSON.stringify({endpoint:sub.endpoint})});await sub.unsubscribe()}pushOn=false;pushShow('Notifications coupées sur cet appareil.');return}
  if(await Notification.requestPermission()!=='granted'){pushShow('Notifications refusées. Pour les autoriser : Réglages de l’iPhone, Notifications, Voyage Train.');return}
  if(!VOY.key)await voySync();const sub=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:keyBytes(VOY.key)}),j=await pushSave(sub);
  pushOn=true;pushShow(j.test&&j.test>=300?'Abonné, mais la notification de test a été refusée (code '+j.test+'). Note ce code.':'');voyFollow()}
 catch(e){pushShow('Activation impossible : '+e.message)}};
// ---------- Hors connexion ----------
function net(){$('#off').classList.toggle('hidden',navigator.onLine!==false)}
window.addEventListener('offline',net);window.addEventListener('online',()=>{net();if(S.length)refresh();voySync()});net();
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'){if(S.length&&Date.now()-UP>60000)refresh();voySync()}});
$('#go').onclick=load;
window.addEventListener('resize',()=>{if(fsMode)setTimeout(mapFit,80);else if(map)map.invalidateSize()});
$('#sdep').onchange=()=>{M.a=S[+$('#sdep').value].id;draw(true);save();voyFollow()};
$('#sarr').onchange=()=>{M.b=S[+$('#sarr').value].id;draw(true);save();voyFollow()};
(()=>{const x=new Date();$('#date').value=x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0')+'-'+String(x.getDate()).padStart(2,'0')})();
try{const c=JSON.parse(localStorage.getItem('last')||'null');
 if(c&&c.S&&c.S.length&&Date.now()-c.ts<6*3600000&&c.S[c.S.length-1].arr>Date.now()-3600000){
  J=c.J;S=c.S;scanCheck();pickLoad();M.a=c.M.a;M.b=c.M.b;UP=c.ts;$('#num').value=J.nums.join(' + ');$('#date').value=J.date;
  $('#trip').classList.remove('hidden');draw();timer=setInterval(refresh,60000);window._tk=setInterval(tick,1000);awake()}}catch(e){}
document.querySelectorAll('#nav button').forEach(b=>b.onclick=()=>show(b.dataset.v));
document.querySelectorAll('#gpick button').forEach(b=>b.onclick=()=>guide(b.dataset.g));
$('#rtype').onchange=()=>{const v=$('#rtype').value;if(!v)return;pickSet({t:{tgv:'TGV INOUI',ouigo:'OUIGO',lio:'TER liO',ter:'TER'}[v]});J.type=J.man;save();draw(true)};
$('#cfile').onchange=e=>{const f=e.target.files[0];e.target.value='';if(f)compoStart(f)};
$('#cform').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.sv)b.classList.toggle('on');else if(b.id==='cf-save')compoSave();else if(b.id==='cf-cancel')$('#cform').classList.add('hidden')});
$('#compo').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.id==='cre')$('#cfile').click();if(b.id==='cdel'&&confirm('Supprimer la composition enregistrée ?')){const n=nn(J.num);try{localStorage.removeItem('compo:'+n)}catch(x){}fetch('/api/compo?num='+n,{method:'DELETE'}).catch(()=>{});J.compo=null;draw(true);save()}});
$('#compo').addEventListener('change',e=>{if(e.target.id!=='cpick')return;const v=e.target.value;if(!v)return;e.target.blur();if(IMG[v])applyImg(v)});
$('#rt').onchange=simu;$('#rd').oninput=simu;$('#rc').onchange=simu;$('#seeR').onclick=()=>show('droits');
$('#v-historique').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.rec){show('droits');guide('recl');return}if(b.dataset.cp){claimCopy();return}if(b.id==='hsav'){histSaveFile();return}if(b.dataset.cl){histEd='';histCl=histCl===b.dataset.cl?'':b.dataset.cl;renderHist()}else if(b.dataset.ed){histCl='';histEd=histEd===b.dataset.ed?'':b.dataset.ed;renderHist()}else if(b.dataset.ok){histSave(b.dataset.ok);histEd='';renderHist()}else if(b.dataset.no){histEd=histCl='';renderHist()}else if(b.dataset.del){histDel([b.dataset.del]);renderHist()}else if(b.id==='hclr'&&confirm('Effacer tout l’historique ? C’est définitif : pense à toucher « Sauvegarder » avant.')){histDel(histGet().map(x=>x.id),true);renderHist()}});
$('#v-historique').addEventListener('change',e=>{if(e.target.id==='hres'&&e.target.files[0]){const f=e.target.files[0];e.target.value='';histRestore(f)}});
$('#aq').oninput=renderAide;$('#aseg').addEventListener('click',e=>{const b=e.target.closest('button');if(b){aideV=b.dataset.a;$('#aq').value='';renderAide()}});$('#aideL').addEventListener('click',e=>{const b=e.target.closest('button');if(b)show(b.dataset.v)});
show(({'#historique':'historique','#droits':'droits','#aide':'aide'})[location.hash]||'suivi');
syncHist();voySync();pushInit();
</script></body></html>`;

// ---------- Serveur : flux GTFS-RT ouvert de la SNCF, décodé à la main (aucune clé) ----------
const RT = "https://proxy.transport.data.gouv.fr/resource/sncf-gtfs-rt-trip-updates";
const ODS = "https://ressources.data.sncf.com/api/explore/v2.1/catalog/datasets/";
const J = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { "content-type": "application/json", "cache-control": "no-store" } });

function rd(b) { // lecteur protobuf minimal -> [[champ, type, valeur]]
  let p = 0; const out = [];
  const v = () => { // nombres courts : calcul direct ; nombres longs (négatifs) : BigInt
    const q = p; let r = 0, m = 1, c; do { c = b[p++]; r += (c & 127) * m; m *= 128; } while (c & 128);
    if (p - q <= 7) return r;
    let R = 0n, s = 0n; for (let i = q; i < p; i++) { R |= BigInt(b[i] & 127) << s; s += 7n; } return Number(BigInt.asIntN(64, R));
  };
  while (p < b.length) {
    const k = v(), f = k >> 3, w = k & 7; let x;
    if (w === 0) x = v();
    else if (w === 2) { const l = v(); x = b.subarray(p, p + l); p += l; }
    else if (w === 1) { p += 8; x = 0; } else if (w === 5) { p += 4; x = 0; } else break;
    out.push([f, w, x]);
  }
  return out;
}
const g = (a, f) => a.filter(e => e[0] === f).map(e => e[2]);
const TD = new TextDecoder(), str = u => u ? TD.decode(u) : "";

// Type de train déduit des identifiants du flux (meilleur effort)
const kindOf = (...a) => { const t = a.join(" "); return /OUIGO/i.test(t) ? "OUIGO" : /INOUI/i.test(t) ? "TGV INOUI" : /INTERCIT/i.test(t) ? "INTERCITES" : /\bTER\b/i.test(t) ? "TER" : ""; };
async function feed() {
  const r = await fetch(RT, { cf: { cacheTtl: 30 } });
  if (!r.ok) throw new Error("Flux SNCF indisponible (" + r.status + ")");
  return new Uint8Array(await r.arrayBuffer());
}
const train = async (num, date) => findTrips(await feed(), num, date);
function findTrips(buf, num, date) {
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

// ---------- Voyages enregistrés, surveillance et notifications ----------
// Un seul objet « Suivi » garde les voyages et les téléphones abonnés. Il se réveille tout seul :
// toutes les minutes pendant un voyage, rarement avant, jamais s'il n'y a rien à surveiller.
const MIN = 60000, H = 60 * MIN;
const parisOffset = x => { const p = Object.fromEntries(new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Paris", hourCycle: "h23", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit" }).formatToParts(new Date(x)).map(q => [q.type, q.value])); return Date.parse(p.year + "-" + p.month + "-" + p.day + "T" + p.hour + ":" + p.minute + ":00Z") - Math.floor(x / MIN) * MIN; };
const paris = (date, t) => { const u = Date.parse(date + "T" + t + ":00Z"); return u - parisOffset(u - parisOffset(u)); };
const hhmm = ms => new Date(ms).toLocaleTimeString("fr-FR", { timeZone: "Europe/Paris", hour: "2-digit", minute: "2-digit" });
const norm = s => String(s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();

function cleanVoy(v) {
  if (!v || !/^\d{4}-\d{2}-\d{2}$/.test(v.date || "") || isNaN(Date.parse(v.date))) return null;
  const nums = (Array.isArray(v.nums) ? v.nums : []).map(x => String(x).replace(/\D/g, "").slice(0, 6)).filter(x => nn(x).length >= 2).slice(0, 4);
  if (!nums.length) return null;
  const s = (x, n) => String(x == null ? "" : x).slice(0, n);
  return { id: nums.map(nn).join("+") + "|" + v.date, date: v.date, nums, time: /^([01]\d|2[0-3]):[0-5]\d$/.test(v.time || "") ? v.time : "", from: s(v.from, 60), to: s(v.to, 60), a: s(v.a, 8).replace(/\D/g, ""), b: s(v.b, 8).replace(/\D/g, ""), seat: s(v.seat, 20), fam: s(v.fam, 20), typ: s(v.typ, 20) };
}
const voyStart = t => paris(t.date, "00:00") - H, voyEnd = t => paris(t.date, "00:00") + 36 * H;
const legsOf = t => t.nums.map((n, i) => (t.legs || [])[i] || {});
const voyLive = t => legsOf(t).some(l => l.seen && !l.done);
const voyOver = (t, now) => now >= voyEnd(t) || legsOf(t).every(l => l.done);
function voyNext(t, now) { // heure de la prochaine vérification
  if (now < voyStart(t)) return voyStart(t);
  if (legsOf(t).some(l => l.seen)) return now + MIN;
  if (t.time) { const d = paris(t.date, t.time), w = d - 75 * MIN; return now >= w && now <= d + 3 * H ? now + 2 * MIN : now < w ? Math.min(now + 10 * MIN, w) : now + 10 * MIN; }
  return now + 5 * MIN;
}
// Compare un voyage aux données du moment : renvoie les messages à envoyer et les trajets terminés
function voyCheck(t, trains, nameOf, now) {
  const msgs = [], ends = [], legs = legsOf(t), N = t.nums.length;
  const st = trains.map(x => x ? x.stops.filter(s => s.arr) : []);
  const find = (S, uic, name, from) => { if (uic) { const i = S.findIndex((s, k) => k >= from && s.uic === uic); if (i >= 0) return i; } const q = norm(name); return q ? S.findIndex((s, k) => { const n = norm(nameOf(s.uic)); return k >= from && n && (n.includes(q) || q.includes(n)); }) : -1; };
  const nm = s => nameOf(s.uic) || "ta gare";
  t.nums.forEach((num, i) => {
    const l = legs[i], tr = trains[i], S = st[i]; if (l.done) return;
    const say = (kind, text) => msgs.push({ num, kind, title: "Train " + num, body: text });
    const finish = () => { l.done = 1; if (l.rec) ends.push(l.rec); };
    if (!tr) { if (l.seen && now > (l.end || 0) + 10 * MIN) finish(); return; }
    if (tr.canceled && !l.can) { l.can = 1; say("cancel", "Ton train est supprimé."); }
    if (!S.length) { l.seen = 1; l.end = l.end || now + 2 * H; if (tr.canceled && !l.rec) l.rec = { id: t.date + "|" + num, date: t.date, num, type: tr.kind || "", from: t.from, to: t.to, canceled: true, delay: 0 }; if (now > l.end) finish(); return; }
    const cross = (x, y) => S.findIndex(s => s.uic && y.some(z => z.uic === s.uic)); // gare commune avec le train voisin
    let a = i === 0 ? find(S, t.a, t.from, 0) : cross(S, st[i - 1]); if (a < 0) a = 0;
    let b = i === N - 1 ? find(S, t.b, t.to, a + 1) : cross(S, st[i + 1]); if (b <= a) b = S.length - 1;
    const A = S[a], B = S[b], dd = Math.round(A.dDep / 60), da = Math.round(B.dArr / 60);
    l.end = B.arr;
    l.rec = { id: t.date + "|" + num, date: t.date, num, type: tr.kind || "", from: nm(A), to: nm(B), dep: A.dep - A.dDep * 1000, arr: B.arr - B.dArr * 1000, arrReal: B.arr, delay: da, canceled: !!tr.canceled };
    if (now > B.arr + 5 * MIN) { l.seen = 1; finish(); return; }
    if (tr.canceled) { l.seen = 1; return; }
    const before = now < A.dep, cur = before ? dd : da, ref = before ? l.dd : l.da;
    if (!l.seen) {
      l.seen = 1; l.dd = dd; l.da = da;
      if (before && !t.quiet) say("go", "Départ de " + nm(A) + " à " + hhmm(A.dep) + ", arrivée à " + nm(B) + " à " + hhmm(B.arr) + ". " + (dd >= 1 ? "Retard annoncé : " + dd + " min." : "À l’heure pour l’instant."));
    } else if (Math.abs(cur - ref) >= 5) {
      l.dd = dd; l.da = da;
      const w = before ? "au départ de " + nm(A) + " (" + hhmm(A.dep) + ")" : "à l’arrivée à " + nm(B) + " (" + hhmm(B.arr) + ")";
      say("delay", cur < 5 ? "Retard résorbé " + w + "." : "Retard de " + cur + " min " + w + ".");
    }
    for (const [k, s] of [["sa", A], ["sb", B]]) if (s.skipped && !l[k]) { l[k] = 1; say("skip", "Attention : ton train ne dessert plus " + nm(s) + "."); }
    if (!before && !l.near && now < B.arr && B.arr - now <= 6 * MIN) { l.near = 1; say("near", "Prépare-toi : descente à " + nm(B) + " dans " + Math.max(1, Math.round((B.arr - now) / MIN)) + " min."); }
    if (i < N - 1 && st[i + 1].length && now < B.arr && !trains[i + 1].canceled) {
      const y = st[i + 1].find(s => s.uic && s.uic === B.uic);
      if (y) { const m = Math.round((y.dep - B.arr) / MIN), lv = m <= 0 ? 0 : m < 4 ? 1 : 2, was = l.conn == null ? 2 : l.conn; l.conn = lv;
        if (lv < was) say("conn", lv ? "Correspondance serrée à " + nm(B) + " : " + m + " min avant le train " + t.nums[i + 1] + "." : "Correspondance menacée à " + nm(B) + " : tu arrives après le départ du train " + t.nums[i + 1] + "."); }
    }
  });
  if (t.time && !t.miss && !legs[0].seen && now > paris(t.date, t.time) + 20 * MIN) { t.miss = 1; msgs.push({ num: t.nums[0], kind: "miss", title: "Train " + t.nums[0], body: "Train introuvable dans les données SNCF. Vérifie les écrans en gare." }); }
  t.legs = legs;
  return { msgs, ends };
}

// Envoi d'une notification chiffrée (norme Web Push : RFC 8291 et RFC 8292)
const cat8 = (...a) => { const o = new Uint8Array(a.reduce((n, x) => n + x.length, 0)); let p = 0; for (const x of a) { o.set(x, p); p += x.length; } return o; };
async function hkdf(salt, ikm, info, len) { const k = await crypto.subtle.importKey("raw", ikm, "HKDF", false, ["deriveBits"]); return new Uint8Array(await crypto.subtle.deriveBits({ name: "HKDF", hash: "SHA-256", salt, info }, k, len * 8)); }
async function pushSend(sub, vapid, origin, msg) {
  const EC = { name: "ECDH", namedCurve: "P-256" }, ua = unb64u(sub.p256dh), auth = unb64u(sub.auth);
  const kp = await crypto.subtle.generateKey(EC, true, ["deriveBits"]), pub = new Uint8Array(await crypto.subtle.exportKey("raw", kp.publicKey));
  const sh = new Uint8Array(await crypto.subtle.deriveBits({ name: "ECDH", public: await crypto.subtle.importKey("raw", ua, EC, false, []) }, kp.privateKey, 256));
  const ikm = await hkdf(auth, sh, cat8(te.encode("WebPush: info\0"), ua, pub), 32), salt = crypto.getRandomValues(new Uint8Array(16));
  const cek = await hkdf(salt, ikm, te.encode("Content-Encoding: aes128gcm\0"), 16), iv = await hkdf(salt, ikm, te.encode("Content-Encoding: nonce\0"), 12);
  const key = await crypto.subtle.importKey("raw", cek, "AES-GCM", false, ["encrypt"]);
  const ct = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv }, key, cat8(te.encode(JSON.stringify(msg)), new Uint8Array([2]))));
  const body = cat8(salt, new Uint8Array([0, 0, 16, 0, pub.length]), pub, ct);
  const sk = await crypto.subtle.importKey("jwk", vapid.jwk, { name: "ECDSA", namedCurve: "P-256" }, false, ["sign"]);
  const jt = b64u(te.encode('{"typ":"JWT","alg":"ES256"}')) + "." + b64u(te.encode(JSON.stringify({ aud: new URL(sub.endpoint).origin, exp: Math.floor(Date.now() / 1000) + 12 * 3600, sub: origin })));
  const sig = b64u(await crypto.subtle.sign({ name: "ECDSA", hash: "SHA-256" }, sk, te.encode(jt)));
  const r = await fetch(sub.endpoint, { method: "POST", headers: { ttl: "1800", urgency: "high", "content-encoding": "aes128gcm", "content-type": "application/octet-stream", authorization: "vapid t=" + jt + "." + sig + ", k=" + vapid.pub }, body });
  if (!r.ok) console.log("push refusé", r.status, (await r.text().catch(() => "")).slice(0, 200));
  return r.status;
}
// Seuls les vrais services de notification sont acceptés
const PUSH_HOSTS = /(^|\.)(push\.apple\.com|fcm\.googleapis\.com|push\.services\.mozilla\.com|notify\.windows\.com)$/;
function cleanSub(s) {
  try { const u = new URL(s.endpoint), k = s.keys || {}; if (u.protocol !== "https:" || !PUSH_HOSTS.test(u.hostname) || s.endpoint.length > 1000) return null;
    if (unb64u(k.p256dh).length !== 65 || unb64u(k.auth).length !== 16) return null; return { endpoint: s.endpoint, p256dh: k.p256dh, auth: k.auth }; } catch (e) { return null; }
}

export class Suivi {
  constructor(state, env) { this.s = state.storage; this.env = env; }
  async list(k) { return (await this.s.get(k)) || []; }
  async vapid() {
    let v = await this.s.get("vapid"); if (v) return v;
    const kp = await crypto.subtle.generateKey({ name: "ECDSA", namedCurve: "P-256" }, true, ["sign", "verify"]);
    const n = { jwk: await crypto.subtle.exportKey("jwk", kp.privateKey), pub: b64u(await crypto.subtle.exportKey("raw", kp.publicKey)) };
    v = await this.s.get("vapid"); if (v) return v;
    await this.s.put("vapid", n); return n;
  }
  async view() { const now = Date.now(); return J({ trips: (await this.list("trips")).filter(t => !voyOver(t, now)).sort((x, y) => (x.date + x.time).localeCompare(y.date + y.time)).map(t => ({ ...t, legs: undefined, live: voyLive(t) })), key: (await this.vapid()).pub }); }
  async plan(soon) { // programme le prochain réveil
    const now = Date.now(), T = (await this.list("trips")).filter(t => !voyOver(t, now));
    if (!T.length) return this.s.deleteAlarm();
    await this.s.setAlarm(Math.min(...T.map(t => soon && now >= voyStart(t) ? now + 1000 : voyNext(t, now))));
  }
  async send(msgs) {
    const subs = await this.list("subs"); if (!subs.length || !msgs.length) return 0;
    const v = await this.vapid(), o = (await this.s.get("origin")) || "https://example.com", dead = []; let ok = 0;
    for (const m of msgs) for (const s of subs) { if (dead.includes(s.endpoint)) continue; try { const c = await pushSend(s, v, o, m); if (c === 404 || c === 410) dead.push(s.endpoint); else if (c < 300) ok++; } catch (e) { console.log("push en échec", e.message); } }
    if (dead.length) await this.s.put("subs", (await this.list("subs")).filter(x => !dead.includes(x.endpoint)));
    return ok;
  }
  async fetch(req) {
    const u = new URL(req.url), p = u.pathname, m = req.method;
    if (p === "/api/voyages") {
      if (m === "PUT") {
        const raw = await req.json().catch(() => null), v = cleanVoy(raw), now = Date.now(); if (!v) return J({ error: "voyage invalide" }, 400);
        if (now >= voyEnd(v)) return J({ error: "date passée" }, 400);
        const T = (await this.list("trips")).filter(t => !voyOver(t, now)), i = T.findIndex(t => t.id === v.id);
        if (i >= 0) { const o = T[i]; for (const k of ["time", "from", "to", "a", "b", "seat", "fam", "typ"]) if (!v[k]) v[k] = o[k]; if (raw.from && !raw.a && raw.from !== o.from) v.a = ""; if (raw.to && !raw.b && raw.to !== o.to) v.b = ""; T[i] = { ...o, ...v }; }
        else { if (T.length >= 30) return J({ error: "30 voyages au maximum" }, 400); T.push({ ...v, quiet: raw.quiet ? 1 : 0 }); }
        await this.s.put("trips", T); await this.plan(true);
      } else if (m === "DELETE") { await this.s.put("trips", (await this.list("trips")).filter(t => t.id !== u.searchParams.get("id"))); await this.plan(); }
      else if (m !== "GET") return J({ error: "méthode non permise" }, 405);
      return this.view();
    }
    if (p === "/api/push") {
      const b = await req.json().catch(() => null);
      if (m === "POST") {
        const s = cleanSub(b || {}); if (!s) return J({ error: "abonnement invalide" }, 400);
        const L = await this.list("subs"), known = L.some(x => x.endpoint === s.endpoint);
        await this.s.put("subs", L.filter(x => x.endpoint !== s.endpoint).concat(s).slice(-10)); await this.s.put("origin", u.origin);
        let test = null; if (!known) { try { test = await pushSend(s, await this.vapid(), u.origin, { kind: "test", title: "Mon Voyage Train", body: "Notifications activées ✔ Tu seras prévenu même si l’appli est fermée." }); } catch (e) { test = 0; } }
        return J({ ok: true, test });
      }
      if (m === "DELETE") { await this.s.put("subs", (await this.list("subs")).filter(x => x.endpoint !== (b && b.endpoint))); return J({ ok: true }); }
      return J({ error: "méthode non permise" }, 405);
    }
    return J({ error: "introuvable" }, 404);
  }
  async alarm() {
    try { await this.watch(); } catch (e) { console.log("surveillance en échec", e.message); }
    const now = Date.now(), T = await this.list("trips"), keep = T.filter(t => !voyOver(t, now));
    if (keep.length !== T.length) await this.s.put("trips", keep);
    await this.plan();
  }
  async watch() {
    const now = Date.now(), T = (await this.list("trips")).filter(t => now >= voyStart(t) && !voyOver(t, now)); if (!T.length) return;
    const buf = await feed(), names = (await this.s.get("names")) || {}, msgs = [], ends = [], done = {};
    for (const t of T) {
      const tr = t.nums.map(n => findTrips(buf, n, t.date)[0]);
      const miss = [...new Set(tr.flatMap(x => x ? x.stops.map(s => s.uic) : []))].filter(x => x && !names[x]).slice(0, 40);
      await Promise.all(miss.map(async x => { const r = await gare(x).catch(() => ({})); if (r.name) names[x] = r.name; }));
      if (miss.length) await this.s.put("names", names);
      const r = voyCheck(t, tr, x => names[x], now); done[t.id] = t; ends.push(...r.ends);
      for (const m of r.msgs) { if (m.kind === "delay" || m.kind === "cancel") { const c = (await alertes(m.num).catch(() => [])).map(a => a.cause).find(Boolean); if (c) m.body += " Motif : " + c + "."; } msgs.push(m); }
    }
    // l'utilisateur a pu modifier ou supprimer un voyage pendant la vérification : on ne met à jour que l'état
    await this.s.put("trips", (await this.list("trips")).map(t => done[t.id] ? { ...t, legs: done[t.id].legs, miss: done[t.id].miss } : t));
    await this.send(msgs);
    if (ends.length && this.env.TRAIN_KV) await histEnd(this.env.TRAIN_KV, ends, now);
  }
}
// Fin de trajet : complète l'historique (sans toucher au type de train déjà connu)
async function histEnd(kv, ends, now) {
  let h; try { h = JSON.parse((await kv.get("hist")) || "[]"); } catch (e) { return; }
  for (const r of ends) { const i = h.findIndex(x => x.id === r.id), o = i >= 0 ? h[i] : null; if (o && o.man) continue;
    const n = clean({ ...(o || {}), ...r, type: (o && o.type) || r.type, max: Math.max((o && o.max) || 0, r.delay || 0), ts: now }); if (o) h[i] = n; else h.push(n); }
  h.sort((a, b) => (b.date || "").localeCompare(a.date || "") || (b.ts || 0) - (a.ts || 0)); await kv.put("hist", JSON.stringify(h.slice(0, 200)));
}

// ---------- Fonctionnement hors connexion et réception des notifications ----------
const SW = `const C='train-v1';
const LIB=/^https:\\/\\/cdnjs\\.cloudflare\\.com\\/ajax\\/libs\\/leaflet\\//;
const keep=(k,r)=>caches.open(C).then(c=>c.put(k,r)).catch(()=>{});
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil((async()=>{
 try{const r=await fetch('/',{redirect:'manual'});if(r.ok)await keep('/',r)}catch(x){}
 for(const f of ['leaflet.min.css','leaflet.min.js']){const u='https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/'+f;try{const r=await fetch(u);if(r.ok)await keep(u,r)}catch(x){}}})())});
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k!==C)await caches.delete(k);await self.clients.claim()})()));
async function page(req){ // réseau d'abord, dernière version gardée si le réseau ne répond pas en 6 s
 const net=fetch(req).then(r=>{if(r.ok&&r.type==='basic')keep('/',r.clone());return r});
 const old=await caches.match('/');if(!old)return net;
 return Promise.race([net.catch(()=>old),new Promise(f=>setTimeout(()=>f(old),6000))])}
async function first(req,key){const o=await caches.match(key);if(o)return o;const r=await fetch(new Request(key,{mode:'cors',credentials:'same-origin'}));if(r.ok&&!r.redirected)keep(key,r.clone());return r}
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
 if(u.origin===location.origin){if(u.pathname==='/logout'){e.waitUntil(caches.delete(C));return}
  if(q.mode==='navigate'&&u.pathname==='/')e.respondWith(page(q));else if(u.pathname.startsWith('/img/'))e.respondWith(first(q,q.url));return}
 if(LIB.test(q.url))e.respondWith(first(q,q.url).catch(()=>fetch(q)))});
self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch(x){}
 e.waitUntil(self.registration.showNotification(d.title||'Mon Voyage Train',{body:d.body||'Ouvre l’appli pour voir ton voyage.',icon:'/icon-192.png',badge:'/icon-192.png',tag:(d.num||'')+(d.kind||''),renotify:true}))});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil((async()=>{const w=await self.clients.matchAll({type:'window'});for(const c of w)if('focus' in c)return c.focus();return self.clients.openWindow('/')})())});
`;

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
  if (p === "/sw.js") return new Response(SW, { headers: { "content-type": "text/javascript;charset=utf-8", "cache-control": "no-cache" } });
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
  const h = '<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="robots" content="noindex"><meta name="theme-color" content="#0b1d3a"><title>Connexion · Mon Voyage Train</title><link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="/apple-touch-icon.png"><link rel="manifest" href="/manifest.webmanifest"><style>*{box-sizing:border-box}body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;background:#0b1d3a;font-family:system-ui,Segoe UI,Roboto,sans-serif;padding:16px}.c{background:#fff;border-radius:16px;padding:26px 22px;width:100%;max-width:380px;text-align:center;border-top:5px solid #c8102e}h1{font-size:20px;color:#0b1d3a;margin:10px 0 4px}p{color:#6b778c;font-size:14px;margin:6px 0 16px}input{width:100%;padding:13px;font-size:17px;border:1px solid #ccd3df;border-radius:10px;margin-bottom:12px}button{width:100%;background:#c8102e;color:#fff;border:0;border-radius:10px;padding:13px;font-size:16px;font-weight:700;cursor:pointer}.e{color:#c8102e;font-weight:600;margin:0 0 12px}</style></head><body><div class="c"><img src="/icon-192.png" width="72" height="72" alt="" style="border-radius:16px">' + body + '</div></body></html>';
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
const FIELDS = { id: "s", date: "s", num: "s", type: "s", from: "s", to: "s", dep: "n", arr: "n", arrReal: "n", delay: "n", max: "n", dist: "n", ts: "n", canceled: "b", man: "b" };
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

export default {
  async fetch(req, env) {
    const u = new URL(req.url), p = u.pathname;
    const a = asset(p); if (a) return a;
    if (!env.APP_PASSWORD) return shell('<h1>Configuration</h1><p>Le mot de passe n’est pas encore défini. Dans Cloudflare, ajoute le secret <b>APP_PASSWORD</b> à ce Worker, puis déploie à nouveau.</p>', 503);
    if (p === "/login") return login(req, env);
    if (p === "/logout") return new Response(null, { status: 302, headers: { location: "/login", "cache-control": "no-store", "set-cookie": COOKIE + "=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0" } });
    if (!(await okSession(req, env))) return p.startsWith("/api/") ? J({ error: "non connecté" }, 401) : new Response(null, { status: 302, headers: { location: "/login", "cache-control": "no-store" } });
    // illustrations : fichiers de public/img, servis seulement après connexion
    if (/^\/img\/(\w+\.webp|voies\.json)$/.test(p)) {
      const r = await env.ASSETS.fetch(req); if (!r.ok) return r;
      const h = new Headers(r.headers); h.set("cache-control", "private, max-age=604800");
      return new Response(r.body, { status: r.status, headers: h });
    }
    try {
      if (p === "/api/hist") return await histApi(req, env, u);
      if (p === "/api/voyages" || p.startsWith("/api/push")) return await env.SUIVI.get(env.SUIVI.idFromName("moi")).fetch(req);
      if (p === "/api/compo") return await compoApi(req, env, u);
      if (p === "/api/train") return J({ trips: await train(u.searchParams.get("num") || "", u.searchParams.get("date") || "") });
      if (p === "/api/alertes") return J({ alertes: await alertes(u.searchParams.get("num") || "") });
      if (p === "/api/gare") return J(await gare((u.searchParams.get("uic") || "").replace(/\D/g, "")));
    } catch (e) { return J({ error: e.message }, 500); }
    return new Response(HTML, { headers: { "content-type": "text/html;charset=utf-8", "cache-control": "no-store" } });
  },
};
