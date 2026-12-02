# Le Carnet des Saveurs du Monde

Site statique (HTML, CSS, JavaScript sans outil de compilation) : une carte du monde des recettes Erasmus.

## Règles

- Le site est en trois langues (français par défaut, anglais, espagnol). Tout nouveau texte doit être ajouté dans data/traductions.js dans les trois langues, et toute nouvelle recette doit être traduite dans les trois langues.
  - Dans le HTML : `data-i18n="cle"` (texte), `data-i18n-html="cle"` (texte avec `<br>`, `<em>`), `data-i18n-attr="aria-label:cle"` (attributs).
  - Dans le JavaScript : `Langue.t("cle")` pour un texte de l'interface, `Langue.texte(recette.champ)` pour un texte de recette, et écouter l'événement `langue-changee` pour réécrire les textes créés par le script.
  - Le moteur de langue est dans `langue.js`, le sélecteur dans `langues.css`.
- Le code ajouté est commenté en français.
