/* =========================================================
   data/recettes.js — LES DONNÉES DU SITE
   Ici, aucune "programmation" : juste une liste de PAYS.
   Chaque pays est un bloc entre accolades { ... }, avec :
   - ses informations communes : code, pays, couleur, bonjour, conseils
   - une LISTE de recettes : recettes: [ { …recette 1… }, { …recette 2… } ]
   Les blocs (pays ou recettes) sont séparés par une VIRGULE.

   ✎ AJOUTER UNE RECETTE À UN PAYS QUI EXISTE DÉJÀ
     1. Trouve le pays (ex : « TURQUIE ») et sa liste « recettes: [ … ] ».
     2. Copie une recette entière, de son « { » à son « } ».
     3. Colle-la juste après la dernière recette du pays, en ajoutant une
        VIRGULE entre les deux « } , { ».
     4. Change les textes (dans les 3 langues). C'est tout : le carnet du pays
        affichera tout seul le sommaire et les marque-pages.

   ✎ AJOUTER UN NOUVEAU PAYS
     1. Copie un bloc pays entier (de la ligne de titre « --- NOM --- » jusqu'à
        son « } » final), et colle-le à la fin de la liste, après une VIRGULE.
     2. Change le code ISO numérique (3 chiffres, entre guillemets), le nom
        dans les 3 langues, la couleur, le « bonjour » et les 3 conseils.
     3. Garde une ou plusieurs recettes dans sa liste « recettes ».

   ★ LE SITE EST EN 3 LANGUES (français, anglais, espagnol)
   Chaque texte s'écrit dans les trois langues :
       pays: { fr: "Grèce", en: "Greece", es: "Grecia" },
   Pour les listes (étapes, fun facts, conseils), une liste par langue :
       etapes: { fr: [ "…", "…" ], en: [ "…", "…" ], es: [ "…", "…" ] },
   Si une langue manque, le site affiche le texte en français.
   Un texte vide "" veut dire « rien à afficher dans cette langue ».

   AU NIVEAU DU PAYS :
   - code           : code ISO numérique du pays (ex : "300" pour la Grèce)
   - pays           : le nom du pays (3 langues)
   - couleur        : terracotta, olive, jaune-soleil, bleu-egeen ou bougainvillier
   - bonjour        : le « bonjour » dans la langue du pays (ne se traduit pas)
   - bonjourPrononciation : comment le prononcer ("" si inutile)
   - conseils       : les 3 conseils de voyage (3 langues) : UNE page à la fin du carnet
   - illustration   : (pays à plusieurs recettes) le dessin de la couverture du carnet

   DANS CHAQUE RECETTE :
   - plat           : le nom ORIGINAL du plat, dans sa langue (ne se traduit pas)
                      (+ platTraduction : la petite traduction écrite dessous)
   - etudiant       : le prénom de la personne qui a donné la recette
                      ("" = personne : pas de « Recette de… » ni de polaroid sur le mur)
   - ville          : la ville ("" si pas précisée). Si c'est une région (Provence),
                      ajouter villeRegion: true (le quiz ne la prendra pas pour une ville)
     (ville peut s'écrire dans les 3 langues quand son nom change :
      { fr: "Thessalonique", en: "Thessaloniki", es: "Tesalónica" })
   - categorie      : entrée, plat ou dessert
   - gout           : sucré ou salé ; vegetarien : true (oui) ou false (non)
   - difficulte     : facile, moyen, intermédiaire ou difficile
                      (affichée avec 1, 2 ou 3 cuillères en bois)
   - personnes      : pour combien de personnes est prévue la recette
   - ingredients, etapes, occasions, funFacts (3 langues)
   - categorie, gout, difficulte, unite, motsCles : des "codes" en français
     (le site affiche leur traduction tout seul, grâce à data/traductions.js)

   Champs facultatifs (on peut les laisser vides "" ou les enlever) :
   - illustration   : le nom du dessin DU PLAT, dans illustrations.js (ex : "moussaka")
                      (sans illustration : un dessin générique selon la catégorie)
   - photoEtudiant  : photo DE L'ÉTUDIANT·E sur le mur (ex : "images/etudiants/javi.jpg")
   - phrasePerso    : petite phrase de l'étudiant·e (au dos de son polaroid)
   - phrase         : petite phrase au dos de la carte postale du mois
   - platTraduction : traduction du nom du plat, écrite en petit sous le nom original
   - temps          : temps de préparation (3 langues)
   - personnesAuDepart : nombre affiché à l'ouverture du carnet
                      (sinon c'est "personnes" ; les quantités s'ajustent toutes seules)

   INGRÉDIENTS : { quantite: 500, unite: "g", nom: { fr: …, en: …, es: … } }
   unite : g, ml, cl, l, c. à s., c. à c., pincée
   ou "" (rien) pour les choses qu'on compte (3 aubergines).
   quantite: null quand il n'y a pas de quantité (« sel et poivre »).
   Pour un petit titre dans la liste (« Pour la farce : »), on écrit :
       { titre: { fr: "Pour la farce", en: "For the filling", es: "Para el relleno" } }

   motsCles (pour « Prépare ta valise ») : des ingrédients simples,
   écrits EXACTEMENT comme sur l'étagère (en français). Liste possible :
   tomate, feta, fromage, riz, farine, pâtes, citron, olive, piment,
   poisson, œuf, poulet, viande, pois chiches, haricots rouges,
   chocolat, aubergine, pomme de terre, oignon, miel, lait, basilic
   ========================================================= */

/* ---------------------- LES AVATARS DES PERSONNES ----------------------
   Une ligne par personne : son avatar est le même partout sur le site.
   Le prénom doit être écrit EXACTEMENT comme dans « etudiant ».
   Une personne absente de cette liste a un avatar aux couleurs tirées au hasard.

   ✎ CHANGER UN AVATAR : change simplement un mot entre guillemets.
   - style          : fille ou garçon
   - peau           : claire, claire-moyenne, mate ou foncée
   - cheveux        : courts, longs, tresse ou queue de cheval
   - couleurCheveux : blonds, châtains, bruns, noirs, roux ou gris
   - vetements      : rose, jaune, bleu clair, terracotta, olive, bleu ou sépia
   ----------------------------------------------------------------------- */
const AVATARS = {
  "Sümeyye": { style: "fille",  peau: "claire",         cheveux: "longs",           couleurCheveux: "bruns",  vetements: "rose" },
  "Iselin":  { style: "fille",  peau: "claire",         cheveux: "tresse",          couleurCheveux: "blonds", vetements: "bleu clair" },
  "Yanti":   { style: "fille",  peau: "mate",           cheveux: "queue de cheval", couleurCheveux: "noirs",  vetements: "jaune" },
  "Javi":    { style: "garçon", peau: "claire-moyenne", cheveux: "courts",          couleurCheveux: "bruns",  vetements: "olive" },
  "Gilbert": { style: "garçon", peau: "claire",         cheveux: "courts",          couleurCheveux: "gris",   vetements: "bleu" }
};

const PAYS = [

  /* ---------------------- GRÈCE ---------------------- */
  {
    code: "300",                  // code ISO numérique du pays (3 chiffres, entre guillemets)
    pays: { fr: "Grèce", en: "Greece", es: "Grecia" },
    couleur: "terracotta",        // terracotta, olive, jaune-soleil, bleu-egeen ou bougainvillier
    bonjour: "Γειά σου\u202f!",
    bonjourPrononciation: "Yiá sou",
    conseils: {
      fr: [
        "Pars en mai, juin ou septembre : il fait beau, la mer est bonne et il y a moins de monde qu'en août.",
        "En été, réserve tes ferrys à l'avance, surtout pour les îles les plus connues.",
        "Dans beaucoup d'endroits, le papier toilette va dans la petite poubelle et pas dans les WC : les canalisations sont étroites."
      ],
      en: [
        "Go in May, June or September: the weather is lovely, the sea is warm and there are fewer people than in August.",
        "In summer, book your ferries in advance, especially for the best-known islands.",
        "In many places, toilet paper goes in the little bin, not down the toilet: the pipes are narrow."
      ],
      es: [
        "Ve en mayo, junio o septiembre: hace buen tiempo, el mar está agradable y hay menos gente que en agosto.",
        "En verano, reserva los ferris con antelación, sobre todo para las islas más conocidas.",
        "En muchos sitios, el papel higiénico va a la papelera y no al váter: las tuberías son estrechas."
      ]
    },

    // Les recettes de ce pays (une ou plusieurs, séparées par une virgule)
    recettes: [
      {
        plat: "Moussaka",             // le nom original du plat (il ne change pas)
        illustration: "moussaka",     // le nom de son dessin dans illustrations.js
        categorie: "plat",            // entrée, plat ou dessert
        gout: "salé",                 // sucré ou salé
        vegetarien: false,            // true = oui, false = non
        // L'étudiant·e (pour le carnet et le mur des étudiants)
        etudiant: "",
        ville: "",
        phrasePerso: "",
        photoEtudiant: "",            // ex : "images/etudiants/javi.jpg" (vide = petit avatar dessiné)
        // Pour « Prépare ta valise »
        motsCles: ["aubergine", "viande", "tomate", "oignon", "fromage", "lait", "œuf", "farine"],
        personnes: 6,                 // la recette est prévue pour combien de personnes
        ingredients: [
          { quantite: 3,    unite: "",        nom: { fr: "aubergines", en: "aubergines", es: "berenjenas" } },
          { quantite: 500,  unite: "g",       nom: { fr: "viande hachée (agneau ou bœuf)", en: "minced meat (lamb or beef)", es: "carne picada (de cordero o de ternera)" } },
          { quantite: 1,    unite: "",        nom: { fr: "oignon", en: "onion", es: "cebolla" } },
          { quantite: 2,    unite: "",        nom: { fr: "gousses d'ail", en: "garlic cloves", es: "dientes de ajo" } },
          { quantite: 400,  unite: "g",       nom: { fr: "tomates concassées", en: "chopped tomatoes", es: "tomate triturado" } },
          { quantite: 1,    unite: "c. à c.", nom: { fr: "cannelle", en: "cinnamon", es: "canela" } },
          { quantite: 4,    unite: "c. à s.", nom: { fr: "huile d'olive", en: "olive oil", es: "aceite de oliva" } },
          { quantite: 60,   unite: "g",       nom: { fr: "beurre", en: "butter", es: "mantequilla" } },
          { quantite: 60,   unite: "g",       nom: { fr: "farine", en: "flour", es: "harina" } },
          { quantite: 600,  unite: "ml",      nom: { fr: "lait", en: "milk", es: "leche" } },
          { quantite: 1,    unite: "",        nom: { fr: "œuf", en: "egg", es: "huevo" } },
          { quantite: 50,   unite: "g",       nom: { fr: "fromage râpé (kefalotyri ou parmesan)", en: "grated cheese (kefalotyri or Parmesan)", es: "queso rallado (kefalotyri o parmesano)" } },
          { quantite: null, unite: "",        nom: { fr: "sel, poivre et muscade", en: "salt, pepper and nutmeg", es: "sal, pimienta y nuez moscada" } }
        ],
        etapes: {
          fr: [
            "Coupe les aubergines en tranches d'1 cm, sale-les et laisse-les dégorger 30 minutes, puis essuie-les.",
            "Badigeonne-les d'huile d'olive et fais-les dorer au four (200 °C, 20 minutes).",
            "Fais revenir l'oignon et l'ail, ajoute la viande, puis les tomates et la cannelle. Laisse mijoter 20 minutes.",
            "Béchamel : fais fondre le beurre, ajoute la farine, puis le lait petit à petit en remuant. Hors du feu, ajoute l'œuf battu, la muscade et la moitié du fromage.",
            "Dans un plat : une couche d'aubergines, la viande, encore des aubergines, puis la béchamel. Parsème du reste de fromage.",
            "Enfourne 45 minutes à 180 °C et laisse reposer 15 minutes avant de couper."
          ],
          en: [
            "Cut the aubergines into 1 cm slices, salt them and leave them to drain for 30 minutes, then pat them dry.",
            "Brush them with olive oil and roast them until golden (200 °C, 20 minutes).",
            "Fry the onion and garlic, add the meat, then the tomatoes and cinnamon. Leave to simmer for 20 minutes.",
            "Béchamel: melt the butter, add the flour, then the milk little by little, stirring all the time. Off the heat, add the beaten egg, the nutmeg and half the cheese.",
            "In a baking dish: a layer of aubergines, the meat, more aubergines, then the béchamel. Sprinkle with the rest of the cheese.",
            "Bake for 45 minutes at 180 °C and leave to rest for 15 minutes before cutting."
          ],
          es: [
            "Corta las berenjenas en rodajas de 1 cm, sálalas y déjalas reposar 30 minutos para que suelten el agua; luego sécalas.",
            "Úntalas con aceite de oliva y dóralas en el horno (200 °C, 20 minutos).",
            "Sofríe la cebolla y el ajo, añade la carne y después el tomate y la canela. Deja cocer a fuego lento 20 minutos.",
            "Bechamel: derrite la mantequilla, añade la harina y luego la leche poco a poco sin dejar de remover. Fuera del fuego, añade el huevo batido, la nuez moscada y la mitad del queso.",
            "En una fuente: una capa de berenjenas, la carne, otra capa de berenjenas y la bechamel. Espolvorea el resto del queso.",
            "Hornea 45 minutos a 180 °C y deja reposar 15 minutos antes de cortar."
          ]
        },
        occasions: {
          fr: "Le repas du dimanche en famille, les fêtes et les grandes tablées : c'est un plat qu'on prépare en grande quantité pour le partager.",
          en: "Sunday family lunch, celebrations and big gatherings around the table: it's a dish you make in large quantities to share.",
          es: "La comida del domingo en familia, las fiestas y las grandes reuniones alrededor de la mesa: es un plato que se prepara en cantidad para compartir."
        },
        funFacts: {
          fr: [
            "La moussaka « moderne », avec sa couche de béchamel, a été popularisée dans les années 1920 par le chef grec Nikólaos Tselementés, inspiré par la cuisine française.",
            "En Grèce, on célèbre souvent plus sa fête (le jour du saint dont on porte le prénom) que son anniversaire !"
          ],
          en: [
            "The “modern” moussaka, with its layer of béchamel, was made popular in the 1920s by the Greek chef Nikólaos Tselementés, who was inspired by French cooking.",
            "In Greece, people often celebrate their name day (the feast of the saint they're named after) more than their birthday!"
          ],
          es: [
            "La musaka «moderna», con su capa de bechamel, la popularizó en los años 20 el chef griego Nikólaos Tselementés, inspirado por la cocina francesa.",
            "En Grecia, a menudo se celebra más el santo (el día del santo cuyo nombre llevas) que el cumpleaños."
          ]
        }
      }
    ]
  },

  /* ---------------------- ITALIE ---------------------- */
  {
    code: "380",
    pays: { fr: "Italie", en: "Italy", es: "Italia" },
    couleur: "olive",
    bonjour: "Ciao\u202f!",
    bonjourPrononciation: "",
    conseils: {
      fr: [
        "Bois ton café au comptoir (« al banco ») : c'est moins cher qu'assis en terrasse.",
        "Pense à valider ton billet de train régional avant de monter, sinon gare à l'amende.",
        "Le cappuccino se boit le matin ; après un repas, on commande plutôt un espresso."
      ],
      en: [
        "Drink your coffee standing at the bar (“al banco”): it's cheaper than sitting at a table outside.",
        "Remember to validate your regional train ticket before you get on, or you could get a fine.",
        "Cappuccino is a morning drink; after a meal, people usually order an espresso."
      ],
      es: [
        "Tómate el café en la barra («al banco»): es más barato que sentado en la terraza.",
        "Acuérdate de validar tu billete de tren regional antes de subir, o te pueden multar.",
        "El capuchino se toma por la mañana; después de comer, se pide más bien un espresso."
      ]
    },

    // Les recettes de ce pays (une ou plusieurs, séparées par une virgule)
    recettes: [
      {
        plat: "Pasta alla Norma",
        illustration: "pasta-alla-norma",
        platTraduction: { fr: "pâtes à la Norma", en: "pasta Norma-style", es: "pasta a la Norma" },
        categorie: "plat",
        gout: "salé",
        vegetarien: true,
        etudiant: "",
        ville: "",
        phrasePerso: "",
        photoEtudiant: "",
        motsCles: ["aubergine", "pâtes", "tomate", "fromage", "basilic"],
        personnes: 4,
        ingredients: [
          { quantite: 2,    unite: "",   nom: { fr: "aubergines", en: "aubergines", es: "berenjenas" } },
          { quantite: 350,  unite: "g",  nom: { fr: "pâtes courtes (maccheroni ou rigatoni)", en: "short pasta (maccheroni or rigatoni)", es: "pasta corta (macarrones o rigatoni)" } },
          { quantite: 700,  unite: "g",  nom: { fr: "coulis de tomate", en: "tomato passata", es: "salsa de tomate natural" } },
          { quantite: 2,    unite: "",   nom: { fr: "gousses d'ail", en: "garlic cloves", es: "dientes de ajo" } },
          { quantite: 1,    unite: "",   nom: { fr: "bouquet de basilic", en: "bunch of basil", es: "manojo de albahaca" } },
          { quantite: 80,   unite: "g",  nom: { fr: "ricotta salata", en: "ricotta salata", es: "ricotta salata" } },
          { quantite: 10,   unite: "cl", nom: { fr: "huile d'olive", en: "olive oil", es: "aceite de oliva" } },
          { quantite: null, unite: "",   nom: { fr: "sel", en: "salt", es: "sal" } }
        ],
        etapes: {
          fr: [
            "Coupe les aubergines en dés, sale-les et laisse-les dégorger 30 minutes.",
            "Fais-les frire dans l'huile d'olive jusqu'à ce qu'elles soient dorées, puis pose-les sur du papier absorbant.",
            "Fais revenir l'ail, ajoute le coulis de tomate et quelques feuilles de basilic. Laisse mijoter 15 minutes.",
            "Cuis les pâtes al dente et mélange-les avec la sauce et la moitié des aubergines.",
            "Sers avec le reste des aubergines, la ricotta salata râpée et du basilic frais."
          ],
          en: [
            "Dice the aubergines, salt them and leave them to drain for 30 minutes.",
            "Fry them in olive oil until golden, then put them on kitchen paper.",
            "Fry the garlic, add the tomato passata and a few basil leaves. Leave to simmer for 15 minutes.",
            "Cook the pasta al dente and mix it with the sauce and half the aubergines.",
            "Serve with the rest of the aubergines, grated ricotta salata and fresh basil."
          ],
          es: [
            "Corta las berenjenas en dados, sálalas y déjalas reposar 30 minutos para que suelten el agua.",
            "Fríelas en aceite de oliva hasta que estén doradas y ponlas sobre papel absorbente.",
            "Sofríe el ajo, añade la salsa de tomate y unas hojas de albahaca. Deja cocer a fuego lento 15 minutos.",
            "Cuece la pasta al dente y mézclala con la salsa y la mitad de las berenjenas.",
            "Sirve con el resto de las berenjenas, la ricotta salata rallada y albahaca fresca."
          ]
        },
        occasions: {
          fr: "Un plat d'été en Sicile, quand les aubergines sont de saison ; on le partage au déjeuner, souvent le dimanche en famille.",
          en: "A summer dish in Sicily, when aubergines are in season; people share it at lunchtime, often on Sundays with the family.",
          es: "Un plato de verano en Sicilia, cuando es temporada de berenjenas; se comparte a mediodía, a menudo el domingo en familia."
        },
        funFacts: {
          fr: [
            "Le plat porterait le nom de « Norma », l'opéra de Vincenzo Bellini, compositeur né à Catane : dire qu'une chose était « une vraie Norma » voulait dire qu'elle était parfaite.",
            "Les Italiens mangent plus de 20 kg de pâtes par personne et par an."
          ],
          en: [
            "The dish is said to be named after “Norma”, the opera by Vincenzo Bellini, a composer born in Catania: saying something was “a real Norma” meant it was perfect.",
            "Italians eat more than 20 kg of pasta per person every year."
          ],
          es: [
            "El plato debería su nombre a «Norma», la ópera de Vincenzo Bellini, compositor nacido en Catania: decir que algo era «una verdadera Norma» significaba que era perfecto.",
            "Los italianos comen más de 20 kg de pasta por persona al año."
          ]
        }
      }
    ]
  },

  /* ---------------------- ESPAGNE ---------------------- */
  {
    code: "724",
    pays: { fr: "Espagne", en: "Spain", es: "España" },
    couleur: "jaune-soleil",
    bonjour: "¡Hola!",
    bonjourPrononciation: "",
    conseils: {
      fr: [
        "Monte jusqu'à Frigiliana, à 10 minutes en voiture de Nerja : ses ruelles blanches pavées de galets et couvertes de fleurs sont parmi les plus belles d'Andalousie. Profites-en pour visiter les grottes de Nerja, juste à côté !",
        "Cale-toi sur l'heure andalouse : on déjeune vers 14 h – 15 h et on dîne rarement avant 21 h. Entre les deux, vers 18 h, c'est la « merienda » : le moment parfait pour goûter des tortas avec un café.",
        "À Málaga, commande ton café comme un local : un « solo » (noir), un « mitad » (moitié café, moitié lait) ou une « nube » (presque que du lait). Pour explorer les villages de l'Axarquía, loue une voiture et viens plutôt au printemps ou à l'automne, quand il fait doux."
      ],
      en: [
        "Head up to Frigiliana, a 10-minute drive from Nerja: its white cobbled lanes covered in flowers are among the prettiest in Andalusia. While you're there, visit the Nerja caves, just next door!",
        "Get on Andalusian time: lunch is around 2–3 pm and dinner rarely before 9 pm. In between, around 6 pm, it's “merienda” time: the perfect moment to try tortas with a coffee.",
        "In Málaga, order your coffee like a local: a “solo” (black), a “mitad” (half coffee, half milk) or a “nube” (almost all milk). To explore the Axarquía villages, rent a car and come in spring or autumn, when it's mild."
      ],
      es: [
        "Sube hasta Frigiliana, a 10 minutos en coche de Nerja: sus callejuelas blancas empedradas y llenas de flores están entre las más bonitas de Andalucía. ¡Aprovecha para visitar la Cueva de Nerja, justo al lado!",
        "Adáptate al horario andaluz: se come hacia las 14:00 o las 15:00 y rara vez se cena antes de las 21:00. Entre medias, hacia las 18:00, llega la merienda: el momento perfecto para probar unas tortas con un café.",
        "En Málaga, pide el café como un malagueño: un «solo», un «mitad» (mitad café, mitad leche) o una «nube» (casi todo leche). Para recorrer los pueblos de la Axarquía, alquila un coche y ven mejor en primavera o en otoño, cuando el tiempo es suave."
      ]
    },

    // Les recettes de ce pays (une ou plusieurs, séparées par une virgule)
    recettes: [
      {
        plat: "Tortas de Algarrobo",
        illustration: "tortas-de-algarrobo",
        // En espagnol, le nom original suffit : pas de traduction dessous
        platTraduction: { fr: "galettes d'Algarrobo", en: "Algarrobo biscuits", es: "" },
        categorie: "dessert",
        gout: "sucré",
        vegetarien: true,             // sans œufs ni produits laitiers
        temps: {
          fr: "30 à 45 minutes (+ 30 minutes de repos de la pâte)",
          en: "30 to 45 minutes (+ 30 minutes' resting time for the dough)",
          es: "De 30 a 45 minutos (+ 30 minutos de reposo de la masa)"
        },
        difficulte: "facile",
        etudiant: "Javi",
        ville: "Colmenar (Málaga)",
        phrasePerso: "",
        photoEtudiant: "",
        motsCles: ["farine", "olive", "citron"],
        personnes: 18,                // environ 18 tortas
        personnesAuDepart: 5,         // le carnet s'ouvre sur 5 personnes
        ingredients: [
          { quantite: 500, unite: "g",       nom: { fr: "farine de blé", en: "wheat flour", es: "harina de trigo" } },
          { quantite: 175, unite: "ml",      nom: {
            fr: "huile d'olive vierge extra (infusée avec un zeste de citron ou des graines d'anis, puis refroidie)",
            en: "extra virgin olive oil (infused with lemon zest or aniseed, then cooled)",
            es: "aceite de oliva virgen extra (infusionado con piel de limón o matalahúva, y luego enfriado)"
          } },
          { quantite: 175, unite: "g",       nom: { fr: "sucre en poudre (+ un peu pour saupoudrer)", en: "caster sugar (+ a little for sprinkling)", es: "azúcar (+ un poco para espolvorear)" } },
          { quantite: 100, unite: "g",       nom: { fr: "amandes crues (entières ou grossièrement hachées)", en: "raw almonds (whole or roughly chopped)", es: "almendras crudas (enteras o troceadas)" } },
          { quantite: 75,  unite: "ml",      nom: {
            fr: "vin doux de Málaga (type Moscatel), ou d'eau, ou de liqueur d'anis",
            en: "Málaga sweet wine (Moscatel type), or water, or aniseed liqueur",
            es: "vino dulce de Málaga (tipo moscatel), o agua, o licor de anís"
          } },
          { quantite: 1,   unite: "c. à s.", nom: { fr: "graines d'anis (matalahúva)", en: "aniseed (matalahúva)", es: "matalahúva (anís en grano)" } },
          { quantite: 1,   unite: "c. à s.", nom: { fr: "graines de sésame (ajonjolí)", en: "sesame seeds (ajonjolí)", es: "ajonjolí (semillas de sésamo)" } },
          { quantite: 1,   unite: "c. à c.", nom: { fr: "cannelle en poudre", en: "ground cinnamon", es: "canela molida" } },
          { quantite: 1,   unite: "pincée",  nom: { fr: "sel", en: "salt", es: "sal" } },
          { quantite: 7,   unite: "g",       nom: {
            fr: "levure chimique, facultatif (½ sachet) : certaines recettes traditionnelles n'en mettent pas, pour un biscuit plus dense et plus croustillant",
            en: "baking powder, optional (½ sachet): some traditional recipes leave it out, for a denser, crunchier biscuit",
            es: "levadura química, opcional (½ sobre): algunas recetas tradicionales no la llevan, para una torta más densa y crujiente"
          } }
        ],
        etapes: {
          fr: [
            "Infuser l'huile : chauffer l'huile d'olive à feu doux quelques minutes avec un zeste de citron (et la moitié des graines d'anis si on veut), sans la faire fumer. Retirer du feu, enlever le zeste et laisser refroidir complètement.",
            "Griller les graines : dans une poêle sans matière grasse, à feu moyen-doux, faire griller le sésame et le reste de l'anis 1 à 2 minutes en remuant sans arrêt pour ne pas les brûler.",
            "Mélanger les ingrédients secs : dans un grand saladier, mélanger la farine, le sucre, la cannelle, le sel et la levure (si on en met). Ajouter les graines grillées et les amandes.",
            "Former la pâte : verser l'huile refroidie et le vin doux. Mélanger à la cuillère en bois puis pétrir doucement à la main jusqu'à obtenir une pâte lisse, souple, un peu huileuse, qui ne colle pas aux mains.",
            "Laisser reposer : couvrir d'un torchon propre et laisser reposer 30 minutes à température ambiante.",
            "Façonner les tortas : préchauffer le four à 180 °C et couvrir une plaque de papier cuisson. Faire des boules de la taille d'une balle de golf (50 à 60 g), les poser sur la plaque et les aplatir en disques fins d'environ 5 mm.",
            "Saupoudrer et cuire : mettre une bonne pincée de sucre sur chaque disque. Cuire 15 à 20 minutes, jusqu'à ce que les bords soient dorés.",
            "Laisser refroidir : sur une grille, complètement. Les tortas durcissent et deviennent croustillantes en refroidissant."
          ],
          en: [
            "Infuse the oil: warm the olive oil over a low heat for a few minutes with some lemon zest (and half the aniseed if you like), without letting it smoke. Take it off the heat, remove the zest and leave it to cool completely.",
            "Toast the seeds: in a dry frying pan over a medium-low heat, toast the sesame seeds and the rest of the aniseed for 1 to 2 minutes, stirring all the time so they don't burn.",
            "Mix the dry ingredients: in a large bowl, mix the flour, sugar, cinnamon, salt and baking powder (if using). Add the toasted seeds and the almonds.",
            "Make the dough: pour in the cooled oil and the sweet wine. Mix with a wooden spoon, then knead gently by hand until you have a smooth, soft, slightly oily dough that doesn't stick to your hands.",
            "Leave to rest: cover with a clean tea towel and leave to rest for 30 minutes at room temperature.",
            "Shape the tortas: preheat the oven to 180 °C and line a baking tray with baking paper. Roll balls the size of a golf ball (50 to 60 g), place them on the tray and flatten them into thin discs about 5 mm thick.",
            "Sprinkle and bake: put a good pinch of sugar on each disc. Bake for 15 to 20 minutes, until the edges are golden.",
            "Leave to cool: completely, on a wire rack. The tortas harden and become crunchy as they cool."
          ],
          es: [
            "Aromatizar el aceite: calentar el aceite de oliva a fuego suave unos minutos con una piel de limón (y la mitad de la matalahúva, si se quiere), sin que llegue a humear. Retirar del fuego, quitar la piel y dejar enfriar del todo.",
            "Tostar las semillas: en una sartén sin grasa, a fuego medio-bajo, tostar el ajonjolí y el resto de la matalahúva de 1 a 2 minutos, removiendo sin parar para que no se quemen.",
            "Mezclar los ingredientes secos: en un bol grande, mezclar la harina, el azúcar, la canela, la sal y la levadura (si se usa). Añadir las semillas tostadas y las almendras.",
            "Hacer la masa: verter el aceite frío y el vino dulce. Mezclar con una cuchara de madera y después amasar suavemente a mano hasta obtener una masa lisa, elástica, algo aceitosa, que no se pegue a las manos.",
            "Dejar reposar: tapar con un paño limpio y dejar reposar 30 minutos a temperatura ambiente.",
            "Formar las tortas: precalentar el horno a 180 °C y cubrir una bandeja con papel de horno. Hacer bolas del tamaño de una pelota de golf (de 50 a 60 g), colocarlas en la bandeja y aplastarlas en discos finos de unos 5 mm.",
            "Espolvorear y hornear: poner una buena pizca de azúcar sobre cada disco. Hornear de 15 a 20 minutos, hasta que los bordes estén dorados.",
            "Dejar enfriar: sobre una rejilla, del todo. Las tortas se endurecen y se vuelven crujientes al enfriarse."
          ]
        },
        occasions: {
          fr: "On les mange toute l'année au petit-déjeuner ou au goûter (la « merienda »), avec un café, un chocolat chaud ou un verre de vin doux de Málaga. Mais ce sont surtout des biscuits d'automne et d'hiver : autrefois, on les préparait après la récolte des olives, avec l'huile toute fraîche. On les retrouve aussi sur les tables à Noël, pendant la Semaine sainte (Semana Santa), et lors des fêtes du village d'Algarrobo, en août et en septembre.",
          en: "People eat them all year round for breakfast or as an afternoon snack (the “merienda”), with a coffee, a hot chocolate or a glass of Málaga sweet wine. But above all they're autumn and winter biscuits: in the old days, they were made after the olive harvest, with the freshly pressed oil. You also find them on the table at Christmas, during Holy Week (Semana Santa), and at the Algarrobo village festivals in August and September.",
          es: "Se comen todo el año en el desayuno o en la merienda, con un café, un chocolate caliente o una copa de vino dulce de Málaga. Pero sobre todo son dulces de otoño e invierno: antiguamente se hacían después de la recogida de la aceituna, con el aceite recién hecho. También aparecen en la mesa en Navidad, en Semana Santa y en las fiestas del pueblo de Algarrobo, en agosto y septiembre."
        },
        funFacts: {
          fr: [
            "« Algarroba » veut dire « caroube » en espagnol… mais il n'y a pas du tout de caroube dans ces biscuits ! Ils tiennent leur nom d'Algarrobo, un joli village blanc de la région de l'Axarquía, près de Málaga.",
            "La recette remonte à l'époque d'Al-Andalus, quand le sud de l'Espagne était sous influence arabo-musulmane : c'est pour ça qu'on y trouve de l'huile d'olive, des amandes, du sésame, de l'anis et de la cannelle. Sans œufs ni lait, les tortas restent croustillantes pendant des semaines : c'était le casse-croûte idéal des paysans et des marchands en voyage."
          ],
          en: [
            "“Algarroba” means “carob” in Spanish… but there's no carob at all in these biscuits! They're named after Algarrobo, a pretty white village in the Axarquía area, near Málaga.",
            "The recipe goes back to the time of Al-Andalus, when southern Spain was under Arab and Muslim influence: that's why it has olive oil, almonds, sesame, aniseed and cinnamon. With no eggs or milk, the tortas stay crunchy for weeks: they were the perfect snack for farmers and travelling merchants."
          ],
          es: [
            "«Algarroba» es el fruto del algarrobo… ¡pero estas tortas no llevan nada de algarroba! Deben su nombre a Algarrobo, un bonito pueblo blanco de la Axarquía, cerca de Málaga.",
            "La receta se remonta a la época de Al-Ándalus, cuando el sur de España estaba bajo influencia árabe y musulmana: por eso lleva aceite de oliva, almendras, ajonjolí, matalahúva y canela. Sin huevo ni leche, las tortas se mantienen crujientes durante semanas: eran el tentempié ideal de los campesinos y de los comerciantes de viaje."
          ]
        }
      }
    ]
  },

  /* ---------------------- JAPON ---------------------- */
  {
    code: "392",
    pays: { fr: "Japon", en: "Japan", es: "Japón" },
    couleur: "bleu-egeen",
    bonjour: "こんにちは",
    bonjourPrononciation: "Konnichiwa",
    conseils: {
      fr: [
        "Prends une carte de transport rechargeable (Suica ou Pasmo) : elle marche dans les trains, les bus et certaines boutiques.",
        "Ne laisse pas de pourboire : ça peut gêner, le service est déjà compris.",
        "Il y a très peu de poubelles dans la rue : garde un petit sac pour tes déchets."
      ],
      en: [
        "Get a rechargeable transport card (Suica or Pasmo): it works on trains, buses and in some shops.",
        "Don't leave a tip: it can be awkward, and service is already included.",
        "There are very few bins in the street: keep a little bag for your rubbish."
      ],
      es: [
        "Hazte con una tarjeta de transporte recargable (Suica o Pasmo): sirve en trenes, autobuses y algunas tiendas.",
        "No dejes propina: puede incomodar, el servicio ya está incluido.",
        "Hay muy pocas papeleras en la calle: lleva una bolsita para tu basura."
      ]
    },

    // Les recettes de ce pays (une ou plusieurs, séparées par une virgule)
    recettes: [
      {
        plat: "Dorayaki",
        illustration: "dorayaki",
        platTraduction: {
          fr: "pancakes fourrés aux haricots rouges",
          en: "red bean pancakes",
          es: "tortitas rellenas de judías rojas"
        },
        categorie: "dessert",
        gout: "sucré",
        vegetarien: true,
        etudiant: "",
        ville: "",
        phrasePerso: "",
        photoEtudiant: "",
        motsCles: ["œuf", "farine", "miel", "haricots rouges"],
        personnes: 6,
        ingredients: [
          { quantite: 2,   unite: "",        nom: { fr: "œufs", en: "eggs", es: "huevos" } },
          { quantite: 70,  unite: "g",       nom: { fr: "sucre", en: "sugar", es: "azúcar" } },
          { quantite: 1,   unite: "c. à s.", nom: { fr: "miel", en: "honey", es: "miel" } },
          { quantite: 120, unite: "g",       nom: { fr: "farine", en: "flour", es: "harina" } },
          { quantite: 0.5, unite: "c. à c.", nom: { fr: "levure chimique", en: "baking powder", es: "levadura química" } },
          { quantite: 60,  unite: "ml",      nom: { fr: "eau", en: "water", es: "agua" } },
          { quantite: 250, unite: "g",       nom: { fr: "pâte de haricots rouges sucrée (anko)", en: "sweet red bean paste (anko)", es: "pasta dulce de judías rojas (anko)" } }
        ],
        etapes: {
          fr: [
            "Fouette les œufs, le sucre et le miel jusqu'à ce que le mélange mousse.",
            "Ajoute la farine et la levure tamisées, puis l'eau petit à petit : la pâte doit être lisse et épaisse.",
            "Laisse reposer 15 minutes.",
            "Dans une poêle légèrement huilée, à feu doux, verse une petite louche de pâte. Retourne quand des bulles apparaissent.",
            "Garnis une crêpe d'anko et recouvre-la d'une deuxième crêpe."
          ],
          en: [
            "Whisk the eggs, sugar and honey until the mixture is frothy.",
            "Add the sifted flour and baking powder, then the water little by little: the batter should be smooth and thick.",
            "Leave to rest for 15 minutes.",
            "In a lightly oiled frying pan over a low heat, pour in a small ladle of batter. Flip it when bubbles appear.",
            "Spread anko on one pancake and cover it with a second pancake."
          ],
          es: [
            "Bate los huevos, el azúcar y la miel hasta que la mezcla esté espumosa.",
            "Añade la harina y la levadura tamizadas y luego el agua poco a poco: la masa debe quedar lisa y espesa.",
            "Deja reposar 15 minutos.",
            "En una sartén ligeramente engrasada, a fuego suave, vierte un cucharón pequeño de masa. Dale la vuelta cuando aparezcan burbujas.",
            "Unta una tortita con anko y tápala con otra tortita."
          ]
        },
        occasions: {
          fr: "Au goûter avec un thé vert, ou à emporter en balade : on en trouve dans les pâtisseries traditionnelles et même dans les supérettes.",
          en: "As an afternoon snack with green tea, or to take on a walk: you can find them in traditional sweet shops and even in convenience stores.",
          es: "En la merienda con un té verde, o para llevar de paseo: se encuentran en las pastelerías tradicionales e incluso en las tiendas de barrio."
        },
        funFacts: {
          fr: [
            "« Dora » veut dire « gong » en japonais : le dorayaki doit son nom à sa forme ronde.",
            "Au Japon, aspirer bruyamment ses nouilles n'est pas impoli : ça montre qu'on apprécie le plat !"
          ],
          en: [
            "“Dora” means “gong” in Japanese: the dorayaki is named after its round shape.",
            "In Japan, slurping your noodles noisily isn't rude: it shows you're enjoying the dish!"
          ],
          es: [
            "«Dora» significa «gong» en japonés: el dorayaki debe su nombre a su forma redonda.",
            "En Japón, sorber los fideos haciendo ruido no es de mala educación: ¡demuestra que te gusta el plato!"
          ]
        }
      }
    ]
  },

  /* ---------------------- NORVÈGE ---------------------- */
  {
    code: "578",
    pays: { fr: "Norvège", en: "Norway", es: "Noruega" },
    couleur: "bleu-egeen",
    bonjour: "Hei!",
    bonjourPrononciation: "",
    conseils: {
      fr: [
        "Prends le train de Flåm (Flåmsbana) depuis Myrdal : en une petite heure, il descend entre montagnes et cascades jusqu'au fjord. Enchaîne avec une croisière sur le Nærøyfjord, classé à l'UNESCO !",
        "Grâce à l'« allemannsretten » (le droit d'accès à la nature), tu peux planter ta tente gratuitement presque partout dans la nature, à au moins 150 m des maisons, pour deux nuits au même endroit.",
        "La Norvège coûte cher : remplis ta gourde au robinet (l'eau est excellente) et fais tes courses chez Rema 1000 ou Kiwi. Et après un repas chez quelqu'un, dis « Takk for maten ! » (merci pour le repas) : ça fait toujours plaisir."
      ],
      en: [
        "Take the Flåm Railway (Flåmsbana) from Myrdal: in just under an hour it winds down past mountains and waterfalls to the fjord. Then hop on a cruise along the Nærøyfjord, a UNESCO World Heritage site!",
        "Thanks to “allemannsretten” (the right to roam), you can pitch your tent for free almost anywhere in the countryside, at least 150 m from houses, for two nights in the same spot.",
        "Norway is expensive: fill your water bottle at the tap (the water is excellent) and do your shopping at Rema 1000 or Kiwi. And after a meal at someone's home, say “Takk for maten!” (thanks for the food): people love it."
      ],
      es: [
        "Coge el tren de Flåm (Flåmsbana) desde Myrdal: en algo menos de una hora baja entre montañas y cascadas hasta el fiordo. ¡Sigue con un crucero por el Nærøyfjord, Patrimonio de la Humanidad de la UNESCO!",
        "Gracias al «allemannsretten» (el derecho de acceso a la naturaleza), puedes plantar tu tienda gratis casi en cualquier lugar de la naturaleza, a al menos 150 m de las casas, durante dos noches en el mismo sitio.",
        "Noruega es cara: llena tu cantimplora en el grifo (el agua es excelente) y haz la compra en Rema 1000 o Kiwi. Y después de comer en casa de alguien, di «Takk for maten!» (gracias por la comida): siempre gusta."
      ]
    },

    // Les recettes de ce pays (une ou plusieurs, séparées par une virgule)
    recettes: [
      {
        plat: "Skoleboller",
        illustration: "skoleboller",
        platTraduction: { fr: "petits pains de l'école", en: "school buns", es: "bollos de la escuela" },
        categorie: "dessert",
        gout: "sucré",
        vegetarien: true,
        temps: { fr: "1 h à 1 h 30", en: "1 hr to 1 hr 30 min", es: "De 1 h a 1 h 30 min" },
        difficulte: "facile",
        etudiant: "Iselin",
        ville: "",                    // pas de ville précisée (seulement la Norvège)
        phrasePerso: "",
        photoEtudiant: "",
        motsCles: ["farine", "lait", "œuf"],
        personnes: 14,                // environ 14 petits pains
        personnesAuDepart: 4,         // le carnet s'ouvre sur 4 personnes (les quantités s'ajustent)
        ingredients: [
          // La pâte
          { quantite: 100, unite: "g",       nom: { fr: "beurre doux", en: "unsalted butter", es: "mantequilla sin sal" } },
          { quantite: 350, unite: "ml",      nom: { fr: "lait entier", en: "whole milk", es: "leche entera" } },
          { quantite: 50,  unite: "g",       nom: { fr: "levure fraîche de boulanger", en: "fresh yeast", es: "levadura fresca de panadería" } },
          { quantite: 0.5, unite: "c. à c.", nom: { fr: "levure chimique", en: "baking powder", es: "levadura química" } },
          { quantite: 0.5, unite: "c. à c.", nom: { fr: "cardamome en poudre", en: "ground cardamom", es: "cardamomo molido" } },
          { quantite: 0.5, unite: "c. à c.", nom: { fr: "sel", en: "salt", es: "sal" } },
          { quantite: 75,  unite: "g",       nom: { fr: "sucre", en: "sugar", es: "azúcar" } },
          { quantite: 600, unite: "g",       nom: { fr: "farine de blé (environ)", en: "wheat flour (roughly)", es: "harina de trigo (aproximadamente)" } },
          // Pour dorer
          { quantite: 1,   unite: "",        nom: { fr: "œuf battu (pour dorer)", en: "beaten egg (for glazing)", es: "huevo batido (para pintar)" } },
          // La garniture
          { quantite: 300, unite: "ml",      nom: { fr: "crème pâtissière à la vanille, pour la garniture", en: "vanilla custard, for the filling", es: "crema pastelera de vainilla, para el relleno" } },
          // Le glaçage
          { quantite: 200, unite: "ml",      nom: { fr: "sucre glace, pour le glaçage (environ 120 g)", en: "icing sugar, for the icing (about 120 g)", es: "azúcar glas, para el glaseado (unos 120 g)" } },
          { quantite: 2,   unite: "c. à c.", nom: { fr: "blanc d'œuf, pour le glaçage (environ)", en: "egg white, for the icing (roughly)", es: "clara de huevo, para el glaseado (aproximadamente)" } },
          { quantite: 2,   unite: "c. à c.", nom: { fr: "eau, pour le glaçage (environ)", en: "water, for the icing (roughly)", es: "agua, para el glaseado (aproximadamente)" } },
          // Pour enrober
          { quantite: 200, unite: "ml",      nom: { fr: "noix de coco râpée, pour enrober (environ 70 g)", en: "desiccated coconut, for coating (about 70 g)", es: "coco rallado, para rebozar (unos 70 g)" } }
        ],
        etapes: {
          fr: [
            "Faire fondre le beurre et ajouter le lait. Délayer la levure fraîche dans ce mélange tiède.",
            "Ajouter le sucre, les 2/3 de la farine, la levure chimique, le sel et la cardamome. Bien mélanger jusqu'à obtenir une pâte lisse. Ajouter petit à petit le reste de la farine jusqu'à ce que la pâte soit souple et lisse. Laisser lever environ 30 minutes, jusqu'à ce qu'elle double de volume.",
            "Rouler la pâte en un long boudin et le couper en 12 à 16 morceaux. Former une boule avec chaque morceau. Laisser lever à nouveau environ 15 minutes.",
            "Préchauffer le four à 225 °C.",
            "Faire un creux au centre de chaque petit pain et le remplir de crème pâtissière. Badigeonner d'œuf battu et cuire 12 à 15 minutes. Laisser refroidir sur une grille.",
            "Préparer le glaçage en mélangeant le sucre glace avec un peu de blanc d'œuf jusqu'à obtenir une pâte épaisse (ajouter un peu d'eau froide si elle est trop épaisse). Étaler le glaçage sur les petits pains refroidis, puis les tremper dans la noix de coco râpée."
          ],
          en: [
            "Melt the butter and add the milk. Dissolve the fresh yeast in this lukewarm mixture.",
            "Add the sugar, two thirds of the flour, the baking powder, the salt and the cardamom. Mix well until you have a smooth dough. Gradually add the rest of the flour until the dough is soft and smooth. Leave to rise for about 30 minutes, until doubled in size.",
            "Roll the dough into a long sausage and cut it into 12 to 16 pieces. Shape each piece into a ball. Leave to rise again for about 15 minutes.",
            "Preheat the oven to 225 °C.",
            "Make a hollow in the middle of each bun and fill it with custard. Brush with beaten egg and bake for 12 to 15 minutes. Leave to cool on a wire rack.",
            "Make the icing by mixing the icing sugar with a little egg white until you get a thick paste (add a little cold water if it's too thick). Spread the icing over the cooled buns, then dip them in the desiccated coconut."
          ],
          es: [
            "Derretir la mantequilla y añadir la leche. Disolver la levadura fresca en esta mezcla tibia.",
            "Añadir el azúcar, 2/3 de la harina, la levadura química, la sal y el cardamomo. Mezclar bien hasta obtener una masa lisa. Añadir poco a poco el resto de la harina hasta que la masa quede suave y lisa. Dejar levar unos 30 minutos, hasta que doble su volumen.",
            "Formar un cilindro largo con la masa y cortarlo en 12 a 16 trozos. Hacer una bola con cada trozo. Dejar levar de nuevo unos 15 minutos.",
            "Precalentar el horno a 225 °C.",
            "Hacer un hueco en el centro de cada bollo y rellenarlo con crema pastelera. Pintar con huevo batido y hornear de 12 a 15 minutos. Dejar enfriar sobre una rejilla.",
            "Preparar el glaseado mezclando el azúcar glas con un poco de clara de huevo hasta obtener una pasta espesa (añadir un poco de agua fría si está demasiado espesa). Extender el glaseado sobre los bollos fríos y luego pasarlos por el coco rallado."
          ]
        },
        occasions: {
          fr: "C'est une petite douceur qu'on mange sans occasion particulière, juste pour se faire plaisir. On en trouve très facilement : en Norvège, il est courant de les acheter à la boulangerie.",
          en: "It's a little treat people eat for no particular occasion, just because it's nice. They're very easy to find: in Norway, people often buy them at the bakery.",
          es: "Es un pequeño capricho que se come sin ninguna ocasión especial, solo por darse un gusto. Se encuentran con mucha facilidad: en Noruega es habitual comprarlos en la panadería."
        },
        funFacts: {
          fr: [
            "« Skole » veut dire « école » en norvégien : les skoleboller sont donc littéralement des « petits pains de l'école » !",
            "Ils sont apparus en Norvège dans les années 1950, juste après la Seconde Guerre mondiale. On voulait donner aux écoliers des aliments riches en énergie, et ces petits pains étaient à la fois bon marché et bien nourrissants."
          ],
          en: [
            "“Skole” means “school” in Norwegian: so skoleboller are literally “school buns”!",
            "They appeared in Norway in the 1950s, just after the Second World War. People wanted to give schoolchildren energy-rich food, and these buns were both cheap and filling."
          ],
          es: [
            "«Skole» significa «escuela» en noruego: ¡así que los skoleboller son literalmente «bollos de la escuela»!",
            "Aparecieron en Noruega en los años 50, justo después de la Segunda Guerra Mundial. Se quería dar a los escolares alimentos ricos en energía, y estos bollos eran a la vez baratos y muy nutritivos."
          ]
        }
      }
    ]
  },

  /* ---------------------- TURQUIE ---------------------- */
  {
    code: "792",
    illustration: "couverture-turquie",   // le dessin de la couverture du carnet
    pays: { fr: "Turquie", en: "Turkey", es: "Turquía" },
    couleur: "bougainvillier",
    bonjour: "Merhaba!",
    bonjourPrononciation: "",
    conseils: {
      fr: [
        "Lève-toi avant l'aube à Göreme, en Cappadoce (au cœur de l'Anatolie) : des dizaines de montgolfières s'élèvent au-dessus des cheminées de fées. Même sans monter dedans, le spectacle est gratuit depuis les collines !",
        "On t'offrira du « çay » (thé) partout, servi dans de petits verres en forme de tulipe : accepte-le, c'est une marque d'hospitalité, et réponds « Teşekkür ederim » (merci).",
        "À Istanbul, prends une carte Istanbulkart aux distributeurs des stations : elle marche dans le métro, le tram, les bus et même les ferrys pour traverser le Bosphore. Et viens plutôt au printemps ou en automne, quand il fait doux."
      ],
      en: [
        "Get up before dawn in Göreme, in Cappadocia (in the heart of Anatolia): dozens of hot-air balloons rise above the fairy chimneys. Even without going up in one, the show is free from the hills!",
        "You'll be offered “çay” (tea) everywhere, served in small tulip-shaped glasses: accept it, it's a sign of hospitality, and reply “Teşekkür ederim” (thank you).",
        "In Istanbul, get an Istanbulkart from the machines in the stations: it works on the metro, trams, buses and even the ferries across the Bosphorus. And come in spring or autumn, when it's mild."
      ],
      es: [
        "Madruga en Göreme, en Capadocia (en el corazón de Anatolia): decenas de globos se elevan sobre las chimeneas de hadas. ¡Aunque no subas a uno, el espectáculo es gratis desde las colinas!",
        "Te ofrecerán «çay» (té) en todas partes, servido en vasitos con forma de tulipán: acéptalo, es una muestra de hospitalidad, y responde «Teşekkür ederim» (gracias).",
        "En Estambul, saca una Istanbulkart en las máquinas de las estaciones: sirve en el metro, el tranvía, los autobuses e incluso los ferris para cruzar el Bósforo. Y ven mejor en primavera o en otoño, cuando el tiempo es suave."
      ]
    },

    // Les recettes de ce pays (une ou plusieurs, séparées par une virgule)
    recettes: [

      /* ----- Recette 1 : Hünkâr Beğendi ----- */
      {
        plat: "Hünkâr Beğendi",
        illustration: "hunkar-begendi",
        platTraduction: { fr: "le délice du sultan", en: "the sultan's delight", es: "el deleite del sultán" },
        categorie: "plat",
        gout: "salé",
        vegetarien: false,
        temps: { fr: "1 h 10 à 1 h 25", en: "1 hr 10 to 1 hr 25 min", es: "De 1 h 10 a 1 h 25 min" },
        difficulte: "intermédiaire",

        etudiant: "Sümeyye",
        ville: "",                    // pas de ville précisée
        phrasePerso: "",
        photoEtudiant: "",

        motsCles: ["viande", "aubergine", "oignon", "tomate", "lait", "fromage", "farine"],

        personnes: 4,
        ingredients: [
          { titre: { fr: "Pour la viande", en: "For the meat", es: "Para la carne" } },
          { quantite: 500,  unite: "g",       nom: { fr: "agneau ou bœuf coupé en dés", en: "diced lamb or beef", es: "cordero o ternera en dados" } },
          { quantite: 1,    unite: "",        nom: { fr: "oignon", en: "onion", es: "cebolla" } },
          { quantite: 2,    unite: "",        nom: { fr: "tomates", en: "tomatoes", es: "tomates" } },
          { quantite: 1,    unite: "c. à s.", nom: { fr: "concentré de tomate", en: "tomato paste", es: "concentrado de tomate" } },
          { quantite: 2,    unite: "c. à s.", nom: { fr: "huile végétale", en: "vegetable oil", es: "aceite vegetal" } },
          { quantite: null, unite: "",        nom: { fr: "sel, poivre noir et thym", en: "salt, black pepper and thyme", es: "sal, pimienta negra y tomillo" } },
          { quantite: 250,  unite: "ml",      nom: { fr: "eau chaude (jusqu'au double si besoin)", en: "hot water (up to twice as much if needed)", es: "agua caliente (hasta el doble si hace falta)" } },
          { titre: { fr: "Pour la purée d'aubergines", en: "For the aubergine purée", es: "Para el puré de berenjena" } },
          { quantite: 3,    unite: "",        nom: { fr: "grosses aubergines", en: "large aubergines", es: "berenjenas grandes" } },
          { quantite: 2,    unite: "c. à s.", nom: { fr: "beurre", en: "butter", es: "mantequilla" } },
          { quantite: 2,    unite: "c. à s.", nom: { fr: "farine", en: "flour", es: "harina" } },
          { quantite: 360,  unite: "ml",      nom: { fr: "lait", en: "milk", es: "leche" } },
          { quantite: 100,  unite: "g",       nom: {
            fr: "fromage râpé (de préférence du kaşar, un fromage turc ; sinon un fromage doux à pâte pressée)",
            en: "grated cheese (ideally kaşar, a Turkish cheese; otherwise a mild semi-hard cheese)",
            es: "queso rallado (mejor kaşar, un queso turco; si no, un queso suave de pasta prensada)"
          } },
          { quantite: null, unite: "",        nom: { fr: "sel et poivre noir", en: "salt and black pepper", es: "sal y pimienta negra" } }
        ],
        etapes: {
          fr: [
            "Faire griller les aubergines jusqu'à ce que la peau soit noircie et la chair bien fondante.",
            "Peler les aubergines et hacher finement la chair.",
            "Faire fondre le beurre dans une casserole, ajouter la farine et cuire quelques minutes.",
            "Verser le lait petit à petit sans arrêter de remuer. Ajouter les aubergines grillées.",
            "Incorporer le fromage râpé, le sel et le poivre jusqu'à obtenir une purée crémeuse.",
            "Dans une autre poêle, faire cuire la viande avec les oignons hachés.",
            "Ajouter le concentré de tomate, les tomates, les épices et l'eau chaude.",
            "Laisser mijoter jusqu'à ce que la viande soit bien tendre.",
            "Servir la viande sur la purée d'aubergines chaude."
          ],
          en: [
            "Grill the aubergines until the skin is charred and the flesh is very soft.",
            "Peel the aubergines and finely chop the flesh.",
            "Melt the butter in a saucepan, add the flour and cook for a few minutes.",
            "Pour in the milk little by little, stirring all the time. Add the grilled aubergines.",
            "Stir in the grated cheese, salt and pepper until you have a creamy purée.",
            "In another pan, cook the meat with the chopped onions.",
            "Add the tomato paste, the tomatoes, the spices and the hot water.",
            "Leave to simmer until the meat is very tender.",
            "Serve the meat on top of the hot aubergine purée."
          ],
          es: [
            "Asar las berenjenas hasta que la piel esté negra y la carne bien tierna.",
            "Pelar las berenjenas y picar finamente la carne.",
            "Derretir la mantequilla en un cazo, añadir la harina y cocinar unos minutos.",
            "Verter la leche poco a poco sin dejar de remover. Añadir las berenjenas asadas.",
            "Incorporar el queso rallado, la sal y la pimienta hasta obtener un puré cremoso.",
            "En otra sartén, cocinar la carne con las cebollas picadas.",
            "Añadir el concentrado de tomate, los tomates, las especias y el agua caliente.",
            "Dejar cocer a fuego lento hasta que la carne esté muy tierna.",
            "Servir la carne sobre el puré de berenjena caliente."
          ]
        },
        occasions: {
          fr: "On le sert traditionnellement lors des dîners de fête, des célébrations et pour accueillir des invités importants. C'est un plat associé à la cuisine des palais ottomans.",
          en: "It's traditionally served at festive dinners, celebrations and to welcome important guests. It's a dish associated with the cuisine of the Ottoman palaces.",
          es: "Se sirve tradicionalmente en cenas de fiesta, celebraciones y para recibir a invitados importantes. Es un plato asociado a la cocina de los palacios otomanos."
        },
        funFacts: {
          fr: [
            "Son nom signifie littéralement « le sultan l'a aimé » : c'est l'un des plats les plus célèbres de la cuisine ottomane.",
            "Selon une histoire populaire, il aurait été préparé pour un sultan ottoman et serait devenu l'un de ses plats préférés. Une autre version le relie à la visite de l'impératrice française Eugénie à la cour ottomane… mais aucune des deux n'est vraiment confirmée par les documents historiques !"
          ],
          en: [
            "Its name literally means “the sultan liked it”: it's one of the most famous dishes of Ottoman cuisine.",
            "According to a popular story, it was made for an Ottoman sultan and became one of his favourite dishes. Another version links it to the French Empress Eugénie's visit to the Ottoman court… but neither story is really confirmed by historical documents!"
          ],
          es: [
            "Su nombre significa literalmente «al sultán le gustó»: es uno de los platos más famosos de la cocina otomana.",
            "Según una historia popular, se preparó para un sultán otomano y se convirtió en uno de sus platos favoritos. Otra versión lo relaciona con la visita de la emperatriz francesa Eugenia a la corte otomana… ¡pero ninguna de las dos está realmente confirmada por los documentos históricos!"
          ]
        }
      },

      /* ----- Recette 2 : Keşkek ----- */
      {
        plat: "Keşkek",
        illustration: "keskek",
        platTraduction: { fr: "blé et viande mijotés d'Anatolie", en: "Anatolian slow-cooked wheat and meat", es: "trigo y carne guisados de Anatolia" },
        categorie: "plat",
        gout: "salé",
        vegetarien: false,
        temps: {
          fr: "2 h 15 à 3 h (+ trempage du blé la veille)",
          en: "2 hr 15 to 3 hr (+ soaking the wheat the day before)",
          es: "De 2 h 15 a 3 h (+ remojo del trigo la víspera)"
        },
        difficulte: "difficile",

        etudiant: "Sümeyye",
        ville: "",
        phrasePerso: "",
        photoEtudiant: "",

        motsCles: ["viande", "poulet", "oignon", "piment"],

        personnes: 5,                 // de 4 à 6 personnes
        ingredients: [
          { quantite: 380,  unite: "g",       nom: { fr: "blé, de préférence décortiqué", en: "wheat, ideally hulled", es: "trigo, mejor pelado" } },
          { quantite: 450,  unite: "g",       nom: { fr: "agneau ou poulet", en: "lamb or chicken", es: "cordero o pollo" } },
          { quantite: 1,    unite: "",        nom: { fr: "oignon", en: "onion", es: "cebolla" } },
          { quantite: 1.2,  unite: "l",       nom: { fr: "eau chaude (un peu plus si besoin)", en: "hot water (a little more if needed)", es: "agua caliente (un poco más si hace falta)" } },
          { quantite: null, unite: "",        nom: { fr: "sel et poivre noir", en: "salt and black pepper", es: "sal y pimienta negra" } },
          { titre: { fr: "Pour la finition", en: "To finish", es: "Para terminar" } },
          { quantite: 3,    unite: "c. à s.", nom: { fr: "beurre", en: "butter", es: "mantequilla" } },
          { quantite: 1,    unite: "c. à c.", nom: { fr: "piment en flocons ou paprika", en: "chilli flakes or paprika", es: "guindilla en copos o pimentón" } }
        ],
        etapes: {
          fr: [
            "La veille : laver le blé et le laisser tremper dans l'eau toute la nuit.",
            "Mettre le blé et la viande dans une grande marmite.",
            "Ajouter l'oignon haché, le sel et l'eau chaude.",
            "Laisser cuire doucement jusqu'à ce que le blé et la viande soient très tendres.",
            "Retirer les os et effilocher la viande.",
            "Mélanger et écraser ensemble le blé et la viande jusqu'à obtenir une texture épaisse et crémeuse.",
            "Faire fondre le beurre dans une petite poêle et ajouter le piment.",
            "Verser le beurre fondu sur le keşkek juste avant de servir."
          ],
          en: [
            "The day before: wash the wheat and leave it to soak in water overnight.",
            "Put the wheat and the meat in a large pot.",
            "Add the chopped onion, the salt and the hot water.",
            "Cook gently until the wheat and the meat are very tender.",
            "Remove the bones and shred the meat.",
            "Mix and mash the wheat and meat together until thick and creamy.",
            "Melt the butter in a small pan and add the chilli.",
            "Pour the melted butter over the keşkek just before serving."
          ],
          es: [
            "La víspera: lavar el trigo y dejarlo en remojo en agua toda la noche.",
            "Poner el trigo y la carne en una olla grande.",
            "Añadir la cebolla picada, la sal y el agua caliente.",
            "Dejar cocer a fuego suave hasta que el trigo y la carne estén muy tiernos.",
            "Quitar los huesos y deshilachar la carne.",
            "Mezclar y machacar juntos el trigo y la carne hasta obtener una textura espesa y cremosa.",
            "Derretir la mantequilla en una sartén pequeña y añadir la guindilla.",
            "Verter la mantequilla derretida sobre el keşkek justo antes de servir."
          ]
        },
        occasions: {
          fr: "On le prépare pour les mariages, les fêtes religieuses, les festivals et les grandes réunions de famille. Dans la culture turque, il symbolise la solidarité, l'entraide et le partage : lors des mariages traditionnels en Anatolie, voisins, familles et amis se réunissent pour le préparer tous ensemble.",
          en: "It's made for weddings, religious holidays, festivals and big family gatherings. In Turkish culture, it stands for solidarity, mutual help and sharing: at traditional weddings in Anatolia, neighbours, families and friends get together to make it all at once.",
          es: "Se prepara para las bodas, las fiestas religiosas, los festivales y las grandes reuniones familiares. En la cultura turca simboliza la solidaridad, la ayuda mutua y el compartir: en las bodas tradicionales de Anatolia, vecinos, familias y amigos se reúnen para prepararlo todos juntos."
        },
        funFacts: {
          fr: [
            "C'est l'un des plus anciens plats d'Anatolie, surtout dans les régions de l'Égée, de l'Anatolie centrale et de la mer Noire. Dans les villages, on le cuisine dans d'énormes chaudrons, puis on bat le blé et la viande avec des outils en bois jusqu'à ce qu'ils deviennent crémeux.",
            "En 2011, la tradition cérémonielle du keşkek a été inscrite par l'UNESCO au patrimoine culturel immatériel de l'humanité, pour la façon dont elle rassemble les gens."
          ],
          en: [
            "It's one of the oldest dishes in Anatolia, especially in the Aegean, Central Anatolia and Black Sea regions. In villages, it's cooked in huge cauldrons, then the wheat and meat are pounded with wooden tools until they turn creamy.",
            "In 2011, the ceremonial keşkek tradition was added by UNESCO to the Intangible Cultural Heritage of Humanity, for the way it brings people together."
          ],
          es: [
            "Es uno de los platos más antiguos de Anatolia, sobre todo en las regiones del Egeo, Anatolia central y el mar Negro. En los pueblos se cocina en enormes calderos y luego se golpean el trigo y la carne con utensilios de madera hasta que quedan cremosos.",
            "En 2011, la tradición ceremonial del keşkek fue inscrita por la UNESCO en el Patrimonio Cultural Inmaterial de la Humanidad, por la forma en que reúne a la gente."
          ]
        }
      },

      /* ----- Recette 3 : İçli köfte ----- */
      {
        plat: "İçli köfte",
        illustration: "icli-kofte",
        platTraduction: { fr: "croquettes de boulgour farcies", en: "stuffed bulgur croquettes", es: "croquetas de bulgur rellenas" },
        categorie: "entrée",
        gout: "salé",
        vegetarien: false,
        temps: { fr: "1 h à 1 h 20", en: "1 hr to 1 hr 20 min", es: "De 1 h a 1 h 20 min" },
        difficulte: "difficile",

        etudiant: "Sümeyye",
        ville: "",
        phrasePerso: "",
        photoEtudiant: "",

        motsCles: ["viande", "oignon", "œuf", "farine", "piment"],

        personnes: 5,                 // de 4 à 6 personnes
        ingredients: [
          { titre: { fr: "Pour l'enveloppe", en: "For the shell", es: "Para la masa" } },
          { quantite: 350,  unite: "g",       nom: { fr: "boulgour fin", en: "fine bulgur", es: "bulgur fino" } },
          { quantite: 170,  unite: "g",       nom: { fr: "semoule", en: "semolina", es: "sémola" } },
          { quantite: 1,    unite: "",        nom: { fr: "œuf", en: "egg", es: "huevo" } },
          { quantite: 2,    unite: "c. à s.", nom: { fr: "farine", en: "flour", es: "harina" } },
          { quantite: 1,    unite: "c. à s.", nom: { fr: "pâte de piment rouge (biber salçası)", en: "red pepper paste (biber salçası)", es: "pasta de pimiento rojo (biber salçası)" } },
          { quantite: null, unite: "",        nom: { fr: "sel, cumin et poivre noir", en: "salt, cumin and black pepper", es: "sal, comino y pimienta negra" } },
          { quantite: null, unite: "",        nom: { fr: "eau tiède", en: "lukewarm water", es: "agua tibia" } },
          { titre: { fr: "Pour la farce", en: "For the filling", es: "Para el relleno" } },
          { quantite: 300,  unite: "g",       nom: { fr: "bœuf ou agneau haché", en: "minced beef or lamb", es: "carne picada de ternera o cordero" } },
          { quantite: 2,    unite: "",        nom: { fr: "oignons", en: "onions", es: "cebollas" } },
          { quantite: 50,   unite: "g",       nom: { fr: "noix concassées", en: "crushed walnuts", es: "nueces troceadas" } },
          { quantite: 2,    unite: "c. à s.", nom: { fr: "beurre", en: "butter", es: "mantequilla" } },
          { quantite: null, unite: "",        nom: { fr: "sel, poivre noir et piment en flocons", en: "salt, black pepper and chilli flakes", es: "sal, pimienta negra y guindilla en copos" } },
          { quantite: null, unite: "",        nom: { fr: "persil frais (facultatif)", en: "fresh parsley (optional)", es: "perejil fresco (opcional)" } }
        ],
        etapes: {
          fr: [
            "Mettre le boulgour et la semoule dans un grand saladier.",
            "Ajouter de l'eau tiède et laisser gonfler.",
            "Hacher finement les oignons et les faire revenir dans le beurre.",
            "Ajouter la viande hachée et bien la cuire.",
            "Ajouter les noix et les épices, puis laisser refroidir la farce.",
            "Ajouter au boulgour l'œuf, la farine, la pâte de piment et les épices.",
            "Pétrir jusqu'à obtenir une pâte souple et facile à travailler.",
            "Prendre de petites portions de pâte et les creuser avec les doigts pour former des coques ovales.",
            "Remplir chaque coque de farce et refermer délicatement l'ouverture.",
            "Faire frire les köfte jusqu'à ce qu'elles soient bien dorées. Autre possibilité : les cuire dans de l'eau salée bouillante."
          ],
          en: [
            "Put the bulgur and semolina in a large bowl.",
            "Add lukewarm water and leave to swell.",
            "Finely chop the onions and fry them in the butter.",
            "Add the minced meat and cook it through.",
            "Add the walnuts and spices, then leave the filling to cool.",
            "Add the egg, flour, pepper paste and spices to the bulgur.",
            "Knead until you have a soft dough that's easy to work with.",
            "Take small pieces of dough and hollow them out with your fingers to make oval shells.",
            "Fill each shell with stuffing and carefully close the opening.",
            "Fry the köfte until golden brown. Or, if you prefer, cook them in boiling salted water."
          ],
          es: [
            "Poner el bulgur y la sémola en un bol grande.",
            "Añadir agua tibia y dejar que se hinche.",
            "Picar finamente las cebollas y sofreírlas en la mantequilla.",
            "Añadir la carne picada y cocinarla bien.",
            "Añadir las nueces y las especias, y dejar enfriar el relleno.",
            "Añadir al bulgur el huevo, la harina, la pasta de pimiento y las especias.",
            "Amasar hasta obtener una masa suave y fácil de trabajar.",
            "Tomar pequeñas porciones de masa y ahuecarlas con los dedos para formar cáscaras ovaladas.",
            "Rellenar cada cáscara y cerrar con cuidado la abertura.",
            "Freír las köfte hasta que estén bien doradas. Otra opción: cocerlas en agua hirviendo con sal."
          ]
        },
        occasions: {
          fr: "On les prépare souvent en famille, surtout pendant les fêtes et les célébrations : chacun a son rôle, préparer la pâte, cuire la farce ou façonner les croquettes. La recette se transmet souvent de mère en fille et de grand-mère en petite-fille.",
          en: "They're often made as a family, especially during holidays and celebrations: everyone has a job, making the dough, cooking the filling or shaping the croquettes. The recipe is often passed down from mother to daughter and from grandmother to granddaughter.",
          es: "Se suelen preparar en familia, sobre todo en las fiestas y celebraciones: cada uno tiene su tarea, hacer la masa, cocinar el relleno o dar forma a las croquetas. La receta suele pasar de madre a hija y de abuela a nieta."
        },
        funFacts: {
          fr: [
            "« İçli köfte » veut dire littéralement « boulette farcie ». Elles sont surtout populaires dans le sud-est et l'est de l'Anatolie.",
            "Les réussir demande de la patience et de l'adresse : il faut former une coque de boulgour très fine, la remplir et la refermer sans la casser ! Selon les régions, on les fait frire jusqu'à ce qu'elles soient dorées et croustillantes, ou on les fait bouillir."
          ],
          en: [
            "“İçli köfte” literally means “stuffed meatball”. They're especially popular in south-eastern and eastern Anatolia.",
            "Getting them right takes patience and skill: you have to shape a very thin bulgur shell, fill it and close it without breaking it! Depending on the region, they're fried until golden and crispy, or boiled."
          ],
          es: [
            "«İçli köfte» significa literalmente «albóndiga rellena». Son muy populares sobre todo en el sureste y el este de Anatolia.",
            "Que salgan bien requiere paciencia y habilidad: ¡hay que formar una cáscara de bulgur muy fina, rellenarla y cerrarla sin que se rompa! Según la región, se fríen hasta que quedan doradas y crujientes, o se hierven."
          ]
        }
      },

      /* ----- Recette 4 : Yaprak sarma ----- */
      {
        plat: "Yaprak sarma",
        illustration: "yaprak-sarma",
        platTraduction: { fr: "feuilles de vigne farcies", en: "stuffed vine leaves", es: "hojas de parra rellenas" },
        categorie: "entrée",
        gout: "salé",
        vegetarien: true,
        temps: { fr: "1 h 25 à 1 h 50", en: "1 hr 25 to 1 hr 50 min", es: "De 1 h 25 a 1 h 50 min" },
        difficulte: "difficile",

        etudiant: "Sümeyye",
        ville: "",
        phrasePerso: "",
        photoEtudiant: "",

        motsCles: ["riz", "oignon", "olive", "citron", "tomate"],

        personnes: 5,                 // de 4 à 6 personnes
        ingredients: [
          { quantite: 350,  unite: "g",       nom: { fr: "feuilles de vigne en saumure", en: "vine leaves in brine", es: "hojas de parra en salmuera" } },
          { quantite: 300,  unite: "g",       nom: { fr: "riz", en: "rice", es: "arroz" } },
          { quantite: 2,    unite: "",        nom: { fr: "oignons", en: "onions", es: "cebollas" } },
          { quantite: 120,  unite: "ml",      nom: { fr: "huile d'olive", en: "olive oil", es: "aceite de oliva" } },
          { quantite: 1,    unite: "c. à s.", nom: { fr: "concentré de tomate", en: "tomato paste", es: "concentrado de tomate" } },
          { quantite: null, unite: "",        nom: { fr: "persil et aneth frais", en: "fresh parsley and dill", es: "perejil y eneldo frescos" } },
          { quantite: null, unite: "",        nom: { fr: "menthe séchée", en: "dried mint", es: "hierbabuena seca" } },
          { quantite: null, unite: "",        nom: { fr: "sel, poivre noir et piment en flocons", en: "salt, black pepper and chilli flakes", es: "sal, pimienta negra y guindilla en copos" } },
          { quantite: 1,    unite: "",        nom: { fr: "citron", en: "lemon", es: "limón" } },
          { quantite: 500,  unite: "ml",      nom: { fr: "eau chaude", en: "hot water", es: "agua caliente" } }
        ],
        etapes: {
          fr: [
            "Rincer les feuilles de vigne et les faire tremper dans de l'eau chaude pour enlever l'excès de sel.",
            "Hacher finement les oignons et les faire revenir dans l'huile d'olive.",
            "Ajouter le riz, le concentré de tomate et les épices.",
            "Incorporer le persil, l'aneth et la menthe hachés.",
            "Poser chaque feuille de vigne à plat, nervures vers le haut.",
            "Mettre un peu de farce au centre de chaque feuille.",
            "Rabattre les côtés vers l'intérieur et rouler la feuille bien serrée.",
            "Ranger les rouleaux bien serrés dans une marmite.",
            "Ajouter des rondelles de citron et l'eau chaude.",
            "Laisser cuire à feu doux jusqu'à ce que le riz soit tendre."
          ],
          en: [
            "Rinse the vine leaves and soak them in hot water to remove the excess salt.",
            "Finely chop the onions and fry them in the olive oil.",
            "Add the rice, the tomato paste and the spices.",
            "Stir in the chopped parsley, dill and mint.",
            "Lay each vine leaf flat, veins facing up.",
            "Put a little filling in the middle of each leaf.",
            "Fold the sides inwards and roll the leaf up tightly.",
            "Pack the rolls tightly into a pot.",
            "Add slices of lemon and the hot water.",
            "Cook over a low heat until the rice is tender."
          ],
          es: [
            "Enjuagar las hojas de parra y ponerlas en remojo en agua caliente para quitarles el exceso de sal.",
            "Picar finamente las cebollas y sofreírlas en el aceite de oliva.",
            "Añadir el arroz, el concentrado de tomate y las especias.",
            "Incorporar el perejil, el eneldo y la hierbabuena picados.",
            "Extender cada hoja de parra, con las nervaduras hacia arriba.",
            "Poner un poco de relleno en el centro de cada hoja.",
            "Doblar los lados hacia dentro y enrollar la hoja bien apretada.",
            "Colocar los rollitos bien apretados en una olla.",
            "Añadir rodajas de limón y el agua caliente.",
            "Dejar cocer a fuego suave hasta que el arroz esté tierno."
          ]
        },
        occasions: {
          fr: "On en prépare souvent pour les fêtes religieuses, les réunions de famille et les grandes occasions. C'est un symbole d'hospitalité et de partage : on s'assoit tous ensemble pour préparer la farce et rouler chaque feuille à la main, ce qui demande beaucoup de patience.",
          en: "They're often made for religious holidays, family gatherings and special occasions. They're a symbol of hospitality and sharing: everyone sits down together to make the filling and roll each leaf by hand, which takes a lot of patience.",
          es: "Se suelen preparar para las fiestas religiosas, las reuniones familiares y las grandes ocasiones. Son un símbolo de hospitalidad y de compartir: todos se sientan juntos a preparar el relleno y a enrollar cada hoja a mano, lo que requiere mucha paciencia."
        },
        funFacts: {
          fr: [
            "« Sarma » vient du verbe turc « sarmak », qui veut dire « envelopper ». On trouve des plats très proches dans les Balkans, au Moyen-Orient et autour de la Méditerranée : la trace de siècles d'échanges entre les cultures de l'ancien Empire ottoman.",
            "En Turquie, il en existe deux versions très populaires : la « zeytinyağlı sarma », au riz, aux herbes et à l'huile d'olive, servie froide (c'est celle de cette recette) ; et l'« etli sarma », avec de la viande hachée et du riz, servie chaude."
          ],
          en: [
            "“Sarma” comes from the Turkish verb “sarmak”, which means “to wrap”. Very similar dishes are found in the Balkans, the Middle East and around the Mediterranean: the trace of centuries of exchanges between the cultures of the former Ottoman Empire.",
            "In Turkey, there are two very popular versions: “zeytinyağlı sarma”, with rice, herbs and olive oil, served cold (the one in this recipe); and “etli sarma”, with minced meat and rice, served hot."
          ],
          es: [
            "«Sarma» viene del verbo turco «sarmak», que significa «envolver». Hay platos muy parecidos en los Balcanes, en Oriente Próximo y alrededor del Mediterráneo: la huella de siglos de intercambios entre las culturas del antiguo Imperio otomano.",
            "En Turquía hay dos versiones muy populares: la «zeytinyağlı sarma», con arroz, hierbas y aceite de oliva, que se sirve fría (la de esta receta); y la «etli sarma», con carne picada y arroz, que se sirve caliente."
          ]
        }
      }

    ]
  },

  /* ---------------------- FRANCE ---------------------- */
  {
    code: "250",
    illustration: "couverture-france",   // le dessin de la couverture du carnet
    pays: { fr: "France", en: "France", es: "Francia" },
    couleur: "bleu-egeen",
    bonjour: "Bonjour\u202f!",
    bonjourPrononciation: "",
    conseils: {
      fr: [
        "Près de Marseille, va marcher dans les calanques tôt le matin, avec de l'eau et de bonnes chaussures. L'été, l'accès à la calanque de Sugiton se réserve en ligne : c'est gratuit.",
        "Dis toujours « bonjour » en entrant dans une boutique, avant même de poser ta question : c'est le petit mot magique qui change tout l'accueil !",
        "Tu as moins de 26 ans et tu habites dans l'Union européenne ? Les musées nationaux, comme le Louvre, sont gratuits pour toi : garde ta carte d'identité sur toi."
      ],
      en: [
        "Near Marseille, go hiking in the calanques early in the morning, with water and good shoes. In summer, you have to book online to visit the Sugiton calanque: it's free.",
        "Always say “bonjour” when you walk into a shop, before you even ask your question: it's the little magic word that changes the whole welcome!",
        "Are you under 26 and living in the European Union? National museums such as the Louvre are free for you: keep your ID with you."
      ],
      es: [
        "Cerca de Marsella, sal a caminar por las calanques temprano, con agua y buen calzado. En verano, el acceso a la calanque de Sugiton se reserva en línea: es gratis.",
        "Di siempre «bonjour» al entrar en una tienda, incluso antes de hacer tu pregunta: ¡es la palabra mágica que lo cambia todo!",
        "¿Tienes menos de 26 años y vives en la Unión Europea? Los museos nacionales, como el Louvre, son gratis para ti: lleva tu documento de identidad."
      ]
    },

    // Les recettes de ce pays (une ou plusieurs, séparées par une virgule)
    recettes: [

      /* ----- Soupe au pistou ----- */
      {
        plat: "Soupe au pistou",
        illustration: "soupe-au-pistou",
        platTraduction: { fr: "", en: "vegetable soup with basil and garlic", es: "sopa de verduras con albahaca y ajo" },
        categorie: "plat",
        gout: "salé",
        vegetarien: true,
        temps: { fr: "1 h 45", en: "1 hr 45 min", es: "1 h 45 min" },
        difficulte: "facile",

        etudiant: "Gilbert",
        ville: "Marseille (Provence)",
        phrasePerso: "",
        photoEtudiant: "",

        motsCles: ["haricots rouges", "tomate", "pomme de terre", "pâtes", "basilic", "olive", "fromage"],

        personnes: 6,
        ingredients: [
          { titre: { fr: "Pour la soupe", en: "For the soup", es: "Para la sopa" } },
          { quantite: 250, unite: "g", nom: { fr: "haricots blancs frais écossés", en: "fresh shelled white beans", es: "alubias blancas frescas desgranadas" } },
          { quantite: 250, unite: "g", nom: { fr: "haricots rouges frais écossés", en: "fresh shelled red beans", es: "alubias rojas frescas desgranadas" } },
          { quantite: 250, unite: "g", nom: { fr: "haricots verts plats", en: "flat green beans", es: "judías verdes planas" } },
          { quantite: 300, unite: "g", nom: { fr: "pommes de terre", en: "potatoes", es: "patatas" } },
          { quantite: 2, unite: "", nom: { fr: "courgettes", en: "courgettes", es: "calabacines" } },
          { quantite: 2, unite: "", nom: { fr: "carottes", en: "carrots", es: "zanahorias" } },
          { quantite: 3, unite: "", nom: { fr: "tomates", en: "tomatoes", es: "tomates" } },
          { quantite: 1, unite: "", nom: { fr: "oignon", en: "onion", es: "cebolla" } },
          { quantite: 2.5, unite: "l", nom: { fr: "eau", en: "water", es: "agua" } },
          { quantite: 150, unite: "g", nom: { fr: "petites pâtes (coudes ou coquillettes)", en: "small pasta (elbows or shells)", es: "pasta pequeña (coditos o conchitas)" } },
          { quantite: null, unite: "", nom: { fr: "sel et poivre", en: "salt and pepper", es: "sal y pimienta" } },
          { titre: { fr: "Pour le pistou", en: "For the pistou", es: "Para el pistou" } },
          { quantite: 4, unite: "", nom: { fr: "gousses d'ail", en: "garlic cloves", es: "dientes de ajo" } },
          { quantite: 1, unite: "", nom: { fr: "gros bouquet de basilic", en: "large bunch of basil", es: "manojo grande de albahaca" } },
          { quantite: 100, unite: "g", nom: { fr: "parmesan râpé", en: "grated Parmesan", es: "parmesano rallado" } },
          { quantite: 100, unite: "ml", nom: { fr: "huile d'olive", en: "olive oil", es: "aceite de oliva" } }
        ],
        etapes: {
          fr: [
            "Coupe l'oignon, les carottes, les courgettes, les pommes de terre et les tomates en petits dés, et les haricots verts en tronçons.",
            "Mets l'eau, les haricots blancs et rouges, l'oignon et les carottes dans une grande marmite. Fais cuire 30 minutes à petits bouillons.",
            "Ajoute tous les autres légumes et le sel, puis laisse cuire encore 30 minutes.",
            "Verse les pâtes et poursuis la cuisson 10 à 12 minutes : la soupe doit être bien épaisse.",
            "Pendant ce temps, pile l'ail et le basilic au mortier, ajoute le parmesan, puis l'huile petit à petit.",
            "Hors du feu, sers la soupe et laisse chacun ajouter une cuillerée de pistou dans son assiette. Ne fais jamais bouillir le pistou : il perdrait son parfum."
          ],
          en: [
            "Dice the onion, carrots, courgettes, potatoes and tomatoes, and cut the green beans into short pieces.",
            "Put the water, white and red beans, onion and carrots in a large pot. Simmer for 30 minutes.",
            "Add all the other vegetables and the salt, then cook for another 30 minutes.",
            "Add the pasta and cook for another 10 to 12 minutes: the soup should be nice and thick.",
            "Meanwhile, pound the garlic and basil in a mortar, add the Parmesan, then the oil little by little.",
            "Off the heat, serve the soup and let everyone stir a spoonful of pistou into their bowl. Never boil the pistou: it would lose its fragrance."
          ],
          es: [
            "Corta la cebolla, las zanahorias, los calabacines, las patatas y los tomates en daditos, y las judías verdes en trozos.",
            "Pon el agua, las alubias blancas y rojas, la cebolla y las zanahorias en una olla grande. Cuece 30 minutos a fuego suave.",
            "Añade las demás verduras y la sal, y deja cocer otros 30 minutos.",
            "Echa la pasta y cuece de 10 a 12 minutos más: la sopa debe quedar bien espesa.",
            "Mientras tanto, maja el ajo y la albahaca en un mortero, añade el parmesano y luego el aceite poco a poco.",
            "Fuera del fuego, sirve la sopa y deja que cada uno añada una cucharada de pistou a su plato. Nunca hiervas el pistou: perdería su aroma."
          ]
        },
        occasions: {
          fr: "C'est la grande soupe de l'été, quand les haricots frais et le basilic arrivent au marché. On la prépare dans une énorme marmite pour toute la famille, et elle est encore meilleure tiède, ou le lendemain.",
          en: "It's the great summer soup, when fresh beans and basil reach the market. People make it in a huge pot for the whole family, and it's even better lukewarm, or the next day.",
          es: "Es la gran sopa del verano, cuando llegan al mercado las alubias frescas y la albahaca. Se prepara en una olla enorme para toda la familia, y está aún más rica templada, o al día siguiente."
        },
        funFacts: {
          fr: [
            "« Pistou » vient du mot provençal qui veut dire « pilé » : c'est le cousin du pesto de Gênes, mais sans pignons de pin.",
            "L'été, beaucoup de villages organisent une grande soupe au pistou sur la place : on s'assoit à de longues tables, et on apporte souvent sa propre assiette et ses couverts."
          ],
          en: [
            "“Pistou” comes from the Provençal word for “pounded”: it's a cousin of Genoese pesto, but without pine nuts.",
            "In summer, many villages hold a big pistou soup evening in the square: everyone sits at long tables, often bringing their own bowl and cutlery."
          ],
          es: [
            "«Pistou» viene de la palabra provenzal que significa «majado»: es primo del pesto de Génova, pero sin piñones.",
            "En verano, muchos pueblos organizan una gran sopa de pistou en la plaza: todos se sientan en largas mesas y a menudo llevan su propio plato y sus cubiertos."
          ]
        }
      },

      /* ----- Grand aïoli ----- */
      {
        plat: "Grand aïoli",
        illustration: "grand-aioli",
        platTraduction: { fr: "", en: "salt cod and vegetables with garlic sauce", es: "bacalao y verduras con salsa de ajo" },
        categorie: "plat",
        gout: "salé",
        vegetarien: false,
        temps: {
          fr: "1 h 30 (+ 24 h de dessalage de la morue)",
          en: "1 hr 30 min (+ 24 hr to desalt the cod)",
          es: "1 h 30 min (+ 24 h para desalar el bacalao)"
        },
        difficulte: "intermédiaire",

        etudiant: "Gilbert",
        ville: "Marseille (Provence)",
        phrasePerso: "",
        photoEtudiant: "",

        motsCles: ["poisson", "pomme de terre", "œuf", "olive", "citron"],

        personnes: 6,
        ingredients: [
          { titre: { fr: "Pour le plat", en: "For the platter", es: "Para la fuente" } },
          { quantite: 900, unite: "g", nom: { fr: "morue salée", en: "salt cod", es: "bacalao salado" } },
          { quantite: 500, unite: "g", nom: { fr: "bulots cuits", en: "cooked whelks", es: "buccinos cocidos (caracoles de mar)" } },
          { quantite: 900, unite: "g", nom: { fr: "pommes de terre", en: "potatoes", es: "patatas" } },
          { quantite: 6, unite: "", nom: { fr: "carottes", en: "carrots", es: "zanahorias" } },
          { quantite: 500, unite: "g", nom: { fr: "haricots verts", en: "green beans", es: "judías verdes" } },
          { quantite: 1, unite: "", nom: { fr: "chou-fleur", en: "cauliflower", es: "coliflor" } },
          { quantite: 6, unite: "", nom: { fr: "œufs", en: "eggs", es: "huevos" } },
          { titre: { fr: "Pour la sauce aïoli", en: "For the aïoli sauce", es: "Para la salsa alioli" } },
          { quantite: 6, unite: "", nom: { fr: "gousses d'ail", en: "garlic cloves", es: "dientes de ajo" } },
          { quantite: 2, unite: "", nom: { fr: "jaunes d'œufs", en: "egg yolks", es: "yemas de huevo" } },
          { quantite: 400, unite: "ml", nom: { fr: "huile d'olive", en: "olive oil", es: "aceite de oliva" } },
          { quantite: 0.5, unite: "", nom: { fr: "citron", en: "lemon", es: "limón" } },
          { quantite: null, unite: "", nom: { fr: "sel", en: "salt", es: "sal" } }
        ],
        etapes: {
          fr: [
            "La veille, mets la morue à dessaler dans un grand saladier d'eau froide au réfrigérateur, et change l'eau 4 ou 5 fois.",
            "Fais cuire les légumes séparément à l'eau salée : 20 minutes pour les pommes de terre, 15 pour les carottes et le chou-fleur, 8 pour les haricots verts.",
            "Fais durcir les œufs 10 minutes. Couvre la morue d'eau froide, chauffe doucement et laisse-la pocher 8 à 10 minutes sans faire bouillir.",
            "Pour la sauce, pile l'ail avec une pincée de sel jusqu'à obtenir une pâte, puis mélange-la avec les jaunes d'œufs.",
            "Ajoute l'huile en filet très fin, sans cesser de tourner, jusqu'à ce que la sauce soit bien ferme. Termine par le jus de citron.",
            "Dispose la morue au centre d'un grand plat, entourée des légumes, des œufs et des bulots. Sers tiède, avec l'aïoli au milieu de la table."
          ],
          en: [
            "The day before, leave the cod to desalt in a large bowl of cold water in the fridge, changing the water 4 or 5 times.",
            "Boil the vegetables separately in salted water: 20 minutes for the potatoes, 15 for the carrots and cauliflower, 8 for the green beans.",
            "Hard-boil the eggs for 10 minutes. Cover the cod with cold water, heat gently and poach for 8 to 10 minutes without letting it boil.",
            "For the sauce, pound the garlic with a pinch of salt to a paste, then mix it with the egg yolks.",
            "Add the oil in a very thin stream, stirring all the time, until the sauce is nice and firm. Finish with the lemon juice.",
            "Arrange the cod in the middle of a large platter, surrounded by the vegetables, eggs and whelks. Serve warm, with the aïoli in the middle of the table."
          ],
          es: [
            "La víspera, pon el bacalao a desalar en un bol grande de agua fría en la nevera y cambia el agua 4 o 5 veces.",
            "Cuece las verduras por separado en agua con sal: 20 minutos las patatas, 15 las zanahorias y la coliflor, 8 las judías verdes.",
            "Cuece los huevos 10 minutos. Cubre el bacalao con agua fría, calienta suavemente y escálfalo de 8 a 10 minutos sin que hierva.",
            "Para la salsa, maja el ajo con una pizca de sal hasta obtener una pasta y mézclala con las yemas.",
            "Añade el aceite en un hilo muy fino, sin dejar de remover, hasta que la salsa esté bien firme. Termina con el zumo de limón.",
            "Coloca el bacalao en el centro de una fuente grande, rodeado de las verduras, los huevos y los buccinos. Sirve templado, con el alioli en medio de la mesa."
          ]
        },
        occasions: {
          fr: "C'est le repas du Vendredi saint, quand on ne mange pas de viande. On le retrouve aussi l'été, partagé par tout le village sur la place à la fin de la fête votive.",
          en: "It's the Good Friday meal, when people don't eat meat. It also appears in summer, shared by the whole village in the square at the end of the local festival.",
          es: "Es la comida del Viernes Santo, cuando no se come carne. También aparece en verano, compartida por todo el pueblo en la plaza al final de las fiestas."
        },
        funFacts: {
          fr: [
            "Le nom vient de deux mots provençaux, « ai » (ail) et « òli » (huile) : le mot désigne à la fois la sauce et tout le plat.",
            "L'écrivain Frédéric Mistral, prix Nobel de littérature, aimait tellement ce plat qu'il a donné son nom à un journal en provençal : « L'Aiòli », créé en 1891."
          ],
          en: [
            "The name comes from two Provençal words, “ai” (garlic) and “òli” (oil): it means both the sauce and the whole dish.",
            "The writer Frédéric Mistral, winner of the Nobel Prize in Literature, loved this dish so much that he named a Provençal-language newspaper after it: “L'Aiòli”, founded in 1891."
          ],
          es: [
            "El nombre viene de dos palabras provenzales, «ai» (ajo) y «òli» (aceite): designa a la vez la salsa y el plato entero.",
            "Al escritor Frédéric Mistral, premio Nobel de Literatura, le gustaba tanto este plato que le puso su nombre a un periódico en provenzal: «L'Aiòli», creado en 1891."
          ]
        }
      },

      /* ----- Bouillabaisse ----- */
      {
        plat: "Bouillabaisse",
        illustration: "bouillabaisse",
        platTraduction: { fr: "", en: "Marseille fish stew", es: "guiso marsellés de pescado" },
        categorie: "plat",
        gout: "salé",
        vegetarien: false,
        temps: { fr: "2 h", en: "2 hr", es: "2 h" },
        difficulte: "difficile",

        etudiant: "Gilbert",
        ville: "Marseille (Provence)",
        phrasePerso: "",
        photoEtudiant: "",

        motsCles: ["poisson", "tomate", "pomme de terre", "oignon", "olive", "piment", "œuf"],

        personnes: 6,
        ingredients: [
          { titre: { fr: "Pour le bouillon et les poissons", en: "For the broth and the fish", es: "Para el caldo y los pescados" } },
          { quantite: 1000, unite: "g", nom: { fr: "petits poissons de roche (pour le bouillon)", en: "small rockfish (for the broth)", es: "pescaditos de roca (para el caldo)" } },
          { quantite: 2000, unite: "g", nom: { fr: "poissons entiers vidés, au moins 4 sortes (rascasse, vive, saint-pierre, congre, grondin…)", en: "whole gutted fish, at least 4 kinds (scorpion fish, weever, John Dory, conger, gurnard…)", es: "pescados enteros limpios, al menos 4 tipos (cabracho, araña, gallo de San Pedro, congrio, rubio…)" } },
          { quantite: 1000, unite: "g", nom: { fr: "pommes de terre", en: "potatoes", es: "patatas" } },
          { quantite: 4, unite: "", nom: { fr: "tomates", en: "tomatoes", es: "tomates" } },
          { quantite: 2, unite: "", nom: { fr: "oignons", en: "onions", es: "cebollas" } },
          { quantite: 6, unite: "", nom: { fr: "gousses d'ail", en: "garlic cloves", es: "dientes de ajo" } },
          { quantite: 1, unite: "", nom: { fr: "bulbe de fenouil", en: "fennel bulb", es: "bulbo de hinojo" } },
          { quantite: 1, unite: "", nom: { fr: "zeste d'orange", en: "strip of orange zest", es: "tira de piel de naranja" } },
          { quantite: 100, unite: "ml", nom: { fr: "huile d'olive", en: "olive oil", es: "aceite de oliva" } },
          { quantite: 2.5, unite: "l", nom: { fr: "eau", en: "water", es: "agua" } },
          { quantite: 2, unite: "", nom: { fr: "doses de safran", en: "sachets of saffron", es: "sobres de azafrán" } },
          { quantite: null, unite: "", nom: { fr: "sel et poivre", en: "salt and pepper", es: "sal y pimienta" } },
          { titre: { fr: "Pour la rouille et les croûtons", en: "For the rouille and the croutons", es: "Para la rouille y el pan tostado" } },
          { quantite: 2, unite: "", nom: { fr: "gousses d'ail", en: "garlic cloves", es: "dientes de ajo" } },
          { quantite: 1, unite: "", nom: { fr: "petit piment rouge", en: "small red chilli", es: "guindilla roja pequeña" } },
          { quantite: 1, unite: "", nom: { fr: "jaune d'œuf", en: "egg yolk", es: "yema de huevo" } },
          { quantite: 200, unite: "ml", nom: { fr: "huile d'olive", en: "olive oil", es: "aceite de oliva" } },
          { quantite: 1, unite: "", nom: { fr: "baguette", en: "baguette", es: "barra de pan" } }
        ],
        etapes: {
          fr: [
            "Fais revenir les oignons, l'ail, le fenouil et les tomates coupés dans l'huile d'olive. Ajoute les petits poissons de roche et remue 10 minutes.",
            "Verse l'eau, ajoute le zeste d'orange, le sel et le poivre, et laisse bouillir 30 minutes. Passe ce bouillon en écrasant bien, pour ne garder que le liquide.",
            "Remets le bouillon dans la marmite avec le safran et les pommes de terre en grosses rondelles. Fais cuire 10 minutes à gros bouillons.",
            "Ajoute les poissons à chair ferme (congre, rascasse), puis, 5 minutes après, les plus fragiles (saint-pierre, grondin). Laisse encore 8 minutes.",
            "Pour la rouille, pile l'ail et le piment, ajoute le jaune d'œuf, puis monte la sauce avec l'huile versée en filet. Fais griller des tranches de baguette.",
            "Sers dans deux plats : le bouillon avec les croûtons et la rouille d'un côté, les poissons et les pommes de terre de l'autre."
          ],
          en: [
            "Fry the chopped onions, garlic, fennel and tomatoes in the olive oil. Add the small rockfish and stir for 10 minutes.",
            "Pour in the water, add the orange zest, salt and pepper, and boil for 30 minutes. Strain the broth, pressing well, to keep only the liquid.",
            "Return the broth to the pot with the saffron and the thickly sliced potatoes. Boil hard for 10 minutes.",
            "Add the firm-fleshed fish (conger, scorpion fish), then 5 minutes later the more delicate ones (John Dory, gurnard). Cook for another 8 minutes.",
            "For the rouille, pound the garlic and chilli, add the egg yolk, then whisk in the oil in a thin stream. Toast slices of baguette.",
            "Serve in two dishes: the broth with the croutons and rouille in one, the fish and potatoes in the other."
          ],
          es: [
            "Sofríe las cebollas, el ajo, el hinojo y los tomates troceados en el aceite. Añade los pescaditos de roca y remueve 10 minutos.",
            "Vierte el agua, añade la piel de naranja, la sal y la pimienta, y hierve 30 minutos. Cuela el caldo apretando bien para quedarte solo con el líquido.",
            "Vuelve a poner el caldo en la olla con el azafrán y las patatas en rodajas gruesas. Cuece 10 minutos a fuego fuerte.",
            "Añade los pescados de carne firme (congrio, cabracho) y, 5 minutos después, los más delicados (gallo de San Pedro, rubio). Deja 8 minutos más.",
            "Para la rouille, maja el ajo y la guindilla, añade la yema y monta la salsa con el aceite en un hilo. Tuesta rebanadas de pan.",
            "Sirve en dos fuentes: el caldo con el pan y la rouille por un lado, los pescados y las patatas por otro."
          ]
        },
        occasions: {
          fr: "On la prépare pour les grands repas entre amis ou en famille, au retour du marché aux poissons. C'est un plat qui ne se fait jamais pour deux : il faut une grande tablée !",
          en: "It's made for big meals with friends or family, straight from the fish market. You never make it for two: you need a big table of guests!",
          es: "Se prepara para las grandes comidas con amigos o en familia, al volver del mercado de pescado. Nunca se hace para dos: ¡hace falta una mesa llena!"
        },
        funFacts: {
          fr: [
            "Le nom vient du provençal et raconte la recette : « quand ça bout, on baisse » le feu. À l'origine, c'était le repas des pêcheurs, avec les poissons qu'ils n'arrivaient pas à vendre.",
            "En 1980, des restaurateurs de Marseille ont écrit une charte pour défendre la vraie recette : il faut au moins quatre poissons différents, découpés devant les clients."
          ],
          en: [
            "The name comes from Provençal and tells you the recipe: “when it boils, lower” the heat. It began as a fishermen's meal, made with the fish they couldn't sell.",
            "In 1980, restaurant owners in Marseille wrote a charter to protect the real recipe: it takes at least four different fish, cut up in front of the guests."
          ],
          es: [
            "El nombre viene del provenzal y cuenta la receta: «cuando hierve, baja» el fuego. Al principio era la comida de los pescadores, hecha con el pescado que no conseguían vender.",
            "En 1980, unos restauradores de Marsella escribieron una carta para defender la receta auténtica: hacen falta al menos cuatro pescados distintos, cortados delante de los clientes."
          ]
        }
      }

    ]
  },

  /* ---------------------- INDONÉSIE ---------------------- */
  {
    code: "360",
    illustration: "couverture-indonesie",   // le dessin de la couverture du carnet
    pays: { fr: "Indonésie", en: "Indonesia", es: "Indonesia" },
    couleur: "olive",
    bonjour: "Selamat siang!",
    bonjourPrononciation: "",
    conseils: {
      fr: [
        "Visite les temples de Prambanan, près de Yogyakarta, en fin d'après-midi : les tours de pierre prennent une couleur dorée au coucher du soleil.",
        "Donne, reçois et mange toujours avec la main droite : la gauche est considérée comme impolie. Et on enlève ses chaussures avant d'entrer chez quelqu'un.",
        "Pour Java et Bali, pars plutôt entre mai et septembre, pendant la saison sèche. Évite la semaine de Lebaran : des millions de personnes rentrent dans leur famille et les transports sont pleins."
      ],
      en: [
        "Visit the Prambanan temples, near Yogyakarta, in the late afternoon: the stone towers turn golden at sunset.",
        "Always give, receive and eat with your right hand: the left one is considered rude. And take off your shoes before entering someone's home.",
        "For Java and Bali, go between May and September, in the dry season. Avoid the week of Lebaran: millions of people travel home to their families and transport is packed."
      ],
      es: [
        "Visita los templos de Prambanan, cerca de Yogyakarta, al final de la tarde: las torres de piedra se vuelven doradas al atardecer.",
        "Da, recibe y come siempre con la mano derecha: la izquierda se considera de mala educación. Y quítate los zapatos antes de entrar en casa de alguien.",
        "Para Java y Bali, ve mejor entre mayo y septiembre, en la estación seca. Evita la semana de Lebaran: millones de personas vuelven con su familia y los transportes van llenos."
      ]
    },

    // Les recettes de ce pays (une ou plusieurs, séparées par une virgule)
    recettes: [

      /* ----- Biji ketapang ----- */
      {
        plat: "Biji ketapang",
        illustration: "biji-ketapang",
        platTraduction: { fr: "biscuits croquants à la noix de coco", en: "crunchy coconut biscuits", es: "galletitas crujientes de coco" },
        categorie: "dessert",
        gout: "sucré",
        vegetarien: true,
        temps: { fr: "1 h à 1 h 15", en: "1 hr to 1 hr 15 min", es: "De 1 h a 1 h 15 min" },
        difficulte: "facile",

        etudiant: "Yanti",
        ville: "",
        phrasePerso: "",
        photoEtudiant: "",

        motsCles: ["farine", "œuf"],

        personnes: 8,
        ingredients: [
          { quantite: 500, unite: "g", nom: { fr: "farine de blé", en: "wheat flour", es: "harina de trigo" } },
          { quantite: 125, unite: "g", nom: { fr: "noix de coco râpée", en: "desiccated coconut", es: "coco rallado" } },
          { quantite: 125, unite: "g", nom: { fr: "sucre", en: "sugar", es: "azúcar" } },
          { quantite: 125, unite: "g", nom: { fr: "beurre ou margarine fondu", en: "melted butter or margarine", es: "mantequilla o margarina derretida" } },
          { quantite: 1, unite: "", nom: { fr: "œuf", en: "egg", es: "huevo" } },
          { quantite: 160, unite: "ml", nom: { fr: "lait de coco", en: "coconut milk", es: "leche de coco" } },
          { quantite: 0.5, unite: "c. à c.", nom: { fr: "extrait de vanille", en: "vanilla extract", es: "extracto de vainilla" } },
          { quantite: 1, unite: "pincée", nom: { fr: "sel", en: "salt", es: "sal" } },
          { quantite: 1, unite: "l", nom: { fr: "huile pour la friture", en: "oil for frying", es: "aceite para freír" } }
        ],
        etapes: {
          fr: [
            "Fais griller la noix de coco à sec dans une poêle, à feu doux, en remuant, jusqu'à ce qu'elle soit bien sèche et légèrement dorée.",
            "Fouette l'œuf avec le sucre, puis ajoute le beurre fondu tiédi, la vanille et le sel.",
            "Ajoute la farine et la noix de coco, puis le lait de coco petit à petit : la pâte doit être souple, mais ne pas coller.",
            "Roule la pâte en longs boudins de la grosseur d'un doigt, puis coupe-les en biais tous les centimètres pour former de petites graines.",
            "Fais-les frire par petites quantités dans l'huile à feu moyen-doux, en remuant, jusqu'à ce qu'elles soient dorées partout.",
            "Égoutte-les sur du papier absorbant. Une fois froides et croquantes, garde-les dans un bocal bien fermé."
          ],
          en: [
            "Toast the coconut in a dry pan over a low heat, stirring, until very dry and lightly golden.",
            "Whisk the egg with the sugar, then add the cooled melted butter, the vanilla and the salt.",
            "Add the flour and coconut, then the coconut milk little by little: the dough should be soft but not sticky.",
            "Roll the dough into long ropes as thick as a finger, then cut them diagonally every centimetre to make little seed shapes.",
            "Fry them in small batches in the oil over a medium-low heat, stirring, until golden all over.",
            "Drain them on kitchen paper. Once cold and crunchy, keep them in a tightly closed jar."
          ],
          es: [
            "Tuesta el coco en una sartén sin grasa, a fuego suave y removiendo, hasta que esté muy seco y ligeramente dorado.",
            "Bate el huevo con el azúcar y añade la mantequilla derretida templada, la vainilla y la sal.",
            "Añade la harina y el coco, y luego la leche de coco poco a poco: la masa debe quedar blanda, pero no pegarse.",
            "Haz cilindros largos del grosor de un dedo y córtalos en diagonal cada centímetro para formar pequeñas semillas.",
            "Fríelas en pequeñas tandas en el aceite a fuego medio-bajo, removiendo, hasta que estén doradas por todos lados.",
            "Escúrrelas sobre papel absorbente. Cuando estén frías y crujientes, guárdalas en un bote bien cerrado."
          ]
        },
        occasions: {
          fr: "On les mange pour l'Aïd el-Fitr, appelé Lebaran, la grande fête qui marque la fin du ramadan. Chaque maison remplit des bocaux de biscuits, pour accueillir la famille et les voisins qui passent les uns après les autres.",
          en: "People eat them for Eid al-Fitr, called Lebaran, the great celebration that marks the end of Ramadan. Every home fills jars with biscuits to welcome the relatives and neighbours who drop by one after another.",
          es: "Se comen en el Eid al-Fitr, llamado Lebaran, la gran fiesta que marca el final del ramadán. Cada casa llena botes de galletas para recibir a la familia y a los vecinos que van pasando uno tras otro."
        },
        funFacts: {
          fr: [
            "Elles tiennent leur nom du ketapang, l'amandier tropical : on les découpe pour qu'elles ressemblent à ses graines. C'est une spécialité des Betawi, les habitants d'origine de Jakarta.",
            "Pour Lebaran, des millions de personnes font le « mudik », le voyage de retour vers leur village. On se demande pardon pour les erreurs de l'année, puis on ouvre les bocaux de biscuits !"
          ],
          en: [
            "They're named after the ketapang, the tropical almond tree: they're cut to look like its seeds. They're a speciality of the Betawi, the original inhabitants of Jakarta.",
            "For Lebaran, millions of people make the “mudik”, the journey back to their home village. Everyone asks forgiveness for the year's mistakes, then the biscuit jars are opened!"
          ],
          es: [
            "Deben su nombre al ketapang, el almendro tropical: se cortan para que parezcan sus semillas. Son una especialidad de los betawi, los habitantes originarios de Yakarta.",
            "Para Lebaran, millones de personas hacen el «mudik», el viaje de vuelta a su pueblo. Todos se piden perdón por los errores del año, ¡y luego se abren los botes de galletas!"
          ]
        }
      },

      /* ----- Tinutuan ----- */
      {
        plat: "Tinutuan",
        illustration: "tinutuan",
        platTraduction: { fr: "bouillie de riz aux légumes de Manado", en: "Manado rice porridge with vegetables", es: "gachas de arroz con verduras de Manado" },
        categorie: "plat",
        gout: "salé",
        vegetarien: true,
        temps: { fr: "1 h", en: "1 hr", es: "1 h" },
        difficulte: "facile",

        etudiant: "",
        ville: "",
        phrasePerso: "",
        photoEtudiant: "",

        motsCles: ["riz", "basilic", "piment"],

        personnes: 4,
        ingredients: [
          { quantite: 150, unite: "g", nom: { fr: "riz", en: "rice", es: "arroz" } },
          { quantite: 1.25, unite: "l", nom: { fr: "eau", en: "water", es: "agua" } },
          { quantite: 1, unite: "", nom: { fr: "tige de citronnelle écrasée", en: "crushed lemongrass stalk", es: "tallo de citronela machacado" } },
          { quantite: 300, unite: "g", nom: { fr: "courge ou potiron", en: "squash or pumpkin", es: "calabaza" } },
          { quantite: 200, unite: "g", nom: { fr: "patate douce", en: "sweet potato", es: "boniato" } },
          { quantite: 150, unite: "g", nom: { fr: "maïs en grains", en: "sweetcorn kernels", es: "maíz en grano" } },
          { quantite: 200, unite: "g", nom: { fr: "épinards frais", en: "fresh spinach", es: "espinacas frescas" } },
          { quantite: 1, unite: "", nom: { fr: "petit bouquet de basilic", en: "small bunch of basil", es: "manojo pequeño de albahaca" } },
          { quantite: 1, unite: "c. à c.", nom: { fr: "sel", en: "salt", es: "sal" } },
          { quantite: null, unite: "", nom: { fr: "piment frais, pour servir", en: "fresh chilli, to serve", es: "guindilla fresca, para servir" } }
        ],
        etapes: {
          fr: [
            "Rince le riz et mets-le dans une grande casserole avec l'eau et la citronnelle. Fais cuire 20 minutes à feu doux, en remuant souvent.",
            "Épluche la courge et la patate douce, et coupe-les en petits dés.",
            "Ajoute la courge, la patate douce et le maïs. Laisse cuire 25 minutes : la courge doit fondre et colorer la bouillie en jaune.",
            "Sale, retire la citronnelle, puis ajoute les épinards et le basilic. Remue 2 minutes, juste le temps qu'ils tombent.",
            "Sers brûlant, avec du piment frais haché pour ceux qui aiment."
          ],
          en: [
            "Rinse the rice and put it in a large saucepan with the water and lemongrass. Cook gently for 20 minutes, stirring often.",
            "Peel the squash and sweet potato and cut them into small dice.",
            "Add the squash, sweet potato and corn. Cook for 25 minutes: the squash should melt and turn the porridge yellow.",
            "Add the salt, remove the lemongrass, then add the spinach and basil. Stir for 2 minutes, just until wilted.",
            "Serve piping hot, with chopped fresh chilli for those who like it."
          ],
          es: [
            "Enjuaga el arroz y ponlo en una cazuela grande con el agua y la citronela. Cuece 20 minutos a fuego suave, removiendo a menudo.",
            "Pela la calabaza y el boniato y córtalos en daditos.",
            "Añade la calabaza, el boniato y el maíz. Deja cocer 25 minutos: la calabaza debe deshacerse y teñir las gachas de amarillo.",
            "Sala, retira la citronela y añade las espinacas y la albahaca. Remueve 2 minutos, solo hasta que se ablanden.",
            "Sirve muy caliente, con guindilla fresca picada para quien quiera."
          ]
        },
        occasions: {
          fr: "On le mange surtout le matin, en famille ou dans les petits restaurants de quartier, souvent avec une sauce pimentée et du poisson salé à côté.",
          en: "People mostly eat it in the morning, with the family or in small local eateries, often with a chilli sauce and salted fish on the side.",
          es: "Se come sobre todo por la mañana, en familia o en los pequeños restaurantes de barrio, a menudo con una salsa picante y pescado salado al lado."
        },
        funFacts: {
          fr: [
            "C'est la fierté de Manado, une ville du nord de l'île de Sulawesi, qui a même choisi pour devise « la ville du tinutuan ».",
            "Sans viande ni poisson dans la marmite, il convient à presque tout le monde : dans cette ville où vivent plusieurs religions, chacun peut s'asseoir à la même table."
          ],
          en: [
            "It's the pride of Manado, a city in the north of Sulawesi island, which even chose “the city of tinutuan” as its motto.",
            "With no meat or fish in the pot, it suits almost everyone: in a city that is home to several religions, everybody can sit at the same table."
          ],
          es: [
            "Es el orgullo de Manado, una ciudad del norte de la isla de Célebes, que hasta eligió como lema «la ciudad del tinutuan».",
            "Sin carne ni pescado en la olla, sirve para casi todo el mundo: en una ciudad donde conviven varias religiones, todos pueden sentarse a la misma mesa."
          ]
        }
      }

    ]
  },

  /* ---------------------- MADAGASCAR ---------------------- */
  {
    code: "450",
    pays: { fr: "Madagascar", en: "Madagascar", es: "Madagascar" },
    couleur: "bleu-egeen",
    bonjour: "Manao ahoana!",
    bonjourPrononciation: "manao aouna",
    conseils: {
      fr: [
        "Près de Morondava, va voir l'allée des Baobabs au coucher du soleil : les arbres géants deviennent des ombres noires sur un ciel orange.",
        "Avant de visiter un lieu ou une tombe, demande s'il y a un « fady » (un interdit local) : il peut concerner une couleur, un geste ou un aliment.",
        "Voyage plutôt d'avril à octobre, à la saison sèche, et garde du temps : les routes sont lentes. Ici, on dit « mora mora », tout doucement !"
      ],
      en: [
        "Near Morondava, go and see the Avenue of the Baobabs at sunset: the giant trees turn into black shadows against an orange sky.",
        "Before visiting a place or a tomb, ask if there's a “fady” (a local taboo): it can be about a colour, a gesture or a food.",
        "Travel between April and October, in the dry season, and allow plenty of time: the roads are slow. Here people say “mora mora”, nice and easy!"
      ],
      es: [
        "Cerca de Morondava, ve a ver la Avenida de los Baobabs al atardecer: los árboles gigantes se vuelven sombras negras sobre un cielo naranja.",
        "Antes de visitar un lugar o una tumba, pregunta si hay un «fady» (una prohibición local): puede ser un color, un gesto o un alimento.",
        "Viaja mejor de abril a octubre, en la estación seca, y con tiempo: las carreteras son lentas. Aquí se dice «mora mora», ¡despacito!"
      ]
    },

    // Les recettes de ce pays (une ou plusieurs, séparées par une virgule)
    recettes: [

      /* ----- Voanjobory sy henakisoa ----- */
      {
        plat: "Voanjobory sy henakisoa",
        illustration: "voanjobory-sy-henakisoa",
        platTraduction: { fr: "pois bambara au porc", en: "Bambara beans with pork", es: "guisantes de Bambara con cerdo" },
        categorie: "plat",
        gout: "salé",
        vegetarien: false,
        temps: {
          fr: "2 h à 2 h 30 (+ une nuit de trempage)",
          en: "2 hr to 2 hr 30 min (+ soaking overnight)",
          es: "De 2 h a 2 h 30 min (+ una noche de remojo)"
        },
        difficulte: "facile",

        etudiant: "",
        ville: "",
        phrasePerso: "",
        photoEtudiant: "",

        motsCles: ["viande", "tomate", "oignon", "riz", "pois chiches"],

        personnes: 4,
        ingredients: [
          { quantite: 250, unite: "g", nom: { fr: "pois bambara secs (à défaut, des pois chiches)", en: "dried Bambara beans (or chickpeas)", es: "guisantes de Bambara secos (o garbanzos)" } },
          { quantite: 600, unite: "g", nom: { fr: "échine ou épaule de porc en morceaux", en: "pork shoulder, cut into pieces", es: "paletilla o aguja de cerdo en trozos" } },
          { quantite: 1, unite: "", nom: { fr: "gros oignon", en: "large onion", es: "cebolla grande" } },
          { quantite: 3, unite: "", nom: { fr: "tomates", en: "tomatoes", es: "tomates" } },
          { quantite: 3, unite: "", nom: { fr: "gousses d'ail", en: "garlic cloves", es: "dientes de ajo" } },
          { quantite: 1, unite: "c. à c.", nom: { fr: "gingembre frais râpé", en: "grated fresh ginger", es: "jengibre fresco rallado" } },
          { quantite: 2, unite: "c. à s.", nom: { fr: "huile", en: "oil", es: "aceite" } },
          { quantite: null, unite: "", nom: { fr: "sel et poivre", en: "salt and pepper", es: "sal y pimienta" } },
          { quantite: 320, unite: "g", nom: { fr: "riz, pour servir", en: "rice, to serve", es: "arroz, para servir" } }
        ],
        etapes: {
          fr: [
            "La veille, mets les pois à tremper dans un grand saladier d'eau froide.",
            "Égoutte-les et fais-les cuire dans une marmite d'eau 1 h à 1 h 30, jusqu'à ce qu'ils soient tendres. Garde un peu d'eau de cuisson.",
            "Pendant ce temps, fais dorer le porc dans l'huile, sur toutes ses faces.",
            "Ajoute l'oignon, l'ail et le gingembre, puis les tomates en dés. Sale, poivre et laisse fondre 10 minutes.",
            "Ajoute les pois et 300 ml de leur eau, couvre et laisse mijoter 45 minutes à feu doux : la sauce doit devenir épaisse.",
            "Sers avec une montagne de riz blanc."
          ],
          en: [
            "The day before, leave the beans to soak in a large bowl of cold water.",
            "Drain them and cook in a pot of water for 1 to 1½ hours, until tender. Keep some of the cooking water.",
            "Meanwhile, brown the pork in the oil on all sides.",
            "Add the onion, garlic and ginger, then the diced tomatoes. Season and let them soften for 10 minutes.",
            "Add the beans and 300 ml of their water, cover and simmer gently for 45 minutes: the sauce should thicken.",
            "Serve with a mountain of white rice."
          ],
          es: [
            "La víspera, pon los guisantes en remojo en un bol grande de agua fría.",
            "Escúrrelos y cuécelos en una olla con agua de 1 h a 1 h 30, hasta que estén tiernos. Guarda un poco del agua de cocción.",
            "Mientras tanto, dora el cerdo en el aceite por todos lados.",
            "Añade la cebolla, el ajo y el jengibre, y luego los tomates en dados. Salpimienta y deja que se ablanden 10 minutos.",
            "Añade los guisantes y 300 ml de su agua, tapa y deja cocer 45 minutos a fuego suave: la salsa debe espesar.",
            "Sirve con una montaña de arroz blanco."
          ]
        },
        occasions: {
          fr: "C'est un plat de famille qu'on prépare surtout le dimanche et les jours de fête, parce qu'il mijote longtemps. On pose la marmite au milieu de la table, à côté du riz.",
          en: "It's a family dish, made mostly on Sundays and special days because it simmers for a long time. The pot goes in the middle of the table, next to the rice.",
          es: "Es un plato familiar que se prepara sobre todo los domingos y días de fiesta, porque se cuece mucho tiempo. La olla se pone en medio de la mesa, junto al arroz."
        },
        funFacts: {
          fr: [
            "« Voanjobory » veut dire « arachide ronde » : comme la cacahuète, ce pois pousse sous la terre, et il faut le déterrer pour le récolter.",
            "Sur la grande île, on mange du riz jusqu'à trois fois par jour. Tout ce qu'on sert avec porte un seul nom, « laoka » : l'accompagnement du riz."
          ],
          en: [
            "“Voanjobory” means “round peanut”: like a peanut, this bean grows underground and has to be dug up.",
            "On the big island, people eat rice up to three times a day. Everything served with it has one name, “laoka”: what goes with the rice."
          ],
          es: [
            "«Voanjobory» significa «cacahuete redondo»: como el cacahuete, este guisante crece bajo tierra y hay que desenterrarlo.",
            "En la gran isla se come arroz hasta tres veces al día. Todo lo que lo acompaña tiene un solo nombre, «laoka»: lo que va con el arroz."
          ]
        }
      }

    ]
  },

  /* ---------------------- MAROC ---------------------- */
  {
    code: "504",
    pays: { fr: "Maroc", en: "Morocco", es: "Marruecos" },
    couleur: "terracotta",
    bonjour: "السلام عليكم",
    bonjourPrononciation: "as-salâm aleykoum",
    conseils: {
      fr: [
        "À Chefchaouen, la ville bleue, sors te promener avant 9 heures du matin : les ruelles sont presque vides et la lumière est magnifique.",
        "Si on t'offre un thé à la menthe, accepte-le : c'est un geste d'accueil. Et pour manger dans le plat commun, utilise la main droite, devant toi.",
        "Dans les « petits taxis », demande le compteur avant de partir. Entre Tanger et Casablanca, prends le train à grande vitesse Al Boraq : un peu plus de deux heures."
      ],
      en: [
        "In Chefchaouen, the blue city, go for a walk before 9 in the morning: the lanes are almost empty and the light is beautiful.",
        "If you're offered mint tea, accept it: it's a gesture of welcome. And when eating from the shared dish, use your right hand, on your own side.",
        "In the “petits taxis”, ask for the meter before setting off. Between Tangier and Casablanca, take the Al Boraq high-speed train: just over two hours."
      ],
      es: [
        "En Chefchaouen, la ciudad azul, sal a pasear antes de las 9 de la mañana: las callejuelas están casi vacías y la luz es preciosa.",
        "Si te ofrecen té con menta, acéptalo: es un gesto de bienvenida. Y para comer del plato común, usa la mano derecha y tu lado del plato.",
        "En los «petits taxis», pide el taxímetro antes de salir. Entre Tánger y Casablanca, toma el tren de alta velocidad Al Boraq: algo más de dos horas."
      ]
    },

    // Les recettes de ce pays (une ou plusieurs, séparées par une virgule)
    recettes: [

      /* ----- Rfissa ----- */
      {
        plat: "Rfissa",
        illustration: "rfissa",
        platTraduction: { fr: "poulet aux lentilles et au fenugrec", en: "chicken with lentils and fenugreek", es: "pollo con lentejas y fenogreco" },
        categorie: "plat",
        gout: "salé",
        vegetarien: false,
        temps: {
          fr: "1 h 45 (+ une nuit de trempage du fenugrec)",
          en: "1 hr 45 min (+ soaking the fenugreek overnight)",
          es: "1 h 45 min (+ una noche de remojo del fenogreco)"
        },
        difficulte: "intermédiaire",

        etudiant: "",
        ville: "",
        phrasePerso: "",
        photoEtudiant: "",

        motsCles: ["poulet", "oignon", "olive"],

        personnes: 6,
        ingredients: [
          { quantite: 1500, unite: "g", nom: { fr: "poulet fermier en morceaux", en: "free-range chicken, cut into pieces", es: "pollo de corral en trozos" } },
          { quantite: 3, unite: "", nom: { fr: "oignons", en: "onions", es: "cebollas" } },
          { quantite: 150, unite: "g", nom: { fr: "lentilles vertes ou brunes", en: "green or brown lentils", es: "lentejas verdes o pardinas" } },
          { quantite: 2, unite: "c. à s.", nom: { fr: "graines de fenugrec", en: "fenugreek seeds", es: "semillas de fenogreco" } },
          { quantite: 2, unite: "c. à c.", nom: { fr: "ras el-hanout", en: "ras el hanout", es: "ras el hanout" } },
          { quantite: 1, unite: "c. à c.", nom: { fr: "curcuma", en: "turmeric", es: "cúrcuma" } },
          { quantite: 1, unite: "c. à c.", nom: { fr: "gingembre moulu", en: "ground ginger", es: "jengibre molido" } },
          { quantite: 1, unite: "", nom: { fr: "dose de safran", en: "sachet of saffron", es: "sobre de azafrán" } },
          { quantite: 4, unite: "c. à s.", nom: { fr: "huile d'olive", en: "olive oil", es: "aceite de oliva" } },
          { quantite: 1, unite: "", nom: { fr: "petit bouquet de coriandre", en: "small bunch of coriander", es: "manojo pequeño de cilantro" } },
          { quantite: 1.5, unite: "l", nom: { fr: "eau", en: "water", es: "agua" } },
          { quantite: 400, unite: "g", nom: { fr: "msemen (galettes feuilletées)", en: "msemen (layered flatbreads)", es: "msemen (tortas hojaldradas)" } },
          { quantite: null, unite: "", nom: { fr: "sel et poivre", en: "salt and pepper", es: "sal y pimienta" } }
        ],
        etapes: {
          fr: [
            "La veille, mets le fenugrec à tremper dans de l'eau froide.",
            "Mélange le poulet avec les oignons émincés, l'huile, les épices, le sel et le poivre. Fais revenir 10 minutes dans une grande marmite.",
            "Égoutte le fenugrec, enferme-le dans un petit linge et mets-le dans la marmite avec l'eau et la coriandre. Laisse mijoter 30 minutes.",
            "Ajoute les lentilles et poursuis la cuisson 35 à 40 minutes, jusqu'à ce que tout soit tendre. Il doit rester beaucoup de bouillon.",
            "Réchauffe les msemen à la poêle ou à la vapeur, puis déchire-les en petits morceaux dans un grand plat.",
            "Pose le poulet au centre, arrose généreusement de bouillon et de lentilles, et sers tout de suite."
          ],
          en: [
            "The day before, leave the fenugreek to soak in cold water.",
            "Mix the chicken with the sliced onions, oil, spices, salt and pepper. Fry for 10 minutes in a large pot.",
            "Drain the fenugreek, tie it in a small cloth and put it in the pot with the water and coriander. Simmer for 30 minutes.",
            "Add the lentils and cook for another 35 to 40 minutes, until everything is tender. There should be plenty of broth left.",
            "Warm the msemen in a pan or steam them, then tear them into small pieces in a large dish.",
            "Put the chicken in the middle, pour over plenty of broth and lentils, and serve at once."
          ],
          es: [
            "La víspera, pon el fenogreco en remojo en agua fría.",
            "Mezcla el pollo con las cebollas en láminas, el aceite, las especias, la sal y la pimienta. Sofríe 10 minutos en una olla grande.",
            "Escurre el fenogreco, ciérralo en un pañito y ponlo en la olla con el agua y el cilantro. Deja cocer 30 minutos.",
            "Añade las lentejas y sigue la cocción de 35 a 40 minutos, hasta que todo esté tierno. Debe quedar mucho caldo.",
            "Calienta los msemen en la sartén o al vapor y desmenúzalos en una fuente grande.",
            "Pon el pollo en el centro, riega con abundante caldo y lentejas, y sirve enseguida."
          ]
        },
        occasions: {
          fr: "On la prépare pour une femme qui vient d'avoir un bébé, afin qu'elle reprenne des forces. La famille et les voisines viennent la partager autour d'un grand plat.",
          en: "It's made for a woman who has just had a baby, to help her get her strength back. Family and neighbours come to share it from one large dish.",
          es: "Se prepara para una mujer que acaba de tener un bebé, para que recupere fuerzas. La familia y las vecinas vienen a compartirla alrededor de una gran fuente."
        },
        funFacts: {
          fr: [
            "Son ingrédient secret est le fenugrec, une petite graine un peu amère : on dit depuis longtemps qu'elle aide les jeunes mamans. Son parfum reste dans la cuisine pendant des heures !",
            "C'est une cousine du « tharid », un plat de pain trempé dans du bouillon, déjà très apprécié dans le monde arabe il y a plus de mille ans."
          ],
          en: [
            "Its secret ingredient is fenugreek, a slightly bitter little seed long said to help new mothers. Its smell stays in the kitchen for hours!",
            "It's a cousin of “tharid”, a dish of bread soaked in broth that was already popular across the Arab world more than a thousand years ago."
          ],
          es: [
            "Su ingrediente secreto es el fenogreco, una semillita algo amarga que, según se dice desde hace mucho, ayuda a las nuevas mamás. ¡Su aroma se queda horas en la cocina!",
            "Es prima del «tharid», un plato de pan empapado en caldo que ya gustaba mucho en el mundo árabe hace más de mil años."
          ]
        }
      }

    ]
  },

  /* ---------------------- ÉTHIOPIE ---------------------- */
  {
    code: "231",
    pays: { fr: "Éthiopie", en: "Ethiopia", es: "Etiopía" },
    couleur: "bougainvillier",
    bonjour: "ሰላም",
    bonjourPrononciation: "selam",
    conseils: {
      fr: [
        "À Addis-Abeba, entre au Musée national pour rencontrer Lucy, notre célèbre ancêtre de plus de 3 millions d'années : son squelette y est présenté en copie.",
        "Si on t'invite à une cérémonie du café, reste jusqu'à la troisième tasse : la dernière, « bereka », porte chance.",
        "Vérifie toujours de quelle heure on parle : ici, on commence à compter au lever du soleil, donc 7 heures du matin se dit « 1 heure »."
      ],
      en: [
        "In Addis Ababa, visit the National Museum to meet Lucy, our famous ancestor more than 3 million years old: a replica of her skeleton is on display.",
        "If you're invited to a coffee ceremony, stay until the third cup: the last one, “bereka”, brings blessings.",
        "Always check which time people mean: here the clock starts at sunrise, so 7 in the morning is called “1 o'clock”."
      ],
      es: [
        "En Adís Abeba, entra en el Museo Nacional para conocer a Lucy, nuestra famosa antepasada de más de 3 millones de años: se expone una copia de su esqueleto.",
        "Si te invitan a una ceremonia del café, quédate hasta la tercera taza: la última, «bereka», trae buena suerte.",
        "Comprueba siempre de qué hora se habla: aquí se empieza a contar al amanecer, así que las 7 de la mañana se llaman «la 1»."
      ]
    },

    // Les recettes de ce pays (une ou plusieurs, séparées par une virgule)
    recettes: [

      /* ----- Azifa ----- */
      {
        plat: "Azifa",
        illustration: "azifa",
        platTraduction: { fr: "salade de lentilles à la moutarde", en: "lentil salad with mustard", es: "ensalada de lentejas con mostaza" },
        categorie: "entrée",
        gout: "salé",
        vegetarien: true,
        temps: { fr: "45 minutes", en: "45 minutes", es: "45 minutos" },
        difficulte: "facile",

        etudiant: "",
        ville: "",
        phrasePerso: "",
        photoEtudiant: "",

        motsCles: ["citron", "tomate", "oignon", "piment"],

        personnes: 4,
        ingredients: [
          { quantite: 200, unite: "g", nom: { fr: "lentilles vertes", en: "green lentils", es: "lentejas verdes" } },
          { quantite: 1, unite: "", nom: { fr: "petit oignon rouge", en: "small red onion", es: "cebolla roja pequeña" } },
          { quantite: 1, unite: "", nom: { fr: "tomate", en: "tomato", es: "tomate" } },
          { quantite: 1, unite: "", nom: { fr: "piment vert", en: "green chilli", es: "guindilla verde" } },
          { quantite: 3, unite: "c. à s.", nom: { fr: "jus de citron vert", en: "lime juice", es: "zumo de lima" } },
          { quantite: 1, unite: "c. à s.", nom: { fr: "moutarde forte", en: "strong mustard", es: "mostaza fuerte" } },
          { quantite: 3, unite: "c. à s.", nom: { fr: "huile", en: "oil", es: "aceite" } },
          { quantite: null, unite: "", nom: { fr: "sel et poivre", en: "salt and pepper", es: "sal y pimienta" } }
        ],
        etapes: {
          fr: [
            "Fais cuire les lentilles 25 minutes dans de l'eau, jusqu'à ce qu'elles soient bien tendres. Égoutte-les et laisse-les refroidir.",
            "Écrase-en grossièrement la moitié à la fourchette : la salade sera plus crémeuse.",
            "Hache finement l'oignon et le piment, et coupe la tomate en petits dés.",
            "Fouette le citron vert, la moutarde, l'huile, le sel et le poivre. Mélange avec tout le reste.",
            "Sers bien frais, avec de l'injera ou un autre pain plat pour l'attraper avec les doigts."
          ],
          en: [
            "Cook the lentils in water for 25 minutes, until very tender. Drain and leave to cool.",
            "Roughly mash half of them with a fork: the salad will be creamier.",
            "Finely chop the onion and chilli, and dice the tomato.",
            "Whisk the lime juice, mustard, oil, salt and pepper. Mix with everything else.",
            "Serve chilled, with injera or another flatbread to scoop it up with your fingers."
          ],
          es: [
            "Cuece las lentejas 25 minutos en agua, hasta que estén muy tiernas. Escúrrelas y deja que se enfríen.",
            "Aplasta más o menos la mitad con un tenedor: la ensalada quedará más cremosa.",
            "Pica finamente la cebolla y la guindilla, y corta el tomate en daditos.",
            "Bate la lima, la mostaza, el aceite, la sal y la pimienta. Mézclalo con todo lo demás.",
            "Sirve bien frío, con injera u otro pan plano para cogerlo con los dedos."
          ]
        },
        occasions: {
          fr: "On la mange surtout pendant les jours de jeûne de l'Église orthodoxe, le mercredi, le vendredi et tout le carême, quand la viande, les œufs et le lait sont interdits.",
          en: "It's eaten mostly on the fasting days of the Orthodox Church, on Wednesdays, Fridays and throughout Lent, when meat, eggs and milk are not allowed.",
          es: "Se come sobre todo en los días de ayuno de la Iglesia ortodoxa, los miércoles, los viernes y toda la Cuaresma, cuando no se permiten la carne, los huevos ni la leche."
        },
        funFacts: {
          fr: [
            "Les croyants orthodoxes les plus pratiquants jeûnent près de 200 jours par an : c'est pour ça que la cuisine du pays est l'une des plus riches du monde en plats sans viande.",
            "À table, on prépare parfois une belle bouchée à la main pour la glisser dans la bouche de son voisin. Ce geste d'amitié s'appelle la « gursha »."
          ],
          en: [
            "The most devout Orthodox believers fast for nearly 200 days a year: that's why the local cuisine is one of the world's richest in meat-free dishes.",
            "At the table, people sometimes make a nice mouthful by hand and pop it into their neighbour's mouth. This gesture of friendship is called “gursha”."
          ],
          es: [
            "Los creyentes ortodoxos más practicantes ayunan casi 200 días al año: por eso la cocina del país es una de las más ricas del mundo en platos sin carne.",
            "En la mesa, a veces se prepara un buen bocado con la mano para meterlo en la boca del vecino. Este gesto de amistad se llama «gursha»."
          ]
        }
      }

    ]
  },

  /* ---------------------- SÉNÉGAL ---------------------- */
  {
    code: "686",
    pays: { fr: "Sénégal", en: "Senegal", es: "Senegal" },
    couleur: "jaune-soleil",
    bonjour: "Nanga def?",
    bonjourPrononciation: "nanga dèf",
    conseils: {
      fr: [
        "Depuis Dakar, prends le ferry pour l'île de Gorée : vingt minutes de mer, des maisons colorées, aucune voiture et un lieu de mémoire très fort.",
        "Prends le temps de saluer : on demande des nouvelles de la santé et de la famille avant de parler d'autre chose. Aller droit au but paraît brusque !",
        "Viens plutôt entre novembre et mai, à la saison sèche, et mets-toi d'accord sur le prix du taxi avant de monter."
      ],
      en: [
        "From Dakar, take the ferry to Gorée Island: twenty minutes at sea, colourful houses, no cars and a very powerful place of remembrance.",
        "Take your time with greetings: people ask about your health and family before talking about anything else. Getting straight to the point seems abrupt!",
        "Come between November and May, in the dry season, and agree on the taxi fare before you get in."
      ],
      es: [
        "Desde Dakar, toma el ferri a la isla de Gorea: veinte minutos de mar, casas de colores, ningún coche y un lugar de memoria muy intenso.",
        "Tómate tu tiempo para saludar: se pregunta por la salud y la familia antes de hablar de otra cosa. ¡Ir directo al grano resulta brusco!",
        "Ven mejor entre noviembre y mayo, en la estación seca, y acuerda el precio del taxi antes de subir."
      ]
    },

    // Les recettes de ce pays (une ou plusieurs, séparées par une virgule)
    recettes: [

      /* ----- Ngalakh ----- */
      {
        plat: "Ngalakh",
        illustration: "ngalakh",
        platTraduction: { fr: "crème d'arachide et de baobab au mil", en: "millet with peanut and baobab cream", es: "mijo con crema de cacahuete y baobab" },
        categorie: "dessert",
        gout: "sucré",
        vegetarien: true,
        temps: { fr: "45 minutes (+ 2 h au frais)", en: "45 minutes (+ 2 hr in the fridge)", es: "45 minutos (+ 2 h en la nevera)" },
        difficulte: "facile",

        etudiant: "",
        ville: "",
        phrasePerso: "",
        photoEtudiant: "",

        motsCles: ["farine"],

        personnes: 8,
        ingredients: [
          { quantite: 300, unite: "g", nom: { fr: "semoule de mil précuite", en: "precooked millet couscous", es: "sémola de mijo precocida" } },
          { quantite: 150, unite: "g", nom: { fr: "poudre de fruit de baobab (bouye)", en: "baobab fruit powder (bouye)", es: "polvo de fruto de baobab (bouye)" } },
          { quantite: 200, unite: "g", nom: { fr: "pâte d'arachide sans sucre", en: "unsweetened peanut paste", es: "pasta de cacahuete sin azúcar" } },
          { quantite: 175, unite: "g", nom: { fr: "sucre", en: "sugar", es: "azúcar" } },
          { quantite: 1, unite: "l", nom: { fr: "eau", en: "water", es: "agua" } },
          { quantite: 50, unite: "g", nom: { fr: "raisins secs", en: "raisins", es: "pasas" } },
          { quantite: 1, unite: "c. à s.", nom: { fr: "eau de fleur d'oranger", en: "orange blossom water", es: "agua de azahar" } },
          { quantite: 1, unite: "c. à c.", nom: { fr: "extrait de vanille", en: "vanilla extract", es: "extracto de vainilla" } },
          { quantite: 1, unite: "pincée", nom: { fr: "sel", en: "salt", es: "sal" } }
        ],
        etapes: {
          fr: [
            "Fais gonfler le mil à la vapeur ou avec un peu d'eau chaude, comme indiqué sur le paquet. Égrène-le et laisse-le refroidir.",
            "Délaye la poudre de baobab dans l'eau tiède, en fouettant, puis passe-la au tamis pour enlever les fibres.",
            "Ajoute la pâte d'arachide petit à petit et fouette jusqu'à obtenir une crème lisse.",
            "Incorpore le sucre, la vanille, la fleur d'oranger et le sel.",
            "Mélange avec le mil et les raisins secs, puis mets au frais au moins 2 heures. Ajoute un peu d'eau si c'est trop épais."
          ],
          en: [
            "Steam the millet or soak it in a little hot water, as shown on the packet. Fluff it up and leave to cool.",
            "Whisk the baobab powder into the lukewarm water, then strain to remove the fibres.",
            "Add the peanut paste little by little and whisk to a smooth cream.",
            "Stir in the sugar, vanilla, orange blossom water and salt.",
            "Mix with the millet and raisins, then chill for at least 2 hours. Add a little water if it's too thick."
          ],
          es: [
            "Hidrata el mijo al vapor o con un poco de agua caliente, como indica el paquete. Suéltalo y deja que se enfríe.",
            "Disuelve el polvo de baobab en el agua tibia, batiendo, y cuélalo para quitar las fibras.",
            "Añade la pasta de cacahuete poco a poco y bate hasta obtener una crema lisa.",
            "Incorpora el azúcar, la vainilla, el agua de azahar y la sal.",
            "Mezcla con el mijo y las pasas y deja en la nevera al menos 2 horas. Añade un poco de agua si queda demasiado espeso."
          ]
        },
        occasions: {
          fr: "Les familles catholiques le préparent en grande quantité pour le Vendredi saint, juste avant Pâques. Elles en portent de pleins seaux à leurs voisins musulmans.",
          en: "Catholic families make huge amounts of it for Good Friday, just before Easter. They carry buckets of it to their Muslim neighbours.",
          es: "Las familias católicas lo preparan en gran cantidad para el Viernes Santo, justo antes de Pascua. Llevan cubos llenos a sus vecinos musulmanes."
        },
        funFacts: {
          fr: [
            "C'est un symbole d'amitié entre les religions : les chrétiens offrent le ngalakh à Pâques, et les musulmans partagent la viande du mouton à la fête de la Tabaski.",
            "Son petit goût acidulé vient du fruit du baobab, qu'on appelle ici « pain de singe ». Dans sa coque dure, la pulpe sèche toute seule et devient une poudre blanche."
          ],
          en: [
            "It's a symbol of friendship between religions: Christians give ngalakh at Easter, and Muslims share their mutton at the feast of Tabaski.",
            "Its slightly tangy taste comes from the baobab fruit, known here as “monkey bread”. Inside its hard shell, the pulp dries by itself and turns into a white powder."
          ],
          es: [
            "Es un símbolo de amistad entre religiones: los cristianos regalan ngalakh en Pascua, y los musulmanes comparten la carne de cordero en la fiesta de Tabaski.",
            "Su toque ácido viene del fruto del baobab, que aquí llaman «pan de mono». Dentro de su cáscara dura, la pulpa se seca sola y se convierte en un polvo blanco."
          ]
        }
      }

    ]
  },

  /* ---------------------- ÉGYPTE ---------------------- */
  {
    code: "818",
    pays: { fr: "Égypte", en: "Egypt", es: "Egipto" },
    couleur: "olive",
    bonjour: "أهلاً",
    bonjourPrononciation: "ahlan",
    conseils: {
      fr: [
        "À Louxor, sois à la Vallée des Rois dès l'ouverture, à 6 heures du matin : il fait frais et les tombes sont presque à toi.",
        "Garde toujours des petits billets sur toi : on donne un « bakchich », un petit pourboire, pour presque chaque service rendu.",
        "Près des pyramides de Gizeh, le Grand Musée égyptien réunit le trésor de Toutânkhamon : réserve ton billet en ligne avant de venir."
      ],
      en: [
        "In Luxor, be at the Valley of the Kings when it opens at 6 in the morning: it's cool and you almost have the tombs to yourself.",
        "Always carry small notes: people give a “baksheesh”, a small tip, for almost every service.",
        "Near the pyramids of Giza, the Grand Egyptian Museum brings together Tutankhamun's treasure: book your ticket online before you go."
      ],
      es: [
        "En Lúxor, llega al Valle de los Reyes a la hora de apertura, a las 6 de la mañana: hace fresco y casi tienes las tumbas para ti.",
        "Lleva siempre billetes pequeños: se da un «bakshish», una pequeña propina, por casi cualquier servicio.",
        "Cerca de las pirámides de Guiza, el Gran Museo Egipcio reúne el tesoro de Tutankamón: reserva tu entrada en línea antes de ir."
      ]
    },

    // Les recettes de ce pays (une ou plusieurs, séparées par une virgule)
    recettes: [

      /* ----- Besara ----- */
      {
        plat: "Besara",
        illustration: "besara",
        platTraduction: { fr: "crème de fèves aux herbes", en: "fava bean and herb dip", es: "crema de habas con hierbas" },
        categorie: "entrée",
        gout: "salé",
        vegetarien: true,
        temps: { fr: "1 h (+ une nuit de trempage)", en: "1 hr (+ soaking overnight)", es: "1 h (+ una noche de remojo)" },
        difficulte: "facile",

        etudiant: "",
        ville: "",
        phrasePerso: "",
        photoEtudiant: "",

        motsCles: ["oignon", "olive"],

        personnes: 6,
        ingredients: [
          { quantite: 250, unite: "g", nom: { fr: "fèves sèches décortiquées", en: "dried split fava beans", es: "habas secas peladas" } },
          { quantite: 3, unite: "", nom: { fr: "oignons", en: "onions", es: "cebollas" } },
          { quantite: 4, unite: "", nom: { fr: "gousses d'ail", en: "garlic cloves", es: "dientes de ajo" } },
          { quantite: 1, unite: "", nom: { fr: "bouquet de coriandre", en: "bunch of coriander", es: "manojo de cilantro" } },
          { quantite: 1, unite: "", nom: { fr: "bouquet de persil", en: "bunch of parsley", es: "manojo de perejil" } },
          { quantite: 0.5, unite: "", nom: { fr: "bouquet d'aneth", en: "bunch of dill", es: "manojo de eneldo" } },
          { quantite: 1, unite: "c. à s.", nom: { fr: "menthe séchée", en: "dried mint", es: "hierbabuena seca" } },
          { quantite: 1, unite: "c. à c.", nom: { fr: "cumin moulu", en: "ground cumin", es: "comino molido" } },
          { quantite: 1, unite: "c. à c.", nom: { fr: "coriandre moulue", en: "ground coriander", es: "cilantro molido" } },
          { quantite: 750, unite: "ml", nom: { fr: "eau", en: "water", es: "agua" } },
          { quantite: 4, unite: "c. à s.", nom: { fr: "huile d'olive", en: "olive oil", es: "aceite de oliva" } },
          { quantite: null, unite: "", nom: { fr: "sel et poivre", en: "salt and pepper", es: "sal y pimienta" } }
        ],
        etapes: {
          fr: [
            "La veille, mets les fèves à tremper dans de l'eau froide. Rince-les bien.",
            "Mets-les dans une casserole avec l'eau, un oignon en morceaux et l'ail. Fais cuire 30 à 40 minutes, jusqu'à ce qu'elles s'écrasent toutes seules.",
            "Ajoute les herbes fraîches et laisse cuire encore 5 minutes.",
            "Mixe avec la menthe, les épices, le sel et le poivre, puis remets sur le feu quelques minutes pour épaissir.",
            "Émince les deux autres oignons et fais-les frire dans l'huile jusqu'à ce qu'ils soient bruns et croustillants.",
            "Verse la crème dans des bols : elle fige en refroidissant. Couvre d'oignons frits et sers avec du pain plat."
          ],
          en: [
            "The day before, leave the beans to soak in cold water. Rinse them well.",
            "Put them in a saucepan with the water, one chopped onion and the garlic. Cook for 30 to 40 minutes, until they fall apart.",
            "Add the fresh herbs and cook for another 5 minutes.",
            "Blend with the mint, spices, salt and pepper, then put back on the heat for a few minutes to thicken.",
            "Slice the other two onions and fry them in the oil until brown and crisp.",
            "Pour the cream into bowls: it sets as it cools. Top with the fried onions and serve with flatbread."
          ],
          es: [
            "La víspera, pon las habas en remojo en agua fría. Enjuágalas bien.",
            "Ponlas en una cazuela con el agua, una cebolla troceada y el ajo. Cuece de 30 a 40 minutos, hasta que se deshagan solas.",
            "Añade las hierbas frescas y cuece 5 minutos más.",
            "Tritura con la hierbabuena, las especias, la sal y la pimienta, y vuelve a poner al fuego unos minutos para espesar.",
            "Corta en láminas las otras dos cebollas y fríelas en el aceite hasta que estén doradas y crujientes.",
            "Vierte la crema en cuencos: cuaja al enfriarse. Cubre con la cebolla frita y sirve con pan plano."
          ]
        },
        occasions: {
          fr: "On la mange en famille les soirs d'hiver, et pendant les longs jeûnes des chrétiens coptes, qui ne mangent alors ni viande ni lait.",
          en: "Families eat it on winter evenings, and during the long fasts of Coptic Christians, when they have no meat or milk.",
          es: "Se come en familia en las noches de invierno, y durante los largos ayunos de los cristianos coptos, que entonces no toman carne ni leche."
        },
        funFacts: {
          fr: [
            "Son nom viendrait de la langue copte, l'héritière de la langue des pharaons, et voudrait dire « fèves cuites ».",
            "Ici, la fève est la reine du petit déjeuner : on la mange en purée, le « foul », et même les falafels sont faits avec des fèves au lieu de pois chiches."
          ],
          en: [
            "Its name is thought to come from Coptic, the descendant of the pharaohs' language, and to mean “cooked beans”.",
            "Here, the fava bean is the queen of breakfast: people eat it mashed, as “ful”, and even falafel is made with fava beans instead of chickpeas."
          ],
          es: [
            "Se cree que su nombre viene del copto, heredero de la lengua de los faraones, y que significa «habas cocidas».",
            "Aquí, el haba es la reina del desayuno: se come en puré, el «ful», y hasta los falafel se hacen con habas en vez de garbanzos."
          ]
        }
      }

    ]
  },

  /* ---------------------- MEXIQUE ---------------------- */
  {
    code: "484",
    pays: { fr: "Mexique", en: "Mexico", es: "México" },
    couleur: "olive",
    bonjour: "¡Qué onda!",
    bonjourPrononciation: "",
    conseils: {
      fr: [
        "Arrive aux pyramides de Teotihuacan à l'ouverture, vers 8 heures : tu éviteras la chaleur et les groupes venus de Mexico.",
        "Le grand repas, c'est la « comida », entre 14 h et 16 h. En passant près d'une table, dis « ¡Provecho! » aux gens qui mangent : tout le monde le fait.",
        "Pour un repas complet à petit prix, cherche l'ardoise « comida corrida » : soupe, riz, plat et boisson. Et bois de l'eau en bouteille ou filtrée."
      ],
      en: [
        "Get to the Teotihuacan pyramids when they open, around 8 am: you'll avoid the heat and the tour groups from Mexico City.",
        "The main meal is the “comida”, between 2 and 4 pm. When you walk past a table, say “¡Provecho!” to the people eating: everyone does.",
        "For a full meal on a budget, look for a “comida corrida” board: soup, rice, main course and drink. And drink bottled or filtered water."
      ],
      es: [
        "Llega a las pirámides de Teotihuacán a la hora de apertura, hacia las 8: evitarás el calor y los grupos que vienen de la capital.",
        "La gran comida es la «comida», entre las 14 y las 16 h. Al pasar junto a una mesa, di «¡Provecho!» a quienes comen: todo el mundo lo hace.",
        "Para comer completo y barato, busca la pizarra de «comida corrida»: sopa, arroz, guisado y bebida. Y bebe agua embotellada o filtrada."
      ]
    },

    // Les recettes de ce pays (une ou plusieurs, séparées par une virgule)
    recettes: [

      /* ----- Capirotada ----- */
      {
        plat: "Capirotada",
        illustration: "capirotada",
        platTraduction: { fr: "pudding de pain au fromage et à la cannelle", en: "bread pudding with cheese and cinnamon", es: "budín de pan con queso y canela" },
        categorie: "dessert",
        gout: "sucré",
        vegetarien: true,
        temps: { fr: "1 h 15", en: "1 hr 15 min", es: "1 h 15 min" },
        difficulte: "facile",

        etudiant: "",
        ville: "",
        phrasePerso: "",
        photoEtudiant: "",

        motsCles: ["fromage"],

        personnes: 8,
        ingredients: [
          { quantite: 400, unite: "g", nom: { fr: "pain blanc rassis, en tranches", en: "stale white bread, sliced", es: "pan blanco duro, en rebanadas" } },
          { quantite: 300, unite: "g", nom: { fr: "piloncillo (ou sucre brun)", en: "piloncillo (or dark brown sugar)", es: "piloncillo (o azúcar moreno)" } },
          { quantite: 750, unite: "ml", nom: { fr: "eau", en: "water", es: "agua" } },
          { quantite: 2, unite: "", nom: { fr: "bâtons de cannelle", en: "cinnamon sticks", es: "ramas de canela" } },
          { quantite: 3, unite: "", nom: { fr: "clous de girofle", en: "cloves", es: "clavos de olor" } },
          { quantite: 60, unite: "g", nom: { fr: "beurre fondu", en: "melted butter", es: "mantequilla derretida" } },
          { quantite: 80, unite: "g", nom: { fr: "raisins secs", en: "raisins", es: "pasas" } },
          { quantite: 80, unite: "g", nom: { fr: "cacahuètes grillées non salées", en: "unsalted roasted peanuts", es: "cacahuetes tostados sin sal" } },
          { quantite: 200, unite: "g", nom: { fr: "fromage frais doux, émietté (queso fresco)", en: "mild fresh cheese, crumbled (queso fresco)", es: "queso fresco desmenuzado" } }
        ],
        etapes: {
          fr: [
            "Fais chauffer l'eau avec le sucre, la cannelle et les clous de girofle. Laisse frémir 15 minutes : le sirop doit épaissir un peu.",
            "Badigeonne les tranches de pain de beurre fondu et fais-les dorer 10 minutes au four à 180 °C.",
            "Dans un plat, alterne les couches de pain, de raisins, de cacahuètes et de fromage.",
            "Retire la cannelle et les clous, puis verse le sirop petit à petit, pour que le pain ait le temps de boire.",
            "Couvre et enfourne 25 minutes à 180 °C, puis découvre et laisse dorer 10 minutes. Sers tiède ou froid."
          ],
          en: [
            "Heat the water with the sugar, cinnamon and cloves. Simmer for 15 minutes: the syrup should thicken a little.",
            "Brush the bread slices with melted butter and toast them in the oven for 10 minutes at 180 °C.",
            "In a baking dish, layer the bread, raisins, peanuts and cheese.",
            "Remove the cinnamon and cloves, then pour the syrup over little by little, so the bread has time to soak it up.",
            "Cover and bake for 25 minutes at 180 °C, then uncover and brown for 10 minutes. Serve warm or cold."
          ],
          es: [
            "Calienta el agua con el azúcar, la canela y los clavos. Deja cocer 15 minutos: el jarabe debe espesar un poco.",
            "Unta las rebanadas con la mantequilla derretida y dóralas 10 minutos en el horno a 180 °C.",
            "En una fuente, alterna capas de pan, pasas, cacahuetes y queso.",
            "Retira la canela y los clavos y vierte el jarabe poco a poco, para que el pan tenga tiempo de absorberlo.",
            "Tapa y hornea 25 minutos a 180 °C; después destapa y deja dorar 10 minutos. Sirve templada o fría."
          ]
        },
        occasions: {
          fr: "C'est le dessert du carême et de la Semaine sainte. Chaque grand-mère a sa version, et on en donne toujours une part aux voisins.",
          en: "It's the dessert of Lent and Holy Week. Every grandmother has her own version, and the neighbours always get a portion.",
          es: "Es el postre de la Cuaresma y la Semana Santa. Cada abuela tiene su versión, y siempre se regala una porción a los vecinos."
        },
        funFacts: {
          fr: [
            "Pour beaucoup de familles, chaque ingrédient raconte la Passion : le pain est le corps du Christ, le sirop son sang, les clous de girofle les clous de la croix et la cannelle son bois.",
            "Du fromage dans un dessert sucré ? Cela surprend, mais son petit goût salé équilibre le sirop. Le piloncillo, lui, est un sucre de canne brut vendu en forme de cône."
          ],
          en: [
            "For many families, every ingredient tells the story of the Passion: the bread is the body of Christ, the syrup his blood, the cloves the nails of the cross and the cinnamon its wood.",
            "Cheese in a sweet dessert? It sounds surprising, but its salty touch balances the syrup. Piloncillo is raw cane sugar sold in little cones."
          ],
          es: [
            "Para muchas familias, cada ingrediente cuenta la Pasión: el pan es el cuerpo de Cristo, el jarabe su sangre, los clavos de olor los clavos de la cruz y la canela su madera.",
            "¿Queso en un postre dulce? Sorprende, pero su toque salado equilibra el jarabe. El piloncillo es azúcar de caña sin refinar que se vende en forma de cono."
          ]
        }
      }

    ]
  },

  /* ---------------------- PÉROU ---------------------- */
  {
    code: "604",
    pays: { fr: "Pérou", en: "Peru", es: "Perú" },
    couleur: "bougainvillier",
    bonjour: "Rimaykullayki!",
    bonjourPrononciation: "rimaïkoullaïki",
    conseils: {
      fr: [
        "Dans le canyon de Colca, va à la Croix du Condor tôt le matin : c'est quand l'air se réchauffe que les condors s'élèvent devant toi.",
        "À Cusco, à 3 400 mètres, marche doucement les deux premiers jours et accepte le « mate de coca », l'infusion qu'on offre aux nouveaux venus.",
        "Pour le Machu Picchu, achète ton billet plusieurs semaines à l'avance, avec une heure d'entrée. La saison sèche va de mai à septembre."
      ],
      en: [
        "In the Colca Canyon, go to the Cruz del Cóndor early in the morning: the condors rise in front of you as the air warms up.",
        "In Cusco, at 3,400 metres, take it slowly for the first two days and accept the “mate de coca”, the herbal tea offered to newcomers.",
        "For Machu Picchu, buy your ticket several weeks ahead, with a set entry time. The dry season runs from May to September."
      ],
      es: [
        "En el cañón del Colca, ve a la Cruz del Cóndor temprano: los cóndores se elevan delante de ti cuando el aire se calienta.",
        "En Cusco, a 3400 metros, camina despacio los dos primeros días y acepta el «mate de coca», la infusión que se ofrece a los recién llegados.",
        "Para Machu Picchu, compra tu entrada con varias semanas de antelación y con hora de entrada. La estación seca va de mayo a septiembre."
      ]
    },

    // Les recettes de ce pays (une ou plusieurs, séparées par une virgule)
    recettes: [

      /* ----- Locro de zapallo ----- */
      {
        plat: "Locro de zapallo",
        illustration: "locro-de-zapallo",
        platTraduction: { fr: "ragoût de courge au fromage frais", en: "squash stew with fresh cheese", es: "guiso de calabaza con queso fresco" },
        categorie: "plat",
        gout: "salé",
        vegetarien: true,
        temps: { fr: "50 minutes", en: "50 minutes", es: "50 minutos" },
        difficulte: "facile",

        etudiant: "",
        ville: "",
        phrasePerso: "",
        photoEtudiant: "",

        motsCles: ["pomme de terre", "oignon", "piment", "fromage", "lait", "riz"],

        personnes: 4,
        ingredients: [
          { quantite: 1000, unite: "g", nom: { fr: "courge épluchée, en dés", en: "peeled squash, diced", es: "calabaza pelada, en dados" } },
          { quantite: 400, unite: "g", nom: { fr: "pommes de terre", en: "potatoes", es: "patatas" } },
          { quantite: 150, unite: "g", nom: { fr: "maïs en grains", en: "sweetcorn kernels", es: "maíz en grano" } },
          { quantite: 100, unite: "g", nom: { fr: "fèves ou petits pois", en: "broad beans or peas", es: "habas o guisantes" } },
          { quantite: 150, unite: "g", nom: { fr: "fromage frais en dés (ou feta douce)", en: "fresh cheese, diced (or mild feta)", es: "queso fresco en dados" } },
          { quantite: 120, unite: "ml", nom: { fr: "lait concentré non sucré", en: "evaporated milk", es: "leche evaporada" } },
          { quantite: 1, unite: "", nom: { fr: "oignon", en: "onion", es: "cebolla" } },
          { quantite: 3, unite: "", nom: { fr: "gousses d'ail", en: "garlic cloves", es: "dientes de ajo" } },
          { quantite: 2, unite: "c. à s.", nom: { fr: "pâte de piment jaune (ají amarillo)", en: "yellow chilli paste (ají amarillo)", es: "pasta de ají amarillo" } },
          { quantite: 2, unite: "c. à s.", nom: { fr: "huile", en: "oil", es: "aceite" } },
          { quantite: 150, unite: "ml", nom: { fr: "eau", en: "water", es: "agua" } },
          { quantite: 320, unite: "g", nom: { fr: "riz, pour servir", en: "rice, to serve", es: "arroz, para servir" } },
          { quantite: null, unite: "", nom: { fr: "sel et poivre", en: "salt and pepper", es: "sal y pimienta" } }
        ],
        etapes: {
          fr: [
            "Fais revenir l'oignon et l'ail hachés dans l'huile, puis ajoute la pâte de piment et remue 3 minutes.",
            "Ajoute la courge, les pommes de terre en gros dés et l'eau. Sale, couvre et laisse cuire 20 minutes à feu doux.",
            "Quand la courge se défait, écrase-la un peu à la cuillère. Ajoute le maïs et les fèves, et poursuis 8 minutes.",
            "Verse le lait, ajoute le fromage et réchauffe 3 minutes sans faire bouillir.",
            "Sers avec du riz blanc, et un œuf au plat si tu as très faim."
          ],
          en: [
            "Fry the chopped onion and garlic in the oil, then add the chilli paste and stir for 3 minutes.",
            "Add the squash, the potatoes in large dice and the water. Season, cover and cook gently for 20 minutes.",
            "When the squash starts to fall apart, mash it a little with a spoon. Add the corn and beans and cook for 8 more minutes.",
            "Pour in the milk, add the cheese and heat for 3 minutes without boiling.",
            "Serve with white rice, and a fried egg if you're very hungry."
          ],
          es: [
            "Sofríe la cebolla y el ajo picados en el aceite, añade la pasta de ají y remueve 3 minutos.",
            "Añade la calabaza, las patatas en dados grandes y el agua. Sala, tapa y cuece 20 minutos a fuego suave.",
            "Cuando la calabaza se deshaga, aplástala un poco con la cuchara. Añade el maíz y las habas y sigue 8 minutos.",
            "Vierte la leche, añade el queso y calienta 3 minutos sin que hierva.",
            "Sirve con arroz blanco, y con un huevo frito si tienes mucha hambre."
          ]
        },
        occasions: {
          fr: "C'est le plat réconfortant du déjeuner en famille, surtout quand il fait froid. On le prépare sans viande, avec ce que le potager donne.",
          en: "It's the comforting dish of family lunches, especially when it's cold. It's made without meat, with whatever the vegetable garden provides.",
          es: "Es el plato reconfortante de la comida familiar, sobre todo cuando hace frío. Se prepara sin carne, con lo que da la huerta."
        },
        funFacts: {
          fr: [
            "Le mot « locro » vient du quechua, la langue des Incas, toujours parlée dans les Andes par des millions de personnes.",
            "La pomme de terre est née dans cette région du monde : on y trouve encore plus de 3 000 variétés, des violettes, des rouges, des noires…"
          ],
          en: [
            "The word “locro” comes from Quechua, the language of the Incas, still spoken in the Andes by millions of people.",
            "Potatoes come from this part of the world: more than 3,000 varieties still grow here, purple, red, black…"
          ],
          es: [
            "La palabra «locro» viene del quechua, la lengua de los incas, que todavía hablan millones de personas en los Andes.",
            "La patata nació en esta región del mundo: todavía hay más de 3000 variedades, moradas, rojas, negras…"
          ]
        }
      }

    ]
  },

  /* ---------------------- BRÉSIL ---------------------- */
  {
    code: "076",
    pays: { fr: "Brésil", en: "Brazil", es: "Brasil" },
    couleur: "jaune-soleil",
    bonjour: "Oi!",
    bonjourPrononciation: "oï",
    conseils: {
      fr: [
        "De Curitiba à Morretes, prends le train qui descend à travers la forêt atlantique, et choisis un siège à gauche pour voir les ravins et les cascades.",
        "Invité à une fête à 20 heures ? Arrive plutôt à 20 h 30 : à l'heure pile, tes hôtes seraient sans doute encore sous la douche !",
        "Le midi, cherche un restaurant « por quilo » : tu te sers au buffet et tu paies au poids de ton assiette."
      ],
      en: [
        "From Curitiba to Morretes, take the train down through the Atlantic Forest, and choose a seat on the left to see the ravines and waterfalls.",
        "Invited to a party at 8? Turn up at 8.30: if you're right on time, your hosts will probably still be in the shower!",
        "At lunchtime, look for a “por quilo” restaurant: you help yourself at the buffet and pay by the weight of your plate."
      ],
      es: [
        "De Curitiba a Morretes, toma el tren que baja por la selva atlántica y elige un asiento a la izquierda para ver los barrancos y las cascadas.",
        "¿Te invitan a una fiesta a las 20 h? Llega a las 20.30: si llegas en punto, ¡tus anfitriones quizá sigan en la ducha!",
        "A mediodía, busca un restaurante «por quilo»: te sirves en el bufé y pagas según el peso de tu plato."
      ]
    },

    // Les recettes de ce pays (une ou plusieurs, séparées par une virgule)
    recettes: [

      /* ----- Barreado ----- */
      {
        plat: "Barreado",
        illustration: "barreado",
        platTraduction: { fr: "bœuf cuit des heures en marmite scellée", en: "beef slow-cooked in a sealed pot", es: "ternera cocida durante horas en olla sellada" },
        categorie: "plat",
        gout: "salé",
        vegetarien: false,
        temps: { fr: "5 h", en: "5 hr", es: "5 h" },
        difficulte: "intermédiaire",

        etudiant: "",
        ville: "",
        phrasePerso: "",
        photoEtudiant: "",

        motsCles: ["viande", "oignon", "farine"],

        personnes: 6,
        ingredients: [
          { quantite: 1500, unite: "g", nom: { fr: "bœuf à braiser en gros cubes", en: "stewing beef, in large cubes", es: "ternera para guisar en cubos grandes" } },
          { quantite: 200, unite: "g", nom: { fr: "lard fumé en dés", en: "smoked bacon, diced", es: "panceta ahumada en dados" } },
          { quantite: 3, unite: "", nom: { fr: "oignons", en: "onions", es: "cebollas" } },
          { quantite: 6, unite: "", nom: { fr: "gousses d'ail", en: "garlic cloves", es: "dientes de ajo" } },
          { quantite: 3, unite: "", nom: { fr: "feuilles de laurier", en: "bay leaves", es: "hojas de laurel" } },
          { quantite: 1, unite: "c. à s.", nom: { fr: "cumin moulu", en: "ground cumin", es: "comino molido" } },
          { quantite: 1, unite: "c. à c.", nom: { fr: "poivre noir", en: "black pepper", es: "pimienta negra" } },
          { quantite: 250, unite: "ml", nom: { fr: "eau", en: "water", es: "agua" } },
          { quantite: null, unite: "", nom: { fr: "sel", en: "salt", es: "sal" } },
          { titre: { fr: "Pour sceller la marmite", en: "To seal the pot", es: "Para sellar la olla" } },
          { quantite: 200, unite: "g", nom: { fr: "farine", en: "flour", es: "harina" } },
          { quantite: 120, unite: "ml", nom: { fr: "eau", en: "water", es: "agua" } },
          { titre: { fr: "Pour servir", en: "To serve", es: "Para servir" } },
          { quantite: 200, unite: "g", nom: { fr: "farine de manioc", en: "cassava flour", es: "harina de mandioca" } },
          { quantite: 6, unite: "", nom: { fr: "bananes", en: "bananas", es: "plátanos" } }
        ],
        etapes: {
          fr: [
            "Mélange la viande avec l'ail haché, le cumin, le poivre et le sel.",
            "Tapisse le fond d'une marmite épaisse avec le lard, puis alterne viande, oignons émincés et laurier. Verse l'eau.",
            "Pétris la farine et l'eau en un boudin, et colle-le entre le couvercle et la marmite pour que la vapeur ne sorte pas.",
            "Enfourne 4 h 30 à 150 °C, sans jamais ouvrir.",
            "Casse le joint de pâte et remue : la viande doit s'effilocher toute seule.",
            "Dans chaque assiette, mélange un peu de farine de manioc avec du bouillon brûlant pour former une purée. Ajoute la viande et des rondelles de banane."
          ],
          en: [
            "Mix the meat with the chopped garlic, cumin, pepper and salt.",
            "Line the bottom of a heavy pot with the bacon, then layer the meat, sliced onions and bay leaves. Pour in the water.",
            "Knead the flour and water into a rope and press it between the lid and the pot so no steam escapes.",
            "Bake for 4½ hours at 150 °C, without ever opening it.",
            "Break the dough seal and stir: the meat should fall apart by itself.",
            "On each plate, mix a little cassava flour with piping hot broth to make a paste. Add the meat and slices of banana."
          ],
          es: [
            "Mezcla la carne con el ajo picado, el comino, la pimienta y la sal.",
            "Cubre el fondo de una olla gruesa con la panceta y alterna carne, cebolla en láminas y laurel. Vierte el agua.",
            "Amasa la harina y el agua en un cordón y pégalo entre la tapa y la olla para que no salga el vapor.",
            "Hornea 4 h 30 a 150 °C, sin abrir nunca.",
            "Rompe el sello de masa y remueve: la carne debe deshilacharse sola.",
            "En cada plato, mezcla un poco de harina de mandioca con caldo muy caliente hasta formar un puré. Añade la carne y rodajas de plátano."
          ]
        },
        occasions: {
          fr: "On le prépare pour le carnaval et les fêtes de village sur la côte du Paraná. Comme il cuit tout seul pendant des heures, les cuisiniers peuvent aller danser !",
          en: "It's made for carnival and village festivals on the coast of Paraná. As it cooks by itself for hours, the cooks can go dancing!",
          es: "Se prepara para el carnaval y las fiestas de los pueblos en la costa de Paraná. Como se cuece solo durante horas, ¡los cocineros pueden irse a bailar!"
        },
        funFacts: {
          fr: [
            "Son nom vient de « barrear », sceller : autrefois, on bouchait la marmite en terre avec une pâte de farine et de cendre, et on la laissait cuire toute une nuit.",
            "Dans les restaurants de Morretes, le serveur retourne parfois l'assiette au-dessus de ta tête : si la purée de manioc est réussie, rien ne tombe !"
          ],
          en: [
            "Its name comes from “barrear”, to seal: the clay pot used to be closed with a paste of flour and ash and left to cook all night.",
            "In the restaurants of Morretes, the waiter sometimes turns the plate upside down over your head: if the cassava paste is just right, nothing falls!"
          ],
          es: [
            "Su nombre viene de «barrear», sellar: antes se tapaba la olla de barro con una pasta de harina y ceniza y se dejaba cocer toda la noche.",
            "En los restaurantes de Morretes, el camarero a veces da la vuelta al plato sobre tu cabeza: si el puré de mandioca está bien hecho, ¡no cae nada!"
          ]
        }
      }

    ]
  },

  /* ---------------------- CANADA ---------------------- */
  {
    code: "124",
    pays: { fr: "Canada", en: "Canada", es: "Canadá" },
    couleur: "terracotta",
    bonjour: "Bonjour-Hi!",
    bonjourPrononciation: "",
    conseils: {
      fr: [
        "L'été à Montréal, monte sur le mont Royal un dimanche après-midi : des dizaines de personnes y jouent du tam-tam et dansent dans l'herbe.",
        "Au restaurant, le service n'est pas compris : on laisse entre 15 et 20 % de pourboire.",
        "Dans les magasins, les prix sont affichés sans les taxes : ne sois pas surpris si la caisse annonce un peu plus !"
      ],
      en: [
        "In summer in Montreal, go up Mount Royal on a Sunday afternoon: dozens of people play drums and dance on the grass.",
        "In restaurants, service isn't included: people leave a tip of between 15 and 20%.",
        "In shops, prices are shown without tax: don't be surprised if the till asks for a little more!"
      ],
      es: [
        "En verano, en Montreal, sube al Mont-Royal un domingo por la tarde: decenas de personas tocan tambores y bailan en la hierba.",
        "En los restaurantes, el servicio no está incluido: se deja entre un 15 y un 20 % de propina.",
        "En las tiendas, los precios se muestran sin impuestos: ¡no te sorprendas si en caja es un poco más!"
      ]
    },

    // Les recettes de ce pays (une ou plusieurs, séparées par une virgule)
    recettes: [

      /* ----- Pouding chômeur ----- */
      {
        plat: "Pouding chômeur",
        illustration: "pouding-chomeur",
        platTraduction: { fr: "gâteau au sirop des jours difficiles", en: "poor man's syrup pudding", es: "bizcocho con sirope de los tiempos difíciles" },
        categorie: "dessert",
        gout: "sucré",
        vegetarien: true,
        temps: { fr: "1 h", en: "1 hr", es: "1 h" },
        difficulte: "facile",

        etudiant: "",
        ville: "",
        phrasePerso: "",
        photoEtudiant: "",

        motsCles: ["farine", "lait", "œuf"],

        personnes: 8,
        ingredients: [
          { titre: { fr: "Pour le sirop", en: "For the syrup", es: "Para el sirope" } },
          { quantite: 300, unite: "g", nom: { fr: "cassonade (ou sirop d'érable)", en: "brown sugar (or maple syrup)", es: "azúcar moreno (o sirope de arce)" } },
          { quantite: 400, unite: "ml", nom: { fr: "eau", en: "water", es: "agua" } },
          { quantite: 30, unite: "g", nom: { fr: "beurre", en: "butter", es: "mantequilla" } },
          { titre: { fr: "Pour la pâte", en: "For the batter", es: "Para la masa" } },
          { quantite: 190, unite: "g", nom: { fr: "farine", en: "flour", es: "harina" } },
          { quantite: 2, unite: "c. à c.", nom: { fr: "levure chimique", en: "baking powder", es: "levadura química" } },
          { quantite: 80, unite: "g", nom: { fr: "beurre mou", en: "soft butter", es: "mantequilla blanda" } },
          { quantite: 130, unite: "g", nom: { fr: "sucre", en: "sugar", es: "azúcar" } },
          { quantite: 1, unite: "", nom: { fr: "œuf", en: "egg", es: "huevo" } },
          { quantite: 180, unite: "ml", nom: { fr: "lait", en: "milk", es: "leche" } },
          { quantite: 1, unite: "pincée", nom: { fr: "sel", en: "salt", es: "sal" } }
        ],
        etapes: {
          fr: [
            "Préchauffe le four à 180 °C. Fais bouillir la cassonade, l'eau et le beurre 3 minutes, puis réserve ce sirop.",
            "Fouette le beurre mou avec le sucre, puis ajoute l'œuf.",
            "Mélange la farine, la levure et le sel. Ajoute-les à la pâte en alternant avec le lait.",
            "Étale la pâte dans un plat profond et verse doucement le sirop chaud dessus, sans mélanger.",
            "Enfourne 40 minutes : le gâteau remonte à la surface et le sirop se cache au fond. Sers tiède."
          ],
          en: [
            "Preheat the oven to 180 °C. Boil the brown sugar, water and butter for 3 minutes, then set this syrup aside.",
            "Beat the soft butter with the sugar, then add the egg.",
            "Mix the flour, baking powder and salt. Add them to the batter, alternating with the milk.",
            "Spread the batter in a deep dish and gently pour the hot syrup over it, without stirring.",
            "Bake for 40 minutes: the cake rises to the top and the syrup hides underneath. Serve warm."
          ],
          es: [
            "Precalienta el horno a 180 °C. Hierve el azúcar moreno, el agua y la mantequilla 3 minutos y reserva este sirope.",
            "Bate la mantequilla blanda con el azúcar y añade el huevo.",
            "Mezcla la harina, la levadura y la sal. Añádelas a la masa alternando con la leche.",
            "Extiende la masa en una fuente honda y vierte despacio el sirope caliente por encima, sin mezclar.",
            "Hornea 40 minutos: el bizcocho sube a la superficie y el sirope se esconde en el fondo. Sirve templado."
          ]
        },
        occasions: {
          fr: "C'est le dessert des soupers de famille en hiver, et celui des cabanes à sucre au printemps, quand on récolte l'eau d'érable.",
          en: "It's the dessert of winter family dinners, and of spring sugar shacks, when the maple sap is harvested.",
          es: "Es el postre de las cenas familiares de invierno y de las cabañas de azúcar en primavera, cuando se recoge la savia del arce."
        },
        funFacts: {
          fr: [
            "Il serait né pendant la grande crise de 1929 : des ouvrières l'auraient inventé avec les ingrédients les moins chers, pour que tout le monde ait droit à un dessert.",
            "Il faut environ 40 litres d'eau d'érable pour faire un seul litre de sirop !"
          ],
          en: [
            "It's said to have been born during the Great Depression of 1929: factory women are thought to have invented it with the cheapest ingredients, so that everyone could have dessert.",
            "It takes about 40 litres of maple sap to make just one litre of syrup!"
          ],
          es: [
            "Se cree que nació durante la gran crisis de 1929: unas obreras lo habrían inventado con los ingredientes más baratos, para que todos tuvieran postre.",
            "¡Hacen falta unos 40 litros de savia de arce para hacer un solo litro de sirope!"
          ]
        }
      }

    ]
  },

  /* ---------------------- PORTUGAL ---------------------- */
  {
    code: "620",
    pays: { fr: "Portugal", en: "Portugal", es: "Portugal" },
    couleur: "terracotta",
    bonjour: "Olá!",
    bonjourPrononciation: "olà",
    conseils: {
      fr: [
        "Dans l'Alentejo, fais le tour des remparts en étoile d'Elvas et passe sous son immense aqueduc : la ville est classée à l'UNESCO, et souvent très calme.",
        "Le pain, les olives et le fromage posés sur la table ne sont pas offerts : c'est le « couvert ». Tu peux le refuser gentiment si tu n'en veux pas.",
        "Visite l'Alentejo au printemps, quand les champs sont en fleurs : en juillet et en août, il y fait souvent plus de 35 °C."
      ],
      en: [
        "In the Alentejo, walk round the star-shaped walls of Elvas and under its huge aqueduct: the town is a UNESCO site, and often very quiet.",
        "The bread, olives and cheese placed on your table aren't free: that's the “couvert”. You can politely turn it down if you don't want it.",
        "Visit the Alentejo in spring, when the fields are in bloom: in July and August, it's often over 35 °C."
      ],
      es: [
        "En el Alentejo, recorre las murallas en forma de estrella de Elvas y pasa bajo su enorme acueducto: la ciudad es Patrimonio de la UNESCO y suele estar muy tranquila.",
        "El pan, las aceitunas y el queso que te ponen en la mesa no son gratis: es el «couvert». Puedes rechazarlo amablemente si no lo quieres.",
        "Visita el Alentejo en primavera, con los campos en flor: en julio y agosto suele hacer más de 35 °C."
      ]
    },

    // Les recettes de ce pays (une ou plusieurs, séparées par une virgule)
    recettes: [

      /* ----- Sericaia ----- */
      {
        plat: "Sericaia",
        illustration: "sericaia",
        platTraduction: { fr: "flan soufflé à la cannelle", en: "cinnamon soufflé pudding", es: "flan suflé de canela" },
        categorie: "dessert",
        gout: "sucré",
        vegetarien: true,
        temps: { fr: "1 h 15", en: "1 hr 15 min", es: "1 h 15 min" },
        difficulte: "intermédiaire",

        etudiant: "",
        ville: "",
        phrasePerso: "",
        photoEtudiant: "",

        motsCles: ["œuf", "lait", "farine", "citron"],

        personnes: 8,
        ingredients: [
          { quantite: 500, unite: "ml", nom: { fr: "lait entier", en: "whole milk", es: "leche entera" } },
          { quantite: 175, unite: "g", nom: { fr: "sucre", en: "sugar", es: "azúcar" } },
          { quantite: 75, unite: "g", nom: { fr: "farine", en: "flour", es: "harina" } },
          { quantite: 6, unite: "", nom: { fr: "œufs", en: "eggs", es: "huevos" } },
          { quantite: 1, unite: "", nom: { fr: "bâton de cannelle", en: "cinnamon stick", es: "rama de canela" } },
          { quantite: 1, unite: "", nom: { fr: "zeste de citron", en: "strip of lemon zest", es: "tira de piel de limón" } },
          { quantite: 1, unite: "c. à s.", nom: { fr: "cannelle moulue", en: "ground cinnamon", es: "canela molida" } },
          { quantite: 1, unite: "pincée", nom: { fr: "sel", en: "salt", es: "sal" } },
          { quantite: 8, unite: "", nom: { fr: "prunes au sirop, pour servir", en: "plums in syrup, to serve", es: "ciruelas en almíbar, para servir" } }
        ],
        etapes: {
          fr: [
            "Fais chauffer le lait avec le bâton de cannelle et le zeste de citron, puis laisse infuser 10 minutes.",
            "Sépare les œufs. Fouette les jaunes avec le sucre, puis ajoute la farine et le lait filtré.",
            "Fais épaissir à feu doux sans arrêter de remuer, comme une crème pâtissière. Laisse tiédir.",
            "Monte les blancs en neige avec le sel et incorpore-les délicatement à la crème.",
            "Dépose la pâte dans un plat en terre par grandes cuillerées, en les croisant, et couvre de cannelle.",
            "Enfourne 35 minutes à 180 °C : le dessus doit gonfler et se fendre. Sers froid avec les prunes et leur sirop."
          ],
          en: [
            "Heat the milk with the cinnamon stick and lemon zest, then leave to infuse for 10 minutes.",
            "Separate the eggs. Whisk the yolks with the sugar, then add the flour and the strained milk.",
            "Thicken over a low heat, stirring all the time, like custard. Leave to cool a little.",
            "Whisk the egg whites with the salt until stiff and gently fold them into the custard.",
            "Place the mixture in an earthenware dish in large, criss-crossing spoonfuls, and cover with cinnamon.",
            "Bake for 35 minutes at 180 °C: the top should puff up and crack. Serve cold with the plums and their syrup."
          ],
          es: [
            "Calienta la leche con la rama de canela y la piel de limón y deja infusionar 10 minutos.",
            "Separa los huevos. Bate las yemas con el azúcar y añade la harina y la leche colada.",
            "Espesa a fuego suave sin dejar de remover, como una crema pastelera. Deja templar.",
            "Monta las claras a punto de nieve con la sal e incorpóralas con cuidado a la crema.",
            "Pon la masa en una fuente de barro a grandes cucharadas, cruzándolas, y cúbrela de canela.",
            "Hornea 35 minutos a 180 °C: la superficie debe inflarse y agrietarse. Sirve fría con las ciruelas y su almíbar."
          ]
        },
        occasions: {
          fr: "On la sert aux repas de fête, aux mariages et à Noël dans l'Alentejo, une région du sud. Les fentes sur le dessus sont la preuve qu'elle est réussie.",
          en: "It's served at festive meals, weddings and Christmas in the Alentejo, a southern region. The cracks on top prove that it's a success.",
          es: "Se sirve en comidas de fiesta, bodas y Navidad en el Alentejo, una región del sur. Las grietas de arriba demuestran que ha salido bien."
        },
        funFacts: {
          fr: [
            "Deux couvents voisins, à Elvas et à Vila Viçosa, se disputent son invention depuis des siècles.",
            "Beaucoup de desserts du pays sont nés dans des couvents. On raconte que les religieuses utilisaient les blancs d'œufs pour repasser leurs habits : il fallait bien faire quelque chose des jaunes !"
          ],
          en: [
            "Two neighbouring convents, in Elvas and Vila Viçosa, have been arguing over who invented it for centuries.",
            "Many of the country's desserts were born in convents. The story goes that nuns used egg whites to starch their habits: they had to do something with the yolks!"
          ],
          es: [
            "Dos conventos vecinos, en Elvas y Vila Viçosa, se disputan su invención desde hace siglos.",
            "Muchos postres del país nacieron en conventos. Se cuenta que las monjas usaban las claras para almidonar sus hábitos: ¡había que hacer algo con las yemas!"
          ]
        }
      }

    ]
  },

  /* ---------------------- ALLEMAGNE ---------------------- */
  {
    code: "276",
    pays: { fr: "Allemagne", en: "Germany", es: "Alemania" },
    couleur: "jaune-soleil",
    bonjour: "Guten Tag!",
    bonjourPrononciation: "",
    conseils: {
      fr: [
        "À Cologne, monte les 533 marches de la tour sud de la cathédrale : tout en haut, tu vois le Rhin et toute la vieille ville.",
        "Garde tes bouteilles et tes canettes vides : rapporte-les à la machine du supermarché et tu récupères la consigne, le « Pfand ».",
        "Fais tes courses avant le dimanche : presque tous les magasins sont fermés ce jour-là, sauf dans les grandes gares."
      ],
      en: [
        "In Cologne, climb the 533 steps of the cathedral's south tower: from the top, you can see the Rhine and the whole old town.",
        "Keep your empty bottles and cans: take them back to the machine at the supermarket and you get your deposit, the “Pfand”, back.",
        "Do your shopping before Sunday: almost all shops are closed that day, except in the main train stations."
      ],
      es: [
        "En Colonia, sube los 533 escalones de la torre sur de la catedral: desde arriba se ven el Rin y todo el casco antiguo.",
        "Guarda las botellas y latas vacías: llévalas a la máquina del supermercado y recuperas el depósito, el «Pfand».",
        "Haz la compra antes del domingo: casi todas las tiendas cierran ese día, salvo en las grandes estaciones."
      ]
    },

    // Les recettes de ce pays (une ou plusieurs, séparées par une virgule)
    recettes: [

      /* ----- Himmel un Ääd ----- */
      {
        plat: "Himmel un Ääd",
        illustration: "himmel-un-aad",
        platTraduction: { fr: "purée de pommes de terre et de pommes au boudin noir", en: "mashed potato and apple with black pudding", es: "puré de patata y manzana con morcilla" },
        categorie: "plat",
        gout: "salé",
        vegetarien: false,
        temps: { fr: "45 minutes", en: "45 minutes", es: "45 minutos" },
        difficulte: "facile",

        etudiant: "",
        ville: "",
        phrasePerso: "",
        photoEtudiant: "",

        motsCles: ["pomme de terre", "oignon", "lait", "viande"],

        personnes: 4,
        ingredients: [
          { quantite: 1000, unite: "g", nom: { fr: "pommes de terre à purée", en: "floury potatoes", es: "patatas para puré" } },
          { quantite: 500, unite: "g", nom: { fr: "pommes acidulées", en: "tart apples", es: "manzanas ácidas" } },
          { quantite: 400, unite: "g", nom: { fr: "boudin noir", en: "black pudding", es: "morcilla" } },
          { quantite: 2, unite: "", nom: { fr: "gros oignons", en: "large onions", es: "cebollas grandes" } },
          { quantite: 60, unite: "g", nom: { fr: "beurre", en: "butter", es: "mantequilla" } },
          { quantite: 150, unite: "ml", nom: { fr: "lait chaud", en: "hot milk", es: "leche caliente" } },
          { quantite: 1, unite: "c. à s.", nom: { fr: "sucre", en: "sugar", es: "azúcar" } },
          { quantite: null, unite: "", nom: { fr: "sel, poivre et muscade", en: "salt, pepper and nutmeg", es: "sal, pimienta y nuez moscada" } }
        ],
        etapes: {
          fr: [
            "Épluche les pommes de terre et fais-les cuire 20 minutes dans l'eau salée.",
            "Épluche les pommes, coupe-les en morceaux et fais-les fondre 10 minutes à feu doux avec le sucre et un peu d'eau.",
            "Fais dorer les oignons en rondelles dans la moitié du beurre, jusqu'à ce qu'ils soient bien bruns.",
            "Écrase les pommes de terre avec le lait, le reste du beurre et la muscade, puis mélange avec les pommes.",
            "Coupe le boudin en tranches épaisses et fais-le griller 2 à 3 minutes de chaque côté.",
            "Sers la purée avec le boudin et les oignons par-dessus."
          ],
          en: [
            "Peel the potatoes and boil them in salted water for 20 minutes.",
            "Peel the apples, cut them into pieces and soften them over a low heat for 10 minutes with the sugar and a little water.",
            "Fry the sliced onions in half the butter until well browned.",
            "Mash the potatoes with the milk, the rest of the butter and the nutmeg, then mix in the apples.",
            "Cut the black pudding into thick slices and fry for 2 to 3 minutes on each side.",
            "Serve the mash topped with the black pudding and onions."
          ],
          es: [
            "Pela las patatas y cuécelas 20 minutos en agua con sal.",
            "Pela las manzanas, trocéalas y deja que se ablanden 10 minutos a fuego suave con el azúcar y un poco de agua.",
            "Dora las cebollas en aros en la mitad de la mantequilla, hasta que estén bien tostadas.",
            "Aplasta las patatas con la leche, el resto de la mantequilla y la nuez moscada, y mézclalas con las manzanas.",
            "Corta la morcilla en rodajas gruesas y dórala de 2 a 3 minutos por cada lado.",
            "Sirve el puré con la morcilla y las cebollas por encima."
          ]
        },
        occasions: {
          fr: "On le mange en automne, à la saison des pommes, à la maison ou dans les brasseries de Cologne et de toute la Rhénanie.",
          en: "People eat it in autumn, in apple season, at home or in the brewery taverns of Cologne and the whole Rhineland.",
          es: "Se come en otoño, en temporada de manzanas, en casa o en las cervecerías de Colonia y de toda Renania."
        },
        funFacts: {
          fr: [
            "Son nom veut dire « ciel et terre » dans le dialecte de Cologne : les pommes poussent dans le ciel, les pommes de terre dans la terre.",
            "Dans les brasseries de Cologne, le serveur remplace ton verre vide sans te demander. Pour qu'il s'arrête, pose ton sous-verre sur le verre !"
          ],
          en: [
            "Its name means “heaven and earth” in the Cologne dialect: apples grow up in the sky, potatoes down in the earth.",
            "In Cologne's taverns, the waiter replaces your empty glass without asking. To make him stop, put your beer mat on top of the glass!"
          ],
          es: [
            "Su nombre significa «cielo y tierra» en el dialecto de Colonia: las manzanas crecen en el cielo y las patatas en la tierra.",
            "En las cervecerías de Colonia, el camarero cambia tu vaso vacío sin preguntar. Para que pare, ¡pon el posavasos encima del vaso!"
          ]
        }
      }

    ]
  },

  /* ---------------------- ROYAUME-UNI ---------------------- */
  {
    code: "826",
    pays: { fr: "Royaume-Uni", en: "United Kingdom", es: "Reino Unido" },
    couleur: "bougainvillier",
    bonjour: "Hello!",
    bonjourPrononciation: "",
    conseils: {
      fr: [
        "À Édimbourg, monte sur l'Arthur's Seat au lever du soleil : c'est un ancien volcan en pleine ville, et il faut moins d'une heure de marche.",
        "Fais toujours la queue, même à l'arrêt de bus : passer devant les autres est l'une des pires impolitesses !",
        "Avant de partir, vérifie s'il te faut une ETA, l'autorisation de voyage à demander en ligne. Et achète tes billets de train à l'avance : ils sont bien moins chers."
      ],
      en: [
        "In Edinburgh, climb Arthur's Seat at sunrise: it's an ancient volcano right in the city, and the walk takes less than an hour.",
        "Always queue, even at the bus stop: pushing in is one of the rudest things you can do!",
        "Before you leave, check whether you need an ETA, the travel authorisation you apply for online. And buy train tickets in advance: they're much cheaper."
      ],
      es: [
        "En Edimburgo, sube a Arthur's Seat al amanecer: es un antiguo volcán en plena ciudad y se tarda menos de una hora andando.",
        "Haz siempre cola, incluso en la parada del autobús: ¡colarse es una de las peores faltas de educación!",
        "Antes de salir, comprueba si necesitas una ETA, la autorización de viaje que se pide en línea. Y compra los billetes de tren con antelación: son mucho más baratos."
      ]
    },

    // Les recettes de ce pays (une ou plusieurs, séparées par une virgule)
    recettes: [

      /* ----- Cullen skink ----- */
      {
        plat: "Cullen skink",
        illustration: "cullen-skink",
        platTraduction: { fr: "soupe écossaise au haddock fumé", en: "Scottish smoked haddock soup", es: "sopa escocesa de eglefino ahumado" },
        categorie: "entrée",
        gout: "salé",
        vegetarien: false,
        temps: { fr: "45 minutes", en: "45 minutes", es: "45 minutos" },
        difficulte: "facile",

        etudiant: "",
        ville: "",
        phrasePerso: "",
        photoEtudiant: "",

        motsCles: ["poisson", "pomme de terre", "lait", "oignon"],

        personnes: 4,
        ingredients: [
          { quantite: 450, unite: "g", nom: { fr: "filet de haddock fumé", en: "smoked haddock fillet", es: "filete de eglefino ahumado" } },
          { quantite: 450, unite: "g", nom: { fr: "pommes de terre", en: "potatoes", es: "patatas" } },
          { quantite: 1, unite: "", nom: { fr: "gros oignon", en: "large onion", es: "cebolla grande" } },
          { quantite: 50, unite: "g", nom: { fr: "beurre", en: "butter", es: "mantequilla" } },
          { quantite: 500, unite: "ml", nom: { fr: "lait entier", en: "whole milk", es: "leche entera" } },
          { quantite: 300, unite: "ml", nom: { fr: "eau", en: "water", es: "agua" } },
          { quantite: 1, unite: "", nom: { fr: "feuille de laurier", en: "bay leaf", es: "hoja de laurel" } },
          { quantite: 2, unite: "c. à s.", nom: { fr: "persil ou ciboulette hachés", en: "chopped parsley or chives", es: "perejil o cebollino picados" } },
          { quantite: null, unite: "", nom: { fr: "poivre", en: "pepper", es: "pimienta" } }
        ],
        etapes: {
          fr: [
            "Mets le poisson dans une casserole avec le lait et le laurier. Chauffe doucement et laisse frémir 8 minutes.",
            "Sors le poisson, effeuille-le en gros morceaux et enlève la peau et les arêtes. Garde le lait.",
            "Dans une autre casserole, fais fondre l'oignon haché dans le beurre 10 minutes, sans le colorer.",
            "Ajoute les pommes de terre en petits dés et l'eau. Fais cuire 15 minutes, puis écrases-en une partie pour épaissir.",
            "Verse le lait filtré, ajoute le poisson et réchauffe sans faire bouillir.",
            "Poivre, parsème de persil et sers avec du pain grillé. Goûte avant de saler : le poisson l'est déjà."
          ],
          en: [
            "Put the fish in a saucepan with the milk and bay leaf. Heat gently and simmer for 8 minutes.",
            "Take out the fish, flake it into large pieces and remove the skin and bones. Keep the milk.",
            "In another saucepan, soften the chopped onion in the butter for 10 minutes, without browning.",
            "Add the diced potatoes and the water. Cook for 15 minutes, then mash some of them to thicken the soup.",
            "Pour in the strained milk, add the fish and heat through without boiling.",
            "Add pepper, sprinkle with parsley and serve with toast. Taste before adding salt: the fish is already salty."
          ],
          es: [
            "Pon el pescado en una cazuela con la leche y el laurel. Calienta suavemente y cuece 8 minutos a fuego muy bajo.",
            "Saca el pescado, desmenúzalo en trozos grandes y quita la piel y las espinas. Guarda la leche.",
            "En otra cazuela, rehoga la cebolla picada en la mantequilla 10 minutos, sin que se dore.",
            "Añade las patatas en daditos y el agua. Cuece 15 minutos y aplasta una parte para espesar.",
            "Vierte la leche colada, añade el pescado y calienta sin que hierva.",
            "Añade pimienta, espolvorea perejil y sirve con pan tostado. Prueba antes de salar: el pescado ya lleva sal."
          ]
        },
        occasions: {
          fr: "On la sert les soirs d'hiver, et souvent en entrée du Burns Supper, le 25 janvier, quand les Écossais fêtent leur poète Robert Burns.",
          en: "It's served on winter evenings, and often as the starter of the Burns Supper on 25 January, when Scots celebrate their poet Robert Burns.",
          es: "Se sirve en las noches de invierno, y a menudo como entrante de la Burns Supper, el 25 de enero, cuando los escoceses celebran a su poeta Robert Burns."
        },
        funFacts: {
          fr: [
            "« Skink » désignait une soupe de jarret de bœuf. Dans le petit port de Cullen, le bœuf manquait mais le poisson fumé était partout : la recette a changé, le nom est resté !",
            "Le village de Cullen organise même un championnat du monde de cette soupe."
          ],
          en: [
            "“Skink” used to mean a beef shin soup. In the little port of Cullen, beef was scarce but smoked fish was everywhere: the recipe changed, the name stayed!",
            "The village of Cullen even holds a world championship for this soup."
          ],
          es: [
            "«Skink» era una sopa de morcillo de ternera. En el pequeño puerto de Cullen faltaba la carne, pero había pescado ahumado por todas partes: la receta cambió, ¡el nombre se quedó!",
            "El pueblo de Cullen organiza incluso un campeonato del mundo de esta sopa."
          ]
        }
      }

    ]
  },

  /* ---------------------- POLOGNE ---------------------- */
  {
    code: "616",
    pays: { fr: "Pologne", en: "Poland", es: "Polonia" },
    couleur: "terracotta",
    bonjour: "Dzień dobry!",
    bonjourPrononciation: "djègne dobré",
    conseils: {
      fr: [
        "Près de Cracovie, descends dans la mine de sel de Wieliczka : il y a des lacs, des statues et même une chapelle entièrement sculptée dans le sel.",
        "Invité chez quelqu'un ? Enlève tes chaussures à l'entrée, et si tu apportes des fleurs, choisis un nombre impair : les bouquets pairs sont pour les enterrements.",
        "Pour un vrai repas maison à petit prix, pousse la porte d'un « bar mleczny », un « bar à lait » : c'est une cantine populaire, simple et délicieuse."
      ],
      en: [
        "Near Krakow, go down into the Wieliczka salt mine: there are lakes, statues and even a chapel carved entirely out of salt.",
        "Invited to someone's home? Take off your shoes at the door, and if you bring flowers, choose an odd number: even ones are for funerals.",
        "For a real home-style meal on a budget, try a “bar mleczny”, a “milk bar”: it's a simple, delicious local canteen."
      ],
      es: [
        "Cerca de Cracovia, baja a la mina de sal de Wieliczka: hay lagos, estatuas y hasta una capilla tallada por completo en la sal.",
        "¿Te invitan a una casa? Quítate los zapatos en la entrada y, si llevas flores, que sean impares: los ramos pares son para los funerales.",
        "Para una auténtica comida casera y barata, entra en un «bar mleczny», un «bar de leche»: es un comedor popular, sencillo y delicioso."
      ]
    },

    // Les recettes de ce pays (une ou plusieurs, séparées par une virgule)
    recettes: [

      /* ----- Kutia ----- */
      {
        plat: "Kutia",
        illustration: "kutia",
        platTraduction: { fr: "blé au pavot, au miel et aux noix", en: "wheat with poppy seeds, honey and nuts", es: "trigo con semillas de amapola, miel y nueces" },
        categorie: "dessert",
        gout: "sucré",
        vegetarien: true,
        temps: { fr: "1 h 30 (+ une nuit de trempage)", en: "1 hr 30 min (+ soaking overnight)", es: "1 h 30 min (+ una noche de remojo)" },
        difficulte: "facile",

        etudiant: "",
        ville: "",
        phrasePerso: "",
        photoEtudiant: "",

        motsCles: ["miel", "lait"],

        personnes: 8,
        ingredients: [
          { quantite: 200, unite: "g", nom: { fr: "blé en grains", en: "wheat berries", es: "trigo en grano" } },
          { quantite: 200, unite: "g", nom: { fr: "graines de pavot", en: "poppy seeds", es: "semillas de amapola" } },
          { quantite: 500, unite: "ml", nom: { fr: "lait", en: "milk", es: "leche" } },
          { quantite: 150, unite: "g", nom: { fr: "miel", en: "honey", es: "miel" } },
          { quantite: 100, unite: "g", nom: { fr: "raisins secs", en: "raisins", es: "pasas" } },
          { quantite: 100, unite: "g", nom: { fr: "noix", en: "walnuts", es: "nueces" } },
          { quantite: 50, unite: "g", nom: { fr: "amandes", en: "almonds", es: "almendras" } },
          { quantite: 1, unite: "", nom: { fr: "zeste d'orange", en: "grated orange zest", es: "ralladura de naranja" } }
        ],
        etapes: {
          fr: [
            "La veille, mets le blé à tremper dans de l'eau froide.",
            "Égoutte-le et fais-le cuire 1 heure dans de l'eau, jusqu'à ce qu'il soit tendre. Laisse-le refroidir.",
            "Pendant ce temps, fais cuire le pavot 15 minutes à feu doux dans le lait, puis égoutte-le bien.",
            "Mixe le pavot ou pile-le longtemps au mortier, jusqu'à obtenir une pâte.",
            "Mélange avec le blé, le miel, les raisins, les noix et les amandes hachées et le zeste d'orange. Mets au frais quelques heures avant de servir."
          ],
          en: [
            "The day before, leave the wheat to soak in cold water.",
            "Drain and cook it in water for 1 hour, until tender. Leave to cool.",
            "Meanwhile, simmer the poppy seeds in the milk for 15 minutes, then drain well.",
            "Blend the poppy seeds or pound them in a mortar for a good while, until you have a paste.",
            "Mix with the wheat, honey, raisins, chopped walnuts and almonds, and orange zest. Chill for a few hours before serving."
          ],
          es: [
            "La víspera, pon el trigo en remojo en agua fría.",
            "Escúrrelo y cuécelo 1 hora en agua, hasta que esté tierno. Deja que se enfríe.",
            "Mientras tanto, cuece las semillas de amapola en la leche 15 minutos a fuego suave y escúrrelas bien.",
            "Tritura las semillas o májalas un buen rato en el mortero, hasta obtener una pasta.",
            "Mezcla con el trigo, la miel, las pasas, las nueces y almendras picadas y la ralladura de naranja. Deja en la nevera unas horas antes de servir."
          ]
        },
        occasions: {
          fr: "C'est un plat du réveillon de Noël, la Wigilia, surtout dans les familles qui viennent de l'est. On attend la première étoile dans le ciel pour passer à table.",
          en: "It's a Christmas Eve dish, for the Wigilia supper, especially in families with roots in the east. Everyone waits for the first star in the sky before sitting down.",
          es: "Es un plato de Nochebuena, la Wigilia, sobre todo en las familias que vienen del este. Se espera a la primera estrella del cielo para sentarse a la mesa."
        },
        funFacts: {
          fr: [
            "Autrefois, on en lançait une cuillerée au plafond : plus il restait de grains collés, meilleure serait la récolte !",
            "Le soir de Noël, on prépare douze plats sans viande et on laisse une place vide à table, pour un invité inattendu."
          ],
          en: [
            "In the old days, people threw a spoonful at the ceiling: the more grains stuck, the better the harvest would be!",
            "On Christmas Eve, people make twelve meat-free dishes and leave an empty place at the table for an unexpected guest."
          ],
          es: [
            "Antiguamente se lanzaba una cucharada al techo: cuantos más granos se quedaban pegados, ¡mejor sería la cosecha!",
            "En Nochebuena se preparan doce platos sin carne y se deja un sitio vacío en la mesa, para un invitado inesperado."
          ]
        }
      }

    ]
  },

  /* ---------------------- FINLANDE ---------------------- */
  {
    code: "246",
    pays: { fr: "Finlande", en: "Finland", es: "Finlandia" },
    couleur: "olive",
    bonjour: "Moi!",
    bonjourPrononciation: "moï",
    conseils: {
      fr: [
        "À Helsinki, prends le petit ferry pour l'île-forteresse de Suomenlinna : un quart d'heure de traversée, et c'est le même ticket que le tram.",
        "Si on t'invite au sauna, dis oui ! Prends une douche avant d'entrer, et ne t'inquiète pas des silences : ici, ils sont reposants.",
        "Pour voir des aurores boréales, va en Laponie entre septembre et mars, loin des lumières des villes, et prévois plusieurs nuits."
      ],
      en: [
        "In Helsinki, take the little ferry to the island fortress of Suomenlinna: it's a fifteen-minute crossing, on the same ticket as the tram.",
        "If you're invited to the sauna, say yes! Shower before you go in, and don't worry about the silences: here, they're restful.",
        "To see the northern lights, go to Lapland between September and March, away from city lights, and plan several nights."
      ],
      es: [
        "En Helsinki, toma el pequeño ferri a la isla fortaleza de Suomenlinna: un cuarto de hora de travesía, con el mismo billete que el tranvía.",
        "Si te invitan a la sauna, ¡di que sí! Dúchate antes de entrar y no te preocupes por los silencios: aquí son relajantes.",
        "Para ver auroras boreales, ve a Laponia entre septiembre y marzo, lejos de las luces de las ciudades, y reserva varias noches."
      ]
    },

    // Les recettes de ce pays (une ou plusieurs, séparées par une virgule)
    recettes: [

      /* ----- Runebergintorttu ----- */
      {
        plat: "Runebergintorttu",
        illustration: "runebergintorttu",
        platTraduction: { fr: "petits gâteaux aux amandes et à la framboise", en: "little almond cakes with raspberry jam", es: "pastelitos de almendra y frambuesa" },
        categorie: "dessert",
        gout: "sucré",
        vegetarien: true,
        temps: { fr: "1 h", en: "1 hr", es: "1 h" },
        difficulte: "intermédiaire",

        etudiant: "",
        ville: "",
        phrasePerso: "",
        photoEtudiant: "",

        motsCles: ["farine", "œuf"],

        personnes: 10,
        ingredients: [
          { titre: { fr: "Pour la pâte", en: "For the batter", es: "Para la masa" } },
          { quantite: 150, unite: "g", nom: { fr: "beurre mou", en: "soft butter", es: "mantequilla blanda" } },
          { quantite: 130, unite: "g", nom: { fr: "sucre", en: "sugar", es: "azúcar" } },
          { quantite: 2, unite: "", nom: { fr: "œufs", en: "eggs", es: "huevos" } },
          { quantite: 150, unite: "g", nom: { fr: "farine", en: "flour", es: "harina" } },
          { quantite: 80, unite: "g", nom: { fr: "amandes en poudre", en: "ground almonds", es: "almendra molida" } },
          { quantite: 60, unite: "g", nom: { fr: "biscuits aux épices écrasés", en: "crushed spiced biscuits", es: "galletas especiadas trituradas" } },
          { quantite: 1, unite: "c. à c.", nom: { fr: "levure chimique", en: "baking powder", es: "levadura química" } },
          { quantite: 1, unite: "c. à c.", nom: { fr: "cardamome moulue", en: "ground cardamom", es: "cardamomo molido" } },
          { quantite: 100, unite: "ml", nom: { fr: "crème liquide", en: "single cream", es: "nata líquida" } },
          { titre: { fr: "Pour le sirop et le décor", en: "For the syrup and topping", es: "Para el almíbar y la decoración" } },
          { quantite: 150, unite: "ml", nom: { fr: "eau", en: "water", es: "agua" } },
          { quantite: 70, unite: "g", nom: { fr: "sucre", en: "sugar", es: "azúcar" } },
          { quantite: 2, unite: "c. à s.", nom: { fr: "rhum (ou jus d'orange)", en: "rum (or orange juice)", es: "ron (o zumo de naranja)" } },
          { quantite: 100, unite: "g", nom: { fr: "confiture de framboises", en: "raspberry jam", es: "mermelada de frambuesa" } },
          { quantite: 100, unite: "g", nom: { fr: "sucre glace", en: "icing sugar", es: "azúcar glas" } }
        ],
        etapes: {
          fr: [
            "Préchauffe le four à 200 °C et beurre 10 petits moules hauts ou des moules à muffins.",
            "Fouette le beurre et le sucre, puis ajoute les œufs un par un.",
            "Mélange la farine, les amandes, les biscuits, la levure et la cardamome. Ajoute-les à la pâte avec la crème.",
            "Remplis les moules aux trois quarts et enfourne 15 à 18 minutes.",
            "Fais bouillir l'eau et le sucre, ajoute le rhum, et arrose doucement les gâteaux tièdes de ce sirop.",
            "Pose un peu de confiture au centre. Mélange le sucre glace avec quelques gouttes d'eau et trace un anneau blanc autour."
          ],
          en: [
            "Preheat the oven to 200 °C and butter 10 small tall moulds or muffin tins.",
            "Beat the butter and sugar, then add the eggs one at a time.",
            "Mix the flour, almonds, biscuits, baking powder and cardamom. Add them to the batter with the cream.",
            "Fill the moulds three-quarters full and bake for 15 to 18 minutes.",
            "Boil the water and sugar, add the rum, and slowly spoon this syrup over the warm cakes.",
            "Put a little jam in the middle. Mix the icing sugar with a few drops of water and pipe a white ring around it."
          ],
          es: [
            "Precalienta el horno a 200 °C y unta con mantequilla 10 moldes pequeños y altos o moldes de magdalenas.",
            "Bate la mantequilla y el azúcar y añade los huevos de uno en uno.",
            "Mezcla la harina, la almendra, las galletas, la levadura y el cardamomo. Añádelos a la masa con la nata.",
            "Llena los moldes hasta tres cuartos y hornea de 15 a 18 minutos.",
            "Hierve el agua y el azúcar, añade el ron y riega despacio los pasteles templados con este almíbar.",
            "Pon un poco de mermelada en el centro. Mezcla el azúcar glas con unas gotas de agua y dibuja un anillo blanco alrededor."
          ]
        },
        occasions: {
          fr: "On les mange de janvier au 5 février, jour anniversaire du poète national Johan Ludvig Runeberg. Le lendemain, ils disparaissent des boulangeries !",
          en: "They're eaten from January until 5 February, the birthday of the national poet Johan Ludvig Runeberg. The next day, they vanish from the bakeries!",
          es: "Se comen de enero al 5 de febrero, cumpleaños del poeta nacional Johan Ludvig Runeberg. Al día siguiente, ¡desaparecen de las panaderías!"
        },
        funFacts: {
          fr: [
            "On raconte que Runeberg en mangeait un chaque matin. Sa femme Fredrika, écrivaine elle aussi, aurait inventé la recette avec des restes de biscuits.",
            "Le 5 février, les villes hissent le drapeau : c'est l'un des rares pays où l'on fête un poète avec un gâteau."
          ],
          en: [
            "The story goes that Runeberg ate one every morning. His wife Fredrika, also a writer, is said to have invented the recipe using leftover biscuits.",
            "On 5 February, towns fly the flag: it's one of the few countries that celebrate a poet with a cake."
          ],
          es: [
            "Se cuenta que Runeberg se comía uno cada mañana. Su mujer Fredrika, también escritora, habría inventado la receta con restos de galletas.",
            "El 5 de febrero, las ciudades izan la bandera: es uno de los pocos países que celebran a un poeta con un pastel."
          ]
        }
      }

    ]
  },

  /* ---------------------- GÉORGIE ---------------------- */
  {
    code: "268",
    pays: { fr: "Géorgie", en: "Georgia", es: "Georgia" },
    couleur: "jaune-soleil",
    bonjour: "გამარჯობა!",
    bonjourPrononciation: "gamardjoba",
    conseils: {
      fr: [
        "À Tbilissi, va te détendre dans les bains de soufre du quartier d'Abanotoubani : l'eau sort de terre naturellement chaude, sous des coupoles de briques.",
        "Pendant un « supra », le grand repas de fête, attends le toast du « tamada » avant de boire : c'est lui qui guide la soirée.",
        "Pour les montagnes de Kazbegui, prends une « marchroutka », un minibus, à la gare de Didoubé : environ 3 heures de route magnifique."
      ],
      en: [
        "In Tbilisi, relax in the sulphur baths of the Abanotubani district: the water comes out of the ground naturally hot, beneath brick domes.",
        "During a “supra”, the great feast, wait for the toast of the “tamada” before drinking: he's the one who leads the evening.",
        "For the Kazbegi mountains, take a “marshrutka”, a minibus, from Didube station: about 3 hours along a beautiful road."
      ],
      es: [
        "En Tiflis, relájate en los baños de azufre del barrio de Abanotubani: el agua sale de la tierra caliente de forma natural, bajo cúpulas de ladrillo.",
        "Durante un «supra», el gran banquete, espera el brindis del «tamada» antes de beber: él dirige la velada.",
        "Para las montañas de Kazbegi, toma una «marshrutka», un minibús, en la estación de Didube: unas 3 horas por una carretera preciosa."
      ]
    },

    // Les recettes de ce pays (une ou plusieurs, séparées par une virgule)
    recettes: [

      /* ----- Pkhali ----- */
      {
        plat: "Pkhali",
        illustration: "pkhali",
        platTraduction: { fr: "boulettes d'épinards aux noix", en: "spinach and walnut balls", es: "bolitas de espinacas con nueces" },
        categorie: "entrée",
        gout: "salé",
        vegetarien: true,
        temps: { fr: "35 minutes (+ 1 h au frais)", en: "35 minutes (+ 1 hr in the fridge)", es: "35 minutos (+ 1 h en la nevera)" },
        difficulte: "facile",

        etudiant: "",
        ville: "",
        phrasePerso: "",
        photoEtudiant: "",

        motsCles: ["oignon"],

        personnes: 5,
        ingredients: [
          { quantite: 500, unite: "g", nom: { fr: "épinards frais", en: "fresh spinach", es: "espinacas frescas" } },
          { quantite: 120, unite: "g", nom: { fr: "noix", en: "walnuts", es: "nueces" } },
          { quantite: 2, unite: "", nom: { fr: "gousses d'ail", en: "garlic cloves", es: "dientes de ajo" } },
          { quantite: 1, unite: "", nom: { fr: "petit oignon", en: "small onion", es: "cebolla pequeña" } },
          { quantite: 1, unite: "", nom: { fr: "petit bouquet de coriandre", en: "small bunch of coriander", es: "manojo pequeño de cilantro" } },
          { quantite: 1, unite: "c. à c.", nom: { fr: "coriandre moulue", en: "ground coriander", es: "cilantro molido" } },
          { quantite: 0.5, unite: "c. à c.", nom: { fr: "fenugrec moulu", en: "ground fenugreek", es: "fenogreco molido" } },
          { quantite: 1, unite: "c. à s.", nom: { fr: "vinaigre de vin", en: "wine vinegar", es: "vinagre de vino" } },
          { quantite: 0.5, unite: "", nom: { fr: "grenade", en: "pomegranate", es: "granada" } },
          { quantite: null, unite: "", nom: { fr: "sel et poivre", en: "salt and pepper", es: "sal y pimienta" } }
        ],
        etapes: {
          fr: [
            "Plonge les épinards 1 minute dans l'eau bouillante, puis dans l'eau froide. Presse-les très fort entre tes mains pour enlever toute l'eau.",
            "Mixe les noix avec l'ail, la coriandre fraîche, les épices et le vinaigre, jusqu'à obtenir une pâte.",
            "Hache finement les épinards et l'oignon, puis mélange-les avec la pâte de noix. Sale et poivre.",
            "Forme des boulettes avec les mains mouillées et creuse un petit trou dessus avec le doigt.",
            "Mets au frais 1 heure et décore de grains de grenade."
          ],
          en: [
            "Plunge the spinach into boiling water for 1 minute, then into cold water. Squeeze it very hard in your hands to remove all the water.",
            "Blend the walnuts with the garlic, fresh coriander, spices and vinegar to a paste.",
            "Finely chop the spinach and onion, then mix them with the walnut paste. Season with salt and pepper.",
            "Shape into balls with wet hands and make a small dent in the top with your finger.",
            "Chill for 1 hour and decorate with pomegranate seeds."
          ],
          es: [
            "Sumerge las espinacas 1 minuto en agua hirviendo y luego en agua fría. Apriétalas muy fuerte con las manos para quitar toda el agua.",
            "Tritura las nueces con el ajo, el cilantro fresco, las especias y el vinagre hasta obtener una pasta.",
            "Pica finamente las espinacas y la cebolla y mézclalas con la pasta de nueces. Salpimienta.",
            "Forma bolitas con las manos mojadas y haz un hoyito encima con el dedo.",
            "Deja 1 hora en la nevera y decora con granos de granada."
          ]
        },
        occasions: {
          fr: "On les pose sur la table au début du « supra », le grand repas des mariages, des anniversaires et du Nouvel An. Il y en a souvent de plusieurs couleurs : épinards, betterave, haricots verts.",
          en: "They're placed on the table at the start of the “supra”, the great feast for weddings, birthdays and New Year. They often come in several colours: spinach, beetroot, green beans.",
          es: "Se ponen en la mesa al principio del «supra», el gran banquete de bodas, cumpleaños y Año Nuevo. Suele haber de varios colores: espinacas, remolacha, judías verdes."
        },
        funFacts: {
          fr: [
            "Pendant un supra, on n'enlève pas les plats : quand il n'y a plus de place, on empile les assiettes les unes sur les autres !",
            "Pour dire bonjour, on souhaite la victoire : « gamardjoba » vient du mot qui veut dire « vaincre »."
          ],
          en: [
            "During a supra, the dishes aren't cleared away: when there's no room left, the plates are stacked on top of one another!",
            "To say hello, people wish you victory: “gamarjoba” comes from the word for “winning”."
          ],
          es: [
            "Durante un supra no se retiran los platos: cuando ya no queda sitio, ¡se apilan unos encima de otros!",
            "Para saludar se desea la victoria: «gamarjoba» viene de la palabra que significa «vencer»."
          ]
        }
      }

    ]
  },

  /* ---------------------- INDE ---------------------- */
  {
    code: "356",
    pays: { fr: "Inde", en: "India", es: "India" },
    couleur: "bougainvillier",
    bonjour: "வணக்கம்",
    bonjourPrononciation: "vanakkam",
    conseils: {
      fr: [
        "À Madurai, dans le sud, entre dans le temple de Minakshi le soir : on y porte le dieu Shiva en procession jusqu'à la chambre de la déesse.",
        "Enlève tes chaussures avant d'entrer dans un temple ou chez quelqu'un, et mange avec la main droite.",
        "Demande ton visa en ligne avant de partir, uniquement sur le site officiel. Pour le Tamil Nadu, viens entre décembre et mars : il fait plus frais et plus sec."
      ],
      en: [
        "In Madurai, in the south, visit the Meenakshi temple in the evening: the god Shiva is carried in procession to the goddess's chamber.",
        "Take off your shoes before entering a temple or someone's home, and eat with your right hand.",
        "Apply for your visa online before you leave, only on the official website. For Tamil Nadu, come between December and March: it's cooler and drier."
      ],
      es: [
        "En Madurai, en el sur, entra en el templo de Meenakshi por la noche: llevan al dios Shiva en procesión hasta la habitación de la diosa.",
        "Quítate los zapatos antes de entrar en un templo o en casa de alguien, y come con la mano derecha.",
        "Pide tu visado en línea antes de salir, solo en la web oficial. Para Tamil Nadu, ven entre diciembre y marzo: hace más fresco y llueve menos."
      ]
    },

    // Les recettes de ce pays (une ou plusieurs, séparées par une virgule)
    recettes: [

      /* ----- Sakkarai pongal ----- */
      {
        plat: "Sakkarai pongal",
        illustration: "sakkarai-pongal",
        platTraduction: { fr: "riz au lait aux lentilles et au sucre brun", en: "sweet rice with lentils and jaggery", es: "arroz dulce con lentejas y azúcar moreno" },
        categorie: "dessert",
        gout: "sucré",
        vegetarien: true,
        temps: { fr: "50 minutes", en: "50 minutes", es: "50 minutos" },
        difficulte: "facile",

        etudiant: "",
        ville: "",
        phrasePerso: "",
        photoEtudiant: "",

        motsCles: ["riz", "lait"],

        personnes: 6,
        ingredients: [
          { quantite: 200, unite: "g", nom: { fr: "riz rond", en: "short-grain rice", es: "arroz redondo" } },
          { quantite: 50, unite: "g", nom: { fr: "lentilles jaunes décortiquées (moong dal)", en: "split yellow lentils (moong dal)", es: "lentejas amarillas peladas (moong dal)" } },
          { quantite: 750, unite: "ml", nom: { fr: "eau", en: "water", es: "agua" } },
          { quantite: 250, unite: "ml", nom: { fr: "lait", en: "milk", es: "leche" } },
          { quantite: 250, unite: "g", nom: { fr: "jaggery (ou sucre brun)", en: "jaggery (or dark brown sugar)", es: "jaggery (o azúcar moreno)" } },
          { quantite: 60, unite: "g", nom: { fr: "ghee (beurre clarifié)", en: "ghee (clarified butter)", es: "ghee (mantequilla clarificada)" } },
          { quantite: 40, unite: "g", nom: { fr: "noix de cajou", en: "cashew nuts", es: "anacardos" } },
          { quantite: 30, unite: "g", nom: { fr: "raisins secs", en: "raisins", es: "pasas" } },
          { quantite: 1, unite: "c. à c.", nom: { fr: "cardamome moulue", en: "ground cardamom", es: "cardamomo molido" } }
        ],
        etapes: {
          fr: [
            "Fais griller les lentilles à sec dans une casserole, 3 minutes, jusqu'à ce qu'elles sentent bon.",
            "Ajoute le riz rincé, l'eau et le lait. Fais cuire 25 à 30 minutes à feu doux, en remuant souvent : tout doit être très tendre.",
            "Pendant ce temps, fais fondre le jaggery avec 4 cuillerées d'eau, puis filtre ce sirop.",
            "Verse le sirop sur le riz, ajoute la moitié du ghee et laisse épaissir 5 minutes.",
            "Fais dorer les noix de cajou et les raisins dans le reste du ghee. Ajoute-les avec la cardamome et sers chaud."
          ],
          en: [
            "Toast the lentils in a dry saucepan for 3 minutes, until fragrant.",
            "Add the rinsed rice, the water and the milk. Cook gently for 25 to 30 minutes, stirring often: everything should be very soft.",
            "Meanwhile, melt the jaggery with 4 spoonfuls of water, then strain the syrup.",
            "Pour the syrup over the rice, add half the ghee and let it thicken for 5 minutes.",
            "Fry the cashews and raisins in the rest of the ghee. Add them with the cardamom and serve hot."
          ],
          es: [
            "Tuesta las lentejas en una cazuela sin grasa 3 minutos, hasta que huelan bien.",
            "Añade el arroz enjuagado, el agua y la leche. Cuece de 25 a 30 minutos a fuego suave, removiendo a menudo: todo debe quedar muy tierno.",
            "Mientras tanto, derrite el jaggery con 4 cucharadas de agua y cuela este almíbar.",
            "Vierte el almíbar sobre el arroz, añade la mitad del ghee y deja espesar 5 minutos.",
            "Dora los anacardos y las pasas en el resto del ghee. Añádelos con el cardamomo y sirve caliente."
          ]
        },
        occasions: {
          fr: "On le prépare à la mi-janvier pour Pongal, la fête des récoltes du Tamil Nadu. On le cuit dehors, face au soleil, pour le remercier.",
          en: "It's made in mid-January for Pongal, the harvest festival of Tamil Nadu. It's cooked outdoors, facing the sun, to say thank you.",
          es: "Se prepara a mediados de enero para Pongal, la fiesta de la cosecha de Tamil Nadu. Se cocina al aire libre, de cara al sol, para darle las gracias."
        },
        funFacts: {
          fr: [
            "« Pongal » veut dire « qui déborde ». Quand le lait monte et sort du pot, toute la famille crie de joie : c'est le signe d'une année généreuse.",
            "Le troisième jour de la fête est celui des vaches : on les lave, on peint leurs cornes et on leur met des colliers de fleurs pour les remercier de leur travail."
          ],
          en: [
            "“Pongal” means “boiling over”. When the milk rises and spills out of the pot, the whole family shouts with joy: it's the sign of a year of plenty.",
            "The third day of the festival belongs to the cows: people wash them, paint their horns and give them flower garlands to thank them for their work."
          ],
          es: [
            "«Pongal» significa «que se desborda». Cuando la leche sube y se sale de la olla, toda la familia grita de alegría: es señal de un año generoso.",
            "El tercer día de la fiesta es el de las vacas: las lavan, les pintan los cuernos y les ponen collares de flores para agradecerles su trabajo."
          ]
        }
      }

    ]
  },

  /* ---------------------- VIETNAM ---------------------- */
  {
    code: "704",
    pays: { fr: "Vietnam", en: "Vietnam", es: "Vietnam" },
    couleur: "terracotta",
    bonjour: "Xin chào!",
    bonjourPrononciation: "sinn tchao",
    conseils: {
      fr: [
        "À Hoi An, viens le soir de la fête des lanternes, à la pleine lune : la vieille ville éteint ses lampes et ne s'éclaire plus qu'aux lampions.",
        "Pour traverser une rue pleine de scooters, avance lentement et sans t'arrêter : ils te contournent. Surtout, ne cours pas et ne recule pas !",
        "En ville, commande tes trajets avec l'application Grab : le prix est affiché avant de partir, en voiture comme en moto-taxi."
      ],
      en: [
        "In Hoi An, come on the night of the lantern festival, at the full moon: the old town turns off its lights and glows with lanterns alone.",
        "To cross a street full of scooters, walk slowly and don't stop: they'll go around you. Above all, don't run or step back!",
        "In cities, book your rides with the Grab app: the price is shown before you leave, by car or by motorbike taxi."
      ],
      es: [
        "En Hoi An, ven la noche de la fiesta de los farolillos, con luna llena: la ciudad vieja apaga las luces y se ilumina solo con farolillos.",
        "Para cruzar una calle llena de motos, avanza despacio y sin parar: ellas te esquivan. Sobre todo, ¡no corras ni retrocedas!",
        "En la ciudad, pide tus trayectos con la aplicación Grab: el precio aparece antes de salir, en coche o en mototaxi."
      ]
    },

    // Les recettes de ce pays (une ou plusieurs, séparées par une virgule)
    recettes: [

      /* ----- Thịt kho trứng ----- */
      {
        plat: "Thịt kho trứng",
        illustration: "thit-kho-trung",
        platTraduction: { fr: "porc caramélisé aux œufs et à l'eau de coco", en: "caramelised pork with eggs and coconut water", es: "cerdo caramelizado con huevos y agua de coco" },
        categorie: "plat",
        gout: "salé",
        vegetarien: false,
        temps: { fr: "2 h", en: "2 hr", es: "2 h" },
        difficulte: "facile",

        etudiant: "",
        ville: "",
        phrasePerso: "",
        photoEtudiant: "",

        motsCles: ["viande", "œuf", "riz"],

        personnes: 6,
        ingredients: [
          { quantite: 1000, unite: "g", nom: { fr: "poitrine de porc en gros cubes", en: "pork belly, in large cubes", es: "panceta de cerdo en cubos grandes" } },
          { quantite: 6, unite: "", nom: { fr: "œufs", en: "eggs", es: "huevos" } },
          { quantite: 1, unite: "l", nom: { fr: "eau de coco", en: "coconut water", es: "agua de coco" } },
          { quantite: 50, unite: "g", nom: { fr: "sucre", en: "sugar", es: "azúcar" } },
          { quantite: 5, unite: "c. à s.", nom: { fr: "sauce de poisson (nuoc-mâm)", en: "fish sauce", es: "salsa de pescado" } },
          { quantite: 4, unite: "", nom: { fr: "gousses d'ail", en: "garlic cloves", es: "dientes de ajo" } },
          { quantite: 3, unite: "", nom: { fr: "échalotes", en: "shallots", es: "chalotas" } },
          { quantite: 1, unite: "c. à c.", nom: { fr: "poivre noir", en: "black pepper", es: "pimienta negra" } },
          { quantite: 450, unite: "g", nom: { fr: "riz, pour servir", en: "rice, to serve", es: "arroz, para servir" } }
        ],
        etapes: {
          fr: [
            "Mélange le porc avec l'ail et les échalotes hachés, le poivre et 2 cuillerées de sauce de poisson. Laisse reposer 15 minutes.",
            "Fais durcir les œufs 9 minutes, puis écale-les.",
            "Dans une marmite, fais fondre le sucre avec une cuillerée d'eau jusqu'à obtenir un caramel brun. Ajoute la viande et remue 5 minutes.",
            "Verse l'eau de coco et le reste de la sauce de poisson. Retire l'écume et laisse mijoter 1 heure à petits bouillons, sans couvrir.",
            "Ajoute les œufs et poursuis 20 minutes : ils deviennent bruns et la viande fondante. Sers avec du riz."
          ],
          en: [
            "Mix the pork with the chopped garlic and shallots, the pepper and 2 spoonfuls of fish sauce. Leave for 15 minutes.",
            "Hard-boil the eggs for 9 minutes, then peel them.",
            "In a pot, melt the sugar with a spoonful of water to a brown caramel. Add the meat and stir for 5 minutes.",
            "Pour in the coconut water and the rest of the fish sauce. Skim off the foam and simmer, uncovered, for 1 hour.",
            "Add the eggs and cook for 20 more minutes: they turn brown and the meat becomes meltingly tender. Serve with rice."
          ],
          es: [
            "Mezcla el cerdo con el ajo y las chalotas picados, la pimienta y 2 cucharadas de salsa de pescado. Deja reposar 15 minutos.",
            "Cuece los huevos 9 minutos y pélalos.",
            "En una olla, derrite el azúcar con una cucharada de agua hasta obtener un caramelo oscuro. Añade la carne y remueve 5 minutos.",
            "Vierte el agua de coco y el resto de la salsa de pescado. Retira la espuma y cuece 1 hora a fuego suave, sin tapar.",
            "Añade los huevos y sigue 20 minutos: se vuelven marrones y la carne queda muy tierna. Sirve con arroz."
          ]
        },
        occasions: {
          fr: "Dans le sud, on en prépare une énorme marmite pour le Têt, le Nouvel An lunaire. On la réchauffe pendant plusieurs jours, et elle est meilleure à chaque fois.",
          en: "In the south, people make a huge pot of it for Tết, the Lunar New Year. It's reheated over several days, and it tastes better every time.",
          es: "En el sur se prepara una olla enorme para el Tết, el Año Nuevo lunar. Se recalienta durante varios días, y cada vez está más rica."
        },
        funFacts: {
          fr: [
            "La viande est coupée en carrés et les œufs restent ronds : ensemble, ils représentent la terre et le ciel, et souhaitent une année parfaite.",
            "Pour le Nouvel An, on évite de balayer la maison le premier jour : on risquerait de jeter la chance dehors !"
          ],
          en: [
            "The meat is cut into squares and the eggs stay round: together they stand for the earth and the sky, and wish everyone a perfect year.",
            "At New Year, people avoid sweeping the house on the first day: they might sweep the good luck out!"
          ],
          es: [
            "La carne se corta en cuadrados y los huevos quedan redondos: juntos representan la tierra y el cielo, y desean un año perfecto.",
            "En Año Nuevo se evita barrer la casa el primer día: ¡se podría echar fuera la buena suerte!"
          ]
        }
      }

    ]
  },

  /* ---------------------- CORÉE DU SUD ---------------------- */
  {
    code: "410",
    pays: { fr: "Corée du Sud", en: "South Korea", es: "Corea del Sur" },
    couleur: "olive",
    bonjour: "안녕하세요",
    bonjourPrononciation: "annyeonghaseyo",
    conseils: {
      fr: [
        "À Séoul, loue un hanbok, la tenue traditionnelle, pour visiter le palais de Gyeongbokgung : l'entrée est gratuite pour ceux qui en portent un !",
        "Quand une personne plus âgée te tend quelque chose ou te sert à boire, prends-le avec les deux mains : c'est une marque de respect.",
        "Achète une carte T-money dans une supérette pour le métro et les bus, et installe Naver Map : Google Maps y guide moins bien les piétons."
      ],
      en: [
        "In Seoul, rent a hanbok, the traditional outfit, to visit Gyeongbokgung Palace: entry is free if you're wearing one!",
        "When an older person hands you something or pours you a drink, take it with both hands: it's a sign of respect.",
        "Buy a T-money card at a convenience store for the metro and buses, and install Naver Map: Google Maps isn't as good for walking there."
      ],
      es: [
        "En Seúl, alquila un hanbok, el traje tradicional, para visitar el palacio de Gyeongbokgung: ¡la entrada es gratis para quien lo lleva!",
        "Cuando una persona mayor te da algo o te sirve una bebida, cógelo con las dos manos: es una muestra de respeto.",
        "Compra una tarjeta T-money en una tienda de conveniencia para el metro y los autobuses, e instala Naver Map: allí Google Maps guía peor a los peatones."
      ]
    },

    // Les recettes de ce pays (une ou plusieurs, séparées par une virgule)
    recettes: [

      /* ----- Patjuk ----- */
      {
        plat: "Patjuk",
        illustration: "patjuk",
        platTraduction: { fr: "bouillie de haricots rouges aux boulettes de riz", en: "red bean porridge with rice balls", es: "gachas de judías rojas con bolitas de arroz" },
        categorie: "plat",
        gout: "salé",
        vegetarien: true,
        temps: { fr: "2 h", en: "2 hr", es: "2 h" },
        difficulte: "facile",

        etudiant: "",
        ville: "",
        phrasePerso: "",
        photoEtudiant: "",

        motsCles: ["haricots rouges", "riz", "farine"],

        personnes: 4,
        ingredients: [
          { quantite: 300, unite: "g", nom: { fr: "haricots azuki secs", en: "dried azuki beans", es: "judías azuki secas" } },
          { quantite: 2, unite: "l", nom: { fr: "eau", en: "water", es: "agua" } },
          { quantite: 100, unite: "g", nom: { fr: "riz rond", en: "short-grain rice", es: "arroz redondo" } },
          { quantite: 150, unite: "g", nom: { fr: "farine de riz gluant", en: "glutinous rice flour", es: "harina de arroz glutinoso" } },
          { quantite: 110, unite: "ml", nom: { fr: "eau chaude", en: "hot water", es: "agua caliente" } },
          { quantite: 1, unite: "c. à c.", nom: { fr: "sel", en: "salt", es: "sal" } }
        ],
        etapes: {
          fr: [
            "Rince les haricots, couvre-les d'eau et fais-les bouillir 5 minutes. Jette cette première eau : elle est amère.",
            "Remets-les dans la marmite avec les 2 litres d'eau et fais-les cuire 1 h à 1 h 15, jusqu'à ce qu'ils s'écrasent facilement.",
            "Pendant ce temps, fais tremper le riz. Mélange la farine de riz gluant, une pincée de sel et l'eau chaude, pétris et forme de petites billes.",
            "Écrase les haricots dans leur eau et passe le tout au tamis pour enlever les peaux.",
            "Ajoute le riz égoutté à cette crème et fais cuire 20 minutes à feu doux, en remuant pour que ça n'attache pas.",
            "Ajoute les billes : elles sont prêtes quand elles remontent à la surface. Sale et sers chaud."
          ],
          en: [
            "Rinse the beans, cover with water and boil for 5 minutes. Throw away this first water: it's bitter.",
            "Return them to the pot with the 2 litres of water and cook for 1 to 1¼ hours, until easily crushed.",
            "Meanwhile, soak the rice. Mix the glutinous rice flour, a pinch of salt and the hot water, knead and roll into small balls.",
            "Mash the beans in their water and push everything through a sieve to remove the skins.",
            "Add the drained rice to this cream and cook gently for 20 minutes, stirring so it doesn't stick.",
            "Add the balls: they're ready when they float to the top. Add salt and serve hot."
          ],
          es: [
            "Enjuaga las judías, cúbrelas de agua y hiérvelas 5 minutos. Tira esta primera agua: es amarga.",
            "Vuelve a ponerlas en la olla con los 2 litros de agua y cuécelas de 1 h a 1 h 15, hasta que se aplasten fácilmente.",
            "Mientras tanto, pon el arroz en remojo. Mezcla la harina de arroz glutinoso, una pizca de sal y el agua caliente, amasa y forma bolitas.",
            "Aplasta las judías en su agua y pásalo todo por un colador para quitar las pieles.",
            "Añade el arroz escurrido a esta crema y cuece 20 minutos a fuego suave, removiendo para que no se pegue.",
            "Añade las bolitas: están listas cuando suben a la superficie. Sala y sirve caliente."
          ]
        },
        occasions: {
          fr: "On le mange le jour du solstice d'hiver, vers le 22 décembre, la nuit la plus longue de l'année. On en partage un bol avec ses voisins.",
          en: "It's eaten on the winter solstice, around 22 December, the longest night of the year. People share a bowl with their neighbours.",
          es: "Se come el día del solsticio de invierno, hacia el 22 de diciembre, la noche más larga del año. Se comparte un cuenco con los vecinos."
        },
        funFacts: {
          fr: [
            "Le rouge des haricots est censé faire fuir les mauvais esprits. Autrefois, on en mettait même un peu sur les portes et les murs de la maison !",
            "La tradition veut qu'on mange autant de petites boulettes que son âge : ce jour-là, on dit qu'on a déjà un an de plus."
          ],
          en: [
            "The red of the beans is said to scare away evil spirits. People even used to put a little on the doors and walls of the house!",
            "Tradition says you should eat as many little balls as your age: on that day, people say you're already one year older."
          ],
          es: [
            "Se dice que el rojo de las judías ahuyenta a los malos espíritus. Antes, ¡incluso se ponía un poco en las puertas y paredes de la casa!",
            "La tradición dice que hay que comer tantas bolitas como años se tienen: ese día, se dice que ya se tiene un año más."
          ]
        }
      }

    ]
  },

  /* ---------------------- CHINE ---------------------- */
  {
    code: "156",
    pays: { fr: "Chine", en: "China", es: "China" },
    couleur: "jaune-soleil",
    bonjour: "你好",
    bonjourPrononciation: "ni hao",
    conseils: {
      fr: [
        "Près de Pékin, choisis la Grande Muraille à Mutianyu : elle est souvent plus calme que Badaling, et on peut redescendre en luge !",
        "Ne plante jamais tes baguettes debout dans ton riz : cela rappelle l'encens des funérailles. Pose-les à côté du bol.",
        "Installe Alipay et ajoute ta carte bancaire avant de partir : presque tout se paie avec le téléphone. Évite la première semaine d'octobre, quand tout le pays est en vacances."
      ],
      en: [
        "Near Beijing, choose the Great Wall at Mutianyu: it's often quieter than Badaling, and you can slide back down on a toboggan!",
        "Never stick your chopsticks upright in your rice: it looks like funeral incense. Lay them beside the bowl.",
        "Install Alipay and add your bank card before you leave: almost everything is paid by phone. Avoid the first week of October, when the whole country is on holiday."
      ],
      es: [
        "Cerca de Pekín, elige la Gran Muralla en Mutianyu: suele estar más tranquila que Badaling, ¡y se puede bajar en tobogán!",
        "No claves nunca los palillos de pie en el arroz: recuerda al incienso de los funerales. Déjalos al lado del cuenco.",
        "Instala Alipay y añade tu tarjeta antes de salir: casi todo se paga con el móvil. Evita la primera semana de octubre, cuando todo el país está de vacaciones."
      ]
    },

    // Les recettes de ce pays (une ou plusieurs, séparées par une virgule)
    recettes: [

      /* ----- Di san xian ----- */
      {
        plat: "Di san xian",
        illustration: "di-san-xian",
        platTraduction: { fr: "aubergines, pommes de terre et poivrons sautés", en: "stir-fried aubergine, potato and pepper", es: "salteado de berenjena, patata y pimiento" },
        categorie: "plat",
        gout: "salé",
        vegetarien: true,
        temps: { fr: "45 minutes", en: "45 minutes", es: "45 minutos" },
        difficulte: "facile",

        etudiant: "",
        ville: "",
        phrasePerso: "",
        photoEtudiant: "",

        motsCles: ["aubergine", "pomme de terre", "riz"],

        personnes: 4,
        ingredients: [
          { quantite: 500, unite: "g", nom: { fr: "aubergines", en: "aubergines", es: "berenjenas" } },
          { quantite: 400, unite: "g", nom: { fr: "pommes de terre", en: "potatoes", es: "patatas" } },
          { quantite: 2, unite: "", nom: { fr: "poivrons verts", en: "green peppers", es: "pimientos verdes" } },
          { quantite: 4, unite: "", nom: { fr: "gousses d'ail", en: "garlic cloves", es: "dientes de ajo" } },
          { quantite: 3, unite: "c. à s.", nom: { fr: "sauce soja", en: "soy sauce", es: "salsa de soja" } },
          { quantite: 1, unite: "c. à c.", nom: { fr: "sucre", en: "sugar", es: "azúcar" } },
          { quantite: 1, unite: "c. à s.", nom: { fr: "vinaigre de riz", en: "rice vinegar", es: "vinagre de arroz" } },
          { quantite: 1, unite: "c. à s.", nom: { fr: "fécule de maïs", en: "cornflour", es: "maicena" } },
          { quantite: 100, unite: "ml", nom: { fr: "eau", en: "water", es: "agua" } },
          { quantite: 250, unite: "ml", nom: { fr: "huile pour la cuisson", en: "oil for frying", es: "aceite para freír" } },
          { quantite: 320, unite: "g", nom: { fr: "riz, pour servir", en: "rice, to serve", es: "arroz, para servir" } }
        ],
        etapes: {
          fr: [
            "Coupe les pommes de terre, les aubergines et les poivrons en morceaux de la taille d'une bouchée.",
            "Mélange la sauce soja, le sucre, le vinaigre, la fécule et l'eau dans un bol.",
            "Fais chauffer l'huile dans un wok et dore les pommes de terre 8 minutes. Égoutte-les.",
            "Fais frire les aubergines 4 minutes, puis les poivrons 30 secondes, et égoutte-les aussi.",
            "Vide le wok en gardant une cuillerée d'huile. Fais-y revenir l'ail haché, remets tous les légumes et verse la sauce.",
            "Remue 1 minute à feu vif, jusqu'à ce que tout soit brillant, et sers avec du riz."
          ],
          en: [
            "Cut the potatoes, aubergines and peppers into bite-sized pieces.",
            "Mix the soy sauce, sugar, vinegar, cornflour and water in a bowl.",
            "Heat the oil in a wok and fry the potatoes for 8 minutes until golden. Drain them.",
            "Fry the aubergines for 4 minutes, then the peppers for 30 seconds, and drain them too.",
            "Empty the wok, keeping a spoonful of oil. Fry the chopped garlic in it, return all the vegetables and pour in the sauce.",
            "Stir for 1 minute over a high heat, until everything is glossy, and serve with rice."
          ],
          es: [
            "Corta las patatas, las berenjenas y los pimientos en trozos de un bocado.",
            "Mezcla la salsa de soja, el azúcar, el vinagre, la maicena y el agua en un cuenco.",
            "Calienta el aceite en un wok y dora las patatas 8 minutos. Escúrrelas.",
            "Fríe las berenjenas 4 minutos, luego los pimientos 30 segundos, y escúrrelos también.",
            "Vacía el wok dejando una cucharada de aceite. Sofríe el ajo picado, vuelve a poner todas las verduras y vierte la salsa.",
            "Remueve 1 minuto a fuego fuerte, hasta que todo brille, y sirve con arroz."
          ]
        },
        occasions: {
          fr: "C'est un plat de tous les jours dans les familles du nord-est, surtout à la fin de l'été, quand le potager donne tout en même temps.",
          en: "It's an everyday dish for families in the north-east, especially in late summer, when the vegetable garden gives everything at once.",
          es: "Es un plato de diario en las familias del noreste, sobre todo a finales del verano, cuando la huerta lo da todo a la vez."
        },
        funFacts: {
          fr: [
            "Son nom veut dire « les trois trésors de la terre » : l'aubergine, la pomme de terre et le poivron.",
            "On pense souvent au riz, mais ce pays est aussi le premier producteur de pommes de terre au monde."
          ],
          en: [
            "Its name means “the three treasures of the earth”: aubergine, potato and pepper.",
            "People often think of rice, but this country is also the world's largest producer of potatoes."
          ],
          es: [
            "Su nombre significa «los tres tesoros de la tierra»: la berenjena, la patata y el pimiento.",
            "Se suele pensar en el arroz, pero este país es también el mayor productor de patatas del mundo."
          ]
        }
      }

    ]
  },

  /* ---------------------- AUSTRALIE ---------------------- */
  {
    code: "036",
    pays: { fr: "Australie", en: "Australia", es: "Australia" },
    couleur: "terracotta",
    bonjour: "G'day!",
    bonjourPrononciation: "gdaï",
    conseils: {
      fr: [
        "Au lever du soleil, marche au pied d'Uluru, le grand rocher rouge. On n'y grimpe plus, par respect pour les Anangu, dont c'est un lieu sacré.",
        "Si on t'invite en te disant « bring a plate », n'apporte surtout pas une assiette vide : il faut venir avec un plat à partager !",
        "À la plage, nage toujours entre les drapeaux rouge et jaune : c'est la zone surveillée, loin des courants dangereux."
      ],
      en: [
        "At sunrise, walk around the base of Uluru, the great red rock. People no longer climb it, out of respect for the Anangu, for whom it's a sacred place.",
        "If an invitation says “bring a plate”, don't turn up with an empty one: it means bring some food to share!",
        "At the beach, always swim between the red and yellow flags: that's the patrolled area, away from dangerous currents."
      ],
      es: [
        "Al amanecer, camina alrededor de Uluru, la gran roca roja. Ya no se sube, por respeto a los anangu, para quienes es un lugar sagrado.",
        "Si te invitan diciendo «bring a plate», no lleves un plato vacío: ¡hay que ir con comida para compartir!",
        "En la playa, nada siempre entre las banderas rojas y amarillas: es la zona vigilada, lejos de las corrientes peligrosas."
      ]
    },

    // Les recettes de ce pays (une ou plusieurs, séparées par une virgule)
    recettes: [

      /* ----- Damper ----- */
      {
        plat: "Damper",
        illustration: "damper",
        platTraduction: { fr: "pain de feu de camp", en: "campfire bread", es: "pan de hoguera" },
        categorie: "entrée",
        gout: "salé",
        vegetarien: true,
        temps: { fr: "45 minutes", en: "45 minutes", es: "45 minutos" },
        difficulte: "facile",

        etudiant: "",
        ville: "",
        phrasePerso: "",
        photoEtudiant: "",

        motsCles: ["farine", "lait"],

        personnes: 8,
        ingredients: [
          { quantite: 450, unite: "g", nom: { fr: "farine", en: "flour", es: "harina" } },
          { quantite: 4, unite: "c. à c.", nom: { fr: "levure chimique", en: "baking powder", es: "levadura química" } },
          { quantite: 1, unite: "c. à c.", nom: { fr: "sel", en: "salt", es: "sal" } },
          { quantite: 80, unite: "g", nom: { fr: "beurre froid en dés", en: "cold butter, diced", es: "mantequilla fría en dados" } },
          { quantite: 220, unite: "ml", nom: { fr: "lait", en: "milk", es: "leche" } },
          { quantite: null, unite: "", nom: { fr: "beurre et mélasse claire (golden syrup), pour servir", en: "butter and golden syrup, to serve", es: "mantequilla y melaza clara (golden syrup), para servir" } }
        ],
        etapes: {
          fr: [
            "Préchauffe le four à 200 °C. Mélange la farine, la levure et le sel.",
            "Ajoute le beurre et frotte du bout des doigts, jusqu'à obtenir un sable grossier.",
            "Verse le lait et mélange vite avec un couteau. Rassemble la pâte sans trop la pétrir.",
            "Forme une boule, aplatis-la un peu et trace une croix profonde sur le dessus.",
            "Enfourne 30 minutes : le pain sonne creux quand on tape dessous. Au feu de camp, cuis-le dans une cocotte en fonte posée sur les braises.",
            "Casse-le à la main et mange-le chaud, avec du beurre."
          ],
          en: [
            "Preheat the oven to 200 °C. Mix the flour, baking powder and salt.",
            "Add the butter and rub it in with your fingertips until it looks like coarse sand.",
            "Pour in the milk and mix quickly with a knife. Bring the dough together without kneading too much.",
            "Shape into a ball, flatten it slightly and cut a deep cross in the top.",
            "Bake for 30 minutes: the bread sounds hollow when you tap underneath. On a campfire, bake it in a cast-iron pot set on the embers.",
            "Tear it apart by hand and eat it hot, with butter."
          ],
          es: [
            "Precalienta el horno a 200 °C. Mezcla la harina, la levadura y la sal.",
            "Añade la mantequilla y frota con la punta de los dedos hasta obtener una arena gruesa.",
            "Vierte la leche y mezcla rápido con un cuchillo. Junta la masa sin amasar demasiado.",
            "Forma una bola, aplástala un poco y haz una cruz profunda por encima.",
            "Hornea 30 minutos: el pan suena hueco al golpearlo por debajo. En una hoguera, cuécelo en una olla de hierro sobre las brasas.",
            "Pártelo con las manos y cómelo caliente, con mantequilla."
          ]
        },
        occasions: {
          fr: "On le prépare en camping et autour du feu, avec une soupe ou un ragoût. Les enfants enroulent parfois la pâte autour d'un bâton pour la faire griller.",
          en: "People make it when camping and around the fire, with soup or stew. Children sometimes wrap the dough around a stick to toast it.",
          es: "Se prepara de acampada y alrededor del fuego, con una sopa o un guiso. Los niños a veces enrollan la masa en un palo para tostarla."
        },
        funFacts: {
          fr: [
            "C'était le pain des gardiens de troupeaux, qui partaient des semaines avec un sac de farine. Ils le mangeaient avec du sirop doré, surnommé « la joie du fermier ».",
            "Bien avant eux, les peuples aborigènes écrasaient déjà des graines sauvages pour cuire des galettes dans les cendres, depuis des milliers d'années."
          ],
          en: [
            "It was the bread of stockmen, who travelled for weeks with a bag of flour. They ate it with golden syrup, nicknamed “cocky's joy”, the farmer's delight.",
            "Long before them, Aboriginal peoples had been grinding wild seeds to bake flat loaves in the ashes for thousands of years."
          ],
          es: [
            "Era el pan de los vaqueros, que viajaban semanas con un saco de harina. Lo comían con sirope dorado, apodado «la alegría del granjero».",
            "Mucho antes que ellos, los pueblos aborígenes ya molían semillas silvestres para cocer tortas en las cenizas, desde hace miles de años."
          ]
        }
      }

    ]
  }

];


/* =========================================================
   ⚙ PARTIE TECHNIQUE (pas besoin de la modifier)
   Les autres parties du site (recette du mois, menu, valise, quiz…)
   ont besoin d'une liste « à plat » de toutes les recettes.
   On la fabrique ici automatiquement à partir de PAYS : chaque recette
   reçoit les informations de son pays (code, nom, couleur, bonjour,
   conseils) et un identifiant unique (ex : "792-2" = 2e recette de la Turquie).
   ========================================================= */
const RECETTES = PAYS.flatMap((pays) =>
  pays.recettes.map((recette, i) => ({
    ...recette,
    id: `${pays.code}-${i + 1}`,
    code: pays.code,
    pays: pays.pays,
    couleur: pays.couleur,
    bonjour: pays.bonjour,
    bonjourPrononciation: pays.bonjourPrononciation,
    conseils: pays.conseils,
    avatar: AVATARS[recette.etudiant], // l'avatar de la personne (s'il est choisi)
    paysDonnees: pays           // le pays complet (pour ouvrir son carnet)
  }))
);
