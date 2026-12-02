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
  const paysUniques = [...new Set(recettes.map((r) => r.pays))];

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
    [recette.plat, recette.pays].forEach((mot) => {
      resultat = resultat.replace(new RegExp(echapper(mot), "gi"), "…");
    });
    // "Italie" cache aussi "Italiens", "Grèce" cache aussi "grec"…
    [recette.pays.slice(0, 4), normaliser(recette.pays).slice(0, 4)].forEach((debut) => {
      resultat = resultat.replace(new RegExp(echapper(debut) + "\\p{L}*", "giu"), "…");
    });
    return resultat;
  }

  // Garde le début d'un texte long
  function raccourcir(texte) {
    const debut = texte.split(/[.;:!?]\s/)[0];
    return debut.length > 110 ? debut.slice(0, 107) + "…" : debut;
  }

  // Les réponses possibles : la bonne + quelques autres pays
  function choixDePays(bonPays) {
    const autres = melanger(paysUniques.filter((p) => p !== bonPays)).slice(0, 3);
    return melanger([bonPays, ...autres]);
  }


  /* ---------- 3. LES TYPES DE QUESTIONS ---------- */
  // Chaque "générateur" fabrique une question à partir d'une recette
  // (ou renvoie null s'il n'a pas ce qu'il faut).

  const assezDePays = paysUniques.length >= 3;

  const GENERATEURS = [
    // De quel pays vient ce plat ?
    (r) => assezDePays && {
      type: "pays",
      recette: r,
      texte: `De quel pays vient ce plat : « ${r.plat} » ?`,
      choix: choixDePays(r.pays),
      bonne: r.pays
    },

    // Où dit-on bonjour comme ça ?
    (r) => assezDePays && r.bonjour && {
      type: "bonjour",
      recette: r,
      texte: `Dans quel pays dit-on « ${r.bonjour} »${r.bonjourPrononciation ? ` (${r.bonjourPrononciation})` : ""} pour dire bonjour ?`,
      choix: choixDePays(r.pays),
      bonne: r.pays
    },

    // Un fun fact (on cache le nom du pays et du plat)
    (r) => assezDePays && r.funFacts && r.funFacts.length && {
      type: "funfact",
      recette: r,
      texte: `Le savais-tu ? « ${masquer(melanger(r.funFacts)[0], r)} » De quel pays parle-t-on ?`,
      choix: choixDePays(r.pays),
      bonne: r.pays
    },

    // La ville de l'étudiant·e
    (r) => assezDePays && r.ville && r.etudiant && {
      type: "ville",
      recette: r,
      texte: `${r.etudiant} a grandi à ${r.ville}. Dans quel pays se trouve cette ville ?`,
      choix: choixDePays(r.pays),
      bonne: r.pays
    },

    // À quelle occasion mange-t-on ce plat ?
    (r) => {
      if (!r.occasions) return null;
      const bonne = raccourcir(r.occasions);
      const autres = melanger(recettes.filter((x) => x !== r && x.occasions).map((x) => raccourcir(x.occasions)))
        .filter((texte) => texte !== bonne)
        .slice(0, 2);
      if (autres.length < 2) return null;
      return {
        type: "occasion",
        recette: r,
        texte: `Quand mange-t-on « ${r.plat} » (${r.pays}) ?`,
        choix: melanger([bonne, ...autres]),
        bonne
      };
    },

    // Entrée, plat ou dessert ?
    (r) => {
      const noms = { entree: "Une entrée", plat: "Un plat", dessert: "Un dessert" };
      const bonne = noms[normaliser(r.categorie)];
      if (!bonne) return null;
      return {
        type: "categorie",
        recette: r,
        texte: `« ${r.plat} » (${r.pays}), c'est plutôt…`,
        choix: Object.values(noms),
        bonne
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

  function commencer() {
    partie = creerPartie();
    numero = 0;
    score = 0;
    if (!partie.length) {
      zone.replaceChildren(el("p", "quiz__info", "Il n'y a pas encore assez de recettes pour faire un quiz… reviens bientôt !"));
      return;
    }
    afficherQuestion();
  }

  function afficherQuestion() {
    const q = partie[numero];
    aRepondu = false;
    zone.replaceChildren();

    zone.append(
      el("p", "quiz__numero", `Question ${numero + 1} / ${partie.length}`),
      el("p", "quiz__question", q.texte)
    );

    const liste = el("ul", "quiz__choix");
    q.choix.forEach((choix) => {
      const li = el("li");
      const bouton = el("button", "quiz__reponse");
      bouton.type = "button";
      bouton.dataset.choix = choix;
      const caseCocher = el("span", "quiz__case");
      caseCocher.innerHTML = SVG_CADRE;
      bouton.append(caseCocher, el("span", "quiz__texte", choix));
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
      zone.append(el("span", "quiz__tampon", "Bravo !"));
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
      zone.append(el("p", "quiz__correction", `Raté ! La bonne réponse était : ${q.bonne}`));
    }

    const derniere = numero === partie.length - 1;
    const suivant = el("button", "bouton-papier quiz__suivant", derniere ? "Voir ma note →" : "Question suivante →");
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
    if (ratio === 1) return "Sans faute ! Un·e vrai·e fin·e connaisseur·se des saveurs du monde.";
    if (ratio >= 0.8) return "Excellent ! Il ne te manque presque rien.";
    if (ratio >= 0.6) return "Pas mal du tout ! Encore un petit voyage et ce sera parfait.";
    if (ratio >= 0.4) return "Tu progresses… explore encore quelques carnets !";
    return "Le monde est grand ! Lis quelques carnets et reviens tenter ta chance.";
  }

  function afficherFin() {
    const total = partie.length;
    const resultat = el("div", "quiz__resultat");

    // La note entourée au stylo rouge
    const note = el("p", "quiz__note", `${score}/${total}`);
    note.insertAdjacentHTML("afterbegin", '<svg viewBox="0 0 100 60" preserveAspectRatio="none" aria-hidden="true"><path d="M50 4 C80 3 97 14 96 30 C95 48 72 57 46 56 C20 55 3 46 4 29 C5 14 24 5 56 6"/></svg>');
    resultat.append(note, el("p", "quiz__commentaire", commentaire(score / total)));

    // 5/5 : le tampon spécial !
    if (score === total && total >= NB_QUESTIONS) {
      const nouveau = gagnerFinConnaisseur();
      const tampon = el("div", "quiz__tampon-special");
      tampon.append(el("span", "", "❦ Spécial ❦"), el("strong", "", "Fin connaisseur"));
      resultat.append(
        tampon,
        el("p", "quiz__info", nouveau
          ? "Tampon spécial gagné ! Il t'attend dans ton passeport."
          : "Tu avais déjà ce tampon : bravo encore !")
      );
    } else if (score === total) {
      resultat.append(el("p", "quiz__info", "Il faut 5 questions pour décrocher le tampon spécial : reviens quand il y aura plus de recettes !"));
    }

    const rejouer = el("button", "bouton-papier quiz__rejouer", "Nouvelle partie");
    rejouer.type = "button";
    rejouer.addEventListener("click", commencer);
    resultat.append(rejouer);

    zone.replaceChildren(resultat);
  }

  // Le bouton de départ
  const boutonCommencer = document.getElementById("quiz-commencer");
  if (boutonCommencer) boutonCommencer.addEventListener("click", commencer);

})();