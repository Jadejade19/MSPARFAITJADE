"use strict";
// ✨ Le + de Fullphysio : données SPORT (chargé avant msp-fullphysio.js).
// Contenu reformulé depuis les modules EBP de Fullphysio (abonnement de Jade), lu le 08/12/2026.
// Séparé des cours : rien ici ne remplace une fiche MSP. Les références d'études sont celles citées par Fullphysio.
window.MSPFP = window.MSPFP || { fiches: {} };
window.MSPFP.maj = "08/12/2026";
window.MSPFP.cats = {
  douleur: { ico: "🩹", nom: "Douleur, œdème, protection" },
  mobilite: { ico: "📐", nom: "Amplitude et extensibilité" },
  force: { ico: "💪", nom: "Force et capacité de charge" },
  neuro: { ico: "🧠", nom: "Contrôle neuromusculaire et proprioception" },
  course: { ico: "🏃", nom: "Course, sprint, réathlétisation" },
  rts: { ico: "🏁", nom: "Retour au sport" },
  prev: { ico: "🛡️", nom: "Prévention des récidives" },
  edu: { ico: "🗣️", nom: "Éducation et gestion de la charge" }
};
(function (FP) {
  const FPM = "https://app.fullphysio.com/knowledge/modules/";

  // ======================================================================== Déchirure : ischio-jambiers
  FP.fiches.dechirure = {
    modules: [{ t: "Module « Lésions des ischiojambiers »", url: FPM + "99baf82c-2857-475e-b72b-bf6e11cdb9cb", maj: "29/01/2026" }],
    intro: "Fullphysio a un module complet sur les <b>ischio-jambiers</b> (le muscle le plus souvent concerné en sport). Il complète tes chapitres sur la déchirure : type de lésion (sprint ou overstretching), pronostic chiffré, isométrie précoce, excentrique, sprint et critères de reprise.",
    blocs: [
      { titre: "1. Deux lésions très différentes : sprint ou overstretching (Askling)", html: `<table class="mt"><tr><th></th><th>Type SPRINT (le plus fréquent)</th><th>Type OVERSTRETCHING</th></tr>
<tr><td>Mécanisme</td><td>Course rapide, fin de phase oscillante (excentrique en grande longueur)</td><td>Flexion de hanche + genou tendu : danseur, grand écart, ramasser un ballon en courant, frappe</td></tr>
<tr><td>Muscle</td><td>Chef long du biceps fémoral, dans le corps musculaire, à distance de l'ischion</td><td>Semi-membraneux et son tendon libre proximal, près de l'ischion</td></tr>
<tr><td>Clinique</td><td>Spectaculaire : boiterie, béquilles, perte d'environ 40 % d'amplitude et 60 % de force, ecchymose</td><td>Peu spectaculaire : pas d'ecchymose, peu de perte de force ; le patient consulte souvent des mois après</td></tr>
<tr><td>Évolution</td><td>Récupère vite (plus de 70 % à J10, plus de 90 % à 6 semaines)</td><td>Bien plus long (football élite : 43 j contre 23 j pour le sprint ; jusqu'à 1 an pour une fonction normale)</td></tr></table>
<ul><li>Répartition : environ <b>80 % biceps fémoral</b>, 15 % semi-membraneux, 5 % semi-tendineux. En football pro, environ moitié sprint, moitié freinage, fente ou frappe.</li>
<li><b>Tendon intramusculaire</b> touché dans jusqu'à 40 % des lésions : retour en 6 à 12 semaines ou plus et plus de récidives. On retarde les étirements appuyés et l'excentrique en grande longueur.</li>
<li><b>T-junction</b> (tiers distal du biceps fémoral, jonction chef court / chef long) : à évoquer si mécanisme avec <b>rotation du tronc</b>, douleur <b>distale</b>, amélioration rapide puis <b>rechute précoce</b>. Plus de 70 % de récidives pour les formes sévères. On privilégie d'abord le travail dominant hanche (hinge) avant le dominant genou.</li>
<li>Pourquoi le biceps fémoral ? Il s'allonge le plus en sprint, son activité augmente fortement de 80 à 100 % de la vitesse max, et ses 2 chefs ont 2 innervations (tibiale et fibulaire) qui peuvent se désynchroniser, surtout en fatigue.</li>
<li>Le bassin compte : 5° d'antéversion tendent les ischio-jambiers 2 fois plus que 5° de flexion de hanche (Mendiguchía 2024). D'où le gainage et le contrôle lombo-pelvien.</li></ul>`, url: FPM + "99baf82c-2857-475e-b72b-bf6e11cdb9cb" },
      { titre: "2. Épidémiologie et facteurs de risque", html: `<ul><li>Environ 0,8 à 1 lésion pour 1 000 h d'exposition, 10 % des blessures des sports de terrain. En football européen, leur part a doublé en 20 ans (12 % → 24 %) ; 18 % sont des récidives, dont 2 sur 3 dans les 2 mois après le retour (Ekstrand 2023).</li>
<li>Risque 9 fois plus élevé en match qu'à l'entraînement ; gazon naturel 1,5 fois plus que le synthétique ; +6 % d'incidence par année d'âge.</li>
<li><b>Antécédent = 1er facteur de risque</b> (2 à 6 fois plus de récidive ; risque maximal dans les 8 semaines et dans la même saison). Autres antécédents à risque : LCA (surtout greffe ischio-jambiers), mollet, genou, entorse de cheville. Retour en moins de 2 semaines : 13 % de récidive (NFL).</li>
<li>Facteurs modifiables : force excentrique, fascicules courts du biceps fémoral, fatigue, manque d'exposition au sprint, contrôle du tronc et du grand fessier.</li></ul>` },
      { titre: "3. Bilan : ce que Fullphysio ajoute", html: `<ul><li><b>Questions pronostiques</b> : mécanisme (sprint ou overstretching), EVA au moment de la blessure (plus de 6/10 = défavorable), marche sans douleur en moins de 24 h (sinon risque 4 fois plus grand de dépasser 3 semaines), date de début de la rééducation.</li>
<li><b>AKE</b> (extension active du genou, hanche à 90°) au 1er bilan : déficit &lt; 15° ≈ 26 jours ; 16 à 25° ≈ 31 jours ; &gt; 25° ≈ 75 jours d'arrêt. <b>Réévaluer à J7</b> : la prédiction du délai passe de 50 à 97 % de justesse.</li>
<li>Bons signes à 1 semaine : contraction en course externe indolore, pont unipodal indolore.</li>
<li>Tests recommandés (JOSPT 2022) : force isométrique des fléchisseurs du genou, isocinétisme, Nordic hamstring test, AKE 90/90, SLR, palpation (longueur de la zone sensible), pont unipodal, test de déchaussage (biceps fémoral).</li>
<li>Questionnaires : <b>FASH</b> (fonction après lésion aiguë), <b>HaOS</b>.</li>
<li>IRM : n'améliore le pronostic que de 2,8 % par rapport à la clinique. À réserver aux suspicions de grade III, aux tableaux atypiques ou aux échecs.</li>
<li>Signal d'alerte en cours de rééducation : même 1/10 de douleur pour monter en voiture ou dans les escaliers = la séance d'avant était trop chargée.</li></ul>` },
      { titre: "4. Classification British Athletics : adapter la rééducation à la structure", html: `<ul><li><b>a, myofasciale</b> : faible risque ; la course jusqu'à 60-70 % de la vitesse max est possible même avec une petite douleur résiduelle.</li>
<li><b>b, jonction myotendineuse</b> : la lésion « classique », progression critériée.</li>
<li><b>c, intratendineuse</b> : retarder l'excentrique intense, la flexion de hanche en grande amplitude et les hautes vitesses.</li></ul><p class="small">Tes cours utilisent la classification de Munich : les deux se complètent (Munich décrit la clinique, British Athletics localise la structure).</p>` },
      { titre: "5. Traitement : isométrie précoce, excentrique, sprint", html: `<ul><li><b>Commencer tôt</b> (idéalement J3-J4) : chaque jour de retard ajoute environ 5 à 6 jours d'arrêt.</li>
<li><b>Douleur tolérée ≤ 4/10</b> (Hickey 2020) : même délai de retour qu'une rééducation sans douleur, mais +15 % de force en position longue et fascicules du biceps fémoral mieux conservés à 2 mois.</li>
<li>Isométrie d'abord : « pousser » vers 30 % de la force max puis jusqu'à 70-80 %, puis « tenir » des positions chargées ; pas de balistique tant que la force n'est pas tolérée. Étape 2 : maintiens de 5 s à plus de 70 % et production de force plus rapide.</li>
<li>Excentrique intense possible dès J5 environ si les critères sont validés (Hickey 2022). Dosage JOSPT : 2 à 3 fois par semaine, 6 à 12 répétitions, progression selon la tolérance. Phase intensive : 2-3 séries de 8-12 ; entretien : 2 séries de 4, 1 à 2 fois par semaine (4 semaines d'arrêt suffisent à perdre le gain de longueur des fascicules).</li>
<li>Choisir l'exercice selon le muscle : Nordic surtout pour le semi-tendineux, stiff-leg deadlift pour le semi-membraneux, exercices en grande longueur pour le chef long du biceps fémoral.</li>
<li>Étirements seuls : aucun bénéfice démontré ; à garder en complément, après le renforcement. Mobilisation thoracique : améliore l'AKE et la douleur à l'étirement mieux que des étirements assistés (Ersin 2023).</li>
<li>Agilité et stabilisation du tronc : ne raccourcissent pas le délai mais <b>divisent les récidives</b> (environ 8 % contre jusqu'à 70 % avec étirements + renforcement isolé).</li>
<li>Le trot sollicite très peu les ischio-jambiers : on peut le reprendre tôt (parfois J4-J6). Pour le mollet ou le quadriceps, c'est plutôt vers 2,5-3 semaines.</li></ul>`, url: FPM + "99baf82c-2857-475e-b72b-bf6e11cdb9cb" },
      { titre: "6. Retour au sport et prévention", html: `<ul><li>Critères combinés : palpation et isométrie (0/0 et 90/90) indolores, amplitude complète (SLR et AKE ≥ 90 % du côté sain), force (isométrique, excentrique, isocinétique si possible), sprint à 100 % sans douleur ni appréhension, tâches du sport, <b>3 à 5 entraînements collectifs complets sans symptôme avant un match</b>.</li>
<li><b>Askling H-test</b> (confiance et appréhension en flexion de hanche rapide) : les protocoles qui l'utilisent ont 1 à 3 % de récidive.</li>
<li>Pas de retour avant <b>4 semaines</b> pour les lésions de grade I-II, même si tout semble récupéré. L'imagerie et la force seule sont les critères les moins prédictifs.</li>
<li>Prévention : Nordic, échauffement type FIFA 11+, stabilisation, agilité et surtout <b>sprint ≥ 85-95 % de la vitesse max au moins 1 fois par semaine</b>. Adhésion d'au moins 50 % aux séances nécessaire ; plus de 3 semaines sans renforcement annule l'effet.</li>
<li>Semaine type en « W » avec match le samedi : pic de charge à J-4, et ne pas supprimer les sprints à J-2.</li></ul>` }
    ],
    objectifs: [
      { cat: "douleur", obj: "Protéger la cicatrisation et calmer la douleur sans immobiliser", phase: "Phase aiguë (J0 à J5 environ)",
        plan: ["PEACE & LOVE ; compression ; froid ou laser seulement en appoint", "Mise en charge précoce et contrôlée : la douleur guide (tolérée jusqu'à 4/10, revenue au calme dans les 24 h)", "Commencer la rééducation au plus tard J3-J4", "Pas d'étirement appuyé en aigu, pas de massage profond"],
        tests: ["EVA au moment de la blessure et marche sans douleur en moins de 24 h (pronostic)", "Palpation : longueur de la zone sensible", "AKE initial puis réévaluation à J7"],
        exos: { 1: ["Marche et vélo sans douleur (« nourrir le muscle »)", "Isométrie « pousser » à 30 % : pont bipodal, curl isométrique en course moyenne", "Mobilisation thoracique (2 × 10, 3 fois par semaine)"], 2: ["Iso curl allongé, iso push hamstring", "Pont unipodal isométrique"] } },
      { cat: "force", obj: "Restaurer la force des ischio-jambiers, surtout en position longue", phase: "Phase de réparation puis de remodelage",
        plan: ["Isométrie « pousser » puis « tenir », de 30 % à plus de 70 % de la force max, maintiens de 5 s", "Excentrique dès que les critères sont validés (possible vers J5 selon Hickey 2022)", "2 à 3 séances par semaine, 6 à 12 répétitions ; phase intensive 2-3 × 8-12", "Lésion intratendineuse (type c) : retarder l'excentrique intense et la grande amplitude"],
        tests: ["Force isométrique à 0/0 et 90/90 (dynamomètre)", "Nordic hamstring test", "Isocinétisme : angle du pic de force (doit revenir vers les longueurs longues)"],
        exos: { 1: ["Pont bipodal puis unipodal", "Iso chaise romaine", "Hip thrust au sol"], 2: ["Hip extension à 45°", "Eccentric slider (glissade excentrique)", "Leg curl excentrique unipodal, excentrique à la poulie", "Nordic assisté"], 3: ["Nordic hamstring", "Stiff-leg deadlift (semi-membraneux)", "Razor curl, glute-ham raise", "Leg curl assis excentrique (chef long en grande longueur)"] } },
      { cat: "neuro", obj: "Contrôle du bassin, du tronc et du grand fessier", phase: "Dès la phase aiguë et jusqu'au retour",
        plan: ["Corriger tôt les facteurs contributifs (lombo-pelvien, adducteurs, grand fessier, pied) : idéalement dans les 2 premiers tiers de la rééducation", "Limiter l'antéversion excessive du bassin (tension ×2 sur les ischio-jambiers)"],
        tests: ["Observation du sprint : inclinaison du tronc, antéversion (S-MAS)", "Comparaison bilatérale de la contribution du muscle blessé"],
        exos: { 1: ["Gainage, pont", "Exercices de stabilisation lombo-pelvienne"], 2: ["Agilité et stabilisation du tronc (Sherry & Best)", "Hip thrust unipodal"], 3: ["Agilité avec changements de direction et rotation du tronc (T-junction : en fin de parcours)"] } },
      { cat: "course", obj: "Retrouver la course puis le sprint", phase: "Trot dès J4-J6 si toléré, sprint en fin de rééducation",
        plan: ["Course par paliers sur 50 m : marche → trot &lt; 50 % → course &lt; 70 % → sprint &gt; 90 % ; palier suivant si 3 répétitions dans la limite de douleur (Hickey 2020)", "Type a (myofascial) : course jusqu'à 60-70 % possible malgré une petite douleur", "Travail technique : accélérations, traîneau, sprint avec bâton, « falling accelerations » (protocole Mendiguchía)"],
        tests: ["Sprint Mechanics Assessment Score (S-MAS)", "Sprint à 100 % sans douleur ni appréhension"],
        exos: { 1: ["Trot léger, marche à grands pas", "Gammes athlétiques à faible vitesse"], 2: ["Accélérations progressives, traîneau (chariot)", "Sprint avec bâton"], 3: ["Falling accelerations", "Sprints ≥ 95 % de la vitesse max, courses curvilignes et changements de direction"] } },
      { cat: "rts", obj: "Décider du retour au sport", phase: "Pas avant 4 semaines pour les grades I-II",
        plan: ["Critères combinés : clinique + force + performance, évaluations répétées (Martin, JOSPT 2022)", "3 à 5 entraînements collectifs complets sans symptôme avant la compétition", "Cadre StARRT pour la décision partagée"],
        tests: ["Askling H-test (confiance, appréhension)", "AKE et SLR ≥ 90 % du côté sain", "Isométrie 0/0 et 90/90 indolore", "Sprint maximal répété, agilité, tâches du sport", "HaOS / FASH"],
        exos: { 3: ["Séances collectives complètes, puis temps de jeu progressif"] } },
      { cat: "prev", obj: "Éviter la récidive", phase: "Après le retour, toute la saison",
        plan: ["Entretien excentrique : 2 séries de 4 Nordic, 1 à 2 fois par semaine", "Sprint ≥ 85-95 % de la vitesse max au moins 1 fois par semaine (environ 80 % de la prévention)", "Échauffement structuré type FIFA 11+ (pas seulement du trot)", "Semaine en « W » : pic de charge à J-4, garder des sprints à J-2"],
        tests: ["Suivi de l'adhésion (au moins 50 % des séances)", "Nordic hamstring test en suivi"],
        exos: { 1: ["Échauffement FIFA 11+"], 2: ["Hip extension, stiff-leg deadlift (si le Nordic n'est pas toléré)"], 3: ["Nordic hamstring", "Sprints à haute vitesse"] } }
    ],
    remarques: [
      { t: "Excentrique : « pas avant J21 » ou « dès J5 » ?", d: "Ton chapitre « Traitement par phases » place l'excentrique au remodelage (après 3 semaines) tout en rappelant qu'on décide sur la clinique. Fullphysio cite des protocoles où l'excentrique intense débute vers J5 si les critères sont validés (Hickey 2022). Pas une vraie contradiction : la règle commune est « critères cliniques, pas calendrier ». À l'oral, défends le critère." },
      { t: "Délai de retour : Munich 3A (10-14 j) et « pas avant 4 semaines »", d: "Ta classification de Munich donne 10 à 14 jours pour une déchirure partielle mineure (3A). Fullphysio recommande de ne pas reprendre la compétition avant 4 semaines pour les lésions de grade I-II (classification British Athletics, ischio-jambiers). Les deux classifications ne se recouvrent pas exactement ; pour les ischio-jambiers, retiens que le risque de récidive est maximal dans les 8 semaines. Demande à ton prof quelle référence il attend." },
      { t: "Ratio ischio-jambiers / quadriceps", d: "Tes critères de retour citent un ratio IJ/Q &gt; 0,55. Fullphysio rappelle que la force seule est un des critères les moins prédictifs de récidive et insiste sur le sprint, l'Askling H-test et les entraînements collectifs. À combiner, pas à opposer." }
    ]
  };

  // ======================================================================== Entorse latérale de cheville
  FP.fiches.cheville = {
    modules: [{ t: "Module « Entorse latérale de cheville »", url: FPM + "a105a9a5-5109-44cc-81a6-4b62a30a6ee0", maj: "22/08/2024" }],
    intro: "Le module Fullphysio insiste sur un point : le vrai problème de l'entorse n'est pas sa fréquence mais sa <b>banalisation</b>. Il ajoute à tes cours des seuils chiffrés (WBLT, force des éverseurs), une progression de proprioception semaine par semaine, 4 critères avant le premier footing et la batterie <b>Ankle-GO</b>.",
    blocs: [
      { titre: "1. Qui va mal évoluer ? Facteurs de récidive et d'instabilité chronique", html: `<ul><li>Environ <b>20 %</b> des patients se plaignent encore de leur cheville 5 ans après (Mailuhu 2018). Le sportif a 6,8 fois plus de risque de récidive.</li>
<li><b>Patient à haut risque de chronicisation</b> : forte douleur les premiers jours + difficulté à poser le pied + antécédent d'entorse du même côté + pas de rééducation après la première entorse. → suivi rapproché, éducation renforcée, programme supervisé.</li>
<li>Mauvais pronostic (Schlussel 2018) : âge, IMC élevé, douleur au repos et en charge, impossibilité de porter le poids, examen tardif, entorses à répétition. À 4 mois : douleur en flexion dorsale en charge et sensibilité de l'interligne médial à 4 semaines.</li>
<li>Instabilité chronique favorisée par : incapacité à sauter et se réceptionner dans les 2 semaines, mauvais contrôle postural dynamique, pas de support externe ni de programme d'équilibre après la 1re entorse (niveau 1).</li>
<li>Définir l'<b>instabilité chronique</b> : CAIT ≤ 24, FAAM vie quotidienne ≥ 90 % mais sport &lt; 80 %, ou FAOS &lt; 75 % dans au moins une sous-échelle. Instabilité surtout <b>fonctionnelle</b> → neuromusculaire ; surtout <b>mécanique</b> → ajouter orthèse ou strapping à la reprise ; les deux → combiner.</li></ul>` },
      { titre: "2. Bilan en 3 temps (15-20 min)", html: `<ol><li><b>Anamnèse ciblée</b> : mécanisme (sans contact = pivot autour du médio-pied dans 69 % des cas), antécédents (« une entorse de cette cheville ? une rééducation après ? »), capacité de mise en charge.</li>
<li><b>Examen clinique</b> : Ottawa (et critères de Berne), palpation, tiroir antérieur si possible.</li>
<li><b>Fonctionnel</b> : WBLT (fente en charge), figure en 8 (œdème), appui unipodal.</li></ol>
<p><b>4 signaux d'alerte dans les 72 h</b> (imagerie ou avis avant de rééduquer) : appui totalement impossible, douleur médiale, craquement côté syndesmose, douleur à la base du 5e métatarsien. Gravité classique : craquement, impotence, œdème immédiat « en œuf de pigeon ».</p>
<p>Erreur fréquente : ne regarder que la douleur et l'œdème. Un patient peu douloureux mais avec un gros déficit proprioceptif est plus à risque de récidive qu'un patient douloureux qui contrôle bien.</p>
<p><b>3 mesures à faire à chaque bilan</b> (facteurs de risque modifiables) : <b>WBLT</b> (&lt; 10 cm ou asymétrie &gt; 1,5 cm = risque de récidive), <b>SEBT ou Y-Balance</b>, <b>force des fibulaires</b>. ROAST (Delahunt 2019) liste aussi : arthrocinématique, équilibre statique, proprioception (JPS), marche, activité, questionnaires (FAAM toutes les 2 semaines, à montrer au patient).</p>
<p>Pied : <b>paper grip test</b>, force du 1er rayon en charge (1 minute) ; si déficit → short foot et travail du 1er rayon. Neurocognitif : l'instable chronique fait plus d'erreurs en double tâche (80 % de précision contre 91 %) ; tests de réaction (reactive balance test, neurocognitive hop test).</p>` },
      { titre: "3. Traitement : fonctionnel, actif, chargé tôt", html: `<ul><li>Grades I-II : <b>traitement fonctionnel systématique</b>, pas d'immobilisation prolongée. L'attelle sert au confort et à la proprioception, pas à immobiliser. « Le strapping protège, mais il faut bouger : repos complet = moins bon résultat. » Grade III ou chirurgie : phases en lien avec le chirurgien.</li>
<li>PEACE & LOVE : protection brève (24-72 h), marche avec appui dès J1 (béquilles avec appui partiel si boiterie), AINS évités en aigu, éducation. J3-J4 : flexion dorsale active, isométrie douce des fibulaires, appui bipodal sur sol stable.</li>
<li>« La règle d'or : augmentez la charge dès qu'elle est tolérée. Un programme trop léger trop longtemps est l'erreur la plus courante. »</li>
<li><b>Flexion dorsale</b> : mobilisation postérieure du talus (Mulligan ou Maitland), puis étirement du triceps en charge, puis fente genou en avant, enchaînés tout de suite pour « verrouiller » le gain. Objectif : WBLT symétrique.</li>
<li><b>Renforcement</b> (référentiels) : éverseurs et inverseurs &gt; 35 % du poids du corps (ratio 1:1), tibial antérieur &gt; 45 %. Poulie en inversion, éversion, flexion dorsale ; décubitus latéral en chaîne ouverte ; intrinsèques et médio-pied (résister à l'affaissement de l'arche) ; 1er rayon contre une charge posée sur le genou ; triceps (orientation du pied pour cibler gastrocnémien médial ou latéral).</li>
<li><b>Thérapie manuelle</b> : seulement s'il y a un déficit (douleur, amplitude ou fonction mesurable). Pas de déficit = pas de thérapie manuelle ciblée.</li></ul>` },
      { titre: "4. Proprioception : une progression semaine par semaine", html: `<table class="mt"><tr><th>Semaines</th><th>Contenu</th></tr><tr><td>1-2</td><td>Unipodal sur sol dur, yeux ouverts, 3 × 30 s</td></tr><tr><td>3-4</td><td>Unipodal yeux fermés + surface instable</td></tr><tr><td>5-6</td><td>Unipodal + perturbations (poussées douces, lancer-rattraper)</td></tr><tr><td>7 et +</td><td>Réactif : changements de direction sur signal, réceptions imprévisibles, travail avec partenaire</td></tr></table>
<p>Le plateau instable ou le BOSU ne doivent pas être la seule approche : marche avant / arrière, trajets en 8, tandem, unipodal sont aussi efficaces et plus fonctionnels. Ajouter de la double tâche (commande vocale « droite », « saute », « stop » ; applis de signaux lumineux) : <b>contrôle avant puissance</b>.</p>` },
      { titre: "5. Course, Ankle-GO et retour au sport", html: `<p><b>4 critères avant le premier footing</b> : marche de 30 min sans douleur ni boiterie ; WBLT symétrique (écart &lt; 1,5 cm) ; 20 montées sur pointe unipodales indolores ; 10 petits sauts sur place sans appréhension. Puis marche-course alternée (1 min de course / 2 min de marche × 10) et progression : jogging → course → changements de direction → pliométrie.</p>
<p><b>Ankle-GO</b> : 4 tests (single-leg stance, SEBT, side-hop, figure-of-8) + 2 questionnaires (FAAM et ALR-RSI pour la peur de reprendre). À faire au bilan initial, en fin de phase aiguë (décision pour les grades I-II) et avant le retour : un « test de sortie » qui rassure. Les hop tests seuls surestiment la fonction ; le retour au sport est un processus, pas un jour.</p>
<p><b>Continuum de M'Baye</b> (8 étapes) : intrinsèques du pied → stabilisateurs (tibial postérieur, tibial antérieur, fibulaires) → triceps (soléaire) → polyarticulaire simple (fente, step-up) → polyarticulaire complexe + contrainte cognitive → pliométrie → reproduction sécurisée du mécanisme lésionnel (réceptions sur plan incliné, changements de direction chaotiques) → gestes du sport.</p>` }
    ],
    objectifs: [
      { cat: "douleur", obj: "Contrôler la douleur et l'œdème en gardant l'appui", phase: "J0 à J5-10",
        plan: ["PEACE & LOVE : protection brève 24-72 h, élévation, compression, éducation", "Marche avec appui dès J1 (béquilles avec appui partiel si boiterie)", "Drainage, déclive, décoaptation, TENS ou froid en appoint", "Attelle pour le confort, pas d'immobilisation rigide prolongée"],
        tests: ["Ottawa / Berne (et 4 signaux d'alerte à 72 h)", "Figure en 8 (œdème)", "EVA au repos et en charge"],
        exos: { 1: ["Flexion dorsale active en décharge, alphabet avec le pied", "Isométrie douce des fibulaires", "Appui bipodal sur sol stable (J3-J4)"] } },
      { cat: "mobilite", obj: "Récupérer une flexion dorsale symétrique", phase: "Dès que la douleur le permet",
        plan: ["Mobilisation postérieure du talus (Mulligan, Maitland) en début de séance", "Enchaîner aussitôt étirement du triceps en charge puis fente genou en avant", "Thérapie manuelle seulement si déficit mesuré"],
        tests: ["WBLT : &lt; 10 cm ou asymétrie &gt; 1,5 cm = facteur de récidive", "Douleur en flexion dorsale en charge à 4 semaines (pronostic)"],
        exos: { 1: ["Fente au mur genou vers l'avant (sans charge)", "Étirement du triceps en charge"], 2: ["Fente chargée, chevalier servant avec élastique qui postériorise le talus"] } },
      { cat: "force", obj: "Renforcer les stabilisateurs de la cheville et du pied", phase: "Dès la phase subaiguë, progression continue",
        plan: ["Charger dès que toléré : un programme trop léger trop longtemps est l'erreur la plus fréquente", "Viser éverseurs et inverseurs &gt; 35 % du poids du corps (ratio 1:1) et tibial antérieur &gt; 45 %", "Ajouter les intrinsèques du pied et le 1er rayon si déficit"],
        tests: ["Dynamomètre portatif : fibulaires, inverseurs, tibial antérieur", "Paper grip test, force du 1er rayon en charge", "20 montées sur pointe unipodales"],
        exos: { 1: ["Short foot, toe gripping, doming", "Éversion et inversion à l'élastique, en décubitus latéral"], 2: ["Éversion, inversion et flexion dorsale à la poulie", "Montées sur pointe unipodales, travail du soléaire genou fléchi", "Élévation du 1er rayon contre charge sur le genou"], 3: ["Résister à l'affaissement de l'arche, penché en avant (charge sur le médio-pied)", "Force explosive des stabilisateurs (continuum de M'Baye)"] } },
      { cat: "neuro", obj: "Restaurer le contrôle postural et la proprioception", phase: "Semaines 1 à 7 et plus",
        plan: ["S1-2 : unipodal sol dur yeux ouverts 3 × 30 s", "S3-4 : yeux fermés + surface instable", "S5-6 : perturbations (poussées, lancer-rattraper)", "S7+ : réactif, imprévisible, double tâche (commande vocale, signaux lumineux)"],
        tests: ["SEBT / Y-Balance", "Single-leg stance", "Reactive balance test ou hop test avec réaction (double tâche)"],
        exos: { 1: ["Unipodal sol dur yeux ouverts", "Marche avant / arrière, tandem, trajets en 8"], 2: ["Unipodal yeux fermés, surface instable", "Unipodal avec lancer-rattraper de balle"], 3: ["Réceptions de saut imprévisibles", "Changements de direction sur signal, travail avec partenaire"] } },
      { cat: "course", obj: "Reprendre la course puis la pliométrie", phase: "Après validation des 4 critères",
        plan: ["Critères : 30 min de marche indolore, WBLT symétrique, 20 montées sur pointe unipodales, 10 petits sauts sans appréhension", "Marche-course 1 min / 2 min × 10 puis progression", "Jogging → course → changements de direction → pliométrie → mécanisme lésionnel reproduit en sécurité"],
        tests: ["Side-hop test", "Figure-of-8 test"],
        exos: { 1: ["Marche-course alternée", "Petits sauts sur place"], 2: ["Fentes dynamiques, step-up contrôlé", "Sauts verticaux, rebonds rapides"], 3: ["Réceptions sur plan incliné", "Changements de direction chaotiques, gestes du sport"] } },
      { cat: "rts", obj: "Valider le retour au sport", phase: "Processus progressif",
        plan: ["Ankle-GO au bilan initial, en fin de phase aiguë et avant le retour", "Être conservateur pour la compétition : amplitude symétrique, force équivalente, Ankle-GO favorable", "Évaluer la peur de récidive et la confiance (souvent le facteur limitant)"],
        tests: ["Ankle-GO : single-leg stance, SEBT, side-hop, figure-of-8 + FAAM + ALR-RSI", "CAIT si instabilité ressentie"] },
      { cat: "prev", obj: "Prévenir la récidive et l'instabilité chronique", phase: "Après le retour",
        plan: ["Support externe (orthèse ou strapping) à la reprise si instabilité mécanique", "Programme d'équilibre poursuivi (niveau 1)", "Suivi rapproché des patients à haut risque"],
        tests: ["CAIT, FAAM", "WBLT, SEBT, force des fibulaires"] }
    ],
    remarques: [
      { t: "Anti-inflammatoires : « preuve forte » ou « à éviter » ?", d: "Ton chapitre « Traitement : niveaux de preuve » (Doherty) classe les AINS en preuve forte pour la douleur de l'entorse aiguë. Fullphysio (PEACE & LOVE, Dubois et Esculier 2020) recommande de les éviter en phase aiguë, et ta fiche Déchirure dit la même chose. Ce n'est pas la même question (efficacité sur la douleur contre effet sur la cicatrisation), mais à l'oral, précise laquelle tu cites." },
      { t: "Glace : 10 min ou 15-20 min ?", d: "Fullphysio se contredit d'un chapitre à l'autre : « glaçage 10 min maximum, seulement si la douleur est forte, 2-3 jours » puis « 5 à 10 premiers jours : glaçage 15-20 min, 4 à 6 fois par jour ». Retiens le message commun : le froid soulage mais n'accélère pas la guérison. Vérifie ce que tes profs attendent." }
    ]
  };

  // ======================================================================== LCA
  FP.fiches.lca = {
    modules: [{ t: "Module « Rupture du LCA »", url: FPM + "dfe98b73-3cf0-4b81-a3de-33e892f2e8dc", maj: "05/10/2026" }],
    intro: "Le module Fullphysio, mis à jour en octobre 2026, suit le parcours entier : indications chirurgicales, rééducation pré-opératoire, phase précoce (extension, quadriceps, AMI), ischio-jambiers après greffe DIDT, critères chiffrés pour lâcher les béquilles, conduire, courir et reprendre le sport, puis prévention. Fil rouge : <b>des critères, pas un calendrier</b>.",
    blocs: [
      { titre: "1. Opérer ou pas ? Ce que dit Fullphysio", html: `<ul><li>Aucune étude n'a montré la supériorité de la chirurgie sur le traitement conservateur. On opère surtout en cas d'instabilité, de sport ou métier à risque, de lésion méniscale, ou d'instabilité malgré un traitement conservateur bien mené. Opérer à distance n'est pas préjudiciable si la rééducation est bien conduite (Frobell 2010).</li>
<li>La <b>cicatrisation spontanée</b> du LCA existe : 28 % à 2 ans dans l'essai KANON (Filbay 2023), plus souvent si la rupture est proximale et la gaine intacte. Ces patients n'ont eu aucun échec de traitement, mais une laxité résiduelle reste possible.</li>
<li>Résultats après reconstruction : 5 à 11 % d'échecs, 81 % reprennent un sport mais seulement 65 % retrouvent leur niveau. Moins de 21 ans = risque le plus élevé de nouvelle reconstruction.</li>
<li>Instabilité chronique non traitée → lésion du ménisque médial ; épisode aigu → plutôt ménisque latéral. La reconstruction combinée <b>LCA + LAL</b> (ténodèse latérale) vise l'instabilité rotatoire.</li>
<li>C'est un « traumatisme global » (ménisques, structures latérales, psychologie) : la chirurgie dure 30 à 40 minutes, la rééducation des mois.</li></ul>`, url: FPM + "dfe98b73-3cf0-4b81-a3de-33e892f2e8dc" },
      { titre: "2. Rééducation pré-opératoire (prehab)", html: `<ul><li>Objectifs avant d'opérer (Filbay et Grindem 2019) : <b>pas d'épanchement, amplitude complète, force du quadriceps symétrique à 90 %</b>. Des objectifs, pas un délai (Andrade 2019).</li>
<li>Un déficit d'extension avant l'opération multiplie par 5 le risque de le garder après. « Perdre 2-3 semaines avant d'opérer peut faire gagner 2 à 4 mois après » (genou raide = terrain de l'arthrofibrose).</li>
<li>La prehab améliore la fonction du genou jusqu'à 2 ans après la reconstruction (niveau 3). C'est aussi le moment d'expliquer au patient les conséquences de la chirurgie.</li></ul>` },
      { titre: "3. Phase précoce : extension, gonflement, quadriceps, AMI", html: `<ul><li><b>Extension complète dès J1</b>. Un flessum résiduel multiplie le risque d'arthrofibrose (syndrome du cyclope) par 2 à 3 semaines et par 8 à 6 semaines ; un déficit d'extension multiplie par 5 le risque de douleur antérieure.</li>
<li>Froid : efficace sur la douleur jusqu'à 1 semaine (niveau 1), sans effet sur l'épanchement ni l'amplitude ; 20 min toutes les 2 h, idéalement avec compression. Mesurer le gonflement chaque jour (<b>stroke test</b>) ; critère de progression : pas de gonflement après l'effort. Suivre le nombre de pas : la surcharge vient souvent du quotidien.</li>
<li>Selon l'opération : greffe DIDT = plus de saignement et d'ecchymoses ; multiligamentaire = œdème de cuisse ; suture méniscale = douleur et gonflement récidivants. Surveiller infection et thrombose ; consultation médicale tous les 10-15 jours.</li>
<li><b>AMI</b> (inhibition musculaire arthrogène) : épanchement, perte des récepteurs du LCA et douleur inhibent le quadriceps ; l'opération est un 2e traumatisme. L'excitabilité spinale se normalise vers 6 mois, mais les changements corticaux peuvent durer plus d'un an. Outils : électrostimulation, BFR, éducation croisée (travail du côté sain).</li>
<li>À demander au chirurgien : type de greffe, ménisque (suture ou méniscectomie), cartilage, lésions associées, complications.</li></ul>` },
      { titre: "4. Ischio-jambiers après greffe DIDT", html: `<p>Déficit de 40 à 50 % des fléchisseurs à 4 semaines, encore 0 à 20 % au retour au sport. Fullphysio conseille de traiter une greffe DIDT comme « une reconstruction du LCA + une entorse sévère des ischio-jambiers » (Buckthorpe).</p>
<ul><li>Début : isométrique ou concentrique à faible intensité, en longueur courte à moyenne.</li><li>À éviter au début : retirer ses chaussures avec l'autre pied, courir vite en eau profonde.</li>
<li>Progression : talon glissé → flexion active puis avec poids → isométrie (élastique, Swiss Ball, contre un mur) → pont isométrique talons sur un banc → excentrique aidé (élastique, TRX, planeur) → leg curl excentrique unilatéral, poulie, sliders, good morning → Nordic assisté puis Nordic, pont avec impulsion type sprint, sauts unipodaux.</li></ul>` },
      { titre: "5. Critères chiffrés : béquilles, conduite, course, retour au sport", html: `<table class="mt"><tr><th>Étape</th><th>Critères Fullphysio</th></tr>
<tr><td>Lâcher les béquilles</td><td>Marche normalisée (vidéo), extension active complète, œdème contrôlé, pas de surcharge (œdème +1 cm ou douleur +1 point), lag test négatif, squat bilatéral contrôlé à 90° avec moins de 20 % d'asymétrie de charge ; tenir sur une jambe genou verrouillé.</td></tr>
<tr><td>Conduire</td><td>Pouvoir freiner en urgence : environ 4-6 semaines (genou droit), 2-3 semaines (genou gauche) (ASPETAR).</td></tr>
<tr><td>Chaîne ouverte chargée</td><td>Pas de consensus : dès 4 semaines entre 90 et 45° (+10°/semaine, Van Melick), 0-90° à 4 semaines (Delaware), à partir de 4 mois (EMC). Critères proposés : flexion 0-100°, EVA &lt; 3, extension active complète, sans cannes, sans épanchement.</td></tr>
<tr><td>Course</td><td>Souvent vers 3 mois mais individualisé : douleur minimale, flexion ≥ 95 %, extension complète, pas d'épanchement, quadriceps ≥ 80 % du côté sain (70 % minimum, 85 % idéal), impulsion excentrique au saut en contre-mouvement ≥ 80 %, jogging aquatique indolore, « pogos » unipodaux indolores, contrôle du valgus (escaliers, squat unipodal). La course = 7 à 8 fois le poids du corps (marche 3 fois).</td></tr>
<tr><td>Retour au sport (Kotsifaki 2023)</td><td>Pas de douleur ni gonflement, amplitude complète, stabilité (pivot shift, Lachman, laximétrie), IKDC, ACL-RSI et Tampa normalisés, isocinétique à 60°/s <b>symétrique à 100 %</b> pour les sports à pivot, sauts (contre-mouvement, drop jump) symétriques à plus de 90 % et indice de force réactive &gt; 1,3, biomécanique de saut et de course normalisée.</td></tr></table>
<p>Hop tests (simple, triple) : LSI &gt; 90 % recommandé, mais le membre sain se déconditionne aussi, donc le LSI surestime la récupération. À 7 mois, très peu de patients valident 90 % en saut vertical. <b>ACL-RSI</b> : 12 items de 0 à 10 (confiance, perception du risque, émotions).</p>` },
      { titre: "6. Le continuum : participation, sport, performance", html: `<ul><li>Continuum ACLR3 (Rambaud 2021) et Ardern 2016 : <b>retour à la participation</b> (avec restrictions) → <b>retour au sport</b> (sans restriction mais pas au niveau voulu) → <b>retour à la performance</b>. Ce sont des objectifs, pas des périodes.</li>
<li>Six domaines à planifier (Buckthorpe 2023) : douleur, mobilité, force, contrôle neuromusculaire, psychosocial, endurance.</li>
<li>Après la reconstruction, le cerveau compense la perte proprioceptive par la vision et l'attention : intégrer des tâches cognitives (attention visuelle, mémoire de travail, inhibition, non-anticipation). <b>Contrôle avant puissance</b>, travail bilatéral, du contrôlé vers le chaos.</li>
<li>Des asymétries de charge à 1 mois prédisent celles au retour au sport : corriger la marche et le squat tôt. Garder le cardio, le haut du corps et la hanche (gainage dès la 3e-4e semaine).</li>
<li>Prévention (Arundale 2023) : programmes de niveau A (PEP, Sportsmetrics, Knäkontroll, HarmoKnee, FIFA 11+) avant entraînements et matchs, surtout chez les filles de moins de 18 ans et les footballeuses ; plus de 20 min par séance, plus de 30 min par semaine, pré-saison et saison ; contrôle proximal, renforcement et pliométrie (l'équilibre seul ne suffit pas). Niveau C : entraînement neuromusculaire en fin de rééducation pour la prévention secondaire.</li></ul>` }
    ],
    objectifs: [
      { cat: "mobilite", obj: "Récupérer l'extension complète (priorité absolue) puis la flexion", phase: "Dès J1 (et en pré-opératoire)",
        plan: ["Extension passive et active dès le premier jour, en pré-op comme en post-op", "Flessum à 3 semaines = risque d'arthrofibrose ×2, à 6 semaines ×8 : ne pas laisser traîner", "Flexion progressive selon les consignes chirurgicales (suture méniscale)"],
        tests: ["Extension passive et active (comparée au côté sain)", "Lag test (verrouillage actif)", "Flexion ≥ 95 % avant la course"],
        exos: { 1: ["Mobilisation en extension active-aidée, extension en fin d'amplitude", "Flexion en talon glissé, mobilisation avec la pesanteur", "Cycloergomètre en marche arrière"], 2: ["Mobilisation en extension active-aidée avec charge, extender", "Flexion en contracté-relâché"] } },
      { cat: "douleur", obj: "Contrôler la douleur, l'épanchement et l'AMI", phase: "Phase post-opératoire précoce",
        plan: ["Froid compressif 20 min toutes les 2 h (douleur jusqu'à 1 semaine)", "Mobilisation active précoce : vélo, piscine, isotoniques", "Suivre les pas et le journal d'activité ; progresser seulement sans gonflement après effort", "Contre l'AMI : électrostimulation, BFR, travail du côté sain"],
        tests: ["Stroke test quotidien", "EVA", "Signes de cyclope, d'infection, de thrombose"],
        exos: { 1: ["Contraction du quadriceps avec feedback des mains, verrouillage avec feedback des doigts", "Électrostimulation du quadriceps", "Élévation de la jambe tendue (si pas de lag)"] } },
      { cat: "force", obj: "Restaurer la force du quadriceps", phase: "Isométrie dès la 1re semaine, puis progression critériée",
        plan: ["Isométrique dès la 1re semaine si indolore, but : verrouillage actif", "Chaîne fermée puis chaîne ouverte chargée selon critères (débat : 4 semaines à 4 mois)", "Pré-op : viser 90 % de symétrie avant d'opérer"],
        tests: ["Force isométrique ou isocinétique (ISM ≥ 80 % pour la course, 100 % à 60°/s pour le retour aux sports à pivot)", "Squat bilatéral à 90° : asymétrie de charge &lt; 20 %"],
        exos: { 1: ["Isométrie du quadriceps (Swiss Ball), extension active", "Presse et squat à 60°", "Presse unipodale sur Swiss Ball"], 2: ["Step up, squat et squat unipodal aidés au TRX", "Split squat, step-down dynamique, presse unipodale", "Zercher box squat, squat isométrique, montée sur step avec poids"], 3: ["Chaîne ouverte chargée (selon critères)", "Explosivité unipodale, pliométrie"] } },
      { cat: "force", obj: "Ischio-jambiers après greffe DIDT", phase: "Faible intensité au début, longueur courte à moyenne",
        plan: ["Traiter comme une entorse sévère des ischio-jambiers", "Éviter au début : retirer ses chaussures avec l'autre pied, course rapide en eau profonde", "Isométrique → concentrique → excentrique → Nordic → explosivité"],
        tests: ["Force des fléchisseurs (déficit attendu 40-50 % à 4 semaines)", "Isocinétique IJ au retour"],
        exos: { 1: ["Flexion en talon glissé, flexion active", "Isométrie avec élastique, sur Swiss Ball, contre un mur", "Leg curl en décubitus ventral léger"], 2: ["Pont isométrique talons sur un banc, pont unilatéral isométrique", "Excentrique aidé, à l'élastique, au TRX, planeur", "Leg curl unilatéral, sliders, good morning"], 3: ["Leg curl excentrique unilatéral, excentrique à la poulie", "Soulevé de terre jambes tendues, Nordic assisté puis Nordic", "Pont avec impulsion type sprint, sauts unipodaux, stick sprints"] } },
      { cat: "neuro", obj: "Contrôle neuromusculaire et sortie des béquilles", phase: "Dès le début",
        plan: ["Marche : usage optimal des béquilles, contrôle de l'extension et de la flexion, piscine", "Corriger tôt les asymétries (elles prédisent celles du retour au sport)", "Ajouter la double tâche cognitive : du contrôle vers le chaos", "Hanche et gainage en parallèle (dès S3-S4)"],
        tests: ["Marche filmée", "Lag test, squat bilatéral à 90°", "Single leg squat (valgus dynamique)"],
        exos: { 1: ["Marche arrière (pieds en tandem, sur tapis), marche avec charge latérale", "Équilibre unipodal yeux ouverts puis fermés, tandem yeux fermés"], 2: ["Proprioception unipodale balle sous la jambe", "Fente latérale sur Airex avec lancer de ballon", "Gainage latéral avec abduction, planche de Copenhague, hip thrust"], 3: ["Exercices avec consignes aléatoires (double tâche)", "Changements de direction réactifs"] } },
      { cat: "course", obj: "Reprendre la course puis la pliométrie", phase: "Souvent vers 3 mois, sur critères",
        plan: ["Valider les critères de course (douleur, amplitude, épanchement, quadriceps ≥ 80 %, pogos)", "Jogging aquatique ou tapis allégé, puis course", "Pliométrie bipodale puis unipodale"],
        tests: ["Saut en contre-mouvement (impulsion excentrique ≥ 80 %)", "Drop vertical jump unipodal", "Hop tests de Noyes"],
        exos: { 1: ["Jogging aquatique"], 2: ["Sautillements bipodaux (avant/arrière, latéraux)"], 3: ["Sauts unipodaux alternés avec rebond", "Sautillements unipodaux avant/arrière, latéraux, puis chargés"] } },
      { cat: "rts", obj: "Retour au sport puis à la performance", phase: "Processus critérié (participation → sport → performance)",
        plan: ["Critères Kotsifaki 2023 (douleur, amplitude, stabilité, questionnaires, isocinétisme, sauts, biomécanique)", "Ne pas se fier au seul LSI : le membre sain se déconditionne aussi", "Évaluer la préparation psychologique"],
        tests: ["Isocinétisme à 60°/s symétrique (sports à pivot)", "CMJ, drop jump &gt; 90 %, indice de force réactive &gt; 1,3", "ACL-RSI, IKDC, Tampa, échelle de Marx", "Pivot shift, Lachman, laximétrie"] },
      { cat: "prev", obj: "Prévenir la re-rupture et la lésion controlatérale", phase: "Fin de rééducation et saison",
        plan: ["Programme de prévention de niveau A (PEP, Sportsmetrics, FIFA 11+…) avant entraînements et matchs", "Plus de 20 min par séance, plus de 30 min par semaine, pré-saison + saison", "Contrôle proximal + renforcement + pliométrie (pas seulement de l'équilibre)"],
        exos: { 2: ["Échauffement FIFA 11+"], 3: ["Pliométrie et réceptions contrôlées", "Changements de direction avec contrôle du valgus"] } }
    ],
    remarques: [
      { t: "Chaîne ouverte du quadriceps : 12 semaines, 4 semaines ou 4 mois ?", d: "Ton chapitre « Ligamentoplastie » indique pas de chaîne ouverte du quadriceps pendant la protection maximale (0-12 semaines). Fullphysio montre qu'il n'y a pas de consensus : dès 4 semaines entre 90 et 45° (Van Melick), 0-90° à 4 semaines (Delaware), 4 mois en France (EMC). Il distingue aussi la chaîne ouverte sans charge (pas débattue) de la chaîne ouverte chargée. À l'examen, suis le protocole de ton prof et cite le débat." },
      { t: "Force au retour au sport : 30 % de déficit toléré ou 100 % de symétrie ?", d: "Tes cours donnent, à 6 mois, un déficit maximal de 30 % pour le quadriceps et 15 % pour les ischio-jambiers. Fullphysio (Kotsifaki 2023) demande une symétrie de 100 % à 60°/s pour reprendre un sport à pivot, et au moins 80 % de symétrie du quadriceps juste pour reprendre la course. Les seuils ne sont pas au même moment ni pour la même étape : précise toujours l'étape (course, entraînement, compétition)." }
    ]
  };

  // ======================================================================== Tendinopathie d'Achille
  FP.fiches.achille = {
    modules: [{ t: "Module « Tendinopathie d'Achille »", url: FPM + "b4280ac5-d6ff-4458-a4af-2987031422b0", maj: "26/11/2025, études jusqu'en 2026" }],
    intro: "Ta fiche contient déjà la fiche synthèse Fullphysio de 2021. Le module actuel la met à jour : <b>bilan par test de charge progressif</b>, gestion « en saison » contre rééducation, charges imposées au tendon par chaque exercice (en multiples du poids du corps), comparaison des protocoles (Alfredson, Silbernagel, HSR) et <b>méta-analyses 2026 défavorables aux ondes de choc</b>.",
    blocs: [
      { titre: "1. Bilan : provoquer la douleur par une charge croissante", html: `<p>Avant chaque test : « Avez-vous mal, de 0 à 10 ? Où exactement ? » On cherche une douleur <b>localisée, reproductible et qui augmente avec la charge</b> (réponse dose-dépendante).</p>
<ol><li>5 montées sur pointe bipodales lentes (charge faible).</li><li>5 montées sur pointe unipodales (si douloureux à ce stade : tendinopathie plus réactive).</li><li>5 sauts bipodaux continus, sans chercher la hauteur.</li><li>5 sauts unipodaux continus de chaque côté.</li><li>3 sauts verticaux maximaux par jambe.</li><li>3 sauts en avant continus (le plus exigeant). Toujours rien ? Chercher une autre source.</li></ol>
<p>Exemple typique : 2-3/10 en sauts bipodaux puis 4-5/10 en sauts unipodaux, toujours au même endroit. Pas besoin d'aller jusqu'aux sauts chez un non-sportif ou après une infiltration. Un saut « pied plat » = le patient évite son tendon.</p>
<ul><li>Tolérance à la charge (Malliaras 2022) : douleur pendant l'activité, temps pour revenir au niveau de base, douleur sur la tâche progressive ; maximum acceptable 5/10.</li>
<li>À l'observation : contours du tendon, arrière-pied, trophicité du mollet, chaussettes trop serrées.</li>
<li>Imagerie inutile pour confirmer : jusqu'à 45 % des personnes sans douleur ont des anomalies dans le tendon et 51 % un épaississement. Elle sert en cas de non-réponse ou pour un diagnostic différentiel.</li>
<li>Diagnostics à ne pas manquer : rupture (Thompson), déchirure partielle intratendineuse du sportif (prise en charge plus protectrice), paraténonite (douleur diffuse, crépitation), arthropathie inflammatoire (bilatérale, brutale, sans changement d'activité, ou qui s'aggrave avec des exercices légers). Haglund et bursite rétro-calcanéenne font partie de la forme d'insertion.</li>
<li>3 profils de patients (Hanlon) : dominante activité (meilleure récupération), psychosociale ou structurelle (récupération plus limitée). Prévenir : la guérison prend <b>plusieurs mois à plus d'un an</b>.</li></ul>`, url: FPM + "b4280ac5-d6ff-4458-a4af-2987031422b0" },
      { titre: "2. Éducation et modification de l'activité", html: `<ul><li>Le patient craint la rupture : le risque est minime, le dire. Le <b>repos complet n'est pas indiqué</b> (grade B) : continuer course et sauts avec le modèle de surveillance de la douleur donne les mêmes résultats que 6 semaines d'arrêt (Silbernagel 2007).</li>
<li>La modification d'activité est la stratégie la plus efficace sur la douleur. Si la tolérance est très basse, pendant 2 à 6 semaines : supprimer ce qui déclenche la douleur, supprimer la course ou la marche rapide et les côtes, réduire le volume d'au moins 50 %. Rarement : arrêt complet temporaire ou botte de marche.</li>
<li>Patient « endurant » (continue malgré la douleur) : expliquer pourquoi réduire. Patient « évitant » (peur) : exposition progressive avec suivi de la douleur.</li>
<li><b>Règle des 24 h</b> : douleur ≤ 5/10 pendant et après, revenue le lendemain matin, et douleur et raideur stables d'une semaine à l'autre.</li>
<li>Métaphores : <b>enveloppe de fonction</b> (le tendon va bien tant que la charge reste dans sa zone de tolérance) ; <b>tasse et robinet</b> (la tasse = capacité du tendon, le robinet = la charge ; on baisse le robinet un temps et on agrandit la tasse).</li></ul>` },
      { titre: "3. En saison ou en rééducation : deux stratégies", html: `<table class="mt"><tr><th>Patient « en saison » (charge impossible à réduire)</th><th>Rééducation (charge réductible)</th></tr>
<tr><td>Objectif : douleur faible, stable, non croissante. Espacer les jours chargés (mardi-jeudi-samedi plutôt que mardi-mercredi-jeudi), réduire volume ou intensité, supprimer les charges inutiles (corde à sauter à l'échauffement, pliométrie en salle), éviter les changements brusques de chaussures ou de surface. Travail limité aux phases 1-2 (isométrique, isotonique) : il fait déjà la pliométrie en jouant.</td>
<td>Objectif : agrandir l'enveloppe. 4 étapes : <b>isométrique</b> (si l'isotonique est trop douloureux ; l'effet antalgique immédiat est aujourd'hui discuté) → <b>isotonique lourd et lent</b> (genou tendu et fléchi) → <b>stockage d'énergie</b> (bonds contrôlés, sauts horizontaux, verticaux modérés) → <b>stockage + restitution</b> (pliométrie avancée, sprints, changements de direction). Travailler entre la dose minimale efficace et la dose maximale tolérée.</td></tr></table>` },
      { titre: "4. Protocoles d'exercices : aucun n'est supérieur", html: `<ul><li>Toute approche active fait mieux que l'attentisme à 3 mois : ne pas proposer d'attendre. Aucun programme ne bat clairement les autres (méta-analyses 2023 et 2026) : choisir selon les préférences et la faisabilité.</li>
<li><b>Alfredson</b> : excentrique sur une jambe, genou tendu et fléchi, 3 × 15 par position, 2 fois par jour, 7 jours sur 7, 12 semaines, sac lesté jusqu'à une douleur modérée. Un essai 2026 : fait seul à domicile sans supervision, il ne fait pas mieux qu'un exercice « placebo » (observance faible).</li>
<li><b>Silbernagel</b> : quotidien, très progressif (bipodal → unipodal → excentrique → montées rapides → pliométrie), 12 à 26 semaines, douleur acceptée selon le modèle de surveillance.</li>
<li><b>HSR</b> (heavy slow resistance) : 3 séances par semaine en salle, montées debout, assises et à la presse, 3-4 séries de 15RM (S1) à 6RM (S9-12), 3 s par phase, 2-3 min de repos.</li>
<li>Consensus Delphi 2025 : raisonner par paramètres. Portion moyenne : <b>intensité</b> d'abord, puis temps sous tension, séries et répétitions, type de contraction. Insertion : amplitude de flexion dorsale, intensité, séries et répétitions.</li></ul>` },
      { titre: "5. Charge sur le tendon d'Achille selon l'exercice (× poids du corps)", html: `<table class="mt"><tr><th>Niveau</th><th>Exercices (charge approximative)</th></tr>
<tr><td>🟢 Moins que la marche</td><td>Montée sur pointe assise bipodale (0,5) et unipodale (0,4-0,7 ; jusqu'à 2,3 avec charge sur le genou), squat (0,8-1,1), montée sur pointe debout bipodale (1,6-1,9), fente, step-up et step-down jambe avant (1,6-2,2), jambe arrière et rebonds bipodaux sur les talons (2,4-2,9)</td></tr>
<tr><td>🟠 Comme la marche (2,9 à 4)</td><td>Montée sur pointe debout unipodale (3-4), step-down et step-up hauts (3,2-3,7), sauts bipodaux et réceptions (3,2-3,9)</td></tr>
<tr><td>🔴 Comme la course (4 et plus)</td><td>Montée sur pointe unipodale avec +25 % du poids (4,3) ou +50 % (5), rebonds unipodaux sur les talons (4,2), sautillements bipodaux (4,8-5,2), sauts unipodaux (4,9-5,5), réception unipodale (6,7), sautillements unipodaux (6,7 sur place, 7,3 en avant ou latéralement)</td></tr></table>
<p class="small">Valeurs de Baxter, Yeh et Gheidi citées par Fullphysio. Utile pour choisir l'exercice suivant sans sauter de marche.</p>` },
      { titre: "6. Forme d'insertion, adjuvants", html: `<ul><li>Insertion : limiter la <b>compression</b> (flexion dorsale) donne de meilleurs résultats chez le sportif (Pringels 2025 : +13 points de VISA-A à 12 semaines) : pas de descente sous le niveau de la marche, massage plutôt qu'étirement du mollet, talonnette de 12 mm retirée progressivement. Mais ne pas interdire totalement la flexion dorsale (effet nocebo).</li>
<li>Même programme dans l'essai : isométrique lourd → isotonique (4 × 15 à 65 % du 1RM vers 4 × 6 à 85 %) → stockage-restitution → course et sauts, progression si douleur &lt; 5/10 pendant, 1 h après et le lendemain matin.</li>
<li><b>Ondes de choc</b> : deux méta-analyses de 2026 ne trouvent aucun bénéfice cliniquement pertinent contre placebo ; elles sont déconseillées dans la forme d'insertion et non recommandées en routine dans la portion moyenne.</li>
<li>Talonnette et AirHeel : petit effet antalgique à court terme. Thérapie manuelle instrumentée ajoutée à l'exercice (insertion) : bénéfice possible à moyen terme (faible certitude).</li></ul>` }
    ],
    objectifs: [
      { cat: "edu", obj: "Calmer le tendon sans arrêter l'activité", phase: "Phase 1 (2 à 6 semaines si très irritable)",
        plan: ["Supprimer les activités déclenchantes, la course et marche rapides, les côtes ; volume -50 % ou plus", "Repos complet non indiqué ; botte de marche seulement si la marche est en cause", "Expliquer : risque de rupture minime, guérison longue, enveloppe de fonction", "En saison : espacer les jours chargés, supprimer les charges inutiles"],
        tests: ["Test de charge progressif (montées sur pointe puis sauts)", "Règle des 24 h : ≤ 5/10, revenu le lendemain matin, stable sur la semaine", "VISA-A"],
        exos: { 1: ["Isométrique en montée sur pointe (assis ou debout bipodal)", "Montée sur pointe assise (moins que la marche)"] } },
      { cat: "force", obj: "Augmenter la capacité du triceps et du tendon", phase: "Phase 2, au moins 12 semaines",
        plan: ["Isotonique lourd et lent, genou tendu et genou fléchi (soléaire)", "Choisir un protocole faisable : Alfredson, Silbernagel ou HSR", "Insertion : limiter la flexion dorsale (pas de descente sous la marche), talonnette 12 mm"],
        tests: ["Montées sur pointe unipodales (nombre, douleur)", "Force du triceps (dynamomètre) et endurance", "VISA-A toutes les 4 semaines environ"],
        exos: { 1: ["Montée sur pointe assise bi puis unipodale, squat", "Montée sur pointe debout bipodale"], 2: ["Montée sur pointe debout unipodale (≈ la marche)", "Step-up et step-down hauts", "Excentrique d'Alfredson genou tendu et fléchi"], 3: ["Montée sur pointe unipodale lestée +25 à +50 % du poids (≈ la course)", "HSR à la presse et debout jusqu'à 6RM"] } },
      { cat: "course", obj: "Réintroduire le stockage puis la restitution d'énergie", phase: "Phases 3 et 4 (hors saison)",
        plan: ["Stockage : bonds contrôlés, sauts horizontaux, sauts verticaux modérés", "Puis restitution : pliométrie avancée, sprints, changements de direction", "Pliométrie quand la marche est à 1-2/10 au plus (ta fiche)"],
        tests: ["Sauts bipodaux puis unipodaux : douleur et qualité (pas de saut « pied plat »)", "Règle des 24 h après chaque palier"],
        exos: { 2: ["Rebonds bipodaux sur les talons", "Sauts bipodaux (avant, contre-mouvement)"], 3: ["Sautillements bipodaux, rebonds unipodaux", "Sauts unipodaux, réceptions unipodales", "Sautillements unipodaux sur place puis en avant et latéraux (jusqu'à 7 fois le poids du corps)"] } },
      { cat: "rts", obj: "Reprendre le sport et le garder", phase: "Après les phases 3-4",
        plan: ["Douleur ≤ 5/10 pendant, après et le lendemain matin", "Pas de changement brusque de chaussures, de surface ou de type d'entraînement", "Continuer le renforcement au-delà de 6 mois"],
        tests: ["VISA-A", "Sauts verticaux et en avant indolores", "Journal d'entraînement"] }
    ],
    remarques: [
      { t: "Ondes de choc : « efficaces » ou « déconseillées » ?", d: "Ton chapitre « traitement en 4 phases » (fiche Fullphysio de 2021) dit que les ondes de choc radiales sont efficaces en portion moyenne et en insertion (Taylor 2016). Le module Fullphysio mis à jour cite deux méta-analyses de 2026 (Korakakis, Ni) : aucun bénéfice cliniquement pertinent contre placebo, usage déconseillé dans la forme d'insertion et pas recommandé en routine ailleurs. La donnée de ta fiche est donc dépassée ; vérifie ce qu'attend ton prof." },
      { t: "Excentrique d'Alfredson : toujours la référence ?", d: "Ta fiche présente l'excentrique comme équivalent au HSR. Fullphysio ajoute un essai de 2026 : fait seul à domicile sans supervision, l'Alfredson ne fait pas mieux qu'un faux exercice. Ce qui compte : l'intensité, la supervision et l'observance plus que le protocole." },
      { t: "Indice de charge de Baxter : deux échelles", d: "Ta fiche donne des stades de 0 à plus de 0,75 ; Fullphysio donne les charges en multiples du poids du corps (0,5 à 7,3). Ce ne sont pas les mêmes unités : ne mélange pas les chiffres à l'oral." }
    ]
  };

  // ======================================================================== Tendinopathies : ischio-jambiers proximaux
  FP.fiches.omi_tendi = {
    modules: [{ t: "Module « Tendinopathie proximale des IJ »", url: FPM + "bde143f6-1105-49fc-b844-14e6fbff4078", maj: "03/04/2025" }],
    intro: "Ta fiche « Tendinopathies » est générale. Fullphysio a un module dédié à une tendinopathie que tes cours ne détaillent pas : la <b>tendinopathie proximale des ischio-jambiers</b> (TPIJ), douleur sous la fesse, à l'ischion. Clé du module : c'est une tendinopathie de <b>compression</b> (hanche fléchie), donc on évite d'abord la flexion de hanche, les étirements et l'assis prolongé, puis on recharge progressivement.",
    blocs: [
      { titre: "IJ proximaux · 1. Qui, pourquoi : facteurs de risque", html: `<ul><li>Fréquente chez les sportifs de sprint, de saut et de haies, en course de fond et en sports collectifs ; aussi chez des non-sportifs. Environ 12 % des lésions des ischio-jambiers touchent l'insertion proximale.</li>
<li>Autre profil typique (avis d'expert) : <b>femme ménopausée active</b> qui commence yoga, Pilates ou marche rapide.</li>
<li><b>Intrinsèques</b> : âge, antécédent de lésion des ischio-jambiers, génétique (COL5A1), résistance à l'insuline, dyslipidémie, hormones, <b>fluoroquinolones</b>.</li>
<li><b>Extrinsèques</b> : hausse trop rapide des sprints, haies, fentes ; contraction quasi maximale des ischio-jambiers <b>hanche fléchie</b> ; étirements statiques répétés en flexion de hanche max + genou tendu ; chez le non-sportif, <b>assis prolongé</b> (atteinte plus souvent bilatérale).</li>
<li>Mécanisme : en flexion de hanche, le tendon s'enroule autour de l'ischion et y est <b>comprimé</b>. Le semi-membraneux semble le plus touché.</li></ul>` },
      { titre: "IJ proximaux · 2. Anamnèse : ce qui oriente", html: `<ul><li>Douleur profonde à l'ischion, parfois le long de la face postérieure de cuisse, <b>début insidieux</b>.</li>
<li>Évolution typique : douleur en début d'échauffement qui s'atténue puis revient en fin d'effort ; puis douleur au quotidien et au repos, surtout <b>assis longtemps</b>.</li>
<li>Activités provocatrices : squat, fente, étirements, haies, sprint, assis sur surface dure ; aussi raideur matinale, debout prolongé, marche en côte, se pencher en avant, <b>retirer ses chaussures</b>, s'essuyer les pieds sur un paillasson.</li>
<li>Ce qui ne charge pas les ischio-jambiers et ne comprime pas l'ischion fait peu ou pas mal : utile au diagnostic différentiel.</li>
<li>Questionnaire : <b>VISA-H</b> (8 questions, fiable et valide), à remplir avant la 1re séance. Pendant la séance, utiliser plutôt l'EVA.</li></ul>` },
      { titre: "IJ proximaux · 3. Examen clinique et tests", html: `<ul><li>Pas d'œdème ni d'hématome (contrairement à la lésion aiguë proximale). Palpation de l'ischion souvent sensible, surtout hanche fléchie, mais <b>peu spécifique</b> : il faut appuyer profond (sous le grand fessier) et palper toute la zone d'insertion.</li>
<li>Amplitudes : flexion de hanche, extension de genou, puis mise en tension complète (hanche fléchie + genou tendu).</li>
<li>Force : progression <b>isométrique → concentrique → excentrique → étirement</b>. Plus on peut s'éloigner de l'isométrie sans douleur, moins c'est grave. Dynamomètre manuel plutôt qu'isocinétique.</li>
<li>Endurance : à plat ventre hanche tendue, flexions-extensions de genou alternées (le genou retombe vite) ; <b>pont unipodal</b>.</li>
<li>Chaîne : rechercher atrophie du grand fessier, déficit du moyen fessier et du grand adducteur.</li></ul>
<table class="mt"><tr><th>Test de provocation</th><th>Réalisation</th></tr>
<tr><td>Puranen-Orava</td><td>Debout, pied sur un support, hanche et genou tendus, se pencher vers le pied.</td></tr>
<tr><td>Bent-knee stretch</td><td>Décubitus, hanche et genou à 90°, le kiné étend lentement le genou.</td></tr>
<tr><td>Modified bent-knee stretch</td><td>Hanche et genou fléchis au maximum, puis extension <b>rapide</b> du genou.</td></tr>
<tr><td>Taking-off-the-shoe (signe du paillasson)</td><td>Retirer sa chaussure avec l'autre pied : douleur à l'ischion. Simple à répéter pour le suivi.</td></tr></table>
<ul><li>Positif si douleur <b>à l'ischion</b>, qui augmente avec la contrainte. Aucun test seul ne suffit : anamnèse + batterie de tests. Fiabilité bonne (ICC 0,82 à 0,93) mais étude cas-témoins qui surestime la précision.</li>
<li>Commencer par les tests à <b>faible flexion de hanche</b> pour moins charger nerf sciatique, hanche et rachis.</li>
<li><b>Tests de charge</b> : pont genou fléchi unipodal (faible) → pont à long bras de levier (modéré) → arabesque et soulevé de terre unipodal (élevé). Refaire à environ 3 semaines.</li>
<li>Imagerie : anomalies IRM chez 65 à 90 % des asymptomatiques ; inutile pour poser le diagnostic, utile pour exclure autre chose.</li></ul>` },
      { titre: "IJ proximaux · 4. Diagnostics différentiels", html: `<ul><li><b>Neural / lombaire</b> : hernie discale, canal lombaire étroit, radiculopathie, nerf sciatique (aggravé aussi en position assise) : SLR (Lasègue) et <b>slump</b>.</li>
<li><b>Hanche</b> : syndrome du piriforme, bursite ischiatique, coxarthrose, <b>conflit ischio-fémoral</b> (carré fémoral pincé entre ischion et petit trochanter), lésion des adducteurs.</li>
<li>Sacro-iliaque ; déchirure aiguë haute des ischio-jambiers ; neuropathie périphérique.</li>
<li>À ne pas manquer : <b>fracture de fatigue</b> du bassin ou du fémur proximal, <b>tumeur</b>.</li></ul>` },
      { titre: "IJ proximaux · 5. Éducation et gestion de la charge", html: `<ul><li>Expliquer : pourquoi ça fait mal, comment on va faire, combien de temps (la douleur assise peut durer jusqu'à <b>1 an</b>, même quand la fonction s'améliore).</li>
<li>Réduire la compression : éviter les flexions de hanche importantes (soulevé de terre, fentes, squats profonds), <b>arrêter provisoirement les étirements</b>, réduire sprints et côtes.</li>
<li>Course : plat plutôt que côte, vitesse réduite, <b>cadence +5 à 10 %</b>, tronc plus droit, éviter l'overstriding. Sinon pause course et remplacer par vélo, natation ou elliptique.</li>
<li>Assis : coussin moelleux, régler hauteur et inclinaison de la chaise.</li>
<li>Squat ou fente douloureux : réduire l'amplitude, la charge, ralentir le tempo ou changer d'exercice.</li>
<li>Suivi de la douleur en 3 temps : pendant (seuil fixé avec le patient, 3 ou 5/10), juste après, et surtout <b>le lendemain</b>. Repère fonctionnel : tenir <b>30 min assis</b> sans aggravation nette. Au début, limiter les activités simultanées (rééducation + course + long trajet assis le même jour) pour savoir ce qui irrite.</li></ul>` },
      { titre: "IJ proximaux · 6. Programme : exemple d'un sprinteur en 4 phases", html: `<table class="mt"><tr><th>Phase</th><th>Contenu</th><th>Pour passer à la suite</th></tr>
<tr><td>1. Douleur et activation</td><td>Pont isométrique unipodal 5-10 s, 3 × 8-10 ; flexion isométrique contre élastique assis 10 s × 3 ; cat-camel ; vélo léger ou marche rapide 10-15 min</td><td>EVA ≤ 2/10 en isométrie ; 30 min assis tolérés ; palpation moins sensible</td></tr>
<tr><td>2. Renforcement</td><td>Nordic assisté 3 × 6-8 ; pont talons surélevés 3 × 8-10 ; planche latérale avec élévation de jambe ; soulevé de terre roumain unipodal léger 3 × 8 ; vélo ou natation 20-30 min</td><td>EVA ≤ 3/10 pendant et après ; Nordic assisté sans douleur à 24 h ; flexion de hanche qui s'améliore</td></tr>
<tr><td>3. Puissance</td><td>30 sauts sur place ; bonds unipodaux 3 × 30 m ; hip thrust 4 × 12 (vitesse max en concentrique) ; RDL 3 × 8 ; corde à sauter ; gammes (skipping, foulées bondissantes)</td><td>EVA ≤ 3/10 en pliométrie légère, rien à 24 h ; accélérations à 50-70 % sans compensation</td></tr>
<tr><td>4. Performance</td><td>Accélérations 50 → 70 → 90 % sur 20-30 m ; sprints en légère montée ; haies au ralenti puis plus vite ; bondissements 20 m ; Nordic complet 3 × 6-8 ; good morning 3 × 10</td><td>Aucune douleur aux sprints ; 90-100 % sans compensation ; séance complète bien récupérée ; performances d'avant</td></tr></table>
<p class="small">Fullphysio insiste : on passe de phase sur des critères de douleur et de fonction, pas sur un délai.</p>` },
      { titre: "IJ proximaux · 7. Si la rééducation ne suffit pas", html: `<ul><li>Parcours : rééducation d'abord, puis <b>ondes de choc</b> (résultats favorables, surtout associées à l'excentrique), puis injections, puis chirurgie.</li>
<li><b>Corticoïdes</b> : soulagement à court terme (39 % de résolution complète dans une étude ; 50 % soulagés plus d'un mois, 24 % plus de 6 mois), effets possiblement défavorables à long terme, preuves faibles.</li>
<li><b>PRP</b> : 68 % des patients avec au moins 50 % de baisse de douleur (Auriemma 2020) ; protocoles à standardiser.</li>
<li><b>Chirurgie</b> si échec après <b>6 à 12 mois</b> de traitement conservateur : débridement et réparation, libération tendineuse, endoscopie. Rééducation post-op : protection 0-6 sem, amplitude et renforcement léger 6-12 sem, fonctionnel après 12 sem ; 6 à 12 mois au total.</li></ul>` }
    ],
    objectifs: [
      { cat: "edu", obj: "TPIJ : réduire la compression de l'ischion", phase: "Dès le 1er bilan",
        plan: ["Éviter flexion de hanche chargée (soulevé de terre, fentes, squats profonds) et arrêter provisoirement les étirements", "Course à plat, plus lente, cadence +5 à 10 %, tronc droit ; sinon vélo, natation, elliptique", "Assis : coussin, hauteur et inclinaison de chaise", "Expliquer les délais : douleur assise parfois jusqu'à 1 an"],
        tests: ["VISA-H (avant la 1re séance)", "Tolérance assise : 30 min sans aggravation", "EVA pendant, juste après et le lendemain"],
        exos: { 1: ["Marche quotidienne comme test d'autoévaluation", "Vélo léger, natation"] } },
      { cat: "douleur", obj: "TPIJ : calmer la douleur et activer sans comprimer", phase: "Phase 1",
        plan: ["Isométrique à faible flexion de hanche, 5-10 s, 3 × 8-10", "Choisir l'exercice le plus lourd qui reste tolérable", "Mobilité douce lombo-pelvienne"],
        tests: ["EVA ≤ 2/10 en isométrie", "Palpation de l'ischion (sensibilité qui diminue)", "Taking-off-the-shoe test"],
        exos: { 1: ["Pont fessier bipodal isométrique", "Pont isométrique unipodal", "Flexion de genou isométrique contre élastique, assis", "Cat-camel"] } },
      { cat: "force", obj: "TPIJ : recharger le tendon progressivement", phase: "Phase 2",
        plan: ["Lourd et lent en augmentant peu à peu la flexion de hanche", "Progression : pont unipodal → long bras de levier → pied surélevé → soulevé de terre roumain", "Travailler aussi grand et moyen fessier, grand adducteur, mollet"],
        tests: ["Pont unipodal et endurance des ischio-jambiers à plat ventre", "Dynamomètre manuel", "Nordic assisté sans douleur à 24 h", "Tests de charge refaits vers 3 semaines"],
        exos: { 1: ["Pont unipodal", "Pont à long bras de levier"], 2: ["Pont pied surélevé (court puis long bras de levier)", "Nordic assisté", "Planche latérale avec élévation de jambe", "Soulevé de terre roumain unipodal léger", "Montée sur marche"], 3: ["Soulevé de terre roumain chargé", "Nordic complet", "Good morning chargé"] } },
      { cat: "course", obj: "TPIJ : revenir à la vitesse et au saut", phase: "Phases 3 et 4",
        plan: ["Garder le renforcement de la phase 2", "Pliométrie puis gammes en allongeant progressivement les ischio-jambiers", "Accélérations 50 → 70 → 90 %, d'abord en légère montée"],
        tests: ["EVA ≤ 3/10 en pliométrie et rien à 24 h", "Accélérations à 50-70 % sans compensation", "Gammes sans altération du geste"],
        exos: { 2: ["Sauts sur place contrôlés", "Corde à sauter", "Hip thrust vitesse max en concentrique", "Skipping, montées de genoux"], 3: ["Bonds unipodaux 3 × 30 m", "Foulées bondissantes, bondissements 20 m", "Sauts horizontaux explosifs", "Sprints progressifs, haies au ralenti puis plus vite"] } },
      { cat: "rts", obj: "TPIJ : valider le retour au sport", phase: "Fin de phase 4",
        plan: ["Aucune douleur pendant et après sprints et haies", "Séance complète de l'entraînement bien récupérée", "Si échec après 6-12 mois : ondes de choc, injections, avis chirurgical"],
        tests: ["Sprint à 90-100 % sans compensation", "VISA-H", "Performances d'avant la blessure"] }
    ],
    remarques: [
      { t: "Étirer ou ne pas étirer ?", d: "Ta fiche générale « Tendinopathies » met les <b>étirements</b> dans le traitement et dans la triade diagnostique. Pour la tendinopathie proximale des ischio-jambiers, Fullphysio conseille au contraire d'<b>arrêter provisoirement les étirements</b> (ils compriment le tendon sur l'ischion) et en fait un facteur de risque. Petite incohérence aussi dans le module lui-même : la phase 1 du sprinteur garde des « étirements dynamiques sans douleur »." },
      { t: "Excentrique de Stanish ou isométrique puis lourd et lent ?", d: "Ta fiche donne l'excentrique de Stanish (3 × 10, 6 semaines, douleur à la 3e série). Fullphysio propose pour la TPIJ une progression isométrique → lourd et lent → pliométrie, guidée par la réponse à 24 h. Ce n'est pas faux de citer Stanish, mais ce n'est plus le seul modèle." },
      { t: "Inflammation : oui ou non ?", d: "Ta fiche dit « inflammation minime ». Le chapitre physiopathologie du module Fullphysio parle d'une « inflammation similaire aux tendinites », puis décrit une tendinose dégénérative : il se contredit un peu. Garde la version de ton cours (tendinopathie, inflammation minime)." },
      { t: "Chiffres de la chirurgie", d: "Les résultats chirurgicaux cités par Fullphysio (retour au sport en 4 à 5 mois, 95 % de satisfaction) viennent en partie d'études sur des <b>ruptures</b> proximales, pas sur des tendinopathies. Fullphysio le reconnaît : pas d'essai randomisé solide." },
      { t: "Signe du paillasson : 100 % ?", d: "Le taking-off-the-shoe test est souvent cité avec 100 % de sensibilité et de spécificité. Fullphysio précise que ces chiffres viennent d'une seule étude sur des lésions du biceps fémoral, non transposable à la tendinopathie." }
    ]
  };

  // ======================================================================== Douleurs fémoro-patellaires
  FP.fiches.sfp = {
    modules: [{ t: "Module « Douleurs fémoropatellaires »", url: FPM + "cc697a51-cd56-4068-9070-e181c2a0c461", maj: "18/12/2024, chapitres enrichis d'études jusqu'en 2026" }],
    intro: "Ta fiche contient déjà la fiche synthèse Fullphysio de 2021. Le module actuel va beaucoup plus loin : <b>critères diagnostiques</b> et différenciation avec la tendinopathie patellaire, <b>pronostic</b> (pas d'amélioration spontanée), questionnaires chiffrés (Kujala, KOOS-PF), <b>irritabilité</b>, hiérarchie des interventions chez le coureur, taping et semelles « à tester », modifications de course (cadence +10 %), programme de Rathleff pour l'adolescent.",
    blocs: [
      { titre: "1. Diagnostic : 2 critères, et un diagnostic d'exclusion", html: `<ul><li>On parle aujourd'hui de <b>douleur fémoro-patellaire</b> (DFP, PFP) plutôt que de « syndrome » : le terme exclut l'instabilité et la luxation de rotule, qui forment un groupe à part.</li>
<li>Deux critères indispensables : douleur <b>diffuse</b> autour ou derrière la rotule, et douleur <b>systématiquement aggravée</b> par une activité qui charge le genou fléchi en appui (squat, accroupi, escaliers surtout en descente, course, sauts).</li>
<li>Signes facultatifs : petit gonflement, crépitations (seulement si apparues <b>en même temps</b> que la douleur), mini-blocages, palpation sensible, signe du cinéma (après 10 à 15 min assis).</li>
<li>La plupart des tests ont une faible précision : Willy 2019 (grade A) retient la <b>reproduction de la douleur au squat et aux escaliers</b>. Le mouvement le plus douloureux devient le test de suivi.</li>
<li>Combinaison la plus forte (1 étude, Mostafaee 2024) : douleur ≥ 3/10 en descente d'escaliers <b>et</b> ≥ 6/10 assis longtemps : RV+ ≈ 19.</li>
<li>Ados de 10 à 14 ans : test AKPP (45 s en appui unipodal genou fléchi) pour suivre l'évolution, pas pour diagnostiquer.</li>
<li>Atrophie du quadriceps visible à l'imagerie mais pas forcément à la périmétrie.</li></ul>` },
      { titre: "2. DFP ou tendinopathie patellaire ?", html: `<table class="mt"><tr><th></th><th>Douleur fémoro-patellaire</th><th>Tendinopathie patellaire</th></tr>
<tr><td>Où</td><td>Diffuse, péri- ou rétro-patellaire ; le patient frotte tout le genou</td><td>Point précis au pôle inférieur de la rotule</td></tr>
<tr><td>Déclencheur</td><td>Escaliers, squat, assis prolongé, randonnée, course en côte</td><td>Sauts, gestes explosifs (stockage-restitution d'énergie)</td></tr>
<tr><td>Dose-réponse</td><td>Pas toujours (« mal après 400 m de marche, mais a dansé toute la nuit »)</td><td>Oui : plus on charge, plus ça fait mal (« une mi-temps : moins mal que tout le match »)</td></tr>
<tr><td>Profil</td><td>Filles 2 fois plus, pic vers 13 ans</td><td>Hommes 2 fois plus, sauteurs, niveau national</td></tr>
<tr><td>Palpation</td><td>Pôle inférieur ou bord médial de rotule, plica, condyle médial</td><td>Le tendon lui-même ; Royal London Hospital test (moins douloureux genou fléchi)</td></tr>
<tr><td>Extension contrariée</td><td>Douloureuse près de l'extension</td><td>Douloureuse près de la flexion</td></tr>
<tr><td>Autres</td><td>Crépitations, dérobement (inhibition du quadriceps), taping qui soulage</td><td>Gonflement rare, sur le tendon (nodules)</td></tr></table>
<p class="small">Les deux coexistent rarement. Aucun signe n'est présent à 100 % : c'est la somme qui oriente. Faire dessiner la douleur (body chart).</p>` },
      { titre: "2 bis. La tendinopathie patellaire a sa propre page", html: `<p>Le module Fullphysio « Tendinopathie patellaire » est rangé avec la fiche Tendinopathies : <a href="#/msp/fp/omi_tendi">ouvrir le + de Fullphysio des tendinopathies</a> (bilan, charge par exercice, protocoles, pliométrie).</p>` },
      { titre: "3. Autres diagnostics et drapeaux rouges", html: `<ul><li><b>SBIT</b> : douleur latérale précise, apparaît après une distance fixe (≥ 1,2 km) et oblige à s'arrêter ; Noble à 30°.</li>
<li><b>Instabilité patellaire</b> : test d'appréhension ; après une 1re luxation, radio et/ou IRM (fragment ostéochondral, dysplasie, rotule haute).</li>
<li><b>Adolescent</b> : Osgood-Schlatter (tubérosité tibiale), Sinding-Larsen-Johansson (pôle inférieur, vers 10-12 ans), hanche projetée au genou (<b>épiphysiolyse</b>, Legg-Perthes : boiterie, examiner la hanche ; épiphysiolyse = décharge et orientation urgente). Outil <b>SMILE</b>.</li>
<li>Choc antérieur sur le genou : penser au <b>LCP</b>. Plica (« saute sous le pouce »). Ostéochondrite disséquante (épanchement). Tendinopathie quadricipitale (squats profonds). Bursite prépatellaire (travail à genoux, parfois septique). CFA, lombaire.</li>
<li><b>Épanchement franc</b>, surtout chez l'ado : orienter (la luxation de rotule est la 1re cause d'hémarthrose avant 15 ans).</li>
<li>Drapeaux rouges : AEG, douleur nocturne, tumeur, arthrite septique, TVP, fracture (règles d'Ottawa dès 18 ans, Pittsburgh à tout âge).</li></ul>` },
      { titre: "4. Pronostic et facteurs qui entretiennent la douleur", html: `<ul><li>Contrairement aux tendinopathies, la DFP ne s'améliore <b>pas spontanément</b> : la moitié a encore mal 5 à 8 ans après (rééducation de 6 semaines seulement dans l'étude). Douleur depuis plus d'un an = mauvais pronostic. Amélioration rapide à court terme = bon pronostic.</li>
<li>Une DFP chronique <b>n'augmente pas le risque d'arthrose</b> : à dire au patient.</li>
<li>Bilatérale (environ 50 %, 82 % chez les adolescentes) = plus de risque de chronicité.</li>
<li>Modèle des <b>3P</b> : prédisposants (sommeil, anxiété, antécédents), précipitants (hausse de charge, stress, dette de sommeil), perpétuants (peur-évitement, catastrophisme, faible auto-efficacité).</li>
<li>Sommeil &lt; 7 h pendant 2 semaines = +60 % de risque de blessure chez l'athlète d'endurance, bien plus que valgus ou pied plat. Psychosocial plus prédictif que biomécanique (Messier 2018).</li>
<li>Sensibilisation centrale chez un sous-groupe : sommation temporelle, intolérance aux draps ou au pantalon (dépister avec S-LANSS ou CSI) : alors aérobie, sommeil, stress, éducation, plutôt que correction biomécanique.</li>
<li>Pieds plats, valgus, bascule du bassin, taille, poids : <b>pas</b> prédictifs de DFP.</li></ul>` },
      { titre: "5. Questionnaires et irritabilité", html: `<ul><li><b>Kujala AKPS</b> (grade A, 13 items, sur 100, version française validée) : changement important ≥ 10 points ; mais erreur de mesure individuelle 13 points.</li>
<li><b>KOOS-PF</b> (11 items) : meilleure validité et fiabilité, pas encore de version française validée.</li>
<li>Douleur : -2 cm sur l'EVA = changement important. Psychologie : TSK (kinésiophobie), PCS, FABQ, PSEQ.</li>
<li>Recommandation néerlandaise 2025 : réévaluer à 6 et 12 semaines ; <b>reconsidérer le diagnostic</b> si rien ne bouge après 12 semaines d'exercices quadriceps et hanche.</li>
<li><b>Irritabilité</b> (repère d'experts) : élevée = douleur quasi constante, &gt; 5/10 → réduire les contraintes (taping, décharge) ; faible = intermittente, &lt; 3/10 → renforcement en charge.</li></ul>` },
      { titre: "6. Quoi proposer, et dans quel ordre (coureur)", html: `<ol><li><b>1re intention</b> : éducation + gestion de la charge + taping + mesures simples qui réduisent transitoirement les contraintes (vitesse plus lente, marche intercalée, éviter la descente). Renforcement quadriceps et hanche selon le cas.</li>
<li>Si la douleur suit un pic de charge, on peut attendre 2-3 séances avant le renforcement. Sinon (douleur ancienne, patient sédentaire) : <b>exercice dès le début</b>.</li>
<li><b>2e intention</b> : déficits ciblés (force, souplesse ischio-jambiers et gastrocnémiens), analyse de course sur tapis, thérapie manuelle (Mulligan, utilisable en autotraitement), semelles.</li>
<li><b>3e intention</b> : modification durable (cadence augmentée, attaque avant-pied), chaussures minimalistes.</li></ol>
<ul><li>Pour toute aide passive (tape, semelle, technique manuelle) : la garder seulement si elle soulage <b>immédiatement de 30 à 50 %</b>.</li>
<li>Vocabulaire : éviter « lésion du cartilage », « usure », « arthrose ». Mieux vaut ne pas pousser vers l'imagerie.</li></ul>` },
      { titre: "7. Éducation : ce qu'il faut transmettre", html: `<ul><li>Nommer le problème, donner une cause (hausse de charge, sommeil, stress), un délai réaliste (<b>environ 3 mois</b>), dire qu'on adapte le sport plutôt que de l'arrêter, donner au patient du contrôle sur ses symptômes.</li>
<li>Enveloppe de fonction (Dye) et tasse qui déborde ; la tolérance baisse quelques jours après un dépassement, puis remonte avec un entraînement progressif. « No pain no gain » ne s'applique pas.</li>
<li>Coureurs : l'éducation seule bien faite donne d'aussi bons résultats que l'éducation + exercices ou + rééducation de la marche (Esculier 2018).</li>
<li>Ados : 3 courtes vidéos d'éducation psychologique ajoutées à la kiné = Kujala +8 et douleur -1,2 à 6 semaines (Selhorst 2023).</li>
<li><b>Programme de Rathleff</b> (151 ados de 10 à 14 ans) : 4 semaines de pause du sport avec ponts et isométrie + éducation ; puis échelle d'activité et exercices hanche-genou à domicile ; puis retour au sport (+15 à 30 min par semaine). Règle : douleur 0-2/10 = on avance, 3/10 ou plus = on garde ou on réduit. 85 % améliorés, 75 % au sport à 3 mois.</li>
<li>Ados : faire remplir l'<b>emploi du temps sportif</b> de la semaine (souvent aucun jour de repos), demander les vacances suivies d'une reprise brutale, la pression (entraîneur, parents).</li></ul>` },
      { titre: "8. Exercices : doser la charge fémoro-patellaire", html: `<ul><li>Recommandation : renforcement <b>hanche + genou</b> plutôt que genou seul (grade A). Gain de force associé à la baisse de douleur surtout pour abducteurs et rotateurs internes de hanche et extenseurs du genou (Nunes 2026, corrélations).</li>
<li><b>Chaîne ouverte</b> : contrainte qui augmente de 90° vers 0° (rester vers la flexion). <b>Chaîne fermée</b> : faible près de l'extension, augmente avec la flexion (rester dans les petits angles).</li>
<li>Mal en descente d'escaliers : limiter l'excentrique en chaîne fermée, commencer par le concentrique.</li>
<li>Genou irritable : pas de douleur pendant ni après. Douleur modérée : &lt; 3/10 acceptée si elle ne persiste pas. Toujours demander la réponse à 24 h.</li>
<li>Indice de charge (Song 2023) : la plupart des exercices = niveau modéré ; quelques-uns ≈ marche ; seuls 3 accroupissements profonds = niveau élevé.</li>
<li>Glace 20 min avant la séance chez un genou très douloureux (meilleure activation du quadriceps), BFR si les charges lourdes ne sont pas tolérées.</li>
<li>Rathleff : la force augmente mais n'explique pas l'amélioration ; l'exercice sert aussi à <b>redonner confiance</b> au genou.</li></ul>` },
      { titre: "9. Taping, semelles, course", html: `<ul><li><b>Taping McConnell</b> : bouge peu la rotule, mais diminue la douleur et améliore l'activation du vaste médial (effet sensoriel). À tester sur l'activité douloureuse : garder si 30 à 50 % de mieux. AVJ toutes douloureuses : posé le matin, retiré le soir, 3-4 semaines, puis seulement pour les activités intenses ou une randonnée. Toujours avec de l'exercice. Allergie : genouillère.</li>
<li><b>Kinésiotape</b> : petit effet antalgique, surtout avec l'exercice, pas d'effet clair sur la fonction.</li>
<li><b>Semelles</b> : préfabriquées aussi efficaces que sur mesure ; effet sur environ 6 semaines, plus sur la fonction que sur la douleur ; garder si ≥ 50 % de mieux.</li>
<li><b>Course</b> : cadence <b>+10 %</b> de la cadence spontanée (180 pas/min est un mythe) : -17 à -25 % de contrainte à chaque impact. Consignes : « pas plus petits, moins de bruit », pied qui se pose sous le bassin, tronc un peu plus penché en avant, ne pas croiser les pieds. Focus externe. Récent : modification transitoire, sans douleur ; chronique : modification durable, légère douleur tolérée.</li>
<li>Chaussures minimalistes : moins de charge fémoro-patellaire (surtout avec la cadence), mais pas en 1re intention (coût).</li></ul>` }
    ],
    objectifs: [
      { cat: "edu", obj: "DFP : comprendre et gérer sa charge", phase: "Dès la 1re séance",
        plan: ["Nommer le problème, cause, délai (~3 mois), pas d'arthrose à craindre", "Enveloppe de fonction : identifier ce qui est toléré et ce qui déborde", "Coureur : vitesse réduite, marche intercalée, pas de descente", "Sommeil, stress, aérobie ; vocabulaire neutre ; support écrit", "Ado : emploi du temps sportif, jours de repos"],
        tests: ["Kujala AKPS ou KOOS-PF", "Irritabilité : fréquence + douleur habituelle, pire, pire au sport", "TSK, PCS si drapeaux jaunes", "Échelle 0-2 = on avance, ≥ 3 = on garde ou réduit"],
        exos: { 1: ["Marche, vélo (étape 1 de l'échelle d'activité)"] } },
      { cat: "douleur", obj: "DFP : soulager pour pouvoir bouger", phase: "Irritabilité élevée",
        plan: ["Tester le taping sur l'activité douloureuse (garder si 30-50 % de mieux)", "Semelles préfabriquées à tester (≥ 50 %)", "Exercices en décharge ou isométriques", "Glace 20 min avant les exercices si très douloureux"],
        tests: ["EVA sur squat ou descente d'escaliers avec et sans tape", "Réponse à 24 h"],
        exos: { 1: ["Pousser le genou sur une balle (isométrie longue)", "SLR (élévation jambe tendue)", "Extension isométrique en chaîne ouverte vers 90° de flexion, 30-40 s", "Pont fessier bipodal"] } },
      { cat: "force", obj: "DFP : renforcer hanche et genou", phase: "Dès que possible (attendre 2-3 séances seulement si pic de charge récent)",
        plan: ["Hanche (abducteurs, rotateurs) + quadriceps, plus pied, mollet et tronc", "CCO vers la flexion, CCF près de l'extension, puis élargir l'amplitude", "Concentrique avant excentrique si la descente d'escaliers fait mal", "BFR si charges lourdes intolérables"],
        tests: ["Mouvement fonctionnel le plus douloureux (squat, step-down)", "Force des abducteurs et rotateurs de hanche, quadriceps (dynamomètre)", "AKPP chez l'ado", "Kujala à 6 et 12 semaines"],
        exos: { 1: ["Abduction de hanche couché sur le côté", "Pont fessier", "Leg press ou squat dans les petits angles"], 2: ["Squat et presse en amplitude progressive", "Step-up, step-down contrôlés", "Pont unipodal, fentes courtes"], 3: ["Squat profond chargé", "Fentes et step-down hauts", "Sauts avec réception stabilisée"] } },
      { cat: "course", obj: "DFP : courir en chargeant moins le genou", phase: "Reprise ou si récidives",
        plan: ["Cadence +10 % (métronome), pas plus petits et silencieux", "Pied posé sous le bassin, tronc un peu penché, ne pas croiser", "Focus externe", "Plus tard : chaussures plus minimalistes si besoin"],
        tests: ["Douleur pendant la course modifiée", "Cadence spontanée puis corrigée", "Analyse sur tapis en 2e intention"],
        exos: { 2: ["Course avec métronome (+10 %)", "Alternance course-marche"], 3: ["Course en côte et descente réintroduites", "Course longue avec technique corrigée sur une partie du parcours"] } },
      { cat: "rts", obj: "DFP : revenir au sport et éviter la rechute", phase: "Fin de prise en charge",
        plan: ["Retour progressif (+15 à 30 min par semaine chez l'ado)", "Tape préventif pour une activité exceptionnelle", "Remettre le tape 3 à 7 jours en cas de poussée", "Réévaluer le diagnostic si pas de progrès à 12 semaines"],
        tests: ["Kujala +10 points ou plus", "Activités cibles sans douleur > 2/10 à 24 h"] }
    ],
    remarques: [
      { t: "Test de Zohlen (rabot)", d: "Ta fiche liste le Zohlen dans les tests du SFP. Fullphysio rappelle que la plupart des tests cliniques ont une faible précision et que la recommandation (Willy 2019, grade A) retient surtout la <b>reproduction de la douleur au squat et aux escaliers</b>. Le module ne cite pas le Zohlen : à présenter comme un test parmi d'autres, pas comme une preuve." },
      { t: "Vaste médial : cause ou conséquence ?", d: "Ta fiche range le « retard d'activation du vaste médial » parmi les facteurs. Pour Fullphysio, ce retard est surtout une <b>conséquence de la douleur</b> (inhibition arthrogène) ; c'est pour ça que le taping, en soulageant, améliore l'activation." },
      { t: "Faiblesse de hanche : facteur ou conséquence ?", d: "Ta fiche la met dans les conséquences. Fullphysio est nuancé : faiblesse des abducteurs et rotateurs externes prouvée, présente dès les premiers mois, mais sans étude prospective on ne sait pas si elle cause la douleur ou la suit. Les deux formulations sont défendables." },
      { t: "Taping : recommandé ou non ?", d: "Le module recommande le taping avec l'exercice (niveau 1, court terme), mais cite aussi une méta-analyse 2024 (très faible certitude) où taping et genouillère n'ajoutent rien à l'exercice, alors que l'électrostimulation en ajoute un peu. Il se contredit avec les recommandations ; garde « taping = outil à tester, garder s'il soulage de 30 à 50 % »." },
      { t: "Grand angle Q", d: "Ta fiche dit qu'il n'est plus un facteur de risque : Fullphysio va dans le même sens (pieds plats, valgus, bascule du bassin non prédictifs). Mais le chapitre course dit encore que croiser les pieds augmente « l'angle Q dynamique » : ce n'est pas contradictoire, c'est une contrainte en course, pas un facteur de risque anatomique." }
    ]
  };

  // ======================================================================== Tendinopathies : tendon patellaire (ajouté à la même fiche)
  (function (f) {
    const U = FPM + "be49a2c5-dcfc-4a9c-9329-349a4b42e038";
    f.modules.unshift({ t: "Module « Tendinopathie patellaire »", url: U, maj: "28/08/2024, chapitres enrichis d'études jusqu'en 2026" });
    f.intro = "Ta fiche « Tendinopathies » est générale. Fullphysio apporte ici deux modules détaillés : la <b>tendinopathie patellaire</b> (genou du sauteur), puis la <b>tendinopathie proximale des ischio-jambiers</b>. Pour chacune : bilan, diagnostic différentiel, objectifs et exercices classés par niveau de charge. Message commun : on ne met pas le tendon au repos, on dose la charge avec la <b>règle des 24 h</b>.";
    f.blocs.unshift(
      { titre: "Tendon patellaire · 1. Qui et pourquoi", html: `<ul><li>Lésion de surcharge du <b>cycle étirement-raccourcissement</b>, surtout dans les phases de freinage (appel, réception). Douleur progressive au <b>pôle inférieur de la rotule</b>.</li>
<li>Jeunes sportifs de 15 à 30 ans, <b>hommes 2 fois plus</b>. Volley élite 45 %, basket élite 32 % ; récréatifs environ 12 à 14 % ; 18 % des sportifs en moyenne. Aussi chez le coureur de 20 à 50 km par semaine (rare chez le marathonien).</li>
<li>Facteurs proposés (preuves faibles ou contradictoires) : poids et tour de taille, faible souplesse du quadriceps et des ischio-jambiers, <b>flexion dorsale de cheville limitée</b> (&lt; 36,5° à 45°), gros volume de sauts, grande détente avec <b>réception raide</b>, extenseurs de hanche faibles. Terrain : diabète, cholestérol, rhumatisme psoriasique, fluoroquinolones.</li>
<li>Continuum de Cook : <b>réactive</b> (réversible, moins de charge), <b>dysréparative</b>, <b>dégénérative</b> (peu réversible). Il reste toujours du tendon sain : « traiter le donut, pas le trou ».</li>
<li>Hypothèse de la pression intratendineuse (Pringels 2022) : explique pourquoi c'est mieux pendant l'activité et pire le lendemain matin.</li>
<li>Évolution : sans traitement, pas de guérison complète en 12-16 semaines ; 45 % des sauteurs rétablis à 1 an (pic à 6 mois) ; 76 % à 5 ans après traitement conservateur.</li></ul>`, url: U },
      { titre: "Tendon patellaire · 2. Bilan", html: `<ul><li>Anamnèse : douleur montrée <b>d'un doigt</b> au pôle inférieur ; présente en début d'effort, calmée à l'échauffement, revient après ou le lendemain. Liée aux sauts et aux freinages. Penser à une TP après ligamentoplastie <b>KJ</b> (prélèvement au tendon patellaire).</li>
<li>Avant les tests, mesurer l'<b>irritabilité</b> : douleur de base, durée de la douleur après un test, réponse à 24 h. Tendon irritable : squat bipodal ou extension de genou ; peu irritable : squat décliné unipodal.</li>
<li><b>Squat décliné unipodal</b> (planche à 25°, jusqu'à 60° de flexion, tronc droit) : test de référence et outil de suivi (EVA + angle). Douleur de TP qui s'efface vite après le test ; celle du SFP dure quelques minutes.</li>
<li>Royal London Hospital test. Palpation : ni assez sensible, ni assez spécifique pour poser le diagnostic.</li>
<li>Mesures : force du quadriceps au dynamomètre (genou à 60°, 2 essais de 3 s), abducteurs de hanche, heel-rise, souplesse quadriceps et ischio-jambiers (AKE), <b>WBL</b>, mobilité de rotule, hanche, lombaires, périmétrie de cuisse.</li>
<li>Saut : flexion de genou insuffisante, tronc trop droit, bassin qui ne recule pas, valgus, réception raide. Corriger la technique seulement si douleurs récurrentes.</li>
<li>Aucune mesure initiale ne prédit le résultat à 24 semaines (Deng 2023) : elles servent au suivi et à motiver.</li>
<li>Scores : <b>VISA-P</b> (8 questions ; environ 53 chez les patients, 99 chez les sains ; changement significatif &gt; 13 points), PSFS (≥ 3 points par activité), KOOS-PF, TSK-11, PCS, I-PRRS (prêt à reprendre).</li>
<li>Imagerie inutile pour le diagnostic ; l'échographie aide à exclure. Une « tendinose » sans douleur n'est pas une tendinopathie.</li></ul>`, url: U },
      { titre: "Tendon patellaire · 3. Diagnostic différentiel", html: `<ul><li><b>SFP</b> : douleur diffuse, aggravée par marche, course, vélo, escaliers ; le taping fémoro-patellaire soulage (voir la fiche SFP).</li>
<li><b>Syndrome de l'engagement</b> : rotule haute, conflit pôle inférieur-trochlée entre 10 et 20° de flexion ; blocage ou dérobement à l'attaque du pas.</li>
<li><b>Hoffa</b> : douleur plus diffuse sous la rotule, en extension complète ; signe de Hoffa douloureux dans les 10 derniers degrés ; flessum réductible ; terrain rotule haute, recurvatum.</li>
<li>Fracture de fatigue de la rotule, chondromalacie post-traumatique (choc tableau de bord), bursites pré- et infrapatellaire, tendinopathie quadricipitale (squats profonds), lésion ostéochondrale (<b>épanchement</b> : pas de TP), Osgood-Schlatter, Sinding-Larsen-Johansson.</li></ul>` },
      { titre: "Tendon patellaire · 4. Éducation et règle de la douleur", html: `<ul><li>Expliquer : « tendinite » est trompeur ; le tendon est surtout devenu <b>moins tolérant à la charge</b>. Le repos seul ne suffit pas. Métaphore du <b>compte bancaire</b> (activités = retraits, récupération = dépôts).</li>
<li>Douleur proportionnelle à la charge : squat unipodal &gt; bipodal, saut &gt; squat.</li>
<li><b>Règle Fullphysio</b> : 3/10 au plus pendant l'exercice, retour au niveau habituel <b>en 24 h</b>. Tendon très irritable : aucune douleur. Une douleur qui grimpe de jour en jour (3, 4, 5, 6/10) = trop de charge.</li>
<li>Éviter le cycle <b>« boom-bust »</b> (match intense le week-end, arrêt, reprise brutale) : une charge régulière vaut mieux que des pics.</li>
<li>Mesurer le progrès par la fonction : courir 3 km à 3/10 au lieu de 1 km à 3/10, c'est progresser. Annoncer <b>plusieurs mois</b>.</li>
<li>Traitements passifs : acceptables s'ils soulagent sans coût ni risque, jamais à la place des exercices.</li>
<li>En saison : isométriques avant le match, monitoring quotidien (douleur au squat décliné, douleur au réveil), séparer charge terrain et charge en salle. En volley, sauter un coup sur deux.</li></ul>` },
      { titre: "Tendon patellaire · 5. Charge sur le tendon selon l'exercice", html: `<table class="mt"><tr><th>Niveau</th><th>Exercices (indice de charge, Scattone Silva 2024)</th></tr>
<tr><td>🟢 Faible (≤ 0,33)</td><td>Step-up 20 cm (0,19), squat bipodal à 60° (0,22), step-down 20 cm (0,29), step-up 30 cm (0,32)</td></tr>
<tr><td>🟠 Modéré</td><td>Squat bulgare et squat unipodal à 60° (0,41), squat bipodal complet (0,43), fente (0,47), Spanish squat (0,56), drop jump bipodal (0,56), squat unipodal complet (0,58), drop jump unipodal (0,60), CMJ bipodal et course (0,61)</td></tr>
<tr><td>🔴 Élevé (≥ 0,66)</td><td>Bond avant unipodal (0,67), CMJ unipodal (0,71), course avec changement de direction (0,73), <b>squat décliné unipodal (0,75)</b></td></tr></table>
<p class="small">Mesuré chez 20 adultes sains, pas chez des patients. Le squat décliné est l'exercice le plus chargeant : attention à le prescrire tous les jours.</p>` },
      { titre: "Tendon patellaire · 6. Protocoles d'exercices", html: `<ul><li><b>Aucune modalité n'est clairement supérieure</b> (méta-analyses 2026). Le programme de mise en charge progressive (Breda 2021) fait mieux que l'excentrique douloureux à 24 semaines (VISA-P +28 contre +18).</li>
<li><b>Isométrique</b> : 5 × 45 s à environ 70 % de la force max, genou à 60°, 2 min de repos. Antalgie immédiate dans 2 petits essais, pas retrouvée dans 2 autres : outil antalgique ponctuel, pas traitement supérieur.</li>
<li><b>Excentrique</b> (Purdam) : squat décliné unipodal 25°, 3 × 15, 2 fois par jour, 12 semaines (pilote de 17 patients) ; 17° aussi efficace si mal toléré. En saison, sans arrêt du sport : aucun effet chez des volleyeurs.</li>
<li><b>HSR</b> (Kongsgaard 2009) : leg press, squat, hack squat, 3 fois par semaine, 4 séries, 3 s montée et 3 s descente, de 15RM à 6RM sur 12 semaines ; gains maintenus à 6 mois. Une charge modérée (55 % du 1RM) au même tempo donne les mêmes résultats.</li>
<li>Alternatives comparables : BFR à 30 % du 1RM, électrostimulation superposée (moins douloureuse), volant d'inertie. Métronome ou feedback visuel (« TNT ») : idée intéressante, sans essai clinique.</li>
<li>Fréquence : 1 séance par semaine a donné les mêmes résultats que 3 (essai TEREX 2026) ; charges lourdes plutôt que poids du corps ; pas 2 jours chargés de suite.</li>
<li>Aérobie : vélo, elliptique, haut du corps ; HIIT avec parcimonie.</li></ul>` },
      { titre: "Tendon patellaire · 7. Pliométrie et retour au sport", html: `<ul><li>Prérequis : règle des 24 h respectée, squat et presse chargés bien tolérés, contrôle du squat unipodal, force du quadriceps vers 80-85 % du côté sain (convention), et quelques petits sauts bipodaux sans réaction.</li>
<li>Dosage de départ : hauteur 10-20 cm, 40-60 contacts, 2 séances par semaine ; un seul paramètre changé à la fois ; unipodal en dernier.</li>
<li>Progression (Flanagan et Comyns) : 1. réceptions silencieuses depuis 20 cm → 2. sauts de cheville, skipping, corde → 3. haies basses à contact court → 4. drop jump (indice RSI = hauteur / temps de contact).</li>
<li>Signaux d'alerte : douleur &gt; 3/10 ou pas revenue en 24 h, gonflement ou raideur au réveil, réception bruyante, valgus, appréhension → revenir d'une étape, ne pas tout arrêter.</li>
<li>Puis gestes du sport : vertical pour le volleyeur, horizontal et multidirectionnel pour le footballeur.</li></ul>` },
      { titre: "Tendon patellaire · 8. Adjuvants et chirurgie", html: `<ul><li><b>Ondes de choc</b> : pas mieux qu'un placebo (preuves modérées) ; l'effet placebo fait gagner 13 à 27 points de VISA-P. Effet seulement hors saison. Complément possible, jamais traitement principal.</li>
<li><b>Corticoïdes</b> : amélioration à 12 semaines puis dégradation à 6 mois ; déconseillés.</li>
<li><b>PRP</b> : pas mieux que d'autres injections ; peut-être mieux que les ondes de choc à moyen terme (peu d'études).</li>
<li>Tape, strap, kinésiotape : pas mieux qu'un placebo.</li>
<li>Recommandation néerlandaise 2025 : <b>exercices d'abord</b>, compléments seulement si rien ne change après 12 semaines. <b>Chirurgie</b> (environ 10 % des patients) après au moins 6 mois d'échec ; arthroscopie ou chirurgie ouverte, preuve faible.</li></ul>` }
    );
    f.objectifs.unshift(
      { cat: "edu", obj: "Tendon patellaire : doser la charge sans tout arrêter", phase: "Dès le 1er bilan",
        plan: ["Réduire d'abord sauts, sprints, changements de direction (volley : un saut sur deux)", "Douleur récente (1-2 semaines) : réduire la charge peut suffire", "Règle : ≤ 3/10 pendant, retour au niveau habituel en 24 h", "Éviter le boom-bust ; garder une activité modérée et cardio (vélo, haut du corps)"],
        tests: ["Squat décliné unipodal le lendemain (même heure)", "VISA-P, PSFS", "Douleur au réveil"],
        exos: { 1: ["Vélo, elliptique", "Step-up 20 cm, squat bipodal à 60°"] } },
      { cat: "douleur", obj: "Tendon patellaire : calmer la douleur", phase: "Phase 1, ou en saison avant les matchs",
        plan: ["Isométrique 5 × 45 s à ~70 % de la force max, genou à 60°, 2 min de repos", "Progression après 2 jours dans la règle : 40 → 50 → 60 s", "Pas de compression (pas de flexion profonde) au début"],
        tests: ["Douleur au squat décliné avant et après la série", "Réponse à 24 h"],
        exos: { 1: ["Leg extension ou presse isométrique à 60°", "Chaise isométrique (lestée ensuite)"] } },
      { cat: "force", obj: "Tendon patellaire : reconstruire la capacité du tendon", phase: "Phase 2, 12 semaines au moins",
        plan: ["Mise en charge progressive (Breda) ou HSR (15RM → 6RM) ou excentrique décliné", "Tempo lent (3-4 s), métronome possible", "Chaîne : mollets, fessiers, abducteurs et extenseurs de hanche, gainage, souplesse", "BFR ou charge modérée si charges lourdes douloureuses"],
        tests: ["Force du quadriceps (dynamomètre à 60°)", "Squat décliné : douleur et angle", "VISA-P (+13 points ou plus)"],
        exos: { 1: ["Step-up et step-down 20-30 cm", "Squat bipodal à 60°"], 2: ["Squat bulgare, squat unipodal à 60°", "Squat bipodal complet, fente", "Spanish squat", "Leg press, back squat, hack squat (HSR)"], 3: ["Squat décliné unipodal (excentrique de Purdam)", "Squat unipodal complet chargé"] } },
      { cat: "course", obj: "Tendon patellaire : réintroduire sauts et vitesse", phase: "Phase 3",
        plan: ["Entrée : quelques petits sauts bipodaux sans réaction", "40-60 contacts, 2 séances par semaine, un paramètre à la fois", "Réceptions → sauts rapides → haies → drop jump", "Garder isométrie et force en alternance"],
        tests: ["Règle des 24 h après chaque séance", "Qualité de réception (bruit, valgus)", "RSI au drop jump"],
        exos: { 2: ["Réceptions silencieuses depuis 20 cm", "Sauts de cheville, skipping, corde à sauter", "Drop jump et CMJ bipodaux, course"], 3: ["Haies basses enchaînées", "Bonds avant et CMJ unipodaux", "Drop jump", "Course avec changements de direction"] } },
      { cat: "rts", obj: "Tendon patellaire : retour au sport", phase: "Phase 4",
        plan: ["Gestes du sport (vertical ou multidirectionnel)", "Semaine avec jours de charge haute, moyenne, basse", "Continuer le renforcement", "Si échec à 12 semaines : compléments ; chirurgie après 6 mois d'échec"],
        tests: ["VISA-P, I-PRRS (prêt à reprendre)", "Squat décliné et sauts unipodaux indolores à 24 h"] }
    );
    f.remarques.push(
      { t: "Tendon patellaire : repos relatif ou charge dosée ?", d: "Ta fiche dit « repos relatif dès les premiers symptômes, sinon aggravation jusqu'à la rupture ». Fullphysio : réduire les gestes les plus chargeants (sauts, sprints), mais <b>pas de repos complet</b> ; on garde une charge dosée avec la règle des 24 h. Le risque de rupture n'est pas mis en avant." },
      { t: "Infiltrations de corticoïdes", d: "Ta fiche les accepte « pour passer la phase hyperalgique et commencer l'excentrique ». Pour le tendon patellaire, Fullphysio les <b>déconseille</b> : gain à 12 semaines puis dégradation à 6 mois (Kongsgaard 2009), aucun bénéfice durable démontré." },
      { t: "Excentrique : « tendon normalisé à 12 semaines » ?", d: "Ta fiche annonce un tendon normalisé après 12 semaines d'excentrique, patellaire compris. Fullphysio est beaucoup plus prudent : Cochrane 2025 très incertaine, aucun effet en pleine saison, et aucune modalité (excentrique, isométrique, HSR) n'est supérieure. Le protocole de Stanish de ta fiche (3 × 10, 6 semaines) diffère aussi de celui de Purdam (3 × 15, 2 fois par jour, 12 semaines)." },
      { t: "Stades de Blazina : deux versions", d: "Ta fiche : stade 2 = douleur pendant l'effort qui disparaît après l'échauffement ; stade 3 avec (a) et (b). Fullphysio : stade 2 = douleur en début d'activité, disparaît à l'échauffement et revient à la fatigue ; stade 3 = douleur au repos et pendant ; « 3 bis » = arrêt obligé. Même logique, formulations différentes : apprends celle de ton cours." },
      { t: "Fullphysio se contredit sur le pronostic", d: "Le module fémoro-patellaire dit qu'une tendinopathie patellaire s'améliore souvent « sans rien faire » en un an. Le module tendinopathie patellaire dit l'inverse : pas de guérison spontanée en 12-16 semaines, 45 % seulement rétablis à 1 an. Retiens le module spécialisé (plus récent et sourcé)." }
    );
  })(FP.fiches.omi_tendi);
})(window.MSPFP);
