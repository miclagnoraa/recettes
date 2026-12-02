/* =========================================================
   jeu.js — « La course de l'explorateur »
   Mini-jeu en pixel art (étape 4, corrigé : obstacles plus lisibles)

   Tout le code est rangé dans une grande fonction (() => { … })();
   pour que ses noms ne se mélangent pas avec ceux de script.js.
   ========================================================= */

(() => {

  /* ---------- 1. LES ÉLÉMENTS DE LA PAGE ---------- */

  const canvas = document.getElementById("jeu-canvas");
  if (!canvas) return; // pas de jeu dans la page : on s'arrête là

  const ctx = canvas.getContext("2d");
  ctx.imageSmoothingEnabled = false; // des pixels bien nets

  const zoneJeu = document.getElementById("jeu");
  const ecran = document.getElementById("jeu-ecran");
  const affichageScore = document.getElementById("jeu-score");
  const affichageRecord = document.getElementById("jeu-record");
  const affichageDecor = document.getElementById("jeu-decor");
  const messageDepart = document.getElementById("jeu-depart");
  const messagePause = document.getElementById("jeu-pause");
  const messageFin = document.getElementById("jeu-fin");
  const scoreFinal = document.getElementById("jeu-score-final");
  const nouveauRecord = document.getElementById("jeu-nouveau-record");
  const boutonRejouer = document.getElementById("jeu-rejouer");
  const boutonSauter = document.getElementById("jeu-bouton-sauter");
  const boutonBaisser = document.getElementById("jeu-bouton-baisser");


  /* ---------- 2. LES RÉGLAGES DU JEU ---------- */

  const L = canvas.width;          // largeur du jeu : 288 pixels
  const H = canvas.height;         // hauteur du jeu : 128 pixels
  const SOL = 112;                 // hauteur où se trouve le sol
  const GRAVITE = 980;             // force qui fait retomber l'explorateur
  const SAUT = 300;                // force du saut
  const VITESSE_DEPART = 110;      // vitesse au début (pixels par seconde)
  const VITESSE_MAX = 260;         // vitesse maximale
  const POINTS_PAR_DECOR = 500;    // le décor change tous les 500 points
  const POINTS_TAMPON = 1000;      // score pour gagner le tampon spécial
  const BONUS_INGREDIENT = 50;     // points gagnés par ingrédient
  const CLE_RECORD = "carnet-saveurs-record-jeu";
  const CLE_TAMPONS = "carnet-saveurs-tampons-speciaux";

  // ★ La brume posée sur le décor (0 = pas de brume, 1 = tout blanc)
  const BRUME = 0.42;


  /* ---------- 3. LA PALETTE (une lettre = une couleur) ---------- */

  const PALETTE = {
    S: "#4A3424",  // sépia (contours)
    N: "#1E2A3A",  // encre nuit
    B: "#1F5F8B",  // bleu égéen
    b: "#8EC5E0",  // bleu clair
    T: "#C8643B",  // terracotta
    O: "#7A8B4A",  // olive
    o: "#A3B26B",  // olive clair
    C: "#F7F3EA",  // crème / blanc chaux
    P: "#EADBB8",  // parchemin
    J: "#E8B64A",  // jaune soleil
    K: "#E8B28A",  // peau
    R: "#C2457A",  // bougainvillier
    W: "#FFFDF6",  // blanc
    G: "#B8AE9C",  // gris pierre
    g: "#8F8574",  // ★ gris pierre foncé (colonnes)
    V: "#3F8A2E",  // ★ vert cactus, foncé et vif
    v: "#E8F2C8"   // ★ épines claires du cactus
  };


  /* ---------- 4. LES SPRITES (dessinés avec des tableaux de pixels) ---------- */
  // Chaque ligne est une rangée de pixels. Un point "." = transparent.

  // Transforme un tableau de pixels en petite image, une seule fois au départ
  function creerSprite(lignes) {
    const largeur = Math.max(...lignes.map((ligne) => ligne.length));
    const image = document.createElement("canvas");
    image.width = largeur;
    image.height = lignes.length;
    const c = image.getContext("2d");
    lignes.forEach((ligne, y) => {
      [...ligne].forEach((lettre, x) => {
        const couleur = PALETTE[lettre];
        if (couleur) {
          c.fillStyle = couleur;
          c.fillRect(x, y, 1, 1);
        }
      });
    });
    return image;
  }

  // --- L'explorateur : chapeau, sac à dos (terracotta) et gourde (bleue) ---
  const EXPLO_HAUT = [
    "....SSSS....",
    "...SOOOOS...",
    ".SSSSSSSSSS.",
    "....KKNK....",
    "....KKKK....",
    "..TTCCCC....",
    ".TTTCCCCKK..",
    ".TTTCCCC....",
    ".TTTBCCC....",
    "..TTSSSS...."
  ];
  const JAMBES_1 = ["...SS..SS...", "..SS....SS..", "..S......S..", ".NN......NN."];
  const JAMBES_2 = ["....SSSS....", "....SSSS....", ".....SS.....", "....NNN....."];
  const JAMBES_3 = ["....SS.SS...", "...SS...SS..", "...S.....S..", "..NN....NN.."];
  const JAMBES_SAUT = ["...SS..SS...", "...SS...SS..", "..NN.....NN.", "............"];

  const EXPLO_BAISSE = [
    "......SSSS......",
    ".....SOOOOS.....",
    "...SSSSSSSSSS...",
    "..TTTCCCCKKNK...",
    ".TTTTCCCCKKKK...",
    ".TTTBCCCCCKK....",
    "..TTSSSSSS......",
    "..SS.SS..SS.....",
    ".NN..NN...NN...."
  ];

  const SPRITES_EXPLO = {
    course: [
      creerSprite([...EXPLO_HAUT, ...JAMBES_1]),
      creerSprite([...EXPLO_HAUT, ...JAMBES_2]),
      creerSprite([...EXPLO_HAUT, ...JAMBES_3]),
      creerSprite([...EXPLO_HAUT, ...JAMBES_2])
    ],
    saut: creerSprite([...EXPLO_HAUT, ...JAMBES_SAUT]),
    baisse: creerSprite(EXPLO_BAISSE)
  };

  // --- Obstacles au sol (à sauter) ---
  const VALISE = [
    "....SSSS....",
    "....S..S....",
    "SSSSSSSSSSSS",
    "STTTTTTTTTTS",
    "STTJTTTTJTTS",
    "STTTTTTTTTTS",
    "SSSSSSSSSSSS",
    "STTTTTTTTTTS",
    "STTTTTTTTTTS",
    "SSSSSSSSSSSS"
  ];
  // ★ Colonne en pierre grise (plus foncée que le ciel), avec contour sépia
  const COLONNE = [
    "SSSSSSSS",
    "SGGGGGGS",
    "SSSSSSSS",
    ...Array(12).fill(".SgGgGS."),
    "SSSSSSSS",
    "SGGGGGGS",
    "SSSSSSSS"
  ];
  // ★ Cactus vert vif, contour sépia d'1 pixel, épines claires, dans son pot
  const CACTUS = [
    ".....SS.....",
    "....SVVS....",
    "....SvVS....",
    ".SS.SVVS....",
    "SVVSSVvS.SS.",
    "SvVSSVVSSVVS",
    "SVVVVVVSSVvS",
    ".SSSSVVVVVVS",
    "....SVvSSSS.",
    "....SVVS....",
    "....SVvS....",
    "....SVVS....",
    "...SSSSSS...",
    "...STTTTS...",
    "...STTTTS...",
    "....SSSS...."
  ];
  const FLAQUE = [
    "...bbbbbbbbbb...",
    ".bbBBBBBBBBBBbb.",
    "..bbbbbbbbbbbb.."
  ];

  // --- Obstacles en hauteur (il faut se baisser) ---
  // ★ Mouettes au corps gris et contour marqué : bien visibles sur le ciel
  const MOUETTE_1 = [
    "SS..........SS",
    "..SS......SS..",
    "....SSGGSS....",
    ".....SGGTS....",
    "......SS......"
  ];
  const MOUETTE_2 = [
    "..............",
    "....SSGGSS....",
    "..SS.SGGTS.S..",
    "SS....SS....SS",
    ".............."
  ];
  const CERF_VOLANT = [
    "....RR....",
    "...RJJR...",
    "..RJJJJR..",
    ".RJJBBJJR.",
    "RJJBBBBJJR",
    ".RJJBBJJR.",
    "..RJJJJR..",
    "...RJJR...",
    "....RR....",
    ".....S....",
    "....S.T...",
    ".....S...."
  ];
  const PANCARTE = [
    "SSSSSSSSSSSSSSSS",
    "SPPPPPPPPPPPPPPS",
    "SPSSPSSPPSSPSSPS",
    "SPPPPPPPPPPPPPPS",
    "SPSSSPSSPPSSSPPS",
    "SPPPPPPPPPPPPPPS",
    "SSSSSSSSSSSSSSSS"
  ];

  // --- Ingrédients à ramasser ---
  const TOMATE = [
    "...OO...",
    "..TOOT..",
    ".TTTTTT.",
    "TTTCTTTT",
    "TTTTTTTT",
    "TTTTTTTT",
    ".TTTTTT.",
    "..TTTT.."
  ];
  const OLIVE = [
    "...S..",
    "..S...",
    ".OOOO.",
    "OOOOOO",
    "OoOOOO",
    "OOOOOO",
    "OOOOOO",
    ".OOOO."
  ];
  const PIMENT = [
    ".....OO.",
    "....OO..",
    "...RRR..",
    "..RRRR..",
    ".RRRR...",
    ".RRR....",
    "RRR.....",
    "R......."
  ];
  const CITRON = [
    "....O...",
    "..JJJJ..",
    ".JJCJJJ.",
    "JJJJJJJJ",
    ".JJJJJJ.",
    "..JJJJ.."
  ];

  // Les "types" d'obstacles et d'ingrédients
  // marge = tolérance de collision (plus elle est grande, plus c'est indulgent)
  const TYPES_SOL = [
    { nom: "valise", sprites: [creerSprite(VALISE)], marge: 2 },
    { nom: "colonne", sprites: [creerSprite(COLONNE)], marge: 2 },
    { nom: "cactus", sprites: [creerSprite(CACTUS)], marge: 2 },
    { nom: "flaque", sprites: [creerSprite(FLAQUE)], marge: 0 }
  ];
  const TYPES_AIR = [
    { nom: "mouette", sprites: [creerSprite(MOUETTE_1), creerSprite(MOUETTE_2)], marge: 2, bonus: 25 },
    { nom: "cerf-volant", sprites: [creerSprite(CERF_VOLANT)], marge: 2 },
    { nom: "pancarte", sprites: [creerSprite(PANCARTE)], marge: 2, cordes: true }
  ];
  const TYPES_INGREDIENTS = [TOMATE, OLIVE, PIMENT, CITRON].map(creerSprite);


  /* ---------- 5. PETITE POLICE EN PIXELS (pour les « +50 ») ---------- */

  const POLICE = {
    "0": ["111", "101", "101", "101", "111"],
    "1": ["010", "110", "010", "010", "111"],
    "2": ["111", "001", "111", "100", "111"],
    "3": ["111", "001", "111", "001", "111"],
    "4": ["101", "101", "111", "001", "001"],
    "5": ["111", "100", "111", "001", "111"],
    "6": ["111", "100", "111", "101", "111"],
    "7": ["111", "001", "010", "010", "010"],
    "8": ["111", "101", "111", "101", "111"],
    "9": ["111", "101", "111", "001", "111"],
    "+": ["000", "010", "111", "010", "000"]
  };

  function ecrirePixels(texte, x, y, couleur) {
    ctx.fillStyle = couleur;
    [...texte].forEach((lettre, i) => {
      const motif = POLICE[lettre];
      if (!motif) return;
      motif.forEach((ligne, dy) => {
        [...ligne].forEach((pixel, dx) => {
          if (pixel === "1") ctx.fillRect(Math.round(x) + i * 4 + dx, Math.round(y) + dy, 1, 1);
        });
      });
    });
  }


  /* ---------- 6. LES DÉCORS (dessinés une fois, puis réutilisés) ---------- */

  // Petits outils de dessin
  function rect(c, couleur, x, y, l, h) {
    c.fillStyle = couleur;
    c.fillRect(Math.round(x), Math.round(y), Math.round(l), Math.round(h));
  }

  // Une bosse (colline, dune, île) ou une pointe (montagne, sapin)
  function bosse(c, couleur, centreX, base, largeur, hauteur, pointue) {
    for (let i = 0; i < hauteur; i++) {
      const t = i / hauteur;
      const l = pointue ? largeur * (1 - t) : largeur * Math.sqrt(1 - t * t);
      rect(c, couleur, centreX - l / 2, base - i - 1, l, 1);
    }
  }
  // La même chose, répétée à gauche et à droite pour que le décor boucle sans couture
  function bosseRepetee(c, couleur, centreX, base, largeur, hauteur, pointue) {
    [centreX - L, centreX, centreX + L].forEach((x) => bosse(c, couleur, x, base, largeur, hauteur, pointue));
  }

  // Un disque (soleil, dôme)
  function disque(c, couleur, cx, cy, rayon) {
    for (let dy = -rayon; dy <= rayon; dy++) {
      const demi = Math.round(Math.sqrt(rayon * rayon - dy * dy));
      rect(c, couleur, cx - demi, cy + dy, demi * 2, 1);
    }
  }

  // Mélange deux couleurs (pour le ciel en bandes)
  function melanger(a, b, t) {
    const ca = parseInt(a.slice(1), 16);
    const cb = parseInt(b.slice(1), 16);
    const canal = (decalage) => Math.round(((ca >> decalage) & 255) * (1 - t) + ((cb >> decalage) & 255) * t);
    return `rgb(${canal(16)},${canal(8)},${canal(0)})`;
  }

  // Crée une image de la taille du jeu et dessine dedans
  function creerCalque(dessin) {
    const image = document.createElement("canvas");
    image.width = L;
    image.height = H;
    dessin(image.getContext("2d"));
    return image;
  }

  // Ciel en bandes (look pixel art)
  function ciel(haut, bas) {
    return creerCalque((c) => {
      const bandes = 8;
      for (let i = 0; i < bandes; i++) {
        rect(c, melanger(haut, bas, i / (bandes - 1)), 0, Math.floor((i * SOL) / bandes), L, Math.ceil(SOL / bandes) + 1);
      }
    });
  }

  // Les nuages (commun à tous les décors)
  const calqueNuages = creerCalque((c) => {
    const nuage = (x, y) => {
      rect(c, "#FBF6EA", x, y, 20, 4);
      rect(c, "#FBF6EA", x + 4, y - 3, 10, 3);
      rect(c, "#FBF6EA", x + 8, y - 5, 5, 2);
      rect(c, "#E9DFC8", x + 2, y + 4, 16, 1);
    };
    nuage(20, 16);
    nuage(110, 28);
    nuage(200, 12);
    nuage(255, 34);
  });

  // Les pagodes de la ville asiatique
  function pagode(c, cx, base, niveaux) {
    for (let k = 0; k < niveaux; k++) {
      const l = 16 - k * 3;
      const y = base - (k + 1) * 9;
      rect(c, "#A9604A", cx - l / 2, y + 2, l, 7);
      rect(c, "#7A3E2E", cx - l / 2 - 3, y, l + 6, 2);
      rect(c, "#7A3E2E", cx - l / 2 - 4, y - 1, 1, 1);
      rect(c, "#7A3E2E", cx + l / 2 + 3, y - 1, 1, 1);
    }
    rect(c, "#7A3E2E", cx, base - niveaux * 9 - 6, 1, 6);
  }

  // Une montagne avec de la neige au sommet
  function montagne(c, cx, base, largeur, hauteur) {
    bosseRepetee(c, "#8FA3B0", cx, base, largeur, hauteur, true);
    bosseRepetee(c, "#FFFDF6", cx, base - hauteur + 12, (largeur * 12) / hauteur, 12, true);
  }

  // Les 4 décors : îles grecques → désert → montagnes → ville asiatique
  const DECORS = [
    {
      cle: "jeu.decor.1", // nom traduit dans data/traductions.js
      ciel: ciel("#8EC5E0", "#F7F3EA"),
      loin: creerCalque((c) => {
        disque(c, "#E8B64A", 240, 22, 7);                              // soleil
        rect(c, "#8EC5E0", 0, 80, L, SOL - 80);                        // la mer
        for (let i = 0; i < 20; i++) rect(c, "#5E9CC2", (i * 29) % L, 84 + ((i * 7) % 20), 5, 1);
        bosseRepetee(c, "#EADBB8", 70, 84, 80, 18);                    // îles
        bosseRepetee(c, "#EADBB8", 205, 84, 100, 22);
        // Maisons blanches, certaines avec un dôme bleu
        [[56, 70], [64, 68], [73, 71], [82, 73], [192, 66], [201, 64], [211, 67], [221, 70]].forEach(([x, y], i) => {
          if (i % 3 === 1) disque(c, "#1F5F8B", x + 3, y, 3);
          rect(c, "#FFFDF6", x, y, 7, 6);
          rect(c, "#1F5F8B", x + 2, y + 2, 2, 2);
        });
      }),
      proche: creerCalque((c) => {
        bosseRepetee(c, "#7A8B4A", 40, SOL, 100, 12);
        bosseRepetee(c, "#93A35C", 160, SOL, 130, 9);
        bosseRepetee(c, "#7A8B4A", 255, SOL, 90, 14);
        // Oliviers
        [30, 250].forEach((x) => {
          rect(c, "#4A3424", x, SOL - 22, 1, 10);
          disque(c, "#6B7A3E", x, SOL - 24, 4);
        });
      }),
      sol: "#EADBB8",
      cailloux: "#C9B27E"
    },
    {
      cle: "jeu.decor.2",
      ciel: ciel("#F3D9A0", "#FBF2E0"),
      loin: creerCalque((c) => {
        disque(c, "#F7E7B5", 70, 30, 12);                              // soleil pâle
        bosseRepetee(c, "#D9B26A", 200, SOL - 8, 60, 30, true);        // pyramide
        bosseRepetee(c, "#E6C27F", 90, SOL - 6, 180, 24);              // dunes
        bosseRepetee(c, "#E6C27F", 250, SOL - 6, 140, 18);
      }),
      proche: creerCalque((c) => {
        bosseRepetee(c, "#D4A55E", 60, SOL, 150, 12);
        bosseRepetee(c, "#D4A55E", 220, SOL, 120, 9);
      }),
      sol: "#E8C989",
      cailloux: "#C79F5B"
    },
    {
      cle: "jeu.decor.3",
      ciel: ciel("#A9CFE3", "#F7F3EA"),
      loin: creerCalque((c) => {
        montagne(c, 60, SOL - 4, 140, 64);
        montagne(c, 190, SOL - 4, 170, 74);
      }),
      proche: creerCalque((c) => {
        bosseRepetee(c, "#7E8F55", 140, SOL, 300, 10);
        // Sapins
        [12, 26, 40, 120, 134, 200, 214, 228, 262].forEach((x) => {
          bosseRepetee(c, "#7A8B4A", x, SOL - 3, 9, 14, true);
          rect(c, "#4A3424", x, SOL - 3, 1, 3);
        });
      }),
      sol: "#B9A57E",
      cailloux: "#8C7A55"
    },
    {
      cle: "jeu.decor.4",
      ciel: ciel("#E9B7A4", "#F7E7D6"),
      loin: creerCalque((c) => {
        disque(c, "#F6D6C4", 230, 34, 14);                             // grand soleil couchant
        rect(c, "#C88F78", 0, SOL - 6, L, 6);
        pagode(c, 50, SOL - 6, 4);
        pagode(c, 150, SOL - 6, 3);
        pagode(c, 250, SOL - 6, 5);
      }),
      proche: creerCalque((c) => {
        bosseRepetee(c, "#B07A64", 70, SOL, 160, 8);
        // Lanternes
        [30, 110, 190, 270].forEach((x) => {
          rect(c, "#4A3424", x, SOL - 22, 1, 6);
          rect(c, "#C2457A", x - 2, SOL - 16, 5, 5);
          rect(c, "#E8B64A", x - 1, SOL - 14, 3, 1);
        });
      }),
      sol: "#D8C3A0",
      cailloux: "#A88B62"
    }
  ];


  /* ---------- 7. TAMPONS SPÉCIAUX (reliés au passeport) ---------- */

  // Lit la liste des tampons spéciaux déjà gagnés
  function lireTamponsSpeciaux() {
    try {
      return JSON.parse(localStorage.getItem(CLE_TAMPONS)) || [];
    } catch (erreur) {
      return [];
    }
  }

  // Donne un tampon spécial au joueur.
  // Renvoie true si c'est un NOUVEAU tampon, false s'il l'avait déjà.
  function gagnerTamponSpecial(id, nom) {
    const tampons = lireTamponsSpeciaux();
    if (tampons.some((tampon) => tampon.id === id)) return false;

    tampons.push({ id, nom, date: new Date().toISOString() });
    try {
      localStorage.setItem(CLE_TAMPONS, JSON.stringify(tampons));
    } catch (erreur) {
      // stockage impossible (navigation privée…) : tant pis, on continue
    }

    // On prévient le reste du site (le passeport écoute ce signal)
    document.dispatchEvent(new CustomEvent("tampon-special-gagne", { detail: { id, nom } }));
    return true;
  }

  // On rend ces fonctions accessibles aux autres fichiers (passeport, quiz)
  window.TamponsSpeciaux = {
    gagner: gagnerTamponSpecial,
    liste: lireTamponsSpeciaux,
    possede: (id) => lireTamponsSpeciaux().some((tampon) => tampon.id === id)
  };

  // La petite notification « Tampon spécial gagné ! »
  function afficherNotificationTampon(nom) {
    const notification = document.createElement("div");
    notification.className = "notification-tampon";
    notification.setAttribute("role", "status");

    const tampon = document.createElement("span");
    tampon.className = "notification-tampon__tampon";
    tampon.textContent = "✦";

    const texte = document.createElement("span");
    texte.className = "notification-tampon__texte";
    const titre = document.createElement("strong");
    titre.textContent = window.Langue ? Langue.t("notif.tamponSpecialGagne") : "Tampon spécial gagné !";
    texte.append(titre, nom);

    notification.append(tampon, texte);
    document.body.append(notification);

    void notification.offsetWidth; // astuce : force le navigateur avant l'animation
    notification.classList.add("visible");
    setTimeout(() => notification.classList.remove("visible"), 4500);
    setTimeout(() => notification.remove(), 5200);
  }


  // ★ LANGUES : le nom du décor dans la langue choisie
  function nomDecor(index) {
    return window.Langue ? Langue.t(DECORS[index].cle) : DECORS[index].cle;
  }


  /* ---------- 8. L'ÉTAT DU JEU ---------- */

  let etat = "attente";        // attente | jeu | pause | fin
  let score = 0;
  let distance = 0;            // distance parcourue (sert au défilement)
  let vitesse = VITESSE_DEPART;
  let tempsAnimation = 0;
  let obstacles = [];
  let ingredients = [];
  let particules = [];         // les « +50 » qui s'envolent
  let prochainObstacle = 0;
  let prochainIngredient = 0;
  let indexDecor = 0;
  let decorPrecedent = null;
  let fondu = 1;               // de 0 à 1 pendant le changement de décor
  let tamponDejaVerifie = false;
  let baisserDemande = false;
  let dateFin = 0;
  let dernierScoreAffiche = -1;

  const joueur = { x: 28, y: SOL - 14, l: 12, h: 14, vy: 0, auSol: true, baisse: false };

  // Le record enregistré
  let record = 0;
  try {
    record = Number(localStorage.getItem(CLE_RECORD)) || 0;
  } catch (erreur) {
    record = 0;
  }

  // Affiche un nombre sur 5 chiffres : 42 → "00042"
  const cinqChiffres = (n) => String(Math.floor(n)).padStart(5, "0");
  affichageRecord.textContent = cinqChiffres(record);

  // ★ LANGUES : le nom du décor s'affiche (et se retraduit) dans la langue choisie
  affichageDecor.textContent = nomDecor(indexDecor);
  document.addEventListener("langue-changee", () => {
    affichageDecor.textContent = nomDecor(indexDecor);
  });

  function reinitialiser() {
    score = 0;
    distance = 0;
    vitesse = VITESSE_DEPART;
    tempsAnimation = 0;
    obstacles = [];
    ingredients = [];
    particules = [];
    prochainObstacle = 160;
    prochainIngredient = 320;
    indexDecor = 0;
    decorPrecedent = null;
    fondu = 1;
    tamponDejaVerifie = false;
    baisserDemande = false;
    dernierScoreAffiche = -1;
    Object.assign(joueur, { y: SOL - 14, l: 12, h: 14, vy: 0, auSol: true, baisse: false });
    affichageDecor.textContent = nomDecor(0);
  }


  /* ---------- 9. DÉMARRER, PAUSE, FIN ---------- */

  function demarrer() {
    reinitialiser();
    etat = "jeu";
    messageDepart.hidden = true;
    messagePause.hidden = true;
    messageFin.hidden = true;
    lancerBoucle();
  }

  function mettreEnPause() {
    if (etat !== "jeu") return;
    etat = "pause";
    baisserDemande = false;
    messagePause.hidden = false;
  }

  function reprendre() {
    if (etat !== "pause") return;
    etat = "jeu";
    messagePause.hidden = true;
    lancerBoucle();
  }

  function finirPartie() {
    if (window.Sons) window.Sons.jouer("fin"); // ★ son de fin de partie
    etat = "fin";
    dateFin = performance.now();
    baisserDemande = false;

    const scoreArrondi = Math.floor(score);
    scoreFinal.textContent = scoreArrondi;
    const estUnRecord = scoreArrondi > record;
    nouveauRecord.hidden = !estUnRecord;
    if (estUnRecord) {
      record = scoreArrondi;
      affichageRecord.textContent = cinqChiffres(record);
      try {
        localStorage.setItem(CLE_RECORD, String(record));
      } catch (erreur) {
        // stockage impossible : tant pis
      }
    }
    dessiner();
    messageFin.hidden = false;
  }


  /* ---------- 10. LA BOUCLE DU JEU (environ 60 fois par seconde) ---------- */

  let boucleActive = false;
  let dernierTemps = 0;

  function lancerBoucle() {
    if (boucleActive) return;
    boucleActive = true;
    dernierTemps = performance.now();
    requestAnimationFrame(boucle);
  }

  function boucle(temps) {
    if (etat !== "jeu") {
      boucleActive = false; // le jeu ne tourne pas en pause : économie de batterie
      return;
    }
    const dt = Math.min(0.05, Math.max(0, (temps - dernierTemps) / 1000));
    dernierTemps = temps;
    mettreAJour(dt);
    if (etat === "jeu") dessiner();
    requestAnimationFrame(boucle);
  }


  /* ---------- 11. METTRE À JOUR LE JEU ---------- */

  function choisirAuHasard(liste) {
    return liste[Math.floor(Math.random() * liste.length)];
  }

  function creerObstacle() {
    const enHauteur = score > 150 && Math.random() < 0.3;
    const type = choisirAuHasard(enHauteur ? TYPES_AIR : TYPES_SOL);
    const sprite = type.sprites[0];
    const obstacle = {
      type,
      x: L + 4,
      l: sprite.width,
      h: sprite.height,
      phase: Math.random() * 6,
      enHauteur
    };
    // En hauteur : on peut passer dessous en se baissant. Au sol : il faut sauter.
    obstacle.y = enHauteur ? SOL - 8 - obstacle.h : SOL - obstacle.h;
    obstacles.push(obstacle);
  }

  function creerIngredient() {
    const sprite = choisirAuHasard(TYPES_INGREDIENTS);
    const enHaut = Math.random() < 0.5;
    ingredients.push({
      sprite,
      x: L + 20 + Math.random() * 30,
      baseY: enHaut ? SOL - 46 : SOL - 20, // en haut : il faut sauter pour l'attraper
      y: 0,
      l: sprite.width,
      h: sprite.height,
      phase: Math.random() * 6
    });
  }

  // Est-ce que deux rectangles se touchent ?
  function seTouchent(a, b, marge) {
    return a.x + marge < b.x + b.l - marge &&
           a.x + a.l - marge > b.x + marge &&
           a.y + marge < b.y + b.h - marge &&
           a.y + a.h - marge > b.y + marge;
  }

  function sauter() {
    if (!joueur.auSol) return;
    if (window.Sons) window.Sons.jouer("saut"); // ★ son du saut
    Object.assign(joueur, { baisse: false, l: 12, h: 14, y: SOL - 14, vy: -SAUT, auSol: false });
  }

  function mettreAJour(dt) {
    // La vitesse augmente petit à petit avec le score
    vitesse = Math.min(VITESSE_MAX, VITESSE_DEPART + score * 0.05);
    const pas = vitesse * dt;
    distance += pas;
    score += pas * 0.1;
    tempsAnimation += dt;

    // Changement de décor tous les 500 points
    const nouveauDecor = Math.floor(score / POINTS_PAR_DECOR) % DECORS.length;
    if (nouveauDecor !== indexDecor) {
      decorPrecedent = indexDecor;
      indexDecor = nouveauDecor;
      fondu = 0;
      affichageDecor.textContent = nomDecor(nouveauDecor);
      affichageDecor.classList.remove("change");
      void affichageDecor.offsetWidth;
      affichageDecor.classList.add("change");
    }
    if (fondu < 1) fondu = Math.min(1, fondu + dt);

    // Se baisser (seulement au sol)
    const veutSeBaisser = baisserDemande && joueur.auSol;
    if (veutSeBaisser !== joueur.baisse) {
      joueur.baisse = veutSeBaisser;
      joueur.l = veutSeBaisser ? 16 : 12;
      joueur.h = veutSeBaisser ? 9 : 14;
      joueur.y = SOL - joueur.h;
    }

    // Le saut : la gravité ramène l'explorateur au sol
    if (!joueur.auSol) {
      // Appuyer sur "bas" en l'air fait retomber plus vite
      joueur.vy += GRAVITE * dt * (baisserDemande ? 2.5 : 1);
      joueur.y += joueur.vy * dt;
      if (joueur.y + joueur.h >= SOL) {
        joueur.y = SOL - joueur.h;
        joueur.vy = 0;
        joueur.auSol = true;
      }
    }

    // Faire apparaître obstacles et ingrédients
    if (distance >= prochainObstacle) {
      creerObstacle();
      prochainObstacle = distance + vitesse * (0.9 + Math.random() * 0.7) + 40;
    }
    if (distance >= prochainIngredient) {
      creerIngredient();
      prochainIngredient = distance + 300 + Math.random() * 400;
    }

    // Tout avance vers la gauche
    obstacles.forEach((o) => { o.x -= (vitesse + (o.type.bonus || 0)) * dt; });
    obstacles = obstacles.filter((o) => o.x + o.l > -10);
    ingredients.forEach((ing) => {
      ing.x -= vitesse * dt;
      ing.y = ing.baseY + Math.sin(tempsAnimation * 4 + ing.phase) * 1.5; // il flotte un peu
    });
    ingredients = ingredients.filter((ing) => ing.x + ing.l > -10);

    // Collisions avec les obstacles = fin du voyage
    for (const o of obstacles) {
      if (seTouchent(joueur, o, o.type.marge)) {
        finirPartie();
        return;
      }
    }

    // Ramasser les ingrédients = points bonus
    ingredients = ingredients.filter((ing) => {
      if (seTouchent(joueur, ing, 0)) {
        score += BONUS_INGREDIENT;
        if (window.Sons) window.Sons.jouer("bling"); // ★ bling !
        particules.push({ x: ing.x, y: ing.y - 4, vie: 0.8 });
        return false;
      }
      return true;
    });

    // Les « +50 » montent puis disparaissent
    particules.forEach((p) => { p.y -= 25 * dt; p.vie -= dt; });
    particules = particules.filter((p) => p.vie > 0);

    // Le tampon spécial à 1000 points
    if (!tamponDejaVerifie && score >= POINTS_TAMPON) {
      tamponDejaVerifie = true;
      if (gagnerTamponSpecial("explorateur-intrepide", "Explorateur intrépide")) {
        afficherNotificationTampon(window.Langue ? Langue.t("special.explorateur") : "Explorateur intrépide");
      }
    }

    // Afficher le score (seulement quand il change)
    const scoreArrondi = Math.floor(score);
    if (scoreArrondi !== dernierScoreAffiche) {
      dernierScoreAffiche = scoreArrondi;
      affichageScore.textContent = cinqChiffres(scoreArrondi);
    }
  }


  /* ---------- 12. DESSINER LE JEU ---------- */

  // Dessine un calque qui défile en boucle
  function calqueDefilant(image, decalage) {
    const x = -Math.floor(decalage % L);
    ctx.drawImage(image, x, 0);
    ctx.drawImage(image, x + L, 0);
  }

  // Les couches du décor, de la plus lente à la plus rapide (parallaxe)
  function dessinerDecor(decor) {
    ctx.drawImage(decor.ciel, 0, 0);
    calqueDefilant(calqueNuages, distance * 0.08);
    calqueDefilant(decor.loin, distance * 0.25);
    calqueDefilant(decor.proche, distance * 0.5);
    // ★ La brume : le décor devient pâle et lointain, les obstacles ressortent
    rect(ctx, `rgba(247, 243, 234, ${BRUME})`, 0, 0, L, SOL);
  }

  function dessiner() {
    const decor = DECORS[indexDecor];

    // Le décor (avec un fondu quand il change)
    if (fondu < 1 && decorPrecedent !== null) {
      dessinerDecor(DECORS[decorPrecedent]);
      ctx.globalAlpha = fondu;
      dessinerDecor(decor);
      ctx.globalAlpha = 1;
    } else {
      dessinerDecor(decor);
    }

    // Le sol (le plus rapide)
    rect(ctx, decor.sol, 0, SOL, L, H - SOL);
    rect(ctx, "#4A3424", 0, SOL, L, 1);
    for (let i = 0; i < 14; i++) {
      const x = (((i * 37 - distance) % L) + L) % L;
      rect(ctx, decor.cailloux, x, SOL + 4 + (i % 3) * 4, 3, 1);
    }

    // Les ingrédients
    ingredients.forEach((ing) => ctx.drawImage(ing.sprite, Math.round(ing.x), Math.round(ing.y)));

    // Les obstacles
    obstacles.forEach((o) => {
      // ★ Une petite ombre au sol (plus légère sous les obstacles en hauteur)
      if (o.enHauteur) {
        rect(ctx, "rgba(74, 52, 36, 0.18)", o.x + o.l * 0.2, SOL + 1, o.l * 0.6, 2);
      } else {
        rect(ctx, "rgba(74, 52, 36, 0.32)", o.x - 1, SOL, o.l + 2, 2);
      }

      const sprites = o.type.sprites;
      const image = sprites.length > 1
        ? sprites[Math.floor(tempsAnimation * 6 + o.phase) % sprites.length]
        : sprites[0];
      // Les cordes de la pancarte, accrochées en haut
      if (o.type.cordes) {
        rect(ctx, "#4A3424", o.x + 2, 0, 1, o.y);
        rect(ctx, "#4A3424", o.x + o.l - 3, 0, 1, o.y);
      }
      ctx.drawImage(image, Math.round(o.x), Math.round(o.y));
    });

    // ★ L'ombre de l'explorateur (elle rétrécit quand il saute)
    const hauteurSaut = SOL - (joueur.y + joueur.h);
    const largeurOmbre = Math.max(4, joueur.l - hauteurSaut / 6);
    rect(ctx, "rgba(74, 52, 36, 0.28)", joueur.x + (joueur.l - largeurOmbre) / 2, SOL, largeurOmbre, 2);

    // L'explorateur
    let image;
    if (joueur.baisse) image = SPRITES_EXPLO.baisse;
    else if (!joueur.auSol) image = SPRITES_EXPLO.saut;
    else image = SPRITES_EXPLO.course[Math.floor(tempsAnimation * 12) % SPRITES_EXPLO.course.length];
    ctx.drawImage(image, Math.round(joueur.x), Math.round(joueur.y));

    // Les « +50 »
    particules.forEach((p) => ecrirePixels(`+${BONUS_INGREDIENT}`, p.x, p.y, "#C8643B"));
  }


  /* ---------- 13. LES COMMANDES ---------- */

  // Action principale : démarrer / reprendre / rejouer / sauter
  function actionPrincipale() {
    if (etat === "attente") demarrer();
    else if (etat === "pause") reprendre();
    else if (etat === "fin") {
      // petit délai pour ne pas relancer par accident juste après avoir perdu
      if (performance.now() - dateFin > 600) demarrer();
    } else sauter();
  }

  // Le jeu ne réagit au clavier que s'il est bien visible (et que le carnet est fermé)
  let jeuVisible = false;
  function jeuConcerne() {
    const scene = document.getElementById("carnet-scene");
    const carnetOuvert = scene && !scene.hidden;
    return jeuVisible && !carnetOuvert;
  }

  // --- Clavier (ordinateur) ---
  window.addEventListener("keydown", (event) => {
    if (!jeuConcerne()) return;
    // Si on écrit dans un champ de texte, le jeu ne réagit pas au clavier
    if (event.target.closest && event.target.closest("input, textarea, select")) return;
    if (event.code === "Space" || event.key === "ArrowUp") {
      event.preventDefault(); // empêche la page de défiler
      if (!event.repeat) actionPrincipale();
    } else if (event.key === "ArrowDown" && etat === "jeu") {
      event.preventDefault();
      baisserDemande = true;
    }
  });
  window.addEventListener("keyup", (event) => {
    if (event.key === "ArrowDown") baisserDemande = false;
  });

  // --- Toucher l'écran de jeu (téléphone) ou cliquer (souris) ---
  // Toucher = sauter ; glisser vers le bas = se baisser
  let toucher = null;

  ecran.addEventListener("pointerdown", (event) => {
    if (event.target.closest("button")) return; // le bouton "Rejouer" gère son propre clic
    if (event.pointerType === "mouse" && event.button !== 0) return;
    event.preventDefault();
    toucher = { id: event.pointerId, y: event.clientY, glisse: false };
    try {
      ecran.setPointerCapture(event.pointerId);
    } catch (erreur) {
      // pas grave
    }
  });

  ecran.addEventListener("pointermove", (event) => {
    if (!toucher || event.pointerId !== toucher.id) return;
    if (etat === "jeu" && event.clientY - toucher.y > 18) {
      toucher.glisse = true;
      baisserDemande = true;
    }
  });

  function finDuToucher(event) {
    if (!toucher || event.pointerId !== toucher.id) return;
    if (!toucher.glisse && event.type === "pointerup") actionPrincipale();
    toucher = null;
    baisserDemande = false;
  }
  ecran.addEventListener("pointerup", finDuToucher);
  ecran.addEventListener("pointercancel", finDuToucher);
  ecran.addEventListener("contextmenu", (event) => event.preventDefault());

  // --- Les gros boutons (téléphone) ---
  boutonSauter.addEventListener("pointerdown", (event) => {
    event.preventDefault();
    boutonSauter.classList.add("appuye");
    actionPrincipale();
  });
  ["pointerup", "pointerleave", "pointercancel"].forEach((nom) => {
    boutonSauter.addEventListener(nom, () => boutonSauter.classList.remove("appuye"));
  });

  boutonBaisser.addEventListener("pointerdown", (event) => {
    event.preventDefault();
    boutonBaisser.classList.add("appuye");
    if (etat === "jeu") baisserDemande = true;
  });
  ["pointerup", "pointerleave", "pointercancel"].forEach((nom) => {
    boutonBaisser.addEventListener(nom, () => {
      boutonBaisser.classList.remove("appuye");
      baisserDemande = false;
    });
  });
  [boutonSauter, boutonBaisser].forEach((bouton) => {
    bouton.addEventListener("contextmenu", (event) => event.preventDefault());
  });

  // --- Le bouton Rejouer ---
  boutonRejouer.addEventListener("click", demarrer);


  /* ---------- 14. PAUSE AUTOMATIQUE ---------- */

  // Si on fait défiler la page et que le jeu n'est plus (assez) visible → pause
  if ("IntersectionObserver" in window) {
    const observateur = new IntersectionObserver((entrees) => {
      entrees.forEach((entree) => {
        jeuVisible = entree.intersectionRatio >= 0.3;
        if (!jeuVisible) mettreEnPause();
      });
    }, { threshold: [0, 0.3, 0.6] });
    observateur.observe(zoneJeu);
  } else {
    jeuVisible = true;
  }

  // Si on change d'onglet → pause
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) mettreEnPause();
  });


  /* ---------- 15. C'EST PARTI ! ---------- */
  // On dessine une première image pour l'écran de départ
  reinitialiser();
  dessiner();

})();