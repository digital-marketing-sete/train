# Mon Voyage Train

Application pour suivre mes trains, garder l'historique de mes voyages et connaître mes droits en cas de retard.

- `worker.js` : le code de l'application
- Dans `worker.js`, la classe `Suivi` surveille les voyages enregistrés et envoie les notifications
- `public/img/` : les illustrations des trains
- `public/img/voies.json` : le tracé des voies, d’après SNCF Réseau (licence ODbL), préparé par `outils/voies.mjs`
- `tests/` : les vérifications automatiques, lancées par GitHub à chaque pull request
- `wrangler.jsonc` : la configuration Cloudflare
- Chaque fusion dans `main` est publiée automatiquement sur Cloudflare.
