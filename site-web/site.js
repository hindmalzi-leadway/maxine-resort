/* Maxine Resort – comportements communs (menu, galerie, réglages, calendrier, avis, formulaires) */
(function () {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const eur = HM.eur;
  const PAGE_BIEN = { villa: "alicante", appartement: "piles" };
  const BIEN = document.body.dataset.bien || null;   // "villa" | "appartement" | null (accueil)
  let CFG = null;
  /* typographie française : apostrophes courbes et espaces insécables avant la ponctuation double */
  const typo = v => String(v ?? "").replace(/(\p{L})'(?=\p{L})/gu, "$1’").replace(/ (?=[€:;?!%])/g, "\u00a0");
  const esc = v => escBrut(typo(v));
  const escBrut = v => String(v ?? "").replace(/[&<>"']/g, ch => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[ch]));
  const validDate = v => {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(v || "")) return false;
    const d = new Date(v + "T12:00:00"); return Number.isFinite(+d) && iso(d) === v;
  };

  /* ---------- utilitaires ---------- */
  function toast(m) { const t = $("#toast"); if (!t) return; t.textContent = m; t.classList.add("show"); setTimeout(() => t.classList.remove("show"), 2600); }
  const fmtLong = v => v ? new Date(v + "T12:00:00").toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long", year: "numeric" }).replace(/\b1 (?=\p{L})/u, "1er ") : "—";
  const fmtCourt = v => v ? new Date(v + "T12:00:00").toLocaleDateString("fr-FR", { day: "numeric", month: "short" }).replace(/^1 /, "1er ") : "";
  const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const MOIS = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];

  /* ---------- menu mobile ---------- */
  const burger = $("#burger"), menu = $("#menu");
  if (burger && menu) {
    burger.addEventListener("click", () => { const o = menu.classList.toggle("open"); burger.setAttribute("aria-expanded", o); });
    menu.addEventListener("click", e => { if (e.target.closest("a")) { menu.classList.remove("open"); burger.setAttribute("aria-expanded","false"); } });
  }
  if (burger && menu) {
    const closeMenu = () => { menu.classList.remove("open"); burger.setAttribute("aria-expanded","false"); };
    document.addEventListener("click", e => { if (menu.classList.contains("open") && !menu.contains(e.target) && !burger.contains(e.target)) closeMenu(); });
    const desktop = matchMedia("(min-width: 1261px)");
    if (desktop.addEventListener) desktop.addEventListener("change", e => { if (e.matches) closeMenu(); });
  }
  if (burger && menu) document.addEventListener("keydown", e => {
    if (e.key === "Escape" && menu.classList.contains("open")) { menu.classList.remove("open"); burger.setAttribute("aria-expanded","false"); burger.focus(); }
  });
  const an = $("#annee"); if (an) an.textContent = new Date().getFullYear();

  /* ---------- sous-navigation : section active ---------- */
  const liens = $$(".sousnav a[href^='#']");
  if (liens.length) {
    const cibles = liens.map(a => $(a.getAttribute("href"))).filter(Boolean);
    const obs = new IntersectionObserver(es => {
      es.forEach(e => { if (e.isIntersecting) liens.forEach(a => a.classList.toggle("actif", a.getAttribute("href") === "#" + e.target.id)); });
    }, { rootMargin: "-40% 0px -55% 0px" });
    cibles.forEach(c => obs.observe(c));
  }

  /* ---------- visionneuse ---------- */
  const lb = $("#lb");
  if (lb) {
    const lbImg = $("#lb-img"), lbCap = $("#lb-cap"); let liste = [], idx = 0, lastFocus = null;
    $$(".galerie").forEach(g => {
      const items = $$("a", g);
      items.forEach((a, i) => a.addEventListener("click", e => { e.preventDefault(); lastFocus = a; liste = items.map(x => ({ src: x.href, alt: x.querySelector("img").alt })); idx = i; montrer(); }));
    });
    function montrer() { const it = liste[idx]; lbImg.src = it.src; lbImg.alt = it.alt; lbCap.textContent = `${idx + 1} / ${liste.length} · ${it.alt}`; lb.classList.add("open"); document.body.style.overflow = "hidden"; if (!lb.contains(document.activeElement)) $("#lb-x").focus(); }
    function fermer() { lb.classList.remove("open"); document.body.style.overflow = ""; if (lastFocus) lastFocus.focus({preventScroll:true}); }
    $("#lb-x").addEventListener("click", fermer);
    $("#lb-p").addEventListener("click", () => { idx = (idx - 1 + liste.length) % liste.length; montrer(); });
    $("#lb-n").addEventListener("click", () => { idx = (idx + 1) % liste.length; montrer(); });
    lb.addEventListener("click", e => { if (e.target === lb) fermer(); });
    document.addEventListener("keydown", e => { if (!lb.classList.contains("open")) return; if (e.key === "Escape") fermer(); if (e.key === "Tab") { const buttons = $$("#lb button"); if (e.shiftKey && document.activeElement===buttons[0]) { e.preventDefault(); buttons[buttons.length-1].focus(); } else if (!e.shiftKey && document.activeElement===buttons[buttons.length-1]) { e.preventDefault(); buttons[0].focus(); } } if (e.key === "ArrowLeft") $("#lb-p").click(); if (e.key === "ArrowRight") $("#lb-n").click(); });
  }

  /* ---------- application des réglages ---------- */
  function annulTxt(k) { return `Annulation : remboursement intégral jusqu’à ${k.annulationJours} jours avant l’arrivée${+k.annulationPartielleJours > 0 ? `, ${k.annulationPartiellePct || 50} % jusqu’à ${k.annulationPartielleJours} jours avant, ensuite l’acompte reste acquis` : ''}.`; }
  function set(sel, txt) { $$(`[data-cfg="${sel}"]`).forEach(el => el.textContent = txt); }
  function appliquer(cfg) {
    CFG = cfg;
    const c = cfg.contact, k = cfg.conditions, B = cfg.biens;
    $$("[data-from]").forEach(el => el.textContent = eur(HM.ttc(HM.prixMini(B[el.dataset.from]))));
    for (const id of Object.keys(B)) {
      const b = B[id];
      set(`${id}.max`, `${b.max} personnes`); set(`${id}.minNuits`, `${b.minNuits} nuits`); set(`${id}.caution`, b.caution ? eur(b.caution) : "aucune");
      set(`${id}.persInclus`, `${b.persInclus}`); set(`${id}.supplementPers`, eur(HM.ttc(b.supplementPers))); set(`${id}.prixBase`, b.prixBase > 0 ? eur(HM.ttc(b.prixBase)) : "sur demande"); set(`${id}.menage`, b.fraisMenage > 0 ? eur(HM.ttc(b.fraisMenage)) : "inclus");
      const rg = $(`#reglement-liste`); if (rg && id === BIEN) { const lignes = String(b.reglement || "").split(/\n+/).map(t => t.trim()).filter(Boolean); rg.innerHTML = lignes.map(t => `<li>${esc(t)}</li>`).join(""); const secR = $("#reglement"); if (secR) secR.hidden = lignes.length === 0; }
    }
    set("arrivee-depart", `${k.arrivee} / ${k.depart}`); set("arrivee", k.arrivee); set("depart", k.depart); set("animaux", k.animaux || "Sur demande");
    set("acompte", `${k.acomptePct} %`); set("solde", `${k.soldeJours} jours`); set("annulation", annulTxt(k)); set("delai", c.delaiReponse || "rapidement");
    $$("[data-cfg='email']").forEach(el => { el.textContent = c.email; if (el.tagName === "A") el.href = "mailto:" + c.email; });
    const telB = $("#ct-tel-bloc"); if (telB && c.telephone) { telB.hidden = false; $("#ct-tel").textContent = c.telephone; $("#ct-tel").href = "tel:" + c.telephone.replace(/[^+\d]/g, ""); }
    const navTel = $("#nav-tel"); if (navTel) { if (c.telephone) { navTel.textContent = c.telephone; navTel.href = "tel:" + c.telephone.replace(/[^+\d]/g, ""); } else navTel.remove(); }
    const waB = $("#ct-wa-bloc"); if (waB && c.whatsapp) { waB.hidden = false; $("#ct-wa").textContent = "WhatsApp · " + c.whatsapp; $("#ct-wa").href = "https://wa.me/" + c.whatsapp.replace(/[^\d]/g, ""); }
    const fb = $("#ct-fb"); if (fb && c.facebook) fb.href = c.facebook;
    const faq = $("#faq-conditions");
    if (faq && BIEN) {
      const b = B[BIEN];
      faq.textContent = `${k.tvaPct > 0 ? `Tous les prix affichés comprennent la TVA espagnole de ${k.tvaPct} %. ` : ""}Un acompte de ${k.acomptePct} % confirme la réservation ; le solde${b.caution ? `, avec la caution de ${eur(b.caution)} (restituée après l’état des lieux),` : ""} se règle par virement ${k.soldeJours} jours avant l’arrivée. Si l’arrivée est plus proche, tout se paie en une fois à la confirmation. ${annulTxt(k)} Arrivée ${k.arrivee}, départ ${k.depart}${(k.supplements && ((k.supplements.arriveeTardive||{}).prix > 0 || (k.supplements.departMatinal||{}).prix > 0)) ? " (un supplément s’applique pour une arrivée ou un départ en dehors de ces horaires, voir les tarifs)" : ""}.${k.texteLibre ? " " + k.texteLibre : ""}`;
    }
    if (BIEN) { tableauTarifs(); preselection(); initCalendrier(); dessinerOptions(); estimer(); }
    initFinder(); dessinerAvis();
  }

  /* ---------- tableau des tarifs ---------- */
  function tableauTarifs() {
    const box = $("#tarifs-table"); if (!box) return;
    const b = CFG.biens[BIEN];
    const per = (b.periodes || []).filter(p => p.debut && p.fin).sort((a, c) => a.debut.localeCompare(c.debut));
    const jourTxt = (v, opt) => new Date(v + "T12:00:00").toLocaleDateString("fr-FR", { day: "numeric", ...opt }).replace(/^1(?= |$)/, "1er");
    const plage = (a, z) => {
      const annee = a.slice(0, 4) === z.slice(0, 4), mois = annee && a.slice(5, 7) === z.slice(5, 7);
      return `du ${jourTxt(a, mois ? {} : annee ? { month: "long" } : { month: "long", year: "numeric" })} au ${jourTxt(z, { month: "long", year: "numeric" })}`;
    };
    box.innerHTML = `<table><thead><tr><th>Période</th><th>Dates</th><th>Séjour minimum</th><th>Prix par nuit*</th></tr></thead><tbody>` +
      per.map(p => `<tr><td><strong>${esc(p.nom || "Période")}</strong></td><td>${plage(p.debut, p.fin)}</td><td>${esc(p.minNuits || b.minNuits)} nuits</td><td><b>${eur(HM.ttc(p.prix))}</b></td></tr>`).join("") +
      `<tr><td><strong>Reste de l’année</strong></td><td>en dehors des périodes ci-dessus</td><td>${esc(b.minNuits)} nuits</td><td><b>${b.prixBase > 0 ? eur(HM.ttc(b.prixBase)) : "Sur demande"}</b></td></tr></tbody></table>`;
    const r = $("#tarifs-regles"); if (r) r.innerHTML = `
      <div><b>*Pour ${esc(b.persInclus)} personnes</b>${(CFG.conditions || {}).tvaPct > 0 ? `TVA espagnole de ${esc(CFG.conditions.tvaPct)} % comprise. ` : ""}Au-delà, comptez ${eur(HM.ttc(b.supplementPers))} par personne et par nuit, jusqu’à ${esc(b.max)} personnes.</div>
      ${b.remiseLongue && +b.remiseLongue.pct > 0 && +b.remiseLongue.nuits > 0 ? `<div><b>Séjour long</b>${esc(b.remiseLongue.pct)} % de remise sur la location dès ${esc(b.remiseLongue.nuits)} nuits (deux semaines), calculée automatiquement.</div>` : ""}
      <div><b>Caution</b>${b.caution ? eur(b.caution) + ", versée avec le solde et restituée après l’état des lieux." : "Aucune caution demandée."}</div>
      <div><b>Réservation</b>Acompte de ${esc(CFG.conditions.acomptePct)} % à la confirmation, solde ${esc(CFG.conditions.soldeJours)} jours avant l’arrivée. Si l’arrivée est plus proche, tout se paie en une fois.</div>
      <div><b>Horaires</b>Arrivée ${esc(CFG.conditions.arrivee)}, départ ${esc(CFG.conditions.depart)}. ${esc(listeSupplements(b).join(" "))}</div>${b.fraisMenage > 0 ? `<div><b>Ménage</b>Ménage de fin de séjour : ${eur(HM.ttc(b.fraisMenage))} par séjour, ajouté à l’estimation.</div>` : ""}${b.noteTarifs ? `<div><b>Bon à savoir</b>${esc(b.noteTarifs)}</div>` : ""}`;
  }

  /* ---------- estimation : position adaptée au parcours ---------- */
  function positionEstimation() {
    const estimate = $("#estim"), left = $("#estim-desktop"), right = $("#estim-mobile");
    if (!estimate || !left || !right) return;
    const wide = matchMedia("(min-width: 1001px)");
    const move = () => {
      const target = wide.matches ? left : right;
      if (estimate.parentElement !== target) target.appendChild(estimate);
    };
    move();
    if (wide.addEventListener) wide.addEventListener("change", move);
    else if (wide.addListener) wide.addListener(move);
  }
  positionEstimation();

  /* ---------- calendrier interactif ---------- */
  let calMois = (() => { const d = new Date(); return new Date(d.getFullYear(), d.getMonth(), 1); })();
  let selIn = "", selOut = "";
  const aujISO = iso(new Date());
  function initCalendrier() {
    const wrap = $("#cal"); if (!wrap) return;
    $("#cal-prev").addEventListener("click", () => { calMois = new Date(calMois.getFullYear(), calMois.getMonth() - 1, 1); dessiner(); });
    $("#cal-next").addEventListener("click", () => { calMois = new Date(calMois.getFullYear(), calMois.getMonth() + 1, 1); dessiner(); });
    wrap.addEventListener("click", e => {
      const j = e.target.closest(".j"); if (!j || !j.dataset.d || j.classList.contains("passe") || j.disabled) return;
      const d = j.dataset.d;
      if (!selIn || (selIn && selOut) || d <= selIn) { if (HM.bloquePour(CFG.biens[BIEN], d)) return; selIn = d; selOut = ""; }
      else {
        // refuse une plage qui traverse des nuits bloquées
        const b = CFG.biens[BIEN]; if ((Date.parse(d) - Date.parse(selIn)) / 86400000 > 366) { toast("Sélectionnez un séjour de 366 nuits maximum."); return; } let cur = new Date(selIn + "T12:00:00"), ok = true;
        while (iso(cur) < d) { if (HM.bloquePour(b, iso(cur))) { ok = false; break; } cur.setDate(cur.getDate() + 1); }
        if (!ok) { toast("Cette plage comprend des nuits indisponibles. Choisissez une autre date de départ."); return; }
        else selOut = d;
      }
      $("#f-in").value = selIn; $("#f-out").value = selOut; dessiner(); estimer();
      const same = wrap.querySelector(`[data-d="${d}"]`); if (same && !same.disabled) same.focus({preventScroll:true});
    });
    dessiner();
  }
  function dessiner() {
    const wrap = $("#cal"); const b = CFG.biens[BIEN]; wrap.innerHTML = "";
    const now = new Date(); const minMois = new Date(now.getFullYear(), now.getMonth(), 1);
    $("#cal-prev").disabled = calMois <= minMois;
    for (let k = 0; k < 2; k++) {
      const m = new Date(calMois.getFullYear(), calMois.getMonth() + k, 1);
      const nb = new Date(m.getFullYear(), m.getMonth() + 1, 0).getDate(), dec = (m.getDay() + 6) % 7;
      let html = `<h4>${MOIS[m.getMonth()]} ${m.getFullYear()}</h4><div class="jours">${["lu", "ma", "me", "je", "ve", "sa", "di"].map(d => `<i>${d}</i>`).join("")}`;
      for (let i = 0; i < dec; i++) html += `<span class="j vide"></span>`;
      for (let d = 1; d <= nb; d++) {
        const s = iso(new Date(m.getFullYear(), m.getMonth(), d));
        const blo = HM.bloquePour(b, s), passe = s < aujISO, prix = HM.ttc(HM.prixPour(b, s));
        let cl = "j"; if (passe) cl += " passe"; if (blo) cl += blo.option ? " bloque option" : " bloque";
        if (s === selIn || s === selOut) cl += " sel"; else if (selIn && selOut && s > selIn && s < selOut) cl += " entre";
        const checkoutPossible = Boolean(selIn && !selOut && s > selIn);
        const disabled = passe || (blo && !checkoutPossible);
        const aria = fmtLong(s) + " · " + (blo ? (checkoutPossible ? "Nuit indisponible ; départ éventuellement possible" : blo.option ? "En option : un autre voyageur doit encore verser son acompte" : "Nuit indisponible") : (prix > 0 ? eur(prix) + " la nuit" : "prix sur demande") + ", disponibilité à confirmer");
        html += `<button type="button" class="${cl}" data-d="${s}" aria-label="${esc(aria)}" aria-pressed="${s === selIn || s === selOut}" ${disabled ? "disabled" : ""}>${d}<small>${blo ? (blo.option ? "option" : "·") : prix > 0 ? prix : "–"}</small></button>`;
      }
      for (let i = dec + nb; i < 42; i++) html += '<span class="j vide" aria-hidden="true"></span>';
      const div = document.createElement("div"); div.className = "mois"; div.innerHTML = html + "</div>"; wrap.appendChild(div);
    }
    const affIn = $("#aff-in"), affOut = $("#aff-out");
    if (affIn) affIn.textContent = selIn ? fmtLong(selIn) : "Choisissez dans le calendrier";
    if (affOut) affOut.textContent = selOut ? fmtLong(selOut) : (selIn ? "Cliquez sur la date de départ" : "—");
  }


  /* ---------- options et suppléments ---------- */
  function optionsDispo(b) {
    const sup = CFG.conditions.supplements || {}, liste = [];
    (b.options || []).forEach(o => liste.push({ id: "opt-" + o.id, nom: o.nom, prix: +o.prix || 0, unite: o.unite || "sejour", aide: o.aide || "" }));
    if (sup.arriveeTardive && +sup.arriveeTardive.prix > 0) liste.push({ id: "sup-tard", nom: sup.arriveeTardive.nom || ("Arrivée après " + sup.arriveeTardive.apres), prix: +sup.arriveeTardive.prix, unite: "sejour", aide: `L’arrivée habituelle se fait entre ${String(CFG.conditions.arrivee).replace(/\s*[–-]\s*/, " et ")}.` });
    if (sup.departMatinal && +sup.departMatinal.prix > 0) liste.push({ id: "sup-matin", nom: sup.departMatinal.nom || ("Départ avant " + sup.departMatinal.avant), prix: +sup.departMatinal.prix, unite: "sejour", aide: `Le départ habituel se fait ${CFG.conditions.depart}.` });
    return liste;
  }
  function listeSupplements(b) { return optionsDispo(b).map(o => `${o.nom} : ${eur(HM.ttc(o.prix))}${o.unite === "nuit" ? " par nuit" : ""}.`); }
  function dessinerOptions() {
    const box = $("#f-options"); if (!box) return;
    const liste = optionsDispo(CFG.biens[BIEN]);
    box.hidden = !liste.length;
    box.innerHTML = `<legend>Suppléments au choix</legend>` + liste.map(o => `<label><input type="checkbox" data-opt="${esc(o.id)}"><span><b>${esc(o.nom)} · ${eur(HM.ttc(o.prix))}${o.unite === "nuit" ? " / nuit" : ""}</b>${o.aide ? `<small>${esc(o.aide)}</small>` : ""}</span></label>`).join("");
    $$("input[data-opt]", box).forEach(i => i.addEventListener("change", estimer));
  }
  function optionsChoisies() { const ids = $$("#f-options input:checked").map(i => i.dataset.opt); return optionsDispo(CFG.biens[BIEN]).filter(o => ids.includes(o.id)); }


  /* ---------- accueil : trouver mon séjour ---------- */
  function initFinder() {
    const f = $("#finder"); if (!f) return;
    const inI = $("#s-in"), outI = $("#s-out"), pers = $("#s-pers"), aide = $("#s-aide");
    const propertyIds = $$("[data-maison]").map(card=>card.dataset.maison).filter(id=>CFG.biens[id]);
    const maximum = Math.max(1,...propertyIds.map(id=>+CFG.biens[id].max||1));
    const previousValue = Math.min(maximum, +pers.value||4);
    pers.innerHTML=Array.from({length:maximum},(_,i)=>`<option value="${i+1}">${i+1} personne${i===0?"":"s"}</option>`).join("");
    pers.value=String(previousValue);
    inI.min = aujISO; outI.min = aujISO;
    const q = new URLSearchParams(location.search);
    if (q.get("in")) inI.value = q.get("in"); if (q.get("out")) outI.value = q.get("out"); if (q.get("p")) pers.value = q.get("p");
    inI.addEventListener("change", () => { if (outI.value && outI.value <= inI.value) outI.value = ""; outI.min = inI.value || aujISO; });
    function calculer(afficher) {
      const a = inI.value, d = outI.value, p = +pers.value || 0;
      if (!validDate(a) || !validDate(d) || d <= a || a < aujISO || !Number.isInteger(p) || p < 1 || p > maximum || !propertyIds.length || !HM.estimer(CFG.biens[propertyIds[0]],a,d,p)) {
        $$("[data-verdict]").forEach(el => {el.classList.remove("show");el.textContent="";});
        for (const id of propertyIds) { const carte = $(`[data-maison="${id}"]`); if (carte) $$("[data-lien]",carte).forEach(l => { l.href = PAGE_BIEN[id] || id; }); }
        aide.textContent = "Calendrier indicatif. Toute disponibilité est confirmée par nos soins.";
        if (afficher) toast("Choisissez des dates futures, un départ après l’arrivée et un nombre de voyageurs valide.");
        return;
      }
      let libres = 0;
      for (const id of propertyIds) {
        const b = CFG.biens[id], box = $(`[data-verdict="${id}"]`), carte = $(`[data-maison="${id}"]`);
        const e = HM.estimer(b, a, d, p);
        const url = `${PAGE_BIEN[id] || id}?in=${a}&out=${d}&p=${p}#demande`;
        $$("[data-lien]", carte).forEach(l => { l.href = url; });
        box.classList.add("show"); box.classList.remove("non");
        if (p > b.max) { box.classList.add("non"); box.innerHTML = `<div><b>Trop petit pour ${p}</b><span>${b.max} personnes maximum.</span></div>`; continue; }
        if (e.bloquees) { box.classList.add("non"); box.innerHTML = e.enOption === e.bloquees ? `<div><b>En option, pas encore réservé</b><span>Un autre voyageur doit encore payer. Si ces dates vous plaisent, ne tardez pas : nous prévenons les intéressés dans l’ordre des messages.</span></div><a class="btn btn-accent btn-sm" href="${url}">Être prévenu</a>` : `<div><b>Déjà réservé sur ces dates</b><span>Essayez d’autres dates, ou écrivez-nous.</span></div>`; continue; }
        libres++;
        if (e.nuits < e.minNuits) { libres--; box.classList.add("non"); box.innerHTML = `<div><b>Minimum ${e.minNuits} nuits</b><span>Ce logement se loue à partir de ${e.minNuits} nuits sur ces dates. Pour un cas particulier, écrivez-nous.</span></div>`; continue; }
        if (e.surDemande) { box.innerHTML = `<div><b>Prix sur demande</b><span>${e.nuits} nuits, ${p} personne${p > 1 ? "s" : ""} · envoyez-nous vos dates, nous vous répondons avec un prix.</span></div><a class="btn btn-accent btn-sm" href="${url}">Choisir ces dates</a>`; continue; }
        const minTxt = +b.nuitsSurDemande > 0 && e.nuits < +b.nuitsSurDemande ? ` Séjour de moins de ${b.nuitsSurDemande} nuits : accepté sur demande.` : "";
        box.innerHTML = `<div><b>${eur(e.total)} estimés, TVA comprise</b><span>${e.nuits} nuit${e.nuits > 1 ? "s" : ""}, ${p} personne${p > 1 ? "s" : ""} · ${eur(e.moyenne)} la nuit · caution ${eur(b.caution)} en plus.${minTxt}</span></div><a class="btn btn-accent btn-sm" href="${url}">Choisir ces dates</a>`;
      }
      aide.textContent = libres ? "Estimation indicative : ouvrez une adresse pour préparer votre demande. Les hôtes confirmeront les disponibilités." : "Aucune propriété ne correspond à ces dates et à ce nombre de voyageurs. Essayez d’autres dates.";
      if (afficher) $("#maisons").scrollIntoView({ behavior: "smooth", block: "start" });
    }
    f.addEventListener("submit", e => { e.preventDefault(); calculer(true); });
    [inI, outI, pers].forEach(el => el.addEventListener("change", () => calculer(false)));
    if (inI.value && outI.value) calculer(false);
  }

  /* ---------- page bien : dates venues de l’accueil ---------- */
  function preselection() {
    const q = new URLSearchParams(location.search);
    const a = q.get("in"), d = q.get("out"), p = q.get("p");
    if (validDate(a) && validDate(d) && d > a && a >= aujISO && HM.estimer(CFG.biens[BIEN],a,d,+p || 2)) { selIn = a; selOut = d; const fi = $("#f-in"), fo = $("#f-out"); if (fi) fi.value = a; if (fo) fo.value = d; calMois = new Date(a.slice(0, 4), +a.slice(5, 7) - 1, 1); }
    if (p && $("#f-ad")) { const n = Math.max(1, Math.min(CFG.biens[BIEN].max, Math.floor(+p || 2))); $("#f-ad").value = n; $("#f-enf").value = 0; }
  }

  /* ---------- estimation ---------- */
  function personnes() { return (+($("#f-ad")?.value) || 0) + (+($("#f-enf")?.value) || 0); }
  /* Dates en option : le formulaire de contact s’ouvre avec le message déjà écrit */
  let motAuto = "";
  function prevenir() {
    const msg = $("#c-msg"), sujet = $("#c-sujet"), nom = $("#c-nom"), mail = $("#c-mail"); if (!msg) return;
    if (!msg.value.trim() || msg.value === motAuto) { const n = personnes(); msg.value = motAuto = `Je suis intéressé(e) par ${CFG.biens[BIEN].nom}, du ${fmtLong(selIn)} au ${fmtLong(selOut)}, pour ${n} personne${n > 1 ? "s" : ""}. Ces dates sont en option : pouvez-vous me prévenir si elles se libèrent ?`; }
    if (sujet) { const o = [...sujet.options].find(x => /^Disponibilités/.test(x.textContent)); if (o) sujet.value = o.value; }
    if (nom && !nom.value) nom.value = $("#f-nom")?.value || ""; if (mail && !mail.value) mail.value = $("#f-mail")?.value || "";
    $("#form-contact").scrollIntoView({ behavior: "smooth", block: "center" });
    (nom && !nom.value ? nom : mail && !mail.value ? mail : msg).focus({ preventScroll: true });
  }
  /* Arrivée trop proche pour un solde séparé : tout se paie en une fois */
  const toutEnUneFois = a => { const j = +(CFG.conditions || {}).soldeJours || 0; return j > 0 && validDate(a) && Math.round((Date.parse(a) - Date.parse(aujISO)) / 864e5) <= j; };
  function estimer() {
    const box = $("#estim"); if (!box) return;
    const b = CFG.biens[BIEN], pers = personnes();
    const e = HM.estimer(b, selIn, selOut, pers, optionsChoisies());
    const warn = $("#estim-warn"); warn.textContent = ""; warn.classList.remove("fort", "option");
    const envoi = document.querySelector('#form-demande [type="submit"]'); if (envoi) { envoi.disabled = false; envoi.title = ""; }
    const bloquer = (texte, titre) => { warn.classList.add("fort"); warn.textContent = texte; if (envoi) { envoi.disabled = true; envoi.title = titre; } };
    const prises = e && e.bloquees;
    if (prises && e.enOption === e.bloquees) {
      bloquer("", "Dates en option");
      warn.classList.add("option");
      warn.innerHTML = `<b>Ces dates sont en option, pas encore réservées.</b> Un autre voyageur doit encore payer. S’il ne le fait pas, elles se libèrent. Ne tardez pas : nous prévenons les intéressés dans l’ordre des messages.<button type="button" class="btn btn-accent btn-sm">Me prévenir si ça se libère</button>`;
      warn.querySelector("button").addEventListener("click", prevenir);
    } else if (prises) bloquer("Une partie de ces dates est déjà réservée. Choisissez d’autres dates dans le calendrier, ou écrivez-nous via le formulaire de contact.", "Dates indisponibles");
    else if (pers > b.max) bloquer(`Le logement accueille ${b.max} personnes au maximum.`, `Maximum ${b.max} personnes`);
    if (!e) { $("#estim-lignes").innerHTML = `<div class="ligne"><span>Sélectionnez vos dates dans le calendrier</span><span></span></div>`; $("#estim-total").textContent = "—"; $("#estim-sous").textContent = ""; return; }
    if (e.surDemande) { $("#estim-lignes").innerHTML = `<div class="ligne"><span>${e.nuits} nuit${e.nuits > 1 ? "s" : ""} · ${fmtCourt(selIn)} → ${fmtCourt(selOut)}</span><span></span></div><div class="ligne"><span>Pour ces dates, le prix est établi sur demande${b.noteTarifs ? ". " + esc(b.noteTarifs) : ""}</span><span></span></div>${b.caution ? `<div class="ligne"><span>Caution restituée après le séjour</span><span>${eur(b.caution)}</span></div>` : ""}`; $("#estim-total").textContent = "Sur demande"; $("#estim-sous").textContent = "Envoyez votre demande, nous vous répondons avec un prix."; return; }
    const v = HM.vueTTC(e, e.total);   // mêmes lignes, TVA comprise
    let lignes = `<div class="ligne"><span>${e.nuits} nuit${e.nuits > 1 ? "s" : ""} · ${fmtCourt(selIn)} → ${fmtCourt(selOut)}</span><span>${eur(v.sejour)}</span></div>`;
    if (e.extraPers > 0) lignes += `<div class="ligne"><span>${e.extraPers} personne${e.extraPers > 1 ? "s" : ""} au-delà de ${b.persInclus} · ${eur(HM.ttc(b.supplementPers))} × ${e.nuits} nuits</span><span>${eur(v.supplement)}</span></div>`;
    else lignes += `<div class="ligne"><span>${pers} personne${pers > 1 ? "s" : ""} (${b.persInclus} incluses dans le prix)</span><span>inclus</span></div>`;
    if (e.remise > 0) lignes += `<div class="ligne"><span>Remise séjour long · ${e.remisePct} % dès ${e.remiseNuits} nuits</span><span>− ${eur(v.remise)}</span></div>`;
    (v.extras || []).forEach(x => { lignes += `<div class="ligne"><span>${esc(x.nom)}${x.unite === "nuit" ? ` · ${eur(x.prix)} × ${e.nuits} nuits` : ""}</span><span>${eur(x.montant)}</span></div>`; });
    if (e.menage > 0) lignes += `<div class="ligne"><span>Ménage de fin de séjour</span><span>${eur(v.menage)}</span></div>`;
    if (b.caution) lignes += `<div class="ligne"><span>Caution, en plus du total, versée ${toutEnUneFois(selIn) ? "en même temps" : "avec le solde"} et restituée après le séjour</span><span>${eur(b.caution)}</span></div>`;
    $("#estim-lignes").innerHTML = lignes;
    $("#estim-total").textContent = eur(e.total);
    $("#estim-sous").textContent = `${e.tvaPct > 0 ? `Total TVA comprise (dont ${eur(e.tva)} de TVA à ${e.tvaPct} %) · ` : ""}soit ${eur(e.moyenne)} la nuit en moyenne · estimation, confirmée par nos soins`;
    if (toutEnUneFois(selIn)) $("#estim-sous").textContent += `. Arrivée dans ${CFG.conditions.soldeJours} jours ou moins : si nous confirmons, le séjour${b.caution ? " et la caution se paient" : " se paie"} en une fois.`;
    if (prises || pers > b.max) return;
    if (e.nuits < e.minNuits) bloquer(`Séjour trop court : nous louons à partir de ${e.minNuits} nuits sur ces dates. Choisissez au moins ${e.minNuits} nuits pour envoyer une demande, ou écrivez-nous via le formulaire de contact pour un cas particulier.`, `Minimum ${e.minNuits} nuits`);
    else if (+b.nuitsSurDemande > 0 && e.nuits < +b.nuitsSurDemande) warn.textContent = `Séjour de ${e.nuits} nuits : accepté sur demande, selon le calendrier. Envoyez votre demande, nous vous confirmons rapidement.`;
  }
  ["#f-ad", "#f-enf"].forEach(s => { const el = $(s); if (el) el.addEventListener("input", estimer); });

  /* ---------- avis : fenêtre stable et consultation intégrale ---------- */
  const NOM_BIEN = { villa: "Maxine Resort Hacienda Alicante", appartement: "Maxine Resort Platja de Piles" };
  const fmtMois = m => { if (!m) return ""; const [y, mo] = m.split("-"); return `${MOIS[+mo - 1] || ""} ${y}`.trim(); };
  function dessinerAvis() {
    const sec = $(".avis"), piste = $("#avis-piste"); if (!sec || !piste) return;
    const filtre = sec.dataset.avisBien, A = CFG.avis || {};
    const liste = (A.liste || []).filter(a => filtre === "tous" || a.bien === filtre).sort((x, y) => (y.mois || "").localeCompare(x.mois || ""));
    const scores = (A.resume || []).filter(s => filtre === "tous" || s.bien === filtre).slice(0, 4);
    const note = a => Math.round(Math.max(1, Math.min(5, +a.note || 5)));
    const etoiles = n => `<span class="etoiles" aria-label="${n} sur 5">${"★".repeat(n)}<span class="vide">${"★".repeat(5 - n)}</span></span>`;
    const nomBien = a => NOM_BIEN[a.bien] || CFG.biens[a.bien]?.nom || "";
    const meta = a => [fmtMois(a.mois), a.source, filtre === "tous" ? nomBien(a) : ""].filter(Boolean).join(" · ");
    piste.innerHTML = liste.map((a,i) => `<blockquote class="review-card">
      ${etoiles(note(a))}
      <p class="review-excerpt">${esc(a.texte)}</p>
      <footer><span class="review-name">${esc(a.nom)}</span><span class="review-meta" title="${esc(meta(a))}">${esc(meta(a))}</span></footer>
      <button type="button" class="review-open" data-review="${i}" aria-label="Lire l’avis complet de ${esc(a.nom)}">Lire l’avis</button>
    </blockquote>`).join("") || '<blockquote class="review-card"><p class="review-excerpt">Aucun avis publié pour le moment.</p></blockquote>';
    const sc = $("#avis-scores"); if (sc) sc.innerHTML = scores.map(s => `<div><b>${esc(s.valeur)}</b><span>${esc(s.legende)}</span></div>`).join("");
    const src = $("#avis-source"); if (src) src.textContent = liste.length ? "Avis issus des plateformes ou reçus directement. Certains ont été traduits en français." : "";
    const prev = $("#avis-prev"), next = $("#avis-next"), pos = $("#avis-position");
    const countVisible = () => {
      const cards = [...piste.querySelectorAll(".review-card")];
      if (!liste.length || !cards.length) return [0,0];
      const bounds=piste.getBoundingClientRect();
      const visible = cards.map((c,i) => ({i, r:c.getBoundingClientRect()})).filter(c => c.r.left < bounds.right-8 && c.r.right > bounds.left+8);
      return visible.length ? [visible[0].i+1,visible[visible.length-1].i+1] : [1,1];
    };
    const update = () => {
      const max = Math.max(0, piste.scrollWidth - piste.clientWidth);
      if (prev) prev.disabled = !liste.length || piste.scrollLeft <= 3;
      if (next) next.disabled = !liste.length || piste.scrollLeft >= max - 3;
      if (pos) {
        const [first,last] = countVisible();
        pos.textContent = liste.length ? (first === last ? `Avis ${first} / ${liste.length}` : `Avis ${first}–${last} / ${liste.length}`) : "Aucun avis";
      }
    };
    const aller = dir => {
      const c = piste.querySelector(".review-card");
      if(!c) return;
      const gap = parseFloat(getComputedStyle(piste).columnGap) || 0;
      const step = c.getBoundingClientRect().width + gap;
      const max = Math.max(0, piste.scrollWidth - piste.clientWidth);
      const x = Math.max(0, Math.min(max, piste.scrollLeft + dir * step));
      piste.scrollTo({left:x,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});
    };
    if (prev) prev.addEventListener("click", () => aller(-1));
    if (next) next.addEventListener("click", () => aller(1));
    piste.addEventListener("scroll",update,{passive:true});
    piste.addEventListener("keydown", e => {
      if (e.target !== piste) return;
      if(e.key==="ArrowLeft" || e.key==="ArrowRight"){e.preventDefault();aller(e.key==="ArrowLeft"?-1:1);}
    });
    if (typeof ResizeObserver !== "undefined") new ResizeObserver(update).observe(piste); else window.addEventListener("resize",update);
    requestAnimationFrame(update);
    // Opening a full review does not modify the carousel’s height or scroll position.
    const dialogue=$("#review-dialog"), content=$("#review-content"), close=$("#review-close");
    if (dialogue && content && close) {
      let lastReviewButton=null;
      piste.addEventListener("click",e=>{
        const button=e.target.closest("[data-review]"); if(!button) return;
        const a=liste[Number(button.dataset.review)]; if(!a) return;
        lastReviewButton=button;
        content.innerHTML=`${etoiles(note(a))}<p>${esc(a.texte)}</p><div class="review-name">${esc(a.nom)}</div><div class="review-meta">${esc(meta(a))}</div>`;
        if(typeof dialogue.showModal==="function") dialogue.showModal(); else dialogue.setAttribute("open","");
        close.focus();
      });
      const shut=()=>{if(typeof dialogue.close==="function")dialogue.close();else{dialogue.removeAttribute("open");lastReviewButton?.focus();}};
      close.addEventListener("click",shut);
      dialogue.addEventListener("click",e=>{if(e.target===dialogue)shut();});
      dialogue.addEventListener("close",()=>{lastReviewButton?.focus({preventScroll:true});});
    }
  }

  /* ---------- formulaires : messagerie + copie ---------- */
  async function copier(txt) { try { await navigator.clipboard.writeText(txt); toast("Copié. Collez-le dans un e-mail à " + CFG.contact.email); } catch (e) { toast("Sélectionnez le texte et copiez-le (Ctrl/Cmd + C)."); } }
  function valide(form) {
    if (!form.checkValidity()) { form.reportValidity(); return false; }
    return [...form.querySelectorAll("[required]")].every(el => el.value.trim() !== "");
  }
  /* Envoi direct par le service de formulaire (clé dans config.json > contact.formulaire.cle),
     sinon repli : message préparé + ouverture de la messagerie du visiteur. */
  /* Deux services possibles : n8n (URL de webhook, prioritaire) ou Web3Forms (clé). */
  function serviceFormulaire() {
    const f = (CFG.contact || {}).formulaire || {};
    if (f.url && /^https:\/\/[\w.-]+\/webhook\/[\w-]+\/?$/.test(f.url)) return Object.assign({}, f, { service: "n8n" });
    return f.cle && /^[\w-]{8,80}$/.test(f.cle) ? Object.assign({}, f, { service: "web3forms" }) : null;
  }
  function replierMessagerie(sujet, corps, recapId, texteId, mailtoId) {
    $(texteId).textContent = corps;
    $(mailtoId).href = `mailto:${CFG.contact.email}?subject=${encodeURIComponent(sujet)}&body=${encodeURIComponent(corps)}`;
    $(recapId).classList.add("show");
    $(recapId).scrollIntoView({ behavior:"smooth",block:"nearest" });
    toast("Message préparé. Ouvrez votre messagerie pour l’envoyer.");
  }
  async function envoyer(sujet, corps, recapId, texteId, mailtoId, form, expediteur, details) {
    const svc = serviceFormulaire();
    if (!svc) return replierMessagerie(sujet, corps, recapId, texteId, mailtoId);
    const bouton = form.querySelector("[type=submit]"), libelle = bouton.textContent;
    bouton.disabled = true; bouton.textContent = "Envoi en cours…";
    try {
      const k = CFG.conditions || {};
      const envoi = svc.service === "n8n"
        ? { url: svc.url, corps: Object.assign({ type: "message" }, details || {}, { nom: expediteur.nom, email: expediteur.email, sujet, recap: corps, hp: "",
            conditions: { acomptePct: k.acomptePct, soldeJours: k.soldeJours, annulationJours: k.annulationJours, tvaPct: k.tvaPct, arrivee: k.arrivee, depart: k.depart, texteLibre: k.texteLibre } }) }
        : { url: "https://api.web3forms.com/submit", corps: { access_key: svc.cle, subject: sujet, from_name: expediteur.nom + " · Maxine Resort", email: expediteur.email, message: corps, botcheck: "" } };
      const poster = async (url, corps) => { const r = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(corps) }); const j = await r.json().catch(() => ({})); if (!r.ok || !j.success) throw new Error(j.message || r.status); };
      try { await poster(envoi.url, envoi.corps); }
      catch (e1) {
        /* Secours : si l’automatisation ne répond pas, la demande part quand même par Web3Forms. */
        if (svc.service !== "n8n" || !svc.cle) throw e1;
        await poster("https://api.web3forms.com/submit", { access_key: svc.cle, subject: sujet + " (envoi de secours)", from_name: expediteur.nom + " · Maxine Resort", email: expediteur.email, message: corps, botcheck: "" });
      }
      form.querySelectorAll("input:not([type=hidden]), textarea, select").forEach(el => { if (el.type === "checkbox") el.checked = false; else if (el.type !== "number") el.value = ""; });
      const ok = $(recapId); ok.classList.add("show");
      ok.innerHTML = `<p class="ok"><b>Votre message est bien parti.</b><br>Nous vous répondons ${esc(CFG.contact.delaiReponse || "rapidement")} à l’adresse ${escBrut(expediteur.email)}.${form.id === "form-demande" ? " Rien n’est réservé ni payé à ce stade." : ""}</p>`;
      ok.scrollIntoView({ behavior:"smooth", block:"nearest" });
      toast(form.id === "form-demande" ? "Demande envoyée. Merci !" : "Message envoyé. Merci !");
      /* statistiques : on compte l’envoi, sans aucune donnée personnelle */
      const evt = { "form-demande": "Demande de séjour", "form-avis": "Avis envoyé", "form-contact": "Message de contact" }[form.id];
      if (evt && window.umami && typeof window.umami.track === "function") window.umami.track(evt, BIEN ? { maison: PAGE_BIEN[BIEN] || BIEN } : undefined);
    } catch (err) {
      toast("L’envoi direct n’a pas fonctionné, ouvrez votre messagerie pour l’envoyer.");
      replierMessagerie(sujet, corps, recapId, texteId, mailtoId);
    } finally { bouton.disabled = false; bouton.textContent = libelle; }
  }
  function libellerBoutons() {
    if (!serviceFormulaire()) return;
    const L = { "#form-demande": "Envoyer ma demande", "#form-avis": "Envoyer mon avis", "#form-contact": "Envoyer mon message" };
    Object.entries(L).forEach(([sel, txt]) => { const b = $(sel + " [type=submit]"); if (b) b.textContent = txt; });
    $$(".note-p[data-note]").forEach(p => { p.textContent = p.dataset.note; });
  }
  const fd = $("#form-demande");
  if (fd) {
    fd.addEventListener("submit", e => {
      e.preventDefault();
      if (!selIn || !selOut) { toast("Choisissez d’abord vos dates dans le calendrier."); $("#cal").scrollIntoView({ behavior: "smooth", block: "center" }); return; }
      if (!valide(fd)) { toast("Merci de compléter les champs entourés en rouge."); return; }
      const b = CFG.biens[BIEN], pers = personnes(), est = HM.estimer(b, selIn, selOut, pers, optionsChoisies());
      const ad = +$("#f-ad").value, en = +$("#f-enf").value;
      if (!Number.isInteger(ad) || !Number.isInteger(en) || ad < 1 || en < 0 || pers > b.max) {
        toast(`Ce logement accueille au maximum ${b.max} voyageurs, enfants compris.`); return;
      }
      if (!validDate(selIn) || !validDate(selOut) || selIn < aujISO || !est || est.bloquees) {
        toast("Ces dates ne peuvent pas être demandées. Veuillez sélectionner un autre séjour."); return;
      }
      if (est.nuits < est.minNuits) { toast(`Minimum ${est.minNuits} nuits sur ces dates. Pour un cas particulier, écrivez-nous via le formulaire de contact.`); return; }
      const vue = HM.vueTTC(est, est.total);
      const sujet = `Demande de séjour – ${b.nom} – du ${selIn} au ${selOut}`;
      const corps = `Bonjour,

Nous aimerions séjourner à ${b.nom}.

Arrivée : ${fmtLong(selIn)}
Départ : ${fmtLong(selOut)} (${est.nuits} nuit${est.nuits > 1 ? "s" : ""})
Voyageurs : ${$("#f-ad").value} adulte(s), ${$("#f-enf").value || 0} enfant(s)
${est.extras && est.extras.length ? "Options : " + est.extras.map(x => x.nom).join(", ") + "\n" : ""}${est.remise > 0 && !est.surDemande ? "Remise séjour long (" + est.remisePct + " %) : − " + eur(vue.remise) + "\n" : ""}${est.menage > 0 && !est.surDemande ? "Ménage de fin de séjour : " + eur(vue.menage) + "\n" : ""}${est.tvaPct > 0 && !est.surDemande ? "Dont TVA " + est.tvaPct + " % : " + eur(est.tva) + "\n" : ""}${est.surDemande ? "Prix : sur demande pour ces dates" : "Estimation vue sur le site : " + eur(est.total) + (est.tvaPct > 0 ? " TVA incluse" : "")}${b.caution ? " (+ caution " + eur(b.caution) + ")" : ""}

${$("#f-msg").value.trim() ? $("#f-msg").value.trim() + "\n\n" : ""}${$("#f-nom").value} · ${$("#f-mail").value}${$("#f-tel").value ? " · " + $("#f-tel").value : ""}

Merci d’avance pour votre retour.`;
      envoyer(sujet, corps, "#d-recap", "#d-texte", "#d-mailto", fd, { nom: $("#f-nom").value.trim(), email: $("#f-mail").value.trim() },
        { type: "demande", bien: BIEN, bienNom: b.nom, arrivee: selIn, depart: selOut, personnes: pers, adultes: ad, enfants: en, tel: $("#f-tel").value.trim(), message: $("#f-msg").value.trim(), estimation: est, caution: +b.caution || 0 });
    });
    $("#d-copier").addEventListener("click", () => copier($("#d-texte").textContent));
  }
  const fv = $("#form-avis");
  if (fv) {
    fv.addEventListener("submit", e => {
      e.preventDefault(); if (!valide(fv)) { toast("Merci de compléter les champs entourés en rouge."); return; }
      const b = CFG.biens[BIEN];
      const sujet = `Avis après séjour – ${b.nom} – ${$("#v-nom").value}`;
      const corps = `Bonjour Maxine,

Voici mon avis sur ${b.nom}, à publier sur le site si vous le souhaitez.

Séjour : ${fmtMois($("#v-mois").value)}
Note : ${$("#v-note").value} sur 5

${$("#v-texte").value.trim()}

${$("#v-nom").value} · ${$("#v-mail").value}`;
      envoyer(sujet, corps, "#v-recap", "#v-texte-recap", "#v-mailto", fv, { nom: $("#v-nom").value.trim(), email: $("#v-mail").value.trim() },
        { type: "avis", bien: BIEN, bienNom: b.nom, message: $("#v-texte").value.trim(), note: +$("#v-note").value, mois: $("#v-mois").value });
    });
    $("#v-copier").addEventListener("click", () => copier($("#v-texte-recap").textContent));
  }
  const fc = $("#form-contact");
  if (fc) {
    fc.addEventListener("submit", e => {
      e.preventDefault(); if (!valide(fc)) { toast("Merci de compléter les champs entourés en rouge."); return; }
      const sujet = `${$("#c-sujet") ? $("#c-sujet").value + " – " : ""}${$("#c-nom").value}`;
      const corps = `Bonjour,

${$("#c-msg").value.trim()}

${$("#c-nom").value} · ${$("#c-mail").value}`;
      envoyer(sujet, corps, "#c-recap", "#c-texte", "#c-mailto", fc, { nom: $("#c-nom").value.trim(), email: $("#c-mail").value.trim() },
        { type: "message", message: $("#c-msg").value.trim(), sujet });
    });
    $("#c-copier").addEventListener("click", () => copier($("#c-texte").textContent));
  }

  HM.charger().then(c => { HM.TVA = +((c.conditions || {}).tvaPct) || 0; appliquer(c); libellerBoutons(); }).catch(() => toast("Impossible de charger les tarifs. Contactez-nous directement."));
})();
