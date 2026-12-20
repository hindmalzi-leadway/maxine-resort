# Maxine Resort

Site des locations de vacances de la famille : la villa Hacienda Maxine (Alicante) et l'appartement de Piles.

## Dossiers
- `site-web/` : le site public. C'est le SEUL dossier mis en ligne (GitHub Pages ou hébergement OVH).
- `outil-proprietaires/` : l'outil local pour modifier tarifs, dates bloquées, contacts et avis. Il s'ouvre sur l'ordinateur (`admin.html`) et produit un `config.json` à recopier dans `site-web/`. Il n'a pas de mot de passe : ne jamais le mettre en ligne.
- `identite-visuelle/` : logos, favicons (non publiés).

## Mettre à jour les tarifs ou les avis
1. Ouvrir `outil-proprietaires/admin.html`, importer le `config.json` actuel de `site-web/`.
2. Modifier, enregistrer, puis Publier > Télécharger `config.json`.
3. Remplacer `site-web/config.json` et pousser sur la branche `main` : le site se met à jour tout seul.

## Mise en ligne
Le workflow `.github/workflows/pages.yml` publie `site-web/` sur GitHub Pages à chaque modification de `main`.
Pour le domaine : ajouter le fichier `site-web/CNAME` avec le nom de domaine, puis pointer le DNS chez OVH (voir LISEZ-MOI.txt).
