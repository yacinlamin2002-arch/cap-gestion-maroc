# Cap Gestion Maroc 1.4

Application locale en français pour suivre un budget, explorer des scénarios, contrôler un journal, préparer un rapport, lire des états financiers et gérer devis, factures et trésorerie en dirhams marocains.

[Tests et limites](TESTS.md) · [Publication GitHub](PUBLICATION.md) · [Preuves](evidence/README.md)

## Lancement

Téléchargez ou extrayez le dossier, puis ouvrez **index.html** dans un navigateur récent. Ce fichier contient le code HTML, CSS et JavaScript et constitue aussi la version exécutable. Aucun serveur, compte, gestionnaire de paquets ou accès réseau requis pour le cœur de l’application. La rédaction générative facultative dépend du navigateur.

## Démonstration avec données fictives

1. Ouvrez un dossier de démonstration vierge. Dans États financiers, le résultat net de la balance exemple est de 160 000 DH. Il est indépendant du résultat budgétaire et des ventes.
2. Dans Ventes et trésorerie, créez un client fictif. Établissez un devis pour une unité à 1 000 DH HT et 20 % de TVA. Vérifiez le TTC de 1 200 DH puis convertissez le devis en facture.
3. Avec un solde initial nul et aucun autre mouvement, rattachez un encaissement de 400 DH à la facture. Le solde dû est de 800 DH et la trésorerie de 400 DH.
4. Dans la liste des documents, choisissez Imprimer / PDF puis l’option PDF du navigateur. Le PDF ne fait pas partie du dépôt.

Les quatre fichiers de examples/ sont fictifs. La balance déséquilibrée sert à tester un refus. Le journal contient des anomalies intentionnelles.

## Tests locaux

Depuis la racine, avec Node.js et sans installation de dépendances :

```sh
node tests/check.mjs
node tests/scenario.mjs
```

Le premier script exécute la suite 1.4. Le second rejoue les montants de la démonstration avec une interface simulée. Les sorties et leur portée figurent dans [le dossier de preuves](evidence/README.md). La configuration GitHub Actions est fournie sans preuve de passage en ligne.

## Données et limites

- Chaque entreprise et exercice civil dispose de son propre dossier local. Les exemples restent affichés jusqu’à leur remplacement. Les opérations commerciales ne modifient pas le journal, la balance ou le budget.
- Le stockage et les sauvegardes JSON sont locaux, non chiffrés et sans authentification. Exportez une sauvegarde par dossier avant de changer de navigateur, d’emplacement ou de version. Une restauration 1.4 remplace le dossier actif. Une sauvegarde 1.3 conserve les données commerciales déjà présentes.
- L’export Excel regroupe la synthèse, le budget, le journal et les états financiers. Ce rapport ne sert pas de sauvegarde. Le lecteur XLSX est limité aux formats pris en charge par les modèles.
- Les pièces enregistrées sont figées. Avoirs, annulations et reports de créances ne sont pas automatisés. Les taux sont saisis par l’utilisateur.
- Cinq imports XLSX valides et une restauration JSON après modification ont réussi sous Node avec interface simulée. Restent à valider : import Excel dans le navigateur, persistance après fermeture du navigateur, rendu mobile, PDF multipage et conformité fiscale. Ce prototype n’est pas certifié pour la facturation réglementaire.
