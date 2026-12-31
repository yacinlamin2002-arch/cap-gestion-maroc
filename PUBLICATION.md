# Publication GitHub à effectuer uniquement après votre décision

Aucune commande de publication n’a été exécutée. Cette procédure concerne le dossier extrait du ZIP final du projet, pas le ZIP exécutable. Elle ne soumet rien au concours.

## 1. Préparer le dossier

Ouvrir PowerShell **dans le dossier qui contient index.html, README.md, AGENTS.md, tests et evidence**. Vérifier la présence du dossier caché .github et du fichier .gitignore.

```powershell
Get-ChildItem -Force
git --version
git rev-parse --show-toplevel
node tests/check.mjs
node tests/scenario.mjs
```

Pour la copie livrée sans dépôt, la dernière commande Git doit indiquer que le dossier ne fait pas partie d’un dépôt. Si une racine Git apparaît, arrêter et vérifier le chemin. Ne pas initialiser un dépôt imbriqué ni remplacer un historique existant. Rejouer également le test d’intégration selon TESTS.md. Tout échec doit être examiné avant publication.

## 2. Créer le premier commit local réel

Ces commandes supposent un dossier sans dépôt existant. Vérifier le nom et le courriel Git qui apparaîtront publiquement. Pour préserver votre adresse personnelle, utiliser au besoin l’adresse de confidentialité indiquée par votre compte GitHub.

```powershell
git init -b main
git config user.name
git config user.email
git add -- .github .gitignore AGENTS.md README.md TESTS.md PUBLICATION.md SHA256SUMS index.html examples tests evidence
git status --short
git diff --cached --stat
git diff --cached
```

Relire la liste et le contenu. Exclure tout fichier privé, identifiant, secret, sauvegarde JSON, facture, document réel ou chemin personnel. Ne pas ajouter le dossier parent. Si les contrôles sont satisfaisants, créer le premier commit à la date réelle.

```powershell
git commit -m "Cap Gestion Maroc 1.4 – application, correctif Excel et tests de restauration"
git log -1 --oneline
```

Ce commit ne reconstitue pas l’historique antérieur. Ne pas antidater de commits.

## 3. Publier uniquement lorsque vous le décidez

Sur GitHub, créer un dépôt vide nommé cap-gestion-maroc, sans initialiser de README, licence ou .gitignore. Choisir la visibilité après vérification du règlement et des droits. Un dépôt public expose tous les fichiers suivis et l’identité des commits. Remplacer VOTRE_COMPTE par le bon propriétaire. Utiliser l’authentification officielle sans placer de jeton dans une commande.

```powershell
git remote add origin https://github.com/VOTRE_COMPTE/cap-gestion-maroc.git
git remote -v
```

Vérifier l’adresse. La commande suivante transmet le contenu et peut déclencher le workflow Actions.

```powershell
git push -u origin main
```

En cas de conflit avec un historique distant, arrêter et comparer les historiques. Ne pas forcer la publication.

## 4. Vérifier la publication

Vérifier les fichiers en ligne et le résultat réel de l’onglet Actions. Le workflow fourni exécute les deux scripts Node de base. Les tests Excel avec Python se lancent localement. Si une version téléchargeable est requise, utiliser Releases, créer une étiquette disponible, par exemple v1.4.0, sur le commit vérifié et joindre uniquement le ZIP exécutable contrôlé. Tester le téléchargement et l’ouverture du fichier extrait.

Conserver les URL, le hash du commit et les résultats réels. L’envoi du dossier au Build Challenge est une opération séparée, à effectuer seulement après vérification des conditions et autorisation.
