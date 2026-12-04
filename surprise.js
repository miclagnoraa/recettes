/* =========================================================
   surprise.js — Le voyage surprise (étape 5)
   La boussole s'affole, s'arrête, la carte zoome vers un pays
   au hasard, puis le carnet s'ouvre.
   Il utilise la carte de script.js (chargé avant lui).
   ========================================================= */

(() => {

  const bouton = document.getElementById("boussole-surprise");
  const aiguille = document.getElementById("boussole-surprise-aiguille");
  if (!bouton || !aiguille) return;

  const reduit = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const texteBouton = bouton.querySelector(".boussole-surprise__texte");
  // ★ LANGUES : le texte normal du bouton, dans la langue choisie
  const texteNormal = () => (window.Langue ? Langue.t("surprise.bouton") : "Voyage surprise !");

  let enCours = false;
  let dernierCode = null;  // pour ne pas retomber deux fois de suite sur le même pays
  let angleActuel = 0;


  /* ---------- 1. CHOISIR UN PAYS AU HASARD ---------- */

  // Les pays avec recette qui sont bien dessinés sur la carte
  // (« recette » = le pays, avec sa liste de recettes : le carnet s'ouvre sur sa couverture)
  function paysDisponibles() {
    if (typeof groupePays === "undefined" || typeof paysParCode === "undefined") return [];
    return groupePays.selectAll(".pays--recette").data()
      .map((d) => ({ d, recette: paysParCode.get(d.id) }))
      .filter((p) => p.recette)
      // ★ FILTRES : seulement les pays qui correspondent aux filtres actifs
      .filter((p) => !window.Filtres || Filtres.garde(p.recette));
  }

  function choisirPays() {
    const tous = paysDisponibles();
    if (!tous.length) return null;

    // En priorité : les pays pas encore tamponnés dans le passeport
    const pasTamponnes = tous.filter((p) => !(window.Passeport && window.Passeport.possede(p.recette.code)));
    let choix = pasTamponnes.length ? pasTamponnes : tous;

    // On évite le pays tiré la dernière fois
    if (choix.length > 1) {
      choix = choix.filter((p) => p.recette.code !== dernierCode);
    } else if (choix[0].recette.code === dernierCode && tous.length > 1) {
      choix = tous.filter((p) => p.recette.code !== dernierCode);
    }

    return choix[Math.floor(Math.random() * choix.length)];
  }


  /* ---------- 2. L'AIGUILLE QUI S'AFFOLE ---------- */

  // L'aiguille finit par pointer vers le centre de la carte
  // (là où le pays choisi va arriver après le zoom)
  function angleVersLaCarte() {
    const carte = elementSvg.getBoundingClientRect();
    const boussole = bouton.querySelector("svg").getBoundingClientRect();
    const dx = carte.left + carte.width / 2 - (boussole.left + boussole.width / 2);
    const dy = carte.top + carte.height / 2 - (boussole.top + boussole.height / 2);
    return (Math.atan2(dx, -dy) * 180) / Math.PI - 6; // -6 car la boussole est penchée de 6°
  }

  function faireTournerAiguille(angleFinal) {
    return new Promise((resolve) => {
      if (reduit) {
        angleActuel = angleFinal;
        aiguille.setAttribute("transform", `rotate(${angleFinal})`);
        setTimeout(resolve, 300);
        return;
      }

      const depart = angleActuel;
      const ecart = (((angleFinal - depart) % 360) + 360) % 360;
      const tourTotal = 360 * 5 + ecart;   // 5 tours complets, puis l'angle final
      const duree = 2800;
      const debut = performance.now();

      function etape(temps) {
        const p = Math.min(1, (temps - debut) / duree);
        const ralenti = 1 - Math.pow(1 - p, 3);                       // ralentit à la fin
        const affolement = Math.sin(p * 60) * 28 * Math.pow(1 - p, 2); // tremble au début
        angleActuel = depart + tourTotal * ralenti + affolement;
        aiguille.setAttribute("transform", `rotate(${angleActuel.toFixed(1)})`);

        if (p < 1) {
          requestAnimationFrame(etape);
        } else {
          angleActuel = depart + tourTotal;
          resolve();
        }
      }
      requestAnimationFrame(etape);
    });
  }


  /* ---------- 3. ZOOMER VERS LE PAYS ---------- */

  function zoomerVers(d) {
    const [x, y] = centreDuPays(d);
    const k = 3;
    const transformation = d3.zoomIdentity
      .translate(LARGEUR / 2, HAUTEUR / 2)
      .scale(k)
      .translate(-x, -y);

    return svg.transition()
      .duration(reduit ? 0 : 1500)
      .ease(d3.easeCubicInOut)
      .call(zoom.transform, transformation)
      .end()
      .catch(() => {}); // si on bouge la carte pendant le zoom, on continue quand même
  }


  /* ---------- 4. LE VOYAGE SURPRISE COMPLET ---------- */

  function afficherMessage(texte) {
    texteBouton.textContent = texte;
    setTimeout(() => { texteBouton.textContent = texteNormal(); }, 2500);
  }

  async function lancerVoyageSurprise() {
    if (enCours) return;
    const sceneCarnet = document.getElementById("carnet-scene");
    if (sceneCarnet && !sceneCarnet.hidden) return; // un carnet est déjà ouvert

    const choix = choisirPays();
    if (!choix) {
      // Pas de pays : la carte n'est pas prête, ou aucun ne correspond aux filtres
      const carteDessinee = typeof groupePays !== "undefined" && !groupePays.selectAll(".pays--recette").empty();
      const cle = carteDessinee ? "surprise.aucun" : "surprise.attente";
      afficherMessage(window.Langue ? Langue.t(cle) : "La carte se déplie…");
      return;
    }

    enCours = true;
    dernierCode = choix.recette.code;
    bouton.classList.add("en-cours");
    bouton.setAttribute("aria-busy", "true");

    // On s'assure que la carte est bien visible
    document.getElementById("carte").scrollIntoView({ behavior: reduit ? "auto" : "smooth", block: "center" });

    // 1. L'aiguille s'affole puis s'arrête
    await faireTournerAiguille(angleVersLaCarte());
    // 2. La carte zoome vers le pays
    await zoomerVers(choix.d);
    // 3. Le trajet en pointillés, puis le carnet s'ouvre
    ouvertureEnCours = true;
    await tracerTrajet(choix.d);
    ouvrirCarnet(window.Filtres ? Filtres.cible(choix.recette) : choix.recette);
    ouvertureEnCours = false;

    bouton.classList.remove("en-cours");
    bouton.removeAttribute("aria-busy");
    enCours = false;
  }

  bouton.addEventListener("click", lancerVoyageSurprise);

  // La recherche (filtres.js) utilise le même zoom
  window.zoomerVersPays = zoomerVers;

})();