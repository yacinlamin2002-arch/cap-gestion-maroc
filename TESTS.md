# Validation locale de Cap Gestion Maroc 1.4

## Environnement et reproduction

Les tests de base nécessitent Node.js. Le test d’intégration a été exécuté avec Node.js 26.15.1, Python 3.12.14, openpyxl 3.1.5 et XlsxWriter 3.2.9. Les deux bibliothèques Python servent uniquement à générer et vérifier les classeurs fictifs. L’application livrée ne dépend pas de Python.

Depuis la racine du projet, avec Node.js 26 disponible et Python 3.12 sous Windows, ces commandes préparent un environnement temporaire si les dépendances manquent. La commande pip nécessite un accès au registre de paquets.

```powershell
node tests/check.mjs
node tests/scenario.mjs
$envTest = Join-Path $env:TEMP ("cap-tests-" + [guid]::NewGuid())
py -3.12 -m venv $envTest
$pythonTest = Join-Path $envTest 'Scripts/python.exe'
& $pythonTest -m pip install openpyxl==3.1.5 XlsxWriter==3.2.9
& $pythonTest -B tests/integration.py
```

Si les versions sont déjà disponibles, utiliser directement python -B tests/integration.py. Le script crée puis supprime un répertoire temporaire distinct. Il ne lit pas le profil du navigateur. Les résultats sont dans evidence/suite.txt, evidence/scenario.txt et evidence/integration.txt.

## Import XLSX

Le test fabrique six fichiers XLSX, les rouvre avec openpyxl puis passe leurs octets aux gestionnaires de sélection de fichiers de l’application. Les fichiers sont réels. Les contrôles HTML sont simulés. Node fournit File, Blob et la décompression ZIP. ElementTree de Python remplace DOMParser pour les sélecteurs XML utilisés. Aucun appel à Excel ou Chrome.

| Fichier fictif | Vérification |
|---|---|
| budget.xlsx | Chaînes intégrées, mois de janvier et huit valeurs dont 25 000,25 DH |
| shared.xlsx | Même budget, chaînes partagées produites par XlsxWriter |
| journal.xlsx | Calendrier 1900, première date au 2 janvier 2026, huit lignes |
| mac.xlsx | Mêmes données avec calendrier 1904, même date et huit lignes |
| balance.xlsx | Actif de 11 800 DH et résultat de 1 800 DH pour cette balance fictive |
| formula.xlsx | Refus attendu de la formule, les valeurs fixes sont exigées |

Défaut reproduit avant correction : la première date du journal 1904 était lue comme 2022-01-01 au lieu de 2026-01-02. La conversion utilisait une origine fixe. Le lecteur consulte désormais workbookPr/date1904, distingue les dates numériques des chaînes et tient compte du jour fictif du calendrier Excel 1900. Les deux classeurs ont ensuite donné la même date. Le cas historique du numéro 60 est refusé dans le code, sans essai dédié.

## Sauvegarde et restauration

1. Dans un dossier fictif isolé, importer le budget, le journal et la balance. Ajouter un contact fictif et 400 DH de solde initial. Capturer le Blob JSON produit par exportBackup et comparer son contenu à l’état complet.
2. Modifier le budget à 99 DH, changer une référence du journal, renommer un libellé bancaire et supprimer le contact avec passage du solde à −150 DH. Vérifier que chaque ensemble a changé.
3. Démarrer un deuxième processus Node avec le même stockage temporaire sur disque. Comparer l’état modifié, refuser une sauvegarde d’une autre entreprise, vérifier la prévisualisation sans mutation puis confirmer la restauration avec commitBackup.
4. Démarrer un troisième processus, comparer intégralement la sauvegarde et l’état relu et vérifier les 400 DH. Une valeur témoin d’un autre dossier reste inchangée aux trois passages.

Le stockage temporaire Node est réel. L’interface, le téléchargement et la demande de rechargement sont simulés. Ce contrôle ne valide pas la persistance après fermeture d’un navigateur.

## Vérifications manuelles restantes

Dans un navigateur et un dossier fictif distincts, utiliser des copies des modèles CSV, enregistrées comme classeurs Excel à valeurs fixes, une première feuille par module. Importer, appliquer et vérifier les valeurs. Exporter le JSON, modifier les données, restaurer, fermer complètement le navigateur puis rouvrir exactement le même fichier avec le même profil. Comparer les quatre ensembles. Tester séparément le mobile, l’impression multipage et les limites du stockage. Le PDF d’une page est rapporté par le propriétaire. La conformité fiscale reste à évaluer par une personne qualifiée.
