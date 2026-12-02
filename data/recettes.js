/* =========================================================
   data/recettes.js — LES DONNÉES DU SITE
   Ici, aucune "programmation" : juste une liste de recettes.
   Chaque recette est un bloc entre accolades { ... }.
   Les blocs sont séparés par une VIRGULE.

   ★ LE SITE EST EN 3 LANGUES (français, anglais, espagnol)
   Chaque texte de recette s'écrit dans les trois langues :
       pays: { fr: "Grèce", en: "Greece", es: "Grecia" },
   Pour les listes (étapes, fun facts, conseils), une liste par langue :
       etapes: { fr: [ "…", "…" ], en: [ "…", "…" ], es: [ "…", "…" ] },
   Si une langue manque, le site affiche le texte en français.
   Un texte vide "" veut dire « rien à afficher dans cette langue ».

   Ce qui NE se traduit PAS :
   - plat           : le nom ORIGINAL du plat, dans sa langue
                      (+ platTraduction : la petite traduction écrite dessous)
   - bonjour        : le « bonjour » dans la langue du pays
   - etudiant       : le prénom
   (ville peut rester un simple texte, ou s'écrire dans les 3 langues
    quand son nom change : { fr: "Thessalonique", en: "Thessaloniki", es: "Tesalónica" })
   - categorie, gout, difficulte, unite, motsCles : des "codes" en français
     (le site affiche leur traduction tout seul, grâce à data/traductions.js)

   Champs facultatifs (on peut les laisser vides "" ou les enlever) :
   - photo          : photo DU PLAT dans le carnet (ex : "images/grece.jpg")
   - photoEtudiant  : photo DE L'ÉTUDIANT·E sur le mur (ex : "images/etudiants/eleni.jpg")
   - phrase         : petite phrase au dos de la carte postale du mois
   - platTraduction : traduction du nom du plat, écrite en petit sous le nom original
   - temps          : temps de préparation (ex : "30 minutes")
   - difficulte     : facile, moyen, intermédiaire ou difficile
   - personnesAuDepart : nombre affiché à l'ouverture du carnet
                      (sinon c'est "personnes" ; les quantités s'ajustent toutes seules)

   unite (pour les ingrédients) : g, ml, cl, c. à s., c. à c., pincée
   ou "" (rien) pour les choses qu'on compte (3 aubergines).

   motsCles (pour « Prépare ta valise ») : des ingrédients simples,
   écrits EXACTEMENT comme sur l'étagère (en français). Liste possible :
   tomate, feta, fromage, riz, farine, pâtes, citron, olive, piment,
   poisson, œuf, poulet, viande, pois chiches, haricots rouges,
   chocolat, aubergine, pomme de terre, oignon, miel, lait, basilic
   ========================================================= */

const RECETTES = [

  /* ---------------------- GRÈCE ---------------------- */
  {
    code: "300",                  // code ISO numérique du pays (3 chiffres, entre guillemets)
    pays: { fr: "Grèce", en: "Greece", es: "Grecia" },
    couleur: "terracotta",        // terracotta, olive, jaune-soleil ou bleu-egeen
    plat: "Moussaka",             // le nom original du plat (il ne change pas)
    categorie: "plat",            // entrée, plat ou dessert
    gout: "salé",                 // sucré ou salé
    vegetarien: false,            // true = oui, false = non

    // L'étudiant·e (pour le carnet et le mur des étudiants)
    etudiant: "Eleni",
    ville: { fr: "Thessalonique", en: "Thessaloniki", es: "Tesalónica" },
    phrasePerso: {
      fr: "Le plat qui me rappelle les dimanches chez ma grand-mère.",
      en: "The dish that reminds me of Sundays at my grandmother's.",
      es: "El plato que me recuerda a los domingos en casa de mi abuela."
    },
    photoEtudiant: "",            // ex : "images/etudiants/eleni.jpg" (vide = petit avatar dessiné)

    // Pour « Prépare ta valise »
    motsCles: ["aubergine", "viande", "tomate", "oignon", "fromage", "lait", "œuf", "farine"],

    bonjour: "Γειά σου !",
    bonjourPrononciation: "Yiá sou",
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
    },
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
    }
  },

  /* ---------------------- ITALIE ---------------------- */
  {
    code: "380",
    pays: { fr: "Italie", en: "Italy", es: "Italia" },
    couleur: "olive",
    plat: "Pasta alla Norma",
    platTraduction: { fr: "pâtes à la Norma", en: "pasta Norma-style", es: "pasta a la Norma" },
    categorie: "plat",
    gout: "salé",
    vegetarien: true,

    etudiant: "Giulia",
    ville: { fr: "Catane", en: "Catania", es: "Catania" },
    phrasePerso: {
      fr: "Chez nous, l'été sent l'aubergine frite et le basilic !",
      en: "Back home, summer smells of fried aubergine and basil!",
      es: "¡En mi tierra, el verano huele a berenjena frita y a albahaca!"
    },
    photoEtudiant: "",

    motsCles: ["aubergine", "pâtes", "tomate", "fromage", "basilic"],

    bonjour: "Ciao !",
    bonjourPrononciation: "",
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
    },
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
    }
  },

  /* ---------------------- ESPAGNE ---------------------- */
  {
    code: "724",
    pays: { fr: "Espagne", en: "Spain", es: "España" },
    couleur: "jaune-soleil",
    plat: "Tortas de Algarrobo",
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
    photo: "",                    // pas encore de photo du plat

    etudiant: "Javi",
    ville: "Colmenar (Málaga)",
    phrasePerso: "",
    photoEtudiant: "",

    motsCles: ["farine", "olive", "citron"],

    bonjour: "¡Hola!",
    bonjourPrononciation: "",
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
    },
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
    }
  },

  /* ---------------------- JAPON ---------------------- */
  {
    code: "392",
    pays: { fr: "Japon", en: "Japan", es: "Japón" },
    couleur: "bleu-egeen",
    plat: "Dorayaki",
    platTraduction: {
      fr: "pancakes fourrés aux haricots rouges",
      en: "red bean pancakes",
      es: "tortitas rellenas de judías rojas"
    },
    categorie: "dessert",
    gout: "sucré",
    vegetarien: true,

    etudiant: "Haruto",
    ville: "Osaka",
    phrasePerso: {
      fr: "Mon goûter préféré en rentrant de l'école, avec un grand verre de thé glacé.",
      en: "My favourite after-school snack, with a big glass of iced tea.",
      es: "Mi merienda favorita al volver del colegio, con un buen vaso de té helado."
    },
    photoEtudiant: "",

    motsCles: ["œuf", "farine", "miel", "haricots rouges"],

    bonjour: "こんにちは",
    bonjourPrononciation: "Konnichiwa",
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
    },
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
    }
  },

  /* ---------------------- NORVÈGE ---------------------- */
  {
    code: "578",
    pays: { fr: "Norvège", en: "Norway", es: "Noruega" },
    couleur: "bleu-egeen",
    plat: "Skoleboller",
    platTraduction: { fr: "petits pains de l'école", en: "school buns", es: "bollos de la escuela" },
    categorie: "dessert",
    gout: "sucré",
    vegetarien: true,
    temps: { fr: "1 h à 1 h 30", en: "1 hr to 1 hr 30 min", es: "De 1 h a 1 h 30 min" },
    difficulte: "intermédiaire",
    photo: "",                    // pas encore de photo du plat

    etudiant: "Iselin",
    ville: "",                    // pas de ville précisée (seulement la Norvège)
    phrasePerso: "",
    photoEtudiant: "",

    motsCles: ["farine", "lait", "œuf"],

    bonjour: "Hei!",
    bonjourPrononciation: "",
    personnes: 14,                // environ 14 petits pains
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
    },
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
    }
  }

];
