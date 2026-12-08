"use strict";
// 🎨 Onglet « Cabinet » : uniquement les tests qui ont leur partie dessinée « au cabinet »
// (comment on le fait, ce que tu peux observer, « Que conclus-tu ? »).
// Chargé après msp.js et msp-plus.js. N'enlève rien : ajoute
// - #/msp/cabinet : la liste des tests dessinés, par catégorie, avec filtre par domaine ;
// - #/msp/cabinet/<test> : la partie cabinet seule du test (vues, observations, « Que conclus-tu ? »),
//   avec « Test suivant » / « Au hasard » pour s'entraîner à la chaîne ;
// - un bouton sur l'accueil MSP et un filtre « 🎨 Seulement au cabinet » en haut de la page Tests.
(function () {
  const M = window.MSPDATA, V = window.MSPV; if (!M || !V || !window.KINE_MSP) return;
  const back = (h, l) => `<a class="mback" href="${h}">‹ ${esc(l)}</a>`;
  const CAB = () => Object.keys(M.TESTS).filter(k => KINE_MSP(k));
  const CELLNOM = {}; (M.CELLS || []).forEach(c => CELLNOM[c.id] = c);
  // Domaine d'un test : la première fiche dont les sources partagent une source avec le test (sinon « Autres »)
  const testCell = (() => { const memo = {}; return k => { if (k in memo) return memo[k]; const t = M.TESTS[k], src = new Set(t.src || []);
    let cell = ""; for (const p of Object.values(M.PATHOS)) { const ps = JSON.stringify(p.pro || []); if ((t.src || []).some(s => ps.includes('"' + s + '"'))) { cell = p.cell; break; } }
    if (!cell) { const pre = k.split("_")[0]; cell = { or: "otr", sp: "sport", rb: "respi", nx: "neuro" }[pre] || ""; }
    return memo[k] = cell; }; })();
  let CF = "";
  const order = () => { const L = CAB().filter(k => !CF || testCell(k) === CF); return L; };

  function list() {
    const all = CAB(), L = order(), by = {};
    for (const k of L) (by[M.TESTS[k].cat] ||= []).push(k);
    const cells = [...new Set(all.map(testCell))].filter(Boolean);
    return `${back("#/msp", "MSP")}<section class="card kcab"><h2>🎨 Cabinet</h2><p class="small">Uniquement les ${all.length} tests qui ont leur partie « au cabinet » : comment on le fait (plusieurs vues), ce que tu peux observer, et « Que conclus-tu ? ». Idéal pour s'entraîner au geste et au raisonnement.</p>
      ${cells.length > 1 ? `<div class="chips"><button data-act="cabF" data-v="" class="${!CF ? "on" : ""}">Tous (${all.length})</button>${cells.map(c => `<button data-act="cabF" data-v="${c}" class="${CF === c ? "on" : ""}">${CELLNOM[c] ? CELLNOM[c].ico + " " + esc(CELLNOM[c].nom) : esc(c)} (${all.filter(k => testCell(k) === c).length})</button>`).join("")}</div>` : ""}
      <div class="actions"><button class="primary" data-act="cabRnd">🎲 Un test au hasard</button>${L.length ? `<a class="btn" href="#/msp/cabinet/${L[0]}">▶ Tout enchaîner</a>` : ""}<a class="btn" href="#/msp/tests">🧪 Tous les tests</a></div></section>
      ${Object.entries(by).map(([c, K]) => `<section class="card"><h3>${esc(c)} <span class="small">${K.length}</span></h3>${K.map(k => `<a class="mrow" href="#/msp/cabinet/${k}">🎨 ${esc(M.TESTS[k].nom)} <span class="go">›</span></a>`).join("")}</section>`).join("")}`;
  }
  function one(k) {
    const full = view0(["test", k]).html, i = full.indexOf('<section class="card kcab">');
    if (i < 0) return `${back("#/msp/cabinet", "Cabinet")}<div class="card">Pas de partie « au cabinet » pour ce test.</div>`;
    // la section kcab se termine juste avant la section de la fiche du test
    const j = full.indexOf('<section class="card">', i + 10), part = j > 0 ? full.slice(i, j) : full.slice(i);
    const L = order(), n = L.indexOf(k), nx = L[(n + 1) % L.length];
    return `${back("#/msp/cabinet", "Cabinet")}${part}
      <section class="card"><div class="actions">${L.length > 1 ? `<a class="btn primary" href="#/msp/cabinet/${nx}">Test suivant ›</a>` : ""}<button data-act="cabRnd">🎲 Au hasard</button><a class="btn" href="#/msp/test/${k}">📋 Fiche complète du test</a></div>
      <p class="small">${n >= 0 ? `${n + 1} / ${L.length}` : ""}${CF && CELLNOM[CF] ? ` · ${CELLNOM[CF].ico} ${esc(CELLNOM[CF].nom)}` : ""}</p></section>`;
  }

  const view0 = V.view;
  window.MSPV = Object.assign({}, V, { view(r) {
    const [a, b] = r || [];
    if (a === "cabinet" && !b) return { title: "Cabinet", html: list() };
    if (a === "cabinet" && M.TESTS[b]) return { title: "Cabinet", html: one(b) };
    const res = view0(r);
    if (a === "tests" && !b) res.html = res.html.replace(/(<\/p><\/section>)/, `$1<section class="card"><div class="chips"><button class="on">Tous les tests (${Object.keys(M.TESTS).length})</button><a class="btn sm" href="#/msp/cabinet">🎨 Seulement « au cabinet » (${CAB().length})</a></div></section>`);
    if (!a) res.html = res.html.replace(/(<div class="actions">)/, `$1<a class="btn" href="#/msp/cabinet">🎨 Cabinet (${CAB().length} tests)</a>`);
    return res;
  } });
  Object.assign(ACT, {
    cabF: el => { CF = el.dataset.v; render(); },
    cabRnd: () => { const L = order(); if (L.length) location.hash = "#/msp/cabinet/" + L[Math.floor(Math.random() * L.length)]; }
  });
})();
