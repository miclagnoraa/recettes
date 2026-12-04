/* =========================================================
   explorateur.js — Le personnage personnalisable
   Ce fichier garde les choix du visiteur (chapeau, couleurs,
   peau, accessoire) et dessine l'explorateur en pixel art :
   - son portrait, dans le passeport (passeport.js)
   - le petit coureur, dans le mini-jeu (jeu.js)
   Il est chargé AVANT eux.
   ========================================================= */

(() => {

  /* ---------- 1. LES CHOIX POSSIBLES ---------- */
  // Les noms affichés sont dans data/traductions.js ("explo.chapeau.beret"…)

  const CHAPEAUX = ["explorateur", "beret", "bob", "casquette"];
  const ACCESSOIRES = ["aucun", "echarpe", "lunettes", "appareil"];
  // Les couleurs du chapeau et du sac (la palette du site)
  const COULEURS = {
    olive: "#7A8B4A",
    terracotta: "#C8643B",
    bleu: "#1F5F8B",
    jaune: "#E8B64A",
    rose: "#C2457A",
    nuit: "#34435A"
  };
  const PEAUX = ["#F8DCC4", "#E8B28A", "#CF9465", "#A96C42", "#8A5535", "#6B4229"];

  // Le personnage d'origine du jeu
  const PAR_DEFAUT = { chapeau: "explorateur", couleurChapeau: "olive", couleurSac: "terracotta", peau: 1, accessoire: "aucun" };
  const OPTIONS = {
    chapeau: CHAPEAUX,
    couleurChapeau: Object.keys(COULEURS),
    couleurSac: Object.keys(COULEURS),
    peau: PEAUX.map((couleur, i) => i),
    accessoire: ACCESSOIRES
  };


  /* ---------- 2. LA SAUVEGARDE (localStorage) ---------- */

  const CLE = "carnet-saveurs-explorateur";
  const choix = { ...PAR_DEFAUT };
  try {
    const sauvegarde = JSON.parse(localStorage.getItem(CLE)) || {};
    // On ne reprend que les valeurs qui existent toujours
    Object.keys(OPTIONS).forEach((cle) => {
      if (OPTIONS[cle].includes(sauvegarde[cle])) choix[cle] = sauvegarde[cle];
    });
  } catch (erreur) {
    // rien de sauvegardé (ou navigation privée) : le personnage d'origine
  }

  function changer(cle, valeur) {
    if (!OPTIONS[cle] || !OPTIONS[cle].includes(valeur)) return;
    choix[cle] = valeur;
    try {
      localStorage.setItem(CLE, JSON.stringify(choix));
    } catch (erreur) {
      // pas grave : le choix ne sera simplement pas retenu
    }
    // Le jeu et le passeport redessinent le personnage
    document.dispatchEvent(new Event("explorateur-change"));
  }


  /* ---------- 3. LES COULEURS DU MOMENT ---------- */

  // Assombrit une couleur (0.8 = 80 % de sa lumière)
  function assombrir(couleur, force) {
    const n = parseInt(couleur.slice(1), 16);
    return `rgb(${[16, 8, 0].map((decalage) => Math.round(((n >> decalage) & 255) * force)).join(",")})`;
  }

  // Les lettres utilisées par les dessins du jeu (en plus de sa palette)
  function palette() {
    const chapeau = COULEURS[choix.couleurChapeau];
    return {
      H: chapeau,                                  // chapeau
      h: assombrir(chapeau, 0.72),                 // chapeau, côté ombre
      M: COULEURS[choix.couleurSac],               // sac à dos
      K: PEAUX[choix.peau],                        // peau
      Y: choix.peau >= 4 ? "#FFFDF6" : "#1E2A3A",  // œil (clair sur les peaux foncées)
      E: "#C2457A"                                 // écharpe
    };
  }


  /* ---------- 4. LE PETIT COUREUR DU JEU ---------- */

  // Les 3 rangées de pixels de chaque chapeau (12 pixels de large)
  const CHAPEAUX_JEU = {
    explorateur: ["....SSSS....", "...SHHHHS...", ".SSSSSSSSSS."],
    beret:       ["......S.....", "..SHHHHHHS..", "...hhhhhh..."],
    bob:         ["....SSSS....", "...HHHHHH...", "..hhhhhhhh.."],
    casquette:   ["....SSSS....", "...HHHHHH...", "...HHHHHHSSS"]
  };

  // Remplace quelques pixels d'une rangée
  function poser(lignes, y, x, pixels) {
    lignes[y] = lignes[y].slice(0, x) + pixels + lignes[y].slice(x + pixels.length);
  }

  // Le haut du corps, debout (10 rangées ; jeu.js ajoute les jambes)
  function debout() {
    const lignes = [
      ...CHAPEAUX_JEU[choix.chapeau],
      "....KKYK....",
      "....KKKK....",
      "..MMCCCC....",
      ".MMMCCCCKK..",
      ".MMMCCCC....",
      ".MMMBCCC....",
      "..MMSSSS...."
    ];
    if (choix.accessoire === "echarpe") { poser(lignes, 5, 4, "EEEE"); poser(lignes, 6, 6, "E"); }
    if (choix.accessoire === "lunettes") poser(lignes, 3, 5, "SbS");
    if (choix.accessoire === "appareil") { poser(lignes, 7, 6, "NNb"); poser(lignes, 8, 6, "NN"); }
    return lignes;
  }

  // Le personnage baissé (9 rangées, jambes comprises)
  function baisse() {
    const lignes = [
      ...CHAPEAUX_JEU[choix.chapeau].map((ligne) => `..${ligne}..`),
      "..MMMCCCCKKYK...",
      ".MMMMCCCCKKKK...",
      ".MMMBCCCCCKK....",
      "..MMSSSSSS......",
      "..SS.SS..SS.....",
      ".NN..NN...NN...."
    ];
    if (choix.accessoire === "echarpe") { poser(lignes, 3, 8, "E"); poser(lignes, 4, 8, "E"); }
    if (choix.accessoire === "lunettes") poser(lignes, 3, 10, "SbS");
    if (choix.accessoire === "appareil") poser(lignes, 5, 7, "NNb");
    return lignes;
  }


  /* ---------- 5. LE PORTRAIT DU PASSEPORT (20 × 25 pixels) ---------- */

  function dessinerPortrait(canvas) {
    canvas.width = 20;
    canvas.height = 25;
    const c = canvas.getContext("2d");
    const { H, h, M, K, Y, E } = palette();
    const S = "#4A3424";
    const N = "#1E2A3A";
    const CREME = "#F7F3EA";
    const ombrePeau = assombrir(PEAUX[choix.peau], 0.8);
    // Un rectangle de pixels : couleur, x, y, largeur, hauteur
    const r = (couleur, x, y, l = 1, ht = 1) => { c.fillStyle = couleur; c.fillRect(x, y, l, ht); };

    r("#CFE6F0", 0, 0, 20, 25);                                  // le fond : un ciel clair

    // Le sac à dos, derrière les épaules
    r(S, 2, 16, 16, 9);
    r(M, 3, 17, 14, 8);
    // Le corps et les bretelles du sac
    r(S, 4, 18, 12, 7);
    r(CREME, 5, 18, 10, 7);
    r(M, 6, 18, 2, 7);
    r(M, 12, 18, 2, 7);
    // Le cou et la tête
    r(ombrePeau, 8, 16, 4, 3);
    r(S, 6, 8, 8, 9);
    r(S, 5, 8, 10, 7);
    r(K, 6, 8, 8, 8);
    r(K, 5, 10, 1, 3);                                           // les oreilles
    r(K, 14, 10, 1, 3);
    r(S, 6, 8, 1, 2);                                            // quelques cheveux
    r(S, 13, 8, 1, 2);
    // Les yeux et le sourire
    r(Y, 8, 10, 1, 2);
    r(Y, 11, 10, 1, 2);
    r(ombrePeau, 8, 13);
    r(ombrePeau, 11, 13);
    r(choix.peau >= 4 ? "#E9A08A" : "#8A3B2A", 9, 14, 2, 1);

    // Le chapeau
    if (choix.chapeau === "explorateur") {
      r(S, 6, 1, 8, 5);
      r(H, 7, 2, 6, 4);
      r(h, 7, 5, 6, 1);                                          // le ruban
      r(S, 2, 6, 16, 3);
      r(H, 3, 7, 14, 1);                                         // le large bord
    } else if (choix.chapeau === "beret") {
      r(S, 10, 1, 1, 2);                                         // la petite tige
      r(S, 4, 3, 12, 5);
      r(S, 3, 4, 14, 3);
      r(H, 4, 4, 12, 3);
      r(H, 5, 3, 10, 1);
      r(h, 6, 7, 8, 1);
    } else if (choix.chapeau === "bob") {
      r(S, 5, 2, 10, 5);
      r(H, 6, 3, 8, 3);
      r(S, 3, 6, 14, 4);
      r(h, 5, 6, 10, 1);
      r(H, 4, 7, 12, 2);                                         // le bord souple qui descend
    } else {
      r(S, 5, 2, 10, 6);
      r(H, 6, 3, 8, 4);
      r(h, 9, 2, 2, 1);                                          // le petit bouton
      r(S, 11, 6, 9, 3);
      r(h, 6, 7, 13, 1);                                         // la visière, sur le côté
    }

    // L'accessoire
    if (choix.accessoire === "echarpe") {
      r(E, 6, 16, 8, 2);
      r(assombrir("#C2457A", 0.75), 6, 18, 8, 1);
      r(E, 11, 18, 2, 5);
    } else if (choix.accessoire === "lunettes") {
      const monture = "#B8452B";                                 // une monture rouge, pour bien voir les yeux
      r(monture, 6, 9, 4, 4);
      r(monture, 10, 9, 4, 4);
      r("#F2F8FA", 7, 10, 2, 2);
      r("#F2F8FA", 11, 10, 2, 2);
      r(N, 8, 10, 1, 2);
      r(N, 11, 10, 1, 2);
    } else if (choix.accessoire === "appareil") {
      r(S, 8, 18, 1, 2);                                         // la lanière
      r(S, 11, 18, 1, 2);
      r(N, 7, 20, 6, 4);
      r("#8EC5E0", 9, 21, 2, 2);                                 // l'objectif
      r("#E8B64A", 12, 20, 1, 1);                                // le flash
    }
  }

  window.Explorateur = { choix, OPTIONS, COULEURS, PEAUX, changer, palette, debout, baisse, dessinerPortrait };

})();
