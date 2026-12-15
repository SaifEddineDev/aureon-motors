# Aureon Motors

**Une expérience showroom numérique consacrée aux automobiles de prestige.** Aureon Motors réunit un catalogue immersif, des fiches véhicules détaillées et un espace de gestion de démonstration dans une interface responsive.

**Site en ligne :** [saifeddinedev.github.io/aureon-motors](https://saifeddinedev.github.io/aureon-motors/)

**Administration :** [ouvrir `/admin`](https://saifeddinedev.github.io/aureon-motors/admin)

## Présentation

- Parcourir la collection et consulter les fiches des véhicules.
- Explorer les images, points de vue, caractéristiques et équipements.
- Envoyer une demande de contact ou de rendez-vous depuis l’interface.
- Utiliser l’espace d’administration pour gérer le catalogue de démonstration.
- Profiter d’une interface adaptée aux écrans mobiles et aux ordinateurs.

## Technologies

- React 19 et TypeScript
- Vite 8
- Tailwind CSS 4
- Motion et Lucide React
- Bun pour l’installation reproductible des dépendances
- GitHub Pages et GitHub Actions pour l’hébergement et le déploiement

## Démarrage local

Prérequis : [Bun](https://bun.sh/) et Git.

```bash
git clone https://github.com/SaifEddineDev/aureon-motors.git
cd aureon-motors
bun install --frozen-lockfile
bun run dev
```

Vite affiche l’adresse locale dans le terminal. Pour créer et prévisualiser la version de production :

```bash
bun run build
bun run preview
```

Vérification TypeScript :

```bash
bun run lint
```

## Pages de l’application

| Route | Contenu |
| --- | --- |
| `/` | Accueil et sélection de véhicules |
| `/collection` | Catalogue |
| `/vehicles/:slug` | Fiche détaillée d’un véhicule |
| `/about` | Présentation |
| `/contact` | Coordonnées et formulaire de contact |
| `/admin` | Gestion du catalogue de démonstration |

Sur GitHub Pages, les routes utilisent le préfixe du dépôt. Par exemple : [`/aureon-motors/admin`](https://saifeddinedev.github.io/aureon-motors/admin). La page de secours configurée pour Pages rétablit les routes ouvertes directement.

## Déploiement

Chaque push sur `main` lance le workflow [Deploy to GitHub Pages](.github/workflows/deploy.yml). Le workflow installe les dépendances depuis `bun.lock`, construit le site avec Vite et publie le dossier `dist`.

Le chemin de base Vite et les URL des images sont configurés pour le sous-chemin `/aureon-motors/`. Les images intégrées au code sont empaquetées pendant le build; les images publiques sont servies depuis `public/`.

## Données et administration

Cette version est un prototype front-end statique. Le catalogue, les demandes de rendez-vous et les formulaires sont conservés dans le `localStorage` du navigateur : ils ne sont pas partagés entre visiteurs et ne sont pas envoyés à un serveur. Les images ajoutées dans l’administration sont également enregistrées dans ce navigateur.

La route `/admin` comporte une vérification de code côté client uniquement. Elle ne remplace pas une authentification serveur et ne doit pas protéger des données sensibles ou des opérations de production. Pour un déploiement commercial, relier les formulaires et le catalogue à une API avec une authentification et un stockage côté serveur.

## Structure du projet

```text
src/
  components/   Interface, navigation et composants du showroom
  context/      État de navigation et routes de l’application
  data/         Catalogue et persistance locale de démonstration
  pages/        Pages accueil, collection, véhicule, contact et admin
  assets/       Images intégrées au build
public/         Images publiques et page de secours GitHub Pages
```
