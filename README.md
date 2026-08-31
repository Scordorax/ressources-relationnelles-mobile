# Ressources Relationnelles — Application Mobile

Application mobile **Ionic / Angular / Capacitor** pour la plateforme Ressources Citoyennes. Elle expose les mêmes fonctionnalités que le site web dans une interface optimisée pour les téléphones (iOS et Android).

---

## Table des matières

1. [Stack technique](#1-stack-technique)
2. [Architecture du projet](#2-architecture-du-projet)
3. [Prérequis](#3-prérequis)
4. [Installation et lancement](#4-installation-et-lancement)
5. [Build et déploiement](#5-build-et-déploiement)
6. [Rôles et espaces utilisateurs](#6-rôles-et-espaces-utilisateurs)
7. [Navigation par tab bar](#7-navigation-par-tab-bar)
8. [Sécurité](#8-sécurité)
9. [Configuration de l'environnement](#9-configuration-de-lenvironnement)
10. [Problèmes connus et solutions](#10-problèmes-connus-et-solutions)
11. [Checklist production](#11-checklist-production)

---

## 1. Stack technique

| Couche | Technologie | Version |
|---|---|---|
| Framework UI | Ionic Angular | 8.x |
| Framework JS | Angular | 20.x |
| Runtime natif | Capacitor | 8.x |
| Icônes | Ionicons | 7.x |
| Langage | TypeScript | 5.9 |
| Plateforme Android | Capacitor Android | 8.3.4 |
| Plateforme iOS | Capacitor iOS | 8.3.4 |
| Gestionnaire de paquets | npm | — |

---

## 2. Architecture du projet

```
src/
├── app/
│   ├── core/
│   │   ├── auth/              # AuthService + TokenService (JWT)
│   │   ├── guards/            # Route guards par rôle
│   │   ├── interceptors/      # HTTP interceptor (ajout Bearer token)
│   │   ├── models/            # Interfaces TypeScript (User, Resource, etc.)
│   │   └── services/          # Services API (resource, category, admin, etc.)
│   ├── features/
│   │   ├── public/            # Pages publiques (home, liste ressources, détail)
│   │   ├── auth/              # Login, register, FranceConnect callback
│   │   ├── citizen/           # Espace citoyen (dashboard, profil, favoris)
│   │   ├── moderator/         # Espace modérateur
│   │   ├── admin/             # Espace administrateur
│   │   └── super-admin/       # Espace super-administrateur
│   ├── shared/
│   │   ├── components/        # Navbar, Footer, composants partagés
│   │   └── directives/        # ClickOutside, etc.
│   ├── home/                  # Page d'entrée Ionic (home.page.ts)
│   └── app.routes.ts          # Routing principal
├── environments/
│   ├── environment.ts         # Dev (apiUrl local)
│   └── environment.prod.ts    # Production (à mettre à jour)
└── assets/
```

---

## 3. Prérequis

### Outils globaux

```bash
npm install -g @ionic/cli @angular/cli
```

### Pour Android

- **Android Studio** (dernière version stable)
- **JDK 17+**
- SDK Android API 34+
- Variable `ANDROID_HOME` configurée

### Pour iOS

> **iOS nécessite impérativement un Mac avec Xcode installé.**
> Il est impossible de compiler pour iOS depuis Windows ou Linux.

- **macOS** (Ventura ou plus récent recommandé)
- **Xcode 15+** (depuis l'App Store)
- **CocoaPods** : `sudo gem install cocoapods`
- Un compte développeur Apple (gratuit pour tests sur device physique)

---

## 4. Installation et lancement

### Installation des dépendances

```bash
npm install
```

### Lancement en mode développement (navigateur)

```bash
ionic serve
# ou
npm start
```

### Lancement sur Android (device physique connecté en USB)

```bash
# Mode live reload
ionic cap run android -l --external

# Sans live reload
ionic cap sync android
ionic cap run android
```

### Lancement sur iOS (Mac requis, device physique en USB)

```bash
# Mode live reload
ionic cap run ios -l --external

# Sans live reload
ionic cap sync ios
ionic cap run ios
```

> **Remarque** : avec `-l --external`, le device se connecte au serveur Angular qui tourne sur ta machine. Le device et ta machine doivent être **sur le même réseau Wi-Fi**. L'URL de l'API dans `environment.ts` doit aussi être accessible depuis le device (pas `localhost`, mais l'IP locale de la machine hébergeant l'API).

### Synchroniser le web vers les projets natifs

```bash
ionic cap sync
# ou séparément
ionic cap sync android
ionic cap sync ios
```

---

## 5. Build et déploiement

### Build de production web

```bash
ionic build --prod
# ou
ng build --configuration production
```

Les fichiers sont générés dans `www/`.

### Build APK Android (release)

```bash
ionic cap sync android
```

Puis dans **Android Studio** :
- Build → Generate Signed Bundle / APK
- Choisir APK, configurer le keystore, build en Release

### Build iOS (Mac requis)

```bash
ionic cap sync ios
```

Puis dans **Xcode** :
- Product → Archive
- Distribuer via App Store Connect ou Ad Hoc

---

## 6. Rôles et espaces utilisateurs

L'application gère **5 rôles** avec des espaces dédiés et des routes protégées.

| Rôle | Route | Accès |
|---|---|---|
| Visiteur | `/home`, `/resources` | Public, sans connexion |
| `ROLE_USER` (Citoyen) | `/citizen/*` | Authentifié uniquement |
| `ROLE_MODERATOR` | `/moderator/*` | Modérateur + Admin + SuperAdmin |
| `ROLE_ADMIN` | `/admin/*` | Admin + SuperAdmin |
| `ROLE_SUPER_ADMIN` | `/superadmin/*` | SuperAdmin uniquement |

### Espace Citoyen (`/citizen`)

Tab bar en bas avec 5 onglets :
- **Tableau de bord** — statistiques personnelles, activité récente, à lire plus tard
- **Mes ressources** — ressources créées par l'utilisateur
- **Favoris** — ressources mises en favoris
- **Profil** — informations de compte, modification du profil
- **Site** — retour à la page publique

### Espace Modérateur (`/moderator`)

Tab bar en bas avec 4 onglets :
- **Ressources** — liste de toutes les ressources, validation/rejet des ressources en attente, filtre par statut, recherche
- **Commentaires** — liste des commentaires signalés, validation/suppression
- **Dashboard** — retour vers l'espace citoyen
- **Site** — retour à la page publique

### Espace Administrateur (`/admin`)

Tab bar en bas avec 5 onglets :
- **Ressources** — gestion complète des ressources (valider, rejeter, voir)
- **Catégories** — CRUD des catégories (créer, modifier, supprimer)
- **Utilisateurs** — gestion des comptes citoyens (bannir, débannir, supprimer)
- **Statistiques** — métriques de la plateforme, graphiques, export CSV
- **Dashboard** — retour vers l'espace citoyen

### Espace Super Admin (`/superadmin`)

Tab bar en bas avec 6 onglets :
- **Comptes** — liste de tous les comptes, changement de rôle, suppression
- **Ressources** — même fonctionnalité que admin
- **Catégories** — même fonctionnalité que admin
- **Utilisateurs** — même fonctionnalité que admin
- **Statistiques** — même fonctionnalité que admin
- **Dashboard** — retour vers l'espace citoyen

Un formulaire de **création de compte** est accessible depuis l'espace Super Admin (`/superadmin/accounts/create`).

---

## 7. Navigation par tab bar

Chaque espace utilise une **`ion-tab-bar` en bas de l'écran** (identique au pattern de la partie Citoyen). Chaque espace a sa couleur d'accentuation :

| Espace | Couleur active |
|---|---|
| Citoyen | Bleu `#2563eb` |
| Modérateur | Bleu `#2563eb` |
| Administrateur | Bleu `#2563eb` |
| Super Admin | Violet `#7c3aed` |

Les tableaux de données desktop ont été remplacés par des **`ion-list` + `ion-item`** adaptés mobile, avec :
- `ion-searchbar` pour la recherche
- `ion-select` avec `interface="action-sheet"` pour les filtres (natif mobile)
- `ion-spinner` pour les états de chargement
- Boutons d'action en `ion-button fill="clear"` avec `ion-icon`

---

## 8. Sécurité

### Authentification JWT

- L'API renvoie un **access token** et un **refresh token** à la connexion.
- Les tokens sont stockés dans le **`localStorage`** du WebView (via `TokenService`).
- Le token d'accès est attaché automatiquement à chaque requête HTTP via un **intercepteur Angular** (`Authorization: Bearer <token>`).
- Le refresh token permet de renouveler le token d'accès sans reconnexion.

### Stockage des tokens — avertissement sécurité

> ⚠️ **`localStorage` n'est pas le stockage le plus sécurisé pour une app mobile.**
> Dans un contexte de production sensible, il est recommandé d'utiliser
> **`@capacitor-community/sqlite`** ou le plugin **`@capacitor/preferences`**
> (qui utilise `SharedPreferences` sur Android et `UserDefaults` sur iOS, plus isolés).
> Pour un niveau de sécurité maximal, utiliser **Capacitor Secure Storage** ou le Keychain iOS / Keystore Android.

### Route guards

Chaque espace est protégé par un guard Angular fonctionnel (`CanActivateFn`) :

| Guard | Rôles autorisés | Redirection si refus |
|---|---|---|
| `authGuard` | Tout utilisateur connecté | `/auth/login` |
| `guestGuard` | Visiteurs non connectés | (empêche accès login si déjà connecté) |
| `moderatorGuard` | `ROLE_MODERATOR`, `ROLE_ADMIN`, `ROLE_SUPER_ADMIN` | `/forbidden` |
| `adminGuard` | `ROLE_ADMIN`, `ROLE_SUPER_ADMIN` | `/forbidden` |
| `superAdminGuard` | `ROLE_SUPER_ADMIN` uniquement | `/forbidden` |

### Mixed Content (HTTP/HTTPS)

Capacitor charge l'application via `https://localhost` (WebView sécurisé). Si l'API backend tourne en HTTP, les requêtes seront signalées comme Mixed Content.

**Configuration actuelle** : `allowMixedContent: true` dans `capacitor.config.ts` et `android:usesCleartextTraffic="true"` dans `AndroidManifest.xml`.

> ⚠️ **En production, l'API doit être servie en HTTPS.** Désactiver `allowMixedContent` et `usesCleartextTraffic` dès que l'API possède un certificat TLS valide. Le laisser activé en production expose les communications à des attaques Man-in-the-Middle.

### FranceConnect

L'application supporte l'authentification via **FranceConnect** (OAuth2). Le flux est :
1. L'app appelle l'API pour obtenir l'URL FranceConnect
2. Ouverture du navigateur système via Capacitor
3. Callback vers l'API qui renvoie les tokens
4. `AuthService.handleFranceConnectCallback()` traite la réponse

### Bonnes pratiques appliquées

- Aucun mot de passe ou secret n'est stocké côté client
- Les rôles sont vérifiés côté client (guards) **ET** côté serveur (API)
- Le logout envoie le refresh token à l'API pour l'invalider côté serveur
- Les données utilisateur en `localStorage` ne contiennent pas de mot de passe

### Recommandations de sécurité supplémentaires pour la production

1. **Passer l'API en HTTPS** avec un certificat valide (Let's Encrypt)
2. **Mettre à jour `environment.prod.ts`** avec l'URL de production (pas une IP locale)
3. **Désactiver `allowMixedContent`** dans `capacitor.config.ts`
4. **Désactiver `usesCleartextTraffic`** dans `AndroidManifest.xml`
5. **Changer l'`appId`** dans `capacitor.config.ts` (remplacer `io.ionic.starter` par un vrai identifiant ex: `fr.ressources-citoyennes.app`)
6. **Activer ProGuard / R8** pour Android en release (obfuscation du code)
7. **Certificate Pinning** — pour les apps très sensibles, épingler le certificat TLS de l'API
8. **Audit des dépendances** régulier : `npm audit`

---

## 9. Configuration de l'environnement

### Fichiers d'environnement

**`src/environments/environment.ts`** (développement) :
```typescript
export const environment = {
  production: false,
  apiUrl: 'http://<IP_LOCALE>:8000/api'
};
```

**`src/environments/environment.prod.ts`** (production) :
```typescript
export const environment = {
  production: true,
  apiUrl: 'https://<VOTRE_DOMAINE>/api'  // ← à mettre à jour
};
```

> L'`apiUrl` doit pointer vers l'adresse **accessible depuis le device mobile**, pas `localhost`. En développement local, utiliser l'IP de la machine sur le réseau local (ex: `192.168.1.x`).

### Capacitor config (`capacitor.config.ts`)

```typescript
const config: CapacitorConfig = {
  appId: 'io.ionic.starter',       // ← à changer en production
  appName: 'ressources-relationnelles-mobile',
  webDir: 'www',
  android: {
    allowMixedContent: true        // ← désactiver en production avec HTTPS
  }
};
```

### Plugins Capacitor installés

| Plugin | Usage |
|---|---|
| `@capacitor/app` | Gestion du cycle de vie de l'app (appStateChange, backButton) |
| `@capacitor/haptics` | Retours haptiques |
| `@capacitor/keyboard` | Gestion du clavier virtuel |
| `@capacitor/status-bar` | Personnalisation de la barre de statut |

---

## 10. Problèmes connus et solutions

### Ionicons manquants sur mobile (production)

**Symptôme** : `[Ionicons Warning]: Could not load icon with name "xxx"` dans le logcat.

**Cause** : Avec `IonicModule` (module complet), Ionicons tente de charger les SVG via une requête URL. Sur mobile packagé, il n'y a pas de serveur pour les servir. Avec les composants standalone, il faut impérativement appeler `addIcons({ iconeName })` dans le constructeur du composant.

**Solution** :
```typescript
import { addIcons } from 'ionicons';
import { eyeOutline, searchOutline } from 'ionicons/icons';

constructor() {
  addIcons({ eyeOutline, searchOutline });
}
```

**Noms d'icônes invalides** — certains noms courants n'existent pas dans Ionicons v7 :

| ❌ Invalide | ✅ Correct |
|---|---|
| `book` | `book-outline` |
| `users` | `people-outline` |
| `trending-up` | `trending-up-outline` |
| `eye` | `eye-outline` |

### Build iOS impossible sur Windows

**Symptôme** : `xcrun n'est pas reconnu en tant que commande interne`

**Cause** : Les outils de build Apple (`xcrun`, `xcodebuild`) n'existent que sur macOS.

**Solution** : Utiliser un Mac pour les builds iOS. Le développement et les builds Android restent possibles sur Windows.

### Mixed Content warnings

**Symptôme** : `Mixed Content: ... requested an insecure XMLHttpRequest endpoint 'http://...'`

**Cause** : L'API tourne en HTTP mais Capacitor charge l'app en HTTPS.

**Solution développement** : `allowMixedContent: true` dans `capacitor.config.ts` (déjà configuré).

**Solution production** : Passer l'API en HTTPS.

### `Skipped 54 frames! The application may be doing too much work on its main thread`

**Cause** : Chargement initial de l'app (WebView + Angular + Ionic). Normal au premier démarrage.

**Solution** : Utiliser `ionic build --configuration production` pour le build release (tree-shaking, minification). Le chargement sera significativement plus rapide.

### `Package io.ionic.starter is not installed`

**Cause** : L'APK utilise encore l'`appId` par défaut `io.ionic.starter`. Play Store / Google le considère comme non installé car ce n'est pas un vrai package publié.

**Solution** : Changer l'`appId` dans `capacitor.config.ts` puis relancer `ionic cap sync`.

---

## 11. Checklist production

Avant de déployer une version de production :

- [ ] Mettre à jour `environment.prod.ts` avec l'URL HTTPS de l'API
- [ ] Changer `appId` dans `capacitor.config.ts` (`io.ionic.starter` → identifiant réel)
- [ ] Désactiver `allowMixedContent` dans `capacitor.config.ts`
- [ ] Retirer `android:usesCleartextTraffic="true"` de `AndroidManifest.xml`
- [ ] Lancer `npm audit` et corriger les vulnérabilités critiques
- [ ] Builder en mode production : `ionic build --configuration production`
- [ ] Synchroniser : `ionic cap sync`
- [ ] Tester sur device physique Android **et** iOS
- [ ] Vérifier que tous les icônes s'affichent correctement (logcat)
- [ ] Générer un APK signé avec un keystore de production (Android)
- [ ] Archiver et soumettre via Xcode pour iOS (sur Mac)
- [ ] Vérifier que le logout invalide bien le refresh token côté serveur
- [ ] S'assurer que l'API vérifie les rôles côté serveur (ne pas se fier uniquement aux guards frontend)

---

## Commandes de référence rapide

```bash
# Développement navigateur
ionic serve

# Sync web → natif
ionic cap sync

# Android — live reload
ionic cap run android -l --external

# Android — build release (via Android Studio ensuite)
ionic cap sync android

# iOS — live reload (Mac uniquement)
ionic cap run ios -l --external

# iOS — build release (Xcode sur Mac)
ionic cap sync ios

# Build production web
ionic build --configuration production

# Vérifier les vulnérabilités
npm audit

# Mettre à jour les dépendances (avec précaution)
npm update
```
