/* =========================================================
   valise.js — « Prépare ta valise » (étape 9)
   On met des ingrédients dans la valise, on la ferme, et le
   site trouve la recette qui en utilise le plus (motsCles).
   ========================================================= */

(() => {

  /* ---------- 1. LES ÉLÉMENTS ET RÉGLAGES ---------- */

  const etagere = document.getElementById("etagere-liste");
  const valise = document.getElementById("valise");
  const fond = document.getElementById("valise-fond");
  if (!etagere || !valise || !fond || typeof RECETTES === "undefined") return;

  const reduit = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const compteur = document.getElementById("valise-compteur");
  const boutonPartir = document.getElementById("valise-partir");
  const boutonVider = document.getElementById("valise-vider");
  const resultat = document.getElementById("valise-resultat");

  const MAXIMUM = 8; // nombre d'ingrédients maximum dans la valise

  // ★ LANGUES : raccourcis vers les traductions (data/traductions.js)
  const t = (cle, valeurs) => (window.Langue ? Langue.t(cle, valeurs) : cle);
  const enLangue = (valeur) => (window.Langue ? Langue.texte(valeur) : valeur);
  // Le nom affiché d'un ingrédient (le "nom" de la liste reste en français : il sert à trouver la recette)
  const nomAffiche = (nom) => {
    const traduit = t(`ingredient.${nom}`);
    return traduit === `ingredient.${nom}` ? nom : traduit;
  };


  /* ---------- 2. LES INGRÉDIENTS DE L'ÉTAGÈRE (dessinés en SVG) ---------- */
  // Le "nom" doit être écrit exactement comme dans les motsCles de recettes.js

  const INGREDIENTS = [
    { nom: "tomate", dessin: '<circle cx="24" cy="27" r="15" fill="#C8643B" stroke="#4A3424" stroke-width="1.5"/><path d="M18 13 L24 17 L30 13 L27 19 L21 19 Z" fill="#7A8B4A"/><ellipse cx="19" cy="22" rx="4" ry="2.5" fill="#fff" opacity=".35"/>' },
    { nom: "feta", dessin: '<path d="M10 20 L24 14 L38 20 L38 34 L24 40 L10 34 Z" fill="#FFFDF6" stroke="#4A3424" stroke-width="1.5"/><path d="M10 20 L24 26 L38 20 M24 26 V40" fill="none" stroke="#4A3424" stroke-width="1"/><circle cx="17" cy="30" r="1.2" fill="#C9BFA8"/><circle cx="31" cy="31" r="1.2" fill="#C9BFA8"/>' },
    { nom: "fromage", dessin: '<path d="M8 32 L40 20 L40 36 L8 36 Z" fill="#E8B64A" stroke="#4A3424" stroke-width="1.5"/><circle cx="22" cy="31" r="2.2" fill="#C99A35"/><circle cx="32" cy="29" r="1.6" fill="#C99A35"/><circle cx="34" cy="33" r="1.2" fill="#C99A35"/>' },
    { nom: "riz", dessin: '<path d="M14 16 Q24 10 34 16 L36 40 Q24 44 12 40 Z" fill="#F1E4C3" stroke="#4A3424" stroke-width="1.5"/><path d="M16 16 Q24 20 32 16" fill="none" stroke="#4A3424"/><rect x="17" y="24" width="14" height="9" rx="2" fill="#1F5F8B"/><circle cx="21" cy="28.5" r="1" fill="#fff"/><circle cx="24" cy="27.5" r="1" fill="#fff"/><circle cx="27" cy="29" r="1" fill="#fff"/>' },
    { nom: "farine", dessin: '<path d="M14 16 Q24 10 34 16 L36 40 Q24 44 12 40 Z" fill="#FFFDF6" stroke="#4A3424" stroke-width="1.5"/><path d="M16 16 Q24 20 32 16" fill="none" stroke="#4A3424"/><rect x="17" y="24" width="14" height="9" rx="2" fill="#C8643B"/><path d="M24 25 V32 M24 27 L21 25.5 M24 27 L27 25.5 M24 30 L21 28.5 M24 30 L27 28.5" stroke="#F1E4C3" stroke-width="1"/>' },
    { nom: "pâtes", dessin: '<path d="M8 16 L20 22 L8 28 Z M32 16 L20 22 L32 28 Z" fill="#E8B64A" stroke="#4A3424" stroke-width="1.3"/><circle cx="20" cy="22" r="2.5" fill="#D9A23A" stroke="#4A3424"/><path d="M18 30 L30 36 L18 42 Z M42 30 L30 36 L42 42 Z" fill="#F0C460" stroke="#4A3424" stroke-width="1.3"/><circle cx="30" cy="36" r="2.5" fill="#D9A23A" stroke="#4A3424"/>' },
    { nom: "citron", dessin: '<ellipse cx="24" cy="27" rx="15" ry="11" fill="#E8B64A" stroke="#4A3424" stroke-width="1.5"/><path d="M8 27 L5 27 M40 27 L43 27" stroke="#4A3424" stroke-width="2" stroke-linecap="round"/><path d="M26 16 Q32 8 38 12 Q32 17 26 16 Z" fill="#7A8B4A"/>' },
    { nom: "olive", dessin: '<ellipse cx="19" cy="29" rx="7" ry="9" fill="#7A8B4A" stroke="#4A3424" stroke-width="1.3"/><ellipse cx="30" cy="26" rx="7" ry="9" fill="#5E6B36" stroke="#4A3424" stroke-width="1.3"/><path d="M30 17 Q33 11 38 10" fill="none" stroke="#4A3424" stroke-width="1.3"/><ellipse cx="35" cy="11" rx="4" ry="2" fill="#7A8B4A"/>' },
    { nom: "piment", dessin: '<path d="M14 14 C 26 14, 36 24, 36 38 C 30 30, 20 24, 14 20 Z" fill="#B3262E" stroke="#4A3424" stroke-width="1.5"/><path d="M14 14 Q10 10 12 6" fill="none" stroke="#7A8B4A" stroke-width="3" stroke-linecap="round"/>' },
    { nom: "poisson", dessin: '<path d="M6 24 Q20 10 34 24 Q20 38 6 24 Z" fill="#8EC5E0" stroke="#1F5F8B" stroke-width="1.5"/><path d="M34 24 L43 16 L43 32 Z" fill="#8EC5E0" stroke="#1F5F8B" stroke-width="1.5"/><circle cx="13" cy="22" r="1.6" fill="#1E2A3A"/><path d="M20 18 Q23 24 20 30" fill="none" stroke="#1F5F8B"/>' },
    { nom: "œuf", dessin: '<ellipse cx="24" cy="26" rx="11" ry="14" fill="#F7EBD3" stroke="#4A3424" stroke-width="1.5"/><ellipse cx="20" cy="20" rx="3" ry="4" fill="#fff"/>' },
    { nom: "poulet", dessin: '<path d="M14 30 C 8 22, 14 10, 26 12 C 36 14, 38 26, 30 30 L 22 32 Z" fill="#C98A4B" stroke="#4A3424" stroke-width="1.5"/><path d="M28 30 L36 38" stroke="#FFFDF6" stroke-width="5" stroke-linecap="round"/><circle cx="37" cy="37" r="2.6" fill="#FFFDF6" stroke="#4A3424"/><circle cx="35" cy="40" r="2.6" fill="#FFFDF6" stroke="#4A3424"/>' },
    { nom: "viande", dessin: '<path d="M10 22 C 10 12, 30 10, 38 18 C 44 26, 36 38, 24 36 C 14 36, 10 30, 10 22 Z" fill="#A9483A" stroke="#4A3424" stroke-width="1.5"/><path d="M16 22 C 22 18, 30 20, 34 26" fill="none" stroke="#F1D6C8" stroke-width="2.5"/>' },
    { nom: "pois chiches", dessin: '<circle cx="17" cy="30" r="6" fill="#E6C27F" stroke="#4A3424"/><circle cx="29" cy="30" r="6" fill="#E6C27F" stroke="#4A3424"/><circle cx="23" cy="20" r="6" fill="#EDCD8E" stroke="#4A3424"/><circle cx="34" cy="20" r="5" fill="#E6C27F" stroke="#4A3424"/>' },
    { nom: "haricots rouges", dessin: '<ellipse cx="17" cy="28" rx="7" ry="4.5" fill="#7A1F2E" stroke="#4A3424" transform="rotate(-20 17 28)"/><ellipse cx="30" cy="30" rx="7" ry="4.5" fill="#8E2A38" stroke="#4A3424" transform="rotate(15 30 30)"/><ellipse cx="25" cy="19" rx="7" ry="4.5" fill="#7A1F2E" stroke="#4A3424" transform="rotate(-5 25 19)"/>' },
    { nom: "chocolat", dessin: '<rect x="10" y="12" width="28" height="26" rx="2" fill="#5E3A20" stroke="#3A2616" stroke-width="1.5"/><path d="M19.3 12 V38 M28.6 12 V38 M10 21 H38 M10 29.5 H38" stroke="#3A2616"/><path d="M30 12 L38 12 L38 22 Z" fill="#E8E0D0"/>' },
    { nom: "aubergine", dessin: '<path d="M14 34 C 8 26, 14 18, 22 18 C 28 18, 30 14, 34 12 C 40 14, 40 22, 36 28 C 32 36, 22 40, 14 34 Z" fill="#5B2E5E" stroke="#3A1E3C" stroke-width="1.5"/><path d="M30 13 C 34 8, 38 8, 40 10 L36 16 Z" fill="#7A8B4A"/>' },
    { nom: "pomme de terre", dessin: '<path d="M10 26 C 10 16, 24 12, 34 16 C 42 20, 40 34, 28 36 C 18 38, 10 34, 10 26 Z" fill="#C9A06A" stroke="#4A3424" stroke-width="1.5"/><circle cx="20" cy="22" r="1.2" fill="#8A6A3E"/><circle cx="30" cy="28" r="1.2" fill="#8A6A3E"/><circle cx="24" cy="31" r="1" fill="#8A6A3E"/>' },
    { nom: "oignon", dessin: '<path d="M24 8 C 24 14, 38 18, 38 28 C 38 36, 32 40, 24 40 C 16 40, 10 36, 10 28 C 10 18, 24 14, 24 8 Z" fill="#E4B8A6" stroke="#4A3424" stroke-width="1.5"/><path d="M24 12 C 20 20, 18 30, 22 40 M24 12 C 28 20, 30 30, 26 40" fill="none" stroke="#B07A64"/>' },
    { nom: "miel", dessin: '<rect x="13" y="18" width="22" height="22" rx="5" fill="#E8A93A" stroke="#4A3424" stroke-width="1.5"/><rect x="11" y="12" width="26" height="7" rx="2" fill="#C8643B" stroke="#4A3424" stroke-width="1.5"/><rect x="17" y="25" width="14" height="8" rx="1" fill="#FBF6EA"/>' },
    { nom: "lait", dessin: '<path d="M19 8 H29 V14 L33 20 V40 Q33 42 31 42 H17 Q15 42 15 40 V20 L19 14 Z" fill="#FFFDF6" stroke="#4A3424" stroke-width="1.5"/><rect x="18" y="5" width="12" height="5" rx="1.5" fill="#1F5F8B"/><rect x="15" y="26" width="18" height="8" fill="#8EC5E0"/>' },
    { nom: "basilic", dessin: '<path d="M24 42 V22" stroke="#5E6B36" stroke-width="2"/><path d="M24 24 C 14 24, 10 14, 14 8 C 22 10, 26 16, 24 24 Z" fill="#7A8B4A" stroke="#4A3424"/><path d="M24 30 C 34 30, 40 22, 36 14 C 28 16, 22 22, 24 30 Z" fill="#93A35C" stroke="#4A3424"/>' }
  ];

  const svgDe = (ingredient) => `<svg viewBox="0 0 48 48" aria-hidden="true">${ingredient.dessin}</svg>`;


  /* ---------- 3. PETITS OUTILS ---------- */

  function el(balise, classe, texte) {
    const element = document.createElement(balise);
    if (classe) element.className = classe;
    if (texte !== undefined && texte !== null) element.textContent = texte;
    return element;
  }

  function normaliser(texte) {
    return String(texte || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
  }

  function melanger(liste) {
    const copie = [...liste];
    for (let i = copie.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copie[i], copie[j]] = [copie[j], copie[i]];
    }
    return copie;
  }


  /* ---------- 4. L'ÉTAT DE LA VALISE ---------- */

  const choisis = new Set();   // les noms des ingrédients dans la valise
  let estFermee = false;

  function afficherCompteur(message) {
    compteur.textContent = message || t("valise.compteur", { n: choisis.size, max: MAXIMUM });
  }

  // Redessine le contenu de la valise et l'étagère
  function mettreAJour() {
    fond.replaceChildren();
    if (!choisis.size) {
      fond.append(el("p", "valise__vide-texte", t("valise.vide")));
    }
    INGREDIENTS.filter((i) => choisis.has(i.nom)).forEach((ingredient) => {
      const bouton = el("button", "objet-valise");
      bouton.type = "button";
      bouton.title = t("valise.retirerTitre", { nom: nomAffiche(ingredient.nom) });
      bouton.setAttribute("aria-label", t("valise.retirerAria", { nom: nomAffiche(ingredient.nom) }));
      bouton.innerHTML = svgDe(ingredient);
      bouton.addEventListener("click", () => retirer(ingredient));
      fond.append(bouton);
    });

    etagere.querySelectorAll(".ingredient-etagere").forEach((bouton) => {
      const dedans = choisis.has(bouton.dataset.nom);
      bouton.classList.toggle("dans-valise", dedans);
      bouton.setAttribute("aria-pressed", dedans ? "true" : "false");
    });
    afficherCompteur();
  }

  function ajouter(ingredient) {
    if (estFermee) rouvrir();
    if (choisis.has(ingredient.nom)) return;
    if (choisis.size >= MAXIMUM) {
      afficherCompteur(t("valise.pleine"));
      return;
    }
    choisis.add(ingredient.nom);
    mettreAJour();
  }

  function retirer(ingredient) {
    choisis.delete(ingredient.nom);
    mettreAJour();
  }


  /* ---------- 5. L'ÉTAGÈRE : CLIQUER OU GLISSER-DÉPOSER ---------- */

  INGREDIENTS.forEach((ingredient) => {
    const bouton = el("button", "ingredient-etagere");
    bouton.type = "button";
    bouton.dataset.nom = ingredient.nom;
    bouton.setAttribute("aria-pressed", "false");
    bouton.innerHTML = svgDe(ingredient);
    bouton.append(el("span", "ingredient-etagere__nom", nomAffiche(ingredient.nom)));

    // Un simple clic (ou toucher sur téléphone) : on ajoute ou on enlève
    bouton.addEventListener("click", () => {
      if (bouton.dataset.vientDeGlisser) {
        delete bouton.dataset.vientDeGlisser;
        return;
      }
      if (choisis.has(ingredient.nom)) retirer(ingredient);
      else ajouter(ingredient);
    });

    // Avec la souris : on peut aussi le faire glisser jusqu'à la valise
    bouton.addEventListener("pointerdown", (event) => debutGlisser(event, ingredient, bouton));
    etagere.append(bouton);
  });

  let glisse = null;

  function surLaValise(event) {
    const zone = valise.getBoundingClientRect();
    return event.clientX >= zone.left && event.clientX <= zone.right &&
           event.clientY >= zone.top && event.clientY <= zone.bottom;
  }

  function debutGlisser(event, ingredient, bouton) {
    if (event.pointerType !== "mouse" || event.button !== 0) return; // au doigt : simple toucher
    event.preventDefault();
    glisse = { ingredient, bouton, x: event.clientX, y: event.clientY, fantome: null };
  }

  window.addEventListener("pointermove", (event) => {
    if (!glisse) return;
    const distance = Math.hypot(event.clientX - glisse.x, event.clientY - glisse.y);
    // On commence vraiment à glisser après quelques pixels
    if (!glisse.fantome && distance > 6) {
      glisse.fantome = el("div", "ingredient-fantome");
      glisse.fantome.innerHTML = svgDe(glisse.ingredient);
      document.body.append(glisse.fantome);
    }
    if (glisse.fantome) {
      glisse.fantome.style.left = `${event.clientX}px`;
      glisse.fantome.style.top = `${event.clientY}px`;
      fond.classList.toggle("survol", surLaValise(event));
    }
  });

  window.addEventListener("pointerup", (event) => {
    if (!glisse) return;
    const g = glisse;
    glisse = null;
    if (!g.fantome) return; // c'était un simple clic
    g.fantome.remove();
    fond.classList.remove("survol");
    g.bouton.dataset.vientDeGlisser = "oui";
    setTimeout(() => { delete g.bouton.dataset.vientDeGlisser; }, 50);
    if (surLaValise(event)) ajouter(g.ingredient);
  });


  /* ---------- 6. FERMER LA VALISE ET PARTIR ! ---------- */

  // La recette qui utilise le plus d'ingrédients choisis
  function trouverRecette() {
    const choisisNormalises = [...choisis].map(normaliser);
    let meilleure = null;

    melanger(RECETTES).forEach((recette) => {
      const mots = (recette.motsCles || []).map(normaliser);
      if (!mots.length) return;
      const communs = [...choisis].filter((nom, i) => mots.includes(choisisNormalises[i]));
      const proportion = communs.length / mots.length;
      if (!communs.length) return;
      if (!meilleure ||
          communs.length > meilleure.communs.length ||
          (communs.length === meilleure.communs.length && proportion > meilleure.proportion)) {
        meilleure = { recette, communs, proportion };
      }
    });
    return meilleure;
  }

  let dernierResultat = null; // pour réécrire le même résultat si la langue change

  function afficherResultat(dejaTrouve) {
    const trouve = dejaTrouve !== undefined ? dejaTrouve : trouverRecette();
    dernierResultat = trouve;
    resultat.replaceChildren();

    if (!trouve) {
      resultat.append(
        el("p", "etiquette-bagage__titre", t("valise.inconnueTitre")),
        el("p", "etiquette-bagage__communs", t("valise.inconnueTexte"))
      );
    } else {
      const { recette, communs } = trouve;
      const bouton = el("button", "etiquette-bagage__ouvrir", t("valise.ouvrirCarnet"));
      bouton.type = "button";
      bouton.addEventListener("click", () => {
        if (typeof ouvrirCarnet === "function") ouvrirCarnet(recette);
      });
      resultat.append(
        el("p", "etiquette-bagage__titre", t("valise.destination")),
        el("p", "etiquette-bagage__pays", enLangue(recette.pays)),
        el("p", "etiquette-bagage__plat", enLangue(recette.plat)),
        el("p", "etiquette-bagage__communs",
          t("valise.communs", { n: communs.length, liste: communs.map(nomAffiche).join(", ") })),
        bouton
      );
    }
    resultat.hidden = false;
  }

  function fermerEtPartir() {
    if (estFermee) {
      rouvrir();
      return;
    }
    if (!choisis.size) {
      afficherCompteur(t("valise.videAlerte"));
      return;
    }

    estFermee = true;
    valise.classList.add("est-fermee");
    boutonPartir.textContent = t("valise.rouvrir");
    resultat.hidden = true;

    if (reduit) {
      afficherResultat();
      return;
    }
    // La valise se ferme… tremble… puis l'étiquette apparaît
    setTimeout(() => valise.classList.add("tremble"), 900);
    setTimeout(() => {
      valise.classList.remove("tremble");
      afficherResultat();
    }, 1550);
  }

  function rouvrir() {
    estFermee = false;
    valise.classList.remove("est-fermee", "tremble");
    boutonPartir.textContent = t("valise.partir");
  }

  function vider() {
    choisis.clear();
    rouvrir();
    resultat.hidden = true;
    mettreAJour();
  }

  boutonPartir.addEventListener("click", fermerEtPartir);
  boutonVider.addEventListener("click", vider);

  boutonPartir.textContent = t("valise.partir");
  mettreAJour();

  // ★ LANGUES : quand la langue change, on réécrit l'étagère, la valise et le résultat
  document.addEventListener("langue-changee", () => {
    etagere.querySelectorAll(".ingredient-etagere").forEach((bouton) => {
      bouton.querySelector(".ingredient-etagere__nom").textContent = nomAffiche(bouton.dataset.nom);
    });
    boutonPartir.textContent = estFermee ? t("valise.rouvrir") : t("valise.partir");
    mettreAJour();
    if (!resultat.hidden) afficherResultat(dernierResultat);
  });

})();