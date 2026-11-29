const CMDS=[
{
"c": "Configuration",
"k": "git --version",
"f": "Afficher la version de Git",
"t": "--version = la version, en forme longue"
},
{
"c": "Configuration",
"k": "git -v",
"f": "Afficher la version de Git",
"t": "-v = version, forme courte"
},
{
"c": "Configuration",
"k": "git config --global user.name \"Nom\"",
"f": "Configurer le nom de l'auteur",
"t": "user.name = ton nom"
},
{
"c": "Configuration",
"k": "git config --global user.email \"Email\"",
"f": "Configurer l'adresse e-mail de l'auteur",
"t": "user.email = ton adresse mail"
},
{
"c": "Configuration",
"k": "git config --global --list",
"f": "Afficher la configuration globale",
"t": "--global = ta config perso"
},
{
"c": "Configuration",
"k": "git config --list",
"f": "Afficher la configuration applicable",
"t": "Sans --global : ce qui s'applique ici"
},
{
"c": "Aide",
"k": "git help",
"f": "Afficher l'aide générale de Git",
"t": "help = au secours, aide générale"
},
{
"c": "Aide",
"k": "git help -a",
"f": "Lister les commandes Git",
"t": "-a comme all : toutes les commandes"
},
{
"c": "Aide",
"k": "git help commit",
"f": "Afficher l'aide d'une commande précise",
"t": "help + nom = aide ciblée"
},
{
"c": "Dépôt",
"k": "git init",
"f": "Initialiser un dépôt Git et créer le dossier .git",
"t": "init = initialiser, crée le dossier .git"
},
{
"c": "Dépôt",
"k": "git init MonProjet",
"f": "Initialiser un dépôt dans un dossier spécifique",
"t": "init + nom = dépôt dans ce dossier"
},
{
"c": "Dépôt",
"k": "git clone URL",
"f": "Copier un dépôt existant avec son historique",
"t": "clone = copie complète avec historique"
},
{
"c": "Dépôt",
"k": "git clone URL MonProjet",
"f": "Cloner un dépôt dans un dossier spécifique",
"t": "2e argument = nom du dossier créé"
},
{
"c": "Fichiers",
"k": "git status",
"f": "Afficher l'état des fichiers",
"t": "status = le tableau de bord de tes fichiers"
},
{
"c": "Fichiers",
"k": "git add fichier.txt",
"f": "Ajouter un fichier à la Staging Area",
"t": "add = envoyer vers la Staging Area"
},
{
"c": "Fichiers",
"k": "git add fichier1 fichier2",
"f": "Ajouter plusieurs fichiers à la Staging Area",
"t": "Plusieurs noms séparés par un espace"
},
{
"c": "Fichiers",
"k": "git add .",
"f": "Préparer toutes les modifications du dossier actuel et de ses sous-dossiers",
"t": "Le point = ici et en dessous"
},
{
"c": "Fichiers",
"k": "git add --all",
"f": "Préparer toutes les modifications du dépôt",
"t": "all = tout le dépôt"
},
{
"c": "Fichiers",
"k": "git add -A",
"f": "Équivalent de git add --all",
"t": "-A majuscule = raccourci de --all"
},
{
"c": "Fichiers",
"k": "git rm fichier.txt",
"f": "Supprimer un fichier du disque et de l'index",
"t": "rm = remove : disque ET index"
},
{
"c": "Fichiers",
"k": "git rm --cached fichier.txt",
"f": "Retirer un fichier de l'index sans le supprimer du disque",
"t": "cached = on garde le fichier sur le disque"
},
{
"c": "Fichiers",
"k": "git restore --staged fichier.txt",
"f": "Retirer les modifications d'un fichier de la Staging Area",
"t": "restore --staged = sortir de la Staging Area"
},
{
"c": "Commit",
"k": "git commit",
"f": "Créer un commit en ouvrant un éditeur de texte pour le message",
"t": "Sans -m, un éditeur s'ouvre"
},
{
"c": "Commit",
"k": "git commit -m \"Message\"",
"f": "Créer un commit avec un message",
"t": "-m = message"
},
{
"c": "Commit",
"k": "git commit -a",
"f": "Préparer les modifications des fichiers déjà suivis et créer un commit",
"t": "-a = all : fichiers déjà suivis"
},
{
"c": "Commit",
"k": "git commit -am \"Message\"",
"f": "Combiner les options -a et -m",
"t": "-a et -m collés ensemble"
},
{
"c": "Historique",
"k": "git log",
"f": "Afficher l'historique des commits",
"t": "log = le journal des commits"
},
{
"c": "Historique",
"k": "git log --pretty=oneline",
"f": "Afficher un commit par ligne",
"t": "oneline = une ligne, SHA complet"
},
{
"c": "Historique",
"k": "git log --oneline",
"f": "Afficher un commit par ligne avec un identifiant raccourci",
"t": "--oneline = une ligne, SHA raccourci"
},
{
"c": "Historique",
"k": "git log --pretty=short",
"f": "Afficher l'historique au format court",
"t": "short = format court"
},
{
"c": "Historique",
"k": "git log --pretty=full",
"f": "Afficher l'historique avec l'auteur et le committer",
"t": "full = auteur ET committer"
},
{
"c": "Historique",
"k": "git log --graph",
"f": "Afficher l'historique sous forme graphique",
"t": "graph = dessin des branches"
},
{
"c": "Historique",
"k": "git log --graph --all",
"f": "Afficher le graphique de toutes les références",
"t": "--all = toutes les références"
},
{
"c": "Historique",
"k": "git log --oneline --graph --all",
"f": "Afficher un graphique condensé de l'historique",
"t": "Les 3 options ensemble : vue condensée"
},
{
"c": "Historique",
"k": "git show",
"f": "Afficher les détails du commit actuel",
"t": "show = montrer le commit actuel"
},
{
"c": "Historique",
"k": "git show SHA",
"f": "Afficher les détails d'un commit précis",
"t": "show + SHA = ce commit précis"
},
{
"c": "Comparaison",
"k": "git diff",
"f": "Comparer le répertoire de travail avec la Staging Area",
"t": "diff = différences non indexées"
},
{
"c": "Comparaison",
"k": "git diff --name-only",
"f": "Afficher uniquement les noms des fichiers concernés",
"t": "name-only = juste les noms"
},
{
"c": "Comparaison",
"k": "git diff fichier.txt",
"f": "Afficher les modifications non indexées d'un fichier",
"t": "diff + fichier = un seul fichier"
},
{
"c": "Comparaison",
"k": "git diff SHA1 SHA2",
"f": "Comparer deux commits",
"t": "Deux SHA = deux commits comparés"
},
{
"c": "Comparaison",
"k": "git diff SHA fichier.txt",
"f": "Comparer un fichier actuel avec celui d'un ancien commit",
"t": "SHA + fichier = fichier actuel vs ancien"
},
{
"c": "Comparaison",
"k": "git diff SHA1 SHA2 -- fichier.txt",
"f": "Comparer un fichier entre deux commits",
"t": "Le -- sépare les commits du fichier"
},
{
"c": "Comparaison",
"k": "git diff -- fichier1 fichier2",
"f": "Afficher les modifications non indexées de deux fichiers",
"t": "-- puis les fichiers à regarder"
},
{
"c": "Comparaison",
"k": "git diff --no-index fichier1 fichier2",
"f": "Comparer directement le contenu de deux fichiers",
"t": "no-index = deux fichiers, hors historique"
},
{
"c": "Comparaison",
"k": "git diff --staged",
"f": "Comparer la Staging Area avec le dernier commit",
"t": "staged = ce qui est prêt à être commité"
},
{
"c": "Comparaison",
"k": "git diff --cached",
"f": "Équivalent de git diff --staged",
"t": "cached = synonyme de staged"
},
{
"c": "Comparaison",
"k": "git diff HEAD",
"f": "Comparer les fichiers suivis avec le dernier commit",
"t": "HEAD = dernier commit"
},
{
"c": "Dépôt distant",
"k": "git remote add origin URL",
"f": "Associer le dépôt local à un dépôt distant nommé origin",
"t": "remote add = brancher le dépôt GitHub"
},
{
"c": "Dépôt distant",
"k": "git remote -v",
"f": "Afficher les noms et URL des dépôts distants",
"t": "-v = noms + URL"
},
{
"c": "Dépôt distant",
"k": "git push",
"f": "Envoyer les commits vers le dépôt distant",
"t": "push = pousser vers le distant"
},
{
"c": "Dépôt distant",
"k": "git push origin main",
"f": "Envoyer la branche main vers GitHub",
"t": "origin = le distant, main = la branche"
},
{
"c": "Dépôt distant",
"k": "git push origin master",
"f": "Envoyer la branche master vers GitHub",
"t": "Même chose avec la branche master"
},
{
"c": "Dépôt distant",
"k": "git push -u origin main",
"f": "Envoyer main et configurer son suivi distant",
"t": "-u = on mémorise le suivi distant"
},
{
"c": "Dépôt distant",
"k": "git push origin develop",
"f": "Envoyer une branche spécifique vers GitHub",
"t": "On remplace main par le nom de la branche"
},
{
"c": "Dépôt distant",
"k": "git fetch",
"f": "Récupérer les données distantes sans les intégrer",
"t": "fetch = rapporter sans intégrer"
},
{
"c": "Dépôt distant",
"k": "git pull",
"f": "Récupérer et intégrer les modifications distantes",
"t": "pull = récupérer ET intégrer"
},
{
"c": "Dépôt distant",
"k": "git pull origin",
"f": "Récupérer et intégrer depuis origin selon la configuration",
"t": "pull depuis origin, selon la config"
},
{
"c": "Dépôt distant",
"k": "git pull origin main",
"f": "Récupérer et intégrer main dans la branche actuelle",
"t": "pull + origin + main = cible précise"
},
{
"c": "Branche",
"k": "git branch",
"f": "Afficher les branches locales",
"t": "branch seul = la liste"
},
{
"c": "Branche",
"k": "git branch --list",
"f": "Lister les branches locales",
"t": "--list = lister explicitement"
},
{
"c": "Branche",
"k": "git branch develop",
"f": "Créer une branche sans basculer dessus",
"t": "Crée la branche, mais tu restes où tu es"
},
{
"c": "Branche",
"k": "git branch develop main",
"f": "Créer develop à partir de main",
"t": "Le 2e nom est le point de départ"
},
{
"c": "Branche",
"k": "git switch develop",
"f": "Basculer sur la branche develop",
"t": "switch = changer de branche"
},
{
"c": "Branche",
"k": "git switch main",
"f": "Basculer sur la branche main",
"t": "switch + main = aller sur main"
},
{
"c": "Branche",
"k": "git switch -c develop",
"f": "Créer une branche et basculer dessus",
"t": "-c = create"
},
{
"c": "Branche",
"k": "git checkout develop",
"f": "Basculer sur la branche develop",
"t": "checkout aussi peut changer de branche"
},
{
"c": "Branche",
"k": "git checkout -b develop",
"f": "Créer une branche et basculer dessus",
"t": "-b = branch : créer et basculer"
},
{
"c": "Branche",
"k": "git checkout -b develop main",
"f": "Créer develop depuis main et basculer dessus",
"t": "-b develop main : créer depuis main"
},
{
"c": "Branche",
"k": "git branch -d develop",
"f": "Supprimer une branche locale avec vérification de fusion",
"t": "-d = delete"
},
{
"c": "Branche",
"k": "git branch --delete develop",
"f": "Équivalent de git branch -d develop",
"t": "--delete = forme longue de -d"
},
{
"c": "Branche",
"k": "git branch -M main",
"f": "Forcer le renommage de la branche actuelle en main",
"t": "-M = renommage forcé"
},
{
"c": "Fusion",
"k": "git merge develop",
"f": "Fusionner develop dans la branche actuelle",
"t": "On fusionne dans la branche où l'on est"
},
{
"c": "Fusion",
"k": "git merge Anna-UI Bob-bugJS",
"f": "Fusionner plusieurs branches dans la branche actuelle",
"t": "Plusieurs branches, une seule commande"
},
{
"c": "Tag",
"k": "git tag",
"f": "Afficher tous les tags",
"t": "tag seul = la liste"
},
{
"c": "Tag",
"k": "git tag v1.0",
"f": "Créer un tag nommé v1.0",
"t": "tag + nom = étiquette sur la version"
},
{
"c": "Tag",
"k": "git tag --delete v1.0",
"f": "Supprimer un tag local",
"t": "--delete supprime le tag local"
},
{
"c": "Tag",
"k": "git tag -d v1.0",
"f": "Équivalent de git tag --delete v1.0",
"t": "-d comme delete"
},
{
"c": "Tag",
"k": "git push origin v1.0",
"f": "Envoyer un tag vers GitHub",
"t": "On précise le nom du tag à envoyer"
},
{
"c": "Tag",
"k": "git checkout v1.0",
"f": "Se placer sur la version associée au tag",
"t": "checkout + tag = se placer sur cette version"
},
{
"c": "Annulation",
"k": "git reset HEAD~1",
"f": "Revenir au commit précédent en réinitialisant l'index, mais en conservant les fichiers",
"t": "Sans option : index réinitialisé, fichiers gardés"
},
{
"c": "Annulation",
"k": "git reset --soft HEAD~1",
"f": "Revenir au commit précédent en conservant l'index et les fichiers",
"t": "soft = index et fichiers conservés"
},
{
"c": "Annulation",
"k": "git reset --hard HEAD~1",
"f": "Revenir au commit précédent en écrasant les modifications suivies",
"t": "hard = on écrase : attention !"
}
];
