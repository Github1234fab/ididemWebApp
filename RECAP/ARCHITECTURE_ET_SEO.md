# Récapitulatif Architecture & SEO — `ididemWebApp` (`ididem.com`)

> Document de passation destiné à tout agent IA ou développeur découvrant le projet **IDidem**.  
> Dernière mise à jour : décembre 2026.

---

## 1. Vue d'ensemble & Positionnement Produit

**IDidem** est un service français de création de photos d'identité officielles et d'**e-Photo ANTS** sur smartphone, conçu par des photographes professionnels (+20 ans d'expérience).

Il repose sur **deux produits complémentaires** qu'il ne faut jamais confondre :

| Plateforme | Périmètre | Paiement |
| :--- | :--- | :--- |
| **`ididemWebApp` (`https://ididem.com`)** | **Démarches officielles françaises uniquement** : e-Photo ANTS (Permis de conduire & Titre de séjour ANEF), Photos OACI 35×45 mm (Passeport, CNI, Bébé/Nourrisson, Carte Vitale) et Portraits Pro (CV/LinkedIn). | **Stripe Checkout** (capture manuelle pour e-Photo, automatique pour Officielle/Casual). |
| **Application Mobile (`URface` — App Store & Google Play)** | **Monde entier (190+ pays, traduite en 11 langues)** : inclut la France + tous les formats internationaux et visas étrangers (USA 5×5 cm fond blanc, Inde 50×50 mm, Chine 33×48 mm, Canada 50×70 mm, Schengen, Maghreb). | **Apple / Google In-App Purchases** (via RevenueCat). |

> **Règle métier clé** : `ididemWebApp` ne gère **pas** les visas étrangers. La page `/photo-visa` et la page `/application-photo-identite` redirigent explicitement vers l'App Store et Google Play.

---

## 2. Stack Technique & Projets Compagnons

### Stack `ididemWebApp`
- **Framework** : SvelteKit + **Svelte 5** (runes `$state`, `$derived`, `$effect`, `$props`, `{@render}`).
- **Adapter** : `@sveltejs/adapter-auto` (déploiement Netlify / Vercel).
- **Rendu** :
  - Pages marketing & SEO : pré-rendues en HTML statique (**SSG**, `export const prerender = true`).
  - Routes API (`/api/*`) et redirections 301 villes : rendu serveur (**SSR**).
- **Paiement** : SDK `stripe` (`STRIPE_SECRET_KEY` via `$env/dynamic/private`).
- **Notifications push d'urgence** : `ntfy.sh` (`NTFY_CHANNEL`, défaut `ididem-calls-alerts-f2x`).
- **Back-office Google** : WebApp Google Apps Script (`GOOGLE_SHEET_WEBAPP_URL`) connectée à un Google Sheet + `MailApp`.

### Projets compagnons sur la machine locale
1. **`/Users/fabienmarceau/Coding/AppScriptIdidem/Code.gs`** : script Google Apps Script (`doPost`) qui enregistre les commandes dans le Google Sheet (tracé de signature JSON en **colonne I** — ne jamais décaler ! — démarche Permis/Séjour en **colonne J**) et envoie les e-mails (admin `id.domicile@gmail.com` + confirmation client). Projet GCP par défaut (pas d'expiration OAuth 7 jours).
2. **`/Users/fabienmarceau/Coding/URface`** : application mobile Expo Router (iOS/Android) qui envoie aussi ses commandes `FR_EPHOTO` vers `Code.gs` avec un `sessionId` préfixé `urface_`.
3. **`desktop-bridge/simulate.js`** (dans ce repo) : script Node (`robotjs`) exécuté en local par le photographe pour récupérer le tracé de signature via `GET /api/get-signature-coords`, rejouer la signature manuscrite dans le logiciel *Easy Photo*, puis déclencher la capture Stripe via `POST /api/capture-payment`.
4. **`src/server.js`** : serveur WebSocket de relais (port 5001, déployé sur Render) pour l'interface admin `/admin/sign-bridge`.

---

## 3. Arborescence & Flux Fonctionnels

### Pages publiques principales
- `src/routes/+page.svelte` : Page d'accueil (Hero, chiffres clés, comparatif *IDidem vs Applis photo classiques*, avantages, tarifs avec animation hover, comment ça marche, section App mobile, expertise photographe, impact CO₂, FAQ, JSON-LD complet).
- `src/routes/photo/+page.svelte` : Studio de prise de vue en 4 étapes :
  1. Choix de la formule (`e-photo` 6,99 €, `officielle` 4,99 €, `casual` 2,99 €).
  2. Tutoriel / consignes.
  3. Caméra avec gabarit biométrique et boutons **Zoom 1 / Zoom 2 / Zoom 3**.
  4. Aperçu en **colonne unique centrée** (photo en haut, puis formulaire) + paiement Stripe.
- `src/routes/photo/success/+page.svelte` : Page de confirmation post-Stripe.
  - **Formule `e-photo`** : appelle `/api/submit-signature` (transmission photo + signature + tracé + démarche à `Code.gs`) et `/api/send-delivery-alert` si envoi postal demandé.
  - **Formules `officielle` / `casual`** : génère la planche 6 photos 10×15 cm (300 DPI) côté client via `<canvas>` pour **téléchargement HD immédiat** (aucun e-mail demandé sauf si option envoi postal `+2,00 €` cochée).
- `src/routes/garantie-conformite/+page.svelte` : Page de réassurance et transparence (contrôle automatique vs humain, empreinte Stripe, procédure de remboursement 24–48h, cas difficiles, RGPD, tarifs, FAQ).
- `src/routes/admin/sign-bridge/+page.svelte` : Tableau de bord admin avec bouton manuel de capture Stripe.

### Routes API (`src/routes/api/`)
| Route | Méthode | Rôle exact |
| :--- | :---: | :--- |
| `/api/checkout-session` | `POST` | Crée la session Stripe Checkout (`capture_method: 'manual'` pour `e-photo`, `'automatic'` pour `officielle`/`casual`), stocke `clientSessionId`, `ephotoPurpose`, `phone` en metadata. |
| `/api/submit-signature` | `POST` | Sauvegarde le tracé localement, relaie photo + signature + tracé + `purpose` vers `GOOGLE_SHEET_WEBAPP_URL`. **Envoie une alerte push urgente `ntfy.sh` si Apps Script ne confirme pas `{ success: true }`.** |
| `/api/send-delivery-alert` | `POST` | Relaie les commandes avec option envoi postal (+2 €) vers Apps Script. **Envoie une alerte `ntfy.sh` si Apps Script ne répond pas `SUCCESS`.** |
| `/api/get-signature-coords` | `GET` | Renvoie le tracé JSON d'une session (cache local ou fallback Google Sheet colonne I) pour `desktop-bridge/simulate.js`. |
| `/api/capture-payment` | `POST` | Appelé par `simulate.js` (après confirmation `y/n`) ou par `/admin/sign-bridge` pour capturer le `PaymentIntent` Stripe en `requires_capture`. |

### Composants globaux (`src/lib/components/`)
- `Header.svelte` : Navigation sticky avec menu déroulant **« Formules »** (verrouillé au clic + fermeture clic extérieur / Échap), CTA orange direct *« Prendre une photo »*, liens App Store / Google Play, et tiroir mobile hamburger.
- `Footer.svelte` : 4 colonnes (Marque, Démarches France, Formats Internationaux & App, Navigation & Contact avec `contact@gralypho.com`, `/garantie-conformite`, Trustpilot, CGU, Politique de confidentialité) + bandeau **Mobilité Mondiale (190+ Pays • 11 Langues)** avec CTAs App Store, Google Play et Web.
- `LandingNational.svelte` : **Template unique réutilisable** pour toutes les pages piliers SEO nationales (Hero avec cadrage biométrique 32–36 mm, mode `ctaMode: 'web' | 'stores'`, comparatif cabine vs IDidem, normes, 3 étapes, tarifs, FAQ, section App mobile, maillage interne vers les 8 pages piliers, JSON-LD `Service` + `MobileApplication` + `BreadcrumbList` + `FAQPage`).

---

## 4. Architecture & Stratégie SEO

### Principes directeurs (validés avec Google Search Console)
1. **Zéro page satellite locale** : Les anciennes 20 pages villes (`/photo-identite-en-ligne/[ville]`, `/e-photo-ants-en-ligne/[ville]`, etc.) ont été **retirées du sitemap, du footer et de `LandingNational.svelte`**, et redirigées en **HTTP 301 permanent** par `src/hooks.server.js` (tables `LEGACY_INTENTION_TARGETS` / `LEGACY_BARE_TARGETS` dans `src/lib/data/redirects.js`) vers les pages piliers nationales correspondantes, **en un seul saut** (aucune URL intermédiaire). Les données locales `villesSEO` ont été supprimées.
2. **Cocon sémantique national propre (12 URLs dans `src/routes/sitemap.xml/+server.js`)** :

| URL | Priorité | Formule cible | Intention & mots-clés principaux (alignés GSC) |
| :--- | :---: | :---: | :--- |
| `/` | 1.0 | Toutes | `photo identité en ligne`, `e-photo ANTS`, `IDidem` |
| `/e-photo-ants` | 0.9 | `e-photo` | `e-photo ANTS`, `photo numérique ANTS`, `service photo et signature numérique`, `code photo-signature` |
| `/photo-permis-de-conduire` | 0.9 | `e-photo` | `photo permis de conduire`, `photo signature numérique permis`, `code NEPH`, `permisdeconduire.ants.gouv.fr` |
| `/photo-titre-de-sejour` | 0.9 | `e-photo` | `e-photo titre de séjour`, `photo carte de séjour`, `photo numérique titre de séjour`, `ANEF` |
| `/photo-passeport-en-ligne` | 0.9 | `officielle` | `photos passeport`, `photo passeport en ligne`, `norme OACI` |
| `/photo-carte-identite-en-ligne` | 0.9 | `officielle` | `photo carte identité`, `photo CNI en ligne` |
| `/photo-carte-vitale` | 0.9 | `officielle` | `photo carte vitale`, `photo ameli`, `photo identité CPAM` |
| `/photo-identite-bebe` | 0.9 | `officielle` | `photo d'identité nourrisson`, `photo identité bébé`, `nouveau-né`, `Photomaton bébé` |
| `/photo-visa` | 0.9 | `stores` | `photos visa en ligne`, `visa USA 5x5`, `Chine`, `Inde`, `Canada`, `fond blanc` |
| `/application-photo-identite` | 0.9 | `stores` | `application photo identité`, `appli e-photo ANTS` |
| `/garantie-conformite` | 0.8 | Info | Confiance E-E-A-T & LLMs (traçabilité ANTS, contrôle humain, remboursement, RGPD) |
| `/photo` | 0.8 | App | Studio de capture web |

> **Ajouter une nouvelle page d'intention** (ex. `/photo-visa-usa` ou `/photo-carte-vitale`) prend 5 minutes : créer `+page.js` (`prerender = true`) + `+page.svelte` (~65 lignes passant les données à `LandingNational.svelte`), puis l'ajouter à `sitemap.xml/+server.js`.

### Données structurées (JSON-LD) & Entité de marque
- **`Organization`** (`+page.svelte`) : `name: 'IDidem'`, `alternateName`, `contactPoint: 'contact@gralypho.com'`, et **`sameAs`** reliant Google Play, App Store et le profil vérifié **Trustpilot** (`https://fr.trustpilot.com/review/ididem.com`) afin d'ancrer la marque dans le Knowledge Graph (et éviter la correction Google « ibidem »).
- **`MobileApplication`** : note `4.9/5`, prix `4.99 EUR`, `iOS, Android, Web`.
- **`FAQPage` + `BreadcrumbList`** : présents sur chaque page pilier et sur `/garantie-conformite`.

### Signaux Search Console observés (décembre 2026)
- Le site est **déjà cité par les Fonctionnalités d'IA générative de Google (AI Overviews)** avec un CTR de **5,5 %** (principalement `/photo-titre-de-sejour`, `/e-photo-ants`, `/photo-identite-bebe`, `/`).
- **Levier prioritaire restant (Off-Page)** : récolter les premiers avis clients sur `https://fr.trustpilot.com/evaluate/ididem.com` et obtenir 3 à 5 backlinks thématiques de qualité (auto-écoles, démarches/expatriés ANEF, blogs parentaux, presse locale).

---

## 5. Règles UX / UI & Produit à respecter absolument

1. **Zéro emoji dans les CTA, boutons et badges** (style sobre et premium). Seuls les **drapeaux nationaux** (🇫🇷, 🇲🇦 🇩🇿 🇹🇳) sont conservés dans le sélecteur de norme/fond.
2. **Langage simple, zéro jargon** :
   - Préférer **« 6 photos d'identité »** à « planche » tout court.
   - Éviter les abréviations obscures (ex. pas de `Code 22 car.` dans les badges).
   - Boutons caméra nommés **Zoom 1 / Zoom 2 / Zoom 3** (pas « Grand-angle / Normal / Zoom »).
   - Prix fixes sans « Dès » trompeur (`6,99 €`, `4,99 €`, `2,99 €`).
3. **Messagerie du délai e-Photo** :
   - Sur la carte de choix (étape 1) : badge vert unifié **`Envoi rapide • Validé par photographe`** (sans icône chronomètre).
   - Dans le tunnel / confirmation / garantie : *« Généralement envoyé en moins d'1h en journée »* en taille normale, suivi en plus petit de *(4h max entre 9h et 19h, et dès 9h le lendemain matin pour les commandes de nuit)*, en expliquant que c'est lié au **contrôle manuel par un photographe agréé ANTS**.
4. **Anti-erreurs formulaire e-Photo** :
   - Sélecteur obligatoire **Permis de conduire** / **Titre de séjour (ANEF)** (boutons très contrastés à la sélection).
   - Double saisie d'e-mail (coller bloqué) + détecteur automatique de fautes de domaine (`gmial.com`, `hotmial.fr`…).
   - Numéro de téléphone mobile obligatoire (10 chiffres, secours SMS).
   - Encart dynamique au-dessus du bouton Payer listant exactement les champs manquants tant que le bouton est désactivé.
5. **Contact officiel** : `contact@gralypho.com` (ne jamais remettre d'adresse `@gmail.com` dans l'UI publique).
6. **Cadrage visuel des photos d'exemple** : visage calibré à 32–36 mm (~75–80 % de la hauteur) dans `LandingNational.svelte` (`.preview-img` et `.preview-img.child-img`).

---

## 6. Règle de comportement obligatoire (`.agents/AGENTS.md`)

- **Commandes Terminal & Git** : **Ne jamais exécuter de commandes dans le terminal** (`git add`, `git commit`, `git push`, `npm run build`, serveurs, etc.) à la place de l'utilisateur. Toujours proposer les commandes prêtes à copier-coller pour que l'utilisateur les exécute lui-même.

---

## 7. Optimisations AEO / GEO (moteurs de réponse IA) — décembre 2026

Les **Fonctionnalités d'IA générative (AI Overviews)** sont devenues le premier canal d'acquisition organique du site (16 clics / ~226 impressions sur 3 mois, accélération forte en décembre). Le site est donc optimisé pour être **cité** par les moteurs de réponse, pas seulement pour être classé.

### Ce qui a été mis en place

1. **Redirections villes en 1 seul saut** (`src/hooks.server.js` + `src/lib/data/redirects.js`) :
   - `getRedirectTarget()` renvoie désormais **directement** la page pilier nationale (`/e-photo-ants`, `/`, `/photo-passeport-en-ligne`, `/photo-carte-identite-en-ligne`, `/photo-carte-vitale`, `/photo?formula=casual`).
   - **Plus aucune URL intermédiaire** `/photo-identite-en-ligne/<ville>` n'est servie : suppression de la chaîne de 2 redirections (cause de l'indexation persistante des anciennes pages villes).
   - `LEGACY_INTENTION_TARGETS` (2 segments) et `LEGACY_BARE_TARGETS` (1 segment, hors slugs canoniques) sont les tables de vérité uniques.
   - Les données `villesSEO` / `villeGenerique` (~500 lignes) ont été supprimées, ainsi que la route `[type_photo=intentions]/[ville]` et le matcher `src/params/intentions.js`.
2. **`X-Robots-Tag: noindex, follow`** posé par le hook sur `/api/*`, `/admin*`, `/signer/*`, `/photo/success`, `/photo/cancel` (routes privées/transactionnelles).
3. **`static/llms.txt`** : résumé factuel du service (prix, normes, délais, garanties, pages piliers, FAQ, liens de marque) pour ChatGPT / Perplexity / Gemini / AI Overviews.
4. **`static/robots.txt`** : `Allow: /` explicite pour `Google-Extended`, `GPTBot`, `OAI-SearchBot`, `ChatGPT-User`, `PerplexityBot`, `ClaudeBot`, `Claude-User`, `Applebot-Extended` + `Disallow` des routes privées.
5. **Bloc « L'essentiel en 4 points »** dans `LandingNational.svelte` : `<dl>/<dt>/<dd>` (Prix / Format / Livraison / Validité), régénéré selon la formule (`e-photo`, `officielle`, `stores`). C'est le format le plus repris par les AI Overviews.
6. **Métadonnées sociales complètes** : `og:image`, `og:image:alt`, `og:site_name`, `og:locale`, `twitter:card/title/description/image` (auparavant absents) sur les pages piliers, la home et `/garantie-conformite`.
7. **JSON-LD enrichi** (`LandingNational.svelte`) : `sameAs` inclut Trustpilot, `Organization.email` + `contactPoint`, et `Service.offers` (prix `6.99`/`4.99` EUR lisible par machine).

### Points traités depuis

- **`aggregateRating` retiré** (home + 8 pages piliers) : aucun avis réel n'existe pour l'application. À ne jamais réintroduire sans avis vérifiables (Trustpilot / App Store / Google Play). Le `MobileApplication` conserve ses `offers`.
- **`villesSEO` / `villeGenerique` supprimés** : les redirections vivent dans `src/lib/data/redirects.js`.
- **Nouvelle page pilier `/photo-carte-vitale`** (formule `officielle`) : `+page.js` + `+page.svelte`, ajoutée au sitemap (0.9), au maillage de `LandingNational.svelte` (`pill-link`), au footer et à `llms.txt`.

### Points encore ouverts

- `LandingNational.svelte` n'a pas encore de `speakable` ni d'`og:image` dédié 1200×630 (actuellement les photos d'identité portrait servent d'`og:image`).
- Pages piliers candidates suivantes : `/photo-identite-35x45` (requête format) et `/photo-service-public` (pré-demande).

---

## 8. Indexation Bing / IA — IndexNow

**Pourquoi** : ChatGPT Search et Microsoft Copilot s'appuient sur l'**index Bing**. Sans présence Bing, les citations IA restent limitées à Google et Perplexity. Google, lui, n'utilise pas IndexNow.

### Ce qui est en place

| Élément | Rôle |
| :--- | :--- |
| `static/4f8d2a91c7b34e6fa5d18c93b7e2a6d4.txt` | Fichier de clé IndexNow (doit contenir **exactement** la clé, servi à `https://ididem.com/<clé>.txt`). |
| `src/lib/data/sitemap-pages.js` | **Source de vérité unique** des URLs indexables (`nationalPages`), importée par le sitemap XML **et** par le script IndexNow. Ajouter une page = 1 entrée ici. |
| `indexnow/index.js` | Script Node (zéro dépendance, `fetch` natif) : lit les URLs du sitemap en ligne (ou celles du code avec `--local`, ou celles passées en argument), vérifie la clé, puis `POST` vers `https://api.indexnow.org/indexnow`. Avertit si une URL du code manque dans le sitemap en ligne (déploiement en retard / cache CDN). |
| `npm run indexnow` | Raccourci défini dans `package.json`. |

### Utilisation (après déploiement)

```bash
npm run indexnow                                   # toutes les URLs du sitemap en ligne
npm run indexnow -- --local                        # liste du code (ignore le cache CDN du sitemap)
npm run indexnow -- https://ididem.com/photo-carte-vitale   # une seule URL
npm run indexnow -- --dry-run                      # affiche sans envoyer
```

Réponses attendues : `200` (accepté) ou `202` (accepté, vérification en cours). `403` = clé ou `keyLocation` invalide.

### À faire côté humain (une seule fois)

1. Créer la propriété sur **Bing Webmaster Tools** → `https://www.bing.com/webmasters` → « Importer depuis Google Search Console » (le plus simple).
2. Vérifier la propriété (balise meta dans `src/app.html` ou fichier `static/BingSiteAuth.xml`).
3. Y soumettre `https://ididem.com/sitemap.xml`.
4. Lancer `npm run indexnow` après le premier déploiement, puis après chaque mise à jour de contenu (en bumper `lastmod` dans `sitemap.xml/+server.js`).

### ⚠️ Note sur `google-indexer/`

Le dossier `google-indexer/` (API Google Indexing) reste dans le repo mais **ne sert à rien pour des pages commerciales** : Google restreint officiellement cette API aux pages `JobPosting` et `BroadcastEvent`. L'indexation des pages piliers passe par le sitemap + les liens internes.
