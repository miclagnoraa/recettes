/* =========================================================
   data/traductions.js — TOUS LES TEXTES DU SITE, EN 3 LANGUES
   (fr = français, la langue par défaut ; en = anglais ; es = espagnol)

   COMMENT ÇA MARCHE ?
   Chaque texte a une "clé" (son nom, entre guillemets) et ses
   trois versions :

     "entete.phrase": {
       fr: "Clique sur un pays… et goûte au voyage !",
       en: "Click on a country… and get a taste of travel!",
       es: "Haz clic en un país… ¡y saborea el viaje!"
     },

   ✎ MODIFIER un texte : change simplement la phrase dans la bonne langue.
   ✎ AJOUTER un texte : copie un bloc, donne-lui une nouvelle clé,
     écris les 3 langues, puis utilise la clé :
       - dans le HTML : <p data-i18n="ma.cle">texte en français</p>
       - dans le JavaScript : Langue.t("ma.cle")
   ✎ {nom}, {n}, {pays}… sont des "trous" remplis par le site :
     garde-les tels quels (tu peux les déplacer dans la phrase).
   ✎ Les textes avec "un" / "autres" changent selon le nombre
     (1 ingrédient / 3 ingrédients).
   ✎ Si une traduction manque, le site affiche le texte français.
   ========================================================= */

const TRADUCTIONS = {

  /* ---------------------- LE SÉLECTEUR DE LANGUE ---------------------- */
  // (chaque étiquette FR · EN · ES porte le nom de sa langue écrit dans cette langue)
  "langue.choisir": { fr: "Choisir la langue du site", en: "Choose the website language", es: "Elegir el idioma del sitio" },

  /* ---------------------- LA PAGE ---------------------- */
  "page.titre": { fr: "Le Carnet des Saveurs du Monde", en: "The World Flavours Notebook", es: "El Cuaderno de Sabores del Mundo" },
  "page.description": {
    fr: "Une carte du monde interactive pour découvrir des recettes traditionnelles partagées par des étudiant·es Erasmus.",
    en: "An interactive world map to discover traditional recipes shared by Erasmus students.",
    es: "Un mapa del mundo interactivo para descubrir recetas tradicionales compartidas por estudiantes Erasmus."
  },
  "chargement.texte": { fr: "Je prépare la carte…", en: "Getting the map ready…", es: "Preparando el mapa…" },

  /* ---------------------- L'EN-TÊTE ---------------------- */
  "entete.titre": { fr: "Le Carnet des Saveurs du Monde", en: "The World Flavours Notebook", es: "El Cuaderno de Sabores del Mundo" },
  "entete.sousTitre": {
    fr: "Cartographie gourmande et jeux aux mille et une épices",
    en: "Gourmet cartography and games of a thousand and one spices",
    es: "Cartografía gourmet y juegos de mil y una especias"
  },
  "entete.phrase": { fr: "Clique sur un pays… et goûte au voyage !", en: "Click on a country… and get a taste of travel!", es: "Haz clic en un país… ¡y saborea el viaje!" },

  /* ---------------------- LA CARTE ---------------------- */
  "carte.zone": { fr: "Carte du monde des recettes", en: "World map of recipes", es: "Mapa del mundo de las recetas" },
  "carte.image": {
    fr: "Carte du monde interactive : les pays colorés ont une recette",
    en: "Interactive world map: the coloured countries have a recipe",
    es: "Mapa del mundo interactivo: los países de color tienen una receta"
  },
  "carte.groupe": { fr: "Carte du monde : les pays avec une recette sont des boutons", en: "World map: countries with a recipe are buttons", es: "Mapa del mundo: los países con receta son botones" },
  "carte.zoomPlus": { fr: "Zoomer", en: "Zoom in", es: "Acercar" },
  "carte.zoomMoins": { fr: "Dézoomer", en: "Zoom out", es: "Alejar" },
  "carte.zoomReset": { fr: "Revenir à la carte entière", en: "Back to the whole map", es: "Volver al mapa completo" },
  "carte.cherche": { fr: "Je cherche les pays…", en: "Looking for the countries…", es: "Buscando los países…" },
  "carte.deplie": { fr: "Je déplie la carte…", en: "Unfolding the map…", es: "Desplegando el mapa…" },
  "carte.echelle": { fr: "Échelle : 1 bouchée = 1000 lieues", en: "Scale: 1 bite = 1,000 leagues", es: "Escala: 1 bocado = 1000 leguas" },
  "carte.legende": { fr: "Les pays colorés cachent une recette !", en: "The coloured countries hide a recipe!", es: "¡Los países de color esconden una receta!" },
  "carte.pasDeRecette": { fr: "Pas encore de recette ici… propose la tienne !", en: "No recipe here yet… send us yours!", es: "Aún no hay receta aquí… ¡propón la tuya!" },
  "carte.terreInconnue": { fr: "Terre inconnue", en: "Unknown land", es: "Tierra desconocida" },
  "carte.paysAria": { fr: "{pays} : {plat}. Ouvrir le carnet", en: "{pays}: {plat}. Open the notebook", es: "{pays}: {plat}. Abrir el cuaderno" },
  // Les noms des océans sur la carte : des jeux de mots gourmands (pas des traductions mot à mot)
  "ocean.pacifique": { fr: "Océan Gourmand", en: "Foodie Ocean", es: "Océano Goloso" },
  "ocean.atlantique": { fr: "Océan des Saveurs", en: "Saltlantic Ocean", es: "Océano Atlantapas" },
  "ocean.indien": { fr: "Océan des Épices", en: "Curry-ous Ocean", es: "Océano Índicurry" },
  "ocean.austral": { fr: "Océan des Sorbets", en: "Southern Slush Ocean", es: "Océano Granizado Austral" },
  "ocean.mediterranee": { fr: "Mer de l'Huile d'Olive", en: "Olive-terranean Sea", es: "Mar Aceiterráneo" },
  // Les trois pays de la carte qui n'ont pas de code officiel
  "carte.pays.chypreNord": { fr: "Chypre du Nord", en: "Northern Cyprus", es: "Chipre del Norte" },
  "carte.pays.somaliland": { fr: "Somaliland", en: "Somaliland", es: "Somalilandia" },
  // Les messages d'erreur de la carte
  "erreur.oups": { fr: "Oups… {message}", en: "Oops… {message}", es: "Uy… {message}" },
  "erreur.code": { fr: "erreur dans {fichier}, ligne {ligne} : {message}", en: "error in {fichier}, line {ligne}: {message}", es: "error en {fichier}, línea {ligne}: {message}" },
  "erreur.unFichier": { fr: "un fichier", en: "a file", es: "un archivo" },
  "erreur.d3": {
    fr: "les outils de la carte (D3) n'ont pas pu se charger. Vérifie ta connexion internet, puis recharge la page.",
    en: "the map tools (D3) could not load. Check your internet connection, then reload the page.",
    es: "las herramientas del mapa (D3) no se han podido cargar. Comprueba tu conexión a internet y vuelve a cargar la página."
  },
  "erreur.recettes": {
    fr: "le fichier data/recettes.js est introuvable ou contient une erreur. Vérifie le nom du dossier « data » et du fichier « recettes.js ».",
    en: "the file data/recettes.js cannot be found or contains an error. Check the names of the “data” folder and the “recettes.js” file.",
    es: "el archivo data/recettes.js no se encuentra o contiene un error. Comprueba el nombre de la carpeta «data» y del archivo «recettes.js»."
  },
  "erreur.lent": {
    fr: "la carte met très longtemps à arriver. Vérifie ta connexion internet, puis recharge la page.",
    en: "the map is taking a very long time to arrive. Check your internet connection, then reload the page.",
    es: "el mapa está tardando mucho en llegar. Comprueba tu conexión a internet y vuelve a cargar la página."
  },
  "erreur.telechargement": {
    fr: "le dessin des pays n'a pas pu être téléchargé. Vérifie ta connexion internet, puis recharge la page.",
    en: "the country outlines could not be downloaded. Check your internet connection, then reload the page.",
    es: "no se ha podido descargar el dibujo de los países. Comprueba tu conexión a internet y vuelve a cargar la página."
  },

  /* ---------------------- LE VOYAGE SURPRISE ---------------------- */
  "surprise.aria": { fr: "Voyage surprise : la boussole choisit un pays au hasard", en: "Surprise trip: the compass picks a random country", es: "Viaje sorpresa: la brújula elige un país al azar" },
  "surprise.bouton": { fr: "Voyage surprise !", en: "Surprise trip!", es: "¡Viaje sorpresa!" },
  "boussole.ouest": { fr: "O", en: "W", es: "O" }, // la lettre de l'ouest sur la boussole
  "surprise.attente":{ fr: "La carte se déplie…", en: "The map is unfolding…", es: "El mapa se despliega…" },

  "surprise.aucun": { fr: "Aucun pays trouvé !", en: "No country found!", es: "¡Ningún país!" }, // aucun pays ne correspond aux filtres

  /* ---------------------- IMPRIMER ET PARTAGER UNE RECETTE ---------------------- */
  "partage.imprimer": { fr: "Imprimer la recette", en: "Print the recipe", es: "Imprimir la receta" },
  "partage.partager": { fr: "Partager", en: "Share", es: "Compartir" },
  "partage.temps": { fr: "Temps : {temps}", en: "Time: {temps}", es: "Tiempo: {temps}" },
  "partage.portions": {
    fr: { un: "Pour 1 personne", autres: "Pour {n} personnes" },
    en: { un: "Serves 1", autres: "Serves {n}" },
    es: { un: "Para 1 persona", autres: "Para {n} personas" }
  },
  "partage.message": {
    fr: "Regarde cette recette : {plat} ({pays}) 🍽️",
    en: "Look at this recipe: {plat} ({pays}) 🍽️",
    es: "Mira esta receta: {plat} ({pays}) 🍽️"
  },
  "partage.copie": { fr: "Lien copié !", en: "Link copied!", es: "¡Enlace copiado!" },
  "partage.copieManuelle": { fr: "Copie ce lien :", en: "Copy this link:", es: "Copia este enlace:" },

  /* ---------------------- LES FILTRES ET LA RECHERCHE ---------------------- */
  "filtres.aria": { fr: "Filtrer les recettes de la carte", en: "Filter the recipes on the map", es: "Filtrar las recetas del mapa" },
  "filtres.sucre": { fr: "Sucré", en: "Sweet", es: "Dulce" },
  "filtres.sale": { fr: "Salé", en: "Savoury", es: "Salado" },
  "filtres.vegetarien": { fr: "Végétarien", en: "Vegetarian", es: "Vegetariano" },
  "filtres.entree": { fr: "Entrée", en: "Starter", es: "Entrante" },
  "filtres.plat": { fr: "Plat", en: "Main", es: "Principal" },
  "filtres.dessert": { fr: "Dessert", en: "Dessert", es: "Postre" },
  "filtres.tout": { fr: "Tout afficher", en: "Show all", es: "Mostrar todo" },
  "filtres.compteur": {
    fr: { un: "1 recette trouvée", autres: "{n} recettes trouvées" },
    en: { un: "1 recipe found", autres: "{n} recipes found" },
    es: { un: "1 receta encontrada", autres: "{n} recetas encontradas" }
  },
  "filtres.aucun": {
    fr: "Aucun plat de ce genre sur notre route… pour l'instant !",
    en: "No dish like that on our route… for now!",
    es: "Ningún plato así en nuestra ruta… ¡por ahora!"
  },
  "recherche.exemple": {
    fr: "Cherche un plat, un pays ou un ingrédient…",
    en: "Search for a dish, country or ingredient…",
    es: "Busca un plato, un país o un ingrediente…"
  },
  "recherche.resultats": { fr: "Recettes trouvées", en: "Recipes found", es: "Recetas encontradas" },
  "recherche.aucun": {
    fr: "Aucune trace de ce plat sur nos cartes…",
    en: "No trace of this dish on our maps…",
    es: "Ni rastro de este plato en nuestros mapas…"
  },
  // Le plat existe, mais les filtres actifs le cachent
  "recherche.cachee": {
    fr: "On l'a trouvé, mais tes filtres le cachent !",
    en: "We found it, but your filters are hiding it!",
    es: "Lo hemos encontrado, ¡pero tus filtros lo esconden!"
  },

  /* ---------------------- LE CARNET DE VOYAGE ---------------------- */
  "carnet.aria": { fr: "Carnet de voyage", en: "Travel notebook", es: "Cuaderno de viaje" },
  "carnet.ariaRecette": { fr: "Carnet de voyage : {plat}, {pays}", en: "Travel notebook: {plat}, {pays}", es: "Cuaderno de viaje: {plat}, {pays}" },
  "carnet.onglets": { fr: "Pages du carnet", en: "Notebook pages", es: "Páginas del cuaderno" },
  "carnet.allerPage": { fr: "Aller à la page {n} : {nom}", en: "Go to page {n}: {nom}", es: "Ir a la página {n}: {nom}" },
  "carnet.pagePrecedente": { fr: "Page précédente", en: "Previous page", es: "Página anterior" },
  "carnet.pageSuivante": { fr: "Page suivante", en: "Next page", es: "Página siguiente" },
  "carnet.refermerAria": { fr: "Refermer le carnet", en: "Close the notebook", es: "Cerrar el cuaderno" },
  "carnet.page.1": { fr: "Couverture", en: "Cover", es: "Portada" },
  "carnet.page.2": { fr: "Ingrédients", en: "Ingredients", es: "Ingredientes" },
  "carnet.page.3": { fr: "Préparation", en: "Method", es: "Preparación" },
  "carnet.page.4": { fr: "Autour du plat", en: "About the dish", es: "Alrededor del plato" },
  "carnet.page.5": { fr: "Conseils de voyage", en: "Travel tips", es: "Consejos de viaje" },
  // ★ Plusieurs recettes par pays : sommaire, marque-pages, couverture du pays
  "carnet.ariaPays": { fr: "Carnet de voyage : {pays} ({n} recettes)", en: "Travel notebook: {pays} ({n} recipes)", es: "Cuaderno de viaje: {pays} ({n} recetas)" },
  "carnet.allerRecette": { fr: "Aller à la recette : {plat}", en: "Go to the recipe: {plat}", es: "Ir a la receta: {plat}" },
  "carnet.marquePages": { fr: "Les recettes du carnet", en: "The recipes in this notebook", es: "Las recetas del cuaderno" },
  "carnet.nbRecettes": {
    fr: { un: "1 recette", autres: "{n} recettes" },
    en: { un: "1 recipe", autres: "{n} recipes" },
    es: { un: "1 receta", autres: "{n} recetas" }
  },
  "carnet.recettesDe": { fr: "Recettes de {nom}", en: "Recipes from {nom}", es: "Recetas de {nom}" },
  "carnet.recettesDeVoyelle": { fr: "Recettes d'{nom}", en: "Recipes from {nom}", es: "Recetas de {nom}" },
  "carnet.voirMenu": { fr: "Le menu est sur la page suivante →", en: "The menu is on the next page →", es: "El menú está en la página siguiente →" },
  "carnet.sommaire": { fr: "Sommaire", en: "Contents", es: "Índice" },
  "menuCarnet.titre": { fr: "Menu de {pays}", en: "A Menu from {pays}", es: "Menú de {pays}" },
  "menuCarnet.titreVoyelle": { fr: "Menu d'{pays}", en: "A Menu from {pays}", es: "Menú de {pays}" },
  "menuCarnet.entree": { fr: "Entrées", en: "Starters", es: "Entrantes" },
  "menuCarnet.plat": { fr: "Plats", en: "Main courses", es: "Platos principales" },
  "menuCarnet.dessert": { fr: "Desserts", en: "Desserts", es: "Postres" },
  "carnet.photoAVenir": { fr: "photo à venir…", en: "photo coming soon…", es: "foto próximamente…" },
  "carnet.recetteDe": { fr: "Recette de {nom}", en: "Recipe from {nom}", es: "Receta de {nom}" },
  // (le même, devant un prénom qui commence par une voyelle : « Recette d'Iselin »)
  "carnet.recetteDeVoyelle": { fr: "Recette d'{nom}", en: "Recipe from {nom}", es: "Receta de {nom}" },
  "carnet.vegetarien": { fr: "végétarien", en: "vegetarian", es: "vegetariano" },
  "carnet.difficulte": { fr: "Difficulté : {niveau}", en: "Difficulty: {niveau}", es: "Dificultad: {niveau}" },
  "carnet.pour": { fr: "pour", en: "for", es: "para" },
  "carnet.personnes": {
    fr: { un: "personne", autres: "personnes" },
    en: { un: "person", autres: "people" },
    es: { un: "persona", autres: "personas" }
  },
  "carnet.unePersonneDeMoins": { fr: "Une personne de moins", en: "One person less", es: "Una persona menos" },
  "carnet.unePersonneDePlus": { fr: "Une personne de plus", en: "One more person", es: "Una persona más" },
  "carnet.ingredients": { fr: "Ingrédients", en: "Ingredients", es: "Ingredientes" },
  "carnet.preparation": { fr: "Préparation", en: "Method", es: "Preparación" },
  "carnet.autourDuPlat": { fr: "Autour du plat", en: "About the dish", es: "Alrededor del plato" },
  "carnet.quandLeManger": { fr: "Quand le mange-t-on ?", en: "When do people eat it?", es: "¿Cuándo se come?" },
  "carnet.leSaviezVous": { fr: "Le saviez-vous ?", en: "Did you know?", es: "¿Sabías que…?" },
  "carnet.etAussi": { fr: "Et aussi…", en: "And also…", es: "Y además…" },
  // (sans « Mes » quand les recettes du pays n'ont été données par personne)
  "carnet.conseilsSansPrenom": { fr: "3 conseils de voyage", en: "3 travel tips", es: "3 consejos de viaje" },
  "carnet.conseils": { fr: "Mes 3 conseils de voyage", en: "My 3 travel tips", es: "Mis 3 consejos de viaje" },
  "carnet.cachet": { fr: "Erasmus ✦ Poste", en: "Erasmus ✦ Post", es: "Erasmus ✦ Correos" },
  "carnet.bonAppetit": { fr: "Bon appétit !", en: "Enjoy your meal!", es: "¡Buen provecho!" },
  "carnet.finDuCarnet": { fr: "Fin du carnet · {pays}", en: "End of the notebook · {pays}", es: "Fin del cuaderno · {pays}" },
  "carnet.refermer": { fr: "↩ Refermer le carnet", en: "↩ Close the notebook", es: "↩ Cerrar el cuaderno" },
  // Les catégories, le goût et la difficulté (les valeurs de recettes.js)
  "categorie.entrée": { fr: "entrée", en: "starter", es: "entrante" },
  "categorie.plat": { fr: "plat", en: "main course", es: "plato principal" },
  "categorie.dessert": { fr: "dessert", en: "dessert", es: "postre" },
  "gout.sucré": { fr: "sucré", en: "sweet", es: "dulce" },
  "gout.salé": { fr: "salé", en: "savoury", es: "salado" },
  "difficulte.facile": { fr: "facile", en: "easy", es: "fácil" },
  "difficulte.moyen": { fr: "moyen", en: "medium", es: "media" },
  "difficulte.intermédiaire": { fr: "intermédiaire", en: "intermediate", es: "intermedia" },
  "difficulte.difficile": { fr: "difficile", en: "hard", es: "difícil" },
  // Les unités des ingrédients (les valeurs de "unite" dans recettes.js)
  "unite.g": { fr: "g", en: "g", es: "g" },
  "unite.ml": { fr: "ml", en: "ml", es: "ml" },
  "unite.cl": { fr: "cl", en: "cl", es: "cl" },
  "unite.c. à s.": { fr: "c. à s.", en: "tbsp", es: "cda." },
  "unite.c. à c.": { fr: "c. à c.", en: "tsp", es: "cdta." },
  "unite.l": { fr: "l", en: "l", es: "l" },
  "unite.pincée": { fr: "pincée", en: "pinch", es: "pizca" },

  /* ---------------------- LE PASSEPORT ---------------------- */
  "passeport.titre": { fr: "Mon passeport", en: "My passport", es: "Mi pasaporte" },
  "passeport.republique": { fr: "République des Saveurs", en: "Republic of Flavours", es: "República de los Sabores" },
  "passeport.nom": { fr: "Passeport de l'explorateur", en: "Explorer's passport", es: "Pasaporte del explorador" },
  "passeport.aide": { fr: "Clique pour l'ouvrir", en: "Click to open it", es: "Haz clic para abrirlo" },
  "passeport.refermer": { fr: "Refermer ✕", en: "Close ✕", es: "Cerrar ✕" },
  "passeport.pages": { fr: "Pages du passeport", en: "Passport pages", es: "Páginas del pasaporte" },
  "passeport.allerPage": { fr: "Aller à la page {n}", en: "Go to page {n}", es: "Ir a la página {n}" },
  "passeport.recommencer": { fr: "recommencer mon voyage", en: "start my journey again", es: "empezar mi viaje de nuevo" },
  "passeport.confirmation": {
    fr: "Sûr·e ? Tous tes tampons et ton titre seront effacés.",
    en: "Are you sure? All your stamps and your title will be erased.",
    es: "¿Seguro? Se borrarán todos tus sellos y tu título."
  },
  "passeport.confirmer": { fr: "Oui, tout effacer", en: "Yes, erase everything", es: "Sí, borrarlo todo" },
  "passeport.annuler": { fr: "Non, je garde", en: "No, keep it", es: "No, lo guardo" },
  "passeport.pageIdentite": { fr: "Identité de l'explorateur", en: "Explorer's identity", es: "Identidad del explorador" },
  "passeport.prenom": { fr: "Prénom d'explorateur", en: "Explorer's first name", es: "Nombre de explorador" },
  "passeport.prenomPlaceholder": { fr: "Écris ton prénom…", en: "Write your first name…", es: "Escribe tu nombre…" },
  "passeport.titreLabel": { fr: "Titre", en: "Title", es: "Título" },
  "passeport.enHerbe": { fr: "Explorateur en herbe", en: "Budding explorer", es: "Explorador en ciernes" },
  "passeport.progression": { fr: "{n} pays sur {total} explorés", en: "{n} of {total} countries explored", es: "{n} de {total} países explorados" },
  "passeport.prochain": {
    fr: { un: "Prochain titre : {titre} (encore 1 pays)", autres: "Prochain titre : {titre} (encore {n} pays)" },
    en: { un: "Next title: {titre} (1 more country)", autres: "Next title: {titre} ({n} more countries)" },
    es: { un: "Próximo título: {titre} (falta 1 país)", autres: "Próximo título: {titre} (faltan {n} países)" }
  },
  "passeport.delivre": { fr: "Délivré le {date}", en: "Issued on {date}", es: "Expedido el {date}" },
  "passeport.pageTampons": { fr: "Tampons des pays", en: "Country stamps", es: "Sellos de los países" },
  "passeport.pageTamponsNumero": { fr: "Tampons des pays ({n}/{total})", en: "Country stamps ({n}/{total})", es: "Sellos de los países ({n}/{total})" },
  "passeport.aucunTampon": {
    fr: "Aucun tampon pour l'instant… Lis une recette d'un pays jusqu'au bout pour obtenir ton premier tampon !",
    en: "No stamps yet… Read one of a country's recipes all the way through to get your first stamp!",
    es: "Aún no tienes sellos… ¡Lee una receta de un país hasta el final para conseguir tu primer sello!"
  },
  // ★ Le tampon doré : toutes les recettes d'un pays lues
  "passeport.menuComplet": { fr: "✦ Menu complet ✦", en: "✦ Full menu ✦", es: "✦ Menú completo ✦" },
  "passeport.menuAria": { fr: "Tampon doré Menu complet : {pays}, {date}", en: "Golden Full menu stamp: {pays}, {date}", es: "Sello dorado Menú completo: {pays}, {date}" },
  "passeport.encore": {
    fr: { un: "Encore 1 pays à découvrir…", autres: "Encore {n} pays à découvrir…" },
    en: { un: "1 more country to discover…", autres: "{n} more countries to discover…" },
    es: { un: "Falta 1 país por descubrir…", autres: "Faltan {n} países por descubrir…" }
  },
  "passeport.tous": { fr: "Tous les pays sont tamponnés. Chapeau !", en: "Every country is stamped. Hats off!", es: "Todos los países están sellados. ¡Enhorabuena!" },
  "passeport.tamponAria": { fr: "Tampon {pays}, {date}", en: "{pays} stamp, {date}", es: "Sello de {pays}, {date}" },
  "passeport.pageSpeciaux": { fr: "Tampons spéciaux", en: "Special stamps", es: "Sellos especiales" },
  "passeport.special": { fr: "Spécial", en: "Special", es: "Especial" },
  "passeport.specialAria": { fr: "Tampon spécial {nom}", en: "Special stamp: {nom}", es: "Sello especial: {nom}" },
  "passeport.obtenu": { fr: "Obtenu !", en: "Earned!", es: "¡Conseguido!" },
  "passeport.badge": {
    fr: { un: "1 nouveau tampon !", autres: "{n} nouveaux tampons !" },
    en: { un: "1 new stamp!", autres: "{n} new stamps!" },
    es: { un: "¡1 sello nuevo!", autres: "¡{n} sellos nuevos!" }
  },
  // Les titres à débloquer
  "titre.touriste": { fr: "Touriste curieux", en: "Curious tourist", es: "Turista curioso" },
  "titre.voyageur": { fr: "Voyageur gourmand", en: "Foodie traveller", es: "Viajero goloso" },
  "titre.explorateur": { fr: "Grand explorateur", en: "Great explorer", es: "Gran explorador" },
  "titre.legende": { fr: "Légende des saveurs", en: "Legend of flavours", es: "Leyenda de los sabores" },
  // Les tampons spéciaux
  "special.explorateur": { fr: "Explorateur intrépide", en: "Fearless explorer", es: "Explorador intrépido" },
  "special.explorateurIndice": { fr: "Atteins 1000 points à la course de l'explorateur", en: "Reach 1,000 points in the explorer's race", es: "Consigue 1000 puntos en la carrera del explorador" },
  "special.connaisseur": { fr: "Fin connaisseur", en: "True connoisseur", es: "Gran conocedor" },
  "special.connaisseurIndice": { fr: "Fais 5/5 au quiz du globe-trotter", en: "Score 5/5 in the globetrotter quiz", es: "Saca 5/5 en el quiz del trotamundos" },
  // Les notifications en haut de l'écran
  "notif.nouveauTampon": { fr: "Nouveau tampon : {pays} !", en: "New stamp: {pays}!", es: "¡Nuevo sello: {pays}!" },
  "notif.tamponAttend": { fr: "Il t'attend dans ton passeport.", en: "It's waiting for you in your passport.", es: "Te espera en tu pasaporte." },
  "notif.nouveauTitre": { fr: "Nouveau titre : {titre} !", en: "New title: {titre}!", es: "¡Nuevo título: {titre}!" },
  "notif.menuComplet": { fr: "Menu complet : {pays} !", en: "Full menu: {pays}!", es: "¡Menú completo: {pays}!" },
  "notif.felicitations": { fr: "Félicitations, explorateur·rice !", en: "Congratulations, explorer!", es: "¡Enhorabuena, explorador!" },
  "notif.nouveauDepart": { fr: "Nouveau départ !", en: "A fresh start!", es: "¡Nuevo comienzo!" },
  "notif.passeportNeuf": { fr: "Ton passeport est tout neuf.", en: "Your passport is brand new.", es: "Tu pasaporte está como nuevo." },
  "notif.tamponSpecialGagne": { fr: "Tampon spécial gagné !", en: "Special stamp earned!", es: "¡Sello especial conseguido!" },

  /* ---------------------- LE PERSONNAGE DU PASSEPORT ET DU JEU ---------------------- */
  "explo.titre": { fr: "Mon explorateur", en: "My explorer", es: "Mi explorador" },
  "explo.portrait": { fr: "Portrait de ton explorateur", en: "Portrait of your explorer", es: "Retrato de tu explorador" },
  "explo.chapeau": { fr: "Chapeau", en: "Hat", es: "Sombrero" },
  "explo.couleurChapeau": { fr: "Sa couleur", en: "Hat colour", es: "Su color" },
  "explo.couleurSac": { fr: "Sac à dos", en: "Backpack", es: "Mochila" },
  "explo.peau": { fr: "Peau", en: "Skin", es: "Piel" },
  "explo.accessoire": { fr: "Accessoire", en: "Accessory", es: "Accesorio" },
  "explo.precedent": { fr: "{nom} : choix précédent", en: "{nom}: previous choice", es: "{nom}: opción anterior" },
  "explo.suivant": { fr: "{nom} : choix suivant", en: "{nom}: next choice", es: "{nom}: opción siguiente" },
  "explo.teinte": { fr: "teinte {n}", en: "shade {n}", es: "tono {n}" },
  "explo.chapeau.explorateur": { fr: "Explorateur", en: "Explorer", es: "Explorador" },
  "explo.chapeau.beret": { fr: "Béret", en: "Beret", es: "Boina" },
  "explo.chapeau.bob": { fr: "Bob", en: "Bucket hat", es: "Gorro pescador" },
  "explo.chapeau.casquette": { fr: "Casquette", en: "Cap", es: "Gorra" },
  "explo.accessoire.aucun": { fr: "Aucun", en: "None", es: "Ninguno" },
  "explo.accessoire.echarpe": { fr: "Écharpe", en: "Scarf", es: "Bufanda" },
  "explo.accessoire.lunettes": { fr: "Lunettes", en: "Glasses", es: "Gafas" },
  "explo.accessoire.appareil": { fr: "Appareil photo", en: "Camera", es: "Cámara" },
  "explo.couleur.olive": { fr: "olive", en: "olive", es: "oliva" },
  "explo.couleur.terracotta": { fr: "terracotta", en: "terracotta", es: "terracota" },
  "explo.couleur.bleu": { fr: "bleu", en: "blue", es: "azul" },
  "explo.couleur.jaune": { fr: "jaune", en: "yellow", es: "amarillo" },
  "explo.couleur.rose": { fr: "rose", en: "pink", es: "rosa" },
  "explo.couleur.nuit": { fr: "bleu nuit", en: "midnight blue", es: "azul noche" },

  /* ---------------------- LE MINI-JEU ---------------------- */
  "jeu.compagnie": { fr: "Compagnie des Chemins de Fer Gourmands", en: "Gourmet Railway Company", es: "Compañía de Ferrocarriles Gourmet" },
  "jeu.titre": { fr: "La course de l'explorateur", en: "The explorer's race", es: "La carrera del explorador" },
  "jeu.infos": { fr: "Billet n° 0042 · Aller simple · Classe aventure", en: "Ticket no. 0042 · One way · Adventure class", es: "Billete n.º 0042 · Solo ida · Clase aventura" },
  "jeu.score": { fr: "Score", en: "Score", es: "Puntos" },
  "jeu.record": { fr: "Record", en: "Best", es: "Récord" },
  "jeu.canvas": { fr: "Jeu : la course de l'explorateur", en: "Game: the explorer's race", es: "Juego: la carrera del explorador" },
  "jeu.departTitre": { fr: "Appuie pour partir à l'aventure !", en: "Press to set off on an adventure!", es: "¡Pulsa para salir de aventura!" },
  "jeu.departAide": {
    fr: "Espace ou ↑ : sauter · ↓ : se baisser<br>Téléphone : touche pour sauter, glisse vers le bas pour te baisser",
    en: "Space or ↑: jump · ↓: duck<br>Phone: tap to jump, swipe down to duck",
    es: "Espacio o ↑: saltar · ↓: agacharse<br>Móvil: toca para saltar, desliza hacia abajo para agacharte"
  },
  "jeu.pause": { fr: "Pause…", en: "Paused…", es: "Pausa…" },
  "jeu.pauseAide": { fr: "Appuie pour reprendre la route", en: "Press to get back on the road", es: "Pulsa para seguir el camino" },
  "jeu.fin": { fr: "Fin du voyage !", en: "End of the journey!", es: "¡Fin del viaje!" },
  "jeu.scoreFinal": { fr: "Score :", en: "Score:", es: "Puntos:" },
  "jeu.nouveauRecord": { fr: "✦ Nouveau record ! ✦", en: "✦ New best score! ✦", es: "✦ ¡Nuevo récord! ✦" },
  "jeu.rejouer": { fr: "↻ Rejouer", en: "↻ Play again", es: "↻ Volver a jugar" },
  "jeu.sauter": { fr: "⤒ Sauter", en: "⤒ Jump", es: "⤒ Saltar" },
  "jeu.baisser": { fr: "⤓ Se baisser", en: "⤓ Duck", es: "⤓ Agacharse" },
  "jeu.bas": {
    fr: "Ramasse tomates, olives, piments et citrons : +50 points ! À 1000 points, un tampon spécial t'attend…",
    en: "Pick up tomatoes, olives, chillies and lemons: +50 points! At 1,000 points, a special stamp awaits you…",
    es: "Recoge tomates, aceitunas, guindillas y limones: ¡+50 puntos! A los 1000 puntos te espera un sello especial…"
  },
  "jeu.decor.1": { fr: "Îles grecques", en: "Greek islands", es: "Islas griegas" },
  "jeu.decor.2": { fr: "Désert", en: "Desert", es: "Desierto" },
  "jeu.decor.3": { fr: "Montagnes", en: "Mountains", es: "Montañas" },
  "jeu.decor.4": { fr: "Ville asiatique", en: "Asian city", es: "Ciudad asiática" },

  /* ---------------------- RECETTE DU MOIS + MENU ---------------------- */
  "chef.titre": { fr: "À la table du chef…", en: "At the chef's table…", es: "En la mesa del chef…" },
  "chef.recetteDuMois": { fr: "La recette du mois", en: "Recipe of the month", es: "La receta del mes" },
  "chef.recetteDuJour": { fr: "La recette du jour", en: "Recipe of the day", es: "La receta del día" },
  "chef.bonsBaisers": { fr: "Bons baisers de", en: "Greetings from", es: "Recuerdos desde" },
  "chef.ouvrir": { fr: "Ouvrir le carnet →", en: "Open the notebook →", es: "Abrir el cuaderno →" },
  "chef.adresse": {
    fr: "À toi,<br>explorateur·rice gourmand·e,<br>quelque part sur la carte",
    en: "To you,<br>hungry explorer,<br>somewhere on the map",
    es: "Para ti,<br>explorador goloso,<br>en algún lugar del mapa"
  },
  "chef.retourner": { fr: "↻ Retourner la carte", en: "↻ Turn the postcard over", es: "↻ Dar la vuelta a la postal" },
  "menu.titre": { fr: "Menu du tour du monde", en: "Round-the-world menu", es: "Menú de la vuelta al mundo" },
  "menu.attente": { fr: "Le chef attend ta commande…", en: "The chef is waiting for your order…", es: "El chef espera tu pedido…" },
  "menu.composer": { fr: "Composer mon menu", en: "Create my menu", es: "Crear mi menú" },
  "menu.autre": { fr: "Un autre menu !", en: "Another menu!", es: "¡Otro menú!" },
  "menu.entree": { fr: "Entrée", en: "Starter", es: "Entrante" },
  "menu.plat": { fr: "Plat", en: "Main course", es: "Plato principal" },
  "menu.dessert": { fr: "Dessert", en: "Dessert", es: "Postre" },
  "menu.manque.entree": { fr: "Le chef cherche encore une entrée…", en: "The chef is still looking for a starter…", es: "El chef aún busca un entrante…" },
  "menu.manque.plat": { fr: "Le chef cherche encore un plat…", en: "The chef is still looking for a main course…", es: "El chef aún busca un plato principal…" },
  "menu.manque.dessert": { fr: "Le chef cherche encore un dessert…", en: "The chef is still looking for a dessert…", es: "El chef aún busca un postre…" },
  "menu.autrePays.entree": { fr: "Le chef cherche encore une entrée d'un autre pays…", en: "The chef is still looking for a starter from another country…", es: "El chef aún busca un entrante de otro país…" },
  "menu.autrePays.plat": { fr: "Le chef cherche encore un plat d'un autre pays…", en: "The chef is still looking for a main course from another country…", es: "El chef aún busca un plato principal de otro país…" },
  "menu.autrePays.dessert": { fr: "Le chef cherche encore un dessert d'un autre pays…", en: "The chef is still looking for a dessert from another country…", es: "El chef aún busca un postre de otro país…" },
  "menu.proposer": { fr: "Propose le tien dans la boîte aux lettres ↓", en: "Send yours through the letterbox ↓", es: "Propón el tuyo en el buzón ↓" },
  "menu.platAria": { fr: "{plat} ({pays}) : ouvrir le carnet", en: "{plat} ({pays}): open the notebook", es: "{plat} ({pays}): abrir el cuaderno" },

  /* ---------------------- LE MUR DES ÉTUDIANTS ---------------------- */
  "mur.titre": { fr: "Ils ont partagé leur recette", en: "They shared their recipe", es: "Compartieron su receta" },
  "mur.intro": {
    fr: "Passe sur une photo pour la retourner, clique pour ouvrir son carnet.",
    en: "Hover over a photo to turn it over, click to open its notebook.",
    es: "Pasa el ratón por una foto para darle la vuelta y haz clic para abrir su cuaderno."
  },
  "mur.introTactile": {
    fr: "Touche une photo pour la retourner, puis touche-la encore pour ouvrir son carnet.",
    en: "Tap a photo to turn it over, then tap it again to open its notebook.",
    es: "Toca una foto para darle la vuelta y vuelve a tocarla para abrir su cuaderno."
  },
  "mur.glisser": { fr: "← fais glisser les photos →", en: "← swipe through the photos →", es: "← desliza las fotos →" },
  "mur.ouvrir": { fr: "Ouvrir le carnet →", en: "Open the notebook →", es: "Abrir el cuaderno →" },
  "mur.aria": { fr: "{etudiant}, {pays} : ouvrir le carnet « {plat} »", en: "{etudiant}, {pays}: open the “{plat}” notebook", es: "{etudiant}, {pays}: abrir el cuaderno «{plat}»" },

  /* ---------------------- PRÉPARE TA VALISE ---------------------- */
  "valise.titre": { fr: "Prépare ta valise", en: "Pack your suitcase", es: "Prepara tu maleta" },
  "valise.intro": {
    fr: "Glisse des ingrédients dans la valise (ou clique dessus), puis ferme-la : on t'emmène vers la recette qui leur ressemble le plus !",
    en: "Drag ingredients into the suitcase (or click on them), then close it: we'll take you to the recipe that matches them best!",
    es: "Arrastra ingredientes a la maleta (o haz clic en ellos) y ciérrala: ¡te llevamos a la receta que más se les parezca!"
  },
  "valise.etagere": { fr: "L'étagère du marché", en: "The market shelf", es: "La estantería del mercado" },
  "valise.dedans": { fr: "Glisse tes ingrédients ici ↓", en: "Drop your ingredients here ↓", es: "Deja tus ingredientes aquí ↓" },
  "valise.autocollant.athenes": { fr: "✈ Athènes", en: "✈ Athens", es: "✈ Atenas" },
  "valise.autocollant.hotel": { fr: "Grand Hôtel<br>Roma", en: "Grand Hotel<br>Roma", es: "Gran Hotel<br>Roma" },
  "valise.autocollant.tokyo": { fr: "Tokyo", en: "Tokyo", es: "Tokio" },
  "valise.autocollant.seville": { fr: "Séville", en: "Seville", es: "Sevilla" },
  "valise.autocollant.bonVoyage": { fr: "Bon<br>voyage !", en: "Bon<br>voyage!", es: "¡Buen<br>viaje!" },
  "valise.contenu": { fr: "Contenu de la valise", en: "Suitcase contents", es: "Contenido de la maleta" },
  "valise.compteur": { fr: "{n} / {max} ingrédients", en: "{n} / {max} ingredients", es: "{n} / {max} ingredientes" },
  "valise.partir": { fr: "Fermer la valise et partir !", en: "Close the suitcase and go!", es: "¡Cerrar la maleta y salir!" },
  "valise.rouvrir": { fr: "Rouvrir la valise", en: "Reopen the suitcase", es: "Volver a abrir la maleta" },
  "valise.vider": { fr: "Vider la valise", en: "Empty the suitcase", es: "Vaciar la maleta" },
  "valise.vide": { fr: "Ta valise est vide…", en: "Your suitcase is empty…", es: "Tu maleta está vacía…" },
  "valise.pleine": { fr: "La valise est pleine ! Enlève un ingrédient d'abord.", en: "The suitcase is full! Take an ingredient out first.", es: "¡La maleta está llena! Quita un ingrediente primero." },
  "valise.videAlerte": { fr: "Ta valise est vide ! Ajoute au moins un ingrédient.", en: "Your suitcase is empty! Add at least one ingredient.", es: "¡Tu maleta está vacía! Añade al menos un ingrediente." },
  "valise.retirerTitre": { fr: "{nom} (cliquer pour l'enlever)", en: "{nom} (click to remove it)", es: "{nom} (haz clic para quitarlo)" },
  "valise.retirerAria": { fr: "Enlever {nom} de la valise", en: "Remove {nom} from the suitcase", es: "Quitar {nom} de la maleta" },
  "valise.inconnueTitre": { fr: "Destination inconnue…", en: "Unknown destination…", es: "Destino desconocido…" },
  "valise.inconnueTexte": {
    fr: "Aucune recette ne ressemble à ta valise pour l'instant. Essaie d'autres ingrédients !",
    en: "No recipe matches your suitcase yet. Try other ingredients!",
    es: "Ninguna receta se parece a tu maleta por ahora. ¡Prueba otros ingredientes!"
  },
  "valise.destination": { fr: "Destination", en: "Destination", es: "Destino" },
  "valise.communs": {
    fr: { un: "1 ingrédient de ta valise : {liste}", autres: "{n} ingrédients de ta valise : {liste}" },
    en: { un: "1 ingredient from your suitcase: {liste}", autres: "{n} ingredients from your suitcase: {liste}" },
    es: { un: "1 ingrediente de tu maleta: {liste}", autres: "{n} ingredientes de tu maleta: {liste}" }
  },
  "valise.ouvrirCarnet": { fr: "Ouvrir son carnet →", en: "Open its notebook →", es: "Abrir su cuaderno →" },
  // Les ingrédients de l'étagère (la clé reste en français : elle sert à trouver la recette)
  "ingredient.tomate": { fr: "tomate", en: "tomato", es: "tomate" },
  "ingredient.feta": { fr: "feta", en: "feta", es: "feta" },
  "ingredient.fromage": { fr: "fromage", en: "cheese", es: "queso" },
  "ingredient.riz": { fr: "riz", en: "rice", es: "arroz" },
  "ingredient.farine": { fr: "farine", en: "flour", es: "harina" },
  "ingredient.pâtes": { fr: "pâtes", en: "pasta", es: "pasta" },
  "ingredient.citron": { fr: "citron", en: "lemon", es: "limón" },
  "ingredient.olive": { fr: "olive", en: "olive", es: "aceituna" },
  "ingredient.piment": { fr: "piment", en: "chilli", es: "guindilla" },
  "ingredient.poisson": { fr: "poisson", en: "fish", es: "pescado" },
  "ingredient.œuf": { fr: "œuf", en: "egg", es: "huevo" },
  "ingredient.poulet": { fr: "poulet", en: "chicken", es: "pollo" },
  "ingredient.viande": { fr: "viande", en: "meat", es: "carne" },
  "ingredient.pois chiches": { fr: "pois chiches", en: "chickpeas", es: "garbanzos" },
  "ingredient.haricots rouges": { fr: "haricots rouges", en: "red beans", es: "judías rojas" },
  "ingredient.chocolat": { fr: "chocolat", en: "chocolate", es: "chocolate" },
  "ingredient.aubergine": { fr: "aubergine", en: "aubergine", es: "berenjena" },
  "ingredient.pomme de terre": { fr: "pomme de terre", en: "potato", es: "patata" },
  "ingredient.oignon": { fr: "oignon", en: "onion", es: "cebolla" },
  "ingredient.miel": { fr: "miel", en: "honey", es: "miel" },
  "ingredient.lait": { fr: "lait", en: "milk", es: "leche" },
  "ingredient.basilic": { fr: "basilic", en: "basil", es: "albahaca" },

  /* ---------------------- LE QUIZ ---------------------- */
  "quiz.titre": { fr: "Le quiz du globe-trotter", en: "The globetrotter quiz", es: "El quiz del trotamundos" },
  "quiz.ecole": { fr: "École des voyageurs gourmands", en: "School of foodie travellers", es: "Escuela de viajeros golosos" },
  "quiz.nom": { fr: "Nom :", en: "Name:", es: "Nombre:" },
  "quiz.examen": { fr: "Examen du globe-trotter", en: "Globetrotter exam", es: "Examen del trotamundos" },
  "quiz.consigne": {
    fr: "Réponds aux questions. Pas de triche : la carte te regarde !",
    en: "Answer the questions. No cheating: the map is watching you!",
    es: "Responde a las preguntas. Sin trampas: ¡el mapa te está mirando!"
  },
  "quiz.commencer": { fr: "Commencer l'examen", en: "Start the exam", es: "Empezar el examen" },
  "quiz.question.pays": { fr: "De quel pays vient ce plat : « {plat} » ?", en: "Which country does this dish come from: “{plat}”?", es: "¿De qué país viene este plato: «{plat}»?" },
  "quiz.question.bonjour": { fr: "Dans quel pays dit-on « {bonjour} »{prononciation} pour dire bonjour ?", en: "In which country do people say “{bonjour}”{prononciation} to say hello?", es: "¿En qué país se dice «{bonjour}»{prononciation} para saludar?" },
  "quiz.question.funfact": { fr: "Le savais-tu ? « {fait} » De quel pays parle-t-on ?", en: "Did you know? “{fait}” Which country is this about?", es: "¿Sabías que…? «{fait}» ¿De qué país hablamos?" },
  "quiz.question.ville": { fr: "{etudiant} a grandi à {ville}. Dans quel pays se trouve cette ville ?", en: "{etudiant} grew up in {ville}. Which country is this town in?", es: "{etudiant} creció en {ville}. ¿En qué país está esta ciudad?" },
  "quiz.question.occasion": { fr: "Quand mange-t-on « {plat} » ({pays}) ?", en: "When do people eat “{plat}” ({pays})?", es: "¿Cuándo se come «{plat}» ({pays})?" },
  "quiz.question.categorie": { fr: "« {plat} » ({pays}), c'est plutôt…", en: "“{plat}” ({pays}) is rather…", es: "«{plat}» ({pays}) es más bien…" },
  "quiz.choix.entree": { fr: "Une entrée", en: "A starter", es: "Un entrante" },
  "quiz.choix.plat": { fr: "Un plat", en: "A main course", es: "Un plato principal" },
  "quiz.choix.dessert": { fr: "Un dessert", en: "A dessert", es: "Un postre" },
  "quiz.pasAssez": {
    fr: "Il n'y a pas encore assez de recettes pour faire un quiz… reviens bientôt !",
    en: "There aren't enough recipes for a quiz yet… come back soon!",
    es: "Todavía no hay suficientes recetas para hacer un quiz… ¡vuelve pronto!"
  },
  "quiz.numero": { fr: "Question {n} / {total}", en: "Question {n} / {total}", es: "Pregunta {n} / {total}" },
  "quiz.bravo": { fr: "Bravo !", en: "Well done!", es: "¡Bravo!" },
  "quiz.rate": { fr: "Raté ! La bonne réponse était : {reponse}", en: "Missed! The right answer was: {reponse}", es: "¡Fallaste! La respuesta correcta era: {reponse}" },
  "quiz.voirNote": { fr: "Voir ma note →", en: "See my mark →", es: "Ver mi nota →" },
  "quiz.suivante": { fr: "Question suivante →", en: "Next question →", es: "Siguiente pregunta →" },
  "quiz.commentaire.parfait": {
    fr: "Sans faute ! Un·e vrai·e fin·e connaisseur·se des saveurs du monde.",
    en: "Not a single mistake! A true connoisseur of the world's flavours.",
    es: "¡Sin fallos! Todo un experto en los sabores del mundo."
  },
  "quiz.commentaire.excellent": { fr: "Excellent ! Il ne te manque presque rien.", en: "Excellent! You're nearly there.", es: "¡Excelente! Ya casi lo tienes." },
  "quiz.commentaire.pasMal": { fr: "Pas mal du tout ! Encore un petit voyage et ce sera parfait.", en: "Not bad at all! One more little trip and it'll be perfect.", es: "¡Nada mal! Un viajecito más y será perfecto." },
  "quiz.commentaire.progres": { fr: "Tu progresses… explore encore quelques carnets !", en: "You're getting there… explore a few more notebooks!", es: "Vas mejorando… ¡explora algunos cuadernos más!" },
  "quiz.commentaire.monde": { fr: "Le monde est grand ! Lis quelques carnets et reviens tenter ta chance.", en: "The world is big! Read a few notebooks and come back to try again.", es: "¡El mundo es grande! Lee algunos cuadernos y vuelve a intentarlo." },
  "quiz.tamponSpecial": { fr: "❦ Spécial ❦", en: "❦ Special ❦", es: "❦ Especial ❦" },
  "quiz.tamponGagne": { fr: "Tampon spécial gagné ! Il t'attend dans ton passeport.", en: "Special stamp earned! It's waiting for you in your passport.", es: "¡Sello especial conseguido! Te espera en tu pasaporte." },
  "quiz.tamponDeja": { fr: "Tu avais déjà ce tampon : bravo encore !", en: "You already had this stamp: well done again!", es: "Ya tenías este sello: ¡bravo otra vez!" },
  "quiz.ilFaut5": {
    fr: "Il faut 5 questions pour décrocher le tampon spécial : reviens quand il y aura plus de recettes !",
    en: "You need 5 questions to win the special stamp: come back when there are more recipes!",
    es: "Hacen falta 5 preguntas para conseguir el sello especial: ¡vuelve cuando haya más recetas!"
  },
  "quiz.nouvellePartie": { fr: "Nouvelle partie", en: "New game", es: "Nueva partida" },

  /* ---------------------- LE GUIDE PAPIER ---------------------- */
  /* ---------------------- LE PROJET ---------------------- */
  "projet.titre": { fr: "Le projet", en: "The project", es: "El proyecto" },
  "projet.texte1": {
    fr: "Nous sommes quatre étudiantes en troisième année de communication à l'université d'Avignon. Pour l'un de nos cours, nous avons eu envie de faire voyager autrement : par le goût, les recettes et le partage.",
    en: "We are four third-year communication students at the University of Avignon. For one of our courses, we wanted to take people travelling in a different way: through flavours, recipes and sharing.",
    es: "Somos cuatro estudiantes de tercer año de Comunicación en la Universidad de Aviñón. Para una de nuestras asignaturas, quisimos hacer viajar de otra manera: a través del sabor, las recetas y el placer de compartir."
  },
  "projet.texte2": {
    fr: "Nous avons créé un guide papier, à feuilleter et à garder près des fourneaux. Mais nous rêvions aussi d'un lieu vivant, où l'on ne se contente pas de lire : c'est comme ça qu'est né ce site.",
    en: "We created a paper guide to leaf through and keep close to the stove. But we also dreamed of a lively place where you can do more than just read: that's how this website was born.",
    es: "Creamos una guía en papel para hojear y tener siempre cerca de los fogones. Pero también soñábamos con un lugar vivo, donde no solo se viene a leer: así nació este sitio."
  },
  "projet.texte3": {
    fr: "Ici, tout le monde a sa place à table. Tu peux déposer ta propre recette dans la boîte aux lettres, et retrouver sur le mur celles et ceux qui ont déjà partagé la leur. Parce qu'une recette est toujours meilleure quand on la partage !",
    en: "Here, there's a seat at the table for everyone. You can drop your own recipe in the letterbox, and meet the people who have already shared theirs on the wall. Because a recipe always tastes better when it's shared!",
    es: "Aquí hay sitio en la mesa para todo el mundo. Puedes dejar tu propia receta en el buzón y descubrir en el muro a quienes ya han compartido la suya. ¡Porque una receta siempre sabe mejor cuando se comparte!"
  },

  "guide.petit": { fr: "Guide papier", en: "Paper guide", es: "Guía en papel" },
  "guide.recettesErasmus": { fr: "Recettes Erasmus", en: "Erasmus recipes", es: "Recetas Erasmus" },
  "guide.image": {
    fr: "Couverture du guide papier « Le Carnet des Saveurs du Monde »",
    en: "Cover of the paper guide “Le Carnet des Saveurs du Monde”",
    es: "Portada de la guía en papel «Le Carnet des Saveurs du Monde»"
  },
  "guide.surtitre": { fr: "Le guide papier", en: "The paper guide", es: "La guía en papel" },
  "guide.titre": { fr: "Tu nous lis aussi sur papier ?", en: "Do you read us on paper too?", es: "¿Nos lees también en papel?" },
  "guide.texte1": {
    fr: "Ce site accompagne notre guide <em>Le Carnet des Saveurs du Monde</em> : des recettes traditionnelles confiées par des étudiant·es Erasmus, avec les petites histoires qui vont avec, les fêtes où on les cuisine et leurs meilleurs conseils de voyage.",
    en: "This website goes with our guide <em>Le Carnet des Saveurs du Monde</em> (The World Flavours Notebook): traditional recipes shared by Erasmus students, with the little stories behind them, the celebrations when they're cooked and their best travel tips.",
    es: "Esta web acompaña a nuestra guía <em>Le Carnet des Saveurs du Monde</em> (El Cuaderno de Sabores del Mundo): recetas tradicionales compartidas por estudiantes Erasmus, con las pequeñas historias que las acompañan, las fiestas en las que se cocinan y sus mejores consejos de viaje."
  },
  "guide.texte2": {
    fr: "Le guide se feuillette à table ; le site, lui, continue le voyage : une carte à explorer, des carnets à lire, des tampons à collectionner… et une boîte aux lettres pour ajouter ta propre recette !",
    en: "You leaf through the guide at the table; the website keeps the journey going: a map to explore, notebooks to read, stamps to collect… and a letterbox to add your own recipe!",
    es: "La guía se hojea en la mesa; la web, en cambio, continúa el viaje: un mapa que explorar, cuadernos que leer, sellos que coleccionar… ¡y un buzón para añadir tu propia receta!"
  },
  "guide.signature": { fr: "— L'équipe du Carnet des Saveurs", en: "— The Carnet des Saveurs team", es: "— El equipo del Carnet des Saveurs" },

  /* ---------------------- LA BOÎTE AUX LETTRES ---------------------- */
  "lettre.titre": { fr: "La boîte aux lettres", en: "The letterbox", es: "El buzón" },
  "lettre.intro": {
    fr: "Toi aussi, tu as une recette de ton pays ? Écris-nous une lettre, on l'ajoutera à la carte !",
    en: "Do you have a recipe from your country too? Write us a letter and we'll add it to the map!",
    es: "¿Tú también tienes una receta de tu país? ¡Escríbenos una carta y la añadiremos al mapa!"
  },
  "lettre.boiteTexte": { fr: "LETTRES", en: "LETTERS", es: "CARTAS" },
  "lettre.boiteRecettes": { fr: "& recettes", en: "& recipes", es: "y recetas" },
  "lettre.cliquer": { fr: "Clique pour écrire ta lettre", en: "Click to write your letter", es: "Haz clic para escribir tu carta" },
  "lettre.envoyeeTitre": { fr: "Ta recette est bien arrivée !", en: "Your recipe has arrived!", es: "¡Tu receta ha llegado!" },
  "lettre.envoyeeTexte": { fr: "Elle apparaîtra bientôt sur la carte. Merci, explorateur·rice ✦", en: "It will soon appear on the map. Thank you, explorer ✦", es: "Pronto aparecerá en el mapa. Gracias, explorador ✦" },
  "lettre.nouvelle": { fr: "✎ Écrire une autre recette", en: "✎ Write another recipe", es: "✎ Escribir otra receta" },
  "lettre.timbre": { fr: "✦<br>Poste<br>gourmande", en: "✦<br>Gourmet<br>post", es: "✦<br>Correo<br>gourmet" },
  "lettre.date": { fr: "Le {date}", en: "{date}", es: "{date}" },
  "lettre.salutation": { fr: "Chère équipe du Carnet des Saveurs,", en: "Dear Carnet des Saveurs team,", es: "Querido equipo del Carnet des Saveurs:" },
  "lettre.jeMappelle": { fr: "Je m'appelle", en: "My name is", es: "Me llamo" },
  "lettre.etJeViensDe": { fr: "et je viens de", en: "and I come from", es: "y vengo de" },
  "lettre.prenom": { fr: "ton prénom", en: "your first name", es: "tu nombre" },
  "lettre.prenomAria": { fr: "Ton prénom", en: "Your first name", es: "Tu nombre" },
  "lettre.prenomErreur": { fr: "Il manque ton prénom, tout en haut de la lettre !", en: "Your first name is missing, at the very top of the letter!", es: "¡Falta tu nombre, arriba del todo de la carta!" },
  "lettre.pays": { fr: "ton pays", en: "your country", es: "tu país" },
  "lettre.paysAria": { fr: "Ton pays", en: "Your country", es: "Tu país" },
  "lettre.paysErreur": { fr: "De quel pays vient ta recette ?", en: "Which country does your recipe come from?", es: "¿De qué país viene tu receta?" },
  "lettre.faireGouter": { fr: "Je voudrais vous faire goûter", en: "I'd love you to taste", es: "Me gustaría que probarais" },
  "lettre.plat": { fr: "le nom du plat", en: "the name of the dish", es: "el nombre del plato" },
  "lettre.platAria": { fr: "Le nom du plat", en: "The name of the dish", es: "El nombre del plato" },
  "lettre.platErreur": { fr: "Comment s'appelle ton plat ?", en: "What is your dish called?", es: "¿Cómo se llama tu plato?" },
  "lettre.cEst": { fr: "C'est…", en: "It's…", es: "Es…" },
  "lettre.categorieErreur": { fr: "Dis-nous si c'est une entrée, un plat ou un dessert.", en: "Tell us if it's a starter, a main course or a dessert.", es: "Dinos si es un entrante, un plato principal o un postre." },
  "lettre.uneEntree": { fr: "une entrée", en: "a starter", es: "un entrante" },
  "lettre.unPlat": { fr: "un plat", en: "a main course", es: "un plato principal" },
  "lettre.unDessert": { fr: "un dessert", en: "a dessert", es: "un postre" },
  "lettre.plutot": { fr: "Plutôt…", en: "Rather…", es: "Más bien…" },
  "lettre.goutErreur": { fr: "C'est plutôt sucré ou salé ?", en: "Is it sweet or savoury?", es: "¿Es más bien dulce o salado?" },
  "lettre.sucre": { fr: "sucré", en: "sweet", es: "dulce" },
  "lettre.sale": { fr: "salé", en: "savoury", es: "salado" },
  "lettre.vegetarien": { fr: "C'est un plat végétarien", en: "It's a vegetarian dish", es: "Es un plato vegetariano" },
  "lettre.ingredients": { fr: "Les ingrédients (avec les quantités, et pour combien de personnes)", en: "The ingredients (with quantities, and for how many people)", es: "Los ingredientes (con las cantidades y para cuántas personas)" },
  "lettre.ingredientsExemple": { fr: "Ex : 500 g de farine, 3 œufs, 1 pincée de sel… (pour 4 personnes)", en: "E.g. 500 g flour, 3 eggs, 1 pinch of salt… (for 4 people)", es: "Ej.: 500 g de harina, 3 huevos, 1 pizca de sal… (para 4 personas)" },
  "lettre.ingredientsErreur": { fr: "Il manque la liste des ingrédients !", en: "The list of ingredients is missing!", es: "¡Falta la lista de ingredientes!" },
  "lettre.etapes": { fr: "Les étapes de la recette", en: "The steps of the recipe", es: "Los pasos de la receta" },
  "lettre.etapesErreur": { fr: "Il manque les étapes : comment est-ce qu'on le prépare ?", en: "The steps are missing: how do you make it?", es: "Faltan los pasos: ¿cómo se prepara?" },
  "lettre.occasion": { fr: "Quand le mange-t-on ?", en: "When do people eat it?", es: "¿Cuándo se come?" },
  "lettre.occasionExemple": { fr: "Pour les fêtes, le dimanche en famille, au goûter…", en: "At celebrations, on Sundays with the family, as an afternoon snack…", es: "En las fiestas, el domingo en familia, en la merienda…" },
  "lettre.funFact": { fr: "Un fun fact sur ce plat ou ton pays", en: "A fun fact about this dish or your country", es: "Una curiosidad sobre este plato o tu país" },
  "lettre.funFactExemple": { fr: "Le savais-tu ?…", en: "Did you know?…", es: "¿Sabías que…?" },
  "lettre.conseils": { fr: "Tes 3 conseils pour voyager dans ton pays", en: "Your 3 tips for travelling in your country", es: "Tus 3 consejos para viajar por tu país" },
  "lettre.conseil1": { fr: "Conseil numéro 1", en: "Tip number 1", es: "Consejo número 1" },
  "lettre.conseil2": { fr: "Conseil numéro 2", en: "Tip number 2", es: "Consejo número 2" },
  "lettre.conseil3": { fr: "Conseil numéro 3", en: "Tip number 3", es: "Consejo número 3" },
  "lettre.email": { fr: "Ton e-mail (facultatif, pour te prévenir quand ta recette sera en ligne)", en: "Your e-mail (optional, so we can let you know when your recipe is online)", es: "Tu e-mail (opcional, para avisarte cuando tu receta esté en línea)" },
  "lettre.emailExemple": { fr: "toi@exemple.com", en: "you@example.com", es: "tu@ejemplo.com" },
  "lettre.publication": { fr: "J'accepte que ma recette soit publiée sur le site.", en: "I agree to my recipe being published on the website.", es: "Acepto que mi receta se publique en la web." },
  "lettre.publicationErreur": { fr: "Coche la petite case pour nous autoriser à publier ta recette.", en: "Tick the little box to allow us to publish your recipe.", es: "Marca la casilla para autorizarnos a publicar tu receta." },
  "lettre.signature": { fr: "Avec toute ma gourmandise,", en: "With all my foodie love,", es: "Con todo mi cariño goloso," },
  "lettre.envoyer": { fr: "Glisser dans la boîte", en: "Drop it in the letterbox", es: "Echar al buzón" },
  "lettre.facteur": { fr: "Le facteur arrive…", en: "The postman is coming…", es: "El cartero está llegando…" },
  "lettre.erreurEmail": {
    fr: "Ton adresse e-mail a l'air bizarre… vérifie-la (ou laisse la ligne vide).",
    en: "Your e-mail address looks odd… check it (or leave the line empty).",
    es: "Tu dirección de e-mail parece rara… revísala (o deja la línea vacía)."
  },
  "lettre.erreurFormspree": {
    fr: "La boîte aux lettres n'est pas encore reliée à la poste : il manque l'identifiant Formspree dans lettre.js.",
    en: "The letterbox isn't connected to the post office yet: the Formspree ID is missing in lettre.js.",
    es: "El buzón aún no está conectado con correos: falta el identificador de Formspree en lettre.js."
  },
  "lettre.erreurReseau": {
    fr: "Le facteur s'est perdu en chemin… Vérifie ta connexion internet et réessaie. Ta lettre n'a pas été effacée !",
    en: "The postman got lost on the way… Check your internet connection and try again. Your letter hasn't been erased!",
    es: "El cartero se ha perdido por el camino… Comprueba tu conexión a internet y vuelve a intentarlo. ¡Tu carta no se ha borrado!"
  },

  /* ---------------------- LE PIED DE PAGE ---------------------- */
  "pied.constellation": { fr: "Constellation du Navire gourmand", en: "The Gourmet Ship constellation", es: "Constelación del Navío goloso" },
  "pied.message": { fr: "Bon voyage, et bon appétit !", en: "Have a good trip, and enjoy your meal!", es: "¡Buen viaje y buen provecho!" },
  "pied.unProjetDe": { fr: "Un projet de", en: "A project by", es: "Un proyecto de" },
  "pied.noms": { fr: "Rinah, Selma, Youmna et Clara", en: "Rinah, Selma, Youmna and Clara", es: "Rinah, Selma, Youmna y Clara" },
  "pied.merci": {
    fr: "Merci à tous les étudiant·es Erasmus et aux personnes aux origines du monde qui nous ont confié leurs recettes, leurs souvenirs et leurs bonnes adresses ✦",
    en: "Thank you to all the Erasmus students and to the people with roots all over the world who shared their recipes, their memories and their favourite places with us ✦",
    es: "Gracias a todos los estudiantes Erasmus y a las personas con raíces de todo el mundo que nos confiaron sus recetas, sus recuerdos y sus mejores direcciones ✦"
  },
  "pied.petit": { fr: "Le Carnet des Saveurs du Monde", en: "The World Flavours Notebook", es: "El Cuaderno de Sabores del Mundo" },
  "pied.retourEnHaut": { fr: "Retour en haut", en: "Back to top", es: "Volver arriba" },

  /* ---------------------- LE SOMMAIRE ET LE SON ---------------------- */
  "nav.evitement": { fr: "Aller directement à la carte", en: "Skip to the map", es: "Ir directamente al mapa" },
  "nav.sommaire": { fr: "Sommaire du site", en: "Site menu", es: "Índice del sitio" },
  "nav.ouvrir": { fr: "Ouvrir le sommaire", en: "Open the menu", es: "Abrir el índice" },
  "nav.fermer": { fr: "Fermer le sommaire", en: "Close the menu", es: "Cerrar el índice" },
  "nav.carte": { fr: "La carte", en: "The map", es: "El mapa" },
  "nav.carteCourt": { fr: "Carte", en: "Map", es: "Mapa" },
  "nav.passeport": { fr: "Mon passeport", en: "My passport", es: "Mi pasaporte" },
  "nav.passeportCourt": { fr: "Passeport", en: "Passport", es: "Pasaporte" },
  "nav.jeu": { fr: "La course", en: "The race", es: "La carrera" },
  "nav.jeuCourt": { fr: "Jeu", en: "Game", es: "Juego" },
  "nav.chef": { fr: "Recette du mois", en: "Recipe of the month", es: "Receta del mes" },
  "nav.chefCourt": { fr: "Du mois", en: "Monthly", es: "Del mes" },
  "nav.mur": { fr: "Les étudiant·es", en: "The students", es: "Los estudiantes" },
  "nav.murCourt": { fr: "Mur", en: "Wall", es: "Muro" },
  "nav.valise": { fr: "Prépare ta valise", en: "Pack your suitcase", es: "Prepara tu maleta" },
  "nav.valiseCourt": { fr: "Valise", en: "Suitcase", es: "Maleta" },
  "nav.quiz": { fr: "Le quiz", en: "The quiz", es: "El quiz" },
  "nav.quizCourt": { fr: "Quiz", en: "Quiz", es: "Quiz" },
  "nav.projet": { fr: "Le projet", en: "The project", es: "El proyecto" },
  "nav.projetCourt": { fr: "Projet", en: "Project", es: "Proyecto" },
  "nav.guide": { fr: "Le guide papier", en: "The paper guide", es: "La guía en papel" },
  "nav.guideCourt": { fr: "Guide", en: "Guide", es: "Guía" },
  "nav.lettre": { fr: "Envoyer ma recette", en: "Send my recipe", es: "Enviar mi receta" },
  "nav.lettreCourt": { fr: "Lettre", en: "Letter", es: "Carta" },
  "son.couper": { fr: "Couper le son", en: "Mute the sound", es: "Silenciar el sonido" },
  "son.activer": { fr: "Activer le son (vagues et effets sonores)", en: "Turn the sound on (waves and sound effects)", es: "Activar el sonido (olas y efectos de sonido)" }
};
