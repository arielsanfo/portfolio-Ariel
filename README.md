# Portfolio — Ariel Sanfo

Site statique multi-pages (HTML / CSS / JS, aucun build requis).

## Structure

```
index.html      → Accueil (Hero + Projets)
about.html      → À propos
skills.html     → Compétences (diagramme orbital)
contact.html    → Contact
style.css       → Styles partagés
common.js       → Navbar + reveal au scroll (toutes les pages)
index.js        → Carrousels des mockups (page d'accueil uniquement)
orbit.js        → Diagramme orbital (page Compétences uniquement)
vercel.json     → Configuration Vercel (URLs propres)
```

## Déployer sur Vercel

### Option A — via GitHub (recommandé)

1. Crée un dépôt GitHub et pousse tous ces fichiers à la racine :
   ```bash
   git init
   git add .
   git commit -m "Portfolio initial"
   git branch -M main
   git remote add origin https://github.com/<ton-user>/<ton-repo>.git
   git push -u origin main
   ```
2. Va sur [vercel.com](https://vercel.com) → **Add New → Project**.
3. Importe ton dépôt GitHub.
4. Framework Preset : **Other** (site statique, aucune commande de build nécessaire).
5. Clique **Deploy**.

Chaque futur `git push` sur `main` redéploiera automatiquement le site.

### Option B — via la CLI Vercel (rapide, sans GitHub)

```bash
npm install -g vercel
cd chemin/vers/le/dossier/du/site
vercel login
vercel          # déploiement de preview
vercel --prod   # déploiement en production
```

## Domaine personnalisé

Une fois déployé, dans **Project → Settings → Domains**, ajoute ton nom de domaine et suis les instructions DNS de Vercel (enregistrement A ou CNAME selon ton registrar).

## Notes

- Les icônes du diagramme orbital (page Compétences) sont chargées depuis `cdn.simpleicons.org` — nécessite une connexion internet pour s'afficher correctement.
- Aucune variable d'environnement n'est nécessaire.
