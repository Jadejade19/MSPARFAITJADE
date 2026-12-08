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
})(window.MSPFP);
