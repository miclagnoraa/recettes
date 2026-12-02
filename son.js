/* =========================================================
   son.js — Son d'ambiance et effets sonores (étape 10)
   - Son DÉSACTIVÉ par défaut, choix mémorisé (localStorage).
   - Chaque son peut venir d'un fichier du dossier sons/
     (ex : sons/bling.mp3). S'il n'existe pas, le navigateur
     fabrique le son lui-même.
   ========================================================= */

(() => {

  /* ---------- 1. RÉGLAGES ---------- */

  const CLE = "carnet-saveurs-son";
  const FICHIER_VAGUES = "sons/vagues.mp3";
  const VOLUME_VAGUES = 0.35;

  // Sons joués plus doucement que les autres (environ 30 %)
  const SONS_DOUX = ["page", "ressac"];

  let actif = false;
  try {
    actif = localStorage.getItem(CLE) === "oui";
  } catch (erreur) {
    actif = false;
  }


  /* ---------- 2. LE BOUTON COQUILLAGE (fixe dans le coin) ---------- */

  const bouton = document.createElement("button");
  bouton.type = "button";
  bouton.className = "bouton-son";
  bouton.innerHTML = `<svg viewBox="0 0 40 40" aria-hidden="true">
      <path class="bouton-son__coquille" d="M20 33 L7 17 Q8 6 20 5 Q32 6 33 17 Z"/>
      <path class="bouton-son__stries" d="M20 33 L11 10 M20 33 L16 7 M20 33 L20 5 M20 33 L24 7 M20 33 L29 10"/>
      <path class="bouton-son__base" d="M15 33 H25 L23 37 H17 Z"/>
      <path class="bouton-son__onde" d="M35 12 q3 4 0 8 M38 9 q5 7 0 14"/>
      <path class="bouton-son__muet" d="M31 8 L39 22"/>
    </svg>`;
  document.body.append(bouton);

  function majBouton() {
    const texte = actif ? "Couper le son" : "Activer le son (vagues et effets sonores)";
    bouton.classList.toggle("est-actif", actif);
    bouton.setAttribute("aria-pressed", actif ? "true" : "false");
    bouton.setAttribute("aria-label", texte);
    bouton.title = texte;
  }
  majBouton();


  /* ---------- 3. L'AUDIO DU NAVIGATEUR ---------- */

  let contexte = null;
  let sortieEffets = null;

  function obtenirContexte() {
    const Contexte = window.AudioContext || window.webkitAudioContext;
    if (!Contexte) return null;
    if (!contexte) {
      contexte = new Contexte();
      // Tous les effets passent par un filtre qui adoucit les aigus
      const filtre = contexte.createBiquadFilter();
      filtre.type = "lowpass";
      filtre.frequency.value = 6000;
      sortieEffets = contexte.createGain();
      sortieEffets.gain.value = 0.5;
      sortieEffets.connect(filtre).connect(contexte.destination);
    }
    if (contexte.state === "suspended") contexte.resume();
    return contexte;
  }

  // Une note : un son pur dont la hauteur peut glisser (f1 → f2)
  function note(ctx, type, f1, f2, debut, duree, volume) {
    const osc = ctx.createOscillator();
    osc.type = type;
    osc.frequency.setValueAtTime(f1, debut);
    if (f2 !== f1) osc.frequency.exponentialRampToValueAtTime(f2, debut + duree * 0.8);
    const enveloppe = ctx.createGain();
    enveloppe.gain.setValueAtTime(0.0001, debut);
    enveloppe.gain.exponentialRampToValueAtTime(volume, debut + 0.01);
    enveloppe.gain.exponentialRampToValueAtTime(0.0001, debut + duree);
    osc.connect(enveloppe).connect(sortieEffets);
    osc.start(debut);
    osc.stop(debut + duree + 0.02);
  }

  // Un souffle : du bruit filtré (papier, vent, craie, clic…)
  function souffle(ctx, debut, duree, volume, typeFiltre, f1, f2, q) {
    const buffer = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * duree), ctx.sampleRate);
    const donnees = buffer.getChannelData(0);
    for (let i = 0; i < donnees.length; i++) donnees[i] = Math.random() * 2 - 1;
    const source = ctx.createBufferSource();
    source.buffer = buffer;

    const filtre = ctx.createBiquadFilter();
    filtre.type = typeFiltre;
    filtre.Q.value = q || 0.8;
    filtre.frequency.setValueAtTime(f1, debut);
    if (f2 !== f1) filtre.frequency.linearRampToValueAtTime(f2, debut + duree);

    const enveloppe = ctx.createGain();
    enveloppe.gain.setValueAtTime(0.0001, debut);
    enveloppe.gain.exponentialRampToValueAtTime(volume, debut + Math.min(0.03, duree / 3));
    enveloppe.gain.exponentialRampToValueAtTime(0.0001, debut + duree);

    source.connect(filtre).connect(enveloppe).connect(sortieEffets);
    source.start(debut);
    source.stop(debut + duree + 0.02);
  }

  // Un bruit "adouci" (moins de grésillement qu'un bruit blanc pur)
  function bruitAdouci(ctx, duree) {
    const buffer = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * duree), ctx.sampleRate);
    const donnees = buffer.getChannelData(0);
    let precedent = 0;
    for (let i = 0; i < donnees.length; i++) {
      precedent = precedent * 0.6 + (Math.random() * 2 - 1) * 0.4;
      donnees[i] = precedent;
    }
    const source = ctx.createBufferSource();
    source.buffer = buffer;
    return source;
  }


  /* ---------- 4. LA "RECETTE" DE CHAQUE EFFET SONORE ---------- */

  let ressacEnCours = null;          // la petite vague du clic sur la carte (synthétisée)
  let dernierFichierRessac = null;   // la même, si elle vient d'un fichier

  const EFFETS = {
    // Page qui tourne : un froissement doux et feutré (papier épais)
    page: (ctx, t) => {
      const duree = 0.4;
      const source = bruitAdouci(ctx, duree);
      source.playbackRate.value = 0.9 + Math.random() * 0.2;   // hauteur légèrement différente à chaque fois

      // Filtre passe-bas (enlève les aigus agressifs) + passe-haut (enlève le grondement)
      const passeBas = ctx.createBiquadFilter();
      passeBas.type = "lowpass";
      passeBas.frequency.value = 1500 + Math.random() * 1000;    // entre 1500 et 2500 Hz
      passeBas.Q.value = 0.5;
      const passeHaut = ctx.createBiquadFilter();
      passeHaut.type = "highpass";
      passeHaut.frequency.value = 200;

      // Volume ≈ 30 % des autres sons, avec une petite variation au hasard
      const volume = 0.12 * (0.8 + Math.random() * 0.4);
      const enveloppe = ctx.createGain();
      enveloppe.gain.setValueAtTime(0, t);
      enveloppe.gain.linearRampToValueAtTime(volume, t + 0.05);          // montée douce (50 ms)
      enveloppe.gain.linearRampToValueAtTime(volume * 0.7, t + 0.1);
      enveloppe.gain.linearRampToValueAtTime(0, t + duree);              // descente lente (300 ms)

      source.connect(passeHaut).connect(passeBas).connect(enveloppe).connect(sortieEffets);
      source.start(t);
      source.stop(t + duree + 0.02);
    },

    // ★ Petite vague qui vient mourir sur le sable (clic sur un pays de la carte)
    ressac: (ctx, t) => {
      // Si une vague est encore en train de jouer, on la coupe doucement
      if (ressacEnCours) {
        const ancienne = ressacEnCours;
        try {
          ancienne.gain.cancelScheduledValues(t);
          ancienne.gain.setValueAtTime(ancienne.gain.value, t);
          ancienne.gain.linearRampToValueAtTime(0, t + 0.08);
          ancienne.source.stop(t + 0.1);
        } catch (erreur) {
          // elle était déjà finie : pas grave
        }
      }

      const montee = 0.4;
      const descente = 0.8;
      const duree = montee + descente;                         // 1,2 seconde en tout

      const source = bruitAdouci(ctx, duree + 0.1);
      source.playbackRate.value = 0.9 + Math.random() * 0.2;   // hauteur légèrement différente

      // Passe-bas entre 800 et 1200 Hz : la vague s'éclaircit en montant, s'assourdit en se retirant
      const frequence = 800 + Math.random() * 400;
      const passeBas = ctx.createBiquadFilter();
      passeBas.type = "lowpass";
      passeBas.Q.value = 0.4;
      passeBas.frequency.setValueAtTime(frequence * 0.7, t);
      passeBas.frequency.linearRampToValueAtTime(frequence, t + montee);
      passeBas.frequency.linearRampToValueAtTime(frequence * 0.55, t + duree);

      const passeHaut = ctx.createBiquadFilter();
      passeHaut.type = "highpass";
      passeHaut.frequency.value = 120;

      // Même niveau que la page qui tourne, avec une petite variation
      const volume = 0.12 * (0.85 + Math.random() * 0.3);
      const enveloppe = ctx.createGain();
      enveloppe.gain.setValueAtTime(0, t);
      enveloppe.gain.linearRampToValueAtTime(volume, t + montee);        // la vague monte (0,4 s)
      enveloppe.gain.linearRampToValueAtTime(volume * 0.35, t + montee + descente * 0.5);
      enveloppe.gain.linearRampToValueAtTime(0, t + duree);              // et se retire (0,8 s)

      source.connect(passeHaut).connect(passeBas).connect(enveloppe).connect(sortieEffets);
      source.start(t);
      source.stop(t + duree + 0.05);

      ressacEnCours = { gain: enveloppe.gain, source };
      source.onended = () => {
        if (ressacEnCours && ressacEnCours.source === source) ressacEnCours = null;
      };
    },

    // Souffle doux (carnet ou passeport qui s'ouvre)
    ouverture: (ctx, t) => souffle(ctx, t, 0.45, 0.35, "bandpass", 300, 1400, 0.8),

    // Tampon : boum sourd + petit claquement
    tampon: (ctx, t) => {
      note(ctx, "sine", 150, 50, t, 0.25, 0.8);
      souffle(ctx, t, 0.06, 0.35, "lowpass", 900, 900);
    },

    // Saut dans le jeu
    saut: (ctx, t) => note(ctx, "square", 320, 720, t, 0.16, 0.12),

    // Ingrédient attrapé : bling !
    bling: (ctx, t) => {
      note(ctx, "triangle", 1320, 1320, t, 0.18, 0.25);
      note(ctx, "triangle", 1760, 1760, t + 0.07, 0.25, 0.22);
    },

    // Fin de partie : une note qui descend
    fin: (ctx, t) => note(ctx, "square", 420, 110, t, 0.5, 0.1),

    // Bonne réponse au quiz : ding
    juste: (ctx, t) => {
      note(ctx, "sine", 880, 880, t, 0.5, 0.35);
      note(ctx, "sine", 1320, 1320, t + 0.08, 0.45, 0.2);
    },

    // Mauvaise réponse : petit bzz grave
    faux: (ctx, t) => note(ctx, "sawtooth", 160, 110, t, 0.3, 0.12),

    // Ingrédient dans la valise : pop
    pop: (ctx, t) => note(ctx, "sine", 520, 880, t, 0.09, 0.3),

    // Ingrédient retiré : pop à l'envers
    retirer: (ctx, t) => note(ctx, "sine", 620, 330, t, 0.1, 0.25),

    // La valise se ferme : boum + clic des deux fermoirs
    fermeture: (ctx, t) => {
      note(ctx, "sine", 110, 45, t, 0.3, 0.9);
      souffle(ctx, t + 0.25, 0.04, 0.3, "highpass", 2000, 2000);
      souffle(ctx, t + 0.38, 0.04, 0.3, "highpass", 2000, 2000);
    },

    // Voyage surprise : tic-tic de l'aiguille qui ralentit
    boussole: (ctx, t) => {
      let moment = t;
      let ecart = 0.05;
      while (moment < t + 2.7) {
        souffle(ctx, moment, 0.015, 0.4, "highpass", 3000, 3000);
        ecart *= 1.12;
        moment += ecart;
      }
      note(ctx, "sine", 900, 900, t + 2.8, 0.12, 0.2);
    },

    // Grattement de craie sur l'ardoise
    craie: (ctx, t) => {
      for (let i = 0; i < 5; i++) {
        souffle(ctx, t + i * 0.09 + Math.random() * 0.03, 0.06, 0.25, "highpass", 2500, 2500);
      }
    },

    // La lettre part : souffle + petit carillon (le drapeau se lève)
    envoi: (ctx, t) => {
      souffle(ctx, t, 0.6, 0.3, "bandpass", 600, 2400, 0.8);
      note(ctx, "sine", 1175, 1175, t + 0.95, 0.4, 0.25);
      note(ctx, "sine", 1568, 1568, t + 1.05, 0.5, 0.2);
    }
  };


  /* ---------- 5. JOUER UN EFFET ---------- */

  const fichiers = {};       // les fichiers déjà essayés
  const derniereFois = {};   // pour ne pas jouer deux fois le même son d'un coup

  function jouer(nom) {
    if (!actif || !EFFETS[nom]) return;

    const maintenant = performance.now();
    if (maintenant - (derniereFois[nom] || 0) < 70) return;
    derniereFois[nom] = maintenant;

    // On essaie le fichier sons/nom.mp3 (une seule fois, puis on s'en souvient)
    if (!(nom in fichiers)) {
      const audio = new Audio(`sons/${nom}.mp3`);
      audio.preload = "auto";
      audio.addEventListener("error", () => { fichiers[nom] = "absent"; });
      fichiers[nom] = audio;
    }
    const audio = fichiers[nom];
    if (audio !== "absent" && audio.readyState >= 2) {
      // Pour la vague de la carte : on coupe la précédente avant de jouer la nouvelle
      if (nom === "ressac" && dernierFichierRessac) dernierFichierRessac.pause();
      const copie = audio.cloneNode();
      if (nom === "ressac") dernierFichierRessac = copie;

      // Petite variation de volume et de hauteur ; certains sons sont plus doux (30 %)
      const variation = 0.85 + Math.random() * 0.3;
      copie.volume = Math.min(1, (SONS_DOUX.includes(nom) ? 0.6 * 0.3 : 0.6) * variation);
      copie.preservesPitch = false;
      copie.playbackRate = 0.92 + Math.random() * 0.16;
      copie.play().catch(() => fabriquer(nom));
      return;
    }
    fabriquer(nom);
  }

  function fabriquer(nom) {
    const ctx = obtenirContexte();
    if (ctx) EFFETS[nom](ctx, ctx.currentTime + 0.01);
  }


  /* ---------- 6. LES VAGUES D'AMBIANCE (en boucle) ---------- */

  let vagues = null;
  let enDemarrage = false;

  // 1er essai : le fichier sons/vagues.mp3
  function vaguesDepuisFichier() {
    return new Promise((resolve, reject) => {
      const audio = new Audio(FICHIER_VAGUES);
      audio.loop = true;
      audio.volume = 0;
      audio.play().then(() => {
        let volume = 0;
        const montee = setInterval(() => {
          volume = Math.min(VOLUME_VAGUES, volume + 0.02);
          audio.volume = volume;
          if (volume >= VOLUME_VAGUES) clearInterval(montee);
        }, 60);
        resolve({
          arreter() {
            clearInterval(montee);
            const descente = setInterval(() => {
              audio.volume = Math.max(0, audio.volume - 0.03);
              if (audio.volume <= 0) {
                clearInterval(descente);
                audio.pause();
              }
            }, 50);
          }
        });
      }).catch(reject);
    });
  }

  // 2e possibilité : des vagues fabriquées (un bruit doux qui monte et descend comme la houle)
  function vaguesFabriquees() {
    const ctx = obtenirContexte();
    if (!ctx) return null;

    const duree = 6;
    const buffer = ctx.createBuffer(1, ctx.sampleRate * duree, ctx.sampleRate);
    const donnees = buffer.getChannelData(0);
    let dernier = 0;
    for (let i = 0; i < donnees.length; i++) {
      const blanc = Math.random() * 2 - 1;
      dernier = (dernier + 0.02 * blanc) / 1.02;
      donnees[i] = dernier * 3.5;
    }
    const source = ctx.createBufferSource();
    source.buffer = buffer;
    source.loop = true;

    const filtre = ctx.createBiquadFilter();
    filtre.type = "lowpass";
    filtre.frequency.value = 500;

    const houle = ctx.createGain();
    houle.gain.value = 0.22;
    const oscillation = ctx.createOscillator();
    oscillation.frequency.value = 0.08;
    const amplitude = ctx.createGain();
    amplitude.gain.value = 0.16;
    oscillation.connect(amplitude).connect(houle.gain);

    const oscillationFiltre = ctx.createOscillator();
    oscillationFiltre.frequency.value = 0.08;
    const amplitudeFiltre = ctx.createGain();
    amplitudeFiltre.gain.value = 250;
    oscillationFiltre.connect(amplitudeFiltre).connect(filtre.frequency);

    const volume = ctx.createGain();
    volume.gain.setValueAtTime(0, ctx.currentTime);
    volume.gain.linearRampToValueAtTime(VOLUME_VAGUES, ctx.currentTime + 2.5);

    source.connect(filtre).connect(houle).connect(volume).connect(ctx.destination);
    source.start();
    oscillation.start();
    oscillationFiltre.start();

    return {
      arreter() {
        const t = ctx.currentTime;
        volume.gain.cancelScheduledValues(t);
        volume.gain.setValueAtTime(volume.gain.value, t);
        volume.gain.linearRampToValueAtTime(0, t + 1);
        [source, oscillation, oscillationFiltre].forEach((n) => n.stop(t + 1.1));
      }
    };
  }

  async function demarrerVagues() {
    if (vagues || enDemarrage || !actif) return;
    enDemarrage = true;
    try {
      vagues = await vaguesDepuisFichier();
    } catch (erreur) {
      if (erreur && erreur.name === "NotAllowedError") {
        enDemarrage = false; // le navigateur attend un clic : on réessaiera
        return;
      }
      vagues = vaguesFabriquees(); // pas de fichier : on fabrique les vagues
    }
    enDemarrage = false;
    if (!actif && vagues) {
      vagues.arreter();
      vagues = null;
    }
  }

  function arreterVagues() {
    if (vagues) {
      vagues.arreter();
      vagues = null;
    }
  }


  /* ---------- 7. ALLUMER / ÉTEINDRE ---------- */

  bouton.addEventListener("click", () => {
    actif = !actif;
    try {
      localStorage.setItem(CLE, actif ? "oui" : "non");
    } catch (erreur) {
      // pas grave
    }
    majBouton();
    if (actif) {
      obtenirContexte();
      demarrerVagues();
    } else {
      arreterVagues();
    }
  });

  // Si le son était activé la dernière fois, on attend le premier clic
  // (les navigateurs interdisent de lancer un son tout seul)
  function auPremierGeste() {
    if (!actif) return;
    obtenirContexte();
    demarrerVagues();
  }
  if (actif) {
    window.addEventListener("pointerdown", auPremierGeste, { once: true });
    window.addEventListener("keydown", auPremierGeste, { once: true });
  }


  /* ---------- 8. QUAND JOUER QUEL SON ---------- */

  // --- Les clics ---
  document.addEventListener("click", (event) => {
    const cible = event.target;

    // ★ Petite vague quand on clique (ou touche) un pays de la carte
    // (pas quand on fait glisser la carte : dans ce cas, le clic n'arrive pas jusqu'ici)
    if (cible.closest("#carte-svg .pays")) jouer("ressac");

    // Pages qui tournent
    if (cible.closest(
      '#carnet-scene [data-action="suivante"], #carnet-scene [data-action="precedente"], #carnet-scene [data-action="aller"], ' +
      "#passeport-precedent, #passeport-suivant, #cpm-carte, #cpm-retourner"
    )) jouer("page");

    // Le passeport s'ouvre
    if (cible.closest("#passeport-couverture")) jouer("ouverture");

    // Voyage surprise
    if (cible.closest("#boussole-surprise")) jouer("boussole");

    // Menu du tour du monde
    if (cible.closest("#ardoise-bouton")) jouer("craie");

    // Quiz : bonne ou mauvaise réponse (le quiz a déjà mis la classe)
    const reponse = cible.closest(".quiz__reponse");
    if (reponse) {
      if (reponse.classList.contains("est-faux")) jouer("faux");
      else if (reponse.classList.contains("est-juste")) jouer("juste");
    }

    // La valise se ferme (ou se rouvre)
    if (cible.closest("#valise-partir")) {
      const valise = document.getElementById("valise");
      jouer(valise && valise.classList.contains("est-fermee") ? "fermeture" : "ouverture");
    }
  });

  // --- Le clavier ---
  document.addEventListener("keydown", (event) => {
    // ★ Petite vague quand on ouvre un pays avec Entrée ou Espace
    if ((event.key === "Enter" || event.key === " ") && event.target.closest && event.target.closest("#carte-svg .pays")) {
      jouer("ressac");
    }
    // Pages du carnet avec les flèches
    const sceneCarnet = document.getElementById("carnet-scene");
    if (sceneCarnet && !sceneCarnet.hidden && (event.key === "ArrowLeft" || event.key === "ArrowRight")) jouer("page");
  });

  // --- Pages du carnet au doigt ---
  const livre = document.getElementById("carnet-livre");
  if (livre) {
    let depart = null;
    livre.addEventListener("touchstart", (event) => {
      depart = { x: event.touches[0].clientX, y: event.touches[0].clientY };
    }, { passive: true });
    livre.addEventListener("touchend", (event) => {
      if (!depart) return;
      const dx = event.changedTouches[0].clientX - depart.x;
      const dy = event.changedTouches[0].clientY - depart.y;
      depart = null;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) jouer("page");
    }, { passive: true });
  }

  // --- Le carnet s'ouvre (il n'est plus caché) ---
  const scene = document.getElementById("carnet-scene");
  if (scene) {
    new MutationObserver(() => {
      if (!scene.hidden) jouer("ouverture");
    }).observe(scene, { attributes: true, attributeFilter: ["hidden"] });
  }

  // --- La lettre est arrivée dans la boîte aux lettres ---
  const lettreEnvoyee = document.getElementById("lettre-envoyee");
  if (lettreEnvoyee) {
    new MutationObserver(() => {
      if (!lettreEnvoyee.hidden) jouer("envoi");
    }).observe(lettreEnvoyee, { attributes: true, attributeFilter: ["hidden"] });
  }

  // --- La valise : un ingrédient arrive ou repart ---
  const fondValise = document.getElementById("valise-fond");
  if (fondValise) {
    let avant = fondValise.querySelectorAll(".objet-valise").length;
    new MutationObserver(() => {
      const maintenant = fondValise.querySelectorAll(".objet-valise").length;
      if (maintenant > avant) jouer("pop");
      else if (maintenant < avant) jouer("retirer");
      avant = maintenant;
    }).observe(fondValise, { childList: true });
  }

  // --- Les tampons (passeport, titres, jeu, quiz) ---
  function contientUnTampon(noeud) {
    if (noeud.nodeType !== 1) return false;
    return noeud.matches(".notification-haut, .notification-tampon, .quiz__tampon") ||
           Boolean(noeud.querySelector(".quiz__tampon-special"));
  }
  const observateurTampons = new MutationObserver((changements) => {
    for (const changement of changements) {
      for (const noeud of changement.addedNodes) {
        if (contientUnTampon(noeud)) {
          setTimeout(() => jouer("tampon"), 350); // au moment où le tampon "s'abat"
          return;
        }
      }
    }
  });
  observateurTampons.observe(document.body, { childList: true });
  const zoneQuiz = document.getElementById("quiz-contenu");
  if (zoneQuiz) observateurTampons.observe(zoneQuiz, { childList: true });

  // --- Le jeu appelle lui-même Sons.jouer("saut"), "bling" et "fin" ---
  window.Sons = {
    jouer,
    estActif: () => actif
  };

})();