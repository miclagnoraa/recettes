/* =========================================================
   langue.js — Le site en trois langues (français, anglais, espagnol)
   - Les textes sont dans data/traductions.js (chargé juste avant).
   - Le français est la langue par défaut ; le choix du visiteur
     est mémorisé (localStorage) pour sa prochaine visite.
   - Dans le HTML, un élément se traduit tout seul s'il a :
       data-i18n="cle"            → son texte
       data-i18n-html="cle"       → son contenu (texte avec <br>, <em>…)
       data-i18n-attr="aria-label:cle; placeholder:cle2"  → ses attributs
   - Dans le JavaScript : Langue.t("cle"), Langue.texte(recette.plat)…
   - Quand la langue change, le signal "langue-changee" prévient
     les autres fichiers pour qu'ils réécrivent leurs textes.
   ========================================================= */

(() => {

  /* ---------- 1. RÉGLAGES ---------- */

  const LANGUES = ["fr", "en", "es"];
  const PAR_DEFAUT = "fr";
  const CLE = "carnet-saveurs-langue";
  // Pour écrire les dates et les nombres à la façon de chaque pays
  const LOCALES = { fr: "fr-FR", en: "en-GB", es: "es-ES" };
  // Le nom de chaque langue dans sa propre langue (pour le sélecteur)
  const NOMS_LANGUES = { fr: "Français", en: "English", es: "Español" };

  // Code numérique des pays de la carte → code à deux lettres
  // (le navigateur sait traduire les noms de pays à partir de ces codes)
  const CODES_PAYS = {
    "004":"AF","008":"AL","010":"AQ","012":"DZ","024":"AO","031":"AZ","032":"AR","036":"AU","040":"AT","044":"BS",
    "050":"BD","051":"AM","056":"BE","064":"BT","068":"BO","070":"BA","072":"BW","076":"BR","084":"BZ","090":"SB",
    "096":"BN","100":"BG","104":"MM","108":"BI","112":"BY","116":"KH","120":"CM","124":"CA","140":"CF","144":"LK",
    "148":"TD","152":"CL","156":"CN","158":"TW","170":"CO","178":"CG","180":"CD","188":"CR","191":"HR","192":"CU",
    "196":"CY","203":"CZ","204":"BJ","208":"DK","214":"DO","218":"EC","222":"SV","226":"GQ","231":"ET","232":"ER",
    "233":"EE","238":"FK","242":"FJ","246":"FI","250":"FR","260":"TF","262":"DJ","266":"GA","268":"GE","270":"GM",
    "275":"PS","276":"DE","288":"GH","300":"GR","304":"GL","320":"GT","324":"GN","328":"GY","332":"HT","340":"HN",
    "348":"HU","352":"IS","356":"IN","360":"ID","364":"IR","368":"IQ","372":"IE","376":"IL","380":"IT","384":"CI",
    "388":"JM","392":"JP","398":"KZ","400":"JO","404":"KE","408":"KP","410":"KR","414":"KW","417":"KG","418":"LA",
    "422":"LB","426":"LS","428":"LV","430":"LR","434":"LY","440":"LT","442":"LU","450":"MG","454":"MW","458":"MY",
    "466":"ML","478":"MR","484":"MX","496":"MN","498":"MD","499":"ME","504":"MA","508":"MZ","512":"OM","516":"NA",
    "524":"NP","528":"NL","540":"NC","548":"VU","554":"NZ","558":"NI","562":"NE","566":"NG","578":"NO","586":"PK",
    "591":"PA","598":"PG","600":"PY","604":"PE","608":"PH","616":"PL","620":"PT","624":"GW","626":"TL","630":"PR",
    "634":"QA","642":"RO","643":"RU","646":"RW","682":"SA","686":"SN","688":"RS","694":"SL","703":"SK","704":"VN",
    "705":"SI","706":"SO","710":"ZA","716":"ZW","724":"ES","728":"SS","729":"SD","732":"EH","740":"SR","748":"SZ",
    "752":"SE","756":"CH","760":"SY","762":"TJ","764":"TH","768":"TG","780":"TT","784":"AE","788":"TN","792":"TR",
    "795":"TM","800":"UG","804":"UA","807":"MK","818":"EG","826":"GB","834":"TZ","840":"US","854":"BF","858":"UY",
    "860":"UZ","862":"VE","887":"YE","894":"ZM"
  };
  // Les pays de la carte qui n'ont pas de code numérique
  const PAYS_SANS_CODE = {
    "Kosovo": { code: "XK" },
    "N. Cyprus": { cle: "carte.pays.chypreNord" },
    "Somaliland": { cle: "carte.pays.somaliland" }
  };

  // La langue mémorisée (sinon le français)
  let actuelle = PAR_DEFAUT;
  try {
    const memorisee = localStorage.getItem(CLE);
    if (LANGUES.includes(memorisee)) actuelle = memorisee;
  } catch (erreur) {
    // stockage impossible (navigation privée…) : on reste en français
  }
  document.documentElement.lang = actuelle;


  /* ---------- 2. TROUVER UN TEXTE ---------- */

  // Remplit les "trous" {nom}, {n}… d'un texte
  function remplir(texte, valeurs) {
    return texte.replace(/\{(\w+)\}/g, (trou, nom) =>
      valeurs && valeurs[nom] !== undefined && valeurs[nom] !== null ? valeurs[nom] : trou);
  }

  // ★ En français, la ponctuation reste collée au mot (« papier ? » ne se coupe jamais en fin de ligne) :
  // l'espace avant ? ! : ; » et après « devient une espace insécable (U+00A0). L'espace fine est trop serrée avec nos polices.
  // Dans data/traductions.js et data/recettes.js, on écrit donc des espaces normales.
  function collerPonctuation(valeur) {
    if (Array.isArray(valeur)) return valeur.map(collerPonctuation); // les étapes, les conseils…
    if (typeof valeur !== "string") return valeur;
    return valeur.replace(/[ \u00a0]([?!:;»])/g, "\u00a0$1").replace(/«[ \u00a0]/g, "«\u00a0");
  }

  // Choisit "un" ou "autres" quand le texte dépend d'un nombre
  function selonNombre(valeur, n) {
    if (valeur && typeof valeur === "object") return n === 1 ? valeur.un : valeur.autres;
    return valeur;
  }

  // Le texte d'une clé de data/traductions.js, dans la langue choisie.
  // Si la traduction manque, on prend le français ; si la clé n'existe pas, on affiche la clé.
  function t(cle, valeurs) {
    const entree = typeof TRADUCTIONS !== "undefined" ? TRADUCTIONS[cle] : null;
    if (!entree) return cle;
    const n = valeurs ? valeurs.n : undefined;
    let texte = selonNombre(entree[actuelle], n);
    if (texte === undefined || texte === null) texte = selonNombre(entree[PAR_DEFAUT], n);
    if (texte === undefined || texte === null) return cle;
    const complet = remplir(String(texte), valeurs);
    return actuelle === "fr" ? collerPonctuation(complet) : complet;
  }

  // Un texte de recette : soit un simple texte, soit { fr: …, en: …, es: … }.
  // Si la langue choisie manque, on prend le français.
  // (Un texte vide "" veut dire "rien à afficher dans cette langue".)
  function texte(valeur, langue) {
    if (valeur === undefined || valeur === null) return "";
    if (typeof valeur !== "object" || Array.isArray(valeur)) return valeur;
    const choix = valeur[langue || actuelle];
    if (choix !== undefined && choix !== null) return (langue || actuelle) === "fr" ? collerPonctuation(choix) : choix;
    if (valeur[PAR_DEFAUT] !== undefined && valeur[PAR_DEFAUT] !== null) return valeur[PAR_DEFAUT];
    const premiere = Object.values(valeur)[0];
    return premiere === undefined ? "" : premiere;
  }

  // Le nom d'un pays dans la langue choisie
  // (celui de recettes.js s'il y a une recette, sinon celui que connaît le navigateur)
  const traducteursPays = {};
  function nomPays(code, nomSurLaCarte) {
    const recette = typeof RECETTES !== "undefined" ? RECETTES.find((r) => r.code === code) : null;
    if (recette && recette.pays) return texte(recette.pays);

    const special = !code && nomSurLaCarte ? PAYS_SANS_CODE[nomSurLaCarte] : null;
    if (special && special.cle) return t(special.cle);
    const deuxLettres = code ? CODES_PAYS[code] : special && special.code;

    if (deuxLettres && typeof Intl !== "undefined" && Intl.DisplayNames) {
      try {
        if (!traducteursPays[actuelle]) {
          traducteursPays[actuelle] = new Intl.DisplayNames([LOCALES[actuelle]], { type: "region" });
        }
        const nom = traducteursPays[actuelle].of(deuxLettres);
        if (nom && nom !== deuxLettres) return nom;
      } catch (erreur) {
        // vieux navigateur : on garde le nom de la carte
      }
    }
    return nomSurLaCarte || t("carte.terreInconnue");
  }

  function locale() {
    return LOCALES[actuelle];
  }

  // Une date écrite à la façon de la langue choisie
  function formaterDate(date, options) {
    return new Date(date).toLocaleDateString(locale(), options);
  }


  /* ---------- 3. TRADUIRE LE HTML ---------- */

  function appliquer(racine) {
    const zone = racine || document;
    zone.querySelectorAll("[data-i18n]").forEach((element) => {
      element.textContent = t(element.dataset.i18n);
    });
    zone.querySelectorAll("[data-i18n-html]").forEach((element) => {
      element.innerHTML = t(element.dataset.i18nHtml); // textes de notre fichier uniquement
    });
    zone.querySelectorAll("[data-i18n-attr]").forEach((element) => {
      element.dataset.i18nAttr.split(";").forEach((paire) => {
        const [attribut, cle] = paire.split(":").map((morceau) => morceau.trim());
        if (attribut && cle) element.setAttribute(attribut, t(cle));
      });
    });
  }


  /* ---------- 4. LE SÉLECTEUR : TROIS ÉTIQUETTES À BAGAGES ---------- */

  const selecteur = document.createElement("nav");
  selecteur.className = "langues";
  selecteur.dataset.i18nAttr = "aria-label:langue.choisir";
  // La ficelle à laquelle pendent les étiquettes
  selecteur.innerHTML = '<svg class="langues__ficelle" viewBox="0 0 150 30" preserveAspectRatio="none" aria-hidden="true">'
    + '<path d="M2 4 C 30 14, 50 16, 75 12 S 125 6, 148 14"/></svg>';

  const boutons = LANGUES.map((code, i) => {
    const bouton = document.createElement("button");
    bouton.type = "button";
    bouton.className = `etiquette-langue etiquette-langue--${i + 1}`;
    bouton.lang = code;
    bouton.dataset.langue = code;
    bouton.setAttribute("aria-label", NOMS_LANGUES[code]);
    bouton.title = NOMS_LANGUES[code];
    // L'œillet (le petit trou renforcé) puis le code de la langue
    bouton.innerHTML = `<span class="etiquette-langue__oeillet" aria-hidden="true"></span><span class="etiquette-langue__code">${code.toUpperCase()}</span>`;
    bouton.addEventListener("click", () => changer(code));
    selecteur.append(bouton);
    return bouton;
  });

  function majSelecteur() {
    boutons.forEach((bouton) => {
      const active = bouton.dataset.langue === actuelle;
      bouton.classList.toggle("est-active", active); // l'étiquette "tamponnée"
      bouton.setAttribute("aria-pressed", active ? "true" : "false");
    });
  }

  document.body.prepend(selecteur);
  majSelecteur();


  /* ---------- 5. CHANGER DE LANGUE ---------- */

  const reduit = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let minuteurEncre;

  function changer(code) {
    if (!LANGUES.includes(code) || code === actuelle) return;
    actuelle = code;
    try {
      localStorage.setItem(CLE, code);
    } catch (erreur) {
      // pas grave : la langue ne sera simplement pas retenue
    }
    document.documentElement.lang = code;
    appliquer();
    majSelecteur();

    // Les autres fichiers réécrivent leurs textes (carnet, passeport, quiz…)
    document.dispatchEvent(new CustomEvent("langue-changee", { detail: { langue: code } }));

    // Petit effet "encre qui sèche" sur les textes
    if (!reduit) {
      const racine = document.documentElement;
      racine.classList.remove("langue-encre");
      void racine.offsetWidth; // astuce : relance l'animation
      racine.classList.add("langue-encre");
      clearTimeout(minuteurEncre);
      minuteurEncre = setTimeout(() => racine.classList.remove("langue-encre"), 700);
    }
  }

  function surChangement(fonction) {
    document.addEventListener("langue-changee", fonction);
  }


  /* ---------- 6. AU CHARGEMENT ---------- */

  appliquer();

  // On rend ces outils accessibles à tous les fichiers du site
  window.Langue = {
    t,
    texte,
    nomPays,
    locale,
    formaterDate,
    appliquer,
    changer,
    surChangement,
    get actuelle() { return actuelle; },
    LANGUES
  };

})();
