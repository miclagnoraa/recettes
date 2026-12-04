/* =========================================================
   quiz.js — Le quiz du globe-trotter (étape 9)
   Les questions sont fabriquées automatiquement à partir de
   data/recettes.js : plus il y a de recettes, plus c'est varié.
   ========================================================= */

(() => {

  /* ---------- 1. LES ÉLÉMENTS ET RÉGLAGES ---------- */

  const zone = document.getElementById("quiz-contenu");
  if (!zone || typeof RECETTES === "undefined") return;

  const NB_QUESTIONS = 5;
  const recettes = RECETTES.filter((r) => r.pays && r.plat);
  // ★ LANGUES : les réponses "pays" sont des codes de pays (le nom est écrit à l'affichage)
  const paysUniques = [...new Set(recettes.map((r) => r.code))];

  // ★ LANGUES : raccourcis vers les traductions (data/traductions.js)
  const t = (cle, valeurs) => (window.Langue ? Langue.t(cle, valeurs) : cle);
  const enLangue = (valeur) => (window.Langue ? Langue.texte(valeur) : valeur);
  const nomPays = (code) => {
    const recette = recettes.find((r) => r.code === code);
    return enLangue(recette.pays);
  };

  // Le prénom du passeport s'écrit en haut de la fiche
  try {
    const passeport = JSON.parse(localStorage.getItem("carnet-saveurs-passeport"));
    if (passeport && passeport.prenom) document.getElementById("quiz-nom").textContent = passeport.prenom;
  } catch (erreur) {
    // pas de passeport : on laisse les pointillés
  }


  /* ---------- 2. PETITS OUTILS ---------- */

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

  // Pour utiliser un texte dans une recherche sans que ses symboles posent problème
  function echapper(texte) {
    return texte.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  // Cache le nom du pays et du plat dans un texte (pour ne pas donner la réponse)
  function masquer(texte, recette) {
    let resultat = texte;
    const pays = enLangue(recette.pays);
    [enLangue(recette.plat), pays].forEach((mot) => {
      resultat = resultat.replace(new RegExp(echapper(mot), "gi"), "…");
    });
    // "Italie" cache aussi "Italiens", "Grèce" cache aussi "grec"…
    [pays.slice(0, 4), normaliser(pays).slice(0, 4)].forEach((debut) => {
      resultat = resultat.replace(new RegExp(echapper(debut) + "\\p{L}*", "giu"), "…");
    });
    return resultat;
  }

  // Garde le début d'un texte long
  function raccourcir(texte) {
    const debut = texte.split(/[.;:!?]\s/)[0];
    return debut.length > 110 ? debut.slice(0, 107) + "…" : debut;
  }

  // Les réponses possibles : la bonne + quelques autres pays (des codes)
  function choixDePays(bonPays) {
    const autres = melanger(paysUniques.filter((p) => p !== bonPays)).slice(0, 3);
    return melanger([bonPays, ...autres]);
  }


  /* ---------- 3. LES TYPES DE QUESTIONS ---------- */
  // Chaque "générateur" fabrique une question à partir d'une recette
  // (ou renvoie null s'il n'a pas ce qu'il faut).
  // ★ LANGUES : une question garde des codes (pays, recettes, catégories) ;
  // "texte()" et "libelle()" l'écrivent dans la langue choisie au moment de l'afficher.

  const assezDePays = paysUniques.length >= 3;
  const libellePays = (code) => nomPays(code);

  const GENERATEURS = [
    // De quel pays vient ce plat ?
    (r) => assezDePays && {
      type: "pays",
      recette: r,
      texte: () => t("quiz.question.pays", { plat: enLangue(r.plat) }),
      choix: choixDePays(r.code),
      bonne: r.code,
      libelle: libellePays
    },

    // Où dit-on bonjour comme ça ?
    (r) => assezDePays && r.bonjour && {
      type: "bonjour",
      recette: r,
      texte: () => t("quiz.question.bonjour", {
        bonjour: r.bonjour,
        prononciation: r.bonjourPrononciation ? ` (${r.bonjourPrononciation})` : ""
      }),
      choix: choixDePays(r.code),
      bonne: r.code,
      libelle: libellePays
    },

    // Un fun fact (on cache le nom du pays et du plat)
    (r) => {
      const nombreDeFaits = (enLangue(r.funFacts) || []).length;
      if (!assezDePays || !nombreDeFaits) return null;
      const numeroFait = Math.floor(Math.random() * nombreDeFaits); // le même fait, quelle que soit la langue
      return {
        type: "funfact",
        recette: r,
        texte: () => {
          const faits = enLangue(r.funFacts) || [];
          return t("quiz.question.funfact", { fait: masquer(faits[numeroFait] || faits[0] || "", r) });
        },
        choix: choixDePays(r.code),
        bonne: r.code,
        libelle: libellePays
      };
    },

    // La ville de l'étudiant·e
    (r) => assezDePays && r.ville && !r.villeRegion && r.etudiant && {
      type: "ville",
      recette: r,
      texte: () => t("quiz.question.ville", { etudiant: r.etudiant, ville: enLangue(r.ville) }),
      choix: choixDePays(r.code),
      bonne: r.code,
      libelle: libellePays
    },

    // À quelle occasion mange-t-on ce plat ? (les réponses sont des recettes)
    (r) => {
      if (!r.occasions) return null;
      const occasion = (x) => raccourcir(enLangue(x.occasions));
      const autres = melanger(recettes.filter((x) => x !== r && x.occasions && occasion(x) !== occasion(r)))
        .slice(0, 2);
      if (autres.length < 2) return null;
      return {
        type: "occasion",
        recette: r,
        texte: () => t("quiz.question.occasion", { plat: enLangue(r.plat), pays: enLangue(r.pays) }),
        // (des identifiants de recettes : un pays peut avoir plusieurs recettes)
        choix: melanger([r.id, ...autres.map((x) => x.id)]),
        bonne: r.id,
        libelle: (id) => occasion(recettes.find((x) => x.id === id))
      };
    },

    // Entrée, plat ou dessert ?
    (r) => {
      const categories = ["entree", "plat", "dessert"];
      const bonne = normaliser(r.categorie);
      if (!categories.includes(bonne)) return null;
      return {
        type: "categorie",
        recette: r,
        texte: () => t("quiz.question.categorie", { plat: enLangue(r.plat), pays: enLangue(r.pays) }),
        choix: categories,
        bonne,
        libelle: (cle) => t(`quiz.choix.${cle}`)
      };
    }
  ];

  // Fabrique une partie : jusqu'à 5 questions, les plus variées possible
  function creerPartie() {
    const toutes = melanger(recettes.flatMap((r) => GENERATEURS.map((g) => g(r)).filter(Boolean)));
    const partie = [];

    // On essaie d'abord : types différents, et pas trop souvent la même recette
    const regles = [
      (q, types, recs) => !types.has(q.type) && (recs.get(q.recette) || 0) < 1,
      (q, types, recs) => (recs.get(q.recette) || 0) < 2,
      () => true
    ];
    regles.forEach((regle) => {
      toutes.forEach((q) => {
        if (partie.length >= NB_QUESTIONS || partie.includes(q)) return;
        const types = new Set(partie.map((x) => x.type));
        const recs = new Map();
        partie.forEach((x) => recs.set(x.recette, (recs.get(x.recette) || 0) + 1));
        if (regle(q, types, recs)) partie.push(q);
      });
    });
    return partie;
  }


  /* ---------- 4. LE DÉROULEMENT DU QUIZ ---------- */

  const SVG_CADRE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path class="quiz__cadre" d="M4 5 C9 3.5 15 4.5 20 4 C20.5 9 19.5 15 20.3 20 C15 20.6 9 19.4 4.2 20.2 C3.6 15 4.6 9 4 5 Z"/></svg>';
  const SVG_COCHE = '<svg class="quiz__marque quiz__marque--juste" viewBox="0 0 24 24" aria-hidden="true"><path pathLength="1" d="M4 13 L10 19 L21 3"/></svg>';
  const SVG_CROIX = '<svg class="quiz__marque quiz__marque--faux" viewBox="0 0 24 24" aria-hidden="true"><path pathLength="1" d="M4 4 L20 20"/><path pathLength="1" d="M20 4 L4 20"/></svg>';

  let partie = [];
  let numero = 0;
  let score = 0;
  let aRepondu = false;
  let ecran = "depart"; // depart | vide | question | fin (pour réécrire l'écran si la langue change)

  function commencer() {
    partie = creerPartie();
    numero = 0;
    score = 0;
    if (!partie.length) {
      ecran = "vide";
      zone.replaceChildren(el("p", "quiz__info", t("quiz.pasAssez")));
      return;
    }
    afficherQuestion();
  }

  function afficherQuestion() {
    const q = partie[numero];
    aRepondu = false;
    ecran = "question";
    zone.replaceChildren();

    zone.append(
      el("p", "quiz__numero", t("quiz.numero", { n: numero + 1, total: partie.length })),
      el("p", "quiz__question", q.texte())
    );

    const liste = el("ul", "quiz__choix");
    q.choix.forEach((choix) => {
      const li = el("li");
      const bouton = el("button", "quiz__reponse");
      bouton.type = "button";
      bouton.dataset.choix = choix;
      const caseCocher = el("span", "quiz__case");
      caseCocher.innerHTML = SVG_CADRE;
      bouton.append(caseCocher, el("span", "quiz__texte", q.libelle(choix)));
      bouton.addEventListener("click", () => repondre(bouton, choix));
      li.append(bouton);
      liste.append(li);
    });
    zone.append(liste);

    const premier = liste.querySelector("button");
    if (premier) premier.focus({ preventScroll: true });
  }

  function repondre(bouton, choix) {
    if (aRepondu) return;
    aRepondu = true;
    const q = partie[numero];
    const juste = choix === q.bonne;

    zone.querySelectorAll(".quiz__reponse").forEach((b) => { b.disabled = true; });

    if (juste) {
      score++;
      bouton.classList.add("est-juste");
      bouton.querySelector(".quiz__case").insertAdjacentHTML("beforeend", SVG_COCHE);
      zone.append(el("span", "quiz__tampon", t("quiz.bravo")));
    } else {
      bouton.classList.add("est-faux");
      bouton.querySelector(".quiz__case").insertAdjacentHTML("beforeend", SVG_CROIX);
      // On montre la bonne réponse
      zone.querySelectorAll(".quiz__reponse").forEach((b) => {
        if (b.dataset.choix === q.bonne) {
          b.classList.add("est-juste");
          b.querySelector(".quiz__case").insertAdjacentHTML("beforeend", SVG_COCHE);
        }
      });
      zone.append(el("p", "quiz__correction", t("quiz.rate", { reponse: q.libelle(q.bonne) })));
    }

    const derniere = numero === partie.length - 1;
    const suivant = el("button", "bouton-papier quiz__suivant", derniere ? t("quiz.voirNote") : t("quiz.suivante"));
    suivant.type = "button";
    suivant.addEventListener("click", () => {
      numero++;
      if (derniere) afficherFin();
      else afficherQuestion();
    });
    zone.append(suivant);
    suivant.focus({ preventScroll: true });
  }

  // Le tampon spécial « Fin connaisseur » (relié au passeport par jeu.js)
  function gagnerFinConnaisseur() {
    if (window.TamponsSpeciaux) {
      return window.TamponsSpeciaux.gagner("fin-connaisseur", "Fin connaisseur");
    }
    // Plan B si jeu.js n'est pas là : on enregistre nous-mêmes
    try {
      const cle = "carnet-saveurs-tampons-speciaux";
      const tampons = JSON.parse(localStorage.getItem(cle)) || [];
      if (tampons.some((t) => t.id === "fin-connaisseur")) return false;
      tampons.push({ id: "fin-connaisseur", nom: "Fin connaisseur", date: new Date().toISOString() });
      localStorage.setItem(cle, JSON.stringify(tampons));
      document.dispatchEvent(new CustomEvent("tampon-special-gagne", { detail: { id: "fin-connaisseur", nom: "Fin connaisseur" } }));
      return true;
    } catch (erreur) {
      return false;
    }
  }

  function commentaire(ratio) {
    if (ratio === 1) return t("quiz.commentaire.parfait");
    if (ratio >= 0.8) return t("quiz.commentaire.excellent");
    if (ratio >= 0.6) return t("quiz.commentaire.pasMal");
    if (ratio >= 0.4) return t("quiz.commentaire.progres");
    return t("quiz.commentaire.monde");
  }

  let tamponNouveau = false; // retenu pour pouvoir réécrire l'écran de fin dans une autre langue

  function afficherFin(dejaAffiche) {
    ecran = "fin";
    const total = partie.length;
    const resultat = el("div", "quiz__resultat");

    // La note entourée au stylo rouge
    const note = el("p", "quiz__note", `${score}/${total}`);
    note.insertAdjacentHTML("afterbegin", '<svg viewBox="0 0 100 60" preserveAspectRatio="none" aria-hidden="true"><path d="M50 4 C80 3 97 14 96 30 C95 48 72 57 46 56 C20 55 3 46 4 29 C5 14 24 5 56 6"/></svg>');
    resultat.append(note, el("p", "quiz__commentaire", commentaire(score / total)));

    // 5/5 : le tampon spécial !
    if (score === total && total >= NB_QUESTIONS) {
      if (!dejaAffiche) tamponNouveau = gagnerFinConnaisseur();
      const tampon = el("div", "quiz__tampon-special");
      tampon.append(el("span", "", t("quiz.tamponSpecial")), el("strong", "", t("special.connaisseur")));
      resultat.append(
        tampon,
        el("p", "quiz__info", tamponNouveau ? t("quiz.tamponGagne") : t("quiz.tamponDeja"))
      );
    } else if (score === total) {
      resultat.append(el("p", "quiz__info", t("quiz.ilFaut5")));
    }

    const rejouer = el("button", "bouton-papier quiz__rejouer", t("quiz.nouvellePartie"));
    rejouer.type = "button";
    rejouer.addEventListener("click", commencer);
    resultat.append(rejouer);

    zone.replaceChildren(resultat);
  }

  // Le bouton de départ
  const boutonCommencer = document.getElementById("quiz-commencer");
  if (boutonCommencer) boutonCommencer.addEventListener("click", commencer);

  // ★ LANGUES : quand la langue change, on réécrit l'écran affiché
  // (une question déjà répondue garde sa correction jusqu'à la question suivante)
  document.addEventListener("langue-changee", () => {
    if (ecran === "vide") zone.replaceChildren(el("p", "quiz__info", t("quiz.pasAssez")));
    else if (ecran === "question" && !aRepondu) afficherQuestion();
    else if (ecran === "fin") afficherFin(true);
  });

})();