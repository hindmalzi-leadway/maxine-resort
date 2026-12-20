# Maxine Resort

Site des locations de vacances de la famille : la villa Hacienda Maxine (Alicante) et l'appartement de Piles.

## Dossiers
- `site-web/` : le site public. C'est le SEUL dossier mis en ligne (GitHub Pages ou hébergement OVH).
- `site-web/gestion/` : l'outil propriétaires (tarifs, dates bloquées, contacts, avis, frais de ménage, clé Web3Forms). Il est en ligne sur https://www.maxineresort.com/gestion/ (non indexé) mais ne fait rien sans la clé GitHub du propriétaire, qui reste dans son navigateur.
- `identite-visuelle/` : logos, favicons (non publiés).

## Mettre à jour les tarifs ou les avis
1. Ouvrir https://www.maxineresort.com/gestion/ (les réglages en ligne se chargent automatiquement).
2. Modifier, puis cliquer sur **Publier sur le site**. La première fois, coller une clé GitHub « fine-grained » limitée au dépôt `maxine-resort` avec les permissions Contents : Read and write et Variables : Read and write (onglet Publier). Les coordonnées de paiement (IBAN, Wero) sont stockées dans la variable privée `PAIEMENT` du dépôt, jamais dans `config.json`.
3. Le site est mis à jour en une à deux minutes. Sans clé : télécharger `config.json` et remplacer `site-web/config.json` sur `main`.

## Formulaires
Les demandes partent directement par e-mail via Web3Forms dès que la clé est renseignée dans l'outil (onglet Contact) ; sinon le site ouvre la messagerie du visiteur.

## Mise en ligne
Le workflow `.github/workflows/pages.yml` publie `site-web/` sur GitHub Pages à chaque modification de `main`.
Domaine : `site-web/CNAME` = www.maxineresort.com, DNS chez OVH (voir DNS-OVH.txt), domaine personnalisé réglé dans Settings > Pages.
