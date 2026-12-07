# Seynatura

Application de jardinage en français : suivi des plantes, bibliothèque botanique, journal, calendrier et diagnostic d'observation.

- Application publiée : https://seynatura.lovable.app
- Dépôt source : https://github.com/cynthiasey33-dev/seynatura

## Sauvegarde du code

Le code source exporté depuis Lovable est conservé dans ce dépôt. Les données des utilisateurs restent stockées localement dans leur navigateur (clé `seynatura:v1`) ; ne pas réinitialiser ce stockage ni migrer les données sans décision explicite.

## Bibliothèque botanique

Le catalogue initial comprend 200 entrées :
- 80 plantes d'intérieur
- 40 agrumes
- 40 plantes aromatiques
- 40 rosiers

Les entrées sont actuellement marquées `demo`. Elles servent de catalogue de départ ; les conseils d'entretien, de toxicité et les données horticoles détaillées ne doivent pas être présentés comme vérifiés avant validation sur des sources fiables.

## Développement

Scripts disponibles : `bun run dev`, `bun run build`, `bun run lint`, `bun run test`.

Source exportée depuis le projet Lovable au commit initial `e789f82dc5125a0fc144752ff86e2c2a366c03a5`.
