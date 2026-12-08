"use strict";
// ✨ « Le + de Fullphysio » : compléments tirés de l'abonnement Fullphysio de Jade (modules EBP, tests, exercices).
// Chargé APRÈS msp-plus.js. Rien n'est retiré ni modifié dans les fiches de cours : ce fichier AJOUTE seulement
// - une tuile « ✨ Le + de Fullphysio » sur chaque fiche qui a des compléments (#/msp/fp/<fiche>) ;
// - une page « 🎯 Par objectif de traitement » (#/msp/fp-objectifs) : objectif → plan → tests → exercices par difficulté ;
// - un index (#/msp/fp) et les remarques (incohérences cours / Fullphysio) ajoutées à « ⚠️ Remarques MSP ».
// Les données sont dans msp-fullphysio-*.js (window.MSPFP.fiches[<id de fiche>]). Elles restent séparées des cours.
(function () {
  const M = window.MSPDATA, V = window.MSPV, FP = window.MSPFP; if (!M || !V || !FP) return;
  const P = id => M.PATHOS[id];
  const F = () => Object.entries(FP.fiches || {}).filter(([id]) => P(id));
  const back = (h, l) => `<a class="mback" href="${h}">‹ ${esc(l)}</a>`;
  const NIV = { 1: ["🟢", "Facile"], 2: ["🟠", "Intermédiaire"], 3: ["🔴", "Difficile"] };
  const CATS = FP.cats || {};
  const CSS = `<style id="fpcss">.fp-badge{display:inline-block;font-size:.72rem;font-weight:900;padding:2px 8px;border-radius:99px;background:#0b2a8a;color:#fff;vertical-align:middle}
  .fp-card{border-left:5px solid #0b2a8a}.fp-obj{border:1px solid var(--line);border-radius:14px;padding:10px 12px;margin:10px 0}.fp-obj h4{margin:0 0 6px}
  .fp-lab{font-size:.78rem;font-weight:900;text-transform:uppercase;letter-spacing:.03em;opacity:.75;margin:8px 0 2px}.fp-ex{margin:4px 0;padding-left:18px}.fp-ex li{margin:3px 0}
  .fp-rem{border-left:4px solid #b5480f;padding:4px 0 4px 12px;margin:10px 0}.fp-link{font-size:.82rem}.fp-niv{display:grid;gap:6px}
  .fp-tile{border-color:#0b2a8a!important}.fp-tl{display:inline-block;font-size:.78rem;font-weight:800;padding:1px 8px;margin:2px 2px 0 0;border-radius:99px;border:1px solid var(--line);text-decoration:none}</style>`;
  document.head.insertAdjacentHTML("beforeend", CSS);
  const badge = `<span class="fp-badge">Fullphysio</span>`;
  const src = f => `<p class="small">Source : ${(f.modules || []).map(m => `<a class="fp-link" href="${esc(m.url)}" target="_blank" rel="noopener">${esc(m.t)}</a>${m.maj ? ` (maj ${esc(m.maj)})` : ""}`).join(" · ")} · contenu Fullphysio reformulé, à confronter à tes cours.</p>`;
  const lk = u => u ? ` <a class="fp-link" href="${esc(u)}" target="_blank" rel="noopener">ouvrir dans Fullphysio ↗</a>` : "";

  function exos(o) {
    const lv = [1, 2, 3].filter(n => (o.exos || {})[n] && o.exos[n].length); if (!lv.length) return "";
    return `<div class="fp-lab">🏋️ Exercices à conseiller (par difficulté)</div><div class="fp-niv">${lv.map(n => `<div><b>${NIV[n][0]} ${NIV[n][1]}</b><ul class="fp-ex">${o.exos[n].map(e => `<li>${e}</li>`).join("")}</ul></div>`).join("")}</div>`;
  }
  // Tests cités par Fullphysio qui existent dans MSP : lien vers la page du test (🎨 = dessiné « au cabinet »)
  const ALIAS = [[/lachman/i, "lachman"], [/tiroir ant/i, "tiroir"], [/pivot shift|ressaut/i, "pivot"], [/mc ?murray/i, "mcmurray"], [/zohlen|rabot/i, "zohlen"], [/step-?down/i, "stepdown"],
    [/squeeze test/i, "squeeze"], [/sebt|y-balance|star excursion/i, "sebt"], [/side-?hop/i, "sidehop"], [/ottawa/i, "ottawa"], [/(?<!side-)(?<!side )hop tests?\b|triple hop/i, "hop"], [/crossover/i, "sp_crossover"],
    [/faber|patrick/i, "faber"], [/\bober\b/i, "ober"], [/test de thomas/i, "thomas"], [/trendelenburg/i, "trendel"], [/smillie|appréhension (rotulienne|patellaire)|test d'appréhension/i, "smillie"],
    [/lasègue|\bslr\b/i, "or_lasegue"], [/slump/i, "or_slump"], [/\bnoble\b/i, "sp_noble"], [/heel[- ]?raise|heel-rise|montées? sur pointe unipodale/i, "sp_heelraise"],
    [/single[- ]leg squat|squat unipodal/i, "sp_slsq"], [/acl-rsi/i, "sp_aclrsi"], [/one leg squat/i, "ols"],
    [/score mtss|mtss score/i, "sp_mtssscore"], [/navicular drop/i, "sp_navdrop"], [/test de course sur tapis/i, "sp_tapis"], [/centimètres douloureux|palpation du bord postéro-médial/i, "sp_palpmtss"], [/thigh thrust/i, "thighthrust"], [/test de distraction|distraction, compression/i, "distraction"], [/cluster de laslett/i, "siclust"], [/gaenslen/i, "gaenslen"], [/fortin/i, "fingertest"], [/gillet/i, "gillet"], [/\bstork\b/i, "stork"], [/\bASLR\b/, "aslr"], [/prone instability/i, "prone"], [/s[oø]rensen/i, "or_sorensen"], [/shirado/i, "or_shirado"], [/mckenzie|préférence directionnelle/i, "or_mckenzie"], [/extension-rotation/i, "or_extrot"], [/extension lombaire passive|passive lumbar extension/i, "or_passext"], [/cluster de cook/i, "or_cook"], [/\bTSK\b|tampa/i, "or_tampa"], [/\bFABQ\b/i, "or_fabq"], [/\bCSI\b/, "or_csi"], [/oswestry/i, "or_oswestry"], [/\bDN4\b/, "nx_dn4"], [/\bléri\b|prone knee bend/i, "or_leri"], [/étoile de maigne/i, "or_maigne"], [/roland|\bEIFEL\b/i, "or_rolandmorris"]];
  const testLinks = x => { const txt = x.replace(/<[^>]+>/g, ""), ks = [...new Set(ALIAS.filter(([re, k]) => re.test(txt) && M.TESTS[k]).map(([, k]) => k))];
    return ks.map(k => ` <a class="fp-tl" href="#/msp/${window.KINE_MSP && KINE_MSP(k) ? "cabinet" : "test"}/${k}">${window.KINE_MSP && KINE_MSP(k) ? "🎨" : "🧪"} ${esc(M.TESTS[k].nom.split(/[(:]/)[0].trim())}</a>`).join(""); };
  function objBlock(o, pid) {
    return `<div class="fp-obj"><h4>${CATS[o.cat] ? CATS[o.cat].ico + " " : ""}${esc(o.obj)}${pid ? ` <a class="small" href="#/msp/fp/${pid}">· ${esc(P(pid).court)}</a>` : ""}</h4>${o.phase ? `<p class="small">⏱️ ${o.phase}</p>` : ""}
      ${o.plan && o.plan.length ? `<div class="fp-lab">🗺️ Plan de traitement</div><ul class="fp-ex">${o.plan.map(x => `<li>${x}</li>`).join("")}</ul>` : ""}
      ${o.tests && o.tests.length ? `<div class="fp-lab">🔎 Tests / critères liés</div><ul class="fp-ex">${o.tests.map(x => `<li>${x}${testLinks(x)}</li>`).join("")}</ul>` : ""}
      ${exos(o)}</div>`;
  }
  function fiche(p) {
    const f = FP.fiches[p.id];
    return `${back("#/msp/p/" + p.id, p.court)}<section class="card fp-card"><h2>✨ Le + de Fullphysio ${badge}</h2><p><b>${esc(p.titre)}</b></p>${f.intro ? `<p>${f.intro}</p>` : ""}${src(f)}
      <div class="actions"><a class="btn sm" href="#/msp/fp-objectifs">🎯 Tous les objectifs de traitement</a></div></section>
      ${(f.objectifs || []).length ? `<details class="card fold fp-card" open><summary>🎯 Par objectif de traitement (${f.objectifs.length})</summary><p class="small">Objectif → plan → tests → exercices, du plus facile au plus difficile.</p>${f.objectifs.map(o => objBlock(o)).join("")}</details>` : ""}
      ${(f.blocs || []).map(b => `<details class="card fold fp-card"><summary>${esc(b.titre)}</summary><div class="mtxt">${b.html}</div>${b.url ? `<p>${lk(b.url)}</p>` : ""}</details>`).join("")}
      ${(f.remarques || []).length ? `<section class="card fp-card"><h3>⚠️ Remarques : cours et Fullphysio</h3>${f.remarques.map(r => `<div class="fp-rem"><b>${esc(r.t)}</b><br>${r.d}</div>`).join("")}<p class="small">En cas de doute, la version de tes profs 2026-27 l'emporte à l'examen : vérifie avec eux.</p></section>` : ""}`;
  }
  function index() {
    const L = F();
    return `${back("#/msp", "MSP")}<section class="card fp-card"><h2>✨ Le + de Fullphysio ${badge}</h2><p class="small">Compléments tirés de Fullphysio (modules, tests, exercices), rangés à part de tes cours. ${L.length} fiche${L.length > 1 ? "s" : ""} enrichie${L.length > 1 ? "s" : ""}.</p>
      <div class="actions"><a class="btn primary" href="#/msp/fp-objectifs">🎯 Par objectif de traitement</a></div></section>
      ${M.CELLS.map(c => { const ids = c.pathos.filter(id => FP.fiches[id]); return ids.length ? `<section class="card"><h3>${c.ico} ${esc(c.nom)}</h3>${ids.map(id => `<p><a href="#/msp/fp/${id}"><b>${esc(P(id).titre)}</b></a> <span class="small">${(FP.fiches[id].objectifs || []).length} objectifs · ${(FP.fiches[id].blocs || []).length} thèmes</span></p>`).join("")}</section>` : ""; }).join("")}`;
  }
  let OF = { cat: "", cell: "" };
  function objectifs() {
    const all = F().flatMap(([id, f]) => (f.objectifs || []).map(o => [id, o]));
    const cells = M.CELLS.filter(c => c.pathos.some(id => FP.fiches[id]));
    const L = all.filter(([id, o]) => (!OF.cat || o.cat === OF.cat) && (!OF.cell || P(id).cell === OF.cell));
    const cats = Object.keys(CATS).filter(k => all.some(([, o]) => o.cat === k));
    return `${back("#/msp/fp", "Le + de Fullphysio")}<section class="card fp-card"><h2>🎯 Par objectif de traitement ${badge}</h2><p class="small">Pour chaque objectif : le plan de traitement, les tests qui le guident et les exercices à conseiller classés par difficulté.</p>
      <div class="chips"><button data-act="fpF" data-k="cat" data-v="" class="${!OF.cat ? "on" : ""}">Tous</button>${cats.map(k => `<button data-act="fpF" data-k="cat" data-v="${k}" class="${OF.cat === k ? "on" : ""}">${CATS[k].ico} ${esc(CATS[k].nom)}</button>`).join("")}</div>
      ${cells.length > 1 ? `<div class="chips"><button data-act="fpF" data-k="cell" data-v="" class="${!OF.cell ? "on" : ""}">Tous domaines</button>${cells.map(c => `<button data-act="fpF" data-k="cell" data-v="${c.id}" class="${OF.cell === c.id ? "on" : ""}">${c.ico} ${esc(c.nom)}</button>`).join("")}</div>` : ""}</section>
      ${(OF.cat ? [OF.cat] : cats).map(k => { const G = L.filter(([, o]) => o.cat === k); return G.length ? `<details class="card fold fp-card" ${OF.cat ? "open" : ""}><summary>${CATS[k].ico} ${esc(CATS[k].nom)} <span class="small">${G.length}</span></summary>${G.map(([id, o]) => objBlock(o, id)).join("")}</details>` : ""; }).join("")}`;
  }
  // Remarques ajoutées à « ⚠️ Remarques MSP » (groupe à part)
  F().forEach(([id, f]) => (f.remarques || []).forEach(r => (M.REMARQUES ||= []).push({ g: "✨ Le + de Fullphysio", t: `${P(id).court} : ${r.t}`, d: r.d, ...r })));

  const view0 = V.view;
  window.MSPV = Object.assign({}, V, { view(r) {
    const [a, b, c] = r || [];
    if (a === "fp" && !b) return { title: "Le + de Fullphysio", html: index() };
    if (a === "fp" && P(b) && FP.fiches[b]) return { title: P(b).court, html: fiche(P(b)) };
    if (a === "fp-objectifs") return { title: "Objectifs de traitement", html: objectifs() };
    const res = view0(r);
    if (a === "p" && P(b) && !c && FP.fiches[b]) res.html = res.html.replace(/(<div class="mgrid4">)/, `$1<a class="card mtile fp-tile" href="#/msp/fp/${b}"><span>✨</span><b>Le + de Fullphysio</b><span class="small">${(FP.fiches[b].objectifs || []).length} objectifs · tests · exercices par difficulté</span></a>`);
    if (!a) res.html = res.html.replace(/(<div class="actions">)/, `$1<a class="btn" href="#/msp/fp">✨ Le + de Fullphysio</a>`);
    return res;
  } });
  Object.assign(ACT, { fpF: el => { OF[el.dataset.k] = el.dataset.v; render(); } });
})();
