/* =========================================================
   lettre.js — La boîte aux lettres (étape 6)
   + l'image de couverture du guide
   ========================================================= */

(() => {

  /* ---------- 1. ★ TON IDENTIFIANT FORMSPREE (à remplacer !) ---------- */
  // Si ton adresse Formspree est https://formspree.io/f/xyzabcde
  // alors ton identifiant est : xyzabcde
  const FORMSPREE_ID = "xvkaedwl";


  /* ---------- 2. LA COUVERTURE DU GUIDE ---------- */
  // Si l'image n'existe pas encore, on la cache : la couverture dessinée reste visible
  document.querySelectorAll("img[data-cacher-si-absente]").forEach((image) => {
    const cacher = () => { image.hidden = true; };
    image.addEventListener("error", cacher);
    if (image.complete && image.naturalWidth === 0) cacher();
  });


  /* ---------- 3. LES ÉLÉMENTS DE LA PAGE ---------- */

  const boite = document.getElementById("boite-bouton");
  const lettre = document.getElementById("lettre");
  if (!boite || !lettre) return;

  const reduit = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const messageEnvoye = document.getElementById("lettre-envoyee");
  const boutonNouvelle = document.getElementById("lettre-nouvelle");
  const zoneErreur = document.getElementById("lettre-erreur");
  const boutonEnvoyer = document.getElementById("lettre-envoyer");
  const texteEnvoyer = boutonEnvoyer.querySelector(".lettre__envoyer-texte");
  const champPrenom = document.getElementById("champ-prenom");
  const signature = document.getElementById("lettre-signature");

  const attendre = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  // La date du jour en haut de la lettre
  document.getElementById("lettre-date").textContent =
    "Le " + new Date().toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });

  // La signature reprend le prénom écrit en haut
  champPrenom.addEventListener("input", () => {
    signature.textContent = champPrenom.value.trim() || "…";
  });


  /* ---------- 4. OUVRIR LA LETTRE ---------- */

  function ouvrirLettre() {
    messageEnvoye.hidden = true;
    boite.classList.remove("drapeau-leve");
    boite.setAttribute("aria-expanded", "true");

    if (lettre.hidden) {
      lettre.getAnimations().forEach((animation) => animation.cancel());
      lettre.hidden = false;
      lettre.classList.remove("deplie");
      void lettre.offsetWidth; // astuce : relance l'animation
      lettre.classList.add("deplie");
    }

    lettre.scrollIntoView({ behavior: reduit ? "auto" : "smooth", block: "start" });
    setTimeout(() => champPrenom.focus({ preventScroll: true }), reduit ? 0 : 700);
  }

  boite.addEventListener("click", ouvrirLettre);
  boutonNouvelle.addEventListener("click", ouvrirLettre);


  /* ---------- 5. LES ERREURS (champ oublié, envoi raté…) ---------- */

  function effacerErreurs() {
    zoneErreur.hidden = true;
    lettre.querySelectorAll(".champ-erreur").forEach((e) => e.classList.remove("champ-erreur"));
  }

  function afficherErreur(message, element) {
    zoneErreur.textContent = "✗ " + message;
    zoneErreur.hidden = false;

    if (element) {
      // Pour une case à cocher, on souligne toute la ligne
      const cible = element.type === "checkbox" ? element.closest("label") : element;
      cible.classList.add("champ-erreur");
      // Le message s'affiche juste sous le champ concerné
      cible.closest(".lettre__bloc").append(zoneErreur);
      cible.scrollIntoView({ behavior: reduit ? "auto" : "smooth", block: "center" });
      const aFocaliser = element.tagName === "FIELDSET" ? element.querySelector("input") : element;
      setTimeout(() => aFocaliser.focus({ preventScroll: true }), reduit ? 0 : 400);
    } else {
      // Erreur générale : le message s'affiche au-dessus du bouton d'envoi
      boutonEnvoyer.before(zoneErreur);
      zoneErreur.scrollIntoView({ behavior: reduit ? "auto" : "smooth", block: "center" });
    }
  }

  // Dès qu'on corrige un champ, son erreur disparaît
  lettre.addEventListener("input", (event) => {
    const enErreur = event.target.closest(".champ-erreur");
    if (enErreur) {
      enErreur.classList.remove("champ-erreur");
      zoneErreur.hidden = true;
    }
  });

  // Vérifie les champs obligatoires (ceux qui ont un attribut data-erreur)
  function verifier() {
    for (const element of lettre.querySelectorAll("[data-erreur]")) {
      let vide;
      if (element.tagName === "FIELDSET") vide = !element.querySelector("input:checked");
      else if (element.type === "checkbox") vide = !element.checked;
      else vide = element.value.trim() === "";
      if (vide) return { element, message: element.dataset.erreur };
    }

    const email = lettre.elements.email;
    const adresse = email.value.trim();
    if (adresse && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(adresse)) {
      return { element: email, message: "Ton adresse e-mail a l'air bizarre… vérifie-la (ou laisse la ligne vide)." };
    }
    return null;
  }


  /* ---------- 6. L'ANIMATION : LA LETTRE SE PLIE ET GLISSE DANS LA BOÎTE ---------- */

  function terminerEnvoi() {
    lettre.hidden = true;
    lettre.classList.remove("deplie");
    lettre.getAnimations().forEach((animation) => animation.cancel());
    boite.setAttribute("aria-expanded", "false");
    boite.classList.add("drapeau-leve", "boite-recoit");   // le drapeau se lève !
    setTimeout(() => boite.classList.remove("boite-recoit"), 700);
    messageEnvoye.hidden = false;
  }

  async function animerEnvoi() {
    if (reduit || !lettre.animate) {
      terminerEnvoi();
      return;
    }

    const plie = "perspective(900px) rotateX(72deg) scale(1, 0.32)";

    // 1. La lettre se plie
    await lettre.animate(
      [
        { transform: "translate(0px, 0px) perspective(900px) rotateX(0deg) scale(1, 1)" },
        { transform: `translate(0px, 0px) ${plie}` }
      ],
      { duration: 650, easing: "ease-in", fill: "forwards" }
    ).finished;

    // 2. On remonte jusqu'à la boîte aux lettres
    boite.scrollIntoView({ behavior: "smooth", block: "center" });
    await attendre(650);

    // 3. La lettre pliée vole jusqu'à la fente de la boîte
    const fente = document.getElementById("boite-fente").getBoundingClientRect();
    const position = lettre.getBoundingClientRect();
    const dx = fente.left + fente.width / 2 - (position.left + position.width / 2);
    const dy = fente.top + fente.height / 2 - (position.top + position.height / 2);

    await lettre.animate(
      [
        { transform: `translate(0px, 0px) ${plie}`, opacity: 1 },
        { transform: `translate(${dx}px, ${dy}px) perspective(900px) rotateX(72deg) scale(0.12, 0.04)`, opacity: 0.3 }
      ],
      { duration: 900, easing: "cubic-bezier(0.5, 0, 0.3, 1)", fill: "forwards" }
    ).finished;

    // 4. Elle est dans la boîte : le drapeau se lève
    terminerEnvoi();
  }


  /* ---------- 7. L'ENVOI AVEC FORMSPREE ---------- */

  lettre.addEventListener("submit", async (event) => {
    event.preventDefault(); // on gère l'envoi nous-mêmes (sans changer de page)
    effacerErreurs();

    // Un champ obligatoire est vide ?
    const probleme = verifier();
    if (probleme) {
      afficherErreur(probleme.message, probleme.element);
      return;
    }

    // L'identifiant Formspree n'a pas encore été collé ?
    if (!FORMSPREE_ID || FORMSPREE_ID.startsWith("COLLE")) {
      afficherErreur("La boîte aux lettres n'est pas encore reliée à la poste : il manque l'identifiant Formspree dans lettre.js.");
      return;
    }

    boutonEnvoyer.disabled = true;
    texteEnvoyer.textContent = "Le facteur arrive…";

    // On prépare le contenu de la lettre
    const contenu = new FormData(lettre);
    if (!contenu.has("vegetarien")) contenu.append("vegetarien", "non");
    contenu.append("_subject", `Nouvelle recette : ${lettre.elements.plat.value.trim()} (${lettre.elements.pays.value.trim()})`);

    try {
      const reponse = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: "POST",
        body: contenu,
        headers: { Accept: "application/json" }
      });
      if (!reponse.ok) throw new Error(`Formspree a répondu ${reponse.status}`);

      await animerEnvoi();
      lettre.reset();
      signature.textContent = "…";
    } catch (erreur) {
      console.error(erreur);
      afficherErreur("Le facteur s'est perdu en chemin… Vérifie ta connexion internet et réessaie. Ta lettre n'a pas été effacée !");
    } finally {
      boutonEnvoyer.disabled = false;
      texteEnvoyer.textContent = "Glisser dans la boîte";
    }
  });

})();