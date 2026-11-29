# Portfolio — Projet de départ

Structure de base pour ton examen (HTML, CSS, JS, PHP).

## Structure du projet
```
portfolio-project/
├── index.html          → page principale
├── css/
│   └── style.css        → tous les styles
├── js/
│   └── script.js         → menu mobile + validation du formulaire
├── php/
│   └── contact.php      → traitement du formulaire de contact
├── images/               → tes images (thumbnails projets, favicon...)
└── README.md
```

## Ouvrir le projet dans VS Code

1. Décompresse le dossier `portfolio-project`.
2. Ouvre VS Code.
3. `Fichier > Ouvrir un dossier...` (ou `File > Open Folder...`) → sélectionne `portfolio-project`.

## Lancer le site en local

Le PHP ne fonctionne pas si tu ouvres juste `index.html` en double-cliquant (le PHP doit être exécuté par un serveur).

**Option A — Extension VS Code (le plus simple pour le HTML/CSS/JS) :**
1. Installe l'extension **Live Server** (Ritwick Dey) dans VS Code.
2. Clique droit sur `index.html` → **Open with Live Server**.
3. ⚠️ Le formulaire de contact (PHP) ne fonctionnera pas avec Live Server seul — utilise l'option B pour le tester.

**Option B — Serveur PHP intégré (pour tester le formulaire) :**
1. Installe PHP sur ton ordinateur si ce n'est pas déjà fait ([php.net](https://www.php.net/downloads)).
2. Dans VS Code, ouvre un terminal : `Terminal > Nouveau terminal`.
3. Lance :
   ```bash
   php -S localhost:8000
   ```
4. Ouvre `http://localhost:8000` dans ton navigateur.

**Option C — WAMP / MAMP / XAMPP (recommandé si tu es sous Windows/Mac) :**
1. Installe [XAMPP](https://www.apachefriends.org/) ou [WAMP](https://www.wampserver.com/).
2. Copie le dossier `portfolio-project` dans `htdocs` (XAMPP) ou `www` (WAMP).
3. Démarre Apache depuis le panneau de contrôle.
4. Ouvre `http://localhost/portfolio-project`.

## Extensions VS Code utiles
- **Live Server** — prévisualisation en direct HTML/CSS/JS
- **PHP Intelephense** — autocomplétion PHP
- **Prettier** — formatage automatique du code
- **Auto Rename Tag** — renomme les balises HTML en paire

## Avant de commencer à personnaliser
- [ ] Remplace "Ton Nom" par ton vrai nom dans `index.html`
- [ ] Remplace le texte de la section "À propos"
- [ ] Ajoute tes vraies images dans `images/` (`projet-1.jpg`, `projet-2.jpg`, `projet-3.jpg`, `favicon.png`)
- [ ] Remplace les liens `#` des projets par tes vrais liens (démo + code source)
- [ ] Dans `php/contact.php`, remplace `$destinataire` par ton vrai email
- [ ] Teste le formulaire une fois déployé (mail() ne marche pas toujours en local)

## Déploiement
Voir la feuille de route fournie précédemment (Jour 8) pour le choix d'un hébergeur PHP et la mise en ligne.
