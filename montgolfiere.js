/* =========================================================
   montgolfiere.js — « Retour en haut » en montgolfière
   Au clic : elle tangue, allume son brûleur et s'envole pendant
   que la page remonte. Elle revient ensuite se poser à sa place.
   Si la personne a demandé moins d'animations, on laisse le
   lien normal (#top) faire son travail.
   ========================================================= */

(() => {

  const lien = document.querySelector("a.montgolfiere");
  const dessin = lien && lien.querySelector("svg");
  if (!dessin || !dessin.animate) return;

  const reduit = window.matchMedia("(prefers-reduced-motion: reduce)");
  const DECOLLAGE = 900;       // elle tangue sur place (en millisecondes)
  const REMONTEE = 3000;       // durée de la remontée de la page
  const ABSENCE = 3000;        // temps passé hors de l'écran avant de revenir

  const attendre = (ms) => new Promise((resolve) => setTimeout(resolve, ms));


  /* ---------- 1. LA PAGE REMONTE EN DOUCEUR ---------- */

  let remontee = 0; // le numéro de la remontée en cours (une nouvelle remplace l'ancienne)

  function remonterLaPage() {
    const numero = ++remontee;
    const depart = window.scrollY;
    const debut = performance.now();

    // Si la personne fait défiler elle-même, on lui rend la main
    const arreter = () => { if (numero === remontee) remontee++; };
    const gestes = ["wheel", "touchstart", "keydown"];
    gestes.forEach((geste) => window.addEventListener(geste, arreter, { passive: true }));

    function etape(temps) {
      const p = Math.min(1, Math.max(0, (temps - debut) / REMONTEE));
      const avancee = p < 0.5 ? 4 * p ** 3 : 1 - (-2 * p + 2) ** 3 / 2; // doux au départ et à l'arrivée
      if (numero === remontee) {
        window.scrollTo({ top: depart * (1 - avancee), behavior: "instant" });
        if (p < 1) {
          requestAnimationFrame(etape);
          return;
        }
      }
      gestes.forEach((geste) => window.removeEventListener(geste, arreter));
    }
    requestAnimationFrame(etape);
  }


  /* ---------- 2. LE VOL ---------- */

  async function senvoler() {
    // Une copie du dessin vole au-dessus de la page, pour ne pas défiler avec elle
    const place = dessin.getBoundingClientRect();
    const copie = dessin.cloneNode(true);
    copie.classList.add("montgolfiere-en-vol");
    Object.assign(copie.style, { left: `${place.left}px`, top: `${place.top}px`, width: `${place.width}px` });
    document.body.append(copie);
    lien.classList.add("est-partie");

    // Elle tangue légèrement…
    await copie.animate(
      [
        { transform: "translate(0, 0) rotate(0deg)" },
        { transform: "translate(0, -4px) rotate(-7deg)" },
        { transform: "translate(0, -8px) rotate(6deg)" },
        { transform: "translate(0, -14px) rotate(-3deg)" }
      ],
      { duration: DECOLLAGE, easing: "ease-in-out", fill: "forwards" }
    ).finished;

    // … puis s'envole en dérivant vers le milieu de l'écran, et sort par le haut
    const derive = Math.min(140, window.innerWidth * 0.15) * (place.left > window.innerWidth / 2 ? -1 : 1);
    const hauteur = place.bottom + 60;
    await copie.animate(
      [
        { transform: "translate(0, -14px) rotate(-3deg)" },
        { transform: `translate(${derive * 0.6}px, ${-hauteur * 0.4}px) rotate(5deg)`, offset: 0.45 },
        { transform: `translate(${derive}px, ${-hauteur}px) rotate(-4deg)` }
      ],
      { duration: REMONTEE + 500, easing: "ease-in", fill: "forwards" }
    ).finished;
    copie.remove();

    await attendre(ABSENCE);
    revenir();
  }


  /* ---------- 3. LE RETOUR ---------- */

  // Sa place est tout en bas de la page : elle attend qu'on la voie pour venir se poser
  function revenir() {
    const atterrir = () => {
      lien.classList.remove("est-partie");
      dessin.animate(
        [
          { transform: "translate(70px, -240px) rotate(6deg)", opacity: 0 },
          { transform: "translate(30px, -110px) rotate(-5deg)", opacity: 1, offset: 0.5 },
          { transform: "translate(0, 0) rotate(0deg)", opacity: 1 }
        ],
        { duration: 3200, easing: "ease-out" }
      );
    };
    if (!("IntersectionObserver" in window)) {
      atterrir();
      return;
    }
    const observateur = new IntersectionObserver((entrees) => {
      if (!entrees.some((entree) => entree.isIntersecting)) return;
      observateur.disconnect();
      atterrir();
    });
    observateur.observe(lien);
  }


  /* ---------- 4. LE CLIC ---------- */

  lien.addEventListener("click", async (event) => {
    if (reduit.matches || event.ctrlKey || event.metaKey || event.shiftKey) return; // lien normal
    event.preventDefault();
    if (lien.classList.contains("est-partie")) {
      remonterLaPage(); // elle est déjà en vol : la page remonte quand même
      return;
    }
    senvoler();
    await attendre(DECOLLAGE);
    remonterLaPage();
  });

})();
