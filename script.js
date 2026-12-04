/* =========================================================
   script.js — Le Carnet des Saveurs du Monde
   Étape 1 : la carte interactive, le bateau, la parallaxe
   Étape 2 : le carnet de voyage
   ========================================================= */


/* ---------- 0. DIAGNOSTIC : le message de la carte dit ce qui ne va pas ---------- */

const chargement = document.getElementById("carte-chargement");
let problemeAffiche = false;

// ★ LANGUES : raccourcis vers les traductions (data/traductions.js + langue.js)
// trad("cle") = un texte de l'interface ; enLangue(recette.plat) = un texte de recette
const trad = (cle, valeurs) => (window.Langue ? Langue.t(cle, valeurs) : cle);
const enLangue = (valeur) => (window.Langue ? Langue.texte(valeur) : valeur);

// Affiche un message d'erreur à la place de "Je déplie la carte…"
function afficherProbleme(message) {
  problemeAffiche = true;
  chargement.hidden = false;
  chargement.style.animation = "none";
  chargement.textContent = trad("erreur.oups", { message });
}

// Si ce texte s'affiche, c'est que script.js est bien lu
chargement.textContent = trad("carte.cherche");

// N'importe quelle erreur de code s'affichera sur la carte
window.addEventListener("error", (event) => {
  if (problemeAffiche) return;
  const fichier = (event.filename || "").split("/").pop() || trad("erreur.unFichier");
  afficherProbleme(trad("erreur.code", { fichier, ligne: event.lineno, message: event.message }));
});

// Vérifie que D3 et topojson sont bien arrivés depuis Internet
if (typeof d3 === "undefined" || typeof topojson === "undefined") {
  afficherProbleme(trad("erreur.d3"));
  throw new Error("D3 ou topojson manquant");
}

// Vérifie que le fichier des recettes a bien été trouvé
if (typeof RECETTES === "undefined" || typeof PAYS === "undefined") {
  afficherProbleme(trad("erreur.recettes"));
  throw new Error("RECETTES manquant");
}

// Si la carte met plus de 10 secondes, on prévient
const minuteurLent = setTimeout(() => {
  afficherProbleme(trad("erreur.lent"));
}, 10000);


/* ---------- 1. RÉGLAGES GÉNÉRAUX ---------- */

// La personne a-t-elle demandé moins d'animations dans ses réglages ?
const mouvementReduit = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// ★ On range les pays dans un "dictionnaire" : code du pays → le pays (avec sa liste de recettes).
const paysParCode = new Map(PAYS.map((pays) => [pays.code, pays]));

// ★ NOUVEAU : petite fonction pratique pour créer un élément HTML
function el(balise, classe, texte) {
  const element = document.createElement(balise);
  if (classe) element.className = classe;
  if (texte !== undefined && texte !== null) element.textContent = texte;
  return element;
}


/* ---------- 2. LES ÉLÉMENTS DE LA PAGE ---------- */

const conteneurCarte = document.getElementById("carte");
const elementSvg = document.getElementById("carte-svg");
const etiquette = document.getElementById("etiquette-pays");
const noteCarte = document.getElementById("note-carte");

// ★ NOUVEAU : les éléments du carnet
const scene = document.getElementById("carnet-scene");
const carnet = document.getElementById("carnet");
const livre = document.getElementById("carnet-livre");
const slotGauche = document.getElementById("slot-gauche");
const slotDroite = document.getElementById("slot-droite");
const ongletsCarnet = document.getElementById("carnet-onglets");
const boutonPrecedent = carnet.querySelector('[data-action="precedente"]');
const boutonSuivant = carnet.querySelector('[data-action="suivante"]');
const trajet = d3.select("#carte-trajet");


/* ---------- 3. TAILLE ET PROJECTION DE LA CARTE ---------- */

// On mesure le SVG pour garder les bonnes proportions (carré sur téléphone, large sur ordinateur)
const tailleSvg = elementSvg.getBoundingClientRect();
const LARGEUR = 1000;
const HAUTEUR = Math.round(LARGEUR * (tailleSvg.height / tailleSvg.width)) || 600;

// D3 "sélectionne" le SVG pour pouvoir dessiner dedans
const svg = d3.select(elementSvg).attr("viewBox", `0 0 ${LARGEUR} ${HAUTEUR}`);

// La projection = la façon d'aplatir la Terre ronde sur un écran plat
const projection = d3.geoNaturalEarth1()
  .fitExtent([[20, 20], [LARGEUR - 20, HAUTEUR - 20]], { type: "Sphere" });

// "chemin" transforme des coordonnées géographiques en dessin SVG
const chemin = d3.geoPath(projection);


/* ---------- 4. LES CALQUES DE LA CARTE (du fond vers le dessus) ---------- */

// Définitions : dégradé de la mer + forme du globe (pour "découper" les lignes)
const defs = svg.append("defs");

const degradeMer = defs.append("radialGradient").attr("id", "degrade-mer");
degradeMer.append("stop").attr("offset", "0%").attr("stop-color", "#CFE6F0");
degradeMer.append("stop").attr("offset", "70%").attr("stop-color", "#8EC5E0");
degradeMer.append("stop").attr("offset", "100%").attr("stop-color", "#5E9CC2");

defs.append("clipPath").attr("id", "clip-globe")
  .append("path").datum({ type: "Sphere" }).attr("d", chemin);

// Ce groupe contient tout ce qui bouge quand on zoome
const coucheZoom = svg.append("g").attr("class", "couche-zoom");

// La mer (fond bleu + lavis par-dessus)
coucheZoom.append("path").datum({ type: "Sphere" }).attr("class", "mer").attr("d", chemin);
// On garde le lavis dans une variable pour pouvoir le cacher pendant le zoom
const merLavis = coucheZoom.append("path").datum({ type: "Sphere" }).attr("class", "mer-lavis").attr("d", chemin);

// La grille des latitudes et longitudes (tous les 10°)
coucheZoom.append("path").datum(d3.geoGraticule10()).attr("class", "graticule").attr("d", chemin);

// Lignes de navigation : des rayons qui partent de deux points, comme sur les cartes anciennes
const lignesNavigation = coucheZoom.append("g")
  .attr("class", "lignes-navigation")
  .attr("clip-path", "url(#clip-globe)");

[[-35, 25], [70, -5]].forEach(([longitude, latitude]) => {
  const [cx, cy] = projection([longitude, latitude]);
  for (let i = 0; i < 16; i++) {
    const angle = (i * Math.PI) / 8;
    lignesNavigation.append("line")
      .attr("x1", cx).attr("y1", cy)
      .attr("x2", cx + Math.cos(angle) * 1500)
      .attr("y2", cy + Math.sin(angle) * 1500);
  }
  lignesNavigation.append("circle").attr("cx", cx).attr("cy", cy).attr("r", 3);
});

// Le groupe qui recevra les pays (rempli plus bas, une fois la carte chargée)
const groupePays = coucheZoom.append("g").attr("class", "groupe-pays");

// La route du bateau : de Lisbonne jusqu'aux Caraïbes
const route = coucheZoom.append("path")
  .datum({ type: "LineString", coordinates: [[-11, 38], [-25, 33], [-40, 27], [-55, 21], [-62.5, 15]] })
  .attr("class", "route-bateau")
  .attr("d", chemin);

// Le petit bateau (dessiné à la main en SVG)
const bateau = coucheZoom.append("g").attr("class", "bateau");
const dessinBateau = bateau.append("g");
dessinBateau.append("path").attr("d", "M-14,9 q3,-2 6,0 t6,0 t6,0 t6,0")        // vaguelettes
  .attr("fill", "none").attr("stroke", "#1F5F8B").attr("stroke-width", 1.2);
dessinBateau.append("path").attr("d", "M-12,0 L12,0 L8,6 L-8,6 Z")              // coque
  .attr("fill", "#4A3424");
dessinBateau.append("path").attr("d", "M0,0 L0,-18")                              // mât
  .attr("stroke", "#4A3424").attr("stroke-width", 1.5);
dessinBateau.append("path").attr("d", "M1,-17 Q11,-9 1,-2 Z")                     // voile
  .attr("fill", "#F7F3EA").attr("stroke", "#4A3424").attr("stroke-width", 1);
dessinBateau.append("path").attr("d", "M0,-18 L-6,-16 L0,-14 Z")                  // fanion
  .attr("fill", "#C8643B");

// Le contour du globe, par-dessus tout
coucheZoom.append("path").datum({ type: "Sphere" }).attr("class", "contour-globe").attr("d", chemin);


/* ---------- 5. ZOOM ET DÉPLACEMENT (souris + doigts) ---------- */

// Pendant que la carte bouge, on enlève les effets lourds
// (lavis de la mer + aquarelle des pays), puis on les remet quand on lâche.
let minuteurFinZoom;

function allegerCarte(actif) {
  merLavis.style("visibility", actif ? "hidden" : null);
  groupePays.selectAll(".pays--recette").style("filter", actif ? "none" : null);
}

const zoom = d3.zoom()
  .scaleExtent([1, 8])                          // zoom minimum et maximum
  .translateExtent([[0, 0], [LARGEUR, HAUTEUR]]) // on ne peut pas "perdre" la carte
  .clickDistance(4)                             // un petit glissement compte encore comme un clic
  .on("start", () => {
    clearTimeout(minuteurFinZoom);
    allegerCarte(true);
  })
  .on("zoom", (event) => {
    coucheZoom.attr("transform", event.transform);
    // On transmet le niveau de zoom au CSS pour garder des traits fins
    elementSvg.style.setProperty("--k", event.transform.k);
    cacherEtiquette();
  })
  .on("end", () => {
    minuteurFinZoom = setTimeout(() => allegerCarte(false), 200);
  });

svg.call(zoom);

// Sur téléphone (carte haute), on commence zoomé sur l'Europe et la Méditerranée
let transformDepart = d3.zoomIdentity;
if (HAUTEUR > LARGEUR * 0.8) {
  const [ex, ey] = projection([15, 40]);
  const k = 1.8;
  transformDepart = d3.zoomIdentity
    .translate(LARGEUR / 2, HAUTEUR / 2)
    .scale(k)
    .translate(-ex, -ey);
}
svg.call(zoom.transform, transformDepart);

// Les boutons-tampons
const dureeZoom = mouvementReduit ? 0 : 500;
document.getElementById("zoom-plus").addEventListener("click", () => {
  svg.transition().duration(dureeZoom).call(zoom.scaleBy, 1.6);
});
document.getElementById("zoom-moins").addEventListener("click", () => {
  svg.transition().duration(dureeZoom).call(zoom.scaleBy, 1 / 1.6);
});
document.getElementById("zoom-reset").addEventListener("click", () => {
  svg.transition().duration(dureeZoom).call(zoom.transform, transformDepart);
});


/* ---------- 6. CHARGEMENT DES PAYS DEPUIS INTERNET ---------- */

chargement.textContent = trad("carte.deplie");

d3.json("https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json")
  .then((monde) => {
    clearTimeout(minuteurLent);

    // On transforme le format compact "TopoJSON" en liste de pays
    const pays = topojson.feature(monde, monde.objects.countries).features
      .filter((d) => d.id !== "010"); // on retire l'Antarctique (trop grand en bas)

    chargement.hidden = true;
    dessinerPays(pays);
    lancerBateau();
        // ★ ÉTAPE 5 : on prévient le passeport et la boussole que la carte est prête
    document.dispatchEvent(new Event("carte-prete"));
  })
  .catch((erreur) => {
    clearTimeout(minuteurLent);
    console.error(erreur);
    afficherProbleme(trad("erreur.telechargement"));
  });


/* ---------- 7. DESSIN DES PAYS ---------- */

function dessinerPays(listePays) {
  const chemins = groupePays.selectAll("path")
    .data(listePays)
    .join("path")
    .attr("d", chemin)
    // Classe spéciale si le pays a une recette
    .attr("class", (d) => (paysParCode.has(d.id) ? "pays pays--recette" : "pays"))
    // On donne sa couleur aquarelle au pays avec recette
    .each(function (d) {
      const pays = paysParCode.get(d.id);
      if (pays) {
        this.style.setProperty("--couleur", `var(--${pays.couleur})`);
      }
    })
    // Survol à la souris : on affiche le nom
    .on("pointerenter", function (event, d) {
      if (event.pointerType === "mouse") {
        d3.select(this).raise(); // passe le pays au premier plan pour qu'il "se soulève"
        afficherEtiquette(event, d);
      }
    })
    .on("pointermove", (event) => {
      if (event.pointerType === "mouse") placerEtiquette(event);
    })
    .on("pointerleave", cacherEtiquette)
    // Clic (ou tap sur téléphone)
    .on("click", clicSurPays);

  dessinerNombresDeRecettes(listePays);

  // -- Animation d'arrivée : les contours se dessinent à l'encre --
  if (mouvementReduit) {
    revelerCouleurs();
    return;
  }

  chemins.each(function (d, i) {
    const longueur = this.getTotalLength();
    d3.select(this)
      .attr("stroke-dasharray", `${longueur} ${longueur}`)
      .attr("stroke-dashoffset", longueur)
      .transition()
      .delay(i * 8)
      .duration(1600)
      .ease(d3.easeCubicInOut)
      .attr("stroke-dashoffset", 0)
      .on("end", function () {
        // Une fois dessiné, on enlève le pointillé pour un trait normal
        d3.select(this).attr("stroke-dasharray", null).attr("stroke-dashoffset", null);
      });
  });

  // Puis l'aquarelle se répand
  setTimeout(revelerCouleurs, 2600);
}

// ★ Un petit chiffre manuscrit entouré sur les pays qui ont plusieurs recettes (ex : « 4 »)
// Il est posé près du centre du pays, grandit avec le zoom et ne gêne pas les clics.
const groupeNombres = coucheZoom.append("g").attr("class", "nombres-recettes");

// Le centre d'un pays = le centre de son plus grand morceau
// (sinon la Guyane décale la France vers l'Espagne, le Svalbard la Norvège vers le nord…)
function centreDuPays(d) {
  if (d.geometry.type !== "MultiPolygon") return chemin.centroid(d);
  const morceaux = d.geometry.coordinates.map((coordinates) => ({ type: "Polygon", coordinates }));
  return chemin.centroid(morceaux.reduce((a, b) => (chemin.area(b) > chemin.area(a) ? b : a)));
}

function dessinerNombresDeRecettes(listePays) {
  const avecPlusieurs = listePays.filter((d) => {
    const pays = paysParCode.get(d.id);
    return pays && pays.recettes.length > 1;
  });
  const nombres = groupeNombres.selectAll("g.nombre-recettes")
    .data(avecPlusieurs, (d) => d.id)
    .join("g")
    .attr("class", "nombre-recettes")
    .attr("transform", (d) => {
      const [x, y] = centreDuPays(d);
      return `translate(${x + 12},${y - 9}) rotate(-8)`; // un peu à côté du tampon du passeport
    });
  // Le cercle tracé à la main
  nombres.append("path")
    .attr("class", "nombre-recettes__cercle")
    .attr("d", "M0 -8.5 C 6 -9, 9.5 -4, 9 1 C 8.5 6.5, 4 9.5, -1 9 C -6.5 8.5, -9.5 4, -9 -1 C -8.5 -6, -4.5 -9.5, 1.5 -9.2");
  // Le chiffre
  nombres.append("text")
    .attr("class", "nombre-recettes__chiffre")
    .attr("text-anchor", "middle")
    .attr("dy", "0.35em")
    .text((d) => paysParCode.get(d.id).recettes.length);
}

// Fait apparaître les couleurs, les pays avec recette un par un
function revelerCouleurs() {
  const paysRecette = groupePays.selectAll(".pays--recette");
  if (!mouvementReduit) {
    paysRecette.each(function (d, i) {
      this.style.transitionDelay = `${0.4 + i * 0.3}s`;
    });
    // On retire ces délais ensuite, sinon le survol serait lent
    setTimeout(() => paysRecette.each(function () { this.style.transitionDelay = ""; }), 4000);
  }
  conteneurCarte.classList.add("couleurs-visibles");
}

// Le nom à afficher, dans la langue choisie : celui de nos données,
// sinon celui que connaît le navigateur, sinon celui de la carte
function nomDuPays(d) {
  const nomCarte = d.properties && d.properties.name;
  if (window.Langue) return Langue.nomPays(d.id, nomCarte);
  const pays = paysParCode.get(d.id);
  if (pays) return enLangue(pays.pays);
  return nomCarte || trad("carte.terreInconnue");
}


/* ---------- 8. L'ÉTIQUETTE MANUSCRITE (survol) ---------- */

function afficherEtiquette(event, d) {
  etiquette.textContent = "";

  // Le nom du pays (son animation "s'écrire" redémarre à chaque fois)
  const texte = el("span", "etiquette-pays__texte", nomDuPays(d));
  etiquette.appendChild(texte);

  // Si le pays a une recette, on ajoute le nom du plat en dessous
  // (ou « 4 recettes » s'il en a plusieurs)
  const pays = paysParCode.get(d.id);
  if (pays) {
    const texte = pays.recettes.length > 1
      ? trad("carnet.nbRecettes", { n: pays.recettes.length })
      : enLangue(pays.recettes[0].plat);
    etiquette.appendChild(el("span", "etiquette-pays__plat", texte));
  }

  etiquette.classList.add("visible");
  placerEtiquette(event);
}

function placerEtiquette(event) {
  const zone = conteneurCarte.getBoundingClientRect();
  let x = event.clientX - zone.left + 16;
  const y = event.clientY - zone.top - 12;

  // Si l'étiquette dépasse à droite, on la met à gauche de la souris
  const largeurEtiquette = etiquette.offsetWidth;
  if (x + largeurEtiquette > zone.width - 8) {
    x = event.clientX - zone.left - largeurEtiquette - 16;
  }
  etiquette.style.transform = `translate(${x}px, ${y}px) rotate(-3deg)`;
}

function cacherEtiquette() {
  etiquette.classList.remove("visible");
}


/* ---------- 9. CLIC SUR UN PAYS ---------- */

let ouvertureEnCours = false;

function clicSurPays(event, d) {
  const pays = paysParCode.get(d.id);
  if (pays) {
    // ★ NOUVEAU : trajet en pointillés, puis ouverture du carnet du pays
    if (ouvertureEnCours) return;
    ouvertureEnCours = true;
    cacherEtiquette();
    tracerTrajet(d).then(() => {
      // ★ FILTRES : avec un filtre actif, on ouvre la première recette qui correspond
      ouvrirCarnet(window.Filtres ? Filtres.cible(pays) : pays);
      ouvertureEnCours = false;
    });
  } else {
    afficherNote(event);
  }
}

// Petite note "post-it" pour les pays sans recette
let minuteurNote;
function afficherNote(event) {
  const zone = conteneurCarte.getBoundingClientRect();
  noteCarte.textContent = trad("carte.pasDeRecette");
  noteCarte.classList.add("visible");

  // On place la note au-dessus du doigt / de la souris, sans sortir de la carte
  const largeur = noteCarte.offsetWidth;
  let x = event.clientX - zone.left - largeur / 2;
  x = Math.max(8, Math.min(x, zone.width - largeur - 8));
  const y = Math.max(8, event.clientY - zone.top - noteCarte.offsetHeight - 14);
  noteCarte.style.left = `${x}px`;
  noteCarte.style.top = `${y}px`;

  // Elle disparaît toute seule après 2,6 secondes
  clearTimeout(minuteurNote);
  minuteurNote = setTimeout(() => noteCarte.classList.remove("visible"), 2600);
}


/* ---------- 10. ★ NOUVEAU : LE TRAJET EN POINTILLÉS ---------- */
// Une ligne pointillée part de la rose des vents et va jusqu'au pays cliqué.

function tracerTrajet(d) {
  return new Promise((resolve) => {
    trajet.selectAll("*").remove();
    if (mouvementReduit) {
      resolve();
      return;
    }

    const zone = conteneurCarte.getBoundingClientRect();

    // Point de départ : le centre de la rose des vents
    const rose = document.querySelector(".rose-des-vents").getBoundingClientRect();
    const depart = [rose.left + rose.width / 2 - zone.left, rose.top + rose.height / 2 - zone.top];

    // Point d'arrivée : le centre du pays, en tenant compte du zoom actuel
    const transformation = d3.zoomTransform(elementSvg);
    const [cx, cy] = transformation.apply(centreDuPays(d));
    const point = elementSvg.createSVGPoint();
    point.x = cx;
    point.y = cy;
    const ecran = point.matrixTransform(elementSvg.getScreenCTM());
    const arrivee = [ecran.x - zone.left, ecran.y - zone.top];

    // Une jolie courbe (comme un trajet de bateau) plutôt qu'une ligne droite
    const controle = [(depart[0] + arrivee[0]) / 2, Math.min(depart[1], arrivee[1]) - 80];
    const dessin = `M${depart} Q${controle} ${arrivee}`;

    // Astuce : un "masque" se dessine peu à peu et révèle la ligne pointillée
    const masque = trajet.append("defs").append("mask")
      .attr("id", "masque-trajet")
      .attr("maskUnits", "userSpaceOnUse")
      .attr("x", -50).attr("y", -200)
      .attr("width", zone.width + 100).attr("height", zone.height + 300);

    const ligne = trajet.append("path")
      .attr("class", "trajet__ligne")
      .attr("d", dessin)
      .attr("mask", "url(#masque-trajet)");

    const longueur = ligne.node().getTotalLength();

    masque.append("path")
      .attr("d", dessin)
      .attr("fill", "none")
      .attr("stroke", "#FFFFFF")
      .attr("stroke-width", 10)
      .attr("stroke-dasharray", `${longueur} ${longueur}`)
      .attr("stroke-dashoffset", longueur)
      .transition()
      .duration(900)
      .ease(d3.easeCubicInOut)
      .attr("stroke-dashoffset", 0)
      .on("end", () => {
        // Une petite croix "X marque l'endroit" à l'arrivée
        const croix = trajet.append("g")
          .attr("class", "trajet__croix")
          .attr("transform", `translate(${arrivee})`)
          .style("opacity", 0);
        croix.append("path").attr("d", "M-6,-6 L6,6 M6,-6 L-6,6");
        croix.transition().duration(200).style("opacity", 1)
          .on("end", () => setTimeout(resolve, 150));
      });
  });
}

// Efface le trajet en douceur
function effacerTrajet() {
  trajet.selectAll("*").transition().duration(400).style("opacity", 0).remove();
}


/* ---------- 11. ★ NOUVEAU : OUVRIR ET FERMER LE CARNET ---------- */

// ★ PLUSIEURS RECETTES PAR PAYS : le carnet suit un « plan », la liste de ses pages.
// - Un pays avec UNE recette : couverture, ingrédients, préparation, autour du plat,
//   conseils (comme avant).
// - Un pays avec PLUSIEURS recettes : couverture du pays, sommaire (le menu), puis pour
//   chaque recette : présentation, ingrédients, préparation, autour du plat ;
//   et à la fin, UNE page de conseils de voyage.

// Les noms des 5 pages d'un carnet à une seule recette (traduits : "carnet.page.1" à "carnet.page.5")
const nomPage = (i) => trad(`carnet.page.${i + 1}`);
const COULEURS_ONGLETS = ["var(--terracotta)", "var(--olive)", "var(--jaune-soleil)", "var(--bleu-egeen)", "var(--bougainvillier)"];
// Les couleurs des marque-pages en tissu (un par recette, on recommence si besoin)
const COULEURS_MARQUE_PAGES = ["#A8323A", "#1F5F8B", "#6E7F3C", "#C9962E", "#6B3F7A", "#C8643B"];

// L'état du carnet
let paysOuvert = null;              // le pays affiché (un bloc de PAYS)
let recettesOuvertes = [];          // ses recettes (de RECETTES)
let planCarnet = [];                // la liste des pages : { type, recette }
let pageActuelle = 0;               // la page affichée (ou la page de gauche sur ordinateur)
const personnesParRecette = new Map(); // id de recette → nombre de personnes choisi
const cochesParRecette = new Map();    // id de recette → ingrédients cochés
let animationEnCours = false;
let minuteurFermeture;

const marquePages = document.getElementById("carnet-marque-pages");
const nbPages = () => planCarnet.length;
const plusieursRecettes = () => recettesOuvertes.length > 1;
const recettesDuPays = (pays) => RECETTES.filter((r) => r.code === pays.code);

// Fabrique le plan du carnet du pays ouvert
function construirePlan() {
  if (!plusieursRecettes()) {
    const r = recettesOuvertes[0];
    return [
      { type: "couverture", recette: r },
      { type: "ingredients", recette: r },
      { type: "etapes", recette: r },
      { type: "occasions", recette: r },
      { type: "conseils" }
    ];
  }
  const plan = [{ type: "couverturePays" }, { type: "sommaire" }];
  recettesOuvertes.forEach((r) => {
    plan.push(
      { type: "presentation", recette: r },
      { type: "ingredients", recette: r },
      { type: "etapes", recette: r },
      { type: "occasions", recette: r }
    );
  });
  plan.push({ type: "conseils" });
  return plan;
}

// Le numéro de la première page d'une recette (sa présentation)
function premierePageDe(recette) {
  return planCarnet.findIndex((page) => page.recette && page.recette.id === recette.id);
}

// Double page sur ordinateur (même seuil que dans le CSS)
const requeteDouble = window.matchMedia("(min-width: 900px)");
function estDouble() {
  return requeteDouble.matches;
}

// Ouvre le carnet.
// cible = un pays (un bloc de PAYS) → le carnet s'ouvre sur sa couverture,
//      ou une recette précise (de RECETTES) → le carnet s'ouvre directement sur cette recette.
// options.surSommaire = true → le carnet s'ouvre sur le menu du pays.
function ouvrirCarnet(cible, options = {}) {
  clearTimeout(minuteurFermeture);
  const pays = cible.recettes ? cible : (cible.paysDonnees || paysParCode.get(cible.code));
  const recetteCible = cible.recettes ? null : cible;

  paysOuvert = pays;
  recettesOuvertes = recettesDuPays(pays);
  planCarnet = construirePlan();
  animationEnCours = false;

  // Chaque recette a son propre nombre de personnes et ses propres coches
  personnesParRecette.clear();
  cochesParRecette.clear();
  recettesOuvertes.forEach((r) => {
    // On démarre sur "personnesAuDepart" s'il existe (ex : 5), sinon sur le nombre de la recette
    personnesParRecette.set(r.id, r.personnesAuDepart || r.personnes);
    cochesParRecette.set(r.id, new Set());
  });

  // La page de départ
  pageActuelle = 0;
  if (recetteCible && plusieursRecettes()) pageActuelle = Math.max(0, premierePageDe(recetteCible));
  else if (options.surSommaire && plusieursRecettes()) pageActuelle = 1;
  if (estDouble()) pageActuelle -= pageActuelle % 2; // sur ordinateur : toujours une page de gauche

  remplirCouverture();
  creerOngletsEtMarquePages();
  afficherPages();

  // On affiche la scène, puis on lance les animations (glissement + couverture)
  scene.hidden = false;
  document.documentElement.style.overflow = "hidden"; // la page derrière ne défile plus
  void scene.offsetWidth; // astuce : force le navigateur à "voir" la scène avant l'animation
  scene.classList.add("ouverte");
  carnet.querySelector(".carnet__fermer").focus({ preventScroll: true });
}

// ★ LANGUES : la couverture en cuir (nom du pays) et le nom du carnet
function remplirCouverture() {
  const pays = enLangue(paysOuvert.pays);
  document.getElementById("carnet-couverture-pays").textContent = pays;
  document.getElementById("carnet-couverture-tampon").replaceChildren(
    el("span", "", "✦"),
    el("span", "tampon__pays", pays),
    el("span", "", "Erasmus")
  );
  carnet.setAttribute("aria-label", plusieursRecettes()
    ? trad("carnet.ariaPays", { pays, n: recettesOuvertes.length })
    : trad("carnet.ariaRecette", { plat: enLangue(recettesOuvertes[0].plat), pays }));
}

// Les onglets ronds (une seule recette, comme avant) ou les marque-pages en tissu
// (plusieurs recettes : un marque-page par recette, avec le nom du plat écrit à la main)
function creerOngletsEtMarquePages() {
  ongletsCarnet.replaceChildren();
  marquePages.replaceChildren();
  ongletsCarnet.hidden = plusieursRecettes();
  marquePages.hidden = !plusieursRecettes();

  if (!plusieursRecettes()) {
    for (let i = 0; i < nbPages(); i++) {
      const onglet = el("button", "onglet", String(i + 1));
      onglet.type = "button";
      onglet.dataset.action = "aller";
      onglet.dataset.page = i;
      onglet.style.setProperty("--couleur", COULEURS_ONGLETS[i % COULEURS_ONGLETS.length]);
      onglet.title = nomPage(i);
      onglet.setAttribute("aria-label", trad("carnet.allerPage", { n: i + 1, nom: nomPage(i) }));
      ongletsCarnet.appendChild(onglet);
    }
    return;
  }

  recettesOuvertes.forEach((r, i) => {
    const plat = enLangue(r.plat);
    const marque = el("button", "marque-page");
    marque.type = "button";
    marque.dataset.action = "aller";
    marque.dataset.page = premierePageDe(r);
    marque.dataset.recette = r.id;
    marque.style.setProperty("--couleur", COULEURS_MARQUE_PAGES[i % COULEURS_MARQUE_PAGES.length]);
    marque.title = plat;
    marque.setAttribute("aria-label", trad("carnet.allerRecette", { plat }));
    marque.append(el("span", "marque-page__nom", plat));
    marquePages.append(marque);
  });
}

function fermerCarnet() {
  if (scene.hidden) return;
  scene.classList.remove("ouverte");
  document.documentElement.style.overflow = "";
  effacerTrajet();
  minuteurFermeture = setTimeout(() => {
    scene.hidden = true;
    livre.querySelectorAll(".feuille, .feuille-mobile").forEach((f) => f.remove());
    animationEnCours = false;
  }, mouvementReduit ? 0 : 650);
}


/* ---------- 12. ★ NOUVEAU : LA CONSTRUCTION DES PAGES ---------- */

// Petits dessins à la main (en SVG)
const SVG_SOULIGNEMENT = '<svg class="soulignement soulignement--petit" viewBox="0 0 300 20" preserveAspectRatio="none" aria-hidden="true"><path pathLength="100" d="M5 12 C 70 5, 130 15, 200 9 S 270 8, 295 11" /></svg>';

const SVG_CASE = '<svg class="case" viewBox="0 0 24 24" aria-hidden="true"><path class="case__cadre" d="M4 5 C9 3.5 15 4.5 20 4 C20.5 9 19.5 15 20.3 20 C15 20.6 9 19.4 4.2 20.2 C3.6 15 4.6 9 4 5 Z"/><path class="case__coche" pathLength="100" d="M7 12 L11 16 L19 6"/></svg>';

const SVG_CERCLE = '<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M20 4 C30 3 37 11 36 21 C35 31 27 37 18 36 C9 35 3 28 4 18 C5 10 12 5 22 5" /></svg>';

const SVG_FLECHE = '<svg class="note__fleche" viewBox="0 0 46 32" aria-hidden="true"><path d="M4 4 C 8 16, 18 24, 34 26" /><path d="M27 20 L35 26 L27 31" /></svg>';

const SVG_PLAT = '<svg class="dessin-plat" viewBox="0 0 120 90" aria-hidden="true">'
  + '<ellipse cx="60" cy="58" rx="34" ry="20" fill="#F7F3EA" stroke="#4A3424" stroke-width="1.6"/>'
  + '<ellipse cx="60" cy="56" rx="22" ry="12" fill="#E8B64A" fill-opacity=".45" stroke="#4A3424" stroke-width="1.2"/>'
  + '<path d="M50 32 q-4 -6 0 -12 q4 -6 0 -12 M60 30 q-4 -6 0 -12 q4 -6 0 -12 M70 32 q-4 -6 0 -12 q4 -6 0 -12" fill="none" stroke="#1F5F8B" stroke-width="1.4" stroke-linecap="round"/>'
  + '<path d="M16 42 v34 M12 42 v10 q4 6 8 0 v-10" fill="none" stroke="#4A3424" stroke-width="1.6" stroke-linecap="round"/>'
  + '<path d="M104 42 q6 10 0 20 v14" fill="none" stroke="#4A3424" stroke-width="1.6" stroke-linecap="round"/>'
  + '</svg>';

const SVG_SOLEIL = '<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="7" fill="#E8B64A"/><path d="M20 4v6M20 30v6M4 20h6M30 20h6M9 9l4 4M27 27l4 4M31 9l-4 4M13 27l-4 4" stroke="#E8B64A" stroke-width="2" stroke-linecap="round"/></svg>';

// Ajoute "de" ou "d'" devant un ingrédient : "200 g de feta", "4 c. à s. d'huile"
function avecDe(nom) {
  return /^[aeiouyhéèêàâîôûœ]/i.test(nom) ? `d'${nom}` : `de ${nom}`;
}

// ★ LANGUES : le nom de l'ingrédient après sa quantité, selon la langue
// français : "200 g de feta" · anglais : "200 g feta" · espagnol : "200 g de feta"
function nomApresQuantite(ingredient) {
  const nom = enLangue(ingredient.nom);
  if (!ingredient.unite) return nom;               // "3 aubergines" : rien à ajouter
  const langue = window.Langue ? Langue.actuelle : "fr";
  if (langue === "fr") return avecDe(nom);
  if (langue === "es") return `de ${nom}`;
  return nom;
}

// ★ LANGUES : l'unité traduite ("c. à s." → "tbsp" / "cda."), sinon telle quelle
function uniteEnLangue(unite) {
  const traduite = trad(`unite.${unite}`);
  return traduite === `unite.${unite}` ? unite : traduite;
}

// Une valeur "code" de recettes.js (catégorie, goût, difficulté) dans la langue choisie
function valeurTraduite(prefixe, valeur) {
  const traduite = trad(`${prefixe}.${valeur}`);
  return traduite === `${prefixe}.${valeur}` ? valeur : traduite;
}

// « Recette d'Iselin » mais « Recette de Javi » (en français, de → d' devant une voyelle)
function cleAvecElision(cle, mot) {
  return /^[aeiouyhéèêàâîôûœ]/i.test(mot || "") ? `${cle}Voyelle` : cle;
}

// "entrée" → "entree" (pour comparer sans se soucier des accents)
function sansAccents(texte) {
  return String(texte || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();
}

const personnesDe = (recette) => personnesParRecette.get(recette.id) || recette.personnes;
const cochesDe = (recette) => cochesParRecette.get(recette.id) || new Set();

// Recalcule une quantité selon le nombre de personnes choisi pour cette recette
function formaterQuantite(ingredient, recette) {
  if (ingredient.quantite === null || ingredient.quantite === undefined) return "";
  let q = (ingredient.quantite * personnesDe(recette)) / recette.personnes;

  // Sans unité (ex : 3 œufs) : on arrondit à la demi-unité, avec "½"
  if (!ingredient.unite) {
    q = Math.max(0.5, Math.round(q * 2) / 2);
    const entier = Math.floor(q);
    if (q - entier === 0.5) return entier > 0 ? `${entier} ½` : "½";
    return String(entier);
  }

  // Avec unité (ex : 200 g) : nombre rond au-dessus de 10, sinon un chiffre après la virgule
  q = q >= 10 ? Math.round(q) : Math.max(0.1, Math.round(q * 10) / 10);
  const locale = window.Langue ? Langue.locale() : "fr-FR";
  return `${q.toLocaleString(locale)} ${uniteEnLangue(ingredient.unite)}`;
}

// ★ La difficulté en image : 1, 2 ou 3 cuillères en bois, avec le mot à côté
const NIVEAUX_DIFFICULTE = { facile: 1, moyen: 2, "intermédiaire": 2, difficile: 3 };
const SVG_CUILLERE = '<svg viewBox="0 0 16 44" aria-hidden="true">'
  + '<path class="cuillere__creux" d="M8 1.5 C 13.5 1.5, 14.5 9, 12.5 13 C 11 16, 9.5 16.5, 9 17.5 L 9.4 41 Q 8 43, 6.6 41 L 7 17.5 C 6.5 16.5, 5 16, 3.5 13 C 1.5 9, 2.5 1.5, 8 1.5 Z"/>'
  + '<path class="cuillere__reflet" d="M5.5 5.5 Q 6 3.8, 8 3.6"/></svg>';

function difficulteVisuelle(niveau) {
  const nombre = NIVEAUX_DIFFICULTE[niveau];
  if (!nombre) return null;
  const mot = valeurTraduite("difficulte", niveau);
  const bloc = el("p", "difficulte");
  bloc.setAttribute("aria-label", trad("carnet.difficulte", { niveau: mot }));
  const cuilleres = el("span", "difficulte__cuilleres");
  cuilleres.setAttribute("aria-hidden", "true");
  for (let i = 0; i < 3; i++) {
    const cuillere = el("span", `cuillere${i < nombre ? " cuillere--pleine" : ""}`);
    cuillere.innerHTML = SVG_CUILLERE;
    cuilleres.append(cuillere);
  }
  // Le mot avec une majuscule : « Facile », « Intermédiaire », « Difficile »
  bloc.append(cuilleres, el("span", "difficulte__mot", mot.charAt(0).toUpperCase() + mot.slice(1)));
  return bloc;
}

// Le nom du plat en petit sous les titres des pages d'une recette (seulement s'il y en a plusieurs)
function sousTitreRecette(page, r) {
  if (plusieursRecettes()) page.append(el("p", "page__sous-titre", enLangue(r.plat)));
}

// --- Couverture (une seule recette) ou présentation d'une recette (plusieurs recettes) ---
function pageCouverture(r, presentation = false) {
  const page = el("div", "page-couv");
  if (!presentation) {
    page.append(el("p", "page-couv__bonjour", r.bonjour)); // le « bonjour » reste dans la langue du pays
    if (r.bonjourPrononciation) {
      page.append(el("p", "page-couv__prononciation", `« ${r.bonjourPrononciation} »`));
    }
  }
  page.append(el("p", "page-couv__pays", enLangue(r.pays)));
  page.append(el("h2", "page-couv__plat", enLangue(r.plat)));
  // ★ LANGUES : le nom original du plat, avec une petite traduction en dessous si besoin
  const traductionPlat = enLangue(r.platTraduction);
  if (traductionPlat) page.append(el("p", "page-couv__traduction", `(${traductionPlat})`));

  // La photo scotchée (ou un dessin de plat s'il n'y a pas encore de photo)
  const photo = el("figure", "photo-scotchee");
  photo.append(el("span", "scotch"));
  if (r.photo) {
    const image = el("img");
    image.src = r.photo;
    image.alt = enLangue(r.plat);
    photo.append(image);
  } else {
    photo.insertAdjacentHTML("beforeend", SVG_PLAT);
    photo.append(el("figcaption", "", trad("carnet.photoAVenir")));
  }
  page.append(photo);

  // Une recette sans prénom n'affiche pas la ligne « Recette de… »
  if (r.etudiant) page.append(el("p", "page-couv__etudiant", trad(cleAvecElision("carnet.recetteDe", r.etudiant), { nom: r.etudiant })));

  // Les étiquettes : la valeur de recettes.js reste en français, on affiche sa traduction
  const tags = [valeurTraduite("categorie", r.categorie), valeurTraduite("gout", r.gout)];
  if (r.vegetarien) tags.push(trad("carnet.vegetarien"));
  page.append(el("p", "page-couv__tags", tags.join(" · ")));

  // Temps de préparation, puis la difficulté en cuillères (seulement s'ils sont renseignés)
  if (r.temps) page.append(el("p", "page-couv__infos", `⏱ ${enLangue(r.temps)}`));
  const difficulte = difficulteVisuelle(r.difficulte);
  if (difficulte) page.append(difficulte);

  // ★ Les boutons « Imprimer la recette » et « Partager » (partage.js)
  if (window.OutilsRecette) page.append(OutilsRecette.boutons(r));
  return page;
}

// --- Couverture d'un pays qui a plusieurs recettes ---
const SVG_PILE_ASSIETTES = '<svg class="dessin-plat" viewBox="0 0 120 90" aria-hidden="true">'
  + '<ellipse cx="60" cy="72" rx="40" ry="10" fill="#F7F3EA" stroke="#4A3424" stroke-width="1.6"/>'
  + '<ellipse cx="60" cy="62" rx="40" ry="10" fill="#F7F3EA" stroke="#4A3424" stroke-width="1.6"/>'
  + '<ellipse cx="60" cy="52" rx="40" ry="10" fill="#F7F3EA" stroke="#4A3424" stroke-width="1.6"/>'
  + '<ellipse cx="60" cy="42" rx="40" ry="10" fill="#F7F3EA" stroke="#4A3424" stroke-width="1.6"/>'
  + '<ellipse cx="60" cy="41" rx="26" ry="6" fill="#E8B64A" fill-opacity=".45" stroke="#4A3424" stroke-width="1.1"/>'
  + '<path d="M48 26 q-4 -6 0 -12 q4 -6 0 -12 M60 24 q-4 -6 0 -12 q4 -6 0 -12 M72 26 q-4 -6 0 -12 q4 -6 0 -12" fill="none" stroke="#1F5F8B" stroke-width="1.4" stroke-linecap="round"/>'
  + '</svg>';

function pageCouverturePays() {
  const page = el("div", "page-couv");
  page.append(el("p", "page-couv__bonjour", paysOuvert.bonjour));
  if (paysOuvert.bonjourPrononciation) {
    page.append(el("p", "page-couv__prononciation", `« ${paysOuvert.bonjourPrononciation} »`));
  }
  page.append(el("h2", "page-couv__plat", enLangue(paysOuvert.pays)));

  const photo = el("figure", "photo-scotchee");
  photo.append(el("span", "scotch"));
  photo.insertAdjacentHTML("beforeend", SVG_PILE_ASSIETTES);
  photo.append(el("figcaption", "", trad("carnet.nbRecettes", { n: recettesOuvertes.length })));
  page.append(photo);

  // Les prénoms des étudiant·es (sans doublon)
  const prenoms = [...new Set(recettesOuvertes.map((r) => r.etudiant).filter(Boolean))];
  const noms = prenoms.join(" & ");
  // (seulement si TOUTES les recettes du pays ont été données par quelqu'un)
  if (recettesOuvertes.every((r) => r.etudiant)) {
    page.append(el("p", "page-couv__etudiant", trad(cleAvecElision("carnet.recettesDe", noms), { nom: noms })));
  }
  page.append(el("p", "page-couv__infos", trad("carnet.voirMenu")));
  return page;
}

// --- Le sommaire : un menu de restaurant ancien ---
const ORDRE_CATEGORIES = ["entree", "plat", "dessert"];

function pageSommaire() {
  const page = el("div", "page-sommaire");
  page.append(el("h3", "page__titre", trad("carnet.sommaire")));
  page.insertAdjacentHTML("beforeend", SVG_SOULIGNEMENT);

  const menu = el("div", "menu-carnet");
  const nomPays = enLangue(paysOuvert.pays);
  menu.append(
    el("p", "menu-carnet__ornement", "❦"),
    el("p", "menu-carnet__titre", trad(cleAvecElision("menuCarnet.titre", nomPays), { pays: nomPays })),
    el("p", "menu-carnet__ornement menu-carnet__ornement--bas", "~ ✦ ~")
  );

  // Les catégories dans l'ordre du repas (puis celles qu'on ne connaît pas, s'il y en a)
  const categories = [...new Set(recettesOuvertes.map((r) => sansAccents(r.categorie)))]
    .sort((a, b) => {
      const ia = ORDRE_CATEGORIES.indexOf(a);
      const ib = ORDRE_CATEGORIES.indexOf(b);
      return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
    });

  categories.forEach((categorie) => {
    const titre = trad(`menuCarnet.${categorie}`);
    menu.append(el("p", "menu-carnet__categorie", titre === `menuCarnet.${categorie}` ? categorie : titre));
    recettesOuvertes.filter((r) => sansAccents(r.categorie) === categorie).forEach((r) => {
      const plat = enLangue(r.plat);
      const ligne = el("button", "menu-carnet__plat");
      ligne.type = "button";
      ligne.dataset.action = "aller";               // un clic → la recette
      ligne.dataset.page = premierePageDe(r);
      ligne.setAttribute("aria-label", trad("carnet.allerRecette", { plat }));
      ligne.append(el("span", "menu-carnet__nom", plat));
      if (r.etudiant) {
        ligne.append(
          el("span", "menu-carnet__points"),        // les pointillés, comme sur un vrai menu
          el("span", "menu-carnet__etudiant", r.etudiant)
        );
      }
      const traduction = enLangue(r.platTraduction);
      if (traduction) ligne.append(el("span", "menu-carnet__traduction", traduction));
      menu.append(ligne);
    });
  });

  page.append(menu);
  return page;
}

// --- Ingrédients ---
function pageIngredients(r) {
  const page = el("div", "page-ingr");
  page.append(el("h3", "page__titre", trad("carnet.ingredients")));
  sousTitreRecette(page, r);
  page.insertAdjacentHTML("beforeend", SVG_SOULIGNEMENT);

  // L'ajusteur "pour X personnes" (propre à cette recette)
  const personnes = personnesDe(r);
  const ajusteur = el("div", "ajusteur");
  const moins = el("button", "bouton-tampon bouton-tampon--petit", "−");
  moins.type = "button";
  moins.dataset.action = "moins";
  moins.dataset.recette = r.id;
  moins.setAttribute("aria-label", trad("carnet.unePersonneDeMoins"));
  const plus = el("button", "bouton-tampon bouton-tampon--petit", "+");
  plus.type = "button";
  plus.dataset.action = "plus";
  plus.dataset.recette = r.id;
  plus.setAttribute("aria-label", trad("carnet.unePersonneDePlus"));
  const nombre = el("span", "ajusteur__nombre", String(personnes));
  nombre.dataset.recette = r.id;
  nombre.setAttribute("aria-live", "polite");
  const unite = el("span", "ajusteur__unite", trad("carnet.personnes", { n: personnes }));
  unite.dataset.recette = r.id;
  ajusteur.append(el("span", "", trad("carnet.pour")), moins, nombre, plus, unite);
  page.append(ajusteur);

  // La liste à cocher
  const coches = cochesDe(r);
  const liste = el("ul", "liste-ingredients");
  r.ingredients.forEach((ingredient, i) => {
    const li = el("li");
    // Un petit titre dans la liste (« Pour la farce »)
    if (ingredient.titre) {
      li.className = "ingredient-groupe";
      li.textContent = enLangue(ingredient.titre);
      liste.append(li);
      return;
    }
    const bouton = el("button", "ingredient" + (coches.has(i) ? " est-coche" : ""));
    bouton.type = "button";
    bouton.setAttribute("role", "checkbox");
    bouton.setAttribute("aria-checked", coches.has(i) ? "true" : "false");
    bouton.dataset.action = "cocher";
    bouton.dataset.index = i;
    bouton.dataset.recette = r.id;
    bouton.insertAdjacentHTML("beforeend", SVG_CASE);

    const texte = el("span", "ingredient__texte");
    const quantite = formaterQuantite(ingredient, r);
    if (quantite) {
      const spanQuantite = el("span", "ingredient__quantite", quantite);
      spanQuantite.dataset.index = i;
      spanQuantite.dataset.recette = r.id;
      texte.append(spanQuantite, " " + nomApresQuantite(ingredient));
    } else {
      texte.append(enLangue(ingredient.nom));
    }
    bouton.append(texte);
    li.append(bouton);
    liste.append(li);
  });
  page.append(liste);
  return page;
}

// --- Étapes ---
function pageEtapes(r) {
  const page = el("div", "page-etapes");
  page.append(el("h3", "page__titre", trad("carnet.preparation")));
  sousTitreRecette(page, r);
  page.insertAdjacentHTML("beforeend", SVG_SOULIGNEMENT);

  const liste = el("ol", "liste-etapes");
  enLangue(r.etapes).forEach((etape, i) => {
    const li = el("li", "etape");
    const numero = el("span", "etape__numero");
    numero.insertAdjacentHTML("beforeend", SVG_CERCLE);
    numero.append(el("span", "", String(i + 1)));
    li.append(numero, el("p", "etape__texte", etape));
    liste.append(li);
  });
  page.append(liste);
  return page;
}

// --- Occasions et fun facts ---
function creerNote(classe, titre, texte, attache) {
  const note = el("div", `note ${classe}`);
  note.insertAdjacentHTML("beforeend", SVG_FLECHE);
  note.append(el("span", attache));
  note.append(el("span", "note__etiquette", titre));
  note.append(el("p", "", texte));
  return note;
}

function pageOccasions(r) {
  const page = el("div", "page-occasions");
  page.append(el("h3", "page__titre", trad("carnet.autourDuPlat")));
  sousTitreRecette(page, r);
  page.insertAdjacentHTML("beforeend", SVG_SOULIGNEMENT);

  const funFacts = enLangue(r.funFacts) || [];
  page.append(creerNote("note--postit", trad("carnet.quandLeManger"), enLangue(r.occasions), "punaise"));
  if (funFacts[0]) page.append(creerNote("note--ticket", trad("carnet.leSaviezVous"), funFacts[0], "scotch"));
  if (funFacts[1]) page.append(creerNote("note--rose", trad("carnet.etAussi"), funFacts[1], "punaise punaise--bleue"));
  return page;
}

// --- Les 3 conseils de voyage du pays, sur une carte postale (une seule page, à la fin) ---
function pageConseils() {
  const page = el("div", "page-conseils");
  const donnees = recettesOuvertes.some((r) => r.etudiant); // une personne a donné une recette de ce pays
  page.append(el("h3", "page__titre", trad(donnees ? "carnet.conseils" : "carnet.conseilsSansPrenom")));
  page.insertAdjacentHTML("beforeend", SVG_SOULIGNEMENT);

  const carte = el("div", "carte-postale");

  const liste = el("ol", "carte-postale__conseils");
  enLangue(paysOuvert.conseils).forEach((conseil, i) => {
    const li = el("li");
    li.append(el("span", "carte-postale__numero", `${i + 1}. `), conseil);
    liste.append(li);
  });

  const cote = el("div", "carte-postale__cote");
  const timbre = el("div", "timbre");
  timbre.insertAdjacentHTML("beforeend", SVG_SOLEIL);
  timbre.append(el("span", "", enLangue(paysOuvert.pays)));
  const cachet = el("div", "cachet");
  cachet.append(el("span", "", trad("carnet.cachet")));
  cote.append(timbre, cachet);

  // La signature : le ou les prénoms des étudiant·es du pays
  const prenoms = [...new Set(recettesOuvertes.map((r) => r.etudiant).filter(Boolean))].join(" & ");
  carte.append(liste, cote);
  if (prenoms) carte.append(el("p", "carte-postale__signature", `— ${prenoms}`));
  page.append(carte);
  return page;
}

// --- Dernière page (sur ordinateur, à droite de la dernière page) ---
function pageFin() {
  const page = el("div", "page-fin");
  page.append(el("p", "page-fin__titre", trad("carnet.bonAppetit")));
  page.append(el("p", "page-fin__texte", trad("carnet.finDuCarnet", { pays: enLangue(paysOuvert.pays) })));
  const bouton = el("button", "lien-manuscrit", trad("carnet.refermer"));
  bouton.type = "button";
  bouton.setAttribute("data-fermer", "");
  page.append(bouton);
  return page;
}

// Quel "constructeur" pour quel type de page du plan
const CONSTRUCTEURS = {
  couverture: (page) => pageCouverture(page.recette),
  couverturePays: () => pageCouverturePays(),
  sommaire: () => pageSommaire(),
  presentation: (page) => pageCouverture(page.recette, true),
  ingredients: (page) => pageIngredients(page.recette),
  etapes: (page) => pageEtapes(page.recette),
  occasions: (page) => pageOccasions(page.recette),
  conseils: () => pageConseils()
};

// Crée une page complète : papier + contenu + numéro
// index = numéro de page dans le plan, ou null pour la page de fin
function creerPage(index, cote) {
  const page = el("div", `page page--${cote}`);
  const contenu = el("div", "page__contenu");
  contenu.append(index === null ? pageFin() : CONSTRUCTEURS[planCarnet[index].type](planCarnet[index]));
  page.append(contenu);
  if (index !== null) page.append(el("span", "page__numero", `— ${index + 1} —`));
  return page;
}

// Renvoie le numéro de page, ou null s'il n'existe pas (→ page de fin)
function indexOuFin(i) {
  return i < nbPages() ? i : null;
}

// Affiche la ou les page(s) actuelle(s) sans animation
function afficherPages() {
  if (estDouble()) {
    slotGauche.replaceChildren(creerPage(pageActuelle, "gauche"));
    slotDroite.replaceChildren(creerPage(indexOuFin(pageActuelle + 1), "droite"));
  } else {
    slotGauche.replaceChildren(creerPage(pageActuelle, "unique"));
    slotDroite.replaceChildren();
  }
  mettreAJourNavigation();
}

// Les numéros des pages visibles (1 sur téléphone, 2 sur ordinateur)
function pagesVisibles() {
  const visibles = [pageActuelle];
  if (estDouble() && pageActuelle + 1 < nbPages()) visibles.push(pageActuelle + 1);
  return visibles;
}

// Met à jour les flèches, les onglets et les marque-pages
function mettreAJourNavigation() {
  // ★ PASSEPORT : quand la dernière page d'une recette (« autour du plat ») est affichée,
  // cette recette est « lue » (le passeport donne le tampon du pays)
  pagesVisibles().forEach((i) => {
    const page = planCarnet[i];
    if (page && page.type === "occasions") {
      document.dispatchEvent(new CustomEvent("carnet-lu", { detail: { recette: page.recette } }));
    }
  });

  const pas = estDouble() ? 2 : 1;
  boutonPrecedent.disabled = pageActuelle === 0;
  boutonSuivant.disabled = pageActuelle + pas > nbPages() - 1;

  ongletsCarnet.querySelectorAll(".onglet").forEach((onglet) => {
    const visible = pagesVisibles().includes(Number(onglet.dataset.page));
    onglet.classList.toggle("actif", visible);
    if (visible) onglet.setAttribute("aria-current", "page");
    else onglet.removeAttribute("aria-current");
  });

  // Le marque-page de la recette affichée ressort un peu
  const recettesAffichees = pagesVisibles().map((i) => planCarnet[i].recette).filter(Boolean).map((r) => r.id);
  marquePages.querySelectorAll(".marque-page").forEach((marque) => {
    const actif = recettesAffichees.includes(marque.dataset.recette);
    marque.classList.toggle("actif", actif);
    if (actif) marque.setAttribute("aria-current", "page");
    else marque.removeAttribute("aria-current");
  });
}


/* ---------- 13. ★ NOUVEAU : TOURNER LES PAGES ---------- */

// Appelle "callback" à la fin de l'animation (avec une sécurité au cas où)
function quandAnimationFinie(element, callback) {
  let fini = false;
  const finir = () => {
    if (fini) return;
    fini = true;
    callback();
  };
  element.addEventListener("animationend", (event) => {
    if (event.target === element) finir();
  });
  setTimeout(finir, 1500);
}

// sens = 1 (page suivante) ou -1 (page précédente)
function tourner(sens) {
  const pas = estDouble() ? 2 : 1;
  allerA(pageActuelle + sens * pas);
}

function allerA(cible) {
  if (animationEnCours || !paysOuvert) return;
  if (estDouble()) cible -= cible % 2; // sur ordinateur, on s'arrête toujours sur une page de gauche
  if (cible < 0 || cible > nbPages() - 1 || cible === pageActuelle) return;

  const sens = cible > pageActuelle ? 1 : -1;

  // Animations réduites : on change de page directement
  if (mouvementReduit) {
    pageActuelle = cible;
    afficherPages();
    return;
  }

  animationEnCours = true;
  if (estDouble()) tournerDoublePage(cible, sens);
  else glisserPage(cible, sens);
}

// Ordinateur : une vraie feuille qui tourne en 3D
function tournerDoublePage(cible, sens) {
  const feuille = el("div", `feuille feuille--${sens > 0 ? "droite" : "gauche"}`);
  const avant = el("div", "feuille__face feuille__face--avant");
  const dos = el("div", "feuille__face feuille__face--dos");

  if (sens > 0) {
    // Vers l'avant : la page de droite se soulève et part vers la gauche
    avant.append(creerPage(indexOuFin(pageActuelle + 1), "droite"));
    dos.append(creerPage(cible, "gauche"));
    slotDroite.replaceChildren(creerPage(indexOuFin(cible + 1), "droite"));
  } else {
    // Vers l'arrière : la page de gauche se soulève et part vers la droite
    avant.append(creerPage(pageActuelle, "gauche"));
    dos.append(creerPage(indexOuFin(cible + 1), "droite"));
    slotGauche.replaceChildren(creerPage(cible, "gauche"));
  }

  avant.append(el("span", "feuille__ombre"));
  dos.append(el("span", "feuille__ombre"));
  feuille.append(avant, dos);
  livre.append(feuille);

  quandAnimationFinie(feuille, () => {
    if (sens > 0) slotGauche.replaceChildren(creerPage(cible, "gauche"));
    else slotDroite.replaceChildren(creerPage(indexOuFin(cible + 1), "droite"));
    feuille.remove();
    pageActuelle = cible;
    animationEnCours = false;
    mettreAJourNavigation();
  });
}

// Téléphone : la nouvelle page glisse par-dessus l'ancienne
function glisserPage(cible, sens) {
  const feuille = el("div", `feuille-mobile feuille-mobile--depuis-${sens > 0 ? "droite" : "gauche"}`);
  feuille.append(creerPage(cible, "unique"));
  slotGauche.append(feuille);

  quandAnimationFinie(feuille, () => {
    pageActuelle = cible;
    slotGauche.replaceChildren(creerPage(cible, "unique"));
    animationEnCours = false;
    mettreAJourNavigation();
  });
}

// Changer le nombre de personnes d'une recette (entre 1 et 20)
function changerPersonnes(difference, idRecette) {
  const recette = recettesOuvertes.find((r) => r.id === idRecette);
  if (!recette) return;
  const personnes = Math.min(20, Math.max(1, personnesDe(recette) + difference));
  personnesParRecette.set(idRecette, personnes);
  const ceRecette = `[data-recette="${idRecette}"]`;
  carnet.querySelectorAll(`.ajusteur__nombre${ceRecette}`).forEach((n) => { n.textContent = personnes; });
  carnet.querySelectorAll(`.ajusteur__unite${ceRecette}`).forEach((u) => { u.textContent = trad("carnet.personnes", { n: personnes }); });
  carnet.querySelectorAll(`.ingredient__quantite${ceRecette}`).forEach((span) => {
    span.textContent = formaterQuantite(recette.ingredients[Number(span.dataset.index)], recette);
  });
}

// Cocher / décocher un ingrédient d'une recette
function basculerCoche(index, idRecette) {
  const coches = cochesParRecette.get(idRecette);
  if (!coches) return;
  if (coches.has(index)) coches.delete(index);
  else coches.add(index);
  const coche = coches.has(index);
  carnet.querySelectorAll(`.ingredient[data-index="${index}"][data-recette="${idRecette}"]`).forEach((bouton) => {
    bouton.classList.toggle("est-coche", coche);
    bouton.setAttribute("aria-checked", coche ? "true" : "false");
  });
}

// Tous les clics dans le carnet passent par ici
scene.addEventListener("click", (event) => {
  const cible = event.target.closest("[data-fermer], [data-action]");
  if (!cible) return;

  if (cible.hasAttribute("data-fermer")) {
    fermerCarnet();
    return;
  }

  switch (cible.dataset.action) {
    case "suivante": tourner(1); break;
    case "precedente": tourner(-1); break;
    case "aller": allerA(Number(cible.dataset.page)); break; // onglets, marque-pages et sommaire
    case "plus": changerPersonnes(1, cible.dataset.recette); break;
    case "moins": changerPersonnes(-1, cible.dataset.recette); break;
    case "cocher": basculerCoche(Number(cible.dataset.index), cible.dataset.recette); break;
  }
});

// Clavier : flèches pour tourner, Échap pour fermer
document.addEventListener("keydown", (event) => {
  if (scene.hidden) return;
  if (event.key === "Escape") fermerCarnet();
  if (event.key === "ArrowRight") tourner(1);
  if (event.key === "ArrowLeft") tourner(-1);
});

// Balayage du doigt sur téléphone
let debutToucher = null;
livre.addEventListener("touchstart", (event) => {
  const t = event.touches[0];
  debutToucher = { x: t.clientX, y: t.clientY };
}, { passive: true });

livre.addEventListener("touchend", (event) => {
  if (!debutToucher) return;
  const t = event.changedTouches[0];
  const dx = t.clientX - debutToucher.x;
  const dy = t.clientY - debutToucher.y;
  debutToucher = null;
  // On ne compte que les gestes bien horizontaux (pour ne pas gêner le défilement)
  if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) {
    tourner(dx < 0 ? 1 : -1);
  }
}, { passive: true });

// Si on redimensionne la fenêtre (ou tourne le téléphone), on réaffiche les pages
requeteDouble.addEventListener("change", () => {
  if (scene.hidden || !paysOuvert) return;
  livre.querySelectorAll(".feuille, .feuille-mobile").forEach((f) => f.remove());
  animationEnCours = false;
  if (estDouble()) pageActuelle -= pageActuelle % 2;
  afficherPages();
});


// ★ LANGUES : si le carnet est ouvert quand on change de langue, on réécrit ses pages
document.addEventListener("langue-changee", () => {
  if (scene.hidden || !paysOuvert) return;
  remplirCouverture();
  creerOngletsEtMarquePages();
  livre.querySelectorAll(".feuille, .feuille-mobile").forEach((f) => f.remove());
  animationEnCours = false;
  afficherPages();
});


/* ---------- 14. LE BATEAU QUI NAVIGUE ---------- */

function lancerBateau() {
  const noeudRoute = route.node();
  const longueur = noeudRoute.getTotalLength();

  // Animations réduites : le bateau reste sagement à l'arrêt
  if (mouvementReduit) {
    const p = noeudRoute.getPointAtLength(longueur * 0.4);
    bateau.attr("transform", `translate(${p.x},${p.y})`);
    return;
  }

  const dureeTraversee = 45000; // 45 secondes pour un aller

  function etape(temps) {
    // cycle va de 0 à 2 : de 0 à 1 = aller, de 1 à 2 = retour
    const cycle = (temps / dureeTraversee) % 2;
    const aller = cycle < 1;
    const a = aller ? cycle : 2 - cycle;
    const avancee = a * a * (3 - 2 * a); // ralentit doucement au départ et à l'arrivée

    const p = noeudRoute.getPointAtLength(avancee * longueur);
    const roulis = Math.sin(temps / 600) * 1.2; // le bateau monte et descend sur les vagues

    bateau.attr("transform", `translate(${p.x},${p.y + roulis})`);
    // À l'aller il va vers l'ouest (la gauche) : on le retourne
    dessinBateau.attr("transform", `scale(${aller ? -1 : 1},1) rotate(${Math.sin(temps / 900) * 4})`);

    requestAnimationFrame(etape);
  }
  requestAnimationFrame(etape);
}


/* ---------- 15. PARALLAXE DES TACHES D'AQUARELLE ---------- */

const elementsParallaxe = document.querySelectorAll("[data-vitesse]");

if (!mouvementReduit && elementsParallaxe.length) {
  let enAttente = false;

  window.addEventListener("scroll", () => {
    // On ne recalcule qu'une fois par image affichée (plus fluide)
    if (enAttente) return;
    enAttente = true;
    requestAnimationFrame(() => {
      const defilement = window.scrollY;
      elementsParallaxe.forEach((element) => {
        const vitesse = parseFloat(element.dataset.vitesse);
        element.style.translate = `0 ${defilement * vitesse}px`;
      });
      enAttente = false;
    });
  }, { passive: true });
}
/* ---------- 16. ★ ÉTAPE 3 : LE DÉCOR VIVANT ---------- */


/* 16.1 Petites vagues qui ondulent dans les océans */
const POINTS_VAGUES = [
  [-40, 40], [-30, 25], [-48, 8], [-22, 2], [-32, -12], [-14, -36], [-45, -32],
  [-150, 32], [-128, 12], [-158, -8], [-118, -28], [170, 12], [158, -36], [-172, 46],
  [70, -12], [86, -30], [58, -36], [88, 4], [0, -50], [120, -50], [-95, -50], [25, -45]
];

const groupeVagues = coucheZoom.append("g").attr("class", "vaguelettes");
POINTS_VAGUES.forEach(([longitude, latitude], i) => {
  const [x, y] = projection([longitude, latitude]);
  groupeVagues.append("g")
    .attr("transform", `translate(${x},${y})`)
    .append("path")
    .attr("class", "vaguelette")
    .attr("d", "M-10,0 q5,-4 10,0 t10,0")
    .style("animation-delay", `${-(i * 0.7)}s`); // chaque vague a son propre rythme
});


/* 16.2 Les baleines qui sortent la tête de l'eau */
// Une "fenêtre" qui cache tout ce qui est sous la surface de l'eau
defs.append("clipPath").attr("id", "clip-baleine")
  .append("rect").attr("x", -30).attr("y", -40).attr("width", 60).attr("height", 46);

function ajouterBaleine(longitude, latitude, classe) {
  const [x, y] = projection([longitude, latitude]);
  const baleine = coucheZoom.append("g")
    .attr("class", `baleine ${classe}`)
    .attr("transform", `translate(${x},${y})`);

  // Le jet d'eau
  baleine.append("path")
    .attr("class", "baleine__jet")
    .attr("d", "M4,-11 q-3,-6 -7,-8 M4,-11 q0,-7 0,-11 M4,-11 q3,-6 7,-8")
    .attr("fill", "none")
    .attr("stroke", "#8EC5E0")
    .attr("stroke-width", 1.6)
    .attr("stroke-linecap", "round");

  // Le dos de la baleine (qui monte et descend)
  const corps = baleine.append("g")
    .attr("clip-path", "url(#clip-baleine)")
    .append("g")
    .attr("class", "baleine__corps");
  corps.append("path")
    .attr("d", "M-18,6 C-16,-8 6,-12 16,-2 C18,0 18,4 16,6 Z")
    .attr("fill", "#1F5F8B")
    .attr("stroke", "#1E2A3A")
    .attr("stroke-width", 1);
  corps.append("path")
    .attr("d", "M6,2 q5,1 9,-1")
    .attr("fill", "none")
    .attr("stroke", "#1E2A3A")
    .attr("stroke-width", 0.8);
  corps.append("circle").attr("cx", 9).attr("cy", -3).attr("r", 1.2).attr("fill", "#F7F3EA");

  // Les remous à la surface
  baleine.append("path")
    .attr("class", "baleine__remous")
    .attr("d", "M-24,7 q4,-3 8,0 t8,0 t8,0 t8,0 t8,0 t8,0");
}

ajouterBaleine(-25, -22, "baleine--1");   // Atlantique Sud (visible aussi sur téléphone)
ajouterBaleine(-140, 5, "baleine--2");    // Pacifique


/* 16.3 ★ Les noms des océans : des jeux de mots gourmands */
// Même écriture que l'ancienne annotation « ici on mange bien » (classe annotation--plume,
// police --police-accroche), avec une encre un peu transparente (voir .nom-ocean dans style.css).
// Les textes sont dans data/traductions.js ("ocean.pacifique", "ocean.atlantique"…).
// position = [longitude, latitude] du milieu du nom : choisie pour qu'aucun nom,
// dans aucune des 3 langues, ne touche un pays (à revérifier si on change un nom !)
// rotation = inclinaison en degrés ; courbe = creux de l'arc (comme sur les vieilles cartes)
// taille = taille de l'écriture (la Méditerranée est petite : on écrit plus petit)
// deuxLignes = true : toujours sur deux lignes (utile pour une mer étroite) ; false : toujours sur une ligne ;
//              (rien : une ligne sur ordinateur, deux sur téléphone)
// telephone = réglages pour la carte du téléphone (plus haute, écriture plus grosse) :
//             position et taille choisies pour qu'aucun nom ne touche un pays
const OCEANS = [
  { cle: "ocean.pacifique",    position: [-130, -14], rotation: -5, courbe: 10, taille: 14, encre: "sepia",
    telephone: { position: [-130, -14], taille: 19 } },
  { cle: "ocean.atlantique",   position: [-19, -37],  rotation: 6,  courbe: 8,  taille: 14, encre: "sepia",
    telephone: { position: [-19, -36], taille: 19 } },
  { cle: "ocean.indien",       position: [82, -22],   rotation: -4, courbe: 8,  taille: 14, encre: "sepia",
    telephone: { position: [81, -22], taille: 19 } },
  { cle: "ocean.austral",      position: [60, -58],   rotation: 2,  courbe: 10, taille: 15, encre: "sepia",
    telephone: { position: [60, -58], taille: 19 } },
  // La Méditerranée est minuscule à l'échelle du monde : son nom (sur une ligne) se lit en zoomant
  { cle: "ocean.mediterranee", position: [21, 34],    rotation: -3, courbe: 2,  taille: 3,  encre: "sepia", deuxLignes: false }
];

// Sur téléphone (carte haute, même règle que le zoom de départ), on utilise les réglages
// "telephone" (écriture plus grosse) et les noms passent sur deux lignes
const carteDeTelephone = HAUTEUR > LARGEUR * 0.8;
const groupeOceans = coucheZoom.append("g").attr("class", "annotations noms-oceans");

// Coupe un texte en deux lignes à peu près égales (à un espace)
function couperEnDeux(texte) {
  const mots = texte.split(" ");
  if (mots.length < 2) return [texte];
  let meilleur = 1;
  mots.forEach((mot, i) => {
    if (i === 0) return;
    const ecart = Math.abs(mots.slice(0, i).join(" ").length - mots.slice(i).join(" ").length);
    const ecartMeilleur = Math.abs(mots.slice(0, meilleur).join(" ").length - mots.slice(meilleur).join(" ").length);
    if (ecart < ecartMeilleur) meilleur = i;
  });
  return [mots.slice(0, meilleur).join(" "), mots.slice(meilleur).join(" ")];
}

// Dessine (ou redessine) les noms : au départ, quand la police est chargée, et à chaque changement de langue
function dessinerOceans() {
  groupeOceans.selectAll("*").remove();
  defs.selectAll(".chemin-ocean").remove();

  OCEANS.forEach((reglageOrdinateur, i) => {
    // Sur téléphone, les réglages "telephone" remplacent ceux de l'ordinateur
    const ocean = carteDeTelephone && reglageOrdinateur.telephone
      ? { ...reglageOrdinateur, ...reglageOrdinateur.telephone }
      : reglageOrdinateur;
    const [x, y] = projection(ocean.position);
    const taille = ocean.taille;
    const texte = trad(ocean.cle);
    // Deux lignes sur téléphone (les noms restent étroits), sauf si deuxLignes dit autre chose
    const surDeuxLignes = ocean.deuxLignes !== undefined ? ocean.deuxLignes : carteDeTelephone;
    const lignes = surDeuxLignes ? couperEnDeux(texte) : [texte];

    const groupe = groupeOceans.append("g")
      .attr("transform", `translate(${x},${y}) rotate(${ocean.rotation})`);

    lignes.forEach((ligne, j) => {
      const decalage = (j - (lignes.length - 1) / 2) * taille * 1.9; // l'interligne

      // On mesure la ligne pour que l'arc ait juste la bonne longueur
      const mesure = groupe.append("text")
        .attr("class", "annotation annotation--plume nom-ocean")
        .style("font-size", `${taille}px`)
        .text(ligne);
      const demiLargeur = mesure.node().getComputedTextLength() / 2 + taille;
      mesure.remove();

      // L'arc doux sur lequel le nom est écrit
      const id = `chemin-ocean-${i}-${j}`;
      defs.append("path")
        .attr("class", "chemin-ocean")
        .attr("id", id)
        .attr("d", `M${-demiLargeur},${decalage} Q0,${decalage - ocean.courbe * 2} ${demiLargeur},${decalage}`);

      groupe.append("text")
        .attr("class", `annotation annotation--plume annotation--${ocean.encre} nom-ocean`)
        .style("font-size", `${taille}px`)
        .append("textPath")
        .attr("href", `#${id}`)
        .attr("startOffset", "50%")
        .attr("text-anchor", "middle")
        .text(ligne);
    });
  });
}

dessinerOceans();
// La police arrive parfois après : on redessine pour que les arcs aient la bonne longueur
if (document.fonts && document.fonts.ready) document.fonts.ready.then(dessinerOceans);
// ★ LANGUES : les noms changent avec la langue
document.addEventListener("langue-changee", dessinerOceans);


/* 16.4 L'aiguille de la boussole qui suit la souris (oscille sur téléphone) */
const aiguille = document.getElementById("aiguille-boussole");

if (aiguille && !mouvementReduit) {
  const sourisPrecise = window.matchMedia("(hover: hover) and (pointer: fine)");
  const roseDesVents = document.querySelector(".rose-des-vents");
  let angleCible = 0;
  let angleActuel = 0;

  // Avec une souris : l'aiguille regarde vers le curseur
  window.addEventListener("pointermove", (event) => {
    if (event.pointerType !== "mouse") return;
    const r = roseDesVents.getBoundingClientRect();
    const dx = event.clientX - (r.left + r.width / 2);
    const dy = event.clientY - (r.top + r.height / 2);
    angleCible = (Math.atan2(dx, -dy) * 180) / Math.PI + 8; // +8 car la rose est penchée de -8°
  }, { passive: true });

  function animerAiguille(temps) {
    // Sans souris (téléphone) : l'aiguille hésite doucement
    if (!sourisPrecise.matches) {
      angleCible = Math.sin(temps / 1700) * 22 + Math.sin(temps / 630) * 4;
    }
    // On rapproche doucement l'aiguille de sa cible (par le chemin le plus court)
    const ecart = ((angleCible - angleActuel + 540) % 360) - 180;
    angleActuel += ecart * 0.06;
    aiguille.setAttribute("transform", `rotate(${angleActuel.toFixed(2)})`);
    requestAnimationFrame(animerAiguille);
  }
  requestAnimationFrame(animerAiguille);
}


/* 16.5 Une mouette traverse l'écran toutes les 20 à 30 secondes */
if (!mouvementReduit) {
  function lancerMouette() {
    const mouette = el("div", "mouette");
    mouette.setAttribute("aria-hidden", "true");
    mouette.innerHTML = '<svg viewBox="0 0 60 30"><path d="M4 12 Q16 2 30 16 Q44 2 56 12"/></svg>';

    // Un peu de hasard : sens, hauteur et vitesse
    if (Math.random() < 0.5) mouette.classList.add("mouette--retour");
    mouette.style.setProperty("--y-depart", `${8 + Math.random() * 30}vh`);
    mouette.style.setProperty("--y-arrivee", `${4 + Math.random() * 30}vh`);
    mouette.style.animationDuration = `${13 + Math.random() * 6}s`;

    document.body.append(mouette);

    // Elle disparaît une fois sortie de l'écran
    mouette.addEventListener("animationend", (event) => {
      if (event.target === mouette) mouette.remove();
    });

    // La prochaine arrivera dans 20 à 30 secondes
    setTimeout(lancerMouette, 20000 + Math.random() * 10000);
  }
  setTimeout(lancerMouette, 6000); // la première arrive après 6 secondes
}


/* 16.6 Les sections se « posent » sur la table quand on les voit */
if (!mouvementReduit && "IntersectionObserver" in window) {
  const elementsAPoser = document.querySelectorAll(".cartouche, .carte, .legende-carte, .titre-manuscrit, .objet");

  const observateur = new IntersectionObserver((entrees) => {
    entrees.forEach((entree) => {
      if (!entree.isIntersecting) return;
      const element = entree.target;
      element.classList.add("posee");
      observateur.unobserve(element);
      // On retire le petit décalage ensuite, pour que le survol reste vif
      setTimeout(() => { element.style.transitionDelay = ""; }, 1400);
    });
  }, { threshold: 0.15, rootMargin: "0px 0px -8% 0px" });

  elementsAPoser.forEach((element, i) => {
    element.classList.add("a-poser");
    // Les objets se posent l'un après l'autre
    if (element.classList.contains("objet")) {
      element.style.transitionDelay = `${(i % 4) * 90}ms`;
    }
    observateur.observe(element);
  });
}