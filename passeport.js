/* =========================================================
   passeport.js — Le passeport de l'explorateur (étape 5)
   Il utilise la carte de script.js et les tampons spéciaux
   de jeu.js : c'est pour ça qu'il est chargé APRÈS eux.
   ========================================================= */

(() => {

  /* ---------- 1. RÉGLAGES ---------- */

  const racine = document.getElementById("passeport");
  if (!racine || typeof RECETTES === "undefined") return;

  const reduit = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const CLE = "carnet-saveurs-passeport";
  const CLE_SPECIAUX = "carnet-saveurs-tampons-speciaux";
  const TAMPONS_PAR_PAGE = 6;
  // ★ On compte les PAYS (un pays peut avoir plusieurs recettes)
  const TOTAL_PAYS = typeof PAYS !== "undefined" ? PAYS.length : RECETTES.length;

  // ★ LANGUES : raccourcis vers les traductions (data/traductions.js)
  const t = (cle, valeurs) => (window.Langue ? Langue.t(cle, valeurs) : cle);

  // Les titres à débloquer (triés du plus petit au plus grand)
  // "cle" = le nom du titre dans data/traductions.js
  // On ne garde que les titres atteignables AVANT d'avoir tous les pays :
  // « Légende des saveurs » (tous les pays) reste donc toujours le dernier,
  // quel que soit le nombre de recettes (ex : avec 7 recettes, pas de « Grand explorateur » à 10).
  const TITRES = [
    { seuil: 1, cle: "titre.touriste" },
    { seuil: 5, cle: "titre.voyageur" },
    { seuil: 10, cle: "titre.explorateur" }
  ]
    .filter((titre) => titre.seuil < TOTAL_PAYS)
    .concat({ seuil: TOTAL_PAYS, cle: "titre.legende" });

  // Les tampons spéciaux et leurs emplacements (noms et indices traduits)
  const SPECIAUX = [
    { id: "explorateur-intrepide", cle: "special.explorateur", cleIndice: "special.explorateurIndice", couleur: "#C2457A", symbole: "✦" },
    { id: "fin-connaisseur", cle: "special.connaisseur", cleIndice: "special.connaisseurIndice", couleur: "#7A8B4A", symbole: "❦" }
  ];

  // Le nom d'un pays dans la langue choisie (à partir de son code)
  function nomDuPays(code, nomEnregistre) {
    return window.Langue ? Langue.nomPays(code, nomEnregistre) : nomEnregistre;
  }

  // Les formes et couleurs possibles pour les tampons des pays
  const FORMES = ["rond", "ovale", "rect"];
  const COULEURS = ["#C8643B", "#1F5F8B", "#7A8B4A", "#C2457A", "#1E2A3A", "#8A5A36"];
  const COULEUR_OR = "#B07D1E"; // ★ l'encre dorée des tampons « Menu complet »


  /* ---------- 2. PETITS OUTILS ---------- */

  function el(balise, classe, texte) {
    const element = document.createElement(balise);
    if (classe) element.className = classe;
    if (texte !== undefined && texte !== null) element.textContent = texte;
    return element;
  }

  // Transforme un texte en nombre (toujours le même pour le même texte)
  // → chaque pays a toujours la même forme, couleur et inclinaison de tampon
  function empreinte(texte) {
    let h = 0;
    for (const lettre of texte) h = (h * 31 + lettre.charCodeAt(0)) >>> 0;
    return h;
  }

  function formaterDate(iso) {
    const locale = window.Langue ? Langue.locale() : "fr-FR";
    return new Date(iso)
      .toLocaleDateString(locale, { day: "2-digit", month: "short", year: "numeric" })
      .toUpperCase();
  }

  function couleurDuPays(code) {
    return COULEURS[empreinte(code) % COULEURS.length];
  }

  // Ajoute le filtre "encre irrégulière" aux filtres SVG de la page
  const defsFiltres = document.querySelector(".filtres-svg defs");
  if (defsFiltres && !document.getElementById("filtre-encre")) {
    defsFiltres.insertAdjacentHTML("beforeend", `
      <filter id="filtre-encre" x="-10%" y="-10%" width="120%" height="120%">
        <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="2" seed="3" result="grain"/>
        <feColorMatrix in="grain" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.6 1.5" result="trous"/>
        <feComposite in="SourceGraphic" in2="trous" operator="in" result="encre"/>
        <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="2" seed="9" result="bruit"/>
        <feDisplacementMap in="encre" in2="bruit" scale="3" xChannelSelector="R" yChannelSelector="G"/>
      </filter>`);
  }


  /* ---------- 3. LA SAUVEGARDE (localStorage) ---------- */

  function donneesVides() {
    // recettesLues = les identifiants des recettes lues jusqu'au bout ;
    // menus = les tampons dorés « Menu complet » (toutes les recettes d'un pays lues)
    return { prenom: "", tampons: [], nouveaux: [], speciauxVus: [], recettesLues: [], menus: [], delivre: new Date().toISOString() };
  }

  function charger() {
    try {
      const sauvegarde = JSON.parse(localStorage.getItem(CLE));
      if (sauvegarde) return { ...donneesVides(), ...sauvegarde };
    } catch (erreur) {
      // sauvegarde illisible : on repart de zéro
    }
    return donneesVides();
  }

  function sauver() {
    try {
      localStorage.setItem(CLE, JSON.stringify(donnees));
    } catch (erreur) {
      // stockage impossible (navigation privée…) : tant pis
    }
  }

  let donnees = charger();
  sauver();

  // Les tampons spéciaux sont enregistrés par jeu.js (et plus tard par le quiz)
  function speciauxGagnes() {
    if (window.TamponsSpeciaux) return window.TamponsSpeciaux.liste();
    try {
      return JSON.parse(localStorage.getItem(CLE_SPECIAUX)) || [];
    } catch (erreur) {
      return [];
    }
  }

  function possede(code) {
    return donnees.tampons.some((tampon) => tampon.code === code);
  }

  function titreActuel(nombre) {
    let titre = null;
    TITRES.forEach((t) => { if (nombre >= t.seuil) titre = t; });
    return titre;
  }

  function prochainTitre(nombre) {
    return TITRES.find((t) => t.seuil > nombre) || null;
  }


  /* ---------- 4. LES NOTIFICATIONS EN HAUT DE L'ÉCRAN ---------- */
  // Elles passent l'une après l'autre (file d'attente)

  const fileNotifications = [];
  let notificationEnCours = false;

  function notifier(titre, texte, couleur, symbole) {
    fileNotifications.push({ titre, texte, couleur, symbole });
    if (!notificationEnCours) notificationSuivante();
  }

  function notificationSuivante() {
    const n = fileNotifications.shift();
    if (!n) {
      notificationEnCours = false;
      return;
    }
    notificationEnCours = true;

    const boite = el("div", "notification-haut");
    boite.setAttribute("role", "status");
    boite.style.setProperty("--couleur", n.couleur);
    const texte = el("span", "notification-haut__texte");
    texte.append(el("strong", "", n.titre), el("span", "", n.texte));
    boite.append(el("span", "notification-haut__tampon", n.symbole), texte);
    document.body.append(boite);

    void boite.offsetWidth; // astuce : force le navigateur avant l'animation
    boite.classList.add("visible");
    setTimeout(() => boite.classList.remove("visible"), 3200);
    setTimeout(() => {
      boite.remove();
      notificationSuivante();
    }, 3700);
  }


  /* ---------- 5. GAGNER UN TAMPON DE PAYS ---------- */

  function gagnerTamponPays(recette) {
    if (!recette) return false;
    noterRecetteLue(recette);               // ★ pour le tampon doré « Menu complet »
    if (possede(recette.code)) return false; // un seul tampon par pays

    const titreAvant = titreActuel(donnees.tampons.length);
    // On garde le nom français dans la sauvegarde (il sert à choisir la forme du tampon) ;
    // à l'affichage, le nom est traduit à partir du code du pays.
    const paysFrancais = window.Langue ? Langue.texte(recette.pays, "fr") : recette.pays;
    donnees.tampons.push({ code: recette.code, pays: paysFrancais, date: new Date().toISOString() });
    donnees.nouveaux.push(recette.code);
    sauver();

    notifier(t("notif.nouveauTampon", { pays: nomDuPays(recette.code, paysFrancais) }), t("notif.tamponAttend"), couleurDuPays(recette.code), "✓");

    // Nouveau titre débloqué ?
    const titreApres = titreActuel(donnees.tampons.length);
    if (titreApres && titreApres !== titreAvant) {
      notifier(t("notif.nouveauTitre", { titre: t(titreApres.cle) }), t("notif.felicitations"), "#E8B64A", "★");
    }

    dessinerMarques();
    if (racine.classList.contains("est-ouvert")) construirePages(false);
    majCouverture();
    return true;
  }


  // ★ Une recette lue jusqu'au bout : si TOUTES les recettes du pays sont lues
  // (et qu'il y en a plusieurs), on gagne le tampon doré « Menu complet : [pays] »
  function noterRecetteLue(recette) {
    if (!recette.id || donnees.recettesLues.includes(recette.id)) return;
    donnees.recettesLues.push(recette.id);
    sauver();

    const recettesDuPays = RECETTES.filter((r) => r.code === recette.code);
    const toutesLues = recettesDuPays.every((r) => donnees.recettesLues.includes(r.id));
    if (recettesDuPays.length < 2 || !toutesLues || donnees.menus.some((m) => m.code === recette.code)) return;

    const paysFrancais = window.Langue ? Langue.texte(recette.pays, "fr") : recette.pays;
    donnees.menus.push({ code: recette.code, pays: paysFrancais, date: new Date().toISOString() });
    donnees.nouveaux.push(`menu-${recette.code}`);
    sauver();
    // On attend un peu, pour que la notification arrive après celle du tampon du pays
    setTimeout(() => {
      notifier(t("notif.menuComplet", { pays: nomDuPays(recette.code, paysFrancais) }), t("notif.tamponAttend"), COULEUR_OR, "✦");
      if (racine.classList.contains("est-ouvert")) construirePages(false);
      majCouverture();
    }, 50);
  }


  /* ---------- 6. LES MINI-TAMPONS SUR LA CARTE ---------- */

  let groupeMarques = null;

  function dessinerMarques() {
    // On a besoin de la carte de script.js
    if (typeof coucheZoom === "undefined" || typeof groupePays === "undefined") return;
    if (!groupeMarques) groupeMarques = coucheZoom.append("g").attr("class", "marques-tampons");

    const codes = new Set(donnees.tampons.map((t) => t.code));
    const paysTamponnes = groupePays.selectAll(".pays--recette").data().filter((d) => codes.has(d.id));

    const marques = groupeMarques.selectAll("g.marque").data(paysTamponnes, (d) => d.id);
    marques.exit().remove();
    const nouvelles = marques.enter().append("g")
      .attr("class", "marque")
      .attr("transform", (d) => {
        const [x, y] = chemin.centroid(d);
        return `translate(${x},${y}) rotate(-12)`;
      });
    nouvelles.append("circle").attr("r", 7);
    nouvelles.append("path").attr("d", "M-3.5,0 L-1,3 L4,-3");
  }

  // La carte se charge depuis Internet : on attend qu'elle soit prête
  document.addEventListener("carte-prete", dessinerMarques);
  dessinerMarques();


  /* ---------- 7. LA CONSTRUCTION DES PAGES ---------- */

  const couverture = document.getElementById("passeport-couverture");
  const badge = document.getElementById("passeport-badge");
  const interieur = document.getElementById("passeport-interieur");
  const pagesConteneur = document.getElementById("passeport-pages");
  const points = document.getElementById("passeport-points");

  // ★ Le portrait de l'explorateur en pixel art (dessiné par explorateur.js)
  function portraitExplorateur() {
    const canvas = el("canvas", "explo__portrait");
    canvas.setAttribute("role", "img");
    canvas.setAttribute("aria-label", t("explo.portrait"));
    Explorateur.dessinerPortrait(canvas);
    return canvas;
  }

  // ★ Les réglages du personnage : des flèches ‹ › pour les objets, des ronds pour les couleurs
  function reglagesExplorateur(canvas) {
    const bloc = el("div", "explo");
    bloc.setAttribute("role", "group");
    bloc.setAttribute("aria-label", t("explo.titre"));

    const ligne = (cle) => {
      const rangee = el("div", "explo__ligne");
      const nom = t(`explo.${cle}`);
      rangee.append(el("span", "explo__nom", nom));
      bloc.append(rangee);
      return { rangee, nom };
    };
    const choisir = (cle, valeur) => {
      Explorateur.changer(cle, valeur);
      Explorateur.dessinerPortrait(canvas); // l'aperçu change tout de suite
    };

    // ‹ chapeau › et ‹ accessoire ›
    const fleches = (cle) => {
      const { rangee, nom } = ligne(cle);
      const valeurs = Explorateur.OPTIONS[cle];
      const texte = el("span", "explo__valeur", t(`explo.${cle}.${Explorateur.choix[cle]}`));
      texte.setAttribute("aria-live", "polite");
      const bouton = (signe, sens, cleTexte) => {
        const b = el("button", "explo__fleche", signe);
        b.type = "button";
        b.setAttribute("aria-label", t(cleTexte, { nom }));
        b.addEventListener("click", () => {
          const i = valeurs.indexOf(Explorateur.choix[cle]);
          choisir(cle, valeurs[(i + sens + valeurs.length) % valeurs.length]);
          texte.textContent = t(`explo.${cle}.${Explorateur.choix[cle]}`);
        });
        return b;
      };
      rangee.append(bouton("‹", -1, "explo.precedent"), texte, bouton("›", 1, "explo.suivant"));
    };

    // Les ronds de couleur
    const ronds = (cle, couleurDe, nomDe) => {
      const { rangee, nom } = ligne(cle);
      const groupe = el("span", "explo__ronds");
      Explorateur.OPTIONS[cle].forEach((valeur) => {
        const rond = el("button", "explo__rond");
        rond.type = "button";
        rond.style.setProperty("--couleur", couleurDe(valeur));
        rond.setAttribute("aria-label", `${nom} : ${nomDe(valeur)}`);
        rond.setAttribute("aria-pressed", String(Explorateur.choix[cle] === valeur));
        rond.addEventListener("click", () => {
          choisir(cle, valeur);
          groupe.querySelectorAll(".explo__rond").forEach((r) => r.setAttribute("aria-pressed", String(r === rond)));
        });
        groupe.append(rond);
      });
      rangee.append(groupe);
    };

    const couleur = (valeur) => Explorateur.COULEURS[valeur];
    const nomCouleur = (valeur) => t(`explo.couleur.${valeur}`);
    fleches("chapeau");
    ronds("couleurChapeau", couleur, nomCouleur);
    ronds("couleurSac", couleur, nomCouleur);
    ronds("peau", (i) => Explorateur.PEAUX[i], (i) => t("explo.teinte", { n: i + 1 }));
    fleches("accessoire");
    return bloc;
  }

  function creerPage(titre) {
    const page = el("article", "passeport__page");
    page.append(el("h3", "passeport__titre-page", titre));
    return page;
  }

  // La ligne "lisible par machine", comme sur les vrais passeports
  function ligneMachine() {
    const nom = (donnees.prenom || "inconnu")
      .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
      .toUpperCase().replace(/[^A-Z]/g, "<");
    return ("P<SAV<<" + nom).padEnd(36, "<").slice(0, 36);
  }

  // --- Page 1 : identité ---
  function pageIdentite() {
    const page = creerPage(t("passeport.pageIdentite"));
    const nombre = donnees.tampons.length;
    const titre = titreActuel(nombre);
    const prochain = prochainTitre(nombre);

    const bloc = el("div", "identite");
    const photo = el("div", "passeport__photo");
    const portrait = portraitExplorateur();
    photo.append(portrait);

    const infos = el("div", "passeport__infos");

    // Le champ du prénom (sauvegardé à chaque lettre)
    const label = el("label", "passeport__label", t("passeport.prenom"));
    label.htmlFor = "passeport-prenom";
    const champ = el("input", "passeport__champ");
    champ.id = "passeport-prenom";
    champ.type = "text";
    champ.maxLength = 24;
    champ.placeholder = t("passeport.prenomPlaceholder");
    champ.autocomplete = "off";
    champ.value = donnees.prenom;

    const machine = el("p", "passeport__machine", ligneMachine());
    champ.addEventListener("input", () => {
      donnees.prenom = champ.value.trim();
      sauver();
      machine.textContent = ligneMachine();
    });

    const ligneTitre = el("div", "passeport__ligne");
    ligneTitre.append(
      el("span", "passeport__label", t("passeport.titreLabel")),
      el("p", "passeport__titre-actuel", titre ? t(titre.cle) : t("passeport.enHerbe"))
    );

    infos.append(label, champ, ligneTitre);
    bloc.append(photo, infos);
    page.append(bloc, reglagesExplorateur(portrait));

    // La progression avec une barre dessinée à la main
    page.append(el("p", "passeport__progression", t("passeport.progression", { n: nombre, total: TOTAL_PAYS })));
    const ratio = TOTAL_PAYS ? nombre / TOTAL_PAYS : 0;
    const barre = el("div", "passeport__barre");
    barre.innerHTML = '<svg class="passeport__barre-svg" viewBox="0 0 200 18" preserveAspectRatio="none" aria-hidden="true">'
      + '<rect class="passeport__barre-remplie" x="3" y="4" width="194" height="10" style="transform: scaleX(0)"/>'
      + '<path class="passeport__barre-cadre" d="M2 4 C 60 2, 140 5, 198 3 C 199 8, 197 12, 198 15 C 140 16, 60 13, 2 15 C 1 11, 3 7, 2 4 Z"/>'
      + '</svg>';
    page.append(barre);
    // La barre se remplit doucement juste après l'affichage
    requestAnimationFrame(() => requestAnimationFrame(() => {
      const remplie = barre.querySelector(".passeport__barre-remplie");
      if (remplie) remplie.style.transform = `scaleX(${ratio})`;
    }));

    if (prochain) {
      const reste = prochain.seuil - nombre;
      page.append(el("p", "passeport__prochain", t("passeport.prochain", { titre: t(prochain.cle), n: reste })));
    }
    page.append(el("p", "passeport__delivre", t("passeport.delivre", { date: formaterDate(donnees.delivre) })));
    page.append(machine);
    return page;
  }

  // Un tampon de pays (forme, couleur et inclinaison selon le pays)
  // ★ tampon.menu = true : le tampon doré « Menu complet » (rond, à l'encre dorée)
  function creerTampon(tampon, estNouveau) {
    const h = empreinte(tampon.code + tampon.pays + (tampon.menu ? "menu" : ""));
    const forme = tampon.menu ? "rond" : FORMES[h % FORMES.length];
    const div = el("div", `tampon tampon--${forme}${tampon.menu ? " tampon--dore" : ""}${estNouveau ? " tampon--nouveau" : ""}`);
    div.style.setProperty("--couleur", tampon.menu ? COULEUR_OR : couleurDuPays(tampon.code));
    div.style.setProperty("--rotation", `${(h % 29) - 14}deg`);
    div.style.setProperty("--decalage-x", `${(h % 13) - 6}px`);
    div.style.setProperty("--decalage-y", `${(h % 9) - 4}px`);
    div.setAttribute("role", "img");
    const pays = nomDuPays(tampon.code, tampon.pays);
    div.setAttribute("aria-label", tampon.menu
      ? t("passeport.menuAria", { pays, date: formaterDate(tampon.date) })
      : t("passeport.tamponAria", { pays, date: formaterDate(tampon.date) }));
    div.append(
      el("span", "tampon__haut", tampon.menu ? t("passeport.menuComplet") : "✦ Erasmus ✦"),
      el("span", "tampon__pays", pays),
      el("span", "tampon__date", formaterDate(tampon.date))
    );
    return div;
  }

  // --- Pages de tampons des pays ---
  function pageTampons(liste, numero, total, animer) {
    const page = creerPage(total > 1 ? t("passeport.pageTamponsNumero", { n: numero + 1, total }) : t("passeport.pageTampons"));

    if (!liste.length) {
      page.append(el("p", "passeport__note", t("passeport.aucunTampon")));
      page.append(el("div", "emplacement-vide", "?"));
      return page;
    }

    const grille = el("div", "passeport__grille");
    liste.forEach((tampon) => {
      const cle = tampon.menu ? `menu-${tampon.code}` : tampon.code;
      grille.append(creerTampon(tampon, animer && donnees.nouveaux.includes(cle)));
    });
    page.append(grille);

    if (numero === total - 1) {
      const reste = TOTAL_PAYS - donnees.tampons.length;
      page.append(el("p", "passeport__note", reste > 0 ? t("passeport.encore", { n: reste }) : t("passeport.tous")));
    }
    return page;
  }

  // --- Page des tampons spéciaux ---
  function pageSpeciaux(animer) {
    const page = creerPage(t("passeport.pageSpeciaux"));
    const gagnes = speciauxGagnes();
    const grille = el("div", "emplacements-speciaux");

    SPECIAUX.forEach((special) => {
      const bloc = el("div", "emplacement-special");
      const cadre = el("div", "emplacement-special__cadre");
      const gagne = gagnes.find((t) => t.id === special.id);

      if (gagne) {
        const estNouveau = animer && !donnees.speciauxVus.includes(special.id);
        const tampon = el("div", `tampon tampon--rond tampon--special${estNouveau ? " tampon--nouveau" : ""}`);
        tampon.style.setProperty("--couleur", special.couleur);
        tampon.style.setProperty("--rotation", "-8deg");
        tampon.setAttribute("role", "img");
        tampon.setAttribute("aria-label", t("passeport.specialAria", { nom: t(special.cle) }));
        tampon.append(
          el("span", "tampon__haut", `${special.symbole} ${t("passeport.special")} ${special.symbole}`),
          el("span", "tampon__pays", t(special.cle)),
          el("span", "tampon__date", formaterDate(gagne.date))
        );
        cadre.classList.add("est-rempli");
        cadre.append(tampon);
      } else {
        cadre.append(el("span", "emplacement-special__vide", special.symbole));
      }

      bloc.append(
        cadre,
        el("p", "emplacement-special__nom", t(special.cle)),
        el("p", "emplacement-special__indice", gagne ? t("passeport.obtenu") : t(special.cleIndice))
      );
      grille.append(bloc);
    });

    page.append(grille);
    return page;
  }

  // Construit toutes les pages du passeport
  function construirePages(animerNouveaux) {
    const pages = [pageIdentite()];

    // Les tampons des pays, suivis des tampons dorés « Menu complet »
    const tampons = donnees.tampons.concat(donnees.menus.map((menu) => ({ ...menu, menu: true })));
    const nbPagesTampons = Math.max(1, Math.ceil(tampons.length / TAMPONS_PAR_PAGE));
    for (let p = 0; p < nbPagesTampons; p++) {
      const morceau = tampons.slice(p * TAMPONS_PAR_PAGE, (p + 1) * TAMPONS_PAR_PAGE);
      pages.push(pageTampons(morceau, p, nbPagesTampons, animerNouveaux));
    }
    pages.push(pageSpeciaux(animerNouveaux));

    // Numéro en bas de chaque page
    pages.forEach((page, i) => page.append(el("span", "passeport__numero", `— ${i + 1} —`)));
    pagesConteneur.replaceChildren(...pages);

    // Les petits points de navigation
    points.replaceChildren(...pages.map((page, i) => {
      const point = el("button", "passeport__point");
      point.type = "button";
      point.setAttribute("aria-label", t("passeport.allerPage", { n: i + 1 }));
      point.addEventListener("click", () => allerALaPage(i));
      return point;
    }));
    majPoints();
  }


  /* ---------- 8. OUVRIR / FERMER LE PASSEPORT ---------- */

  // Le badge "nouveau tampon !" sur la couverture
  function majCouverture() {
    const nouveauxSpeciaux = speciauxGagnes().filter((t) => !donnees.speciauxVus.includes(t.id)).length;
    const total = donnees.nouveaux.length + nouveauxSpeciaux;
    badge.hidden = total === 0;
    badge.textContent = t("passeport.badge", { n: total });
  }

  // Une fois le passeport ouvert, les nouveaux tampons ont été vus
  function marquerCommeVus() {
    donnees.nouveaux = [];
    donnees.speciauxVus = speciauxGagnes().map((t) => t.id);
    sauver();
    majCouverture();
  }

  function ouvrir() {
    if (racine.classList.contains("est-ouvert") || racine.classList.contains("ouverture")) return;
    construirePages(true); // true = les nouveaux tampons tremblent
    marquerCommeVus();
    couverture.setAttribute("aria-expanded", "true");

    const afficherInterieur = () => {
      couverture.hidden = true;
      interieur.hidden = false;
      racine.classList.remove("ouverture");
      racine.classList.add("est-ouvert");
      pagesConteneur.scrollLeft = 0;
      document.getElementById("passeport-fermer").focus({ preventScroll: true });
    };

    if (reduit) {
      afficherInterieur();
    } else {
      racine.classList.add("ouverture");
      setTimeout(afficherInterieur, 600);
    }
  }

  function fermer() {
    racine.classList.remove("est-ouvert");
    interieur.hidden = true;
    couverture.hidden = false;
    couverture.setAttribute("aria-expanded", "false");
    document.getElementById("passeport-confirmation").hidden = true;
    if (!reduit) {
      racine.classList.add("fermeture");
      setTimeout(() => racine.classList.remove("fermeture"), 600);
    }
    couverture.focus({ preventScroll: true });
  }

  couverture.addEventListener("click", ouvrir);
  document.getElementById("passeport-fermer").addEventListener("click", fermer);


  /* ---------- 9. NAVIGUER ENTRE LES PAGES ---------- */

  function largeurPage() {
    const page = pagesConteneur.querySelector(".passeport__page");
    return page ? page.getBoundingClientRect().width : pagesConteneur.clientWidth;
  }

  function allerALaPage(i) {
    pagesConteneur.scrollTo({ left: i * largeurPage(), behavior: reduit ? "auto" : "smooth" });
  }

  function majPoints() {
    const i = Math.round(pagesConteneur.scrollLeft / Math.max(1, largeurPage()));
    points.querySelectorAll(".passeport__point").forEach((point, j) => {
      point.classList.toggle("actif", j === i);
    });
  }

  document.getElementById("passeport-precedent").addEventListener("click", () => {
    pagesConteneur.scrollBy({ left: -pagesConteneur.clientWidth, behavior: reduit ? "auto" : "smooth" });
  });
  document.getElementById("passeport-suivant").addEventListener("click", () => {
    pagesConteneur.scrollBy({ left: pagesConteneur.clientWidth, behavior: reduit ? "auto" : "smooth" });
  });
  pagesConteneur.addEventListener("scroll", () => requestAnimationFrame(majPoints), { passive: true });


  /* ---------- 10. RECOMMENCER MON VOYAGE (avec confirmation) ---------- */

  const boutonRecommencer = document.getElementById("passeport-recommencer");
  const confirmation = document.getElementById("passeport-confirmation");

  boutonRecommencer.addEventListener("click", () => {
    confirmation.hidden = false;
    document.getElementById("passeport-annuler").focus();
  });
  document.getElementById("passeport-annuler").addEventListener("click", () => {
    confirmation.hidden = true;
    boutonRecommencer.focus();
  });
  document.getElementById("passeport-confirmer").addEventListener("click", () => {
    try {
      localStorage.removeItem(CLE);
      localStorage.removeItem(CLE_SPECIAUX); // les tampons spéciaux aussi (le record du jeu est gardé)
    } catch (erreur) {
      // pas grave
    }
    donnees = donneesVides();
    sauver();
    confirmation.hidden = true;
    dessinerMarques();
    construirePages(false);
    majCouverture();
    notifier(t("notif.nouveauDepart"), t("notif.passeportNeuf"), "#1F5F8B", "↺");
  });


  /* ---------- 11. ÉCOUTER LE RESTE DU SITE ---------- */

  // Quand un carnet est lu jusqu'aux conseils de voyage (envoyé par script.js)
  document.addEventListener("carnet-lu", (event) => gagnerTamponPays(event.detail.recette));

  // Quand le jeu donne un tampon spécial (envoyé par jeu.js)
  document.addEventListener("tampon-special-gagne", () => {
    majCouverture();
    if (racine.classList.contains("est-ouvert")) construirePages(false);
  });

  // ★ LANGUES : on réécrit le passeport dans la nouvelle langue
  document.addEventListener("langue-changee", () => {
    majCouverture();
    if (racine.classList.contains("est-ouvert")) {
      const position = pagesConteneur.scrollLeft;
      construirePages(false);
      pagesConteneur.scrollLeft = position; // on reste sur la même page
    }
  });

  // On rend quelques fonctions accessibles aux autres fichiers (ex : surprise.js)
  window.Passeport = {
    possede,
    gagnerTamponPays,
    ouvrir
  };

  majCouverture();

})();