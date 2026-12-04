# Le Carnet des Saveurs du Monde

Site statique (HTML, CSS, JavaScript sans outil de compilation) : une carte du monde des recettes Erasmus.

## Règles

- Le site est en trois langues (français par défaut, anglais, espagnol). Tout nouveau texte doit être ajouté dans data/traductions.js dans les trois langues, et toute nouvelle recette doit être traduite dans les trois langues.
  - Dans le HTML : `data-i18n="cle"` (texte), `data-i18n-html="cle"` (texte avec `<br>`, `<em>`), `data-i18n-attr="aria-label:cle"` (attributs).
  - Dans le JavaScript : `Langue.t("cle")` pour un texte de l'interface, `Langue.texte(recette.champ)` pour un texte de recette, et écouter l'événement `langue-changee` pour réécrire les textes créés par le script.
  - Le moteur de langue est dans `langue.js`, le sélecteur dans `langues.css`.
- Le code ajouté est commenté en français.
- Le guide papier s'appelle « Taste the World » (jamais traduit) ; le site s'appelle « Le Carnet des Saveurs du Monde ».
- En français, écrire des espaces normales avant ? ! : ; : `langue.js` les rend insécables tout seul.
- Dans `index.html`, tous les fichiers CSS et JS ont le même numéro de version (`?v=` suivi d'un nombre) : l'augmenter partout à chaque modification d'un de ces fichiers (et le mettre aussi sur tout nouveau fichier). Sinon, les visiteurs mélangent anciens et nouveaux fichiers et le carnet se bloque.

## Format des données (data/recettes.js)

- Les données sont rangées **par pays** dans `PAYS` : chaque pays a ses informations communes (`code` ISO numérique entre guillemets, `pays` en 3 langues, `couleur`, `bonjour`, `bonjourPrononciation`, `conseils` = les 3 conseils de voyage en 3 langues) et une liste `recettes: [ … ]` (une ou plusieurs).
- Chaque recette a ses propres champs : `plat` (nom original, non traduit) et `platTraduction`, `etudiant`, `ville`, `categorie` (entrée, plat ou dessert), `gout`, `vegetarien`, `temps`, `difficulte` (facile, moyen, intermédiaire ou difficile), `personnes`, `ingredients`, `etapes`, `occasions`, `funFacts`, `illustration`, `photoEtudiant`, `phrasePerso`, `motsCles`.
- Une recette « découverte » (donnée par personne) a `etudiant: ""` : pas de ligne « Recette de… », pas de polaroid. Ne jamais inventer de prénom ni de phrase personnelle.
- L'avatar de chaque personne est choisi une seule fois, dans `AVATARS` en haut de `data/recettes.js` (clé = le prénom). Sans ligne dans cette liste, ses couleurs sont tirées au hasard.
- Dans `ingredients`, `{ titre: { fr, en, es } }` ajoute un petit titre (« Pour la farce »).
- À la fin du fichier, `RECETTES` est fabriquée automatiquement : la liste « à plat » de toutes les recettes, chacune avec les infos de son pays (`code`, `pays`, `couleur`, `bonjour`, `conseils`), un `id` unique (`"792-2"` = 2e recette de la Turquie) et `paysDonnees` (le pays complet). Les sections du site (recette du mois, menu, valise, quiz, mur) utilisent `RECETTES` ; la carte et le passeport comptent les pays avec `PAYS`.
- `ouvrirCarnet(pays)` ouvre le carnet sur la couverture du pays ; `ouvrirCarnet(recette)` l'ouvre directement sur cette recette ; `ouvrirCarnet(pays, { surSommaire: true })` sur le menu du pays.
- Un pays avec plusieurs recettes a un carnet avec sommaire (menu) et marque-pages ; les conseils de voyage sont sur une seule page à la fin du carnet.

## Filtres et recherche (filtres.js, filtres.css)

- Les filtres lisent `gout`, `vegetarien` et `categorie` : ces trois champs sont obligatoires pour chaque recette.
- `Filtres.garde(pays)` dit si un pays correspond aux filtres ; `Filtres.cible(pays)` donne ce que `ouvrirCarnet` doit ouvrir (la première recette qui correspond, sinon le pays).

## Imprimer et partager (partage.js, partage.css)

- Chaque recette a un lien `#pays-plat` fabriqué automatiquement avec les noms français (ex : `#turquie-keskek`) : changer le nom d'un plat ou d'un pays casse les liens déjà partagés.
- L'adresse du site est écrite une seule fois, dans `ADRESSE_SITE` en haut de `partage.js`.

## Illustrations des plats (illustrations.js)

- Pas de photos de plats : chaque nouvelle recette a son illustration SVG dans `illustrations.js`, dans le même style.
- Le dessin est une fonction de `DESSINS`, reliée à la recette par `illustration: "nom-du-dessin"`. On réutilise `forme`, `trait`, `tache` et les objets déjà prêts (`assiette`, `bol`, `marmite`, `feuille`, `cube`…) pour que tout ait l'air dessiné par la même main. Pas de texte dans un dessin.
- Un pays à plusieurs recettes a aussi son dessin de couverture, qui montre le pays et pas une de ses recettes : `illustration: "couverture-turquie"` dans le bloc du pays.
- `Illustrations.dessiner(recette)` donne le SVG ; `Illustrations.dessiner(recette, true)` donne la version pour les petites tailles. Sans illustration, un dessin générique s'affiche selon la catégorie.
