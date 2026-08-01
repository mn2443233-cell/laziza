# Déployer LA ZIZA — Git + Vercel

Ce projet est un site statique (HTML/CSS/JS pur) : aucune étape de build n'est nécessaire, Vercel le sert directement. Voici la marche à suivre, dans l'ordre.

---

## 1. Mettre le projet sur GitHub

Dans le dossier du projet (celui qui contient `index.html`, `package.json`, `vercel.json`…) :

```bash
git init
git add .
git commit -m "Site LA ZIZA - version initiale"
```

Créez ensuite un dépôt vide sur GitHub (bouton **New repository**, sans README ni .gitignore côté GitHub pour éviter les conflits), puis :

```bash
git branch -M main
git remote add origin https://github.com/VOTRE-COMPTE/laziza-site.git
git push -u origin main
```

> Remplacez `VOTRE-COMPTE/laziza-site` par l'adresse réelle de votre dépôt.

---

## 2. Déployer sur Vercel — méthode recommandée (via le site web)

1. Allez sur [vercel.com](https://vercel.com) et connectez-vous avec votre compte GitHub.
2. Cliquez sur **Add New… → Project**.
3. Sélectionnez le dépôt `laziza-site` que vous venez de pousser.
4. Vercel détecte automatiquement un projet statique (`Framework Preset : Other`). Ne changez rien :
   - **Build Command** : laisser vide
   - **Output Directory** : laisser vide (racine du projet)
5. Cliquez sur **Deploy**.

Votre site est en ligne en moins d'une minute, avec une URL du type `laziza-site.vercel.app`.

**À chaque `git push` sur `main`, Vercel redéploie automatiquement** — c'est le principal avantage de connecter GitHub plutôt que d'uploader des fichiers à la main.

---

## 3. Déployer via la ligne de commande (alternative)

Si vous préférez ne pas passer par GitHub dans un premier temps :

```bash
npm install -g vercel
vercel login
vercel          # déploiement de test (preview)
vercel --prod   # déploiement en production
```

La CLI vous posera quelques questions (nom du projet, dossier racine `.`) — répondez aux valeurs par défaut.

---

## 4. Brancher votre propre nom de domaine

Dans le tableau de bord Vercel du projet : **Settings → Domains → Add**, entrez votre domaine (ex. `laziza.sn`), puis suivez les instructions pour pointer vos DNS (enregistrement `A` ou `CNAME` selon votre registrar) vers Vercel. Le certificat HTTPS est généré automatiquement.

---

## 5. Mettre le site à jour après le déploiement

Toute modification de contenu se fait dans `app.js` (menu, coordonnées) ou `index.html` (textes, sections) — voir le `README.md` du projet, section 2 « Où remplacer le contenu ». Ensuite :

```bash
git add .
git commit -m "Mise à jour du menu"
git push
```

Vercel redéploie automatiquement la nouvelle version.

---

## 6. Vérifications avant de partager l'URL publiquement

- [ ] Le site s'affiche correctement sur mobile et desktop
- [ ] Les boutons WhatsApp ouvrent bien une conversation vers 77 888 98 58
- [ ] Les vidéos et images se chargent (peuvent être lentes au premier chargement si votre plan Vercel gratuit limite la bande passante — normal pour un usage de test)
- [ ] `robots.txt` et `sitemap.xml` sont accessibles à `votredomaine.com/robots.txt` et `/sitemap.xml`

---

**Rappel** : `secure-admin-preview.html` est une maquette non protégée, volontairement non liée depuis le site public. Ne communiquez pas son URL publiquement — elle ne contient pas de vraies données ni de vraie authentification (voir `README.md` §4).
