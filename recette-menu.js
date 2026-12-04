/* =========================================================
   recette-menu.js — Recette du mois + Menu du tour du monde
   (étape 7)
   Tout se calcule à partir de data/recettes.js : quand tu
   ajoutes des recettes, elles sont prises en compte toutes seules.
   ========================================================= */

(() => {

  /* ---------- 1. ★ RÉGLAGE : RECETTE DU MOIS OU DU JOUR ---------- */
  // Écris "mois" pour une nouvelle recette chaque mois,
  // ou "jour" pour une nouvelle recette chaque jour.
  const PERIODE = "mois";


  /* ---------- 2. PETITS OUTILS ---------- */

  if (typeof RECETTES === "undefined" || !RECETTES.length) return;

  function el(balise, classe, texte) {
    const element = document.createElement(balise);
    if (classe) element.className = classe;
    if (texte !== undefined && texte !== null) element.textContent = texte;
    return element;
  }

  // "Entrée" → "entree" (pour comparer sans se soucier des accents)
  function normaliser(texte) {
    return String(texte || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
  }

  // Mélange une liste au hasard
  function melanger(liste) {
    const copie = [...liste];
    for (let i = copie.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copie[i], copie[j]] = [copie[j], copie[i]];
    }
    return copie;
  }

  // ★ LANGUES : raccourcis vers les traductions (data/traductions.js)
  const t = (cle, valeurs) => (window.Langue ? Langue.t(cle, valeurs) : cle);
  const enLangue = (valeur) => (window.Langue ? Langue.texte(valeur) : valeur);

  // Ouvre le carnet d'une recette (fonction de script.js)
  function ouvrirLeCarnet(recette) {
    if (typeof ouvrirCarnet === "function") ouvrirCarnet(recette);
  }


  /* ---------- 3. LA RECETTE DU MOIS (ou du jour) ---------- */

  // Le même numéro pour tout le monde pendant tout le mois (ou le jour)
  function recetteDeLaPeriode() {
    const maintenant = new Date();
    const numero = PERIODE === "jour"
      ? Math.floor(Date.UTC(maintenant.getFullYear(), maintenant.getMonth(), maintenant.getDate()) / 86400000)
      : maintenant.getFullYear() * 12 + maintenant.getMonth();
    return RECETTES[numero % RECETTES.length];
  }

  // Un dessin simple du plat, style aquarelle (il change selon la catégorie)
  function dessinDuPlat(recette) {
    const couleur = `var(--${recette.couleur || "terracotta"})`;
    const categorie = normaliser(recette.categorie);
    let nourriture;

    if (categorie === "dessert") {
      // Une part de gâteau avec une cerise
      nourriture = `
        <path d="M66 86 L134 86 L134 62 L66 74 Z" style="fill: var(--jaune-soleil)" filter="url(#filtre-aquarelle)"/>
        <path d="M66 79 L134 70" style="stroke: ${couleur}" stroke-width="5" fill="none" filter="url(#filtre-aquarelle)"/>
        <path d="M64 74 Q 80 64 100 66 Q 120 58 136 62" style="stroke: #FFFDF6" stroke-width="6" fill="none" stroke-linecap="round"/>
        <circle cx="122" cy="55" r="6" style="fill: var(--bougainvillier)" filter="url(#filtre-aquarelle)"/>`;
    } else if (categorie === "entree") {
      // Un bol avec des feuilles
      nourriture = `
        <path d="M56 66 Q100 120 144 66 Z" style="fill: ${couleur}" filter="url(#filtre-aquarelle)"/>
        <ellipse cx="100" cy="66" rx="44" ry="8" style="fill: var(--olive)" opacity="0.85" filter="url(#filtre-aquarelle)"/>
        <circle cx="84" cy="62" r="5" style="fill: var(--terracotta)"/>
        <circle cx="112" cy="60" r="4" style="fill: var(--jaune-soleil)"/>`;
    } else {
      // Un plat garni
      nourriture = `
        <path d="M62 80 C 66 60, 92 56, 104 62 C 120 54, 142 64, 138 80 C 128 90, 76 92, 62 80 Z" style="fill: ${couleur}" filter="url(#filtre-aquarelle)"/>
        <circle cx="86" cy="68" r="4" style="fill: var(--olive)"/>
        <circle cx="112" cy="66" r="3.5" style="fill: var(--olive)"/>
        <circle cx="100" cy="74" r="3" style="fill: var(--jaune-soleil)"/>`;
    }

    // De la vapeur, sauf pour les desserts
    const vapeur = categorie === "dessert" ? "" : `
      <path d="M86 48 q-5 -8 0 -16 q5 -8 0 -16 M100 44 q-5 -8 0 -16 q5 -8 0 -16 M114 48 q-5 -8 0 -16 q5 -8 0 -16"
        fill="none" style="stroke: var(--encre-sepia)" stroke-width="1.5" stroke-linecap="round" opacity="0.45"/>`;

    return `<svg viewBox="0 0 200 130" aria-hidden="true">
      <ellipse cx="100" cy="64" rx="92" ry="54" style="fill: var(--bleu-clair)" opacity="0.35" filter="url(#filtre-aquarelle)"/>
      <ellipse cx="58" cy="38" rx="30" ry="18" style="fill: var(--jaune-soleil)" opacity="0.25" filter="url(#filtre-aquarelle)"/>
      <ellipse cx="100" cy="86" rx="64" ry="22" fill="#FBF7EE" style="stroke: var(--encre-sepia)" stroke-width="1.5"/>
      <ellipse cx="100" cy="85" rx="46" ry="14" fill="none" style="stroke: var(--encre-sepia)" stroke-width="1" opacity="0.4"/>
      ${nourriture}
      ${vapeur}
    </svg>`;
  }

  const carte = document.getElementById("cpm-carte");

  if (carte) {
    const recette = recetteDeLaPeriode();
    const recto = carte.querySelector(".cpm__face--recto");
    const verso = carte.querySelector(".cpm__face--verso");
    const boutonRetourner = document.getElementById("cpm-retourner");
    const boutonOuvrir = document.getElementById("cpm-ouvrir");

    document.getElementById("cpm-dessin").innerHTML = dessinDuPlat(recette);
    const timbre = document.getElementById("cpm-timbre");
    timbre.style.setProperty("--couleur-timbre", `var(--${recette.couleur || "bleu-egeen"})`);

    // On remplit (ou réécrit, si la langue change) les textes de la carte postale
    function remplirCartePostale() {
      document.getElementById("cpm-intitule").textContent = PERIODE === "jour" ? t("chef.recetteDuJour") : t("chef.recetteDuMois");
      document.getElementById("cpm-pays").textContent = enLangue(recette.pays);
      timbre.replaceChildren(el("span", "", "✦"), el("span", "", enLangue(recette.pays)));

      // Le cachet de la poste : la date du jour
      const locale = window.Langue ? Langue.locale() : "fr-FR";
      document.getElementById("cpm-date").textContent = new Date()
        .toLocaleDateString(locale, { day: "2-digit", month: "short", year: "numeric" })
        .toUpperCase();

      // Le verso. "phrase" est facultatif dans recettes.js : sinon on prend les occasions.
      document.getElementById("cpm-plat").textContent = enLangue(recette.plat);
      document.getElementById("cpm-phrase").textContent = enLangue(recette.phrase) || enLangue(recette.occasions) || "";
      document.getElementById("cpm-etudiant").textContent = recette.etudiant ? `— ${recette.etudiant}` : "";
    }
    remplirCartePostale();
    document.addEventListener("langue-changee", remplirCartePostale);

    // Retourner la carte
    function retourner() {
      const estRetournee = carte.classList.toggle("est-retournee");
      boutonRetourner.setAttribute("aria-pressed", estRetournee ? "true" : "false");
      recto.setAttribute("aria-hidden", estRetournee ? "true" : "false");
      verso.setAttribute("aria-hidden", estRetournee ? "false" : "true");
      boutonOuvrir.tabIndex = estRetournee ? 0 : -1;
    }

    carte.addEventListener("click", (event) => {
      if (event.target.closest("#cpm-ouvrir")) return; // le bouton "Ouvrir le carnet" ne retourne pas la carte
      retourner();
    });
    boutonRetourner.addEventListener("click", retourner);
    boutonOuvrir.addEventListener("click", () => ouvrirLeCarnet(recette));
  }


  /* ---------- 4. LE MENU DU TOUR DU MONDE ---------- */

  const zoneMenu = document.getElementById("ardoise-menu");
  const boutonMenu = document.getElementById("ardoise-bouton");

  // Les textes de chaque catégorie sont dans data/traductions.js
  // (menu.entree, menu.manque.entree, menu.autrePays.entree…)
  const CATEGORIES = [{ cle: "entree" }, { cle: "plat" }, { cle: "dessert" }];

  let dernierMenu = null; // pour réécrire le même menu si la langue change

  // Tire au hasard une entrée, un plat et un dessert de 3 pays différents.
  // On essaie plusieurs fois et on garde le menu le plus complet.
  function composerMenu() {
    const parCategorie = CATEGORIES.map((c) => RECETTES.filter((r) => normaliser(r.categorie) === c.cle));
    let meilleur = [null, null, null];
    let meilleurScore = -1;

    for (let essai = 0; essai < 40; essai++) {
      const paysUtilises = new Set();
      const resultat = [null, null, null];

      // On remplit les catégories dans un ordre au hasard
      melanger([0, 1, 2]).forEach((i) => {
        const choix = melanger(parCategorie[i]).find((r) => !paysUtilises.has(r.code));
        if (choix) {
          resultat[i] = choix;
          paysUtilises.add(choix.code);
        }
      });

      const score = resultat.filter(Boolean).length;
      if (score > meilleurScore) {
        meilleur = resultat;
        meilleurScore = score;
      }
      if (score === 3) break;
    }
    return { menu: meilleur, parCategorie };
  }

  function afficherMenu(menuDejaChoisi) {
    const { menu, parCategorie } = menuDejaChoisi || composerMenu();
    dernierMenu = { menu, parCategorie };
    zoneMenu.replaceChildren();

    CATEGORIES.forEach((categorie, i) => {
      const ligne = el("div", "ardoise__ligne s-ecrit");
      ligne.style.setProperty("--delai", `${i * 0.8}s`); // les lignes s'écrivent l'une après l'autre
      ligne.append(el("span", "ardoise__categorie", t(`menu.${categorie.cle}`)));

      const recette = menu[i];
      if (recette) {
        // Le plat : cliquable, il ouvre son carnet
        const bouton = el("button", "ardoise__plat");
        bouton.type = "button";
        const plat = enLangue(recette.plat);
        const pays = enLangue(recette.pays);
        bouton.setAttribute("aria-label", t("menu.platAria", { plat, pays }));
        bouton.append(el("span", "ardoise__nom", plat), el("span", "ardoise__pays", `~ ${pays} ~`));
        bouton.addEventListener("click", () => ouvrirLeCarnet(recette));
        ligne.append(bouton);
      } else {
        // Pas assez de recettes : un petit mot du chef
        const message = parCategorie[i].length
          ? t(`menu.autrePays.${categorie.cle}`)
          : t(`menu.manque.${categorie.cle}`);
        ligne.append(el("p", "ardoise__manque", message));
        const lien = el("a", "ardoise__lien", t("menu.proposer"));
        lien.href = "#boite-aux-lettres";
        ligne.append(lien);
      }
      zoneMenu.append(ligne);
    });

    const fin = el("p", "ardoise__fin s-ecrit", t("carnet.bonAppetit"));
    fin.style.setProperty("--delai", `${CATEGORIES.length * 0.8}s`);
    zoneMenu.append(fin);

    boutonMenu.textContent = t("menu.autre");
  }

  if (zoneMenu && boutonMenu) {
    boutonMenu.textContent = t("menu.composer");
    boutonMenu.addEventListener("click", () => afficherMenu());

    // ★ LANGUES : on réécrit le même menu (et le bouton) dans la nouvelle langue
    document.addEventListener("langue-changee", () => {
      if (dernierMenu) {
        afficherMenu(dernierMenu);
        // les lignes sont déjà écrites : pas besoin de rejouer l'animation
        zoneMenu.querySelectorAll(".s-ecrit").forEach((ligne) => ligne.style.setProperty("--delai", "0s"));
      } else {
        boutonMenu.textContent = t("menu.composer");
      }
    });
  }

})();