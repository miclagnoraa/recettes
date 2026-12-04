/* =========================================================
   filtres.js — Les filtres et la recherche au-dessus de la carte
   - Les filtres : Sucré, Salé, Végétarien, Entrée, Plat, Dessert.
     Dans un même groupe on additionne (Entrée + Dessert = les deux) ;
     entre deux groupes il faut tout respecter (Végétarien + Dessert).
   - La recherche : un pays, un plat ou un ingrédient, dans la langue du site.
   - La carte (script.js) et la boussole (surprise.js) demandent à
     window.Filtres quels pays correspondent.
   Les textes sont dans data/traductions.js, le style dans filtres.css.
   ========================================================= */

(() => {

  const barre = document.getElementById("barre-carte");
  if (!barre) return;

  const boutons = [...barre.querySelectorAll("[data-filtre]")];
  const toutAfficher = document.getElementById("filtres-tout");
  const compteur = document.getElementById("filtres-compteur");
  const champ = document.getElementById("recherche-champ");
  const liste = document.getElementById("recherche-resultats");
  const annonce = document.getElementById("recherche-annonce");
  const carte = document.getElementById("carte");
  const reduit = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const MAX_RESULTATS = 6;
  const actifs = new Set();   // les filtres tamponnés
  let mots = [];              // les mots cherchés (vide = pas de recherche)


  /* ---------- 1. QUELLES RECETTES CORRESPONDENT ? ---------- */

  // Chaque filtre : son groupe, et la question posée à la recette
  const FILTRES = {
    sucre:      { groupe: "gout",       test: (r) => r.gout === "sucré" },
    sale:       { groupe: "gout",       test: (r) => r.gout === "salé" },
    vegetarien: { groupe: "vegetarien", test: (r) => r.vegetarien === true },
    entree:     { groupe: "categorie",  test: (r) => r.categorie === "entrée" },
    plat:       { groupe: "categorie",  test: (r) => r.categorie === "plat" },
    dessert:    { groupe: "categorie",  test: (r) => r.categorie === "dessert" }
  };

  function passeLesFiltres(recette) {
    const groupes = new Set([...actifs].map((nom) => FILTRES[nom].groupe));
    return [...groupes].every((groupe) =>
      [...actifs].some((nom) => FILTRES[nom].groupe === groupe && FILTRES[nom].test(recette)));
  }

  // « Hünkâr Beğendi » → " hunkar begendi " : sans majuscules, accents ni ponctuation
  const LETTRES_SPECIALES = { "œ": "oe", "æ": "ae", "ı": "i", "ø": "o", "ł": "l", "đ": "d", "ß": "ss" };
  function simplifier(texte) {
    const simple = String(texte || "").toLowerCase()
      .normalize("NFD").replace(/[̀-ͯ]/g, "")
      .replace(/[œæıøłđß]/g, (lettre) => LETTRES_SPECIALES[lettre])
      .replace(/[^\p{L}\p{N}]+/gu, " ")
      .trim();
    return ` ${simple} `;
  }

  // Tous les mots cherchés sont-ils dans ce texte ? (on compare le début des mots :
  // « ail » trouve « ail » mais pas « volaille » ; le « s » du pluriel ne compte pas)
  function contient(texte, motsCherches) {
    const simple = simplifier(texte);
    return motsCherches.every((mot) => simple.includes(` ${mot.length > 4 ? mot.replace(/s$/, "") : mot}`));
  }

  // 0 = trouvé dans le nom du plat, 1 = dans le pays, 2 = dans un ingrédient, -1 = pas trouvé
  function pertinence(recette, motsCherches) {
    const plat = `${enLangue(recette.plat)} ${enLangue(recette.platTraduction)}`;
    if (contient(plat, motsCherches)) return 0;
    if (contient(`${enLangue(recette.pays)} ${plat}`, motsCherches)) return 1;
    if (recette.ingredients.some((i) => i.nom && contient(enLangue(i.nom), motsCherches))) return 2;
    return -1;
  }

  const actif = () => actifs.size > 0 || mots.length > 0;
  const correspond = (recette) =>
    passeLesFiltres(recette) && (!mots.length || pertinence(recette, mots) >= 0);

  // Les recettes d'un pays qui correspondent (toutes s'il n'y a aucun filtre)
  const recettesQuiCorrespondent = (pays) =>
    RECETTES.filter((r) => r.code === pays.code && correspond(r));


  /* ---------- 2. LA CARTE : PAYS COLORÉS OU PÂLES ---------- */

  let minuteurPouls;

  function colorerCarte(avecPouls) {
    if (typeof groupePays === "undefined") return;
    const codes = new Set(RECETTES.filter(correspond).map((r) => r.code));
    const pays = groupePays.selectAll(".pays--recette");

    pays.classed("pays--pale", (d) => !codes.has(d.id));
    groupeNombres.selectAll(".nombre-recettes").classed("nombre-recettes--pale", (d) => !codes.has(d.id));

    // Les pays qui correspondent pulsent une seule fois
    clearTimeout(minuteurPouls);
    pays.classed("pays--pouls", false);
    if (avecPouls && actif() && !reduit) {
      void carte.offsetWidth; // astuce : relance l'animation
      pays.classed("pays--pouls", (d) => codes.has(d.id));
      minuteurPouls = setTimeout(() => pays.classed("pays--pouls", false), 900);
    }
  }

  function mettreAJour(avecPouls) {
    boutons.forEach((bouton) => {
      const choisi = actifs.has(bouton.dataset.filtre);
      bouton.classList.toggle("est-tamponne", choisi);
      bouton.setAttribute("aria-pressed", String(choisi));
    });
    toutAfficher.hidden = !actif();

    // « 12 recettes trouvées », ou la petite note si rien ne correspond
    // (pour une recherche sans résultat, le message est déjà sous la barre)
    const n = RECETTES.filter(correspond).length;
    let texte = "";
    if (actif() && n) texte = trad("filtres.compteur", { n });
    else if (actif() && !mots.length) texte = trad("filtres.aucun");
    compteur.textContent = texte;
    compteur.classList.toggle("est-une-note", Boolean(texte) && !n);

    colorerCarte(avecPouls);
  }


  /* ---------- 3. LES BOUTONS DES FILTRES ---------- */

  boutons.forEach((bouton) => {
    bouton.addEventListener("click", () => {
      const nom = bouton.dataset.filtre;
      if (actifs.has(nom)) actifs.delete(nom);
      else actifs.add(nom);
      mettreAJour(true);
    });
  });

  toutAfficher.addEventListener("click", () => {
    actifs.clear();
    viderRecherche();
    boutons[0].focus({ preventScroll: true }); // ce bouton disparaît : on garde le clavier dans la barre
  });


  /* ---------- 4. LA RECHERCHE ---------- */

  // Une petite icône dessinée par catégorie
  const ICONES = {
    "entrée": '<path d="M3 12 H21 C21 17 17 20 12 20 S3 17 3 12 Z"/><path d="M7 12 C6 8 9 6 11 8 C12 4 17 5 16 9 C18 9 19 10 18 12"/>',
    "plat": '<path d="M4 16 C4 10 8 7 12 7 S20 10 20 16 Z"/><path d="M2 19 H22 M12 7 V5"/><circle cx="12" cy="4" r="1.2"/>',
    "dessert": '<path d="M4 20 V12 L19 7 L20 12 V20 Z"/><path d="M4 12 H20 M4 16 H20"/><circle cx="15" cy="5" r="2"/>'
  };

  let resultats = [];    // les recettes affichées dans la petite liste
  let choisi = -1;       // celle choisie avec les flèches du clavier

  function lireRecherche() {
    const texte = simplifier(champ.value).trim();
    mots = texte.length >= 2 ? texte.split(" ") : []; // une seule lettre : on attend la suite
  }

  function viderRecherche() {
    champ.value = "";
    mots = [];
    fermerListe();
    mettreAJour(false);
  }

  function fermerListe() {
    liste.hidden = true;
    choisi = -1;
    annonce.textContent = "";
    champ.setAttribute("aria-expanded", "false");
    champ.removeAttribute("aria-activedescendant");
  }

  function afficherResultats() {
    liste.replaceChildren();
    if (!mots.length) {
      fermerListe();
      return;
    }

    // Les plats d'abord, puis les pays, puis les ingrédients
    const trouvees = RECETTES
      .map((recette) => ({ recette, note: pertinence(recette, mots) }))
      .filter((r) => r.note >= 0);
    resultats = trouvees
      .filter((r) => passeLesFiltres(r.recette))
      .sort((a, b) => a.note - b.note)
      .slice(0, MAX_RESULTATS)
      .map((r) => r.recette);

    resultats.forEach((recette, i) => {
      const ligne = el("li", "resultat");
      ligne.id = `resultat-${i}`;
      ligne.setAttribute("role", "option");
      ligne.setAttribute("aria-selected", "false");
      ligne.innerHTML = Illustrations.dessiner(recette, true); // le petit croquis du plat
      ligne.append(
        el("span", "resultat__plat", enLangue(recette.plat)),
        el("span", "resultat__pays", enLangue(recette.pays))
      );
      ligne.insertAdjacentHTML("beforeend", `<svg class="resultat__icone" viewBox="0 0 24 24" aria-hidden="true">${ICONES[recette.categorie] || ""}</svg>`);
      ligne.addEventListener("click", () => allerALaRecette(recette));
      liste.append(ligne);
    });

    // Rien trouvé : soit le plat n'existe pas, soit les filtres le cachent
    let message = trad("filtres.compteur", { n: resultats.length });
    if (!resultats.length) {
      message = trad(trouvees.length ? "recherche.cachee" : "recherche.aucun");
      const ligne = el("li", "resultat resultat--vide", message);
      ligne.setAttribute("role", "presentation");
      liste.append(ligne);
    }
    annonce.textContent = message; // lu par les lecteurs d'écran

    choisi = -1;
    champ.removeAttribute("aria-activedescendant");
    champ.setAttribute("aria-expanded", "true");
    liste.hidden = false;
  }

  function choisir(i) {
    choisi = i;
    [...liste.children].forEach((ligne, n) => {
      ligne.classList.toggle("est-choisi", n === i);
      ligne.setAttribute("aria-selected", String(n === i));
    });
    champ.setAttribute("aria-activedescendant", `resultat-${i}`);
  }

  champ.addEventListener("input", () => {
    lireRecherche();
    afficherResultats();
    mettreAJour(false);
  });
  champ.addEventListener("focus", () => {
    if (mots.length && liste.hidden) afficherResultats();
  });
  champ.addEventListener("blur", fermerListe);
  // Cliquer dans la liste ne doit pas faire perdre le champ (sinon elle se ferme avant le clic)
  liste.addEventListener("mousedown", (event) => event.preventDefault());

  champ.addEventListener("keydown", (event) => {
    if (event.isComposing) return; // accent ou caractère en cours d'écriture
    const n = resultats.length;

    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      event.stopPropagation(); // le jeu utilise aussi les flèches
      if (!mots.length) return;
      if (liste.hidden) afficherResultats();
      if (!resultats.length) return;
      if (event.key === "ArrowDown") choisir((choisi + 1) % resultats.length);
      else choisir(choisi <= 0 ? resultats.length - 1 : choisi - 1);
    } else if (event.key === "Enter") {
      event.preventDefault();
      if (!liste.hidden && n) allerALaRecette(resultats[Math.max(0, choisi)]);
    } else if (event.key === "Escape") {
      event.preventDefault();
      // Une fois : la liste se ferme ; une deuxième fois : la recherche s'efface
      if (!liste.hidden) fermerListe();
      else viderRecherche();
    }
  });


  /* ---------- 5. ALLER À UNE RECETTE : ZOOM, PUIS CARNET ---------- */

  async function allerALaRecette(recette) {
    if (ouvertureEnCours) return; // un carnet est déjà en train de s'ouvrir
    ouvertureEnCours = true;
    champ.blur(); // ferme la liste (et le clavier du téléphone)

    try {
      const d = groupePays.selectAll(".pays--recette").data().find((p) => p.id === recette.code);
      if (d) {
        carte.scrollIntoView({ behavior: reduit ? "auto" : "smooth", block: "center" });
        await window.zoomerVersPays(d);
        await tracerTrajet(d);
      }
      ouvrirCarnet(recette);
      viderRecherche(); // la carte retrouve ses couleurs derrière le carnet
    } finally {
      ouvertureEnCours = false;
    }
  }


  /* ---------- 6. LES LIENS AVEC LE RESTE DU SITE ---------- */

  window.Filtres = {
    // Utilisés par partage.js pour les liens des recettes
    simplifier,
    allerALaRecette,
    // Ce pays a-t-il au moins une recette qui correspond ?
    garde: (pays) => !actif() || recettesQuiCorrespondent(pays).length > 0,
    // Ce que le carnet doit ouvrir : la première recette qui correspond, sinon le pays.
    // (Si on a seulement cherché un pays, toutes ses recettes correspondent : on ouvre sa couverture.)
    cible: (pays) => {
      if (!actif()) return pays;
      const trouvees = recettesQuiCorrespondent(pays);
      if (!trouvees.length) return pays;
      if (!actifs.size && trouvees.length === pays.recettes.length) return pays;
      return trouvees[0];
    }
  };

  // La carte vient d'être dessinée : on applique les filtres déjà choisis
  document.addEventListener("carte-prete", () => colorerCarte(false));

  // ★ LANGUES : la recherche se refait dans la nouvelle langue
  document.addEventListener("langue-changee", () => {
    fermerListe();
    mettreAJour(false);
  });

  mettreAJour(false);

})();
