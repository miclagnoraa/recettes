/* =========================================================
   partage.js — Imprimer et partager une recette
   - Les deux petits boutons sur la page de présentation (script.js les affiche).
   - La fiche de cuisine à imprimer, en noir et blanc.
   - Chaque recette a son propre lien (ex : …/recettes/#turquie-keskek).
   Les textes sont dans data/traductions.js, le style dans partage.css.
   ========================================================= */

(() => {

  // ✎ L'adresse du site : à changer ici si le site déménage
  const ADRESSE_SITE = "https://miclagnoraa.github.io/recettes/";


  /* ---------- 1. LES DEUX BOUTONS ---------- */

  const SVG_IMPRIMANTE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 9 V3 L17 3.4 V9"/><path d="M7 17 H3.4 L3 9.4 L20.6 9 L21 17 H17"/><path d="M7 14 L17 13.8 V21 L7 20.7 Z"/><path d="M9.5 16.6 H14.5 M9.5 18.6 H13"/></svg>';
  const SVG_AVION = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2.5 11.5 L21.5 3 L16.5 20 L11 14.5 Z"/><path d="M21.5 3 L11 14.5 L10.5 20.5 L13.2 16.8"/></svg>';

  function creerBouton(action, dessin, texte, recette) {
    const bouton = el("button", "outil-recette");
    bouton.type = "button";
    bouton.dataset.outil = action;
    bouton.dataset.recette = recette.id;
    bouton.innerHTML = dessin;
    bouton.append(el("span", "", texte));
    return bouton;
  }

  function boutons(recette) {
    const groupe = el("div", "outils-recette");
    groupe.append(
      creerBouton("imprimer", SVG_IMPRIMANTE, trad("partage.imprimer"), recette),
      creerBouton("partager", SVG_AVION, trad("partage.partager"), recette)
    );
    return groupe;
  }

  scene.addEventListener("click", (event) => {
    const bouton = event.target.closest("[data-outil]");
    if (!bouton) return;
    const recette = RECETTES.find((r) => r.id === bouton.dataset.recette);
    if (bouton.dataset.outil === "imprimer") imprimer(recette);
    else partager(recette);
  });


  /* ---------- 2. LA FICHE À IMPRIMER ---------- */

  function creerFiche(r) {
    const fiche = el("article", "fiche-cuisine");
    // Les marges de la feuille (dans la fiche : elles ne changent rien aux autres impressions)
    fiche.append(el("style", "", "@page { size: A4; margin: 13mm 14mm; }"));

    // Le titre, la traduction, le pays et le prénom (s'il existe)
    fiche.append(el("h1", "fiche-cuisine__titre", enLangue(r.plat)));
    const traduction = enLangue(r.platTraduction);
    if (traduction) fiche.append(el("p", "fiche-cuisine__traduction", `(${traduction})`));
    const origine = [enLangue(r.pays)];
    if (r.etudiant) origine.push(trad(cleAvecElision("carnet.recetteDe", r.etudiant), { nom: r.etudiant }));
    fiche.append(el("p", "fiche-cuisine__origine", origine.join(" · ")));
    fiche.insertAdjacentHTML("beforeend", '<svg class="fiche-cuisine__trait" viewBox="0 0 300 12" preserveAspectRatio="none" aria-hidden="true"><path d="M2 7 C 50 2, 95 10, 150 6 S 245 3, 298 7"/></svg>');

    // Le temps, la difficulté et les portions (celles choisies dans le carnet)
    const n = personnesDe(r);
    const infos = [];
    if (r.temps) infos.push(trad("partage.temps", { temps: enLangue(r.temps) }));
    if (r.difficulte) infos.push(trad("carnet.difficulte", { niveau: valeurTraduite("difficulte", r.difficulte) }));
    infos.push(trad("partage.portions", { n }));
    fiche.append(el("p", "fiche-cuisine__infos", infos.join("  ·  ")));

    // Les ingrédients, avec les quantités ajustées
    const ingredients = el("section", "fiche-cuisine__ingredients");
    ingredients.append(el("h2", "", trad("carnet.ingredients")));
    let liste = null;
    r.ingredients.forEach((ingredient) => {
      if (ingredient.titre) {
        ingredients.append(el("h3", "", enLangue(ingredient.titre)));
        liste = null; // une nouvelle liste commence sous ce petit titre
        return;
      }
      if (!liste) {
        liste = el("ul");
        ingredients.append(liste);
      }
      const quantite = formaterQuantite(ingredient, r);
      const li = el("li");
      if (quantite) li.append(el("strong", "", quantite), ` ${nomApresQuantite(ingredient)}`);
      else li.append(enLangue(ingredient.nom));
      liste.append(li);
    });

    // Les étapes
    const etapes = el("section", "fiche-cuisine__etapes");
    const ol = el("ol");
    enLangue(r.etapes).forEach((etape) => ol.append(el("li", "", etape)));
    etapes.append(el("h2", "", trad("carnet.preparation")), ol);

    const colonnes = el("div", "fiche-cuisine__colonnes");
    colonnes.append(ingredients, etapes);
    fiche.append(colonnes);

    // En bas : l'adresse du site
    fiche.append(el("p", "fiche-cuisine__pied", `${trad("entete.titre")} · ${ADRESSE_SITE.replace("https://", "").replace(/\/$/, "")}`));
    return fiche;
  }

  function enleverFiche() {
    document.querySelectorAll("body > .fiche-cuisine").forEach((fiche) => fiche.remove());
    document.documentElement.classList.remove("imprime-recette");
  }

  function imprimer(recette) {
    enleverFiche();
    document.body.append(creerFiche(recette));
    document.documentElement.classList.add("imprime-recette");
    window.print();

    // La fiche (invisible à l'écran) reste jusqu'au prochain geste sur la page :
    // sur téléphone, l'aperçu se prépare parfois après la fin de print()
    const nettoyer = () => {
      document.removeEventListener("pointerdown", nettoyer, true);
      document.removeEventListener("keydown", nettoyer, true);
      enleverFiche();
    };
    document.addEventListener("pointerdown", nettoyer, true);
    document.addEventListener("keydown", nettoyer, true);
  }


  /* ---------- 3. LE LIEN DE CHAQUE RECETTE ---------- */

  // Turquie + Keşkek → "turquie-keskek"
  // (toujours fait avec le français : le lien est le même dans les trois langues)
  function morceauDeLien(recette) {
    const enFrancais = (valeur) => (window.Langue ? Langue.texte(valeur, "fr") : valeur);
    return Filtres.simplifier(`${enFrancais(recette.pays)} ${enFrancais(recette.plat)}`).trim().replace(/ /g, "-");
  }
  const lienDe = (recette) => `${ADRESSE_SITE}#${morceauDeLien(recette)}`;

  // Ouvre la recette écrite dans l'adresse de la page, s'il y en a une
  function ouvrirDepuisLeLien() {
    const morceau = location.hash.slice(1).toLowerCase();
    const recette = morceau && RECETTES.find((r) => morceauDeLien(r) === morceau);
    if (recette) Filtres.allerALaRecette(recette);
  }
  window.addEventListener("hashchange", ouvrirDepuisLeLien);

  // À l'arrivée sur le site : on attend que la carte soit dessinée
  let dejaOuvert = false;
  function auDemarrage(attente) {
    setTimeout(() => {
      if (dejaOuvert) return;
      dejaOuvert = true;
      ouvrirDepuisLeLien();
    }, attente);
  }
  if (location.hash) {
    if (document.querySelector("#carte-svg .pays")) auDemarrage(1200);
    else document.addEventListener("carte-prete", () => auDemarrage(1200));
    auDemarrage(9000); // la carte n'arrive pas (connexion coupée…) : on ouvre quand même le carnet
  }


  /* ---------- 4. PARTAGER ---------- */

  async function partager(recette) {
    const url = lienDe(recette);
    const plat = enLangue(recette.plat);

    // Sur téléphone : WhatsApp, Messages, Mail…
    if (navigator.share) {
      try {
        await navigator.share({ title: plat, text: trad("partage.message", { plat, pays: enLangue(recette.pays) }), url });
        return;
      } catch (erreur) {
        if (erreur.name === "AbortError") return; // la personne a changé d'avis
      }
    }

    // Sinon : on copie le lien
    try {
      await navigator.clipboard.writeText(url);
      notifier(trad("partage.copie"));
    } catch (erreur) {
      window.prompt(trad("partage.copieManuelle"), url); // copie refusée : on montre le lien
    }
  }

  // La petite notification en bas de l'écran
  function notifier(texte) {
    document.querySelectorAll(".notification-lien").forEach((n) => n.remove());
    const notification = el("p", "notification-lien", texte);
    notification.setAttribute("role", "status");
    document.body.append(notification);
    setTimeout(() => notification.remove(), 2600);
  }


  // script.js affiche les boutons sur la page de présentation
  window.OutilsRecette = { boutons, lienDe };

})();
