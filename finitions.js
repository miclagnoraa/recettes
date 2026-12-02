/* =========================================================
   finitions.js — Étape 10 : écran de chargement, menu,
   accessibilité au clavier
   ========================================================= */

(() => {

  /* ---------- 1. PETIT OUTIL ---------- */

  function el(balise, classe, texte) {
    const element = document.createElement(balise);
    if (classe) element.className = classe;
    if (texte !== undefined && texte !== null) element.textContent = texte;
    return element;
  }


  /* ---------- 2. L'ÉCRAN DE CHARGEMENT ---------- */

  const chargement = document.getElementById("chargement");

  function cacherChargement() {
    if (!chargement || chargement.classList.contains("cache")) return;
    chargement.classList.add("cache");
    setTimeout(() => chargement.remove(), 700);
  }

  // La carte est prête (signal envoyé par script.js) → on enlève l'écran
  document.addEventListener("carte-prete", () => {
    cacherChargement();
    rendreLesPaysAccessibles();
  });

  // Si la carte était déjà prête avant ce fichier
  if (document.querySelector("#carte-svg .pays")) {
    cacherChargement();
    rendreLesPaysAccessibles();
  }

  // Si la carte affiche un message d'erreur, on enlève l'écran pour qu'on le voie
  const surveillance = setInterval(() => {
    if (typeof problemeAffiche !== "undefined" && problemeAffiche) {
      cacherChargement();
      clearInterval(surveillance);
    }
  }, 500);

  // Dans tous les cas, on ne bloque jamais le site plus de 7 secondes
  setTimeout(() => {
    cacherChargement();
    clearInterval(surveillance);
  }, 7000);


  /* ---------- 3. ACCESSIBILITÉ : LES PAYS AU CLAVIER ---------- */
  // Avec la touche Tab on peut atteindre les pays avec recette,
  // et les ouvrir avec Entrée ou Espace.

  function rendreLesPaysAccessibles() {
    if (typeof groupePays === "undefined" || typeof recettesParCode === "undefined") return;

    // La carte n'est plus une simple "image" : elle contient des boutons
    const carteSvg = document.getElementById("carte-svg");
    if (carteSvg) carteSvg.setAttribute("role", "group");

    groupePays.selectAll(".pays--recette").each(function (d) {
      if (this.dataset.accessible) return;
      const recette = recettesParCode.get(d.id);
      if (!recette) return;
      this.dataset.accessible = "oui";
      this.setAttribute("tabindex", "0");
      this.setAttribute("role", "button");
      this.setAttribute("aria-label", `${recette.pays} : ${recette.plat}. Ouvrir le carnet`);
      this.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          if (typeof clicSurPays === "function") clicSurPays({ clientX: 0, clientY: 0 }, d);
        }
      });
    });
  }


  /* ---------- 4. LE LIEN "ALLER À LA CARTE" (pour le clavier) ---------- */

  if (document.getElementById("carte")) {
    const lien = el("a", "lien-evitement", "Aller directement à la carte");
    lien.href = "#carte";
    document.body.prepend(lien);
  }


  /* ---------- 5. LE MENU / SOMMAIRE ---------- */
  // court = texte des onglets sur ordinateur, nom = texte du menu sur téléphone

  const SECTIONS = [
    { id: "carte",             nom: "La carte",           court: "Carte",     couleur: "#1F5F8B" },
    { id: "titre-passeport",   nom: "Mon passeport",      court: "Passeport", couleur: "#2A6E9C" },
    { id: "jeu",               nom: "La course",          court: "Jeu",       couleur: "#C8643B" },
    { id: "titre-chef",        nom: "Recette du mois",    court: "Du mois",   couleur: "#C9962E" },
    { id: "titre-mur",         nom: "Les étudiant·es",    court: "Mur",       couleur: "#7A8B4A" },
    { id: "titre-valise",      nom: "Prépare ta valise",  court: "Valise",    couleur: "#8A5A36" },
    { id: "quiz",              nom: "Le quiz",            court: "Quiz",      couleur: "#C2457A" },
    { id: "titre-guide",       nom: "Le guide papier",    court: "Guide",     couleur: "#9C4826" },
    { id: "boite-aux-lettres", nom: "Envoyer ma recette", court: "Lettre",    couleur: "#1E2A3A" }
  ].filter((section) => document.getElementById(section.id));

  if (SECTIONS.length) {
    const nav = el("nav", "navigation");
    nav.setAttribute("aria-label", "Sommaire du site");

    // Le bouton boussole (visible sur téléphone)
    const bouton = el("button", "navigation__bouton");
    bouton.type = "button";
    bouton.setAttribute("aria-expanded", "false");
    bouton.setAttribute("aria-controls", "navigation-liste");
    bouton.setAttribute("aria-label", "Ouvrir le sommaire");
    bouton.innerHTML = `<svg viewBox="-20 -20 40 40" aria-hidden="true">
        <circle r="17" fill="none" stroke="#4A3424" stroke-width="2"/>
        <polygon points="0,-13 4,0 -4,0" fill="#C8643B"/>
        <polygon points="0,13 4,0 -4,0" fill="#1F5F8B"/>
        <circle r="2.2" fill="#E8B64A"/>
      </svg>`;

    const liste = el("ul", "navigation__liste");
    liste.id = "navigation-liste";

    SECTIONS.forEach((section) => {
      const li = el("li");
      const lien = el("a", "navigation__lien");
      lien.href = `#${section.id}`;
      lien.dataset.cible = section.id;
      lien.style.setProperty("--couleur", section.couleur);
      lien.append(el("span", "navigation__court", section.court), el("span", "navigation__long", section.nom));
      lien.addEventListener("click", fermerMenu);
      li.append(lien);
      liste.append(li);
    });

    nav.append(bouton, liste);
    document.body.append(nav);

    function ouvrirMenu() {
      nav.classList.add("est-ouverte");
      bouton.setAttribute("aria-expanded", "true");
      bouton.setAttribute("aria-label", "Fermer le sommaire");
    }
    function fermerMenu() {
      nav.classList.remove("est-ouverte");
      bouton.setAttribute("aria-expanded", "false");
      bouton.setAttribute("aria-label", "Ouvrir le sommaire");
    }

    bouton.addEventListener("click", () => {
      if (nav.classList.contains("est-ouverte")) fermerMenu();
      else ouvrirMenu();
    });
    // Fermer avec Échap, ou en cliquant ailleurs
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && nav.classList.contains("est-ouverte")) {
        fermerMenu();
        bouton.focus();
      }
    });
    document.addEventListener("click", (event) => {
      if (nav.classList.contains("est-ouverte") && !nav.contains(event.target)) fermerMenu();
    });

    // L'onglet de la section qu'on est en train de regarder est mis en avant
    if ("IntersectionObserver" in window) {
      const liens = liste.querySelectorAll(".navigation__lien");
      const observateur = new IntersectionObserver((entrees) => {
        entrees.forEach((entree) => {
          if (!entree.isIntersecting) return;
          liens.forEach((lien) => {
            const estActif = lien.dataset.cible === entree.target.id;
            lien.classList.toggle("actif", estActif);
            if (estActif) lien.setAttribute("aria-current", "true");
            else lien.removeAttribute("aria-current");
          });
        });
      }, { rootMargin: "-40% 0px -55% 0px" });
      SECTIONS.forEach((section) => observateur.observe(document.getElementById(section.id)));
    }
  }


  /* ---------- 6. PERFORMANCE : IMAGES CHARGÉES QUAND ON LES VOIT ---------- */

  document.querySelectorAll("img:not([loading])").forEach((image) => {
    image.loading = "lazy";
  });

})();