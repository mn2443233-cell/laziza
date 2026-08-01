# LA ZIZA — Restaurant & Expérience Culinaire
Site vitrine + commande + réservation, généré à partir de vos vraies photos, de votre logo, de votre carte et de votre numéro (**77 888 98 58**).

Ce livrable contient **deux choses de nature différente** :

1. **Un site public réellement fonctionnel** (`index.html`, `styles.css`, `app.js`) : responsive, panier, menu filtrable, réservation, avis, galerie, vidéos, tout branché sur WhatsApp — vous pouvez le mettre en ligne tel quel dès aujourd'hui.
2. **Un plan d'architecture back-end/admin complet** (ce document) : un vrai tableau de bord administrateur avec base de données et authentification serveur est une application à part entière qui ne peut pas s'exécuter dans un simple fichier statique — il ne serait ni honnête ni sûr de vous livrer un "faux" back-office qui n'authentifie rien. Ci-dessous, vous avez tout le plan pour le faire construire (schéma de base de données, sécurité, routes, statuts) par un développeur ou une agence, ou pour que je le construise avec vous dans un second temps si vous le souhaitez.

---

## 1. Ce qui fonctionne déjà dans le site livré

| Fonction | Statut |
|---|---|
| Design responsive (mobile / tablette / desktop) | ✅ Fonctionnel |
| Menu filtrable, recherche, tri par prix | ✅ Fonctionnel (données de la carte réelle) |
| Panier (ajout, quantité, suppression, total) | ✅ Fonctionnel, persistant sur l'appareil |
| Commande → message WhatsApp pré-rempli vers 77 888 98 58 | ✅ Fonctionnel |
| Réservation → message WhatsApp pré-rempli + trace locale | ✅ Fonctionnel |
| Formulaire de contact → message WhatsApp | ✅ Fonctionnel |
| Avis clients (ajout + affichage) | ✅ Fonctionnel (stocké sur le navigateur du visiteur) |
| Galerie avec lightbox, filtres, zoom | ✅ Fonctionnel |
| Vidéos (les 2 vidéos fournies) | ✅ Intégrées |
| Appel direct, WhatsApp flottant, barre mobile | ✅ Fonctionnel |
| SEO (meta, Open Graph, Schema.org, sitemap, robots.txt) | ✅ En place |
| Paiement Wave / Orange Money | 🟡 Emplacements prêts, **numéros à renseigner** |
| **Vrai tableau de bord admin (commandes, stats, gestion menu en base de données)** | 🔴 Nécessite un back-end (plan ci-dessous) |

> Important sur les avis et réservations « fonctionnels » : dans ce livrable statique, ces données sont stockées **dans le navigateur du visiteur** (`localStorage`), pas sur un serveur central. Cela permet de démontrer le parcours complet sans back-end, mais **ce n'est pas un vrai système multi-utilisateur** : deux visiteurs ne voient pas les mêmes avis stockés. Dès que le back-end (partie 3) sera en place, on branche ces formulaires dessus et tout devient centralisé.

---

## 2. Où remplacer le contenu (aucune compétence technique requise)

Tout le contenu modifiable est regroupé en haut du fichier `app.js` et dans `index.html` :

- **Coordonnées / horaires / zones de livraison** → objet `RESTAURANT` en haut de `app.js`.
- **Carte des plats, prix, photos, badges** → tableau `MENU_DATA` dans `app.js`. Les plats sénégalais (`price:null`) n'avaient pas de prix visibles sur votre affiche menu — à compléter.
- **Photos** → dossier `/assets`. Remplacez les fichiers en gardant les mêmes noms, ou changez les chemins dans `app.js` / `index.html`.
- **Logos Wave / Orange Money officiels** → à déposer dans `/assets/payments/` puis remplacer les blocs `.pay-logo` dans `index.html` par vos fichiers officiels (nous n'avons pas recréé ces logos, pour rester fidèles aux chartes graphiques officielles).
- **Numéro Wave / Orange Money, adresse exacte, réseaux sociaux** → à compléter directement dans `index.html` (section Livraison et Footer).

Une fois le back-end (partie 3) construit, tout ceci basculera dans une interface `PARAMÈTRES DU RESTAURANT` — vous n'aurez plus besoin de toucher au code.

---

## 3. Architecture recommandée pour la V2 (back-end + admin réel)

### 3.1 Stack technique
```
Frontend : Next.js (React) + TypeScript + Tailwind CSS
Backend  : API routes Next.js (Node.js) ou service séparé (NestJS)
Base de données : PostgreSQL (via Prisma ORM)
Auth     : NextAuth.js ou solution maison (sessions + hash Argon2/bcrypt)
Stockage médias : S3-compatible (ex. Scaleway, Cloudinary) + optimisation WebP/AVIF automatique
Notifications : WhatsApp Business API, e-mail (Resend/SendGrid), SMS (Twilio) — branchés plus tard
Hébergement : Vercel / Railway / VPS Dakar-friendly (OVH, AWS eu-west)
```

### 3.2 Structure de dossiers cible
```
/app                → pages publiques (Next.js App Router)
/app/(admin)         → routes admin protégées, ex: /gestion-x7k2 (jamais /admin)
/components         → composants réutilisables
/lib                → utilitaires (auth, formatage prix, whatsapp)
/database           → schéma Prisma, migrations
/services           → logique métier (orders, reservations, payments)
/hooks              → hooks React
/types              → types TypeScript partagés
/public              → assets statiques
/uploads             → médias uploadés (ou bucket S3)
/styles              → styles globaux
/config              → variables de configuration non sensibles
```

### 3.3 Schéma de base de données (tables principales)

| Table | Champs clés |
|---|---|
| `users` / `admins` | id, email, password_hash, role (admin/staff), created_at |
| `customers` | id, name, phone, email, created_at |
| `categories` | id, name, slug, order |
| `products` | id, category_id, name, description, price, image_url, ingredients, allergens, is_available, is_new, is_popular, is_promo |
| `orders` | id, customer_id, status, mode (livraison/retrait), address, payment_method, subtotal, delivery_fee, total, note, created_at |
| `order_items` | id, order_id, product_id, quantity, unit_price |
| `reservations` | id, customer_id, date, time, guests, note, status (nouvelle/confirmée/refusée), created_at |
| `events` | id, title, description, image_url, video_url, date, time, location, price, seats, is_active |
| `promotions` | id, code, type (percent/fixed), value, start_date, end_date, product_ids, usage_limit, used_count |
| `gallery` | id, image_url, category, alt_text, order |
| `videos` | id, title, url, platform (youtube/tiktok/instagram/local), order |
| `reviews` | id, customer_name, rating, comment, status (pending/published/rejected), created_at |
| `messages` | id, name, email, phone, subject, message, created_at, is_read |
| `payments` | id, order_id, method, reference, status |
| `delivery_zones` | id, name, fee, active |
| `settings` | key, value *(nom, logo, téléphone, WhatsApp, Wave, Orange Money, horaires, réseaux sociaux, devise, frais de livraison…)* |
| `notifications` | id, type, payload, is_read, created_at |

Relations : `orders.customer_id → customers.id`, `order_items.order_id/product_id`, `reservations.customer_id`, `promotions.product_ids` (table de jointure `promotion_products`).

### 3.4 Statuts de commande (workflow)
`Nouvelle → Confirmée → En préparation → Prête → En livraison → Livrée` (ou `Annulée` à tout moment). Chaque changement de statut déclenche une notification interne (et plus tard WhatsApp/SMS au client).

---

## 4. Sécurité administrateur — non négociable

L'espace admin ne doit **jamais** apparaître dans le menu public (déjà respecté ici : aucun lien "Admin" nulle part sur le site). Mais **cacher l'URL n'est pas une mesure de sécurité en soi** — la vraie protection vient du serveur :

- Route admin non devinable, ex. `/gestion-x7k2` plutôt que `/admin` — **et** protégée par middleware côté serveur qui vérifie la session à chaque requête, pas seulement au chargement de la page.
- Mots de passe hashés avec **Argon2id** ou bcrypt (jamais en clair, jamais dans le code).
- Sessions signées côté serveur, cookies `HttpOnly`, `Secure`, `SameSite=Strict`.
- **CSRF** : token anti-CSRF sur tous les formulaires d'état (mutation) de l'admin.
- **XSS** : échapper toute donnée injectée dans le DOM, Content-Security-Policy stricte.
- **Injection SQL** : requêtes paramétrées via l'ORM (Prisma), jamais de concaténation SQL.
- **Rate limiting** sur `/login` (ex. 5 tentatives / 15 min / IP), verrouillage temporaire du compte après échecs répétés.
- **2FA/MFA** recommandé pour le compte administrateur principal (TOTP).
- Validation stricte des données **côté serveur** (jamais confiance dans le frontend seul).
- Upload de fichiers : whitelist d'extensions, vérification du type MIME réel, taille max, stockage hors du dossier exécutable.
- Toutes les clés/API keys/mots de passe en **variables d'environnement** (`.env`, jamais committées, jamais dans le frontend).
- HTTPS obligatoire partout (redirection forcée HTTP→HTTPS).
- Journalisation des connexions et actions sensibles (audit log).
- Déconnexion serveur qui invalide réellement la session (pas seulement côté client).

**Principe directeur** : même si quelqu'un devine l'URL admin, il doit être **techniquement impossible** d'accéder au tableau de bord sans identifiants valides et session serveur active.

---

## 5. Paramètres du restaurant (à piloter depuis l'admin, plus tard)

Nom · Logo · Adresse exacte · Téléphone · WhatsApp · Email · Horaires détaillés · Réseaux sociaux · Numéro Wave · Numéro Orange Money · Devise (FCFA) · Frais de livraison · Zones de livraison · Minimum de commande.

## 6. Multilingue

L'architecture (clés de traduction séparées du contenu) est prévue pour ajouter l'anglais et le wolof plus tard, sans réécrire le site. Langue principale actuelle : **français**.

## 7. Avant mise en ligne — check-list

- [ ] Renseigner l'adresse exacte sur Google Maps (actuellement centré sur "Dakar" par défaut)
- [ ] Ajouter les logos officiels Wave / Orange Money + numéros de compte
- [ ] Compléter les prix des plats sénégalais (petit-déjeuner / dîner)
- [ ] Ajouter les liens réels des réseaux sociaux dans le footer
- [ ] Remplacer les avis de démonstration par les premiers vrais avis
- [ ] Déployer sur un hébergement HTTPS (Netlify, Vercel, OVH, etc.)
- [ ] Construire le back-end selon la partie 3 avant de gérer des commandes réelles à grande échelle

---

**Contact intégré partout sur le site : 77 888 98 58 / +221 77 888 98 58 — WhatsApp et appel direct.**
