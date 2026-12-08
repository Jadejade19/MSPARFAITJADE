"use strict";
// Module MSP : vues et actions. Chargé à la demande (#/msp), après app.js.
// Progression propre (MSPP, clé « revanat-msp-v1 ») ; récompenses communes (goodAnswer / badAnswer / XP).
(function () {
  const M = window.MSPDATA, DR = window.MSPDRAW;
  const P = id => M.PATHOS[id];
  // chaque source citée → lien direct vers le document d'origine (pages, photos, schémas) dans « Mes cours »
  const srcDocs = k => { if (!window.MSPCOURS) { if (!srcDocs.p) srcDocs.p = loadPack("cours/index").then(() => { if (document.querySelector(".msrc")) render(); }).catch(() => { window.MSPCOURS = { docs: {}, byName: {}, absent: true }; }); return []; } return MSPCOURS.absent ? [] : docsOfSrc(k).slice(0, 4); };
  const srcTxt = k => { const s = M.SRC[k]; if (!s) return ""; const L = s.f ? srcDocs(k) : []; return `<li><b>${esc(s.k)}</b> · ${esc(s.t)}${s.f ? `<br><span class="small">📁 ${esc(s.f)}</span>` : ""}${L.map(id => { const d = MSPCOURS.docs[id]; return `<br><a class="msrcdoc" href="#/msp/doc/${id}">${d.type === "pdf" ? "📄" : "📝"} Ouvrir « ${esc(d.t)} »${d.type === "pdf" ? ` (${d.n} p.)` : ""}</a>`; }).join("")}</li>`; };
  const srcLinks = k => { const s = M.SRC[k]; if (!s || !s.f) return ""; return srcDocs(k).map(id => ` · <a class="msrcdoc" href="#/msp/doc/${id}">📄 ouvrir « ${esc(MSPCOURS.docs[id].t)} »</a>`).slice(0, 2).join(""); };
  const srcList = window.MSPSRCLIST = ks => { ks = [...new Set([].concat(ks || []))].filter(k => M.SRC[k]); return ks.length ? `<details class="msrc"><summary>📚 Sources</summary><ul>${ks.map(srcTxt).join("")}</ul></details>` : ""; };
  const qid = (p, q) => `msp:${q._p || p.id}:${q._q || q.id}`;
  const stOf = id => { const r = MSPP[id]; return !r ? "todo" : r.r ? "ok" : "ko"; };
  const pat = (p, id) => p.patients.find(x => x.id === id);
  const draw = (a, cls) => `<div class="mpat ${cls || ""}">${DR.svg(a)}</div>`;
  const statsP = p => { const s = { ok: 0, ko: 0, todo: 0 }; p.qcm.forEach(q => s[stOf(qid(p, q))]++); s.total = p.qcm.length; return s; };
  const bar = s => `<div class="mbar"><i class="ok" style="width:${s.ok / s.total * 100}%"></i><i class="ko" style="width:${s.ko / s.total * 100}%"></i></div><p class="small">${s.ok} réussis · ${s.ko} à revoir · ${s.todo} jamais faits (sur ${s.total})</p>`;
  const back = (h, l) => `<a class="mback" href="${h}">‹ ${esc(l)}</a>`;
  // ---------- Statut d'apprentissage : fiches (p:id) et cas (c:id) ----------
  const ST = [["○", "Non ouverte"], ["👀", "Lue"], ["📗", "Apprise"], ["🏆", "Maîtrisée"]];
  const stM = k => MSPP["st:" + k] || 0;
  const seenM = k => { if (!stM(k)) { MSPP["st:" + k] = 1; save(K_MSP, MSPP); } };
  const stBadge = k => { const s = stM(k); return `<span class="mst s${s}" title="${ST[s][1]}">${ST[s][0]} ${ST[s][1]}</span>`; };
  const stPick = (k, help) => `<div class="mstbox"><p class="small">${help || "Où en es-tu ?"}</p><div class="chips mstp">${ST.map(([i, l], n) => `<button data-act="mspSt" data-k="${k}" data-v="${n}" class="${stM(k) === n ? "on" : ""}">${i} ${l}</button>`).join("")}</div></div>`;
  // ---------- Bébés MSP : un bébé par pathologie apprise ; il grandit en te posant des questions sur SA pathologie ----------
  const BB_STEPS = [0, 1, 2, 4, 6, 9]; // séances réussies (≥ 4/5) pour chaque âge ; une séance par jour et par bébé
  const bbOf = pid => MSPP["bb:" + pid];
  const bbStage = b => { let k = 0; BB_STEPS.forEach((s, i) => { if ((b.g || 0) >= s) k = i; }); return Math.min(k, (ART.HSTAGES || []).length - 1); };
  const bbAge = b => { const a = ANIMAL_BY_ID[b.kid]; return ((a && a.ages) || ART.HSTAGES || [])[bbStage(b)] || ""; };
  const bbSvg = (b, cls) => { const a = ANIMAL_BY_ID[b.kid]; return a ? ART.renderSvg(a, cls || "pet-svg", { stg: bbStage(b) }, null, esc) : ""; };
  const bbReady = b => b.day !== todayKey();
  function unlockBaby(pid) {
    if (bbOf(pid) || !P(pid)) return;
    const used = new Set(Object.keys(MSPP).filter(k => k.startsWith("bb:")).map(k => MSPP[k].kid));
    const pool = KIDS.filter(a => !used.has(a.id)), L = pool.length ? pool : KIDS; if (!L.length) return;
    let h = 0; for (const ch of pid) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
    const a = L[h % L.length]; MSPP["bb:" + pid] = { kid: a.id, g: 0, day: null, t: Date.now() }; save(K_MSP, MSPP);
    modal(`<h2>👶 Un bébé est né !</h2><div class="center">${bbSvg(MSPP["bb:" + pid], "pet-svg big")}</div><p><b>${esc(a.name)}</b> est le bébé de ta fiche « ${esc(P(pid).court)} ». Il ne mange pas de croquettes : il grandit quand tu réponds juste à ses questions sur sa pathologie (une séance de 5 questions par jour, 4 bonnes réponses pour grandir).</p><div class="actions center"><button class="primary" data-act="mspBbAsk" data-p="${pid}">Répondre à ses questions</button><button data-act="closeM">Plus tard</button></div>`);
  }
  function bbBlock(p) { return "";
    const b = bbOf(p.id); if (!b) return stM("p:" + p.id) < 2 ? `<p class="small">👶 Classe cette fiche « apprise » pour faire naître son bébé.</p>` : "";
    const st = bbStage(b), max = st >= BB_STEPS.length - 1;
    return `<div class="mbb">${bbSvg(b, "pet-svg")}<div><b>${esc(ANIMAL_BY_ID[b.kid].name)}</b> · ${esc(bbAge(b))}<p class="small">${max ? "A fini de grandir : tu maîtrises sa pathologie ! 🎓" : bbReady(b) ? "💬 « J'ai 5 questions sur ma pathologie ! »" : "Ses prochaines questions : demain."}</p>${!max && bbReady(b) ? `<button class="primary sm" data-act="mspBbAsk" data-p="${p.id}">Répondre à ses questions</button>` : ""}</div></div>`;
  }
  function bebes() {
    const L = Object.keys(MSPP).filter(k => k.startsWith("bb:")).map(k => [k.slice(3), MSPP[k]]).filter(([pid]) => P(pid));
    return `${back("#/msp", "MSP")}<section class="card"><h2>👶 Mes bébés MSP</h2><p class="small">Un bébé naît pour chaque pathologie classée « apprise ». Chaque jour, il te pose 5 questions sur SA pathologie : 4 bonnes réponses et il grandit (6 mois → 9 ans). Quand il a fini de grandir, tu maîtrises la fiche.</p></section>
      ${L.length ? `<section class="card">${L.map(([pid, b]) => `<div class="mbb">${bbSvg(b, "pet-svg")}<div><b>${esc(ANIMAL_BY_ID[b.kid].name)}</b> · ${esc(bbAge(b))}<br><a href="#/msp/p/${pid}">${esc(P(pid).court)}</a><p class="small">${bbStage(b) >= BB_STEPS.length - 1 ? "A fini de grandir 🎓" : bbReady(b) ? "💬 a des questions pour toi" : "questions : demain"}</p>${bbStage(b) < BB_STEPS.length - 1 && bbReady(b) ? `<button class="primary sm" data-act="mspBbAsk" data-p="${pid}">Répondre</button>` : ""}</div></div>`).join("")}</section>` : `<section class="card"><p>Pas encore de bébé : classe une fiche « 📗 apprise ».</p></section>`}`;
  }
  let Q = null, CAS = null, AT = { hemi: "D", aphasie: true, aide: "quadri", aideCote: "G", afo: "D", douleurs: [], cicatrices: [], oedeme: [], escarre: [] }, QOPT = { part: "", pool: "all", n: 20 };

  // ---------------- Accueil ----------------
  function home() {
    const all = Object.values(M.PATHOS).filter(p => p.cell), tot = all.reduce((t, p) => t + p.qcm.length, 0), ok = all.reduce((t, p) => t + statsP(p).ok, 0);
    return `<section class="card mhero"><h2>🩺 Révisions MSP</h2><p class="small">${ok}/${tot} QCM réussis · ${all.length} fiches · ${all.reduce((t, p) => t + p.cas.length, 0)} cas cliniques.</p>
      <div class="actions"><a class="btn primary" href="#/msp/examen">🎓 Examen blanc (cas au hasard, chrono)</a><a class="btn primary" href="#/msp/pas-a-pas">🧭 Cas pas à pas (bilan, objectifs, traitement)</a><a class="btn" href="#/msp/mix">✅ QCM mélangés</a><a class="btn" href="#/msp/protocoles">⏱️ Protocoles et délais</a><a class="btn" href="#/msp/recherche">🔎 Rechercher dans les fiches</a><a class="btn" href="#/msp/cours">📚 Mes cours (PDF d'origine)</a><a class="btn" href="#/msp/cherche">🔎 Rechercher dans mes cours</a><a class="btn" href="#/msp/tous-cas">📋 Tous les cas (${all.reduce((t, p) => t + p.cas.length, 0)})</a><a class="btn" href="#/msp/patients">🧍 Catalogue des patients</a><a class="btn" href="#/msp/atelier">🎨 Atelier : dessiner un patient</a><a class="btn" href="#/msp/tests">🧪 Tests et échelles (${Object.keys(M.TESTS).length})</a><a class="btn" href="#/msp/remarques">⚠️ Remarques MSP (${(M.REMARQUES || []).length})</a></div></section>
      ${M.CELLS.map(c => `<details class="card fold" ${c.pathos.length ? "open" : ""}><summary>${c.ico} ${esc(c.nom)} <span class="small">${c.pathos.length} disponible${c.pathos.length > 1 ? "s" : ""}</span></summary>
        ${c.pathos.map(id => { const p = P(id), s = statsP(p); return `<a class="mpcard" href="#/msp/p/${id}">${draw(p.patients[0].attrs, "sm")}<span><b>${esc(p.titre)}</b> ${stBadge("p:" + id)}${bbOf(id) ? " 👶" : ""}${bar(s)}</span></a>`; }).join("")}
        ${c.bientot.length ? `<p class="small">Bientôt : ${c.bientot.map(esc).join(" · ")}</p>` : ""}</details>`).join("")}${giftCard(all)}`;
  }
  // ---------- Ce que tu gagnes dans l'appli d'anat (même site, lu par l'appli d'anat à son ouverture) ----------
  function giftCard(all) {
    try { save("revanat-msp-noms-v1", Object.fromEntries(all.map(p => [p.id, p.court]))); } catch {}
    const S = (load("kine_shared_progress", {}) || {}).msp || {}, nCas = Object.keys(MSPP).filter(k => k.startsWith("kib:")).length;
    const nA = all.filter(p => stM("p:" + p.id) >= 2).length, nM = all.filter(p => stM("p:" + p.id) >= 3).length;
    return `<section class="card"><h3>🎁 Ce que tu gagnes dans ton appli d'anat</h3><ul class="small">
      <li>Chaque <b>bonne réponse</b> compte comme une bonne réponse d'anat : croquettes, animaux, enfants, cadeau du jour, et +10 XP (${S.bonnes || 0} bonnes réponses envoyées).</li>
      <li>Chaque <b>cas clinique terminé</b> : 🥣 +1 croquette (${nCas} cas terminés).</li>
      <li>Chaque fiche classée <b>📗 apprise</b> : 🥣 +3 croquettes (${nA} fiches).</li>
      <li>Chaque fiche classée <b>🏆 maîtrisée</b> : un nouvel aménagement pour ton parc (${nM} fiches).</li></ul>
      <p class="small">Ouvre ton appli d'anat : tout arrive tout seul (rien n'est compté deux fois).</p></section>`;
  }
  // ---------------- Page d'une pathologie ----------------
  function pathoHome(p) {
    const s = statsP(p);
    return `${back("#/msp", "MSP")}<section class="card"><div class="mph">${draw(p.patients[0].attrs)}<div><h2>${esc(p.titre)}</h2>${bar(s)}${p.statut ? `<p class="small warn">${esc(p.statut)}</p>` : ""}</div></div>${stPick("p:" + p.id, "Où en es-tu sur cette pathologie ?")}${bbBlock(p)}</section>
      <div class="mgrid4">
        <a class="card mtile" href="#/msp/p/${p.id}/resume"><span>⚡</span><b>Résumé rapide</b><span class="small">L'essentiel en ${p.resume.length} points</span></a>
        <a class="card mtile" href="#/msp/p/${p.id}/pro"><span>🎓</span><b>Pro de la pathologie</b><span class="small">${p.pro.length} chapitres dépliables</span></a>
        <a class="card mtile" href="#/msp/p/${p.id}/qcm"><span>✅</span><b>QCM</b><span class="small">${p.qcm.length} questions · par chapitre ou échecs</span></a>
        <a class="card mtile" href="#/msp/p/${p.id}/cas"><span>🩺</span><b>Cas cliniques</b><span class="small">${p.cas.length} cas · simulation d'examen</span></a>
        <a class="card mtile" href="#/msp/raisonnement/${p.id}"><span>🧭</span><b>Bilan → objectifs → traitement</b><span class="small">Les chapitres utiles face à un patient</span></a>
        <a class="card mtile" href="#/msp/p/${p.id}/detail"><span>📚</span><b>En détail</b><span class="small">Tes cours d'origine : pages, photos, schémas</span></a>
        <a class="card mtile" href="#/msp/cx/p/${p.id}"><span>📖</span><b>Ce que disent tes cours</b><span class="small">Toutes les phrases de tes documents sur cette pathologie</span></a>
      </div>
      <section class="card"><h3>Patients illustrés</h3><div class="mpats">${p.patients.map(x => `<a href="#/msp/patient/${p.id}/${x.id}">${draw(x.attrs, "sm")}<span class="small">${esc(x.nom)}</span>${x.origine === "invente" ? `<span class="mtag inv">illustration</span>` : `<span class="mtag">cas de cours</span>`}</a>`).join("")}</div></section>`;
  }
  const resume = p => (seenM("p:" + p.id), `${back("#/msp/p/" + p.id, p.court)}<section class="card"><h2>⚡ ${esc(p.court)} : résumé rapide</h2><ul class="mres">${p.resume.map(x => `<li>${x}</li>`).join("")}</ul>${srcList(p.pro.flatMap(s => s.src))}</section>`);
  const pro = p => (seenM("p:" + p.id), `${back("#/msp/p/" + p.id, p.court)}<section class="card"><h2>🎓 ${esc(p.court)} : pro de la pathologie</h2><p class="small">Touche un chapitre pour le déplier. Chaque chapitre a ses QCM.</p></section>
    ${p.pro.map(s => `<details class="card fold mpro" id="pro-${s.id}"><summary>${esc(s.titre)}</summary><div class="mtxt">${s.html}</div>${srcList(s.src)}<div class="actions"><button class="sm" data-act="mspQ" data-p="${p.id}" data-part="${s.id}" data-pool="all">✅ QCM de ce chapitre (${p.qcm.filter(q => q.part === s.id).length})</button></div></details>`).join("")}`);
  // ---------------- QCM ----------------
  function qcmMenu(p) {
    const pool = k => p.qcm.filter(q => (!QOPT.part || q.part === QOPT.part) && (k === "all" || stOf(qid(p, q)) === k)).length;
    return `${back("#/msp/p/" + p.id, p.court)}<section class="card"><h2>✅ QCM : ${esc(p.court)}</h2>
      <p><b>Chapitre</b></p><div class="chips"><button data-act="mspOpt" data-k="part" data-v="" class="${!QOPT.part ? "on" : ""}">Tout</button>${p.pro.map(s => `<button data-act="mspOpt" data-k="part" data-v="${s.id}" class="${QOPT.part === s.id ? "on" : ""}">${esc(s.titre)}</button>`).join("")}</div>
      <div class="pools">${[["ko", "Échecs", "Les QCM ratés la dernière fois"], ["todo", "Pas encore interrogées", "Jamais faits"], ["ok", "Déjà eu bon", "Réussis la dernière fois"], ["all", "Tout le chapitre", "Dans un ordre aléatoire"]].map(([k, l, h]) => `<button class="pool ${k === "all" ? "todo" : k}" data-act="mspQ" data-p="${p.id}" data-part="${QOPT.part}" data-pool="${k}" ${pool(k) ? "" : "disabled"}><span class="n">${pool(k)}</span><span class="t"><b>${l}</b><span class="small">${h}</span></span><span class="go">›</span></button>`).join("")}</div></section>`;
  }
  const shuffle2 = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  function startQ(p, part, pool, back2) {
    const L = p.qcm.filter(q => (!part || q.part === part) && (pool === "all" || stOf(qid(p, q)) === pool));
    if (!L.length) return toast("Aucune question ici pour le moment.");
    Q = { p: p.id, ids: shuffle2(L.map(q => q.id)).slice(0, SET.len < 100 ? SET.len : 999), pos: 0, ok: 0, ko: 0, xp: 0, won: [], back: back2 || `#/msp/p/${p.id}/qcm` };
    nextQ(); location.hash = "#/msp/quiz"; render();
  }
  function nextQ() { const p = P(Q.p), q = p.qcm.find(x => x.id === Q.ids[Q.pos]); if (!q) return; Q.opts = shuffle2([...q.a, ...q.d]); Q.sel = []; Q.done = false; }
  function quiz() {
    if (!Q) return `<div class="card">Aucune série en cours. <a href="#/msp">Retour</a></div>`;
    const p = P(Q.p);
    if (Q.pos >= Q.ids.length && Q.bb && !Q.bbDone) { // fin d'une séance de questions du bébé
      Q.bbDone = true; const b = bbOf(Q.bb); if (b) { const st0 = bbStage(b); b.day = todayKey(); if (Q.ok >= 4) b.g = (b.g || 0) + 1; save(K_MSP, MSPP);
        const st1 = bbStage(b); Q.won.unshift(Q.ok >= 4 ? (st1 > st0 ? `👶 ${ANIMAL_BY_ID[b.kid].name} a grandi : ${bbAge(b)} !` : `👶 ${ANIMAL_BY_ID[b.kid].name} est content : encore un peu et il grandit !`) : `👶 ${ANIMAL_BY_ID[b.kid].name} n'a pas grandi (${Q.ok}/5) : relis la fiche, il revient demain.`);
        if (st1 >= BB_STEPS.length - 1 && stM("p:" + Q.bb) < 3) { MSPP["st:p:" + Q.bb] = 3; save(K_MSP, MSPP); Q.won.unshift("🏆 Fiche maîtrisée !"); } } }
    if (Q.pos >= Q.ids.length) { const t = Q.ok + Q.ko;
      return `<section class="card bilan"><h2>Série MSP terminée</h2><p class="big">${Q.ok} / ${t} bonnes réponses</p>${Q.won.length ? `<p>${Q.won.map(esc).join("<br>")}</p>` : ""}<div class="actions"><a class="btn primary" href="${Q.back}">Retour</a>${Q.ko ? `<button data-act="mspQ" data-p="${p.id}" data-part="" data-pool="ko">Refaire mes échecs</button>` : ""}</div></section>`; }
    const q = p.qcm.find(x => x.id === Q.ids[Q.pos]), multi = q.a.length > 1, sec = p.pro.find(s => s.id === q.part);
    const cls = (o, j) => !Q.done ? (Q.sel.includes(j) ? "sel" : "") : q.a.includes(o) ? "good" : Q.sel.includes(j) ? "bad" : "";
    return `<section class="card quiz"><div class="qtop"><span class="tag">${esc(q._court || p.court)} · ${esc(q._sec || (sec ? sec.titre : ""))}</span><span class="small">${Q.pos + 1} / ${Q.ids.length}</span></div>
      <p class="qtext">${esc(q.q)}</p>${multi ? `<p class="multi-hint">Plusieurs réponses possibles</p>` : ""}
      <div class="opts ${Q.opts.some(o => o.startsWith("img:")) ? "imgopts" : ""}">${Q.opts.map((o, j) => `<button class="opt ${multi ? "multi" : ""} ${cls(o, j)}" data-act="mspAns" data-j="${j}" ${Q.done ? "disabled" : ""}><span class="k">${String.fromCharCode(65 + j)}</span>${o.startsWith("img:") ? `<img class="mimg" data-mi="${esc(o.slice(4))}" alt="Photo ${String.fromCharCode(65 + j)}">` : `<span>${esc(o)}</span>`}</button>`).join("")}</div>
      ${multi && !Q.done ? `<div class="actions sticky"><button class="primary grow" data-act="mspValid" ${Q.sel.length ? "" : "disabled"}>Valider (${Q.sel.length})</button></div>` : ""}
      ${Q.done ? `<div class="mfb ${Q.good ? "ok" : "ko"}"><b>${Q.good ? "Bonne réponse !" : "Pas tout à fait."}</b> Réponse : ${q.a.map(x => x.startsWith("img:") ? `la photo en vert (${esc(capOf(x.slice(4)))})` : esc(x)).join(" ; ")}${q.expl ? `<p>${esc(q.expl)}</p>` : ""}<p class="small">📚 ${esc((M.SRC[q.src] || {}).t || "")}${M.SRC[q.src] && M.SRC[q.src].f ? ` · ${esc(M.SRC[q.src].f)}` : ""}${srcLinks(q.src)}</p>${cxBtn()}</div>
        <div class="actions sticky"><button class="primary grow" data-act="mspNext" id="nextBtn">${Q.pos + 1 < Q.ids.length ? "Suivante" : "Terminer"}</button></div>` : ""}</section>`;
  }
  function answerQ() {
    const p = P(Q.p), q = p.qcm.find(x => x.id === Q.ids[Q.pos]), sel = Q.sel.map(j => Q.opts[j]);
    const good = Q.good = q.a.length === sel.length && q.a.every(x => sel.includes(x)); Q.done = true;
    const id = qid(p, q), r = MSPP[id] || { n: 0, ok: 0 }; if (!r.n) r.f = good ? 1 : 0; r.n++; r.ok += good ? 1 : 0; r.r = good ? 1 : 0; r.t = Date.now(); MSPP[id] = r; save(K_MSP, MSPP);
    if (good) { Q.ok++; Q.xp += 10; } else Q.ko++;
    reward(good);
    render();
  }
  function reward(good) { sharedAdd(good); return; // progression partagée avec l'appli d'anatomie (core.js)
    const lv0 = level(xp()); const ev = good ? goodAnswer() : badAnswer(); const L = [];
    if (ev.pet) L.push(`🐾 Nouvel animal : ${ANIMAL_BY_ID[ev.pet].name} !`); if (ev.rate) L.push(`🐾 Un animal « raté » arrive : ${ANIMAL_BY_ID[ev.rate].name}`);
    if (ev.kid) L.push(`👶 Un nouvel enfant à la garderie : ${ANIMAL_BY_ID[ev.kid].name} !`); if (ev.kibble) L.push("🥣 +1 croquette"); if (ev.kib50) L.push("🥣 Bonus de croquettes !");
    if (ev.gift) L.push("🎁 Cadeau du jour gagné !"); if (ev.gear10) L.push("🎀 Un accessoire pour ton compagnon !");
    const g = syncLevel(); if (g.length) L.push("🎀 Nouvel accessoire de compagnon !"); const lv1 = level(xp()); if (lv1 > lv0) L.push(`⭐ Niveau ${lv1} atteint !`);
    if (Q) Q.won.push(...L); L.forEach(t => toast(esc(t), "ok"));
  }
  // ---------------- Cas cliniques ----------------
  function casList(p) {
    const grp = (o, t, h) => { const L = p.cas.filter(c => c.origine === o); return L.length ? `<section class="card"><h3>${t}</h3><p class="small">${h}</p>${L.map(c => `<a class="mpcard" href="#/msp/cas/${p.id}/${c.id}">${draw(pat(p, c.patient).attrs, "sm")}<span><b>${esc(c.titre)}</b> ${stBadge("c:" + c.id)}<span class="small">${c.etapes.length} étapes${MSPP["kib:" + c.id] ? " · ✔ déjà terminé" : ""}</span></span></a>`).join("")}</section>` : ""; };
    return `${back("#/msp/p/" + p.id, p.court)}${grp("cours", "📘 Cas de cours (tes comptes rendus MSP)", "Tirés directement de tes cours : les données sont celles du CR.")}${grp("invente", "🧪 Cas inventés (prudence)", "Construits uniquement à partir de tes supports, pour s'entraîner. Les propositions qui ne viennent pas de tes cours sont signalées.")}`;
  }
  // ---------------- Examen blanc ----------------
  // Durées et barèmes : Carte_MSP.md (fiches d'évaluation 2024-25 ; grille neuro /200 de 2026-27). Rien d'inventé : si la durée
  // n'est pas dans tes fichiers, c'est indiqué.
  const GRILLE = {
    neuro: { dur: 40, bareme: "Grille neuro 2026-27 /200 : anamnèse /20 · raisonnement + choix des bilans /40 · pratique des bilans /40 · objectifs /30 · mise en œuvre du traitement /40 · gestion du temps /20 · posture et communication /10." },
    otr: { dur: 45, bareme: "Fiche OTR 2024-25 : anamnèse /20 (5-10 min) · bilans /30 (15 min) · objectifs /15 (court, moyen, long terme) · 3 manœuvres pratiques dont 1 issue du bilan (15-20 min)." },
    respi: { dur: 35, bareme: "Fiche respi 2024-25 : anamnèse /10 (5 min) · bilans /35 (15 min) · objectifs /10 · traitement /35 (15 min). Durée totale non précisée dans tes fichiers : chrono réglé sur la somme des parties (35 min)." },
    geria: { dur: 45, bareme: "Fiche géria 2024-25 (45 min) : anamnèse /20 (5 min) · bilans /40 (20 min) · objectifs /15 · cohérence du traitement + pratique." },
    sport: { dur: 45, bareme: "Cellule sport (Papalia) : grille 2026-27 pas encore dans tes fichiers. Examen final : un cas riche en informations, repérer les drapeaux. Chrono réglé sur 45 min comme l'OTR (indicatif)." }
  };
  let EX = null; // { cell, p, c, t0, dur }
  const partOf = e => e.type === "anamnese" ? "Anamnèse" : e.type === "bilans" ? "Choix et ordre des bilans" : e.type === "choix" ? (/objectif/i.test(e.titre || "") ? "Objectifs" : /traitement|séance|exercice|plan|prise en charge/i.test(e.titre || "") ? "Traitement" : "Raisonnement clinique") : null;
  function scoreStep(e, pick) {
    if (e.type === "anamnese") { const must = e.items.filter(it => it.p === 1).length, got = pick.filter(i => e.items[i].p === 1).length, bad = pick.filter(i => e.items[i].p === 3).length;
      return Math.max(0, Math.min(1, (must ? got / must : 1) - 0.1 * bad)); }
    if (e.type === "bilans") { const okAll = e.items.filter(x => x.ok).length, chosen = pick.map(i => e.items[i]), okL = chosen.filter(x => x.ok).map(x => x.b), bad = chosen.length - okL.length;
      const inv = okL.filter((b, k) => k && e.ordre.indexOf(okL[k - 1]) > e.ordre.indexOf(b)).length;
      return Math.max(0, Math.min(1, (okAll ? okL.length / okAll : 1) - 0.1 * bad - 0.05 * inv)); }
    if (e.type === "choix") { const n = e.items.length, good = e.items.filter((it, i) => it.ok === pick.includes(i)).length; return n ? good / n : 1; }
    return null;
  }
  function allCases() {
    const tag = c => c.origine === "invente" ? `<span class="mtag inv">inventé</span>` : `<span class="mtag">cours</span>`;
    return `${back("#/msp", "MSP")}<section class="card"><h2>📋 Tous les cas cliniques</h2><p class="small">Liste complète, par cellule puis par pathologie. « cours » = tiré de tes comptes rendus, notes ou rapports ; « inventé » = construit à partir de tes supports pour s'entraîner.</p></section>
      ${M.CELLS.map(C => { const L = C.pathos.map(P).filter(p => p.cas.length); const n = L.reduce((t, p) => t + p.cas.length, 0); return !n ? "" : `<details class="card fold"><summary>${C.ico} ${esc(C.nom)} <span class="small">${n} cas</span></summary>
        ${L.map(p => `<p><b>${esc(p.court)}</b></p>${p.cas.map(c => `<a class="mrow" href="#/msp/cas/${p.id}/${c.id}">${tag(c)} ${esc(c.titre)} <span class="go">›</span></a>`).join("")}`).join("")}</details>`; }).join("")}`;
  }
  const mmss = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
  function examHome() {
    const cells = M.CELLS.filter(c => c.pathos.some(id => P(id).cas.length));
    return `${back("#/msp", "MSP")}<section class="card"><h2>🎓 Examen blanc</h2><p class="small">Un cas tiré au hasard dans la cellule choisie (cas de cours en priorité), avec chronomètre. À la fin : un score par partie de la grille et le corrigé. Pas de retour en arrière, comme devant le jury.</p></section>
      ${cells.map(c => { const n = c.pathos.reduce((t, id) => t + P(id).cas.length, 0), g = GRILLE[c.id] || {}; return `<section class="card"><h3>${c.ico} ${esc(c.nom)}</h3><p class="small">${n} cas · ⏱ ${g.dur || 45} min</p>${g.bareme ? `<p class="small">${esc(g.bareme)}</p>` : ""}<div class="actions"><button class="primary" data-act="mspExGo" data-c="${c.id}" data-o="cours">Cas de cours</button><button data-act="mspExGo" data-c="${c.id}" data-o="all">Tous les cas (dont inventés)</button></div></section>`; }).join("")}`;
  }
  function examGo(cell, o) {
    const C = M.CELLS.find(c => c.id === cell); if (!C) return;
    let L = C.pathos.flatMap(id => P(id).cas.map(c => [id, c])).filter(([, c]) => c.etapes.some(e => e.type !== "lecture"));
    if (o === "cours" && L.some(([, c]) => c.origine === "cours")) L = L.filter(([, c]) => c.origine === "cours");
    if (!L.length) return toast("Aucun cas dans cette cellule pour le moment.");
    const [pid, c] = L[Math.floor(Math.random() * L.length)];
    EX = { cell, p: pid, c: c.id, t0: Date.now(), dur: (GRILLE[cell] || {}).dur || 45 };
    CAS = { id: c.id, step: 0, pick: [], done: false, sc: [] };
    location.hash = `#/msp/cas/${pid}/${c.id}`; render();
  }
  function examResult(c) {
    const by = {}; c.etapes.forEach((e, i) => { const k = partOf(e), s = (CAS.sc || [])[i]; if (k && s != null) (by[k] ||= []).push(s); });
    const used = (Date.now() - EX.t0) / 1000, g = GRILLE[EX.cell] || {};
    const rows = Object.entries(by).map(([k, L]) => { const v = Math.round(L.reduce((a, b) => a + b, 0) / L.length * 100); return `<tr><td>${esc(k)}</td><td><b>${v} %</b></td></tr>`; }).join("");
    return `<section class="card bilan"><h2>Résultat de l'examen blanc</h2><p>⏱ Temps utilisé : <b>${mmss(used)}</b> sur ${EX.dur} min ${used > EX.dur * 60 ? `<span class="warn">(dépassé : la gestion du temps est notée)</span>` : "✔"}</p>
      <table class="mt"><tr><th>Partie</th><th>Score</th></tr>${rows}</table>
      <p class="small">Score indicatif calculé par l'appli (questions importantes trouvées, bilans utiles dans le bon ordre, affirmations justes). La pratique des bilans, la mise en œuvre du traitement, la posture et la communication sont jugées par le jury : entraîne-les à voix haute.</p>${g.bareme ? `<p class="small">${esc(g.bareme)}</p>` : ""}</section>`;
  }
  function casView(p, c) {
    if (!CAS || CAS.id !== c.id) CAS = { id: c.id, step: 0, pick: [], done: false, sc: [] };
    if (EX && EX.c !== c.id) EX = null; seenM("c:" + c.id);
    const e = c.etapes[CAS.step], last = CAS.step >= c.etapes.length;
    const timer = EX ? (() => { const left = EX.dur * 60 - (Date.now() - EX.t0) / 1000; return `<p class="${left < 0 ? "warn" : ""}">🎓 Examen blanc · ⏱ <b id="mexT" data-end="${EX.t0 + EX.dur * 60000}">${left < 0 ? "-" : ""}${mmss(Math.abs(left))}</b> restantes</p>`; })() : "";
    const head = `${back("#/msp/p/" + p.id + "/cas", "Cas cliniques")}<section class="card"><div class="mph">${draw(pat(p, c.patient).attrs)}<div><h2>${esc(c.titre)}</h2><p>${esc(c.fiche)}</p>${timer}<p class="small">${c.origine === "invente" ? "🧪 Cas inventé (prudence)" : "📘 Cas de cours"} · étape ${Math.min(CAS.step + 1, c.etapes.length)}/${c.etapes.length}</p></div></div></section>`;
    if (last) { const res = EX ? examResult(c) : ""; if (EX) EX.fini = true;
      // une croquette par patient MSP (la première fois qu'on termine son cas) ; le cas passe « appris »
      let kib = CAS.kib || ""; if (!MSPP["kib:" + c.id]) { MSPP["kib:" + c.id] = 1; if (stM("c:" + c.id) < 2) MSPP["st:c:" + c.id] = 2; save(K_MSP, MSPP); kib = CAS.kib = `<p class="big">🥣 +1 croquette t'attend dans ton appli d'anat pour ce patient !</p>`; }
      return head + res + `<section class="card"><h2>Cas terminé 🎉</h2>${kib}${stPick("c:" + c.id, "Ce cas : tu le maîtrises ?")}${srcList(c.src)}<div class="actions"><button data-act="mspCasReset">Recommencer</button>${EX ? `<button class="primary" data-act="mspExGo" data-c="${EX.cell}" data-o="cours">Nouvel examen blanc</button>` : ""}<a class="btn primary" href="#/msp/p/${p.id}/cas">Autres cas</a></div></section>`; }
    const nextBtn = `<div class="actions sticky"><button class="primary grow" data-act="mspCasNext">Étape suivante ›</button></div>`;
    if (e.type === "lecture") return head + `<section class="card"><h3>${esc(e.titre)}</h3><div class="mtxt">${e.html}</div>${nextBtn}</section>`;
    if (e.type === "anamnese") {
      const done = CAS.done, order = CAS.pick;
      const body = !done ? `<p class="small">${esc(e.consigne)}</p><div class="mlist">${e.items.map((it, i) => { const k = order.indexOf(i); return `<button class="opt ${k >= 0 ? "sel" : ""}" data-act="mspPick" data-i="${i}"><span class="k">${k >= 0 ? k + 1 : "·"}</span><span>${esc(it.q)}</span></button>`; }).join("")}</div>
        <div class="actions sticky"><button class="primary grow" data-act="mspCasCheck" ${order.length ? "" : "disabled"}>Poser ces ${order.length} questions</button></div>`
        : (() => { const must = e.items.map((it, i) => [it, i]).filter(([it]) => it.p === 1), missed = must.filter(([, i]) => !order.includes(i)), bad = order.filter(i => e.items[i].p === 3);
          return `<div class="mlist">${order.map((i, k) => { const it = e.items[i]; return `<div class="mans ${it.p === 3 ? "ko" : "ok"}"><b>${k + 1}. ${esc(it.q)}</b><br>${esc(it.r)}${it.p === 3 ? `<br><span class="small">⚠ Question inutile ici.</span>` : ""}</div>`; }).join("")}</div>
            <p class="${missed.length ? "warn" : ""}">${missed.length ? `Questions importantes oubliées : ${missed.map(([it]) => esc(it.q)).join(" · ")}` : "✔ Aucune question importante oubliée."}</p>${bad.length ? `<p class="warn">${bad.length} question(s) inutile(s).</p>` : ""}
            <details class="msrc"><summary>Réponses aux questions non posées</summary><ul>${e.items.map((it, i) => order.includes(i) ? "" : `<li><b>${esc(it.q)}</b> ${esc(it.r)}</li>`).join("")}</ul></details>${nextBtn}`; })();
      return head + `<section class="card"><h3>${esc(e.titre)}</h3>${body}</section>`;
    }
    if (e.type === "bilans") {
      const done = CAS.done, order = CAS.pick;
      if (!done) return head + `<section class="card"><h3>${esc(e.titre)}</h3><p class="small">${esc(e.consigne)}</p><div class="mlist">${e.items.map((it, i) => { const k = order.indexOf(i); return `<button class="opt ${k >= 0 ? "sel" : ""}" data-act="mspPick" data-i="${i}"><span class="k">${k >= 0 ? k + 1 : "·"}</span><span>${esc(it.b)}</span></button>`; }).join("")}</div><div class="actions sticky"><button class="primary grow" data-act="mspCasCheck" ${order.length ? "" : "disabled"}>Réaliser ces bilans</button></div></section>`;
      const ref = e.ordre, chosen = order.map(i => e.items[i]), okList = chosen.filter(x => x.ok).map(x => x.b), inv = okList.filter((b, k) => k && ref.indexOf(okList[k - 1]) > ref.indexOf(b)).length, missed = e.items.filter(x => x.ok && !okList.includes(x.b));
      return head + `<section class="card"><h3>${esc(e.titre)} : résultats</h3>${chosen.map(it => `<div class="mans ${it.ok ? "ok" : "ko"}"><b>${esc(it.b)}</b><br>${esc(it.r)}${it.tests ? `<div class="actions">${it.tests.map(t => `<a class="btn sm" href="#/msp/test/${t}">🧪 ${esc(M.TESTS[t].nom)}</a>`).join("")}</div>` : ""}</div>`).join("")}
        <p class="${inv ? "warn" : ""}">${inv ? `Ordre : ${inv} inversion(s) par rapport à l'ordre conseillé.` : "✔ Ordre logique."}</p><p class="small">Ordre conseillé : ${ref.map(esc).join(" → ")}</p>
        ${missed.length ? `<p class="warn">Bilans oubliés : ${missed.map(x => esc(x.b)).join(", ")}</p>` : ""}${nextBtn}</section>`;
    }
    if (e.type === "choix") {
      const done = CAS.done;
      return head + `<section class="card"><h3>${esc(e.titre)}</h3><p class="small">${esc(e.consigne)}</p><div class="mlist">${e.items.map((it, i) => { const on = CAS.pick.includes(i); const c2 = !done ? (on ? "sel" : "") : it.ok ? (on ? "good" : "miss") : on ? "bad" : ""; return `<button class="opt multi ${c2}" data-act="mspPick" data-i="${i}" ${done ? "disabled" : ""}><span class="k">${on ? "✔" : ""}</span><span>${esc(it.t)}${done && it.why ? `<br><span class="small">${esc(it.why)}</span>` : ""}</span></button>`; }).join("")}</div>
        ${!done ? `<div class="actions sticky"><button class="primary grow" data-act="mspCasCheck">Valider</button></div>` : `<p class="small">Vert = juste et choisi · bordure verte = juste mais oublié · rouge = à éviter. 📚 ${esc((M.SRC[e.src] || {}).t || "")}</p>${nextBtn}`}</section>`;
    }
    return head;
  }
  // ---------------- Tests ----------------
  function testsList() { const by = {}; for (const [k, t] of Object.entries(M.TESTS)) (by[t.cat] ||= []).push([k, t]);
    return `${back("#/msp", "MSP")}<section class="card"><h2>🧪 Tests et échelles</h2><p class="small">🎨 = test dessiné au cabinet du kiné (plusieurs vues, résultats possibles, « Que conclus-tu ? »). Pour chaque test : but, déroulement, cotation, quand il est positif, ce qu'il évalue, et un lien de recherche vidéo.</p></section>${Object.entries(by).map(([c, L]) => `<section class="card"><h3>${esc(c)}</h3>${L.map(([k, t]) => `<a class="mrow" href="#/msp/test/${k}">${window.KINE_MSP && KINE_MSP(k) ? "🎨 " : ""}${esc(t.nom)} <span class="go">›</span></a>`).join("")}</section>`).join("")}`; }
  function testView(k) { const t = M.TESTS[k]; if (!t) return `<div class="card">Test inconnu.</div>`;
    const pics = [...(t.img || []).map(k => mimg(k, "📷 " + capOf(k))), ...(t.ctx || []).map(k => mimg(k, "📑 Contexte : " + capOf(k)))];
    return `${back("#/msp/tests", "Tests")}${cabinet(k)}<section class="card">${window.KINE_MSP && KINE_MSP(k) ? "<h3>📋 La fiche du test</h3>" : `<h2>${esc(t.nom)}</h2>`}${pics.length ? `<div class="mslides">${pics.join("")}</div>` : ""}<p><b>But</b> : ${esc(t.but)}</p><p><b>Déroulement</b> : ${esc(t.deroul)}</p><p><b>Cotation</b> : ${esc(t.cot)}</p><p><b>Positif / interprétation</b> : ${esc(t.positif)}</p><p><b>Ce qu'il évalue</b> : ${esc(t.diag)}</p>${t.se || t.sp ? `<p class="tip"><b>Sensibilité</b> : ${esc(t.se || "n.c.")} · <b>Spécificité</b> : ${esc(t.sp || "n.c.")}</p>` : ""}<p><b>Inclure / exclure</b> : ${esc(t.incl)}</p>
      ${(() => { const dv = window.KINE_VIDEO_MSP && KINE_VIDEO_MSP(k); return dv ? `<p><a href="${dv}" target="_blank" rel="noopener">▶ Voir la vidéo du test (Physiotutors)</a> <span class="small">· <a href="${t.video}" target="_blank" rel="noopener">autres vidéos</a></span></p>` : `<p><a href="${t.video}" target="_blank" rel="noopener">▶ Rechercher la vidéo (YouTube, Physiotutors…)</a> <span class="small">· lien de recherche : choisis une vidéo d'une source fiable (Physiotutors, FullPhysio).</span></p>`; })()}${srcList(t.src)}
      <div class="actions"><button class="primary" data-act="mspTestQ" data-t="${k}">✅ Me tester sur ce test</button><a class="btn" href="#/msp/cx/t/${k}">📖 Ce que disent tes cours</a></div></section>`; }
  // ---------- Cabinet du kiné : schémas du test (plusieurs vues), résultats possibles, « Que conclus-tu ? » (cabinet-kine.js) ----------
  const KQ = {};
  function cabinet(k) {
    const S = window.KINE_MSP && KINE_MSP(k); if (!S) return "";
    const st = KQ[k] || { sel: [], done: false }, fig = ([svg, cap]) => `<figure class="kfig">${svg}<figcaption>${esc(cap)}</figcaption></figure>`;
    return `<section class="card kcab"><h2>${esc(M.TESTS[k].nom)}</h2><h3>🎨 Au cabinet : comment on le fait</h3><div class="kgrid">${S.views.map(fig).join("")}</div>
      ${S.res && S.res.length ? `<h3>🔍 Ce que tu peux observer</h3><div class="kgrid">${S.res.map(([l, svg]) => fig([svg, "Résultat " + l])).join("")}</div>` : ""}
      ${S.q ? `<h3>🤔 ${esc(S.q.t)}</h3><p class="small">Plusieurs réponses possibles : coche, puis vérifie.</p><div class="kq">${S.q.o.map((o, j) => { const on = st.sel.includes(j), ok = S.q.ok.includes(j); return `<button class="kopt ${on ? "on" : ""} ${st.done ? (ok ? "good" : on ? "bad" : "") : ""}" data-act="kSel" data-t="${k}" data-j="${j}">${st.done ? (ok ? "✅ " : on ? "❌ " : "") : on ? "☑️ " : "⬜ "}${esc(o)}</button>`; }).join("")}</div>
        <div class="actions">${st.done ? `<button class="sm" data-act="kReset" data-t="${k}">Recommencer</button>` : `<button class="primary" data-act="kOk" data-t="${k}" ${st.sel.length ? "" : "disabled"}>Vérifier</button>`}</div>` : ""}
      ${S.tip ? `<p class="ktip">💡 ${esc(S.tip)}</p>` : ""}<p class="small">Dessins faits d'après tes cours ; la fiche complète et ses sources sont juste en dessous.</p></section>`;
  }
  // QCM automatique sur un test : déroulement, positivité, ce qu'il évalue
  function testQuiz(k) { const t = M.TESTS[k], others = Object.entries(M.TESTS).filter(([x]) => x !== k);
    const pick = f => shuffle2(others.map(([, o]) => o[f]).filter(v => v && v !== t[f] && v !== "—")).slice(0, 3);
    const qs = [{ id: "nom", part: "test", q: `Quel test répond à ce but : « ${t.but} » ?`, a: [t.nom], d: shuffle2(others.map(([, o]) => o.nom)).slice(0, 3), src: t.src[0] },
      { id: "deroul", part: "test", q: `${t.nom} : comment se déroule-t-il ?`, a: [t.deroul], d: t.faux, src: t.src[0] },
      ...(t.positif && t.positif !== "—" ? [{ id: "pos", part: "test", q: `${t.nom} : quand est-il positif / comment l'interpréter ?`, a: [t.positif], d: pick("positif"), src: t.src[0] }] : []),
      { id: "diag", part: "test", q: `${t.nom} : qu'évalue-t-il ?`, a: [t.diag], d: pick("diag"), src: t.src[0] }];
    const withImg = others.filter(([, o]) => o.img && o.img[0] && o.img[0] !== (t.img || [])[0]);
    if (t.img && t.img[0] && withImg.length >= 3) qs.splice(1, 0, { id: "img", part: "test", q: `Quelle photo montre le test « ${t.nom} » ?`, a: ["img:" + t.img[0]], d: shuffle2(withImg).slice(0, 3).map(([, o]) => "img:" + o.img[0]), src: t.src[0] });
    if (t.se || t.sp) qs.push({ id: "sesp", part: "test", q: `${t.nom} : sensibilité et spécificité rapportées ?`, a: [`Se ${t.se || "n.c."} · Sp ${t.sp || "n.c."}`], d: shuffle2(others.filter(([, o]) => (o.se || o.sp) && (o.se !== t.se || o.sp !== t.sp)).map(([, o]) => `Se ${o.se || "n.c."} · Sp ${o.sp || "n.c."}`)).filter((v, i, L) => L.indexOf(v) === i).slice(0, 3), src: t.src[0] });
    const p = { id: "test-" + k, court: t.nom, pro: [{ id: "test", titre: "Test" }], qcm: qs };
    M.PATHOS[p.id] = p; startQ(p, "", "all", "#/msp/test/" + k); }
  // ---------------- Patients ----------------
  function patients() { const L = Object.values(M.PATHOS).filter(p => p.patients).flatMap(p => p.patients.map(x => [p, x]));
    return `${back("#/msp", "MSP")}<section class="card"><h2>🧍 Catalogue des patients</h2><p class="small">${L.length} patient(s) dessiné(s). Chaque dessin reprend les signes du cas ; touche un patient pour voir sa légende et ses cas.</p><div class="mpats">${L.map(([p, x]) => `<a href="#/msp/patient/${p.id}/${x.id}">${draw(x.attrs, "sm")}<span class="small">${esc(x.nom)}</span></a>`).join("")}</div></section>
      <section class="card"><h3>Code couleur de la douleur</h3><ul class="mleg">${Object.values(DR.PAIN).map(d => `<li><span class="pdot" style="background:${d.c}"></span>${esc(d.label)}</li>`).join("")}</ul></section>`; }
  function patientView(p, x) { const cas = p.cas.filter(c => c.patient === x.id);
    return `${back("#/msp/patients", "Catalogue")}<section class="card"><div class="mph">${draw(x.attrs, "lg")}<div><h2>${esc(x.nom)}</h2><p>${esc(x.desc)}</p><p class="small">${x.origine === "invente" ? "🧪 Illustration (pas un cas réel)" : "📘 Cas de cours"} · ${esc((M.SRC[x.src] || {}).t || "")}</p></div></div>
      <h3>Ce que montre le dessin</h3><ul class="mleg">${DR.legend(x.attrs).map(l => `<li>${l}</li>`).join("")}</ul>
      ${cas.map(c => `<a class="btn primary" href="#/msp/cas/${p.id}/${c.id}">🩺 Simuler le cas : ${esc(c.titre)}</a>`).join(" ")}
      <div class="actions"><button data-act="mspAtCopy" data-p="${p.id}" data-x="${x.id}">🎨 Modifier dans l'atelier</button></div></section>`; }
  function atelier() {
    const grp = {}; DR.ATTRS.forEach(a => (grp[a.g] ||= []).push(a)); const Z = Object.keys(DR.Z), zl = z => DR.ZLABEL[z];
    const ctl = a => { const v = AT[a.k];
      if (a.t === "bool") return `<label class="mck"><input type="checkbox" data-mat="${a.k}" ${v ? "checked" : ""}> ${esc(a.label)}</label>`;
      if (a.t === "choix") return `<label class="msel">${esc(a.label)} <select data-mat="${a.k}"><option value="">—</option>${Object.entries(a.opts).map(([k, l]) => `<option value="${k}" ${v === k ? "selected" : ""}>${esc(l)}</option>`).join("")}</select></label>`;
      if (a.t === "zones") return `<label class="msel">${esc(a.label)} <select data-mat="${a.k}" data-add="1"><option value="">+ ajouter une zone</option>${Z.map(z => `<option value="${z}">${esc(zl(z))}</option>`).join("")}</select></label>${(v || []).map((z, i) => `<button class="sm" data-act="mspAtDel" data-k="${a.k}" data-i="${i}">✕ ${esc(zl(z))}</button>`).join(" ")}`;
      if (a.t === "cicatrices") return `<div class="msel">${esc(a.label)} <select id="mscZ">${Z.map(z => `<option value="${z}">${esc(zl(z))}</option>`).join("")}</select><label class="mck"><input type="checkbox" id="mscR"> récente (pansement)</label><label class="mck"><input type="checkbox" id="mscH"> horizontale</label><button class="sm" data-act="mspAtScar">+ Ajouter</button></div>${(v || []).map((c, i) => `<button class="sm" data-act="mspAtDel" data-k="cicatrices" data-i="${i}">✕ ${esc(zl(c.zone))}${c.recent ? " (récente)" : ""}</button>`).join(" ")}`;
      if (a.t === "douleurs") return `<div class="msel">${esc(a.label)} <select id="mpdZ">${Z.map(z => `<option value="${z}">${esc(zl(z))}</option>`).join("")}</select><select id="mpdT">${Object.entries(DR.PAIN).map(([k, d]) => `<option value="${k}">${esc(k)}</option>`).join("")}</select><button class="sm" data-act="mspAtPain">+ Ajouter</button></div>${(v || []).map((d, i) => `<button class="sm" data-act="mspAtDel" data-k="douleurs" data-i="${i}"><span class="pdot" style="background:${DR.PAIN[d.type].c}"></span>✕ ${esc(zl(d.zone))}</button>`).join(" ")}`;
      return ""; };
    return `${back("#/msp", "MSP")}<section class="card"><h2>🎨 Atelier : dessiner un patient</h2><p class="small">Coche les signes de ton patient : le dessin se met à jour. Le patient est vu de face : son côté droit est à gauche de l'écran.</p>
      <div class="matel"><div class="mstick">${draw(AT, "lg")}<ul class="mleg">${DR.legend(AT).map(l => `<li>${l}</li>`).join("")}</ul><button class="sm" data-act="mspAtReset">Tout effacer</button></div>
      <div>${Object.entries(grp).map(([g, L]) => `<details class="fold sub" open><summary>${esc(g)}</summary>${L.map(a => `<div class="mctl">${ctl(a)}${a.help ? `<span class="small">${esc(a.help)}</span>` : ""}</div>`).join("")}</details>`).join("")}</div></div></section>`;
  }
  // ---------------- Images des cours (chargées à la demande : msp-img-<deck>.js) ----------------
  const mimg = (k, cap) => `<figure class="mfig"><img class="mimg" data-mi="${esc(k)}" alt="${esc(cap || k)}"><figcaption>${esc(cap || "")}</figcaption></figure>`;
  const deckName = { cools: "Cours Papalia (épaule)", kobus: "Pack Kobus", kalt: "Cours Kaltenborn", genou: "Cas cliniques genou", tourne: "Tourné 2019", forestier: "Forestier 2015", hanmk: "Cours Papalia (hanche MK1)", sijmk: "Cours Papalia (SIJ MK1)" };
  const capOf = k => { const [d, p] = k.split("-"); return `${deckName[d] || d}, p. ${p}`; };
  function hydrate() {
    const els = [...document.querySelectorAll("img.mimg[data-mi]:not([src])")]; if (!els.length) return;
    const decks = [...new Set(els.map(e => e.dataset.mi.split("-")[0]))];
    decks.forEach(d => loadPack("msp-img-" + d).then(() => els.filter(e => e.dataset.mi.startsWith(d + "-")).forEach(e => { const s = (window.MSPIMG || {})[e.dataset.mi]; if (s) e.src = s; })).catch(() => {}));
  }
  document.addEventListener("click", e => { const i = e.target.closest("img.mimg"); if (!i || !i.src || e.target.closest("button")) return; modal(`<img src="${i.src}" style="width:100%;border-radius:12px"><div class="actions center"><button data-act="closeM">Fermer</button></div>`); });

  // ---------------- Mes cours (dossier cours/ : documents de la bibliothèque consultables) ----------------
  const CELLDIR = { neuro: ["02_NEURO"], respi: ["03_RESPI"], otr: ["04_OTR (ortho - rachis - membres)"], sport: ["05_SPORT"], geria: ["06_GERIATRIE"], transv: ["01_EXAMEN - fonctionnement, grilles, planning", "07_TRANSVERSAL - bilans, tests et echelles"] };
  const nrm = s => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").trim().replace(/\.(pdf|docx|pptx|odt|jpe?g|png|pages)$/, "").replace(/[^a-z0-9]+/g, " ").trim();
  const needCours = () => { if (window.MSPCOURS) return false; loadPack("cours/index").then(render).catch(() => { window.MSPCOURS = { docs: {}, byName: {}, absent: true }; render(); }); return true; };
  const wait = t => `<section class="card"><p>⏳ ${esc(t)}</p></section>`;
  // Une source (M.SRC) → les documents correspondants (par nom de fichier, en préférant le bon dossier de cellule)
  function docsOfSrc(k) {
    const s = M.SRC[k]; if (!s || !s.f) return [];
    const segs = s.f.split("›").map(x => x.trim()), base = nrm(segs[segs.length - 1]);
    let L = MSPCOURS.byName[base] || [];
    if (!L.length) { // nom approché : le fichier commence ou contient le nom cité
      const keys = Object.keys(MSPCOURS.byName).filter(n => base.length > 5 && (n.startsWith(base) || base.startsWith(n) && n.length > 8));
      L = keys.flatMap(n => MSPCOURS.byName[n]);
    }
    const top = (segs[1] || "").slice(0, 2);
    const pref = L.filter(id => MSPCOURS.docs[id].c.startsWith(top));
    return pref.length ? pref : L;
  }
  function detail(p) {
    if (needCours()) return back("#/msp/p/" + p.id, p.court) + wait("Chargement du catalogue de tes cours…");
    if (MSPCOURS.absent) return back("#/msp/p/" + p.id, p.court) + `<section class="card"><p class="warn">Le dossier « cours » (cours/pack-XX.bin et cours/pack-index.js) n'est pas en ligne à côté de l'appli : vérifie qu'il a bien été envoyé sur GitHub.</p></section>`;
    const keys = [...new Set([...p.pro.flatMap(s => s.src || []), ...p.qcm.map(q => q.src), ...p.cas.flatMap(c => [].concat(c.src || [])), ...p.patients.map(x => x.src)].filter(Boolean))];
    const seen = new Set(), rows = [];
    for (const k of keys) for (const id of docsOfSrc(k)) if (!seen.has(id)) { seen.add(id); rows.push([k, id]); }
    const notFound = keys.filter(k => M.SRC[k] && M.SRC[k].f && !docsOfSrc(k).length);
    const by = {}; rows.forEach(([k, id]) => (by[(M.SRC[k] || {}).k || "Autres"] ||= []).push(id));
    const dirs = CELLDIR[p.cell] || [], autres = Object.entries(MSPCOURS.docs).filter(([id, d]) => dirs.includes(d.c) && !seen.has(id));
    const item = id => { const d = MSPCOURS.docs[id]; return `<a class="mrow" href="#/msp/doc/${id}">${d.type === "pdf" ? "📄" : "📝"} ${esc(d.t)} <span class="small">${d.type === "pdf" ? d.n + " p." : ""}</span><span class="go">›</span></a>`; };
    return `${back("#/msp/p/" + p.id, p.court)}<section class="card"><h2>📚 ${esc(p.court)} : en détail</h2><p class="small">Tous les documents de tes cours utilisés pour cette fiche, consultables page par page (photos, schémas, tableaux compris). Utilise aussi la 🔎 recherche dans tous tes cours.</p><div class="actions"><a class="btn" href="#/msp/cherche">🔎 Rechercher dans mes cours</a></div></section>
      ${Object.entries(by).map(([k, L]) => `<section class="card"><h3>${esc(k)}</h3>${L.map(item).join("")}</section>`).join("")}
      ${notFound.length ? `<section class="card"><p class="small">Sources citées sans document retrouvé dans le dossier « cours » : ${notFound.map(k => esc(M.SRC[k].t)).join(" · ")}</p></section>` : ""}
      ${autres.length ? `<details class="card fold"><summary>Autres documents de la cellule (${autres.length})</summary>${autres.sort((a, b) => a[1].f.localeCompare(b[1].f)).map(([id]) => item(id)).join("")}</details>` : ""}`;
  }
  function docView(id, page) {
    if (needCours()) return wait("Chargement…");
    const d = MSPCOURS.docs[id]; if (!d) return `<div class="card">Document introuvable.</div>`;
    const head = `<a class="mback" href="javascript:history.back()">‹ Retour</a><section class="card"><h2>${esc(d.t)}</h2><p class="small">📁 Bibliothèque MSP › ${esc(d.f.split("/").join(" › "))}</p></section>`;
    if (d.type === "pdf") {
      if (page) setTimeout(() => { const el = document.getElementById("pg" + page); if (el) el.scrollIntoView(); }, 80);
      return head + `<section class="card mdoc">${Array.from({ length: d.n }, (_, i) => `<figure class="mfig" id="pg${i + 1}"><img loading="lazy" src="cours/${id}/p${String(i + 1).padStart(3, "0")}.webp" onerror="if(!this.dataset.j){this.dataset.j=1;this.src=this.src.replace('.webp','.jpg')}" alt="Page ${i + 1}"><figcaption>Page ${i + 1} / ${d.n}</figcaption></figure>`).join("")}</section>`;
    }
    const H = (window.MSPDOCHTML || {})[id];
    if (H === undefined) { loadPack(`cours/${id}/doc`).then(render).catch(() => { (window.MSPDOCHTML ||= {})[id] = "<p class='warn'>Document introuvable.</p>"; render(); }); return head + wait("Chargement du document…"); }
    return head + `<section class="card mdoc mtxt">${H}</section>`;
  }
  function coursHome() {
    if (needCours()) return back("#/msp", "MSP") + wait("Chargement du catalogue de tes cours…");
    const tree = {}; for (const [id, d] of Object.entries(MSPCOURS.docs)) { const s = d.f.split("/"); const sub = s.length > 2 ? s[1] : "(racine)"; ((tree[d.c] ||= {})[sub] ||= []).push(id); }
    return `${back("#/msp", "MSP")}<section class="card"><h2>📚 Mes cours</h2><p class="small">${Object.keys(MSPCOURS.docs).length} documents de ta bibliothèque, consultables dans l'appli.</p><div class="actions"><a class="btn primary" href="#/msp/cherche">🔎 Rechercher dans tous mes cours</a></div></section>
      ${Object.keys(tree).sort().map(c => `<details class="card fold"><summary>📁 ${esc(c)}</summary>${Object.keys(tree[c]).sort().map(s => `<details class="fold sub"><summary>${esc(s)} <span class="small">(${tree[c][s].length})</span></summary>${tree[c][s].sort((a, b) => MSPCOURS.docs[a].f.localeCompare(MSPCOURS.docs[b].f)).map(id => { const d = MSPCOURS.docs[id]; return `<a class="mrow" href="#/msp/doc/${id}">${d.type === "pdf" ? "📄" : "📝"} ${esc(d.f.split("/").slice(2).join(" › ") || d.t)}<span class="go">›</span></a>`; }).join("")}</details>`).join("")}</details>`).join("")}`;
  }
  let FIND = { q: "", res: null, loading: false };
  function chercheView() {
    if (needCours()) return wait("Chargement…");
    const n = window.MSPSEARCHN, all = window.MSPSEARCH;
    const form = `<section class="card"><h2>🔎 Rechercher dans mes cours</h2><p class="small">Cherche un mot ou une expression dans le texte de TOUS tes documents (le texte des scans n'est pas lisible : ils n'apparaissent pas ici). Plusieurs mots = tous présents dans la même page.</p>
      <div class="actions"><input id="mspq" type="search" value="${esc(FIND.q)}" placeholder="ex. Uhthoff, Lachman, drainage autogène…" style="flex:1;min-width:0"><button class="primary" data-act="mspFind">Chercher</button></div></section>`;
    if (FIND.loading) return back("#/msp/cours", "Mes cours") + form + wait("Chargement de l'index de recherche (une seule fois)…");
    if (!FIND.res) return back("#/msp/cours", "Mes cours") + form;
    const words = nrm(FIND.q).split(" ").filter(Boolean);
    const snip = t => { const i = nrm(t.slice(0, 20000)).indexOf(words[0]); const a = Math.max(0, i - 120); let s = esc(t.slice(a, a + 320)); return (a ? "…" : "") + s + "…"; };
    return back("#/msp/cours", "Mes cours") + form + `<section class="card"><p class="small">${FIND.res.length} page(s) trouvée(s)${FIND.res.length > 150 ? " (150 premières affichées)" : ""}.</p>${FIND.res.slice(0, 150).map(([id, pg, t]) => { const d = MSPCOURS.docs[id] || { t: id, f: "" }; return `<a class="mrow" href="#/msp/doc/${id}${pg ? "/" + pg : ""}"><span><b>${esc(d.t)}</b>${pg ? ` · p. ${pg}` : ""}<br><span class="small">${esc(d.f.split("/").slice(0, 2).join(" › "))}</span><br><span class="small">${snip(t)}</span></span><span class="go">›</span></a>`; }).join("")}</section>`;
  }
  function runFind(q) {
    FIND.q = q.trim(); if (!FIND.q) return;
    const go = () => { const words = nrm(FIND.q).split(" ").filter(Boolean);
      FIND.res = (window.MSPSEARCH || []).filter(r => { if (!r._n) r._n = nrm(r[2]); return words.every(w => r._n.includes(w)); }); FIND.loading = false; render(); };
    if (window.MSPSEARCH && window.MSPSEARCH._ok) return go();
    FIND.loading = true; render();
    loadPack("cours/recherche-n").then(() => Promise.all(Array.from({ length: window.MSPSEARCHN || 0 }, (_, i) => loadPack(`cours/recherche-${String(i).padStart(2, "0")}`)))).then(() => { (window.MSPSEARCH ||= [])._ok = true; go(); }).catch(() => { FIND.loading = false; FIND.res = []; render(); });
  }

  // ---------------- 📖 Ce que disent tes cours : les phrases de TOUS tes documents (texte des pages) ----------------
  // Par pathologie, par test et sous chaque QCM. Utilise l'index de recherche (cours/recherche-XX.js), chargé une seule fois.
  const CX = { st: 0 };
  function cxNeed(after) {
    if (window.MSPSEARCH && window.MSPSEARCH._ok && window.MSPCOURS) return false;
    if (CX.st !== 1) { CX.st = 1;
      Promise.all([window.MSPCOURS ? 0 : loadPack("cours/index").catch(() => { window.MSPCOURS = { docs: {}, byName: {}, absent: true }; }),
        window.MSPSEARCH && window.MSPSEARCH._ok ? 0 : loadPack("cours/recherche-n").then(() => Promise.all(Array.from({ length: window.MSPSEARCHN || 0 }, (_, i) => loadPack(`cours/recherche-${String(i).padStart(2, "0")}`)))).then(() => { (window.MSPSEARCH ||= [])._ok = true; })])
        .then(() => { CX.st = 2; (after || render)(); }).catch(() => { CX.st = 3; (after || render)(); }); }
    return true;
  }
  const CX_STOP = new Set("avec dans pour par sur sous les des une est sont plus moins entre comme cette ces aux elle ils elles leur leurs qui que quoi dont ainsi alors donc mais car tout tous toute toutes fait faire etre avoir peut peuvent non pas chez lors apres avant pendant selon vers quel quelle quels quelles comment pourquoi quand faut doit ont ete etait cela ceci celui celle partir lorsque tres bien aussi meme autre autres patient patients type types cas niveau phase lors fois deux trois quoi".split(" "));
  const cxKw = s => { const acr = new Set((String(s).match(/\b[A-Z][A-Z0-9]{1,6}\b/g) || []).map(x => nrm(x))); return [...new Set(nrm(s).split(" ").filter(w => (w.length >= 4 || acr.has(w)) && !CX_STOP.has(w)))]; };
  const cxHas = (n, w) => (" " + n + " ").includes(" " + w + " ");
  const cxDec = t => String(t).replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&nbsp;/g, " ").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
  const cxSplit = t => cxDec(t).split(/(?<=[.!?;:])\s+|\s+(?=[•▪►➢✓●○■□–]\s?)/).map(s => s.trim()).filter(s => s.length > 12);
  const cxEsc = (s, words) => { let h = esc(s.length > 480 ? s.slice(0, 480) + "…" : s); for (const w of words) { if (w.length < 3) continue; const rx = new RegExp("(" + w.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/[aeiouc]/g, c => ({ a: "[aàâä]", e: "[eéèêë]", i: "[iîï]", o: "[oôö]", u: "[uùûü]", c: "[cç]" })[c]) + ")", "gi"); h = h.replace(rx, "<mark>$1</mark>"); } return h; };
  // test : { page(n) -> bool, sent(n) -> score (0 = non) } ; pref : documents à montrer en premier
  function cxFind(test, pref, max) {
    const out = [], seen = new Set();
    for (const r of window.MSPSEARCH || []) {
      if (!r._n) r._n = nrm(r[2]); if (!test.page(r._n)) continue;
      for (const s of cxSplit(r[2])) { const n = nrm(s), sc = test.sent(n); if (!sc || seen.has(n)) continue; seen.add(n); out.push({ id: r[0], pg: r[1], s, sc: sc + (pref.has(r[0]) ? 50 : 0) }); }
    }
    return out.sort((a, b) => b.sc - a.sc).slice(0, max || 9999);
  }
  const cxDoc = id => (window.MSPCOURS && MSPCOURS.docs[id]) || { t: "Document", f: "", type: "pdf" };
  const cxRow = (h, words) => `<li>${cxEsc(h.s, words)} <a class="small" href="#/msp/doc/${h.id}${h.pg ? "/" + h.pg : ""}">${h.pg ? "p. " + h.pg : "ouvrir"} ›</a></li>`;
  function cxGrouped(hits, words, intro) {
    if (!hits.length) return `<section class="card"><p>Aucune phrase trouvée dans le texte de tes cours. <span class="small">(Les pages scannées en image n'ont pas de texte : regarde aussi « En détail ».)</span></p></section>`;
    const by = new Map(); for (const h of hits) { if (!by.has(h.id)) by.set(h.id, []); by.get(h.id).push(h); }
    const docs = [...by.entries()].sort((a, b) => b[1][0].sc - a[1][0].sc || b[1].length - a[1].length);
    return `<section class="card"><p class="small">${intro} ${hits.length} phrase(s) dans ${docs.length} document(s). Les mots cherchés sont <mark>surlignés</mark> ; « p. » ouvre la page du cours.</p></section>` +
      docs.map(([id, L], i) => { const d = cxDoc(id); return `<details class="card fold" ${i < 3 ? "open" : ""}><summary>${d.type === "pdf" ? "📄" : "📝"} ${esc(d.t)} <span class="small">(${L.length})</span></summary><p class="small">📁 ${esc((d.f || "").split("/").slice(0, -1).join(" › "))} · <a href="#/msp/doc/${id}">ouvrir le document</a></p><ul class="mcxl">${L.sort((a, b) => (a.pg || 0) - (b.pg || 0)).slice(0, 60).map(h => cxRow(h, words)).join("")}</ul>${L.length > 60 ? `<p class="small">… et ${L.length - 60} autres : ouvre le document.</p>` : ""}</details>`; }).join("");
  }
  const cxPhrases = (...names) => [...new Set(names.flatMap(x => { const s = String(x || ""); const main = s.replace(/\([^)]*\)/g, " "), par = (s.match(/\(([^)]*)\)/g) || []).flatMap(p => p.slice(1, -1).split(/[\/,;]| et | ou /)); return [main, ...par]; })
    .map(nrm).map(x => x.split(" ").filter(w => !CX_STOP.has(w) && !["de", "du", "la", "le", "l", "d", "en", "et", "a", "au"].includes(w)).join(" ").trim()).filter(x => x.length >= 3 && /[a-z]{3,}|[a-z]{2,} [a-z]/.test(x)))];
  function cxView(kind, id) {
    let title, back0, phrases, pref = new Set(), extra = "";
    if (kind === "p") { const p = P(id); if (!p) return `<div class="card">Fiche inconnue.</div>`; title = p.court; back0 = back("#/msp/p/" + p.id, p.court); phrases = cxPhrases(p.court, p.titre);
      if (window.MSPCOURS && !MSPCOURS.absent) [...p.pro.flatMap(s => s.src || []), ...p.qcm.map(q => q.src), ...p.cas.flatMap(c => [].concat(c.src || []))].filter(Boolean).forEach(k => docsOfSrc(k).forEach(d => pref.add(d))); }
    else if (kind === "t") { const t = M.TESTS[id]; if (!t) return `<div class="card">Test inconnu.</div>`; title = t.nom; back0 = back("#/msp/test/" + id, "Test"); phrases = cxPhrases(t.nom); if (window.MSPCOURS && !MSPCOURS.absent) [].concat(t.src || []).forEach(k => docsOfSrc(k).forEach(d => pref.add(d))); }
    else return `<div class="card">Rien à montrer.</div>`;
    const head = `${back0}<section class="card"><h2>📖 Ce que disent tes cours : ${esc(title)}</h2><p class="small">Toutes les phrases de tes ${window.MSPCOURS && !MSPCOURS.absent ? Object.keys(MSPCOURS.docs).length : ""} documents (cours, CR, synthèses) qui parlent de : ${phrases.map(x => `« ${esc(x)} »`).join(", ")}. Les documents cités comme sources de la fiche sont en premier.</p></section>`;
    if (cxNeed()) return head + (CX.st === 3 ? `<section class="card"><p class="warn">Le texte de tes cours n'a pas pu se charger (dossier « cours »).</p></section>` : `<section class="card"><p>⏳ Chargement du texte de tous tes cours (une seule fois, ~12 Mo)…</p></section>`);
    const hits = cxFind({ page: n => phrases.some(ph => cxHas(n, ph)), sent: n => phrases.filter(ph => cxHas(n, ph)).length }, pref, 1500);
    return head + cxGrouped(hits, phrases, "");
  }
  // QCM : phrases des cours qui contiennent les mots de la bonne réponse ET de la question
  function cxQcm(q) {
    const aw = cxKw(q.a.filter(x => !String(x).startsWith("img:")).join(" ")), qw = cxKw(q.q).filter(w => !aw.includes(w));
    const pref = new Set(window.MSPCOURS && !MSPCOURS.absent && q.src ? docsOfSrc(q.src) : []);
    const cnt = (n, L) => L.filter(w => cxHas(n, w)).length;
    const need = aw.length ? 1 : 0, needQ = Math.min(qw.length, aw.length ? 1 : 2);
    const hits = cxFind({ page: n => cnt(n, aw) >= need && cnt(n, qw) >= needQ, sent: n => { const a = cnt(n, aw), b = cnt(n, qw); return a >= need && b >= needQ && (a + b >= 2 || aw.length + qw.length < 2) ? a * 3 + b : 0; } }, pref, 8);
    if (!hits.length) return `<p class="small">📖 Aucune phrase de tes cours ne reprend directement cette question.</p>`;
    return `<p class="small"><b>📖 Dans tes cours</b> (les plus proches de la réponse) :</p><ul class="mcxl">${hits.map(h => `<li>${cxEsc(h.s, [...aw, ...qw])} <a class="small" href="#/msp/doc/${h.id}${h.pg ? "/" + h.pg : ""}">${esc(cxDoc(h.id).t)}${h.pg ? ", p. " + h.pg : ""} ›</a></li>`).join("")}</ul>`;
  }
  const cxBtn = () => `<div class="mcx"><button class="sm" data-act="mspCx">📖 Ce que disent tes cours sur cette question</button></div>`;

  // ---------------- Routeur du module ----------------
  function view(r) { setTimeout(hydrate, 30); return view0(r); }
  // Chronomètre de l'examen blanc (met à jour l'affichage sans re-rendre la page)
  setInterval(() => { const el = document.getElementById("mexT"); if (!el) return; const left = (+el.dataset.end - Date.now()) / 1000;
    el.textContent = (left < 0 ? "-" : "") + mmss(Math.abs(left)); if (left < 0) el.parentNode.classList.add("warn"); }, 1000);
  function view0(r) {
    const [a, b, c] = r;
    if (!a) return { title: "MSP", html: home() };
    if (a === "quiz") return { title: "QCM MSP", html: quiz() };
    if (a === "bebes") return { title: "Mes bébés MSP", html: bebes() };
    if (a === "cours") return { title: "Mes cours", html: coursHome() };
    if (a === "cherche") return { title: "Recherche", html: chercheView() };
    if (a === "doc") return { title: "Cours", html: docView(b, +c || 0) };
    if (a === "cx") return { title: "Dans tes cours", html: cxView(b, c) };
    if (a === "examen") return { title: "Examen blanc", html: examHome() };
    if (a === "tous-cas") return { title: "Tous les cas", html: allCases() };
    if (a === "tests") return { title: "Tests", html: testsList() };
    if (a === "test") return { title: "Test", html: testView(b) };
    if (a === "patients") return { title: "Patients", html: patients() };
    if (a === "atelier") return { title: "Atelier", html: atelier() };
    if (a === "remarques") { const by = {}; (M.REMARQUES || []).forEach(r => (by[r.g] ||= []).push(r));
      return { title: "Remarques MSP", html: `${back("#/msp", "MSP")}<section class="card"><h2>⚠️ Remarques MSP</h2><p class="small">Erreurs et contradictions repérées dans tes supports. Règle : en cas de doute, la version de tes profs 2026-27 l'emporte, et vérifie avec eux.</p></section>${Object.entries(by).map(([g, L]) => `<section class="card"><h3>${esc(g)}</h3>${L.map(r => `<details class="fold sub"><summary>${esc(r.t)}</summary><p>${esc(r.txt)}</p><p class="small">📚 ${esc((M.SRC[r.s] || {}).t || "")}</p></details>`).join("")}</section>`).join("")}` }; }
    if (a === "patient" && P(b)) { const x = pat(P(b), c); if (x) return { title: "Patient", html: patientView(P(b), x) }; }
    if (a === "cas" && P(b)) { const x = P(b).cas.find(k => k.id === c); if (x) return { title: "Cas clinique", html: casView(P(b), x) }; }
    if (a === "p" && P(b)) { const p = P(b); return { title: p.court, html: c === "resume" ? resume(p) : c === "pro" ? pro(p) : c === "qcm" ? qcmMenu(p) : c === "cas" ? casList(p) : c === "detail" ? detail(p) : pathoHome(p) }; }
    return { title: "MSP", html: home() };
  }
  // ---------------- Actions ----------------
  const curCas = () => { const r = route(); const p = P(r[2]); return p && p.cas.find(k => k.id === r[3]); };
  Object.assign(ACT, {
    mspOpt: el => { QOPT[el.dataset.k] = el.dataset.v; render(); },
    mspQ: el => startQ(P(el.dataset.p) || P(Q && Q.p), el.dataset.part || "", el.dataset.pool || "all"),
    mspCx: () => { const go = () => { const box = document.querySelector(".mcx"); if (!box || !Q) return; const q = P(Q.p).qcm.find(x => x.id === Q.ids[Q.pos]); if (q) box.innerHTML = cxQcm(q); };
      if (cxNeed(go)) { const box = document.querySelector(".mcx"); if (box) box.innerHTML = `<p class="small">⏳ Chargement du texte de tous tes cours (une seule fois, ~12 Mo)…</p>`; return; } go(); },
    mspAns: el => { if (!Q || Q.done) return; const j = +el.dataset.j, q = P(Q.p).qcm.find(x => x.id === Q.ids[Q.pos]);
      if (q.a.length > 1) { Q.sel = Q.sel.includes(j) ? Q.sel.filter(x => x !== j) : [...Q.sel, j]; render(); } else { Q.sel = [j]; answerQ(); } },
    mspValid: () => { if (Q && !Q.done && Q.sel.length) answerQ(); },
    mspNext: () => { if (!Q) return; Q.pos++; if (Q.pos < Q.ids.length) nextQ(); render(); window.scrollTo(0, 0); },
    mspPick: el => { const i = +el.dataset.i; if (!CAS || CAS.done) return; CAS.pick = CAS.pick.includes(i) ? CAS.pick.filter(x => x !== i) : [...CAS.pick, i]; render(); },
    mspCasCheck: () => { if (!CAS) return; const c = curCas(); if (c && c.etapes[CAS.step]) (CAS.sc ||= [])[CAS.step] = scoreStep(c.etapes[CAS.step], CAS.pick); CAS.done = true; render(); },
    mspExGo: el => examGo(el.dataset.c, el.dataset.o),
    mspSt: el => { const k = el.dataset.k, v = +el.dataset.v; MSPP["st:" + k] = v; save(K_MSP, MSPP); render(); },
    mspBbAsk: el => { const pid = el.dataset.p, p = P(pid), b = bbOf(pid); document.querySelector(".modal")?.remove(); if (!p || !b) return; if (!bbReady(b)) return toast("Ses prochaines questions : demain !");
      // 5 questions sur SA pathologie : d'abord les échecs et les jamais faites
      const ko = p.qcm.filter(q => stOf(qid(p, q)) !== "ok"), L = shuffle2(ko.length >= 5 ? ko : p.qcm).slice(0, 5); if (!L.length) return toast("Cette fiche n'a pas encore de QCM.");
      Q = { p: pid, ids: L.map(q => q.id), pos: 0, ok: 0, ko: 0, xp: 0, won: [], back: "#/msp/p/" + pid, bb: pid }; nextQ(); location.hash = "#/msp/quiz"; render(); },
    mspFind: () => runFind(($("#mspq") || {}).value || ""),
    mspCasNext: () => { if (!CAS) return; CAS.step++; CAS.pick = []; CAS.done = false; render(); window.scrollTo(0, 0); },
    mspCasReset: () => { if (CAS) { CAS.step = 0; CAS.pick = []; CAS.done = false; CAS.sc = []; } if (EX) EX = null; render(); },
    mspTestQ: el => testQuiz(el.dataset.t),
    kSel: el => { const id = el.dataset.t, st = KQ[id] ||= { sel: [], done: false }; if (st.done) return; const j = +el.dataset.j; st.sel = st.sel.includes(j) ? st.sel.filter(x => x !== j) : [...st.sel, j]; render(); },
    kOk: el => { const st = KQ[el.dataset.t]; if (st && st.sel.length) { st.done = true; render(); } },
    kReset: el => { KQ[el.dataset.t] = { sel: [], done: false }; render(); },
    mspAtReset: () => { AT = { douleurs: [], cicatrices: [], oedeme: [], escarre: [] }; render(); },
    mspAtDel: el => { const L = AT[el.dataset.k] || []; L.splice(+el.dataset.i, 1); render(); },
    mspAtScar: () => { (AT.cicatrices ||= []).push({ zone: $("#mscZ").value, recent: $("#mscR").checked, horiz: $("#mscH").checked }); render(); },
    mspAtPain: () => { (AT.douleurs ||= []).push({ zone: $("#mpdZ").value, type: $("#mpdT").value }); render(); },
    mspAtCopy: el => { const x = pat(P(el.dataset.p), el.dataset.x); AT = JSON.parse(JSON.stringify({ douleurs: [], cicatrices: [], oedeme: [], escarre: [], ...x.attrs })); location.hash = "#/msp/atelier"; }
  });
  document.addEventListener("keydown", e => { if (e.key === "Enter" && e.target && e.target.id === "mspq") runFind(e.target.value); });
  document.addEventListener("change", e => { const el = e.target.closest("[data-mat]"); if (!el) return; const k = el.dataset.mat;
    if (el.type === "checkbox") AT[k] = el.checked; else if (el.dataset.add) { if (el.value) (AT[k] ||= []).push(el.value); } else AT[k] = el.value || undefined; render(); });
  window.MSPV = { view };
})();
