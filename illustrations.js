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
    },

    // Un bocal rempli de petits biscuits, et une demi-noix de coco
    "biji-ketapang"() {
      ombre(84, 130, 52);
      const biscuit = (x, y) => forme(poser("M-9 0 C-5 -5 4 -6 9 -2 C6 4 -4 6 -9 0 Z", x, y, entre(-50, 50)), alea() > 0.5 ? "#D99B45" : "#E5B15C", 1);
      forme("M46 44 C34 52 34 62 34 76 L35 118 C36 130 46 132 82 132 C118 132 130 130 131 118 L132 76 C132 62 132 52 120 44 Z", "#DCE9EA");
      semer(83, 92, 41, 33, 46, biscuit, 10.5);
      trait("M46 44 C34 52 34 62 34 76 L35 118 C36 130 46 132 82 132 C118 132 130 130 131 118 L132 76 C132 62 132 52 120 44", 1.3);
      trait("M42 66 L42 104", 1.6, 0.5);
      forme("M44 34 L122 34 L121 46 L45 46 Z", "#B98552");
      forme(rond(83, 33, 39, 8), "#CB9A66");
      forme(rond(164, 112, 24, 17), "#7E5636");
      forme(rond(163, 109, 20, 12), "#FFFDF6");
      forme(rond(163, 110, 13, 7), "#E9E1D0", 0.8);
      [[138, 130], [154, 138], [120, 138]].forEach(([x, y]) => biscuit(x, y));
    },

    // La bouillie dorée de Manado : potiron, maïs, épinards et piment
    "tinutuan"() {
      bol(96, 78, 70, 48, "#8EB7C9", "#F0C65C");
      semer(96, 79, 54, 13, 17, (x, y, i) => {
        if (i % 4 === 0) cube(x, y, 6, "#E58A35");
        else if (i % 4 === 1) feuille(x - 6, y, entre(-40, 30), 0.85, "#5F7F3A");
        else [[-3, 0], [2, -2], [3, 2]].forEach(([u, v]) => grain(x + u, y + v, 2.4, "#F6D94E"));
      }, 12);
      feuille(98, 76, -150, 1.1, "#5F7F3A");
      feuille(98, 76, -60, 1.1, "#6F8F3C");
      forme("M160 124 C170 112 184 108 194 110 C188 118 176 128 164 130 C160 130 158 127 160 124 Z", "#C8342B");
      forme("M163 130 C158 132 153 131 150 134 L152 136 C157 134 161 135 165 131 Z", "#7A8B4A", 1);
      vapeur(96, 46);
    },

    // Les pois et le porc en sauce, contre une montagne de riz blanc
    "voanjobory-sy-henakisoa"() {
      assiette(100, 102, 88);
      forme("M34 94 C36 60 60 44 74 46 C92 46 108 70 110 96 C92 106 50 106 34 94 Z", "#FFFDF4");
      semer(72, 78, 28, 22, 34, (x, y) => trait(poser("M-2 0 Q0 -1 2 0", x, y, entre(0, 180)), 0.8, 0.55), 7);
      forme("M92 88 C100 74 148 72 162 88 C168 104 146 116 120 115 C100 114 86 102 92 88 Z", "#A9532F");
      semer(126, 92, 30, 13, 22, (x, y, i) => {
        if (i % 4 === 0) cube(x, y, 8, "#C98A66");
        else { grain(x, y, 4.6, i % 2 ? "#B98552" : "#8F5A3A"); trait(`M${x - 1} ${y - 1} L${x + 1} ${y - 1}`, 1, 0.7); }
      }, 11);
      brin(72, 46, 0.5);
      vapeur(124, 62);
    },

    // Le poulet posé sur les galettes déchirées et les lentilles
    "rfissa"() {
      platRond(100, 92, 88, "#4F7FA3", "#E8C98E");
      trait("M18 108 Q60 134 100 134 Q140 134 182 108", 0.9, 0.6);
      semer(100, 93, 66, 19, 17, (x, y) => {
        forme(poser("M-13 -2 C-8 -8 2 -5 12 -6 C14 0 8 3 10 6 C2 5 -6 8 -12 5 Z", x, y, entre(-40, 40)), alea() > 0.5 ? "#EBCF95" : "#DDB874", 1);
      }, 15);
      semer(100, 95, 64, 18, 44, (x, y) => grain(x, y, 2.2, alea() > 0.5 ? "#7C6A3A" : "#94793F"), 7);
      const pilon = (x, y, angle, k = 1) => {
        forme(poser("M22 -4 L40 -3 C43 -9 50 -5 46 0 C50 5 43 9 40 3 L22 4 Z", x, y, angle, k), "#F7F0E0");
        forme(poser("M-24 0 C-26 -18 2 -22 16 -9 C22 -5 26 -5 28 -4 L28 4 C24 5 20 6 15 10 C2 19 -23 15 -24 0 Z", x, y, angle, k), "#C9823A");
        tache(poser("M-18 -6 C-12 -15 4 -15 12 -8 C4 -8 -10 -8 -18 -6 Z", x, y, angle, k), "#EBB565");
        trait(poser("M-14 5 Q-4 11 8 6", x, y, angle, k), 0.8, 0.6);
      };
      pilon(88, 78, -162);
      pilon(112, 74, -24);
      pilon(100, 88, 8, 1.05);
      brin(92, 62, 0.55);
      vapeur(100, 46);
    },

    // La salade de lentilles et son rouleau d'injera
    "azifa"() {
      bol(82, 78, 62, 44, "#B65A36", "#8C8A45");
      semer(82, 77, 50, 13, 62, (x, y) => grain(x, y, 2.6, alea() > 0.5 ? "#8C8A45" : "#A59A52"), 6);
      semer(82, 75, 40, 10, 11, (x, y, i) => {
        if (i % 3 === 0) cube(x, y, 5, "#D2452F");
        else if (i % 3 === 1) trait(poser("M-6 2 C-4 -4 4 -4 6 2", x, y, entre(-30, 30)), 2, 0.9);
        else forme(rond(x, y, 4, 2.6), "#6F8F3C", 0.9);
      }, 12);
      const injera = (x, y, angle) => {
        forme(poser("M-34 -11 C-12 -14 14 -14 34 -11 C39 -5 39 6 34 11 C14 14 -12 14 -34 11 C-38 5 -38 -6 -34 -11 Z", x, y, angle), "#C9A88A");
        forme(poser("M32 -10 C40 -8 40 9 32 11 C25 8 25 -8 32 -10 Z", x, y, angle), "#DEC5A8", 1);
        trait(poser("M33 -6 C37 -4 36 5 32 5 C29 3 31 -2 33 -1", x, y, angle), 0.8);
        for (let i = 0; i < 24; i++) trait(poser("M0 0 L0.8 0.4", x + entre(-26, 20), y + entre(-7, 7) - entre(0, 1), angle), 1.3, 0.6);
      };
      injera(146, 112, -10);
      injera(150, 130, -6);
      rondelle(34, 124, 12, 0.6, "#B7C85A");
    },

    // La crème au mil et aux raisins, un fruit de baobab ouvert, des arachides
    "ngalakh"() {
      forme("M124 92 C124 62 142 44 160 46 C182 50 192 74 188 96 C184 118 168 128 152 124 C134 120 124 108 124 92 Z", "#8C8A52");
      trait("M158 46 C158 38 162 32 168 28", 2.4);
      forme("M134 92 C134 70 146 56 159 57 C174 60 181 78 178 95 C174 111 164 117 153 114 C141 111 134 104 134 92 Z", "#E9DDC4", 1);
      semer(156, 86, 15, 22, 12, (x, y) => grain(x, y, 5.4, "#FFFBEF"), 10);
      cuillere(102, 74, -46, "#B98552", 0.9);
      bol(70, 84, 56, 40, "#C8643B", "#E9D2A6");
      semer(70, 84, 42, 10, 26, (x, y, i) => {
        if (i % 3 === 0) grain(x, y, 3.8, "#5B2F35");
        else trait(`M${x} ${y} L${x + 1.4} ${y + 0.6}`, 1.4, 0.55);
      }, 8);
      [[118, 132, -14], [142, 136, 12]].forEach(([x, y, a]) => {
        forme(poser("M-13 0 C-13 -8 -4 -8 0 -5 C5 -9 14 -7 14 0 C14 7 5 8 0 5 C-4 8 -13 7 -13 0 Z", x, y, a), "#D8AE6E");
        trait(poser("M-9 -2 L-5 -2 M-8 2 L-4 2 M4 -3 L9 -3 M5 2 L9 2", x, y, a), 0.7, 0.7);
      });
    },

    // La crème de fèves toute verte, couverte d'oignons frits, avec du pain plat
    "besara"() {
      forme(rond(154, 92, 36, 30, -16), "#D6A45C");
      forme(rond(151, 89, 35, 29, -16), "#E9C583");
      [[140, 80, 6], [158, 96, 5], [150, 74, 4], [164, 82, 4]].forEach(([x, y, r]) => tache(rond(x, y, r, r * 0.7), "#B0743A", 0.7));
      bol(80, 82, 64, 44, "#E3D6BC", "#93AC58");
      trait("M34 84 Q52 94 78 95 M104 94 Q122 91 128 84", 0.8, 0.5);
      semer(80, 79, 30, 8, 20, (x, y) => {
        forme(poser("M-10 3 C-7 -8 7 -8 10 3 C5 -3 -5 -3 -10 3 Z", x, y, entre(-60, 60)), "#A85E2A", 0.9);
      }, 7);
      brin(112, 80, 0.5);
      brin(48, 80, 0.5);
      trait("M30 98 L34 104 L40 100 L46 107 L52 102 L59 109 L66 103 L74 110 L82 104 L90 110 L98 103 L106 108 L112 101 L119 104 L125 97", 1, 0.6);
    },

    // Les tranches de pain au sirop, fromage, raisins et bâtons de cannelle
    "capirotada"() {
      platRond(94, 86, 82, "#B65A36", "#A5622F");
      const pain = (x, y, angle) => {
        forme(poser("M-19 8 C-26 -2 -18 -13 -6 -12 C0 -15 14 -15 19 -9 C25 -2 20 4 19 9 Z", x, y, angle), "#B9732F");
        forme(poser("M-15 5 C-20 -2 -14 -9 -5 -9 C0 -11 11 -11 15 -7 C19 -2 16 2 15 6 Z", x, y, angle), "#E8B866", 0.9);
      };
      [[48, 78, -10], [86, 70, 4], [126, 74, 10], [62, 94, 4], [100, 90, -6], [138, 90, 6], [88, 104, 2]].forEach(([x, y, a]) => pain(x, y, a));
      semer(94, 85, 58, 18, 30, (x, y, i) => {
        if (i % 3 === 0) forme(poser("M-5 1 C-4 -4 3 -5 5 -1 C5 3 -3 5 -5 1 Z", x, y, entre(0, 90)), "#FFFDF4", 0.9);
        else if (i % 3 === 1) grain(x, y, 3, "#5B2F35");
        else grain(x, y, 3.2, "#D49A55");
      }, 10);
      [[160, 126, -12], [152, 135, -6]].forEach(([x, y, a]) => {
        forme(poser("M-28 -4 L28 -4 C31 -2 31 3 28 4 L-28 4 C-31 2 -31 -2 -28 -4 Z", x, y, a), "#9A5A32");
        trait(poser("M-26 -1 L26 -1", x, y, a), 0.8, 0.7);
      });
    },

    // Le ragoût de courge, ses dés de fromage, et une petite courge
    "locro-de-zapallo"() {
      // La courge : des côtes rondes, les bords d'abord
      ombre(144, 124, 36);
      [[112, 15], [176, 15], [126, 17], [162, 17], [144, 18]].forEach(([x, r]) => forme(rond(x, 94, r, 30), "#EC9138"));
      trait("M138 72 Q134 94 139 116", 0.8, 0.5);
      forme("M138 68 C140 60 136 54 142 48 L151 51 C147 57 149 62 151 68 Q144 72 138 68 Z", "#6F8A45");
      bol(76, 78, 64, 46, "#D9C39A", "#EE9B38");
      semer(76, 78, 50, 12, 22, (x, y, i) => {
        if (i % 4 === 0) cube(x, y, 6.5, "#FFFBEF");
        else if (i % 4 === 1) grain(x, y, 3.8, "#7F9A45");
        else if (i % 4 === 2) grain(x, y, 3.2, "#F8DB57");
        else cube(x, y, 5, "#E9C777");
      }, 11);
      brin(78, 72, 0.55);
      vapeur(76, 48);
    },

    // La marmite fermée par un joint de pâte, et des bananes
    "barreado"() {
      marmite(84, 74, 62, 54, "#8F5334", "#6B3A24");
      forme("M20 72 C20 62 34 58 84 58 C134 58 148 62 148 72 C150 82 142 80 136 84 C124 88 112 86 100 91 C86 94 72 88 60 89 C46 88 36 86 30 82 C22 82 18 80 20 72 Z", "#F3E3C0");
      trait("M34 77 L38 83 M58 82 L60 88 M84 84 L84 91 M110 82 L109 88 M132 77 L129 84", 0.8, 0.6);
      forme("M30 72 C34 46 62 38 84 38 C106 38 134 46 138 72 C120 82 48 82 30 72 Z", "#A5623C");
      trait("M46 62 Q56 48 76 45", 0.9, 0.6);
      forme("M74 38 C70 28 98 28 94 38 C92 42 76 42 74 38 Z", "#8F5334");
      trait("M152 60 C158 54 150 48 156 42 M162 68 C169 62 161 56 168 49", 1, 0.5);
      [0, 1].forEach((i) => forme(poser("M-32 -8 C-22 10 14 14 32 -6 L36 -8 C35 -2 33 4 28 9 C10 25 -24 18 -35 -5 Z", 150 - i * 6, 116 + i * 10, -6 + i * 8), i ? "#F3CB45" : "#E8B93B"));
    },

    // Le gâteau au sirop, une part enlevée, et le petit pot de sirop d'érable
    "pouding-chomeur"() {
      platRond(82, 88, 72, "#F1E9D8", "#A85F22");
      forme("M20 86 C26 72 54 68 82 68 C112 68 140 74 144 86 C138 96 124 98 112 96 L92 84 L78 106 C50 106 24 98 20 86 Z", "#E6AE55");
      trait("M34 84 Q42 78 52 82 M62 76 Q74 72 84 77 M104 78 Q116 75 126 82 M42 94 Q52 90 62 95", 0.9, 0.6);
      forme("M92 84 L78 106 L78 112 L92 92 L112 101 L112 96 Z", "#F4D08A", 1);
      tache(rond(54, 80, 12, 4), "#B9732F", 0.5);
      tache(rond(118, 84, 10, 4), "#B9732F", 0.5);
      forme("M152 78 C146 92 146 112 154 120 L182 120 C190 112 190 92 184 78 Z", "#D9E6E4");
      forme("M149 94 C147 106 149 114 155 119 L181 119 C187 114 189 106 187 94 Z", "#B5682A", 1);
      forme("M184 84 C200 82 200 108 186 106 L187 101 C194 102 194 89 185 90 Z", "#D9E6E4", 1);
      forme("M152 78 L146 72 L186 74 L184 79 Z", "#D9E6E4", 1);
      forme(poser("M0 16 L1 7 L9 8 L8 4 L15 -3 L12 -4 L13 -9 L8 -8 L7 -11 L3 -6 L4 -14 L0 -20 L-4 -14 L-3 -6 L-7 -11 L-8 -8 L-13 -9 L-12 -4 L-15 -3 L-8 4 L-9 8 L-1 7 Z", 142, 130, -24, 0.85), "#D0482A", 1);
      vapeur(78, 52);
    },

    // Le flan gonflé et fendu sous la cannelle, avec ses prunes
    "sericaia"() {
      platRond(86, 86, 76, "#B65A36", "#E9C06A");
      forme("M20 84 C24 66 50 60 66 63 C84 56 112 58 122 65 C142 66 154 76 152 86 C146 98 126 104 104 103 C80 108 48 104 36 98 C26 96 18 92 20 84 Z", "#E6B45C");
      semer(86, 82, 56, 16, 10, (x, y) => tache(rond(x, y, entre(7, 13), entre(3, 5)), "#8F4E26", 0.65), 10);
      trait("M44 70 Q58 78 54 88 Q62 94 60 100 M76 62 Q86 74 80 84 Q92 92 90 102 M108 62 Q116 72 110 82 Q124 88 124 98 M54 86 Q68 82 80 84 M110 82 Q98 80 84 84", 1.2);
      semer(86, 82, 58, 17, 44, (x, y) => trait(`M${x} ${y} L${x + 0.8} ${y + 0.4}`, 1.2, 0.5), 5);
      [[156, 116, 14], [178, 124, 13], [152, 134, 12]].forEach(([x, y, r]) => {
        forme(rond(x, y, r, r * 0.86), "#6D5A86");
        trait(`M${x - r * 0.3} ${y - r * 0.75} Q${x + r * 0.2} ${y} ${x - r * 0.1} ${y + r * 0.75}`, 0.8, 0.7);
        tache(rond(x + r * 0.4, y - r * 0.3, r * 0.2, r * 0.25), "#C9BEDD");
      });
      feuille(158, 103, -50, 0.8);
    },

    // La purée « ciel et terre », le boudin grillé et une pomme
    "himmel-un-aad"() {
      assiette(84, 104, 80);
      // La purée, avec les creux laissés par la cuillère
      forme("M18 98 C16 90 24 84 30 84 C30 74 42 68 50 72 C54 60 74 58 80 68 C92 64 104 72 102 82 C114 84 116 98 106 102 C100 110 84 108 78 110 C66 116 52 110 46 110 C34 112 20 108 18 98 Z", "#F6E6AE");
      trait("M32 94 C36 86 46 88 46 94 C44 99 37 98 38 94 M56 82 C62 74 76 76 76 84 C74 91 62 90 64 84 M72 102 C78 94 90 96 90 102 C88 106 80 105 81 101 M50 72 Q50 77 54 79 M102 82 Q97 82 95 86", 1, 0.75);
      const boudin = (x, y, angle) => {
        forme(poser("M-13 -4 C-13 -12 13 -12 13 -4 L13 4 C13 12 -13 12 -13 4 Z", x, y, angle), "#5A3036");
        forme(rond(x, y - 4, 13, 7, angle), "#7A4248");
        [[-5, -5], [3, -7], [5, -2], [-2, -2]].forEach(([u, v]) => grain(x + u, y + v, 1.7, "#E8C9B8"));
      };
      boudin(112, 82, 6);
      boudin(134, 94, 10);
      boudin(110, 104, 4);
      semer(64, 76, 24, 9, 9, (x, y) => {
        forme(poser("M-10 3 C-7 -7 7 -7 10 3 C5 -3 -5 -3 -10 3 Z", x, y, entre(-70, 70)), "#A85E2A", 0.9); // les oignons dorés
      }, 9);
      forme("M168 78 C158 70 144 78 146 96 C148 112 158 120 168 116 C178 120 190 112 191 96 C192 78 178 70 168 78 Z", "#C8442F");
      tache(rond(156, 90, 5, 9, 14), "#F0A48A");
      trait("M168 79 Q166 70 171 62", 1.8);
      feuille(170, 69, -20, 0.9);
      vapeur(70, 52);
    },

    // La soupe crémeuse au poisson fumé et son pain grillé
    "cullen-skink"() {
      bol(82, 82, 66, 46, "#5E8FB0", "#F7EBCB");
      semer(82, 82, 50, 12, 14, (x, y, i) => {
        if (i % 2) cube(x, y, 7, "#EFD488");
        else {
          forme(poser("M-11 1 C-8 -6 6 -7 12 -2 C8 5 -6 6 -11 1 Z", x, y, entre(-25, 25)), "#F0BE78", 1);
          trait(poser("M-5 -3 L-3 3 M1 -4 L3 3", x, y), 0.7, 0.7);
        }
      }, 15);
      semer(82, 82, 46, 11, 18, (x, y) => forme(poser("M-2 0 L0 -2 L2 0 L0 2 Z", x, y), "#6F8F3C", 0.6), 8);
      forme("M136 106 C130 98 138 90 148 92 L178 98 C188 100 190 110 184 114 L180 134 L132 126 Z", "#A9672F");
      forme("M140 106 C136 100 141 96 149 97 L176 102 C183 104 184 109 179 112 L176 129 L137 122 Z", "#EBC27A", 1);
      trait("M148 104 L145 118 M158 105 L155 121 M168 107 L165 123", 1, 0.45);
      poisson(44, 131, -4, 0.95, "#DDA548");
      vapeur(70, 52);
    },

    // Le blé au pavot et aux noix, la cuillère à miel et un épi
    "kutia"() {
      forme(poser("M0 -2 L60 -2 L60 2 L0 2 Z", 120, 66, -44), "#B98552");
      const epi = (x, y, angle) => {
        trait(poser("M0 0 Q30 4 62 0", x, y, angle), 1.4);
        for (let i = 0; i < 6; i++) [-1, 1].forEach((s) => {
          forme(poser(`M0 0 C3 ${s * -2} 9 ${s * 1} 12 ${s * 6} C6 ${s * 8} 1 ${s * 5} 0 0 Z`, x + Math.cos((angle * Math.PI) / 180) * (30 + i * 7), y + Math.sin((angle * Math.PI) / 180) * (30 + i * 7), angle), "#E5B44E", 0.9);
        });
      };
      bol(86, 78, 66, 48, "#B5402F", "#DDBD83");
      // Un motif peint sur le bol
      [[44, 102], [66, 112], [106, 112], [128, 102]].forEach(([x, y]) => {
        forme(rond(x, y, 4.5), "#F1C64F", 0.9);
        [0, 72, 144, 216, 288].forEach((a) => forme(rond(x + Math.cos(a / 57.3) * 6.5, y + Math.sin(a / 57.3) * 6.5, 3), "#FFF7E6", 0.7));
      });
      semer(86, 78, 52, 13, 46, (x, y) => forme(poser("M-4 0 Q0 -4 4 0 Q0 4 -4 0 Z", x, y, entre(0, 180)), "#E9C98C", 0.7), 7);
      semer(86, 78, 52, 13, 60, (x, y) => trait(`M${x} ${y} L${x + 0.6} ${y + 0.4}`, 1.8), 5);
      [[62, 74], [94, 82], [112, 72]].forEach(([x, y]) => {
        forme(`M${x - 9} ${y} C${x - 10} ${y - 8} ${x - 2} ${y - 9} ${x} ${y - 5} C${x + 3} ${y - 9} ${x + 10} ${y - 7} ${x + 9} ${y} C${x + 9} ${y + 6} ${x + 2} ${y + 6} ${x} ${y + 3} C${x - 2} ${y + 6} ${x - 9} ${y + 6} ${x - 9} ${y} Z`, "#B5793F");
        trait(`M${x - 5} ${y - 4} Q${x - 3} ${y} ${x - 6} ${y + 3} M${x + 5} ${y - 4} Q${x + 3} ${y} ${x + 6} ${y + 3}`, 0.8);
      });
      [[78, 84], [100, 72], [124, 80]].forEach(([x, y]) => grain(x, y, 3.8, "#5B2F35"));
      epi(116, 134, -12);
    },

    // Les petits gâteaux hauts, avec leur confiture et leur anneau de sucre
    "runebergintorttu"() {
      assiette(100, 112, 84, "#E3ECEB");
      const gateau = (x, y, r, h) => {
        disque(x, y, r, h, "#B9773A", 0.32);
        trait(`M${x - r * 0.7} ${y + h * 0.5} L${x - r * 0.64} ${y + h * 0.5} M${x - r * 0.2} ${y + h * 0.9} L${x - r * 0.1} ${y + h * 0.9} M${x + r * 0.4} ${y + h * 0.6} L${x + r * 0.5} ${y + h * 0.6} M${x + r * 0.1} ${y + h * 0.6} L${x + r * 0.16} ${y + h * 0.66} M${x + r * 0.72} ${y + h * 0.9} L${x + r * 0.76} ${y + h * 0.86}`, 1.6, 0.6);
        forme(rond(x, y - 1, r * 0.72, r * 0.23), "#FFFDF6", 1);
        forme(rond(x, y - 2, r * 0.5, r * 0.15), "#C22F45", 1);
        tache(rond(x - r * 0.14, y - 3, r * 0.14, r * 0.04), "#F0A0A8");
      };
      gateau(64, 58, 29, 46);
      gateau(130, 66, 32, 48);
      [[86, 124, -10], [98, 130, 24]].forEach(([x, y, a]) => amande(x, y, a, 0.9));
      const framboise = (x, y) => {
        forme(`M${x - 8} ${y - 5} C${x - 9} ${y + 6} ${x - 2} ${y + 11} ${x} ${y + 11} C${x + 3} ${y + 11} ${x + 9} ${y + 6} ${x + 8} ${y - 5} Z`, "#C22F45");
        [[-4, -2], [2, -3], [-2, 3], [4, 2], [0, 7]].forEach(([u, v]) => trait(rond(x + u, y + v, 2.4), 0.6, 0.8));
        brin(x, y - 4, 0.3);
      };
      framboise(46, 120);
      framboise(62, 128);
    },

    // Les boulettes vertes couronnées de grenade, et une demi-grenade
    "pkhali"() {
      assiette(94, 104, 84);
      const boulette = (x, y, r) => {
        forme(rond(x, y, r, r * 0.86), alea() > 0.5 ? "#5F8040" : "#6E8E48");
        semer(x, y, r * 0.75, r * 0.6, 9, (u, v) => trait(poser("M-2 0 Q0 -2 2 0", u, v, entre(0, 180)), 0.8, 0.6), 7);
        [[-3, 0], [3, -1], [0, 3]].forEach(([u, v]) => grain(x + u, y - r * 0.5 + v, 2.9, "#C2273F"));
      };
      [[72, 72, 20], [112, 72, 20], [48, 94, 21], [92, 98, 22], [134, 94, 20]].forEach(([x, y, r]) => boulette(x, y, r));
      forme(rond(168, 112, 25, 23), "#C8453F");
      forme("M162 91 L158 82 L165 86 L169 79 L172 86 L179 83 L175 92 Z", "#C8453F", 1);
      forme(rond(166, 113, 19, 17), "#F5E2B8", 1);
      semer(166, 113, 15, 13, 26, (x, y) => grain(x, y, 3, "#B5203A"), 6.4);
      [[134, 134], [144, 138], [126, 138]].forEach(([x, y]) => grain(x, y, 3, "#C2273F"));
    },

    // Le pot en laiton qui déborde de riz doré, sur une feuille de bananier
    "sakkarai-pongal"() {
      forme("M6 122 C36 100 90 96 136 102 C164 104 184 112 196 120 C176 136 130 144 88 142 C52 142 22 136 6 122 Z", "#6F9A45");
      trait("M10 122 Q100 116 192 120", 1.1);
      for (let i = 0; i < 9; i++) trait(`M${30 + i * 18} 120 L${22 + i * 18} ${108 - (i > 1 && i < 7 ? 5 : 0)} M${30 + i * 18} 120 L${24 + i * 18} ${132 + (i > 1 && i < 7 ? 5 : 0)}`, 0.6, 0.5);
      ombre(100, 128, 50);
      forme("M60 62 C56 70 44 78 42 94 C40 116 66 130 100 130 C134 130 160 116 158 94 C156 78 144 70 140 62 Z", "#D9A637");
      trait("M46 86 Q100 104 154 86 M47 92 Q100 110 153 92", 0.9, 0.6);
      tache(rond(66, 100, 6, 14, 14), "#FBE6A0");
      forme(rond(100, 60, 50, 13), "#E5B648");
      forme("M58 58 C60 42 78 32 100 32 C124 32 140 42 142 58 C140 68 132 66 128 74 C122 80 118 68 106 68 C90 68 64 70 58 58 Z", "#C98A3C");
      semer(100, 50, 36, 15, 40, (x, y) => trait(poser("M-2.4 0 Q0 -1.6 2.4 0", x, y, entre(0, 180)), 0.9, 0.6), 6);
      const cajou = (x, y, a) => forme(poser("M-9 2 C-10 -8 8 -9 9 2 C8 6 3 5 3 2 C2 -2 -3 -2 -4 2 C-4 6 -8 6 -9 2 Z", x, y, a), "#F3DDA4");
      cajou(82, 44, -20); cajou(104, 40, 30); cajou(120, 50, -40); cajou(96, 56, 10);
      [[70, 54], [112, 60], [92, 34], [128, 58]].forEach(([x, y]) => grain(x, y, 3.6, "#6B3532"));
    },

    // La cocotte de porc caramélisé et ses œufs bruns
    "thit-kho-trung"() {
      marmite(96, 78, 70, 46, "#7B5540", "#A8541F");
      const oeuf = (x, y, a) => {
        forme(rond(x, y, 15, 11, a), "#D9A066");
        tache(rond(x - 4, y - 4, 4.5, 2.4, a), "#F6DDB4");
      };
      const porc = (x, y, k = 1) => {
        forme(poser("M-13 -5 L2 -11 L14 -5 L13 5 L-1 11 L-13 5 Z", x, y, 0, k), "#B5602F");
        forme(poser("M-13 -5 L2 -11 L14 -5 L-1 1 Z", x, y, 0, k), "#8F3F20", 1);
        trait(poser("M-13 0 L-1 6 L13 0", x, y, 0, k), 0.8, 0.8);
        tache(poser("M-13 0 L-1 6 L13 0 L13 3 L-1 9 L-13 3 Z", x, y, 0, k), "#F0D2AE");
      };
      oeuf(62, 70, -8);
      porc(92, 66);
      oeuf(124, 70, 10);
      porc(48, 82, 0.9);
      porc(146, 82, 0.85);
      oeuf(94, 84, 4);
      porc(70, 86, 0.95);
      porc(122, 86, 0.95);
      forme("M26 80 C40 100 152 100 166 80 C160 96 128 102 96 102 C64 102 32 96 26 80 Z", "#7B5540", 1);
      forme("M74 58 C82 50 94 48 104 51 C98 57 86 62 77 62 Z", "#C8342B", 1);
      brin(108, 62, 0.5);
      vapeur(98, 42);
    },

    // La bouillie de haricots rouges et ses boulettes de riz toutes blanches
    "patjuk"() {
      forme(poser("M-40 -2 L30 -3 L30 3 L-40 2 Z", 138, 124, -8), "#C9A45C");
      forme(poser("M28 -3 C34 -10 52 -9 54 0 C52 9 34 10 28 3 Z", 138, 124, -8), "#DDBB74");
      bol(90, 80, 70, 46, "#2F3B48", "#8A3B3E");
      trait("M42 90 Q60 100 84 101", 0.9, 0.5);
      [[62, 78], [90, 74], [118, 79], [78, 87], [106, 88]].forEach(([x, y]) => {
        forme(rond(x, y, 10, 8), "#FFFDF6");
        trait(`M${x - 5} ${y + 3} Q${x} ${y + 6} ${x + 5} ${y + 3}`, 0.7, 0.5);
      });
      [[44, 82], [134, 84], [104, 70], [74, 71], [92, 95]].forEach(([x, y]) => grain(x, y, 3.6, "#6A2329"));
      vapeur(90, 48);
      [[30, 134], [42, 138], [52, 133]].forEach(([x, y]) => grain(x, y, 4.2, "#8F2E33"));
    },

    // Les « trois trésors de la terre » sautés : aubergine, pomme de terre, poivron
    "di-san-xian"() {
      assiette(96, 100, 86, "#DCE8EC");
      tache(rond(96, 94, 60, 20), "#9A5A2C", 0.8);
      semer(96, 84, 52, 19, 24, (x, y, i) => {
        const a = entre(-40, 40);
        if (i % 3 === 0) {
          forme(poser("M-15 -4 C-6 -11 10 -10 15 -2 L10 8 L-11 8 Z", x, y, a), "#6E4468");
          forme(poser("M-11 8 L10 8 L12 4 L-13 3 Z", x, y, a), "#E5CF9E", 0.9);
        } else if (i % 3 === 1) {
          forme(poser("M-13 -2 C-9 -10 8 -10 13 -3 C13 5 6 9 -2 9 C-10 8 -14 4 -13 -2 Z", x, y, a), "#EDBF55");
          trait(poser("M-8 2 Q0 6 8 1", x, y, a), 0.7, 0.6);
        } else {
          forme(poser("M-14 -3 C-6 -9 6 -4 14 -8 L12 3 C4 8 -6 2 -13 6 Z", x, y, a), "#5F9040");
          trait(poser("M-10 1 Q0 -3 9 -2", x, y, a), 0.7, 0.6);
        }
      }, 17);
      semer(96, 80, 46, 16, 18, (x, y) => forme(rond(x, y, 1.9), "#FFF7E0", 0.6), 9);
      baguettes(140, 122, -14);
      vapeur(94, 50);
    },

    // Le pain rond doré, posé à côté du feu de camp
    "damper"() {
      ombre(70, 118, 60);
      forme("M12 100 C10 72 36 54 70 54 C104 54 130 72 128 100 C126 118 104 124 70 124 C36 124 14 118 12 100 Z", "#D59A4E");
      tache("M24 90 C28 70 50 60 72 60 C96 60 114 72 116 88 C100 78 40 78 24 90 Z", "#EBC078");
      forme("M30 82 C50 76 90 76 112 84 C92 88 50 88 30 82 Z", "#F7E4B8", 1);
      forme("M64 60 C70 70 76 96 74 112 C68 98 60 74 64 60 Z", "#F7E4B8", 1);
      semer(70, 98, 46, 16, 18, (x, y) => trait(`M${x} ${y} L${x + 1.6} ${y + 0.4}`, 1.1, 0.5), 9);
      // Le feu : les flammes, puis les bûches devant
      forme("M134 118 C124 100 138 92 138 76 C150 84 150 92 152 98 C156 88 154 78 162 64 C166 84 182 90 184 104 C186 112 182 118 176 122 Z", "#E5702E");
      forme("M146 120 C140 108 150 104 152 94 C158 100 158 106 160 110 C164 104 164 98 168 94 C170 106 176 112 170 121 Z", "#F3C644", 1);
      [[158, 124, 12], [160, 124, -14]].forEach(([x, y, a]) => {
        forme(poser("M-34 -5 L32 -5 C36 -3 36 3 32 5 L-34 5 Z", x, y, a), "#8A5A36");
        forme(poser("M-36 -5 C-31 -5 -31 5 -36 5 C-40 4 -40 -4 -36 -5 Z", x, y, a), "#D9B37E", 0.9);
        trait(poser("M-22 -1 L4 -1 M-8 2 L22 2", x, y, a), 0.7, 0.6);
      });
      trait("M146 62 L147 60 M176 70 L178 67 M162 50 L162 47", 1.6, 0.7);
    },


    /* --- Les couvertures des pays à plusieurs recettes (reliées au pays dans data/recettes.js) --- */

    // Turquie : la double théière, les verres tulipes et les loukoums
    "couverture-turquie"() {
      ombre(100, 128, 92);
      forme(rond(100, 116, 92, 26), "#D08A50");
      trait(rond(100, 115, 82, 21), 0.8, 0.6);
      for (let i = 0; i < 22; i++) {
        const t = (i / 22) * Math.PI * 2;
        trait(`M${100 + Math.cos(t) * 84} ${115 + Math.sin(t) * 22} L${100 + Math.cos(t) * 89} ${115 + Math.sin(t) * 24.4}`, 0.7, 0.6);
      }
      // La grande théière en bas, la petite au-dessus
      forme("M88 92 C102 92 102 78 112 72 L117 76 C110 84 110 104 90 106 Z", "#5E8FB0");
      forme("M34 88 C14 82 12 112 34 108 L34 103 C20 105 21 89 34 93 Z", "#8A5A36", 1);
      forme("M34 82 C24 98 28 116 40 120 Q62 125 84 120 C96 116 100 98 90 82 Z", "#5E8FB0");
      trait("M30 96 Q62 106 94 96", 0.9, 0.6);
      [44, 62, 80].forEach((x) => {
        [0, 90, 180, 270].forEach((a) => forme(poser("M0 0 C2 -4 7 -4 9 0 C7 4 2 4 0 0 Z", x, 110 - Math.abs(x - 62) * 0.08, a - 45, 0.6), "#C9502F", 0.7));
      });
      forme("M82 56 C92 56 92 48 99 44 L103 47 C98 53 98 66 84 68 Z", "#5E8FB0");
      forme("M42 52 C28 48 27 70 42 70 L42 66 C33 67 33 53 42 56 Z", "#8A5A36", 1);
      forme("M42 50 C34 62 36 76 44 82 Q62 86 80 82 C88 76 90 62 82 50 Z", "#5E8FB0");
      forme("M40 51 C46 36 78 36 84 51 Q62 57 40 51 Z", "#7FA9C4");
      forme(rond(62, 37, 4.5), "#8A5A36", 1);
      tache(rond(48, 64, 3, 8, 10), "#D5E6EF");
      tache(rond(42, 98, 3.5, 9, 14), "#D5E6EF");
      // Un verre de thé en forme de tulipe, sur sa soucoupe
      const verre = (x, y, k) => {
        forme(poser("M-19 17 C-18 10 18 10 19 17 C17 24 -17 24 -19 17 Z", x, y, 0, k), "#FFF7EA");
        forme(poser("M-10 -22 C-11 -12 -6 -9 -6 -3 C-6 3 -11 7 -9 14 C-7 19 7 19 9 14 C11 7 6 3 6 -3 C6 -9 11 -12 10 -22 Z", x, y, 0, k), "#EAF2F2");
        forme(poser("M-9 -14 C-8 -10 -6 -8 -6 -3 C-6 3 -10 7 -8 13 C-6 17 6 17 8 13 C10 7 6 3 6 -3 C6 -8 8 -10 9 -14 Z", x, y, 0, k), "#C2432B", 0.8);
        tache(poser("M-5 4 C-7 7 -7 10 -6 13 C-4 10 -4 7 -5 4 Z", x, y, 0, k), "#F0A07A");
      };
      verre(136, 86, 1.15);
      verre(168, 98, 1.15);
      [[112, 116, "#EBA3B4"], [130, 122, "#B9CB84"], [118, 128, "#F3D58A"]].forEach(([x, y, c]) => cube(x, y, 8, c));
      semer(120, 120, 18, 9, 14, (x, y) => forme(rond(x, y, 0.9), "#FFFDF6", 0.4), 4);
      vapeur(152, 56, 13);
    },

    // France : le panier du marché, baguettes, tomates et lavande
    "couverture-france"() {
      ombre(98, 132, 72);
      forme("M42 82 C40 8 156 8 154 82 L147 82 C148 18 48 18 49 82 Z", "#C08A4E");
      // La lavande
      [[128, 84, -62, 1], [134, 84, -78, 1.1], [140, 84, -52, 0.9], [122, 84, -84, 0.95]].forEach(([x, y, a, k]) => {
        trait(poser("M0 0 Q20 2 42 0", x, y, a, k), 1.4);
        for (let i = 0; i < 6; i++) [-1, 1].forEach((s) => forme(poser(`M${36 + i * 4} 0 C${37 + i * 4} ${s * 5} ${42 + i * 4} ${s * 5} ${42 + i * 4} ${s} Z`, x, y, a, k), i % 2 ? "#8D76B5" : "#A48FCB", 0.8));
      });
      // Deux baguettes
      const baguette = (x, y, a) => {
        forme(poser("M-46 0 C-44 -10 -30 -10 0 -10 C30 -10 44 -10 48 0 C44 10 30 10 0 10 C-30 10 -44 10 -46 0 Z", x, y, a), "#D59A4E");
        [-30, -14, 2, 18, 33].forEach((u) => forme(poser(`M${u - 6} 6 C${u - 3} -2 ${u + 3} -6 ${u + 9} -7 C${u + 7} 0 ${u} 5 ${u - 6} 6 Z`, x, y, a), "#F3D9A4", 0.8));
      };
      baguette(60, 64, -112);
      baguette(80, 66, -97);
      // Les légumes
      aubergine(98, 80, -32, 0.85);
      const tomate = (x, y, r) => {
        forme(rond(x, y, r, r * 0.9), "#D2452F");
        tache(rond(x - r * 0.35, y - r * 0.3, r * 0.2, r * 0.3, 20), "#F5B09A");
        [0, 72, 144, 216, 288].forEach((a) => forme(poser("M0 0 C2 -2 6 -1 8 0 C6 1 2 2 0 0 Z", x, y - r * 0.6, a, 0.8), "#6F8F3C", 0.7));
      };
      tomate(112, 80, 14);
      tomate(134, 84, 13);
      feuille(142, 80, -20, 1.2);
      // Le panier tressé, devant
      forme("M34 84 C38 108 46 126 56 131 Q98 138 140 131 C150 126 158 108 162 84 Z", "#CF9E61");
      [[45, 11], [49, 10], [53, 9], [59, 8]].forEach(([gauche, nombre], l) => {
        for (let i = 0; i < nombre; i++) {
          const x = gauche + i * 10;
          const y = 101 + l * 8;
          trait(`M${x} ${y} Q${x + 5} ${y + (i % 2 === l % 2 ? -4 : 4)} ${x + 10} ${y}`, 0.9, 0.7);
        }
      });
      forme("M30 80 C50 87 146 87 166 80 C169 84 168 90 164 92 C140 98 56 98 32 92 C28 90 27 84 30 80 Z", "#B98552");
      for (let i = 0; i < 14; i++) trait(`M${38 + i * 9} 85 L${43 + i * 9} 94`, 0.8, 0.6);
      // Une part de fromage
      forme("M148 124 L188 112 L192 118 L192 132 L150 138 Z", "#F3DDA0");
      forme("M148 124 C160 114 176 110 188 112 L192 118 Z", "#FFF9EC", 1);
      [[164, 130, 3], [180, 124, 2.6]].forEach(([x, y, r]) => forme(rond(x, y, r, r * 0.8), "#D9B45E", 0.8));
    },

    // Indonésie : des fruits tropicaux et des épices sur une feuille de bananier
    "couverture-indonesie"() {
      forme("M4 116 C34 88 90 84 136 90 C166 94 186 104 198 116 C176 138 130 146 86 144 C48 142 20 132 4 116 Z", "#6F9A45");
      trait("M8 116 Q100 110 194 115", 1.1);
      for (let i = 0; i < 9; i++) trait(`M${30 + i * 18} 114 L${22 + i * 18} ${102 - (i > 1 && i < 7 ? 7 : 0)} M${30 + i * 18} 114 L${24 + i * 18} ${128 + (i > 1 && i < 7 ? 7 : 0)}`, 0.6, 0.5);
      // L'ananas
      [[-150, 1.1], [-30, 1.1], [-130, 1.5], [-50, 1.5], [-110, 1.7], [-70, 1.7], [-90, 1.9]].forEach(([a, k]) => forme(poser("M0 0 C5 -5 15 -4 22 0 C15 3 5 5 0 0 Z", 58, 50, a, k), "#6F8F3C", 1));
      forme(rond(58, 80, 24, 33), "#E5A93A");
      // Les écailles : des lignes croisées qui s'arrêtent au bord du fruit
      [-60, 60].forEach((a) => [-0.75, -0.45, -0.15, 0.15, 0.45, 0.75].forEach((d) => {
        const b = Math.acos(d) * 0.94;
        const bord = (t) => `${58 + Math.cos(t + a / 57.3) * 23} ${80 + Math.sin(t + a / 57.3) * 31.5}`;
        trait(`M${bord(b)} L${bord(-b)}`, 0.8, 0.65);
      }));
      // Les bananes
      [0, 1, 2].forEach((i) => forme(poser("M-34 -10 C-24 10 14 15 33 -5 L37 -8 C37 -2 34 4 29 9 C10 26 -26 18 -37 -7 Z", 120 + i * 2, 70 + i * 10, -14 + i * 7), ["#E8B93B", "#F0C445", "#F6D25C"][i]));
      // La noix de coco ouverte
      forme(rond(162, 94, 25, 20), "#7E5636");
      forme(rond(160, 91, 21, 14), "#FFFDF6");
      forme(rond(160, 92, 14, 8.5), "#E6E0D2", 0.8);
      // Les mangoustans, dont un ouvert
      const mangoustan = (x, y) => {
        forme(rond(x, y, 15, 13.5), "#6B3552");
        [-160, -110, -70, -20].forEach((a) => forme(poser("M0 0 C2 -5 8 -5 10 0 C8 3 2 3 0 0 Z", x, y - 9, a, 0.8), "#8FA356", 0.8));
        tache(rond(x - 6, y - 1, 2.4, 4, 16), "#B98AA4");
      };
      mangoustan(88, 108);
      forme(rond(118, 116, 16, 12), "#6B3552");
      forme(rond(118, 115, 12.5, 9), "#B5607C", 0.8);
      [0, 72, 144, 216, 288].forEach((a) => forme(rond(118 + Math.cos(a / 57.3) * 5, 115 + Math.sin(a / 57.3) * 3.4, 4.2, 3.2), "#FFFDF6", 0.8));
      // Les ramboutans tout poilus
      [[30, 116, 10], [48, 124, 10.5]].forEach(([x, y, r]) => {
        for (let i = 0; i < 18; i++) {
          const t = (i / 18) * Math.PI * 2;
          trait(`M${x + Math.cos(t) * r * 0.8} ${y + Math.sin(t) * r * 0.8} Q${x + Math.cos(t + 0.15) * r * 1.2} ${y + Math.sin(t + 0.15) * r * 1.2} ${x + Math.cos(t + 0.4) * r * 1.4} ${y + Math.sin(t + 0.4) * r * 1.4}`, 0.9, 0.8);
        }
        forme(rond(x, y, r), "#CF3F3A");
        semer(x, y, r * 0.7, r * 0.7, 8, (u, v) => trait(`M${u} ${v} Q${u + 2} ${v - 2} ${u + 3} ${v + 1}`, 0.8, 0.7), 4);
      });
      // Les épices : cannelle et badiane
      [[158, 124, -10], [154, 132, -5]].forEach(([x, y, a]) => {
        forme(poser("M-22 -3.4 L22 -3.4 C25 -2 25 2 22 3.4 L-22 3.4 C-25 2 -25 -2 -22 -3.4 Z", x, y, a), "#9A5A32", 1);
        trait(poser("M-20 -0.6 L20 -0.6", x, y, a), 0.7, 0.7);
      });
      for (let i = 0; i < 8; i++) forme(poser("M0 0 C3 -3 8 -2 11 0 C8 2 3 3 0 0 Z", 88, 134, i * 45, 0.9), "#8A4E26", 0.8);
      forme(rond(88, 134, 2), "#C98A50", 0.7);
    }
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
