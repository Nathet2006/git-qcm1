# QCM Git & GitHub

Site de révision (PWA) : 82 commandes de la fiche « Commande Git et Github », 12 catégories, 3 modes (révision complète, par catégorie, mes erreurs).
Aucun compte, aucun serveur, aucune base de données : tout fonctionne dans le navigateur.

## 1. Le lancer sur le MacBook (test local)
1. Dézipper le dossier `git-qcm`.
2. Ouvrir le Terminal, puis : `cd ~/Downloads/git-qcm` (adapter le chemin)
3. Lancer : `python3 -m http.server 8000`
4. Ouvrir Safari sur http://localhost:8000
(Double-cliquer sur `index.html` fonctionne aussi pour le QCM, mais pas pour l'installation hors connexion.)

## 2. Le mettre en ligne gratuitement (GitHub Pages)
1. Sur github.com : **New repository**, nom `git-qcm`, visibilité **Public**, puis Create.
2. **uploading an existing file** : glisser **le contenu** du dossier (index.html, app.js, data.js, quiz.js, style.css, sw.js, manifest.json, les 3 icônes), puis **Commit changes**.
3. **Settings > Pages** : Source = *Deploy from a branch*, Branch = `main`, dossier `/ (root)`, **Save**.
4. Après 1 à 2 minutes, l'adresse est : `https://TON-PSEUDO.github.io/git-qcm/`
Pour modifier le site plus tard, remplace simplement les fichiers dans le dépôt.

## 3. L'installer sur l'iPhone
1. Ouvrir l'adresse HTTPS dans **Safari**.
2. Bouton **Partager** > **Sur l'écran d'accueil** > **Ajouter**.

## 4. Réviser hors connexion
Ouvre le site **une fois avec du réseau** (Mac ou iPhone) : les fichiers se mettent en cache. Ensuite il s'ouvre sans connexion. Quand tu es en ligne, la dernière version est récupérée automatiquement.

## 5. Transférer ta progression Mac ⇄ iPhone
Les statistiques sont stockées **séparément sur chaque appareil** (aucune synchronisation automatique).
Page **Statistiques** > **Exporter** sur un appareil, envoie le fichier (AirDrop, Mail…), puis **Importer** sur l'autre. L'import remplace les données de l'appareil.
