/* =========================================================
   mur.js — Le mur des étudiants (étape 8)
   Les polaroids sont créés automatiquement à partir de
   data/recettes.js : une recette = un polaroid.
   ========================================================= */

(() => {

  /* ---------- 1. LES ÉLÉMENTS ET RÉGLAGES ---------- */

  const liste = document.getElementById("mur-liste");
  const svgFicelles = document.getElementById("mur-ficelles");
  if (!liste || !svgFicelles || typeof RECETTES === "undefined") return;

  const reduit = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const avecSouris = window.matchMedia("(hover: hover)").matches;

  // ★ LANGUES : raccourcis vers les traductions (data/traductions.js)
  const t = (cle, valeurs) => (window.Langue ? Langue.t(cle, valeurs) : cle);
  const enLangue = (valeur) => (window.Langue ? Langue.texte(valeur) : valeur);

  // Sur téléphone, on adapte la petite phrase d'explication
  // (on change sa clé : langue.js la traduira aussi quand la langue change)
  const intro = document.querySelector(".zone-mur__intro");
  if (intro && !avecSouris) {
    intro.dataset.i18n = "mur.introTactile";
    intro.textContent = t("mur.introTactile");
  }

  // Les couleurs pour les avatars et les punaises
  const COULEURS_FOND = ["#8EC5E0", "#E8B64A", "#7A8B4A", "#C2457A", "#C8643B", "#1F5F8B"];
  const COULEURS_CHAPEAU = ["#7A8B4A", "#C8643B", "#1F5F8B", "#4A3424", "#C2457A"];
  const TEINTES_PEAU = ["#F1C7A0", "#E0AC82", "#C68B5E", "#9A6542"];
  const COULEURS_PUNAISES = ["#C8643B", "#1F5F8B", "#E8B64A", "#7A8B4A", "#C2457A"];


  /* ---------- 2. PETITS OUTILS ---------- */

  function el(balise, classe, texte) {
    const element = document.createElement(balise);
    if (classe) element.className = classe;
    if (texte !== undefined && texte !== null) element.textContent = texte;
    return element;
  }

  // Transforme un prénom en nombre (toujours le même pour le même prénom)
  function empreinte(texte) {
    let h = 0;
    for (const lettre of String(texte)) h = (h * 31 + lettre.charCodeAt(0)) >>> 0;
    return h;
  }

  // ★ LES AVATARS CHOISIS (la liste AVATARS, en haut de data/recettes.js)
  const PEAUX = { "claire": "#F8DCC4", "claire-moyenne": "#EBBE98", "mate": "#CF9465", "foncée": "#8A5535" };
  const CHEVEUX = { "blonds": "#E9C46A", "châtains": "#9A6A3C", "bruns": "#5A3A24", "noirs": "#2A2321", "roux": "#C4622D", "gris": "#B5B1AB" };
  // Les vêtements, avec un fond de photo qui les fait bien ressortir
  const VETEMENTS = {
    "rose": ["#C2457A", "#F6E2B8"], "jaune": ["#E8B64A", "#BFDDEA"], "bleu clair": ["#8EC5E0", "#F6D6C2"],
    "terracotta": ["#C8643B", "#CFE6F0"], "olive": ["#7A8B4A", "#F6E2B8"], "bleu": ["#1F5F8B", "#F6E2B8"], "sépia": ["#7A5A40", "#CFE6F0"]
  };

  function avatarChoisi(a) {
    const trait = 'stroke="#4A3424" stroke-width="2" stroke-linejoin="round"';
    const peau = PEAUX[a.peau] || PEAUX["claire-moyenne"];
    const cheveux = CHEVEUX[a.couleurCheveux] || CHEVEUX["bruns"];
    // On accepte aussi les noms complets : « rose bougainvillier », « bleu égéen »…
    const couleur = Object.keys(VETEMENTS).find((nom) => (a.vetements || "").startsWith(nom)) || "olive";
    const [habit, fond] = VETEMENTS[couleur];
    const chapeau = a.style === "fille" ? "#E0BE82" : "#A98552"; // paille claire ou toile brune

    // Les cheveux : derrière la tête, puis les mèches qui dépassent du chapeau
    const meches = `<path d="M33.5 41 Q32.5 49 35 54 Q39 49 39.5 42 Z M66.5 41 Q67.5 49 65 54 Q61 49 60.5 42 Z" fill="${cheveux}" stroke="#4A3424" stroke-width="1.2"/>`;
    const derriere = {
      "longs": `<path d="M34 40 C25 54 25 76 29 89 Q37 93 43 87 L43 64 L57 64 L57 87 Q63 93 71 89 C75 76 75 54 66 40 Z" fill="${cheveux}" ${trait}/>`,
      "queue de cheval": `<path d="M63 43 C78 42 84 56 80 72 Q78 80 72 84 Q73 70 68 62 Q64 56 62 52 Z" fill="${cheveux}" ${trait}/>`
    }[a.cheveux] || "";
    // La tresse passe devant l'épaule, avec un petit ruban au bout
    const tresse = a.cheveux !== "tresse" ? "" : [[65, 60], [67, 68], [68, 76], [68, 84]].map(([x, y]) =>
      `<ellipse cx="${x}" cy="${y}" rx="5.5" ry="5" fill="${cheveux}" stroke="#4A3424" stroke-width="1.5"/>`).join("")
      + '<path d="M64 89 H72" stroke="#C2457A" stroke-width="3" stroke-linecap="round"/>'
      + `<path d="M65 91 L68 98 L71 91 Z" fill="${cheveux}" stroke="#4A3424" stroke-width="1.2"/>`;

    // Fille : un col arrondi ; garçon : une veste d'explorateur (col, boutons, poche)
    const details = a.style === "fille"
      ? `<path d="M37 70 Q50 90 63 70 Q50 79 37 70 Z" fill="#FFFDF6" stroke="#4A3424" stroke-width="1.5"/>`
      : `<path d="M41 69 L50 80 L59 69 L64 74 L54 87 L50 81 L46 87 L36 74 Z" fill="#F7F3EA" stroke="#4A3424" stroke-width="1.5" stroke-linejoin="round"/>
         <path d="M50 82 V100 M62 88 H74 V97 H62 Z M62 91 H74" fill="none" stroke="#4A3424" stroke-width="1.5"/>`;

    return `<svg viewBox="0 0 100 100" aria-hidden="true">
      <rect width="100" height="100" fill="${fond}"/>
      <circle cx="82" cy="18" r="10" fill="#FFFDF6" opacity="0.6"/>
      ${a.cheveux === "queue de cheval" ? derriere : ""}
      <path d="M14 100 Q16 70 50 68 Q84 70 86 100 Z" fill="${habit}" ${trait}/>
      ${details}
      ${a.cheveux === "longs" ? derriere : ""}
      <path d="M45 62 V71 Q50 75 55 71 V62 Z" fill="${peau}" stroke="#4A3424" stroke-width="1.5"/>
      <circle cx="50" cy="50" r="16" fill="${peau}" ${trait}/>
      <circle cx="44" cy="51" r="1.8" fill="#1E2A3A"/>
      <circle cx="56" cy="51" r="1.8" fill="#1E2A3A"/>
      <path d="M44 58 Q50 62 56 58" fill="none" stroke="#1E2A3A" stroke-width="1.6" stroke-linecap="round"/>
      ${meches}${tresse}
      <path d="M34 40 Q36 22 50 22 Q64 22 66 40 Z" fill="${chapeau}" ${trait}/>
      <path d="M35 36 H65" stroke="${habit}" stroke-width="3"/>
      <ellipse cx="50" cy="40" rx="27" ry="5" fill="${chapeau}" ${trait}/>
    </svg>`;
  }

  // Un petit avatar d'explorateur : celui qui a été choisi pour la personne,
  // sinon des couleurs tirées au hasard (toujours les mêmes pour le même prénom)
  function avatar(recette, i) {
    if (recette.avatar) return avatarChoisi(recette.avatar);
    const h = empreinte(recette.etudiant) + i;
    const fond = COULEURS_FOND[h % COULEURS_FOND.length];
    const chemise = COULEURS_FOND[(h + 3) % COULEURS_FOND.length];
    const chapeau = COULEURS_CHAPEAU[(h >> 3) % COULEURS_CHAPEAU.length];
    const peau = TEINTES_PEAU[(h >> 2) % TEINTES_PEAU.length];

    return `<svg viewBox="0 0 100 100" aria-hidden="true">
      <rect width="100" height="100" fill="${fond}" opacity="0.55"/>
      <circle cx="80" cy="20" r="10" fill="#F7F3EA" opacity="0.5"/>
      <path d="M14 100 Q16 70 50 68 Q84 70 86 100 Z" fill="${chemise}" stroke="#4A3424" stroke-width="2"/>
      <path d="M36 72 L32 100 M64 72 L68 100" stroke="#4A3424" stroke-width="2" opacity="0.5"/>
      <circle cx="50" cy="50" r="16" fill="${peau}" stroke="#4A3424" stroke-width="2"/>
      <circle cx="44" cy="50" r="1.8" fill="#1E2A3A"/>
      <circle cx="56" cy="50" r="1.8" fill="#1E2A3A"/>
      <path d="M44 57 Q50 61 56 57" fill="none" stroke="#1E2A3A" stroke-width="1.6" stroke-linecap="round"/>
      <path d="M34 40 Q36 22 50 22 Q64 22 66 40 Z" fill="${chapeau}" stroke="#4A3424" stroke-width="2"/>
      <path d="M36 36 H64" stroke="#E8B64A" stroke-width="2.5"/>
      <ellipse cx="50" cy="40" rx="27" ry="5" fill="${chapeau}" stroke="#4A3424" stroke-width="2"/>
    </svg>`;
  }


  /* ---------- 3. CRÉER UN POLAROID ---------- */

  // ★ etudiant = un·e étudiant·e et TOUTES ses recettes d'un même pays
  //   { etudiant: "Sümeyye", recettes: [ … ] } → un seul polaroid
  function creerPolaroid(etudiant, i) {
    const recette = etudiant.recettes[0];
    // La photo : la première renseignée parmi ses recettes
    const photoEtudiant = (etudiant.recettes.find((r) => r.photoEtudiant) || {}).photoEtudiant;
    const polaroid = el("article", reduit ? "polaroid posee" : "polaroid a-poser-mur");

    // Chaque polaroid a sa propre inclinaison (jamais parfaitement droit)
    const rotation = ((i * 37) % 11) - 5 || 2;
    polaroid.style.setProperty("--rotation", `${rotation}deg`);
    polaroid.dataset.rotation = rotation;

    const carte = el("button", "polaroid__carte");
    carte.type = "button";

    // --- Recto : photo (ou avatar) + prénom ---
    const recto = el("span", "polaroid__face polaroid__face--recto");
    const photo = el("span", "polaroid__photo");
    if (photoEtudiant) {
      const image = el("img");
      image.src = photoEtudiant;
      image.alt = "";
      image.loading = "lazy";
      // Si la photo est introuvable, on met l'avatar à la place
      image.addEventListener("error", () => { photo.innerHTML = avatar(recette, i); });
      photo.append(image);
    } else {
      photo.innerHTML = avatar(recette, i);
    }
    recto.append(photo, el("span", "polaroid__prenom", recette.etudiant));

    // --- Verso : pays, ville, plat(s), phrase (écrits dans la langue choisie) ---
    const verso = el("span", "polaroid__face polaroid__face--verso");
    ecrireVerso(carte, verso, etudiant);

    carte.append(recto, verso);
    polaroid.append(carte);

    // --- Le clic ---
    // Souris : le survol retourne la photo, le clic ouvre le carnet.
    // Téléphone : 1er toucher = retourner, 2e toucher = ouvrir le carnet.
    let typeDePointeur = "clavier";
    carte.addEventListener("pointerdown", (event) => { typeDePointeur = event.pointerType; });
    carte.addEventListener("click", () => {
      const tactile = typeDePointeur === "touch" || typeDePointeur === "pen";
      typeDePointeur = "clavier";

      if (tactile && !carte.classList.contains("est-retourne")) {
        // On remet les autres photos à l'endroit, puis on retourne celle-ci
        liste.querySelectorAll(".polaroid__carte.est-retourne").forEach((c) => c.classList.remove("est-retourne"));
        carte.classList.add("est-retourne");
        return;
      }

      carte.classList.remove("est-retourne");
      if (typeof ouvrirCarnet !== "function") return;
      // Une seule recette : le carnet s'ouvre sur elle ; plusieurs : sur le menu du pays
      if (etudiant.recettes.length === 1) ouvrirCarnet(recette);
      else ouvrirCarnet(recette.paysDonnees, { surSommaire: true });
    });

    return polaroid;
  }

  // ★ LANGUES : écrit (ou réécrit) le dos du polaroid et son nom pour les lecteurs d'écran
  // Le dos affiche TOUS les plats de l'étudiant·e
  function ecrireVerso(carte, verso, etudiant) {
    const recette = etudiant.recettes[0];
    const pays = enLangue(recette.pays);
    const plats = etudiant.recettes.map((r) => enLangue(r.plat));
    carte.setAttribute("aria-label", t("mur.aria", { etudiant: etudiant.etudiant, pays, plat: plats.join(", ") }));
    verso.replaceChildren(el("span", "polaroid__pays", pays));
    const avecVille = etudiant.recettes.find((r) => enLangue(r.ville));
    if (avecVille) verso.append(el("span", "polaroid__ville", enLangue(avecVille.ville)));
    if (plats.length === 1) {
      verso.append(el("span", "polaroid__plat", plats[0]));
    } else {
      // Plusieurs plats : une petite liste, un plat par ligne
      const liste = el("span", "polaroid__plats");
      plats.forEach((plat) => liste.append(el("span", "polaroid__plat polaroid__plat--petit", plat)));
      verso.append(liste);
    }
    const avecPhrase = etudiant.recettes.find((r) => enLangue(r.phrasePerso));
    if (avecPhrase) verso.append(el("span", "polaroid__phrase", `«\u202f${enLangue(avecPhrase.phrasePerso)}\u202f»`));
    verso.append(el("span", "polaroid__ouvrir", t("mur.ouvrir")));
  }

  // ★ Un·e étudiant·e = UN polaroid : on regroupe ses recettes (même prénom, même pays)
  // (les recettes sans prénom n'ont pas de polaroid)
  const ETUDIANTS = [];
  RECETTES.filter((recette) => recette.etudiant).forEach((recette) => {
    const cle = `${recette.code}|${recette.etudiant}`;
    let etudiant = ETUDIANTS.find((e) => e.cle === cle);
    if (!etudiant) {
      etudiant = { cle, etudiant: recette.etudiant, recettes: [] };
      ETUDIANTS.push(etudiant);
    }
    etudiant.recettes.push(recette);
  });

  const polaroids = ETUDIANTS.map(creerPolaroid);
  liste.append(...polaroids);

  // ★ LANGUES : quand la langue change, on réécrit le dos de chaque polaroid
  document.addEventListener("langue-changee", () => {
    polaroids.forEach((polaroid, i) => {
      const carte = polaroid.querySelector(".polaroid__carte");
      ecrireVerso(carte, carte.querySelector(".polaroid__face--verso"), ETUDIANTS[i]);
    });
  });


  /* ---------- 4. LES FICELLES ROUGES ET LES PUNAISES ---------- */

  const ficellesDejaTracees = new Set();

  // Le point en haut au centre du polaroid (en tenant compte de son inclinaison)
  function pointDAccroche(polaroid) {
    const angle = ((Number(polaroid.dataset.rotation) || 0) * Math.PI) / 180;
    const centreX = polaroid.offsetLeft + polaroid.offsetWidth / 2;
    const centreY = polaroid.offsetTop + polaroid.offsetHeight / 2;
    const rayon = polaroid.offsetHeight / 2 - 8;
    return {
      x: centreX + rayon * Math.sin(angle),
      y: centreY - rayon * Math.cos(angle)
    };
  }

  function dessinerFicelles() {
    const largeur = liste.scrollWidth;
    const hauteur = liste.scrollHeight;
    svgFicelles.setAttribute("width", largeur);
    svgFicelles.setAttribute("height", hauteur);
    svgFicelles.setAttribute("viewBox", `0 0 ${largeur} ${hauteur}`);

    const points = polaroids.map((p) => ({ ...pointDAccroche(p), visible: p.classList.contains("posee") }));
    let contenu = "";

    // Une ficelle entre certains polaroids voisins (on saute un lien sur trois)
    points.forEach((a, i) => {
      const b = points[i + 1];
      if (!b || i % 3 === 2 || !a.visible || !b.visible) return;

      const cle = `${i}-${i + 1}`;
      const classe = ficellesDejaTracees.has(cle) || reduit ? "ficelle" : "ficelle ficelle--nouvelle";
      ficellesDejaTracees.add(cle);

      // La ficelle pend un peu entre les deux punaises
      const milieuX = (a.x + b.x) / 2;
      const milieuY = Math.max(a.y, b.y) + 26;
      contenu += `<path class="${classe}" pathLength="1" d="M${a.x.toFixed(1)} ${a.y.toFixed(1)} Q${milieuX.toFixed(1)} ${milieuY.toFixed(1)} ${b.x.toFixed(1)} ${b.y.toFixed(1)}"/>`;
    });

    // Une punaise sur chaque polaroid posé
    points.forEach((p, i) => {
      if (!p.visible) return;
      const couleur = COULEURS_PUNAISES[i % COULEURS_PUNAISES.length];
      contenu += `<circle class="punaise-mur" cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="6" fill="${couleur}"/>`;
      contenu += `<circle class="punaise-mur__reflet" cx="${(p.x - 2).toFixed(1)}" cy="${(p.y - 2).toFixed(1)}" r="1.8"/>`;
    });

    svgFicelles.innerHTML = contenu;
  }

  // On redessine quand la taille du mur change (fenêtre redimensionnée, polices chargées…)
  if ("ResizeObserver" in window) {
    new ResizeObserver(() => requestAnimationFrame(dessinerFicelles)).observe(liste);
  }
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(dessinerFicelles);


  /* ---------- 5. LES POLAROIDS SE POSENT UN PAR UN AU DÉFILEMENT ---------- */

  if (reduit || !("IntersectionObserver" in window)) {
    polaroids.forEach((p) => p.classList.add("posee"));
    dessinerFicelles();
  } else {
    const observateur = new IntersectionObserver((entrees) => {
      entrees
        .filter((entree) => entree.isIntersecting)
        .forEach((entree, k) => {
          observateur.unobserve(entree.target);
          // L'un après l'autre, comme si on les posait à la main
          setTimeout(() => {
            entree.target.classList.add("posee");
            setTimeout(dessinerFicelles, 450); // la punaise arrive quand la photo est posée
          }, k * 220);
        });
    }, { threshold: 0.35 });

    polaroids.forEach((p) => observateur.observe(p));
  }

})();