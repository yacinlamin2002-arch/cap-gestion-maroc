# Dossier de preuves · Cap Gestion Maroc 1.4

## Origine et portée

Cette copie reprend la version 1.4 avec un correctif de lecture des dates Excel. Voir [le correctif](excel.diff), [les tests](../TESTS.md) et [la sortie d’intégration](integration.txt). Les empreintes historiques désignent les sources avant ce correctif. SHA256SUMS identifie la copie finale. Les échanges disponibles documentent un projet préexistant en 1.1, puis des modifications assistées par Codex. Ils ne prouvent pas que le prototype initial a été créé pendant le concours. Aucun historique Git n’a été trouvé dans les dossiers disponibles. Aucun commit, tag ou dépôt distant n’a été créé.

Les [empreintes des sources](versions.sha256) identifient les fichiers HTML locaux disponibles. Le [comparatif 1.3–1.4](changes-1.3-1.4.diff) a été généré à partir des deux copies locales. Ce comparatif ne constitue pas un journal Git.

## Traces des échanges

Extraits courts des demandes réellement disponibles, sans transcription privée :

- « corriger le projet » — correction du contrôle des décimales du budget et avertissement de stockage en 1.1.1.
- « Complète ce projet en passant à la version 1.4 proposée. Conserve la version 1.3 intacte, teste les fonctionnalités et indique les vérifications qui restent à faire. » — ajout des contacts, devis, factures, TVA, mouvements, trésorerie et impression.
- « Prépare maintenant, sans publier ni transmettre, une copie locale propre pour GitHub et pour le Build Challenge » — sélection des sources, documentation, scénario reproductible et contrôle des archives.

Les échanges signalent aussi la sauvegarde en 1.2 puis la séparation entreprise/exercice et l’export Excel en 1.3. Les résultats historiques rapportés pour les suites successives sont 36, 48, 62, 78 puis 130 contrôles réussis. La suite 1.4, le scénario complémentaire et les contrôles d’intégration sont exécutés sur la copie finale. Les nombres historiques ne se cumulent pas.

## Exécutions locales

- [Suite 1.4](suite.txt) — 130 contrôles, dont restauration, isolement, montants, TVA et règlements. Le test d’impression simule la commande.
- [Scénario supplémentaire](scenario.txt) — 8 contrôles sur des valeurs fictives, notamment la conversion du devis et le règlement partiel. Ces contrôles recoupent une partie de la suite. Ils ne constituent pas huit essais supplémentaires dans Chrome.
- Les scripts exécutent le JavaScript du fichier HTML avec une interface simulée. Les sorties indiquent la version de Node.js et les codes de retour. Les anciennes sources restent intactes dans leurs dossiers respectifs.

## Essai manuel rapporté par le propriétaire

Dans Chrome, avec des données fictives, le propriétaire indique avoir observé un résultat net de démonstration de 160 000 DH, créé un devis de 1 000 DH HT à 20 % de TVA (1 200 DH TTC), converti le devis en facture puis enregistré 400 DH. Le reste dû était de 800 DH et la trésorerie de 400 DH. Il indique avoir créé et ouvert une facture PDF réelle d’une page.

Ce témoignage provient du dernier échange. Aucune capture ni copie du PDF n’est incluse. La production du PDF n’a pas été reproduite par les scripts. Aucune donnée du navigateur du propriétaire n’a été extraite.

## Éléments manquants ou à confirmer

- Aucun lien public, historique de commits, tag, publication de version, exécution GitHub Actions ou reçu de soumission. Le fichier exécutable est disponible localement.
- Pas de captures expurgées ni d’export de session authentifiant les échanges. Les métadonnées de modèles, de raisonnement, de consommation et de dates ne sont pas documentées ici.
- Aucun justificatif indépendant du PDF, du rendu mobile, de l’import XLSX dans Chrome, de la persistance après fermeture du navigateur ou de la conformité fiscale. La pagination sur plusieurs pages reste à tester.
- Le document initial mentionnait un dépôt public avec historique, un fichier AGENTS.md, un dossier de preuves, un livrable exécutable ou une URL et huit étapes. Ces indications ne valent pas validation du règlement. Aucun contrôle en ligne n’a été effectué. Confirmer les intitulés et preuves demandés pour les étapes, le format accepté, les conditions de travail individuel, l’admissibilité d’un projet préexistant, l’éligibilité géographique, le calendrier et la procédure de dépôt avant toute soumission. Aucun statut d’éligibilité n’est revendiqué.
