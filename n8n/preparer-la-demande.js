const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const eur = n => new Intl.NumberFormat('fr-BE', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(+n || 0);
const fLong = iso => { if (!/^\d{4}-\d{2}-\d{2}$/.test(iso || '')) return iso || ''; const d = new Date(iso + 'T12:00:00Z'); return d.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).replace(/(^| )1 (?=[a-zéû])/, '$11er '); };
/* Dates courtes pour les phrases : « du 8 au 15 novembre 2027 » */
const qd = (a, b) => {
  const f = (iso, o) => new Date(iso + 'T12:00:00Z').toLocaleDateString('fr-FR', Object.assign({ timeZone: 'UTC' }, o)).replace(/^1 /, '1er ');
  if (!/^\d{4}-\d{2}-\d{2}$/.test(a || '') || !/^\d{4}-\d{2}-\d{2}$/.test(b || '')) return '';
  const fin = f(b, { day: 'numeric', month: 'long', year: 'numeric' });
  const deb = a.slice(0, 7) === b.slice(0, 7) ? f(a, { day: 'numeric' }).replace(/^1$/, '1er') : a.slice(0, 4) === b.slice(0, 4) ? f(a, { day: 'numeric', month: 'long' }) : f(a, { day: 'numeric', month: 'long', year: 'numeric' });
  return `du ${deb} au ${fin}`;
};
/* Charte du site : charbon #141618, doré #C8A868, sable #F6F2EA. Mise en page en tableaux pour Gmail / Outlook / Apple Mail. */
const SERIF = "Georgia,'Times New Roman',serif", SANS = "'Helvetica Neue',Helvetica,Arial,sans-serif";
const P = 'margin:0 0 16px;font-family:' + SERIF + ';font-size:16px;line-height:1.65;color:#2a2c2e';
const p = html => `<p style="${P}">${html}</p>`;
const note = html => `<p style="margin:0 0 16px;font-family:${SANS};font-size:13px;line-height:1.6;color:#7a7368">${html}</p>`;
const btn = (href, txt, secondaire) => `<table role="presentation" cellspacing="0" cellpadding="0" border="0" style="display:inline-table;margin:4px 10px 6px 0"><tr><td style="border-radius:3px;background:${secondaire ? '#ffffff' : '#C8A868'};border:1px solid ${secondaire ? '#141618' : '#C8A868'}"><a href="${href}" style="display:inline-block;padding:13px 24px;font-family:${SANS};font-size:13px;font-weight:bold;letter-spacing:.08em;text-transform:uppercase;color:#141618;text-decoration:none">${txt}</a></td></tr></table>`;
const bloc = (html, titre) => `<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="margin:6px 0 22px"><tr><td style="background:#F6F2EA;border-top:2px solid #C8A868;padding:20px 22px">${titre ? `<p style="margin:0 0 12px;font-family:${SANS};font-size:11px;letter-spacing:.22em;text-transform:uppercase;color:#A98B55">${titre}</p>` : ''}${html}</td></tr></table>`;
const siteNet = u => String(u || 'https://www.maxineresort.com').replace(/\/+$/, '');
const heroPour = (siteUrl, bien) => ['villa', 'appartement'].includes(bien) ? `${siteNet(siteUrl)}/assets/mail/hero-${bien}.jpg` : '';
const signature = nomHote => `<table role="presentation" cellspacing="0" cellpadding="0" border="0" style="margin:26px 0 4px"><tr><td style="font-family:${SERIF};font-size:16px;color:#2a2c2e;line-height:1.5">À très bientôt,</td></tr><tr><td style="padding:4px 0 2px;font-family:${SERIF};font-style:italic;font-size:30px;color:#141618">${esc(nomHote || 'Maxine')}</td></tr><tr><td style="font-family:${SANS};font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:#A98B55">Maxine Resort · Alicante &amp; Platja de Piles</td></tr></table>`;
/* Enveloppe complète : en-tête charbon avec le logo, photo optionnelle, contenu, pied. */
function enveloppe(o) {
  const site = siteNet(o.siteUrl), nomSite = site.replace(/^https?:\/\//, '');
  return `<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(o.sujet || 'Maxine Resort')}</title><style>@media (max-width:520px){.mr-c{padding-left:20px!important;padding-right:20px!important}.mr-q{display:block!important;width:auto!important;padding:0 0 14px!important}}</style></head>
<body style="margin:0;padding:0;background:#F6F2EA">
<div style="display:none;max-height:0;overflow:hidden;color:#F6F2EA">${esc(o.apercu || '')}</div>
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background:#F6F2EA"><tr><td align="center" style="padding:28px 12px">
<table role="presentation" width="600" cellspacing="0" cellpadding="0" border="0" style="width:100%;max-width:600px">
<tr><td align="center" style="background:#141618;padding:30px 24px 26px"><a href="${site}/" style="text-decoration:none"><img src="${site}/assets/mail/wordmark-gold.png" width="200" height="52" alt="Maxine Resort" style="display:block;border:0;width:200px;height:auto"></a>${o.kicker ? `<p style="margin:18px 0 0;font-family:${SANS};font-size:11px;letter-spacing:.26em;text-transform:uppercase;color:#C8A868">${esc(o.kicker)}</p>` : ''}</td></tr>
<tr><td style="background:#C8A868;height:3px;line-height:3px;font-size:0">&nbsp;</td></tr>
${o.hero ? `<tr><td style="background:#141618;line-height:0"><img src="${o.hero}" width="600" alt="" style="display:block;border:0;width:100%;height:auto"></td></tr>` : ''}
<tr><td class="mr-c" style="background:#ffffff;padding:36px 40px 30px">
${o.titre ? `<h1 style="margin:0 0 22px;font-family:${SERIF};font-weight:normal;font-size:27px;line-height:1.25;color:#141618">${o.titre}</h1>` : ''}
${o.corps}
</td></tr>
<tr><td class="mr-c" style="background:#ffffff;border-top:1px solid #E8E2D6;padding:18px 40px 22px;font-family:${SANS};font-size:12px;line-height:1.6;color:#8a8378">${o.pied || ''}${o.ref ? `Référence <b style="color:#5a554c">${esc(o.ref)}</b> · ` : ''}<a href="${site}/" style="color:#A98B55;text-decoration:none">${esc(nomSite)}</a></td></tr>
</table>
<p style="margin:18px 0 0;font-family:${SANS};font-size:11px;line-height:1.6;color:#9a9388">Maxine Resort · Maxine Resort Hacienda Alicante &amp; Maxine Resort Platja de Piles</p>
</td></tr></table></body></html>`;
}
const td = 'padding:7px 10px 7px 0;border-bottom:1px solid #E8E2D6;vertical-align:top;font-family:' + SERIF + ';font-size:15px;line-height:1.5;color:#2a2c2e';
const tdL = td + ';color:#7a7368;width:34%;white-space:nowrap';
const tdR = td + ';text-align:right;white-space:nowrap';
/* Récapitulatif du séjour : qui, quand, combien, et le détail des coûts (d = données envoyées par le site, row = ligne enregistrée) */
/* Vue « TVA comprise » d'une estimation calculée hors TVA : lignes arrondies à l'euro, dont la somme égale le total. */
const vueTTC = (e, total) => {
  const pct = +e.tvaPct || 0;
  if (!(pct > 0)) return e;
  /* anciennes demandes, dont les lignes étaient déjà TVA comprise */
  const lignes0 = (+e.sejour || 0) + (+e.supplement || 0) - (+e.remise || 0) + (+e.menage || 0) + (e.extras || []).reduce((a, x) => a + (+x.montant || 0), 0);
  if (!e.ajustement && !e.prixConvenu && Math.abs(lignes0 - (+total || 0)) < 1) return e;
  const f = 1 + pct / 100, r = n => Math.round((+n || 0) * f), u = n => Math.round((+n || 0) * f * 100) / 100;
  const v = Object.assign({}, e, { sejour: r(e.sejour), supplement: r(e.supplement), remise: r(e.remise), menage: r(e.menage), prixConvenu: r(e.prixConvenu), ajustement: r(e.ajustement),
    extras: (e.extras || []).map(x => Object.assign({}, x, { montant: r(x.montant), prix: u(x.prix) })) });
  const ecart = Math.round(+total || 0) - (v.sejour + v.supplement - v.remise + v.menage + v.prixConvenu + v.ajustement + v.extras.reduce((a, x) => a + x.montant, 0));
  if (e.ajustement) v.ajustement += ecart; else if (e.prixConvenu) v.prixConvenu += ecart; else if (v.remise) v.remise -= ecart; else if (v.supplement) v.supplement += ecart; else v.sejour += ecart;
  return v;
};
function recapSejour(d, row, opts) {
  opts = opts || {};
  const est = d.estimation || {}, cond = d.conditions || {};
  const total = +(row.total != null ? row.total : est.total) || 0, acompte = +row.acompte || 0, solde = Math.max(0, total - acompte), caution = +d.caution || 0;
  const nuits = +est.nuits || 0, vue = vueTTC(est, total);
  let h = `<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="border-collapse:collapse">`;
  const ligne = (a, b) => `<tr><td style="${tdL}">${a}</td><td style="${td}">${b}</td></tr>`;
  h += ligne('Logement', `<b>${esc(row.bienNom)}</b>`);
  if (row.arrivee && row.depart) h += ligne('Séjour', `du <b>${esc(fLong(row.arrivee))}</b><br>au <b>${esc(fLong(row.depart))}</b>${nuits ? ` <span style="color:#7a7368">(${nuits} nuit${nuits > 1 ? 's' : ''})</span>` : ''}`);
  if (row.personnes) h += ligne('Voyageurs', `${esc(row.personnes)}${d.adultes != null ? ` <span style="color:#7a7368">(${esc(d.adultes)} adulte${d.adultes > 1 ? 's' : ''}${+d.enfants > 0 ? `, ${esc(d.enfants)} enfant${d.enfants > 1 ? 's' : ''}` : ''})</span>` : ''}`);
  const convenu = String((d.adaptation && d.adaptation.conditions) || '').trim();
  if (cond.arrivee) h += ligne(convenu ? 'Horaires habituels' : 'Horaires', `arrivée ${esc(cond.arrivee)}, départ ${esc(cond.depart || '')}`);
  if (convenu) h += ligne('Convenu en plus', `<b>${esc(convenu).replace(/\r?\n/g, '<br>')}</b>`);
  h += ligne('Contact', `${esc(row.nom)}<br><a href="mailto:${esc(row.email)}" style="color:#A98B55;text-decoration:none">${esc(row.email)}</a>${row.tel ? '<br>' + esc(row.tel) : ''}`);
  if (d.message) h += ligne('Message', `<i>${esc(d.message).replace(/\n/g, '<br>')}</i>`);
  h += `</table>`;
  if (est.surDemande) {
    h += p(`<b>Prix : sur demande pour ces dates</b>.`).replace('margin:0 0 16px', 'margin:16px 0 0');
  } else if (total > 0) {
    h += `<p style="margin:22px 0 10px;font-family:${SANS};font-size:11px;letter-spacing:.22em;text-transform:uppercase;color:#A98B55">Détail des coûts</p><table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="border-collapse:collapse">`;
    const l = (a, b, gras) => `<tr><td style="${td}${gras ? ';border-bottom:0;border-top:2px solid #C8A868;padding-top:10px' : ''}">${gras ? '<b>' + a + '</b>' : a}</td><td style="${tdR}${gras ? ';border-bottom:0;border-top:2px solid #C8A868;padding-top:10px' : ''}">${gras ? '<b>' + b + '</b>' : b}</td></tr>`;
    if (vue.sejour > 0) h += l(`Séjour${nuits ? ` (${nuits} nuit${nuits > 1 ? 's' : ''})` : ''}`, eur(vue.sejour));
    if (vue.supplement > 0) h += l(`Supplément voyageurs${est.extraPers ? ` (${est.extraPers} pers. en plus)` : ''}`, eur(vue.supplement));
    if (vue.remise > 0) h += l(`Remise séjour long <span style="color:#7a7368;font-size:13px">(${esc(est.remisePct)} % dès ${esc(est.remiseNuits || 14)} nuits)</span>`, '− ' + eur(vue.remise));
    (vue.extras || []).forEach(x => { if (x && x.montant > 0) h += l(`Option choisie : ${esc(x.nom)}${x.prix && x.unite ? ` <span style="color:#7a7368;font-size:13px">(${esc(x.prix)} €/${esc(x.unite)}, en supplément)</span>` : ''}`, eur(x.montant)); });
    if (vue.menage > 0) h += l('Ménage de fin de séjour', eur(vue.menage));
    if (vue.prixConvenu > 0) h += l('Prix convenu pour le séjour', eur(vue.prixConvenu));
    if (vue.ajustement) h += l(`Ajustement convenu${vue.ajustement < 0 ? ' (remise)' : ''}`, (vue.ajustement < 0 ? '− ' : '+ ') + eur(Math.abs(vue.ajustement)));
    h += l(est.tvaPct > 0 ? 'Total du séjour, TVA comprise' : 'Total du séjour', eur(total), true);
    if (est.tvaPct > 0) h += l(`<span style="color:#7a7368;font-size:13px">dont TVA espagnole ${esc(est.tvaPct)} %</span>`, `<span style="color:#7a7368;font-size:13px">${eur(est.tva)}</span>`);
    const tout = total > 0 && acompte >= total;
    if (tout) {
      if (caution > 0) h += l(`Caution <span style="color:#7a7368;font-size:13px">versée en même temps, rendue après l'état des lieux</span>`, eur(caution));
      h += l(opts.acompteRecu ? '<b>Payé en une fois</b> <span style="color:#2e7d4f">✓ reçu, merci</span>' : `<b>À payer en une fois</b>${cond.toutDeSuite ? ' <span style="color:#7a7368;font-size:13px">car l\'arrivée est proche</span>' : ''}`, `<b>${eur(total + caution)}</b>`);
    } else if (acompte > 0) {
      h += l(`Acompte (${esc(cond.acomptePct || 30)} %)${opts.acompteRecu ? ' <span style="color:#2e7d4f">✓ reçu, merci</span>' : ''}`, eur(acompte));
      h += l(`<b>Solde à régler</b> <span style="color:#7a7368;font-size:13px">${cond.soldeJours ? `au plus tard ${esc(cond.soldeJours)} jours avant l'arrivée` : 'avant l\'arrivée'}</span>`, `<b>${eur(solde)}</b>`);
    }
    if (caution > 0 && !tout) h += l(`Caution <span style="color:#7a7368;font-size:13px">versée avec le solde, rendue après l'état des lieux</span>`, eur(caution));
    h += `</table>`;
  }
  return h;
}
/* Réservation tardive (Owen, 2027-01-01) : si la date limite du solde est déjà passée au moment de la demande, tout se paie en une fois.
   `toutDeSuite` est décidé à la demande et gardé avec elle : un acompte déjà annoncé ne change plus ensuite. */
function conditionsDuJour(cond, arrivee) {
  const reste = Math.round((Date.parse(arrivee) - Date.parse(new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Brussels' }))) / 864e5);
  if (!Number.isFinite(reste)) return cond;
  if (+cond.soldeJours > 0 && reste <= +cond.soldeJours) cond.soldeJours = 0;
  cond.sansRemboursement = +cond.annulationPartielleJours > 0 && reste < +cond.annulationPartielleJours;
  return cond;
}
function modalitesSolde(d, pm, total, acompte) {
  const cond = d.conditions || {}, solde = Math.max(0, total - acompte), caution = +d.caution || 0;
  if (!(total > 0)) return '';
  const delai = cond.soldeJours ? `au plus tard <b>${esc(cond.soldeJours)} jours avant votre arrivée</b>` : '<b>avant votre arrivée</b>';
  const tout = acompte >= total;
  let t = tout ? (caution > 0 ? `La caution de <b>${eur(caution)}</b> est comprise dans ce paiement. Je vous la rends après l'état des lieux de sortie.` : '') : caution > 0 ? `<b>Le solde de ${eur(solde)}</b> et <b>la caution de ${eur(caution)}</b> se paient en un seul virement, qui doit arriver ${delai}. Je vous rends la caution après l'état des lieux de sortie.` : `<b>Le solde de ${eur(solde)}</b> se paie par virement, qui doit arriver ${delai}.`;
  let h = t ? p(t) : '';
  if (cond.sansRemboursement) h += p(`Votre arrivée est dans moins de ${esc(cond.annulationPartielleJours)} jours : si vous annulez, le séjour n'est plus remboursé${caution > 0 ? ', mais la caution vous est rendue' : ''}.`);
  else if (cond.annulationJours) h += p(`Si vous devez annuler, je vous rembourse tout jusqu'à ${esc(cond.annulationJours)} jours avant l'arrivée${+cond.annulationPartielleJours > 0 ? `, puis ${esc(cond.annulationPartiellePct || 50)} % jusqu'à ${esc(cond.annulationPartielleJours)} jours avant. Après, les sommes versées ne sont plus remboursées` : ''}.`);
  if (cond.texteLibre) h += p(esc(cond.texteLibre));
  return h;
}
const w = $('Demande du site').first().json;
const b = w.body || {};
const R = Object.assign({}, $('Réglages').first().json);
const refus = raison => [{ json: { valide: false, raison, reponse: { success: false, message: raison } } }];
if (String(b.hp || '').trim()) return refus('spam');
const type = ['demande', 'avis', 'message'].includes(b.type) ? b.type : 'message';
const nom = String(b.nom || '').trim().slice(0, 120);
const email = String(b.email || '').trim().slice(0, 200);
/* Tests : une demande faite avec l'adresse de test revient à cette adresse, jamais chez le propriétaire */
if (R.testEmail && email.toLowerCase() === R.testEmail.toLowerCase()) R.proprietaireEmail = R.testEmail;
if (!nom || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return refus('Nom ou e-mail manquant');
const tel = String(b.tel || '').trim().slice(0, 60);
const message = String(b.message || '').trim().slice(0, 4000);
const recap = String(b.recap || message).trim().slice(0, 6000);
const bien = String(b.bien || '').trim().slice(0, 40);
const bienNom = String(b.bienNom || 'Maxine Resort').trim().slice(0, 120);
const arrivee = /^\d{4}-\d{2}-\d{2}$/.test(b.arrivee || '') ? b.arrivee : '';
const depart = /^\d{4}-\d{2}-\d{2}$/.test(b.depart || '') ? b.depart : '';
const personnes = Math.max(0, parseInt(b.personnes, 10) || 0);
const est = b.estimation || {};
const total = Math.max(0, Math.round(+est.total || 0));
const condSite = b.conditions || {}, delaiSolde = +condSite.soldeJours || 0;
const cond = conditionsDuJour(condSite, b.arrivee || '');
cond.toutDeSuite = delaiSolde > 0 && !cond.soldeJours;
if (cond.toutDeSuite) cond.acomptePct = 100;
const pct = +cond.acomptePct > 0 ? +cond.acomptePct : 30;
const acompte = total > 0 && !est.surDemande ? Math.round(total * pct / 100) : 0;
const now = new Date();
const ymd = now.toISOString().slice(2, 10).replace(/-/g, '');
const alea = n => { let s = ''; while (s.length < n) s += Math.random().toString(36).slice(2); return s.slice(0, n).toUpperCase(); };
const ref = `MR-${ymd}-${alea(4)}`;
const jeton = (alea(16) + alea(16)).toLowerCase();
const base = String(w.webhookUrl || '').replace(/\/maxine-demande\/?$/, '/maxine-decision') || String(R.decisionUrl || '');
const lien = a => `${base}?ref=${encodeURIComponent(ref)}&j=${jeton}&a=${a}`;
const row = { ref, bienNom, nom, email, tel, arrivee, depart, personnes, total, acompte };
const d = Object.assign({}, b, { message });
const titre = type === 'demande' ? 'Demande de séjour' : type === 'avis' ? 'Nouvel avis' : 'Message du site';
const quand = arrivee && depart ? ` ${qd(arrivee, depart)}` : '';
const prenom = nom.split(/\s+/)[0];
/* Lien d'écriture plutôt que « répondre » : une réponse citerait les boutons du propriétaire chez le client */
/* Objets, lisibles dès les premiers mots dans la boîte du propriétaire :
   « [Site] Nom, … » = mail du site avec des boutons ; « Nom, votre séjour… » = échange avec la personne. */
const nomObjet = String(nom || '').replace(/[\[\]\r\n]/g, '').trim().slice(0, 60) || 'Bonjour', lieuObjet = bien === 'appartement' ? 'Piles' : bien === 'villa' ? 'Alicante' : 'Maxine Resort';
const objetPersonne = type === 'demande' ? `${nomObjet}, votre séjour à ${lieuObjet}${quand}` : type === 'avis' ? `${nomObjet}, votre avis sur ${lieuObjet}` : `${nomObjet}, message à Maxine Resort`;
const objetSite = type === 'demande' ? `[Site] ${nomObjet}, ${lieuObjet}${quand}` : type === 'avis' ? `[Site] ${nomObjet}, avis sur ${lieuObjet}` : objetPersonne;
const ecrire = objet => `<a href="mailto:${esc(email)}?subject=${encodeURIComponent(objet)}" style="color:#A98B55">écrivez à ${esc(prenom)}</a>`;
const hero = heroPour(R.siteUrl, bien);
/* Un avis se lit mieux sans la lettre qui l'entoure : note, mois du séjour, texte */
const moisLong = /^\d{4}-\d{2}$/.test(b.mois || '') ? new Date(b.mois + '-15T12:00:00Z').toLocaleDateString('fr-FR', { month: 'long', year: 'numeric', timeZone: 'UTC' }) : '';
const noteAvis = Math.round(Math.max(1, Math.min(5, +b.note || 5)));
const texteLu = type === 'avis' ? `<p style="${P};margin:0 0 8px;color:#A98B55">${'★'.repeat(noteAvis)}<span style="color:#d8d0c0">${'★'.repeat(5 - noteAvis)}</span>${moisLong ? ` <span style="font-size:14px;color:#7a7368">séjour en ${esc(moisLong)}</span>` : ''}</p><p style="${P};margin:0;white-space:pre-wrap">${esc(message)}</p>` : `<p style="${P};margin:0;white-space:pre-wrap">${esc(message || recap)}</p>`;
const detail = type === 'demande' ? bloc(recapSejour(d, row), 'Votre séjour') : bloc(texteLu, type === 'avis' ? 'Votre avis' : 'Votre message');
const detailProprio = type === 'demande' ? bloc(recapSejour(d, row), 'La demande') : bloc(texteLu, type === 'avis' ? 'L\'avis' : 'Le message');
const cautionDem = +d.caution || 0;
/* Mail au propriétaire */
let corpsProprio = p(`<b>${esc(nom)}</b> · <a href="mailto:${esc(email)}" style="color:#A98B55;text-decoration:none">${esc(email)}</a>${tel ? ' · ' + esc(tel) : ''}`) + detailProprio;
if (type === 'demande') {
  corpsProprio += p(total > 0 && !est.surDemande ? acompte >= total ? `L'arrivée est proche, donc ${esc(prenom)} paiera tout en une fois : <b>${eur(total + cautionDem)}</b>${cautionDem > 0 ? `, caution de ${eur(cautionDem)} comprise` : ''}.` : `Acompte à demander (${pct} %) : <b>${eur(acompte)}</b>, solde ${eur(total - acompte)}.` : 'Le prix est sur demande pour ces dates. Pour accepter, indiquez d\'abord le prix convenu.')
    + `<div style="margin:6px 0 18px">${total > 0 && !est.surDemande ? btn(lien('accepter'), 'Accepter la demande') + btn(lien('adapter'), 'Accepter avec un autre prix', true) : btn(lien('adapter'), 'Accepter et indiquer le prix')}${btn(lien('refuser'), 'Refuser', true)}</div>`
    + note(`Si vous acceptez, ${esc(prenom)} reçoit un mail pour dire que c'est libre, et vous recevez le contrat à relire. ${total > 0 && !est.surDemande ? `Si vous vous êtes mis d'accord sur une réduction, passez par « Accepter avec un autre prix » : ${esc(prenom)} ne voit que le nouveau montant. ` : ''}Si vous refusez, ${esc(prenom)} reçoit un mot poli. Pour en discuter d'abord, ${ecrire(objetPersonne)}.`)
    + note(`Dans votre boîte, les mails du site commencent par <b>[Site]</b>. Ceux qui commencent par <b>${esc(nomObjet)}</b> sont vos échanges avec ${esc(prenom)}.`);
} else if (type === 'avis') {
  corpsProprio += `<div style="margin:6px 0 18px">${btn(lien('publier'), 'Publier cet avis')} &nbsp; ${btn(lien('ignorer'), 'Ne pas publier', true)}</div>`
    + note(`Rien n'apparaît sur le site tant que vous n'avez pas choisi « Publier ». Si vous ne publiez pas, ${esc(prenom)} ne reçoit aucun mail. Pour remercier ${esc(prenom)} ou poser une question, ${ecrire(objetPersonne)}.`);
} else {
  corpsProprio += note(`Pour répondre à ${esc(prenom)}, répondez à ce mail.`);
}
const htmlProprio = enveloppe({ siteUrl: R.siteUrl, kicker: 'Espace propriétaires', titre: type === 'demande' ? `Nouvelle demande de ${esc(nom)}` : type === 'avis' ? `Nouvel avis de ${esc(nom)}` : `Message de ${esc(nom)}`, corps: (bienNom ? p(`<span style="color:#7a7368">${esc(bienNom)}</span>`) : '') + corpsProprio, ref, sujet: titre, apercu: type === 'demande' ? `${nom}, ${personnes} pers.${quand}, ${total > 0 ? eur(total) : 'sur demande'}` : `${nom} : ${message.slice(0, 120)}`, pied: 'Envoyé par le site. ' });
/* Mail au client */
const intro = type === 'demande'
  ? `Merci pour votre demande pour <b>${esc(bienNom)}</b>${esc(quand)}, je l'ai bien reçue. Je regarde le calendrier et je vous réponds ${esc(R.delaiReponse)}.`
  : type === 'avis' ? 'Merci d\'avoir pris le temps de m\'écrire un avis. Je le lis avec attention.'
  : `Merci pour votre message, je l'ai bien reçu. Je vous réponds ${esc(R.delaiReponse)}.`;
const corpsClient = p(`Bonjour ${esc(prenom)},`) + p(intro) + detail
  + (type === 'demande' ? p(`Pour l'instant, rien n'est réservé et vous n'avez rien à payer. Si c'est bon pour ces dates, je vous envoie le contrat et les coordonnées ${cond.toutDeSuite ? `pour le paiement${acompte > 0 ? ` de <b>${eur(total + cautionDem)}</b>${cautionDem > 0 ? ', caution comprise' : ''}. Comme votre arrivée est proche, le séjour se paie en une fois` : ''}` : `pour l'acompte${acompte > 0 ? ` de <b>${eur(acompte)}</b>` : ''}`}.`) : '')
  + (type === 'avis' ? '' : p('Une question d\'ici là ? Répondez à ce mail.')) + signature(R.nomHote);
const htmlClient = enveloppe({ siteUrl: R.siteUrl, hero, titre: type === 'demande' ? 'J\'ai bien reçu votre demande' : type === 'avis' ? 'Merci pour votre avis' : 'J\'ai bien reçu votre message', corps: corpsClient, ref, sujet: 'Maxine Resort', apercu: type === 'demande' ? `Je vous réponds ${R.delaiReponse}.` : type === 'avis' ? 'Je le lis avec attention.' : `Je vous réponds ${R.delaiReponse}.` });
const mails = [
  { to: R.proprietaireEmail, replyTo: type === 'message' ? email : R.proprietaireEmail, subject: objetSite, html: htmlProprio },
  { to: email, replyTo: R.proprietaireEmail, subject: objetPersonne, html: htmlClient }
];
/* Typographie : pas de coupure de ligne avant « ? », « ! » ou à l'intérieur des guillemets */
const typo = h => String(h || '').replace(/« /g, '«&nbsp;').replace(/ »/g, '&nbsp;»').replace(/ \?(?=[\s<]|$)/g, '&nbsp;?').replace(/ !(?=[\s<]|$)/g, '&nbsp;!');
mails.forEach(m => { m.html = typo(m.html); });
return [{ json: { valide: true, ref, jeton, statut: 'nouvelle', type, bien, bienNom, nom, email, tel, arrivee, depart, personnes, total, acompte, recap, donnees: JSON.stringify(d).slice(0, 20000), historique: `${now.toISOString()} reçue`, mails, reponse: { success: true, ref } } }];
