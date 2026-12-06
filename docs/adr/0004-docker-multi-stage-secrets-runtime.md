# ADR-0004 : Image Docker multi-stage, secrets au runtime

- **Statut** : Accepté
- **Date** : 2026-05-24 → 2026-05-25 (commits `884d97e`, `92f22a7`, `ca6e4bd`, `b5c3969`, `fe3cc97`)

## Contexte

Le déploiement se fait par conteneur. Le build ne doit pas dépendre de l'environnement local et ne doit embarquer aucun secret.

## Décision

- `docker/Dockerfile` en 3 étapes (`deps` → `builder` → runtime) sur `node:24-alpine`, aligné avec `mise.toml` (Node 24).
- Build-args limités à `NEXT_PUBLIC_SANITY_DATASET` et `NEXT_PUBLIC_SANITY_PROJECT_ID` (intégrés au bundle). Tous les secrets (`SANITY_API_READ_TOKEN`, `RESEND_API_KEY`, `BREVO_*`) sont fournis au runtime.
- Contexte de build restreint par `.dockerignore` : `.git`, `.github`, `docs/`, `tests/`, `node_modules`, `.next`, `.env*` et `*.md` ne sont pas envoyés au démon Docker.
- La télémétrie Sanity est désactivée avant le build (`npx sanity telemetry disable`).
- `npm prune --omit=dev` puis copie de `.next`, `node_modules` et `next.config.js` dans l'image finale.
- Utilisateur non-root `app` (UID/GID 10001), `HOST`/`PORT` lus par `docker/docker-entrypoint.sh` (`npx next start`).
- CI GitHub Actions (`.github/workflows/build.yml`) : build multi-arch sur `main` et sur les tags `v*` ; push GHCR et attestation de provenance **uniquement pour les tags**. Pas de purge automatique des anciennes images.
- En-têtes de sécurité (`X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`) définis dans `next.config.js`.

## Conséquences

- `next.config.js` doit conserver ce nom (copié explicitement par le Dockerfile).
- Le build d'image sur `main` valide la compilation sans publier.
- La CI ne lance ni lint, ni tests (voir [known-issues.md](../known-issues.md)).

## Mise à jour 2026-12-06

Le workflow `build.yml` ne définit pas `platforms:` : l'image est construite pour l'architecture du runner uniquement, et non en multi-arch comme indiqué dans la décision ci-dessus.

La consigne « La CI ne lance ni lint, ni tests » vise `build.yml` seul : `test.yml` exécute lint, `tsc`, les tests avec couverture et `npm audit` sur chaque pull request.
