# Mon Voyage Train

Application pour suivre mes trains, garder l'historique de mes voyages et connaître mes droits en cas de retard.

- `worker.js` : le code de l'application
- Dans `worker.js`, la classe `Suivi` surveille les voyages enregistrés et envoie les notifications
- `public/img/` : les illustrations des trains
- `wrangler.jsonc` : la configuration Cloudflare
- Chaque fusion dans `main` est publiée automatiquement sur Cloudflare.
