/* =========================================================
   data/recettes.js — LES DONNÉES DU SITE
   Ici, aucune "programmation" : juste une liste de recettes.
   Chaque recette est un bloc entre accolades { ... }.
   Les blocs sont séparés par une VIRGULE.

   Champs facultatifs (on peut les laisser vides "" ou les enlever) :
   - photo          : photo DU PLAT dans le carnet (ex : "images/grece.jpg")
   - photoEtudiant  : photo DE L'ÉTUDIANT·E sur le mur (ex : "images/etudiants/eleni.jpg")
   - phrase         : petite phrase au dos de la carte postale du mois
   - temps          : temps de préparation (ex : "30 minutes")
   - difficulte     : facile, moyen ou difficile
   - personnesAuDepart : nombre affiché à l'ouverture du carnet
                      (sinon c'est "personnes" ; les quantités s'ajustent toutes seules)

   motsCles (pour « Prépare ta valise ») : des ingrédients simples,
   écrits EXACTEMENT comme sur l'étagère. Liste possible :
   tomate, feta, fromage, riz, farine, pâtes, citron, olive, piment,
   poisson, œuf, poulet, viande, pois chiches, haricots rouges,
   chocolat, aubergine, pomme de terre, oignon, miel, lait, basilic
   ========================================================= */

const RECETTES = [

  /* ---------------------- GRÈCE ---------------------- */
  {
    code: "300",                  // code ISO numérique du pays (3 chiffres, entre guillemets)
    pays: "Grèce",
    couleur: "terracotta",        // terracotta, olive, jaune-soleil ou bleu-egeen
    plat: "Moussaka",
    categorie: "plat",            // entrée, plat ou dessert
    gout: "salé",                 // sucré ou salé
    vegetarien: false,            // true = oui, false = non

    // L'étudiant·e (pour le carnet et le mur des étudiants)
    etudiant: "Eleni",
    ville: "Thessalonique",
    phrasePerso: "Le plat qui me rappelle les dimanches chez ma grand-mère.",
    photoEtudiant: "",            // ex : "images/etudiants/eleni.jpg" (vide = petit avatar dessiné)

    // Pour « Prépare ta valise »
    motsCles: ["aubergine", "viande", "tomate", "oignon", "fromage", "lait", "œuf", "farine"],

    bonjour: "Γειά σου !",
    bonjourPrononciation: "Yiá sou",
    personnes: 6,                 // la recette est prévue pour combien de personnes
    ingredients: [
      { quantite: 3,    unite: "",          nom: "aubergines" },
      { quantite: 500,  unite: "g",         nom: "viande hachée (agneau ou bœuf)" },
      { quantite: 1,    unite: "",          nom: "oignon" },
      { quantite: 2,    unite: "",          nom: "gousses d'ail" },
      { quantite: 400,  unite: "g",         nom: "tomates concassées" },
      { quantite: 1,    unite: "c. à c.",   nom: "cannelle" },
      { quantite: 4,    unite: "c. à s.",   nom: "huile d'olive" },
      { quantite: 60,   unite: "g",         nom: "beurre" },
      { quantite: 60,   unite: "g",         nom: "farine" },
      { quantite: 600,  unite: "ml",        nom: "lait" },
      { quantite: 1,    unite: "",          nom: "œuf" },
      { quantite: 50,   unite: "g",         nom: "fromage râpé (kefalotyri ou parmesan)" },
      { quantite: null, unite: "",          nom: "sel, poivre et muscade" }
    ],
    etapes: [
      "Coupe les aubergines en tranches d'1 cm, sale-les et laisse-les dégorger 30 minutes, puis essuie-les.",
      "Badigeonne-les d'huile d'olive et fais-les dorer au four (200 °C, 20 minutes).",
      "Fais revenir l'oignon et l'ail, ajoute la viande, puis les tomates et la cannelle. Laisse mijoter 20 minutes.",
      "Béchamel : fais fondre le beurre, ajoute la farine, puis le lait petit à petit en remuant. Hors du feu, ajoute l'œuf battu, la muscade et la moitié du fromage.",
      "Dans un plat : une couche d'aubergines, la viande, encore des aubergines, puis la béchamel. Parsème du reste de fromage.",
      "Enfourne 45 minutes à 180 °C et laisse reposer 15 minutes avant de couper."
    ],
    occasions: "Le repas du dimanche en famille, les fêtes et les grandes tablées : c'est un plat qu'on prépare en grande quantité pour le partager.",
    funFacts: [
      "La moussaka « moderne », avec sa couche de béchamel, a été popularisée dans les années 1920 par le chef grec Nikólaos Tselementés, inspiré par la cuisine française.",
      "En Grèce, on célèbre souvent plus sa fête (le jour du saint dont on porte le prénom) que son anniversaire !"
    ],
    conseils: [
      "Pars en mai, juin ou septembre : il fait beau, la mer est bonne et il y a moins de monde qu'en août.",
      "En été, réserve tes ferrys à l'avance, surtout pour les îles les plus connues.",
      "Dans beaucoup d'endroits, le papier toilette va dans la petite poubelle et pas dans les WC : les canalisations sont étroites."
    ]
  },

  /* ---------------------- ITALIE ---------------------- */
  {
    code: "380",
    pays: "Italie",
    couleur: "olive",
    plat: "Pasta alla Norma",
    categorie: "plat",
    gout: "salé",
    vegetarien: true,

    etudiant: "Giulia",
    ville: "Catane",
    phrasePerso: "Chez nous, l'été sent l'aubergine frite et le basilic !",
    photoEtudiant: "",

    motsCles: ["aubergine", "pâtes", "tomate", "fromage", "basilic"],

    bonjour: "Ciao !",
    bonjourPrononciation: "",
    personnes: 4,
    ingredients: [
      { quantite: 2,    unite: "",    nom: "aubergines" },
      { quantite: 350,  unite: "g",   nom: "pâtes courtes (maccheroni ou rigatoni)" },
      { quantite: 700,  unite: "g",   nom: "coulis de tomate" },
      { quantite: 2,    unite: "",    nom: "gousses d'ail" },
      { quantite: 1,    unite: "",    nom: "bouquet de basilic" },
      { quantite: 80,   unite: "g",   nom: "ricotta salata" },
      { quantite: 10,   unite: "cl",  nom: "huile d'olive" },
      { quantite: null, unite: "",    nom: "sel" }
    ],
    etapes: [
      "Coupe les aubergines en dés, sale-les et laisse-les dégorger 30 minutes.",
      "Fais-les frire dans l'huile d'olive jusqu'à ce qu'elles soient dorées, puis pose-les sur du papier absorbant.",
      "Fais revenir l'ail, ajoute le coulis de tomate et quelques feuilles de basilic. Laisse mijoter 15 minutes.",
      "Cuis les pâtes al dente et mélange-les avec la sauce et la moitié des aubergines.",
      "Sers avec le reste des aubergines, la ricotta salata râpée et du basilic frais."
    ],
    occasions: "Un plat d'été en Sicile, quand les aubergines sont de saison ; on le partage au déjeuner, souvent le dimanche en famille.",
    funFacts: [
      "Le plat porterait le nom de « Norma », l'opéra de Vincenzo Bellini, compositeur né à Catane : dire qu'une chose était « une vraie Norma » voulait dire qu'elle était parfaite.",
      "Les Italiens mangent plus de 20 kg de pâtes par personne et par an."
    ],
    conseils: [
      "Bois ton café au comptoir (« al banco ») : c'est moins cher qu'assis en terrasse.",
      "Pense à valider ton billet de train régional avant de monter, sinon gare à l'amende.",
      "Le cappuccino se boit le matin ; après un repas, on commande plutôt un espresso."
    ]
  },

  /* ---------------------- ESPAGNE ---------------------- */
  {
    code: "724",
    pays: "Espagne",
    couleur: "jaune-soleil",
    plat: "Tortas de Algarrobo",
    categorie: "dessert",
    gout: "sucré",
    vegetarien: true,             // sans œufs ni produits laitiers
    temps: "30 à 45 minutes (+ 30 minutes de repos de la pâte)",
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
      { quantite: 500,  unite: "g",       nom: "farine de blé" },
      { quantite: 175,  unite: "ml",      nom: "huile d'olive vierge extra (infusée avec un zeste de citron ou des graines d'anis, puis refroidie)" },
      { quantite: 175,  unite: "g",       nom: "sucre en poudre (+ un peu pour saupoudrer)" },
      { quantite: 100,  unite: "g",       nom: "amandes crues (entières ou grossièrement hachées)" },
      { quantite: 75,   unite: "ml",      nom: "vin doux de Málaga (type Moscatel), ou d'eau, ou de liqueur d'anis" },
      { quantite: 1,    unite: "c. à s.", nom: "graines d'anis (matalahúva)" },
      { quantite: 1,    unite: "c. à s.", nom: "graines de sésame (ajonjolí)" },
      { quantite: 1,    unite: "c. à c.", nom: "cannelle en poudre" },
      { quantite: 1,    unite: "pincée",  nom: "sel" },
      { quantite: 7,    unite: "g",       nom: "levure chimique, facultatif (½ sachet) : certaines recettes traditionnelles n'en mettent pas, pour un biscuit plus dense et plus croustillant" }
    ],
    etapes: [
      "Infuser l'huile : chauffer l'huile d'olive à feu doux quelques minutes avec un zeste de citron (et la moitié des graines d'anis si on veut), sans la faire fumer. Retirer du feu, enlever le zeste et laisser refroidir complètement.",
      "Griller les graines : dans une poêle sans matière grasse, à feu moyen-doux, faire griller le sésame et le reste de l'anis 1 à 2 minutes en remuant sans arrêt pour ne pas les brûler.",
      "Mélanger les ingrédients secs : dans un grand saladier, mélanger la farine, le sucre, la cannelle, le sel et la levure (si on en met). Ajouter les graines grillées et les amandes.",
      "Former la pâte : verser l'huile refroidie et le vin doux. Mélanger à la cuillère en bois puis pétrir doucement à la main jusqu'à obtenir une pâte lisse, souple, un peu huileuse, qui ne colle pas aux mains.",
      "Laisser reposer : couvrir d'un torchon propre et laisser reposer 30 minutes à température ambiante.",
      "Façonner les tortas : préchauffer le four à 180 °C et couvrir une plaque de papier cuisson. Faire des boules de la taille d'une balle de golf (50 à 60 g), les poser sur la plaque et les aplatir en disques fins d'environ 5 mm.",
      "Saupoudrer et cuire : mettre une bonne pincée de sucre sur chaque disque. Cuire 15 à 20 minutes, jusqu'à ce que les bords soient dorés.",
      "Laisser refroidir : sur une grille, complètement. Les tortas durcissent et deviennent croustillantes en refroidissant."
    ],
    occasions: "On les mange toute l'année au petit-déjeuner ou au goûter (la « merienda »), avec un café, un chocolat chaud ou un verre de vin doux de Málaga. Mais ce sont surtout des biscuits d'automne et d'hiver : autrefois, on les préparait après la récolte des olives, avec l'huile toute fraîche. On les retrouve aussi sur les tables à Noël, pendant la Semaine sainte (Semana Santa), et lors des fêtes du village d'Algarrobo, en août et en septembre.",
    funFacts: [
      "« Algarroba » veut dire « caroube » en espagnol… mais il n'y a pas du tout de caroube dans ces biscuits ! Ils tiennent leur nom d'Algarrobo, un joli village blanc de la région de l'Axarquía, près de Málaga.",
      "La recette remonte à l'époque d'Al-Andalus, quand le sud de l'Espagne était sous influence arabo-musulmane : c'est pour ça qu'on y trouve de l'huile d'olive, des amandes, du sésame, de l'anis et de la cannelle. Sans œufs ni lait, les tortas restent croustillantes pendant des semaines : c'était le casse-croûte idéal des paysans et des marchands en voyage."
    ],
    conseils: [
      "Monte jusqu'à Frigiliana, à 10 minutes en voiture de Nerja : ses ruelles blanches pavées de galets et couvertes de fleurs sont parmi les plus belles d'Andalousie. Profites-en pour visiter les grottes de Nerja, juste à côté !",
      "Cale-toi sur l'heure andalouse : on déjeune vers 14 h – 15 h et on dîne rarement avant 21 h. Entre les deux, vers 18 h, c'est la « merienda » : le moment parfait pour goûter des tortas avec un café.",
      "À Málaga, commande ton café comme un local : un « solo » (noir), un « mitad » (moitié café, moitié lait) ou une « nube » (presque que du lait). Pour explorer les villages de l'Axarquía, loue une voiture et viens plutôt au printemps ou à l'automne, quand il fait doux."
    ]
  },

  /* ---------------------- JAPON ---------------------- */
  {
    code: "392",
    pays: "Japon",
    couleur: "bleu-egeen",
    plat: "Dorayaki",
    categorie: "dessert",
    gout: "sucré",
    vegetarien: true,

    etudiant: "Haruto",
    ville: "Osaka",
    phrasePerso: "Mon goûter préféré en rentrant de l'école, avec un grand verre de thé glacé.",
    photoEtudiant: "",

    motsCles: ["œuf", "farine", "miel", "haricots rouges"],

    bonjour: "こんにちは",
    bonjourPrononciation: "Konnichiwa",
    personnes: 6,
    ingredients: [
      { quantite: 2,   unite: "",        nom: "œufs" },
      { quantite: 70,  unite: "g",       nom: "sucre" },
      { quantite: 1,   unite: "c. à s.", nom: "miel" },
      { quantite: 120, unite: "g",       nom: "farine" },
      { quantite: 0.5, unite: "c. à c.", nom: "levure chimique" },
      { quantite: 60,  unite: "ml",      nom: "eau" },
      { quantite: 250, unite: "g",       nom: "pâte de haricots rouges sucrée (anko)" }
    ],
    etapes: [
      "Fouette les œufs, le sucre et le miel jusqu'à ce que le mélange mousse.",
      "Ajoute la farine et la levure tamisées, puis l'eau petit à petit : la pâte doit être lisse et épaisse.",
      "Laisse reposer 15 minutes.",
      "Dans une poêle légèrement huilée, à feu doux, verse une petite louche de pâte. Retourne quand des bulles apparaissent.",
      "Garnis une crêpe d'anko et recouvre-la d'une deuxième crêpe."
    ],
    occasions: "Au goûter avec un thé vert, ou à emporter en balade : on en trouve dans les pâtisseries traditionnelles et même dans les supérettes.",
    funFacts: [
      "« Dora » veut dire « gong » en japonais : le dorayaki doit son nom à sa forme ronde.",
      "Au Japon, aspirer bruyamment ses nouilles n'est pas impoli : ça montre qu'on apprécie le plat !"
    ],
    conseils: [
      "Prends une carte de transport rechargeable (Suica ou Pasmo) : elle marche dans les trains, les bus et certaines boutiques.",
      "Ne laisse pas de pourboire : ça peut gêner, le service est déjà compris.",
      "Il y a très peu de poubelles dans la rue : garde un petit sac pour tes déchets."
    ]
  }

];