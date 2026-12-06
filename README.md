# Archives LGBTQI+ Paris

![Centre Archives LGBTQI+ Paris](https://cdn.sanity.io/images/znvbuf2x/production/52a0a6c70950f9d98f6d5262b2d0d5a7ef54a1bd-751x529.png)

Site web du Centre Archives LGBTQI+ Paris, développé avec [Next.js](https://nextjs.org/) et [Sanity CMS](https://www.sanity.io/).

## Stack technique

- **Framework** : Next.js 16 (App Router), React 19
- **CMS** : Sanity 6 (Studio embarqué sur `/studio`)
- **Styling** : Tailwind CSS 4
- **Animations** : GSAP
- **Emails** : Resend (formulaire de contact), Brevo (newsletter)
- **Tests** : Vitest, Playwright
- **Déploiement** : Docker, GitHub Container Registry

Documentation technique détaillée (architecture, pile, conventions, ADR) : [`docs/`](./docs/README.md).

## Prérequis

- Node.js 24.x
- npm
- Un projet Sanity avec les variables d'environnement configurées

## Installation

```bash
npm clean-install
cp .env.example .env   # puis renseigner les valeurs (voir Configuration)
npm run dev            # lance d'abord typegen : accès réseau à Sanity requis
```

## Configuration

Le fichier [`.env.example`](./.env.example) liste les variables (sans valeurs). Copier-le en `.env` à la racine et renseigner :

### Variables de build (requis pour `npm run build` et le build Docker)

Ces variables sont intégrées dans le build Next.js et doivent être fournies au moment du build :

```env
NEXT_PUBLIC_SANITY_PROJECT_ID=votre-project-id
NEXT_PUBLIC_SANITY_DATASET=production
```

**Optionnelle :**

```env
NEXT_PUBLIC_SANITY_API_VERSION=2024-02-28
```

> `NEXT_PUBLIC_SANITY_API_VERSION` possède une valeur par défaut (`2024-02-28`) ; elle n'est nécessaire que si vous souhaitez cibler une version d'API Sanity différente.

### Variables d'exécution (requis au démarrage du conteneur)

Ces variables ne sont pas intégrées dans le build et doivent être fournies au runtime :

```env
SANITY_API_READ_TOKEN=votre-token-sanity
RESEND_API_KEY=votre-cle-resend
BREVO_API_KEY=votre-cle-brevo
BREVO_LIST_ID=votre-list-id
BREVO_DOI_TEMPLATE_ID=votre-template-double-opt-in
BREVO_DOI_REDIRECT_URL=https://exemple.fr/merci
CONTACT_RECIPIENT=equipe@exemple.fr
SITE_URL=https://exemple.fr
```

> `SITE_URL` (facultative) est l'URL complète du site (avec `https://`), lue à chaque requête par `robots.txt` et `sitemap.xml` (défaut : `http://localhost:3000`).

> Les formulaires (contact et newsletter) sont limités à 5 envois par heure et par adresse IP, et 100 (contact) ou 200 (newsletter) par heure au total (compteurs en mémoire, par conteneur) ; le formulaire de contact a en plus un champ leurre anti-bot. La limite lit la dernière entrée de `X-Forwarded-For` : le conteneur doit donc se trouver derrière exactement un reverse proxy de confiance. `BREVO_DOI_TEMPLATE_ID` désigne un modèle Brevo de double opt-in (il doit contenir le lien `{{ doubleoptin }}`) ; l'adresse n'est ajoutée à la liste qu'après le clic de confirmation.

> `SANITY_API_READ_TOKEN` est requis uniquement pour le mode preview (brouillons) et l'API `/api/draft`. Il ne doit **jamais** être intégré dans l'image Docker au build ; passez-le uniquement au runtime via `-e` (Docker) ou les variables d'environnement de votre orchestrateur.

### Fichiers d'environnement supportes

- `.env` — standard Node.js / Next.js
- `.env.local` — prioritaire sur `.env`, exclu de git
- `.envrc` — pour les utilisateurs de [direnv](https://direnv.net/), exclu de git

## Architecture des clients Sanity

Le projet utilise deux clients Sanity distincts selon le contexte d'exécution :

| Fichier | Usage | Contexte |
|---------|-------|----------|
| `sanity/lib/client.ts` | Client browser-safe | Sanity Studio (navigateur), `fetchYears.ts` |
| `sanity/lib/server-client.ts` | Client avec `cacheable-lookup` | Server Components, API routes, sitemap |

- **`client.ts`** — client `next-sanity` standard, sans dépendance Node.js. Utilisé par le Sanity Studio qui s'exécute dans le navigateur.
- **`server-client.ts`** — client `next-sanity` optimisé pour le serveur avec mise en cache DNS via `cacheable-lookup` sur les agents `http`/`https` globaux. Utilisé exclusivement côté serveur.

> Ne jamais importer `server-client.ts` depuis du code exécuté dans le navigateur (Studio, composants client) car il dépend de modules Node.js (`http`, `https`).

## Scripts disponibles

| Commande | Description |
|----------|-------------|
| `npm run dev` | Démarre le serveur de développement |
| `npm run build` | Génère le build de production (inclut `typegen`) |
| `npm run start` | Démarre le serveur en production |
| `npm run lint` | Vérifie le code avec ESLint |
| `npm test` | Lance les tests unitaires (Vitest) |
| `npm run test:watch` | Tests unitaires en mode watch |
| `npm run test:e2e` | Tests e2e Playwright (build + serveur ; requiert les variables Sanity) |
| `npm run typegen` | Extrait le schéma Sanity et génère les types |

## Build Docker

Le build est entièrement autonome dans Docker (multi-stage) : Node.js compile l'application dans l'image, aucune étape de build locale n'est requise.

```bash
docker build -f docker/Dockerfile -t archives-lgbtqi .
```

Avec les variables de build :

```bash
docker build -f docker/Dockerfile \
  --build-arg NEXT_PUBLIC_SANITY_PROJECT_ID=xxx \
  --build-arg NEXT_PUBLIC_SANITY_DATASET=production \
  -t archives-lgbtqi .
```

> Ne passez **pas** `SANITY_API_READ_TOKEN` en `build-arg`. Ce token est lu au runtime uniquement.

Lancer le conteneur :

```bash
docker run -p 3000:3000 \
  -e SANITY_API_READ_TOKEN=xxx \
  -e RESEND_API_KEY=xxx \
  -e BREVO_API_KEY=xxx \
  -e BREVO_LIST_ID=xxx \
  -e BREVO_DOI_TEMPLATE_ID=xxx \
  -e BREVO_DOI_REDIRECT_URL=https://exemple.fr/merci \
  -e CONTACT_RECIPIENT=equipe@exemple.fr \
  -e SITE_URL=https://exemple.fr \
  archives-lgbtqi
```

L'image est construite en multi-stage : Node.js compile l'application, puis les artefacts (`.next`, `node_modules`, `next.config.js`) sont copiés directement dans l'image finale sans passer par une archive. L'image utilise un utilisateur non-root (`app`, UID/GID 10001) et expose le port `3000`. Le contexte de build exclut `docs/`, `tests/`, `node_modules`, `.next`, `.env*` et les fichiers Markdown (`.dockerignore`). Les variables `HOST` et `PORT` sont prises en charge par le point d'entrée (`docker/docker-entrypoint.sh`).

## CI/CD

Deux workflows GitHub Actions :

**Tests** (`.github/workflows/test.yml`, sur chaque pull request, jeton en lecture seule) : `npm run lint`, `npx tsc --noEmit`, `npm run test:coverage`, `npm audit --omit=dev --audit-level=critical`.

**Build et publication** (`.github/workflows/build.yml`) :

- Déclenchement uniquement sur la branche `main` ou les tags de version (`v*`)
- Build de l'image Docker (architecture du runner) avec les arguments de build pour les variables Sanity (sans lint ni tests)
- Push sur GitHub Container Registry (tags uniquement)
- Génération d'attestations de build (uniquement pour les releases taguées)
- Cache Docker via GitHub Actions Cache

## Outils de développement

Le projet inclut une configuration [`mise.toml`](./mise.toml) pour les utilisateurs de [mise](https://mise.jdx.dev/) afin de fixer la version de Node.js à 24.

## Changelog

Voir [CHANGELOG.md](./CHANGELOG.md) pour l'historique des modifications.

Le changelog est généré par [git-cliff](https://git-cliff.org/) à partir des commits [Conventional Commits](https://www.conventionalcommits.org) avec une configuration `cliff.toml` qui n'est plus versionnée dans ce dépôt :

- La configuration git-cliff et le script de release `tagme.sh` sont maintenus hors du dépôt ; les auteurs sont déduits de `git log`.
- `.tagme-authors.json` est le fichier local de correspondance des auteurs lu par `tagme.sh` ; il est ignoré par git (il contient des adresses e-mail).
- Les commits des bots (renovate, dependabot, forgejo) et les types `chore(cleanup)`, `chore(typo)`, `chore(version)`, etc. sont exclus du changelog **et** du calcul de version.
- Tant que le projet est en 0.x, un changement incompatible incrémente la version mineure (`breaking_always_bump_major = false`).

## Licence

Propriété du Centre Archives LGBTQI+ Paris.
