# Consignes de contribution

- Conserver une application française autonome dans index.html, utilisable hors ligne en MAD sans clé ni dépendance distante. Les six rubriques partagent un dossier par entreprise et exercice civil.
- Ne jamais intégrer de sauvegardes utilisateur, de documents commerciaux réels, de données personnelles, de secrets ou de conversations privées. Utiliser uniquement des jeux fictifs. Vérifier les fichiers ajoutés même lorsque .gitignore est présent.
- Garder budget, journal, balance et opérations commerciales indépendants. Calculer les montants commerciaux en centimes, arrondir la TVA par ligne. Un devis ne vaut pas encaissement. Refuser les doubles conversions et les règlements excessifs.
- Vérifier l’exercice et le dossier avant restauration. Préserver la lecture des sauvegardes antérieures. Échapper les champs utilisateur avant tout rendu HTML et protéger les exports tableur.
- Après modification, exécuter node tests/check.mjs puis node tests/scenario.mjs. Ajouter un cas de régression pour chaque correction. Vérifier aussi manuellement les parcours concernés en navigateur avant de les déclarer testés.
- Ne jamais attribuer une anomalie à une fraude ni certifier la conformité fiscale. Distinguer les tests simulés des essais réels.
- Mettre à jour les preuves uniquement avec des résultats observés. Ne pas fabriquer de métadonnées ou d’historique. Ne rien publier, soumettre ni transmettre sans autorisation explicite.
