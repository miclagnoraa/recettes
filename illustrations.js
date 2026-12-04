/* =========================================================
   illustrations.js — LES DESSINS DES PLATS
   Un croquis par recette, comme dans un carnet de voyage :
   un trait de plume sépia un peu tremblant + des taches d'aquarelle.

   ✎ RELIER un dessin à une recette : dans data/recettes.js, écrire
     illustration: "moussaka"   (le nom du dessin, plus bas, dans DESSINS)
   ✎ Sans illustration, un dessin générique s'affiche selon la catégorie.

   COMMENT DESSINER ? La feuille mesure 200 × 150.
   - forme(chemin, couleur) : un objet (trait + couleur), qui cache ce qui est derrière
   - trait(chemin)          : un détail à l'encre, sans couleur
   - tache(chemin, couleur) : de la couleur seule, sans trait
   On dessine du fond vers l'avant. Les chemins n'utilisent que M, L, Q, C et Z (majuscules).
   ========================================================= */

const Illustrations = (() => {

  /* ---------- 1. LA PLUME ET LE PINCEAU ---------- */

  const ENCRE = "#4A3424";
  const PAPIER = "#FFFBF2";

  let encre = [];       // les traits, dans l'ordre
  let lavis = [];       // les couleurs, dans l'ordre
  let epaisseur = 1;    // plus épais pour les petits dessins
  let graine = 1;

  // Un hasard toujours identique pour le même dessin (le croquis ne change pas à chaque visite)
  function alea() {
    graine = (graine * 16807) % 2147483647;
    return (graine - 1) / 2147483646;
  }
  const entre = (min, max) => min + alea() * (max - min);

  // La main tremble un peu : chaque point bouge légèrement
  const trembler = (chemin, force = 0.9) =>
    chemin.replace(/-?\d+(\.\d+)?/g, (n) => (Number(n) + (alea() - 0.5) * force).toFixed(1));

  function forme(chemin, couleur, trait = 1.3) {
    const d = trembler(chemin);
    encre.push(`<path d="${d}" fill="${PAPIER}" stroke-width="${(trait * epaisseur).toFixed(1)}"/>`);
    // Un deuxième passage de plume, très léger
    if (epaisseur === 1) encre.push(`<path d="${trembler(d, 1.6)}" fill="none" stroke-width="0.6" opacity="0.45"/>`);
    // La couleur est plus foncée au bord, comme l'aquarelle qui sèche
    lavis.push(`<path d="${d}" fill="${couleur}" stroke="#3B2718" stroke-opacity="0.13" stroke-width="3"/>`);
  }
  function trait(chemin, largeur = 1.1, opacite = 1) {
    encre.push(`<path d="${trembler(chemin)}" fill="none" stroke-width="${(largeur * epaisseur).toFixed(1)}" opacity="${opacite}"/>`);
  }
  function tache(chemin, couleur, opacite = 1) {
    lavis.push(`<path d="${trembler(chemin)}" fill="${couleur}" fill-opacity="${opacite}"/>`);
  }


  /* ---------- 2. LES FORMES DE BASE ---------- */

  // Un rond (ou un ovale) tracé à main levée
  function rond(x, y, rx, ry = rx, angle = 0) {
    const n = 10;
    const depart = alea() * 6;
    const a = (angle * Math.PI) / 180;
    const points = Array.from({ length: n }, (_, i) => {
      const t = depart + (i / n) * Math.PI * 2;
      const r = 1 + (alea() - 0.5) * 0.045;
      const px = Math.cos(t) * rx * r;
      const py = Math.sin(t) * ry * r;
      return [x + px * Math.cos(a) - py * Math.sin(a), y + px * Math.sin(a) + py * Math.cos(a)];
    });
    const p = (i) => points[(i + n) % n];
    const f = (v) => v.toFixed(1);
    let d = `M${f(p(0)[0])} ${f(p(0)[1])}`;
    for (let i = 0; i < n; i++) {
      const c1 = [0, 1].map((k) => p(i)[k] + (p(i + 1)[k] - p(i - 1)[k]) / 6);
      const c2 = [0, 1].map((k) => p(i + 1)[k] - (p(i + 2)[k] - p(i)[k]) / 6);
      d += ` C${c1.map(f).join(" ")} ${c2.map(f).join(" ")} ${p(i + 1).map(f).join(" ")}`;
    }
    return `${d} Z`;
  }

  // Pose un petit modèle (dessiné autour de 0,0) à un endroit, tourné et agrandi
  function poser(chemin, x, y, angle = 0, taille = 1) {
    const a = (angle * Math.PI) / 180;
    return chemin.replace(/(-?\d+(?:\.\d+)?)[ ,]+(-?\d+(?:\.\d+)?)/g, (_, px, py) => {
      const u = px * taille;
      const v = py * taille;
      return `${(x + u * Math.cos(a) - v * Math.sin(a)).toFixed(1)} ${(y + u * Math.sin(a) + v * Math.cos(a)).toFixed(1)}`;
    });
  }

  // Éparpille des choses dans un ovale, sans qu'elles se montent dessus ; celles du fond d'abord
  function semer(x, y, rx, ry, nombre, dessiner, ecart = 8) {
    const points = [];
    for (let essai = 0; essai < nombre * 30 && points.length < nombre; essai++) {
      const t = alea() * Math.PI * 2;
      const r = Math.sqrt(alea());
      const p = [x + Math.cos(t) * rx * r, y + Math.sin(t) * ry * r];
      if (points.every((q) => Math.hypot(p[0] - q[0], (p[1] - q[1]) * 1.8) > ecart)) points.push(p);
    }
    points.sort((a, b) => a[1] - b[1]).forEach((p, i) => dessiner(p[0], p[1], i));
  }


  /* ---------- 3. LA VAISSELLE ---------- */

  const ombre = (x, y, r) => tache(rond(x + 5, y, r, r * 0.2), "#B9A88A", 0.5);

  function assiette(x = 100, y = 98, r = 80, couleur = "#F1E9D8") {
    ombre(x, y + r * 0.22, r);
    forme(rond(x, y, r, r * 0.38), couleur);
    trait(rond(x, y - 1, r * 0.76, r * 0.27), 0.8, 0.6);
  }

  function bol(x, y, r, h, couleur, contenu) {
    ombre(x, y + h + 3, r * 0.8);
    forme(`M${x - r} ${y} C${x - r + 2} ${y + h * 0.6} ${x - r * 0.6} ${y + h} ${x - r * 0.35} ${y + h} L${x + r * 0.35} ${y + h} C${x + r * 0.6} ${y + h} ${x + r - 2} ${y + h * 0.6} ${x + r} ${y} Z`, couleur);
    trait(`M${x - r * 0.7} ${y + h * 0.5} Q${x - r * 0.6} ${y + h * 0.75} ${x - r * 0.42} ${y + h * 0.88}`, 0.8, 0.5);
    forme(rond(x, y, r, r * 0.3), couleur);
    forme(rond(x, y + 1, r * 0.88, r * 0.24), contenu, 1);
  }

  // Une marmite : bords droits et deux anses
  function marmite(x, y, r, h, couleur, contenu) {
    ombre(x, y + h + 4, r);
    [-1, 1].forEach((s) => {
      forme(`M${x + s * (r - 3)} ${y + 8} C${x + s * (r + 17)} ${y + 4} ${x + s * (r + 17)} ${y + 24} ${x + s * (r - 4)} ${y + 22} L${x + s * (r - 4)} ${y + 17} C${x + s * (r + 8)} ${y + 18} ${x + s * (r + 8)} ${y + 11} ${x + s * (r - 3)} ${y + 13} Z`, couleur);
    });
    forme(`M${x - r} ${y} C${x - r - 2} ${y + h * 0.5} ${x - r + 2} ${y + h * 0.8} ${x - r * 0.8} ${y + h} Q${x} ${y + h + r * 0.16} ${x + r * 0.8} ${y + h} C${x + r - 2} ${y + h * 0.8} ${x + r + 2} ${y + h * 0.5} ${x + r} ${y} Z`, couleur);
    forme(rond(x, y, r, r * 0.3), couleur);
    forme(rond(x, y + 1, r * 0.89, r * 0.24), contenu, 1);
  }

  // Un plat à four rond en terre, peu profond
  function platRond(x, y, r, couleur, contenu) {
    ombre(x, y + r * 0.42, r);
    forme(`M${x - r} ${y} C${x - r} ${y + r * 0.3} ${x - r * 0.7} ${y + r * 0.5} ${x} ${y + r * 0.52} C${x + r * 0.7} ${y + r * 0.5} ${x + r} ${y + r * 0.3} ${x + r} ${y} Z`, couleur);
    forme(rond(x, y, r, r * 0.36), couleur);
    forme(rond(x, y, r * 0.9, r * 0.3), contenu, 1);
  }

  function vapeur(x, y, ecart = 14) {
    [-1, 0, 1].forEach((i) => {
      const u = x + i * ecart;
      const v = y - (i === 0 ? 5 : 0);
      trait(`M${u} ${v} C${u - 6} ${v - 6} ${u + 6} ${v - 11} ${u} ${v - 17} C${u - 5} ${v - 22} ${u + 4} ${v - 26} ${u + 1} ${v - 30}`, 1, 0.5);
    });
  }

  function cuillere(x, y, angle, couleur = "#B98552", taille = 1) {
    forme(poser("M0 -2 L46 -3 Q49 0 46 3 L0 2 Z", x, y, angle, taille), couleur);
    forme(poser("M2 0 C2 -8 -10 -10 -18 -6 C-25 -2 -25 3 -18 6 C-10 10 2 8 2 0 Z", x, y, angle, taille), couleur);
  }

  function baguettes(x, y, angle) {
    [0, 6].forEach((e) => forme(poser(`M-48 ${e} L48 ${e - 4} L48 ${e - 1} L-48 ${e + 2} Z`, x, y, angle), "#A8603A", 1));
  }


  /* ---------- 4. LES INGRÉDIENTS ---------- */

  function feuille(x, y, angle, taille = 1, couleur = "#7A8B4A") {
    forme(poser("M0 0 C4 -7 13 -8 20 0 C13 7 4 7 0 0 Z", x, y, angle, taille), couleur, 1);
    trait(poser("M0 0 Q9 -1 16 0", x, y, angle, taille), 0.7, 0.8);
  }
  // Trois petites feuilles ensemble : persil, coriandre…
  function brin(x, y, taille = 0.5, couleur = "#7A8B4A") {
    [-150, -90, -30].forEach((a) => feuille(x, y, a, taille, couleur));
  }
  function amande(x, y, angle, taille = 1) {
    forme(poser("M0 0 C3 -6 11 -6 16 0 C11 6 3 6 0 0 Z", x, y, angle, taille), "#C98F55", 1);
    trait(poser("M3 0 L13 0 M4 2 L11 2", x, y, angle, taille), 0.5, 0.6);
  }
  const grain = (x, y, r, couleur) => forme(rond(x, y, r, r * 0.8), couleur, 0.8);

  // Un morceau en forme de dé (viande, légume, fromage…)
  function cube(x, y, t, couleur) {
    forme(`M${x - t} ${y - t * 0.4} L${x} ${y - t * 0.85} L${x + t} ${y - t * 0.4} L${x + t} ${y + t * 0.5} L${x} ${y + t} L${x - t} ${y + t * 0.5} Z`, couleur, 1.1);
    trait(`M${x - t} ${y - t * 0.4} L${x} ${y + t * 0.05} L${x + t} ${y - t * 0.4} M${x} ${y + t * 0.05} L${x} ${y + t}`, 0.8, 0.8);
    tache(`M${x} ${y + t * 0.05} L${x + t} ${y - t * 0.4} L${x + t} ${y + t * 0.5} L${x} ${y + t} Z`, "#3B2718", 0.16);
  }
  // Une rondelle de citron (ou d'orange)
  function rondelle(x, y, r, ecrase = 0.6, couleur = "#F0CF5A") {
    forme(rond(x, y, r, r * ecrase), couleur);
    trait(rond(x, y, r * 0.78, r * ecrase * 0.78), 0.7);
    [0, 60, 120].forEach((a) => {
      const u = Math.cos((a * Math.PI) / 180) * r * 0.74;
      const v = Math.sin((a * Math.PI) / 180) * r * ecrase * 0.74;
      trait(`M${x - u} ${y - v} L${x + u} ${y + v}`, 0.6);
    });
  }
  function demiOeuf(x, y, angle = 0, taille = 1) {
    forme(poser("M-13 0 C-13 -8 -4 -9 3 -8 C11 -7 14 -3 14 0 C14 5 8 8 1 8 C-6 8 -13 6 -13 0 Z", x, y, angle, taille), "#FFFDF6");
    forme(rond(x, y, 6 * taille, 4.4 * taille), "#EDB13C", 0.9);
  }
  // Une galette ou un disque épais
  function disque(x, y, r, haut, couleur, ecrase = 0.34) {
    forme(`M${x - r} ${y} L${x - r} ${y + haut} C${x - r * 0.8} ${y + haut + r * ecrase * 1.25} ${x + r * 0.8} ${y + haut + r * ecrase * 1.25} ${x + r} ${y + haut} L${x + r} ${y} Z`, couleur);
    forme(rond(x, y, r, r * ecrase), couleur);
  }
  function aubergine(x, y, angle, taille = 1) {
    forme(poser("M0 0 C-2 -9 8 -11 20 -11 C36 -12 46 -6 46 1 C46 9 34 12 20 10 C9 9 1 8 0 0 Z", x, y, angle, taille), "#6E4468");
    forme(poser("M4 -8 C-3 -8 -8 -4 -14 -3 L-14 1 C-8 2 -3 7 4 7 C8 3 5 1 8 0 C5 -2 8 -4 4 -8 Z", x, y, angle, taille), "#7A8B4A", 1);
    trait(poser("M16 -7 Q28 -9 37 -5", x, y, angle, taille), 0.8, 0.6);
  }
  // Un poisson entier
  function poisson(x, y, angle, taille, couleur) {
    forme(poser("M-34 0 C-22 -15 6 -16 22 -3 L36 -12 Q33 0 37 11 L22 4 C6 15 -22 13 -34 0 Z", x, y, angle, taille), couleur);
    trait(poser("M-20 -9 Q-14 0 -20 8 M-8 -5 Q-5 -1 -8 3 M0 -6 Q3 -1 0 4 M8 -5 Q11 -1 8 3 M-6 -12 Q0 -19 9 -10", x, y, angle, taille), 0.8);
    trait(poser("M-27 -3 L-26 -2", x, y, angle, taille), 2.4);
  }


  /* ---------- 5. ★ LES DESSINS, UN PAR RECETTE ---------- */

  const DESSINS = {

    // Une belle part avec ses couches : aubergine, viande, béchamel dorée
    "moussaka"() {
      assiette(100, 102, 82);
      aubergine(22, 92, -12, 0.75);
      let y = 60;
      [[13, "#F0D08A"], [8, "#75506B"], [12, "#B5573A"], [8, "#75506B"]].forEach(([haut, couleur]) => {
        forme(`M70 ${y} L104 ${y + 16} L154 ${y + 2} L154 ${y + 2 + haut} L104 ${y + 16 + haut} L70 ${y + haut} Z`, couleur);
        y += haut;
      });
      trait("M104 76 L104 117", 0.9);
      forme("M70 60 C82 54 108 45 118 44 C130 48 144 55 154 62 C138 68 118 73 104 76 C92 71 80 66 70 60 Z", "#EDB850");
      tache(rond(106, 58, 13, 5), "#C07A30", 0.7);
      tache(rond(130, 62, 8, 3.5), "#C07A30", 0.6);
      tache(rond(92, 64, 6, 3), "#C07A30", 0.6);
      brin(158, 112, 0.6);
      vapeur(114, 38);
    },

    // Des rigatoni à la tomate, aubergines, basilic et ricotta râpée
    "pasta-alla-norma"() {
      assiette(100, 100, 84);
      forme(rond(100, 92, 58, 22), "#CF5B38");
      const tube = (x, y, angle) => {
        forme(poser("M-13 -6 L12 -6 C16 -4 16 4 12 6 L-13 6 C-17 4 -17 -4 -13 -6 Z", x, y, angle), alea() > 0.4 ? "#EBC374" : "#E29A5C");
        trait(poser("M-11 -2 L10 -2 M-11 2 L10 2", x, y, angle), 0.5, 0.6);
        forme(rond(x + 12 * Math.cos((angle * Math.PI) / 180), y + 12 * Math.sin((angle * Math.PI) / 180), 3.6, 5.4, angle), "#9A5630", 0.9);
      };
      semer(100, 84, 46, 17, 15, (x, y) => tube(x, y, entre(-60, 60)), 17);
      tube(96, 66, 12);
      tube(112, 72, -24);
      [[70, 80, 10], [126, 88, -14], [94, 96, 20]].forEach(([x, y, a]) => {
        forme(rond(x, y, 12, 7.5, a), "#75506B");
        forme(rond(x, y - 1, 9.5, 5.4, a), "#E3CC9A", 0.8);
        trait(poser("M-4 -2 L-3 -2 M2 -3 L3 -3 M4 1 L5 1 M-2 1 L-1 1", x, y - 1, a), 1.1, 0.7);
      });
      semer(100, 80, 40, 15, 16, (x, y) => forme(poser("M-4 0 Q0 -3 4 0 Q0 1 -4 0 Z", x, y, entre(0, 180)), "#FFFDF6", 0.7), 8);
      feuille(98, 64, -150, 0.9);
      feuille(100, 63, -35, 1);
      feuille(99, 64, -90, 0.7);
    },

    // Une pile de galettes aux amandes et au sésame, une autre appuyée contre
    "tortas-de-algarrobo"() {
      ombre(96, 122, 78);
      [[84, 104, 54], [88, 91, 53], [82, 78, 54]].forEach(([x, y, r], i) => disque(x, y, r, 7, ["#D9A04E", "#E2AE5C", "#E8B961"][i]));
      [[58, 78, 10], [84, 70, 40], [106, 80, -20], [78, 87, 160], [102, 70, 15]].forEach(([x, y, a]) => amande(x, y, a, 0.95));
      semer(82, 78, 46, 13, 16, (x, y) => trait(`M${x} ${y} L${x + 2} ${y + 0.8}`, 1.3), 7);
      forme(rond(152, 92, 24, 31, 14), "#C98F45");
      forme(rond(148, 91, 23, 30, 14), "#E8B961");
      [[140, 78, 60], [152, 88, -30], [138, 98, 20], [152, 108, 130]].forEach(([x, y, a]) => amande(x, y, a, 0.85));
      semer(147, 92, 16, 22, 9, (x, y) => trait(`M${x} ${y} L${x + 1.5} ${y + 1.5}`, 1.2), 8);
    },

    // Deux pancakes ronds qui tiennent une pâte de haricots rouges
    "dorayaki"() {
      assiette(100, 108, 80, "#DCE6E4");
      const gateau = (x, y, k) => {
        forme(poser("M-46 6 C-44 22 -22 26 0 26 C22 26 44 22 46 6 Z", x, y, 0, k), "#E5BC72");
        tache(poser("M-40 15 C-30 26 30 26 40 15 C30 23 -30 23 -40 15 Z", x, y, 0, k), "#8A4E26");
        forme(poser("M-45 4 C-30 12 30 12 45 4 C47 9 42 13 36 12 C20 17 -20 17 -36 12 C-42 13 -47 9 -45 4 Z", x, y, 0, k), "#7A2F35");
        forme(poser("M-47 4 C-46 -16 -22 -23 0 -23 C22 -23 46 -16 47 4 C30 11 -30 11 -47 4 Z", x, y, 0, k), "#E5BC72");
        tache(poser("M-40 -3 C-36 -16 -18 -20 0 -20 C18 -20 36 -16 40 -3 C24 2 -24 2 -40 -3 Z", x, y, 0, k), "#A9622F");
        trait(poser("M-40 -3 C-24 2 24 2 40 -3", x, y, 0, k), 0.7, 0.5);
      };
      gateau(72, 82, 0.95);
      gateau(124, 100, 1);
      [[40, 118], [49, 122], [46, 114]].forEach(([x, y]) => grain(x, y, 4, "#7A2F35"));
    },

    // Des brioches avec leur crème au milieu et leur couronne de coco
    "skoleboller"() {
      assiette(100, 106, 86);
      const brioche = (x, y, r) => {
        // Le petit pain bien rond et doré
        forme(`M${x - r} ${y + r * 0.3} C${x - r - 2} ${y - r * 0.5} ${x - r * 0.5} ${y - r * 0.72} ${x} ${y - r * 0.72} C${x + r * 0.5} ${y - r * 0.72} ${x + r + 2} ${y - r * 0.5} ${x + r} ${y + r * 0.3} C${x + r * 0.9} ${y + r * 0.8} ${x - r * 0.9} ${y + r * 0.8} ${x - r} ${y + r * 0.3} Z`, "#D2914A");
        // Le glaçage qui coule un peu, couvert de noix de coco
        const g = (u, v) => `${x + u * r} ${y + v * r}`;
        forme(`M${g(-0.78, -0.08)} C${g(-0.7, -0.55)} ${g(0.7, -0.55)} ${g(0.78, -0.08)} C${g(0.8, 0.2)} ${g(0.58, 0.14)} ${g(0.5, 0.24)} C${g(0.4, 0.42)} ${g(0.2, 0.22)} ${g(0.02, 0.32)} C${g(-0.15, 0.44)} ${g(-0.3, 0.22)} ${g(-0.45, 0.28)} C${g(-0.65, 0.3)} ${g(-0.8, 0.14)} ${g(-0.78, -0.08)} Z`, "#FBF3E2", 1);
        semer(x, y - r * 0.08, r * 0.66, r * 0.3, 24, (u, v) => trait(poser("M-2 0 Q0 -1 2 0", u, v, entre(0, 180)), 0.8, 0.6), 5);
        // La crème pâtissière au centre
        forme(rond(x, y - r * 0.1, r * 0.5, r * 0.23), "#E8B64A", 1);
        tache(rond(x + r * 0.12, y - r * 0.06, r * 0.26, r * 0.1), "#C98233", 0.6);
        trait(`M${g(-0.2, -0.14)} Q${g(0, -0.24)} ${g(0.2, -0.12)}`, 0.7, 0.6);
      };
      brioche(104, 62, 29);
      brioche(60, 88, 33);
      brioche(138, 92, 34);
    },

    // La viande en sauce sur un nid de purée d'aubergines
    "hunkar-begendi"() {
      assiette(100, 102, 86);
      forme("M34 94 C34 80 52 74 66 75 C78 66 122 66 134 75 C150 74 166 82 166 94 C164 108 138 116 100 116 C62 116 36 108 34 94 Z", "#EBD9A6");
      trait("M42 94 Q48 84 62 83 M54 106 Q78 113 104 111 M158 94 Q152 84 140 83 M122 109 Q146 106 154 99", 0.8, 0.6);
      forme(rond(100, 88, 43, 15), "#C9502F");
      semer(100, 80, 33, 10, 9, (x, y) => cube(x, y, 9, alea() > 0.5 ? "#96522F" : "#A9603A"), 16);
      cube(98, 70, 9, "#A9603A");
      brin(100, 66, 0.55);
      aubergine(22, 122, -8, 0.7);
      vapeur(106, 48);
    },

    // Le blé fondant, son filet de beurre rouge et la cuillère en bois
    "keskek"() {
      cuillere(140, 66, -38, "#B98552", 1.1);
      bol(96, 76, 66, 46, "#C47A48", "#EDD9A8");
      trait("M34 88 Q96 110 158 88", 0.8, 0.6);
      trait("M38 94 Q96 116 154 94", 0.8, 0.6);
      tache("M60 74 C70 66 100 66 112 72 C124 78 104 86 88 82 C76 79 86 73 98 75 C90 70 70 72 66 78 Z", "#D0482A");
      trait("M60 76 C70 67 100 66 114 73 C124 80 102 86 88 82 C78 78 88 73 98 76", 0.9, 0.7);
      semer(96, 77, 50, 12, 18, (x, y) => forme(poser("M-3 0 Q0 -3 3 0 Q0 3 -3 0 Z", x, y, entre(0, 180)), "#D8B468", 0.7), 10);
      vapeur(86, 48);
    },

    // Des croquettes pointues, dont une ouverte sur sa farce, et du citron
    "icli-kofte"() {
      assiette(100, 102, 84);
      brin(44, 92, 0.8);
      const croquette = (x, y, angle) => {
        forme(poser("M-32 0 C-22 -14 -8 -15 0 -15 C8 -15 22 -14 32 0 C22 14 8 15 0 15 C-8 15 -22 14 -32 0 Z", x, y, angle), "#C07A3A");
        tache(poser("M-18 -8 C-8 -12 8 -12 18 -8 C8 -7 -8 -7 -18 -8 Z", x, y, angle), "#E5AE68");
        trait(poser("M-12 6 L-9 7 M2 8 L5 8 M12 4 L14 3 M-4 -3 L-2 -3", x, y, angle), 0.9, 0.7);
      };
      croquette(84, 70, -14);
      croquette(128, 78, 16);
      croquette(72, 98, 8);
      forme("M96 104 C98 90 112 86 122 88 C134 92 142 100 146 106 C136 116 118 120 106 118 C100 116 96 110 96 104 Z", "#C07A3A");
      forme(rond(106, 104, 10, 13, 10), "#E0B06A", 1);
      forme(rond(106, 104, 7, 9, 10), "#7E3F28", 0.9);
      [[104, 100], [108, 105], [104, 108]].forEach(([x, y]) => grain(x, y, 1.8, "#D8B070"));
      rondelle(156, 100, 13);
    },

    // Les feuilles de vigne roulées, empilées, avec une rondelle de citron
    "yaprak-sarma"() {
      assiette(100, 104, 86);
      const rouleau = (x, y, angle = -8) => {
        forme(poser("M-24 -8 C-10 -11 12 -11 24 -8 C28 -4 28 5 24 8 C12 10 -10 10 -24 8 C-28 4 -28 -4 -24 -8 Z", x, y, angle), alea() > 0.5 ? "#728443" : "#84944F");
        trait(poser("M-18 -8 Q-8 0 -14 8 M-4 -10 Q6 0 0 9 M-8 -2 L10 -5", x, y, angle), 0.7, 0.7);
        forme(poser("M22 -7 C28 -6 28 6 22 7 C17 5 17 -5 22 -7 Z", x, y, angle), "#A7AE68", 0.9);
        trait(poser("M22 -3 C25 -2 24 3 21 2", x, y, angle), 0.7);
      };
      [[54, 86], [102, 82], [148, 88], [66, 104], [116, 106]].forEach(([x, y]) => rouleau(x, y));
      [[76, 74], [126, 76], [90, 92]].forEach(([x, y]) => rouleau(x, y, -4));
      rouleau(102, 62, -10);
      rondelle(148, 108, 15);
      rondelle(100, 51, 12, 0.5);
    },

    // La soupe de légumes et, à côté, le mortier de pistou
    "soupe-au-pistou"() {
      forme("M172 70 L190 36 C194 30 200 34 197 40 L180 74 Z", "#B98552");
      bol(168, 78, 26, 34, "#CFC7B8", "#6F8F3C");
      bol(78, 78, 64, 44, "#E8D3A8", "#D98A45");
      semer(78, 79, 50, 12, 18, (x, y, i) => {
        if (i % 4 === 0) { forme(rond(x, y, 7, 4), "#E5792F", 0.9); trait(rond(x, y, 3, 1.6), 0.6); }
        else if (i % 4 === 1) forme(poser("M-5 0 C-5 -5 5 -5 5 0 C4 3 1 1 0 1 C-1 1 -4 3 -5 0 Z", x, y, entre(-30, 30)), "#F6ECD2", 0.9);
        else if (i % 4 === 2) forme(poser("M-8 -1.5 L8 -1.5 L8 1.5 L-8 1.5 Z", x, y, entre(-40, 40)), "#7F9A45", 0.9);
        else forme(poser("M-5 0 C-5 -5 5 -5 5 0 C4 3 1 1 0 1 C-1 1 -4 3 -5 0 Z", x, y, entre(-30, 30)), "#9C3B35", 0.9);
      }, 11);
      forme(rond(80, 77, 13, 6), "#6F8F3C");
      feuille(80, 75, -145, 0.9);
      feuille(81, 75, -40, 0.9);
      vapeur(78, 48);
    },

    // Le mortier d'aïoli au milieu de la morue, des œufs et des légumes
    "grand-aioli"() {
      assiette(100, 96, 94);
      forme("M34 84 C44 70 66 68 76 74 C80 82 74 92 60 96 C46 98 34 94 34 84 Z", "#F7F0E0");
      trait("M44 88 Q50 78 58 75 M54 92 Q62 82 70 78", 0.8, 0.7);
      [[126, 72, 8], [136, 78, 14], [130, 84, 4]].forEach(([x, y, a]) => forme(poser("M-14 -3 C0 -7 18 -3 28 1 C16 5 0 6 -14 4 Z", x, y, a), "#E5812F"));
      [0, 4, 8, 12].forEach((e) => forme(poser("M-20 0 Q0 -5 20 0 Q0 -1 -20 2 Z", 138, 98 + e, -14), "#7F9A45", 1));
      forme(rond(54, 106, 12, 8), "#E7C777");
      forme(rond(74, 114, 12, 8), "#E7C777");
      demiOeuf(106, 120, 4, 0.95);
      demiOeuf(34, 100, 8, 0.8);
      forme("M112 62 L136 28 C141 22 147 27 143 33 L122 66 Z", "#B98552");
      bol(100, 70, 31, 34, "#BFC9BE", "#F3CE5E");
      trait("M84 70 C92 64 112 66 112 71 C110 76 96 75 98 71", 0.8, 0.6);
    },

    // La marmite au safran, un poisson entier dedans et son croûton
    "bouillabaisse"() {
      marmite(96, 76, 66, 48, "#B65A36", "#E9A23B");
      forme(rond(58, 78, 11, 6), "#EBCB7C");
      forme(rond(134, 82, 11, 5), "#EBCB7C");
      poisson(92, 70, -8, 1.1, "#D67A5C");
      forme("M30 76 C48 92 142 92 158 78 C150 92 122 98 96 98 C66 98 40 90 30 76 Z", "#B65A36", 1);
      forme("M152 116 C152 102 186 98 192 108 C196 120 164 130 156 126 Z", "#DDA65A");
      forme("M158 115 C162 107 182 104 186 110 C186 117 166 122 160 121 Z", "#D9602F", 0.9);
      brin(120, 66, 0.45);
      vapeur(92, 42);
    }

    /* (la suite des dessins arrive ici) */
  };


  /* ---------- 6. LES DESSINS GÉNÉRIQUES ---------- */
  // Pour une recette qui n'a pas encore son illustration

  const GENERIQUES = {
    // Une entrée : un bol avec des feuilles
    "entrée"() {
      bol(100, 76, 60, 46, "#8EB7C9", "#A9B66A");
      semer(100, 74, 42, 10, 9, (x, y) => feuille(x, y, entre(-160, -20), 0.8), 14);
      [[80, 74], [112, 78], [126, 72]].forEach(([x, y]) => grain(x, y, 5, "#CF5B38"));
    },
    // Un plat : une assiette fumante
    "plat"() {
      assiette(100, 100, 84);
      forme("M54 92 C54 74 78 66 98 70 C120 62 146 74 146 92 C140 104 62 104 54 92 Z", "#E0A24A");
      trait("M70 88 Q78 78 90 78 M108 90 Q120 80 132 84", 0.8, 0.6);
      [[82, 78], [116, 78], [100, 88]].forEach(([x, y]) => brin(x, y, 0.45));
      vapeur(100, 54);
    },
    // Un dessert : une part de gâteau avec une cerise
    "dessert"() {
      assiette(100, 108, 82);
      [["#E9C27A", 66, 14], ["#C2457A", 80, 6], ["#E9C27A", 86, 14]].forEach(([couleur, y, haut]) =>
        forme(`M52 ${y} L142 ${y + 8} L142 ${y + 8 + haut} L52 ${y + haut} Z`, couleur));
      forme("M52 66 C74 56 108 50 132 50 C138 56 142 66 142 74 C112 72 80 70 52 66 Z", "#FFF7EA");
      forme(rond(118, 48, 8), "#C23B45");
      trait("M119 41 Q122 32 130 30", 1);
    }
  };


  /* ---------- 7. FABRIQUER LE DESSIN ---------- */

  const dejaFaits = {};

  // Le pinceau essayé sur la page avant de dessiner : un grand lavis pâle et quelques gouttes
  function fondAquarelle(petit) {
    if (petit) return [];
    const [a, b] = [["#8EC5E0", "#E8B64A"], ["#E8B64A", "#C8643B"], ["#8EC5E0", "#7A8B4A"]][graine % 3];
    const gouttes = Array.from({ length: 5 }, () =>
      `<path d="${rond(entre(8, 192), entre(10, 50), entre(1, 3))}" fill="${alea() > 0.5 ? a : b}" fill-opacity="0.45"/>`);
    return [
      `<path d="${rond(88, 62, 78, 44, -8)}" fill="${a}" fill-opacity="0.26"/>`,
      `<path d="${rond(142, 50, 42, 28, 12)}" fill="${b}" fill-opacity="0.2"/>`,
      ...gouttes
    ];
  }

  // Le dessin d'une recette (en SVG). petit = true → des traits plus épais, pour rester lisible.
  function dessiner(recette, petit = false) {
    const nom = DESSINS[recette.illustration] ? recette.illustration : `generique ${recette.categorie}`;
    const cle = `${nom} ${petit}`;
    if (dejaFaits[cle]) return dejaFaits[cle];

    graine = [...nom].reduce((total, lettre) => (total * 31 + lettre.charCodeAt(0)) % 2147483646, 7) + 1;
    encre = [];
    lavis = fondAquarelle(petit);
    epaisseur = petit ? 2.2 : 1;
    (DESSINS[nom] || GENERIQUES[recette.categorie] || GENERIQUES.plat)();

    // L'encre d'abord, puis la couleur par-dessus, comme une vraie aquarelle transparente
    dejaFaits[cle] = `<svg class="illustration" viewBox="0 0 200 150" aria-hidden="true">`
      + `<g stroke="${ENCRE}" stroke-linecap="round" stroke-linejoin="round">${encre.join("")}</g>`
      + `<g class="illustration__lavis" filter="url(#filtre-aquarelle)" transform="translate(-1.5 1.5)">${lavis.join("")}</g></svg>`;
    return dejaFaits[cle];
  }

  return { dessiner, noms: () => Object.keys(DESSINS) };

})();
