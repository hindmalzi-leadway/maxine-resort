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
/* Données du contrat, assemblées au moment où le propriétaire accepte la demande */
function donneesContrat(row, d, pm, cfg, communication) {
  const b = ((cfg || {}).biens || {})[row.bien] || {};
  const condCfg = (cfg || {}).conditions || {};
  const cond = Object.assign({}, condCfg, d.conditions || {});
  const est = d.estimation || {};
  const total = +row.total || 0, acompte = +row.acompte || 0;
  const lignes = [];
  const nuits = +est.nuits || 0;
  const vue = vueTTC(est, total);
  if (vue.sejour > 0) lignes.push([`Location${nuits ? ` (${nuits} nuit${nuits > 1 ? 's' : ''})` : ''}`, vue.sejour]);
  if (vue.supplement > 0) lignes.push([`Supplément voyageurs${est.extraPers ? ` (${est.extraPers} pers. en plus)` : ''}`, vue.supplement]);
  if (vue.remise > 0) lignes.push([`Remise séjour long (${est.remisePct} % dès ${est.remiseNuits || 14} nuits)`, -vue.remise]);
  (vue.extras || []).forEach(x => { if (x && x.montant > 0) lignes.push([`Option : ${x.nom}`, x.montant, x.prix && x.unite ? `${x.prix} €/${x.unite}` : '']); });
  if (vue.menage > 0) lignes.push(['Frais de ménage de fin de séjour', vue.menage]);
  if (vue.prixConvenu > 0) lignes.push(['Prix convenu pour le séjour', vue.prixConvenu]);
  if (vue.ajustement) lignes.push([vue.ajustement < 0 ? 'Remise convenue' : 'Ajustement convenu', vue.ajustement]);
  const soldeJours = +cond.soldeJours || 0;
  let soldeLimite = '';
  if (soldeJours && /^\d{4}-\d{2}-\d{2}$/.test(row.arrivee || '')) { const t = new Date(row.arrivee + 'T12:00:00Z'); t.setUTCDate(t.getUTCDate() - soldeJours); soldeLimite = t.toISOString().slice(0, 10); }
  const villa = row.bien !== 'appartement';
  const adultes = d.adultes != null ? +d.adultes : null, enfants = +d.enfants || 0;
  const pa = pm.adresses || {};
  const caution = +d.caution || +b.caution || 0;
  /* Séjour payé en une fois : plus de « solde » dans les articles, et la caution n'est pas une somme acquise */
  const toutRegle = t => t.replace('en même temps que le solde du séjour, par virement reçu avant l\'arrivée', 'en même temps que le prix du séjour, par virement')
    .replace('les sommes versées restent acquises au Bailleur', 'les sommes versées restent acquises au Bailleur, sauf la caution, qui est restituée au Preneur')
    .replace('ou versée par virement avec le solde', 'ou versée par virement avant l\'arrivée');
  const aujourdHui = new Date(Date.now() + 3600e3).toISOString().slice(0, 10);
  return {
    ref: row.ref, version: (d.adaptation && d.adaptation.version) || 1, bienNom: row.bienNom, date: aujourdHui,
    bailleur: { nom: pm.bailleur || '', passeport: pm.passeport || '' },
    adresse: pa[row.bien] || '',
    proprieteDe: villa ? 'Propriétaire de la villa située à' : 'Propriétaire de l\'appartement situé à',
    client: { nom: row.nom || '', email: row.email || '', tel: row.tel || '' },
    arrivee: row.arrivee, depart: row.depart, nuits,
    arriveeTxt: cond.arrivee ? `arrivée entre ${String(cond.arrivee).replace(/\s*[–-]\s*/, ' et ')}` : 'à partir de 16h',
    departTxt: cond.depart ? `départ ${cond.depart}` : 'départ avant 10h',
    personnes: +row.personnes || 0,
    detailVoyageurs: adultes != null ? `${adultes} adulte${adultes > 1 ? 's' : ''}${enfants ? `, ${enfants} enfant${enfants > 1 ? 's' : ''}` : ''}` : '',
    lignes, tva: '', tvaPct: est.tvaPct > 0 ? +est.tvaPct : 0, tvaMontant: est.tvaPct > 0 ? +est.tva || 0 : 0, horsTva: est.tvaPct > 0 ? +est.horsTva || 0 : 0,
    total: est.surDemande ? 0 : total, acompte, acomptePct: +cond.acomptePct || 30, soldeJours, soldeLimite, caution,
    titulaire: pm.titulaire || '', iban: pm.iban || '', bic: pm.bic || '', communication,
    lieu: condCfg.contratLieu || 'Bruxelles', nomHote: 'Maxine',
    articles: (total > 0 && acompte >= total ? toutRegle : x => x)(b.contrat || '[séjour]\n[prix]') + (d.adaptation && d.adaptation.conditions ? `\n# Conditions particulières\n${d.adaptation.conditions}\nEn cas de différence, ces conditions particulières l'emportent sur les autres articles du contrat.` : ''),
    signature: pm.signature || '', signatureDim: pm.signatureDim || null,
    champs: { capacite: b.max || '', caution, bien: row.bienNom }
  };
}
const q = $('Clic du propriétaire').first().json.query || {};
const R = Object.assign({}, $('Réglages décision').first().json);
const rows = $('Retrouver la demande').all().map(i => i.json).filter(r => r && r.ref);
let pm = {};
try { const v = $('Lire les coordonnées bancaires').first().json; if (v && v.value) pm = JSON.parse(v.value); } catch (e) { pm = {}; }
let cfg = {};
try { const r = $('Lire le modèle de contrat').first().json; if (r && r.content) cfg = JSON.parse(Buffer.from(r.content, 'base64').toString('utf8')); } catch (e) { cfg = {}; }
let contrat = null;
const site = siteNet(R.siteUrl);
/* Typographie : pas de coupure de ligne avant « ? », « ! » ou à l'intérieur des guillemets */
const typo = h => String(h || '').replace(/« /g, '«&nbsp;').replace(/ »/g, '&nbsp;»').replace(/ \?(?=[\s<]|$)/g, '&nbsp;?').replace(/ !(?=[\s<]|$)/g, '&nbsp;!');
const page = (titre, texte, ok) => typo( `<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(titre)}</title></head><body style="margin:0;background:#141618;color:#f6f2ea;font-family:${SERIF}"><div style="max-width:560px;margin:10vh auto;padding:32px;text-align:center"><img src="${site}/assets/mail/logo-vertical-or.png" width="150" alt="Maxine Resort" style="width:150px;height:auto"><h1 style="font-weight:normal;font-size:30px;margin:26px 0 14px">${esc(titre)}</h1><p style="line-height:1.7;color:#ddd;font-size:17px">${texte}</p><p style="color:#8a8378;font-size:13px;margin-top:40px;font-family:${SANS}">${ok ? 'Vous pouvez fermer cette page.' : 'Si vous pensez qu\'il s\'agit d\'une erreur, ouvrez à nouveau le lien depuis le mail le plus récent.'}</p></div></body></html>`);
const ko = (titre, texte) => [{ json: { valide: false, html: page(titre, texte, false), mails: [], bloque: null } }];
const action = String(q.a || '');
const row = rows[0];
/* Tests : une demande faite avec l'adresse de test revient à cette adresse, jamais chez le propriétaire */
if (row && R.testEmail && String(row.email).toLowerCase() === R.testEmail.toLowerCase()) R.proprietaireEmail = R.testEmail;
if (!row) return ko('Demande introuvable', 'Cette référence ne correspond à aucune demande.');
if (!q.j || String(q.j) !== String(row.jeton)) return ko('Lien non valide', 'Ce lien ne correspond pas à la demande. Utilisez les boutons du mail reçu.');
/* Avis : page de relecture (publier), puis mise en ligne (publier_ok) */
if (row.type === 'avis') {
  let a = {}; try { a = JSON.parse(row.donnees || '{}'); } catch (e) { a = {}; }
  const qui = String(row.nom || '').trim(), texte = String(a.message || '').trim(), n = Math.round(Math.max(1, Math.min(5, +a.note || 5)));
  const mois = /^\d{4}-\d{2}$/.test(a.mois || '') ? a.mois : String(row.createdAt || new Date().toISOString()).slice(0, 7);
  const url = `${site}/${row.bien === 'appartement' ? 'piles' : 'alicante'}`;
  if (row.statut === 'publie') return ko('Déjà en ligne', `L'avis de ${esc(qui)} est déjà sur le site. Pour le modifier ou l'enlever, passez par l'espace propriétaires, onglet Avis.`);
  if (!['publier', 'publier_ok', 'ignorer'].includes(action)) return ko('Action inconnue', 'Utilisez le bouton du mail.');
  if (action === 'ignorer') return [{ json: { valide: true, ref: row.ref, statut: 'non_publie', historique: `${row.historique || ''}\n${new Date().toISOString()} non_publie`.trim(), html: page('Avis non publié', `L'avis de <b>${esc(qui)}</b> ne sera pas sur le site. Pour le publier plus tard, cliquez sur « Publier cet avis » dans le même mail.`, true), mails: [], bloque: null, contrat: null, donnees: row.donnees } }];
  if (!['villa', 'appartement'].includes(row.bien) || !texte) return ko('Avis incomplet', 'Il manque la maison ou le texte. Ajoutez cet avis depuis l\'espace propriétaires, onglet Avis.');
  if (action === 'publier') {
    const b0 = String($('Clic du propriétaire').first().json.webhookUrl || '').split('?')[0] || String(R.decisionUrl || '');
    const ok = `${b0}?ref=${encodeURIComponent(row.ref)}&j=${row.jeton}&a=publier_ok`;
    return [{ json: { valide: false, html: page('Publier cet avis ?', `<span style="color:#C8A868">${'★'.repeat(n)}</span><span style="color:#4a4d50">${'★'.repeat(5 - n)}</span><br><i>${esc(texte).replace(/\n/g, '<br>')}</i><br>${esc(qui)}, ${esc(row.bienNom)}<br><a href="${ok}" style="display:inline-block;margin-top:22px;padding:14px 26px;background:#C8A868;color:#141618;text-decoration:none;font-family:${SANS};font-size:13px;font-weight:bold;letter-spacing:.08em;text-transform:uppercase;border-radius:3px">Oui, publier</a>`, true), mails: [], bloque: null } }];
  }
  const pr = qui.split(/\s+/)[0];
  const merci = { to: row.email, replyTo: R.proprietaireEmail, subject: `${qui.replace(/[\[\]\r\n]/g, '').slice(0, 60)}, votre avis sur ${row.bien === 'appartement' ? 'Piles' : 'Alicante'}`, html: enveloppe({ siteUrl: R.siteUrl, ref: row.ref, hero: heroPour(R.siteUrl, row.bien), titre: 'Votre avis est en ligne', sujet: 'Votre avis', apercu: 'Merci d\'avoir pris le temps de l\'écrire.', corps: p(`Bonjour ${esc(pr)},`) + p(`Votre avis est maintenant sur <a href="${url}" style="color:#A98B55">la page de ${esc(row.bienNom)}</a>. Merci d'avoir pris le temps de l'écrire.`) + signature(R.nomHote) }) };
  return [{ json: { valide: true, ref: row.ref, statut: 'publie', historique: `${row.historique || ''}\n${new Date().toISOString()} publie`.trim(), html: page('C\'est publié', `L'avis de <b>${esc(qui)}</b> sera <a href="${url}" style="color:#C8A868">sur le site</a> d'ici deux minutes environ. Pour le modifier ou l'enlever, passez par l'espace propriétaires, onglet Avis.`, true), mails: [merci], bloque: { ref: row.ref, avis: { bien: row.bien, nom: qui, mois, note: n, source: 'Séjour en direct', texte } }, contrat: null, donnees: row.donnees } }];
}
if (row.type !== 'demande') return ko('Rien à décider', 'Ce message n\'est pas une demande de séjour : répondez simplement par mail.');
const statut = String(row.statut || 'nouvelle');
const nom = row.nom || '', prenom = nom.split(/\s+/)[0];
let d = {}; try { d = JSON.parse(row.donnees || '{}'); } catch (e) { d = {}; }
const totalSite = +row.total || 0;
const num = v => { const s = String(v == null ? '' : v).replace(/[\s€\u00a0]/g, '').replace(',', '.'); if (s === '') return null; const n = Number(s); return isFinite(n) && n >= 0 ? Math.round(n * 100) / 100 : NaN; };
let erreurForm = '';
/* accepter_prix : accepter directement avec un prix convenu, le client ne voit que le bon montant */
if ((action === 'enregistrer' && statut === 'a_verifier') || (action === 'accepter_prix' && statut === 'nouvelle')) {
  const n = { total: num(q.total), acompte: num(q.acompte), caution: num(q.caution) };
  const txt = v => String(v || '').replace(/\r/g, '').trim().slice(0, 3000);
  if ([n.total, n.acompte, n.caution].some(x => Number.isNaN(x))) erreurForm = 'Un des montants n\'est pas un nombre. Revenez en arrière et écrivez par exemple 1250 ou 1250,50.';
  else if (n.acompte != null && n.acompte > (n.total != null ? n.total : totalSite) && (n.total != null ? n.total : totalSite) > 0) erreurForm = 'L\'acompte ne peut pas dépasser le total du séjour. Revenez en arrière pour corriger.';
  else {
    const nAd = {};
    const baseTotal = (d.estimation || {}).surDemande ? 0 : totalSite;
    if (n.total != null && n.total !== baseTotal) nAd.total = n.total;
    if (n.acompte != null) nAd.acompte = n.acompte;
    if (n.caution != null) nAd.caution = n.caution;
    const np = parseInt(String(q.personnes || '').trim(), 10);
    if (np > 0 && np <= 30 && np !== +row.personnes) nAd.personnes = np;
    if (txt(q.conditions)) nAd.conditions = txt(q.conditions);
    if (txt(q.message)) nAd.message = txt(q.message);
    nAd.version = action === 'accepter_prix' ? 1 : ((d.adaptation && d.adaptation.version) || 1) + 1;
    delete d.adaptation;
    nAd.le = new Date().toISOString(); d.adaptation = nAd;
  }
}
const dOrig = JSON.parse(JSON.stringify(d));
/* Adaptations faites par le propriétaire (bouton « Adapter ») : montant total, acompte, caution, conditions particulières, mot au client */
const ad = d.adaptation || null;
if (ad) {
  d.estimation = Object.assign({}, d.estimation || {}); d.conditions = Object.assign({}, d.conditions || {});
  const e = d.estimation, base = +row.total || 0, pctT = +e.tvaPct || +((cfg.conditions || {}).tvaPct) || 0;
  let t = base;
  if (ad.total != null && +ad.total !== base) {
    t = +ad.total;
    /* Le total saisi est TVA comprise ; l'estimation est stockée hors TVA (affichée TVA comprise par vueTTC) : l'ajustement est donc calculé hors TVA. */
    const htNouveau = pctT > 0 ? Math.round(t / (1 + pctT / 100) * 100) / 100 : t;
    let htAncien = pctT > 0 ? (+e.horsTva > 0 ? +e.horsTva : Math.round(base / (1 + pctT / 100) * 100) / 100) : base;
    /* Nombre de voyageurs changé : le supplément et la remise long séjour suivent, l'ajustement ne montre que le geste convenu. */
    if (ad.personnes && +ad.personnes !== +row.personnes && base > 0 && !e.surDemande) {
      const bc = ((cfg.biens || {})[row.bien]) || {}, n = +e.nuits || 0, avant = +e.supplement || 0, sej = +e.sejour || 0;
      const tarif = avant > 0 && +e.extraPers > 0 ? avant / e.extraPers : (+bc.supplementPers || 0) * n;
      const plus = Math.max(0, +ad.personnes - (+bc.persInclus || +ad.personnes)), supp = Math.round(plus * tarif * 100) / 100;
      const remise = +e.remise > 0 && sej + avant > 0 ? Math.round(e.remise * (sej + supp) / (sej + avant) * 100) / 100 : 0;
      const ht = Math.round((htAncien + supp - avant - remise + (+e.remise || 0)) * 100) / 100;
      if (htNouveau - ht < 1) { e.supplement = supp; e.extraPers = plus; if (+e.remise > 0) e.remise = remise; htAncien = ht; }
    }
    if (e.surDemande || !(base > 0)) { e.surDemande = false; e.prixConvenu = htNouveau; } else e.ajustement = Math.round((htNouveau - htAncien) * 100) / 100;
    if (pctT > 0) { e.tvaPct = pctT; e.horsTva = htNouveau; e.tva = Math.round((t - htNouveau) * 100) / 100; }
  }
  let a = +row.acompte || 0;
  if (ad.acompte != null) a = +ad.acompte; else if (t !== base) a = Math.round(t * (+d.conditions.acomptePct || 30) / 100);
  row.total = t; row.acompte = a;
  if (t > 0 && a > 0) d.conditions.acomptePct = Math.round(a / t * 100);
  if (ad.caution != null) d.caution = +ad.caution;
  if (ad.personnes) { const bc = ((cfg.biens || {})[row.bien]) || {}; if (+d.estimation.extraPers > 0 && +ad.personnes - (+bc.persInclus || 0) !== +d.estimation.extraPers) delete d.estimation.extraPers; row.personnes = ad.personnes; d.personnes = ad.personnes; delete d.adultes; delete d.enfants; }
}
const cond = d.conditions || {}, est = d.estimation || {};
/* Le site n'envoie pas le remboursement partiel : on le reprend dans les conditions publiées. */
if (cond.annulationJours && cond.annulationPartielleJours == null && cfg.conditions) { cond.annulationPartielleJours = cfg.conditions.annulationPartielleJours; cond.annulationPartiellePct = cfg.conditions.annulationPartiellePct; }
conditionsDuJour(cond, row.arrivee || '');
d.conditions = cond;
const total = +row.total || 0, acompte = +row.acompte || 0, solde = Math.max(0, total - acompte);
/* Tout en une fois (arrivée proche, ou acompte égal au total) : séjour et caution dans le même virement */
const cautionSej = +d.caution || 0, tout = total > 0 && acompte >= total, aPayer = tout ? total + cautionSej : acompte;
const avecCaution = tout && cautionSej > 0 ? ', caution comprise' : '';
const lePaiement = tout ? 'le paiement' : 'l\'acompte', LePaiement = tout ? 'Le paiement' : 'L\'acompte', votrePaiement = tout ? 'votre paiement' : 'votre acompte';
const detailPaiement = tout ? (cautionSej > 0 ? `séjour ${eur(total)} et caution ${eur(cautionSej)}` : 'séjour complet') : `${esc(cond.acomptePct || 30)} % du séjour`;
const quand = qd(row.arrivee, row.depart);
/* Même objet du début à la fin : les mails d'une demande restent dans une seule conversation */
const nomObjet = String(nom || '').replace(/[\[\]\r\n]/g, '').trim().slice(0, 60) || 'Bonjour', lieuObjet = row.bien === 'appartement' ? 'Piles' : row.bien === 'villa' ? 'Alicante' : 'Maxine Resort';
const objetClient = `${nomObjet}, votre séjour à ${lieuObjet} ${quand}`, objetProprio = `[Site] ${nomObjet}, ${lieuObjet} ${quand}`;
const hero = heroPour(R.siteUrl, row.bien);
const base = String($('Clic du propriétaire').first().json.webhookUrl || '').split('?')[0] || String(R.decisionUrl || '');
const lien = a => `${base}?ref=${encodeURIComponent(row.ref)}&j=${row.jeton}&a=${a}`;
const horodatage = new Date().toISOString();
const mails = [];
const env = o => enveloppe(Object.assign({ siteUrl: R.siteUrl, ref: row.ref }, o));
let nouveauStatut = statut, bloque = null, html = '';
const communication = String(pm.communication || '{nom} {arrivee} {depart}').replace('{nom}', nom.split(/\s+/).slice(-1)[0]).replace('{arrivee}', row.arrivee).replace('{depart}', row.depart).replace(/\s+/g, ' ').trim().slice(0, 140);
const aPm = !!(pm.iban && pm.titulaire);
const preSigne = !!(pm.signature && pm.bailleur);
const version = (d.adaptation && d.adaptation.version) || 1;
const nomFichierProprio = `Contrat ${row.ref} ${nom} - version ${version}.pdf`.replace(/[\\/:*?"<>|]/g, '');
const avertissements = () => (!aPm && acompte > 0 ? p(`<span style="color:#b00020"><b>Attention :</b> aucune coordonnée bancaire n'est enregistrée dans l'espace propriétaires (${esc(site)}/gestion/, carte « Coordonnées de paiement »). Le contrat et le mail partiront sans IBAN.</span>`) : '')
  + (!pm.bailleur || !(pm.adresses || {})[row.bien] ? p(`<span style="color:#b00020"><b>Contrat :</b> le nom du bailleur, le passeport ou l'adresse du logement ne sont pas encore remplis dans l'espace propriétaires (carte « Coordonnées de paiement », partie « Le bailleur »). Le contrat a des blancs à cet endroit.</span>`) : '')
  + (!pm.signature ? note('Votre signature n\'est pas encore dans l\'espace propriétaires, donc le contrat part sans elle.') : '');
const resumeAdaptation = () => {
  if (!ad) return '';
  const l = [];
  if (ad.total != null) l.push(`Total du séjour : <b>${eur(total)}</b>`);
  if (ad.acompte != null || ad.total != null) l.push(tout ? `À payer en une fois : <b>${eur(aPayer)}</b>${avecCaution}` : `Acompte : <b>${eur(acompte)}</b>`);
  if (ad.caution != null) l.push(`Caution : <b>${eur(d.caution)}</b>`);
  if (ad.personnes) l.push(`Voyageurs : <b>${esc(ad.personnes)}</b> (le contrat a une ligne par voyageur)`);
  if (ad.conditions) l.push(`Conditions particulières ajoutées au contrat :<br><i>${esc(ad.conditions).replace(/\n/g, '<br>')}</i>`);
  if (ad.message) l.push(`Votre mot pour ${esc(prenom)} :<br><i>${esc(ad.message).replace(/\n/g, '<br>')}</i>`);
  return l.length ? bloc(l.map(x => `<p style="${P};margin:0 0 8px;font-size:15px">${x}</p>`).join(''), 'Vos adaptations') : '';
};
const boutonsVerif = () => `<div style="margin:6px 0 10px">${btn(lien('envoyer'), `Envoyer à ${esc(prenom)}`)}${btn(lien('adapter'), 'Adapter le contrat', true)}</div>`;
const boutonLiberer = () => p(`Si ${esc(prenom)} ne donne plus de nouvelles ou ne vient plus, retirez l'option. Les dates redeviennent libres sur le site et ${esc(prenom)} reçoit un mot poli.`)
  + `<div style="margin:6px 0 18px">${btn(lien('liberer'), 'Retirer l\'option', true)}</div>`;
const mailVerification = (titre, intro) => ({ joindreContrat: true, nomContrat: nomFichierProprio, to: R.proprietaireEmail, replyTo: R.proprietaireEmail, subject: objetProprio, html: env({ kicker: 'Espace propriétaires', titre, sujet: 'Contrat à relire', pied: 'Envoyé par le site. ', apercu: `Relisez le contrat joint avant de l'envoyer à ${prenom}.`, corps:
  p(intro)
  + p(`Le contrat est en pièce jointe. Regardez surtout les dates, le nombre de voyageurs et les montants.${version > 1 ? ` Cette <b>version ${version}</b> remplace les précédentes.` : ''}`)
  + boutonsVerif()
  + note(`Si tout est bon, envoyez-le : ${esc(prenom)} le reçoit avec vos coordonnées bancaires. Sinon, adaptez-le : vous pouvez changer le prix, l'acompte ou la caution, et ajouter une condition ou un mot. Vous recevrez alors le nouveau contrat à relire.`)
  + resumeAdaptation() + avertissements()
  + bloc(recapSejour(d, row), 'Le séjour') + boutonLiberer() }) });
const mailsValidationClient = () => {
  let paiement = '';
  const tdP = `padding:4px 14px 4px 0;font-family:${SANS};font-size:13px;color:#7a7368;vertical-align:top;white-space:nowrap`, tdV = `padding:4px 0;font-family:${SERIF};font-size:15px;color:#141618`;
  if (acompte > 0 && aPm) {
    const epc = ['BCD', '002', '1', 'SCT', pm.bic || '', pm.titulaire, pm.iban, 'EUR' + aPayer.toFixed(2), '', '', communication].join('\n');
    const qr = 'https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=' + encodeURIComponent(epc);
    paiement = bloc(`<p style="${P};margin:0 0 12px;font-size:19px;color:#141618"><b>${tout ? 'À payer' : 'Acompte à verser'} : ${eur(aPayer)}</b> <span style="font-size:14px;color:#7a7368">(${detailPaiement})</span></p>
<table role="presentation" cellspacing="0" cellpadding="0" border="0"><tr><td style="${tdP}">Titulaire</td><td style="${tdV}">${esc(pm.titulaire)}</td></tr><tr><td style="${tdP}">IBAN</td><td style="${tdV}"><b>${esc(pm.iban.replace(/(.{4})/g, '$1 ').trim())}</b></td></tr>${pm.bic ? `<tr><td style="${tdP}">BIC</td><td style="${tdV}">${esc(pm.bic)}</td></tr>` : ''}<tr><td style="${tdP}">Communication</td><td style="${tdV}"><b>${esc(communication)}</b></td></tr></table>
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="margin-top:16px"><tr><td class="mr-q" style="vertical-align:middle;padding-right:16px"><p style="${P};margin:0;font-size:14px;color:#5a554c">Vous pouvez aussi scanner ce QR code avec votre application bancaire : le virement est déjà rempli.${pm.wero ? `<br><br>Ou par <b>Wero</b> (Belgique, Allemagne, France, Pays-Bas, Luxembourg) au <b>${esc(pm.wero)}</b>, avec la même communication.` : ''}</p></td><td class="mr-q" width="150" style="vertical-align:middle"><img src="${qr}" width="150" height="150" alt="QR code virement" style="display:block;border:6px solid #fff"></td></tr></table>`, tout ? 'Règlement du séjour' : 'Règlement de l\'acompte');
  } else if (acompte > 0) {
    paiement = bloc(`<p style="${P};margin:0"><b>${tout ? 'À payer' : 'Acompte à verser'} : ${eur(aPayer)}</b> (${detailPaiement}). Je vous envoie les coordonnées de virement dans un autre mail.</p>`, tout ? 'Règlement du séjour' : 'Règlement de l\'acompte');
  } else {
    paiement = bloc(`<p style="${P};margin:0">Pour ces dates, le prix est sur demande. Je vous envoie le montant et l'acompte dans un autre mail.</p>`, 'Tarif');
  }
  const signeur = pm.bailleur ? esc(pm.bailleur) : '';
  const etape = (n, h) => `<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="margin:0 0 14px"><tr><td width="38" style="vertical-align:top"><div style="width:28px;height:28px;line-height:28px;border-radius:14px;background:#141618;color:#C8A868;text-align:center;font-family:${SERIF};font-size:15px">${n}</div></td><td style="vertical-align:top;font-family:${SERIF};font-size:16px;line-height:1.6;color:#2a2c2e">${h}</td></tr></table>`;
  const etapes = bloc(
    (acompte > 0 ? etape(1, `<b>${tout ? 'Payez votre séjour' : 'Versez l\'acompte de'}</b><br><span style="font-size:30px;line-height:1.3;color:#141618;font-family:${SERIF}">${eur(aPayer)}</span><br><span style="font-family:${SANS};font-size:13px;color:#7a7368">${tout ? detailPaiement.charAt(0).toUpperCase() + detailPaiement.slice(1) : detailPaiement}, par virement${pm.wero ? ' ou par Wero' : ''}. Les coordonnées sont juste en dessous.</span>`) : '')
    + etape(acompte > 0 ? 2 : 1, `<b>Signez le contrat joint à ce mail.</b><br>Il est déjà rempli${preSigne ? ` et <b>signé par ${signeur}</b>` : ''}. Ajoutez votre numéro de passeport et votre adresse, écrivez « Lu et approuvé », signez, puis renvoyez-le-moi en réponse à ce mail. Une photo suffit.`)
    + `<p style="margin:4px 0 0;font-family:${SANS};font-size:13px;line-height:1.6;color:#5a554c">Vos dates sont en option : je les garde pour vous et personne d'autre ne peut les demander. Dès que ${votrePaiement} arrive, je vous confirme la réservation.</p>`,
    'Pour confirmer votre réservation');
  const mot = ad && ad.message ? bloc(`<p style="${P};margin:0;font-style:italic">${esc(ad.message).replace(/\n/g, '<br>')}</p>`, 'Un mot pour vous') : '';
  mails.push({ joindreContrat: true, to: row.email, replyTo: R.proprietaireEmail, subject: objetClient, html: env({ hero, titre: 'Votre contrat est prêt', sujet: tout ? 'Contrat et paiement' : 'Contrat et acompte', apercu: acompte > 0 ? `Le contrat est en pièce jointe, et ${lePaiement} est de ${eur(aPayer)}.` : 'Le contrat est en pièce jointe.', corps:
    p(`Bonjour ${esc(prenom)},`) + p(`Voici le contrat pour votre séjour à <b>${esc(row.bienNom)}</b> ${esc(quand)}.`)
    + mot + p(acompte > 0 ? 'Il vous reste deux choses à faire :' : 'Il vous reste à le signer :') + etapes + paiement + bloc(recapSejour(d, row), 'Votre séjour')
    + modalitesSolde(d, pm, total, acompte) + p('Une question ? Répondez à ce mail.') + signature(R.nomHote) }) });
  mails.push({ joindreContrat: true, nomContrat: nomFichierProprio, to: R.proprietaireEmail, replyTo: R.proprietaireEmail, subject: objetProprio, html: env({ kicker: 'Espace propriétaires', titre: `Contrat envoyé à ${esc(nom)}`, sujet: 'Contrat envoyé', apercu: 'Contrat envoyé. Le bouton à cliquer quand l\'argent arrive est dans ce mail.', pied: 'Envoyé par le site. ', corps:
    p(`<b>${esc(nom)}</b> vient de recevoir le contrat et vos coordonnées bancaires${acompte > 0 ? `, pour ${tout ? 'un paiement' : 'un acompte'} de <b>${eur(aPayer)}</b>${avecCaution}` : ''}. Votre copie du contrat est en pièce jointe.`)
    + bloc(recapSejour(d, row), 'Le séjour')
    + p(`Quand ${lePaiement} est sur votre compte, cliquez sur le bouton : ${esc(prenom)} reçoit sa confirmation et les dates sont bloquées sur le site.`)
    + `<div style="margin:6px 0 18px">${btn(lien('acompte'), `J'ai reçu ${lePaiement}`)}</div>`
    + boutonLiberer() }) });
};
/* Dates déjà prises ou en option pour quelqu'un d'autre (calendrier du site, lu à l'instant) : on ne promet pas deux fois la même maison */
const nuitFin = (() => { const f = new Date((row.depart || '') + 'T12:00:00Z'); if (isNaN(f)) return ''; f.setUTCDate(f.getUTCDate() - 1); return f.toISOString().slice(0, 10); })();
const conflit = statut === 'nouvelle' && row.arrivee && nuitFin ? ((((cfg.biens || {})[row.bien] || {}).bloque) || []).find(x => x.ref !== row.ref && x.debut <= nuitFin && x.fin >= row.arrivee) : null;
if (conflit && ['accepter', 'accepter_prix', 'adapter'].includes(action)) {
  const lendemain = new Date(conflit.fin + 'T12:00:00Z'); lendemain.setUTCDate(lendemain.getUTCDate() + 1);
  return ko(conflit.option ? 'Dates déjà en option' : 'Dates déjà prises', `Sur le site, ${esc(row.bienNom)} est déjà ${conflit.option ? 'en option' : 'bloquée'} ${esc(qd(conflit.debut, lendemain.toISOString().slice(0, 10)))} (${esc(conflit.ref ? `référence ${conflit.ref}` : conflit.note || 'sans note')}). Rien n'a été envoyé à ${esc(prenom)}.<br><br>${conflit.option ? `Pour donner ces dates à ${esc(prenom)}, retirez d'abord l'autre option : cherchez <b>${esc(conflit.ref || '')}</b> dans votre boîte mail, ouvrez le dernier mail du site et cliquez sur « Retirer l'option ». Revenez ensuite cliquer ici.` : `Si ce blocage n'est plus valable, enlevez-le dans l'espace propriétaires, puis revenez cliquer ici.`} Sinon, refusez la demande ou écrivez à ${esc(prenom)} pour proposer d'autres dates.`);
}
/* Prix sur demande : jamais d'accord ni de contrat sans montant */
const sansPrix = !(total > 0);
if (sansPrix && !erreurForm && ['accepter_prix', 'enregistrer', 'envoyer'].includes(action) && (statut === 'a_verifier' || (statut === 'nouvelle' && action === 'accepter_prix'))) return ko('Il manque le prix', action === 'envoyer' ? 'Le contrat n\'a pas encore de prix. Cliquez sur « Adapter le contrat » et indiquez le total du séjour.' : 'Indiquez le total du séjour. Revenez en arrière pour le compléter.');
const demanderPrix = action === 'accepter' && statut === 'nouvelle' && sansPrix;
if ((action === 'accepter' && !demanderPrix) || action === 'accepter_prix') {
  if (statut === 'a_verifier') return ko('Déjà accepté', `La demande de ${esc(nom)} est acceptée : le contrat est dans votre boîte mail, à relire.`);
  if (statut === 'acceptee') return ko('Déjà accepté', `La demande de ${esc(nom)} a déjà été acceptée et le contrat est parti.`);
  if (statut === 'acompte_recu') return ko('Déjà confirmé', `Le séjour de ${esc(nom)} est déjà confirmé (acompte reçu).`);
  if (statut === 'refusee') return ko('Déjà refusé', `La demande de ${esc(nom)} a été refusée. Pour revenir dessus, écrivez à ${esc(prenom)}.`);
  if (erreurForm) return ko('Montant non compris', erreurForm);
  nouveauStatut = 'a_verifier';
  { const f = new Date(row.depart + 'T12:00:00Z'); f.setUTCDate(f.getUTCDate() - 1); bloque = row.bien && row.arrivee && row.depart ? { bien: row.bien, debut: row.arrivee, fin: f.toISOString().slice(0, 10), note: `Option ${row.ref}`, ref: row.ref, option: true } : null; }
  contrat = donneesContrat(row, d, pm, cfg, communication);
  mails.push({ to: row.email, replyTo: R.proprietaireEmail, subject: objetClient, html: env({ hero, titre: `Bonne nouvelle ${esc(prenom)}, c'est libre`, sujet: 'Bonne nouvelle', apercu: 'Je garde vos dates et je vous envoie le contrat très vite.', corps:
    p(`Bonjour ${esc(prenom)},`) + p(`<b>${esc(row.bienNom)}</b> est libre ${esc(quand)}, et ce sera un plaisir de vous y accueillir.`)
    + (ad && ad.total != null ? p(`Comme convenu, le séjour est à <b>${eur(total)}</b>, TVA comprise.`) : '')
    + bloc((acompte > 0 ? `<p style="${P};margin:0 0 6px">${tout ? `${cond.toutDeSuite ? 'Comme votre arrivée est proche, le' : 'Le'} séjour se paie <b>en une fois</b>${avecCaution} :` : `Pour réserver, je vous demande un <b>acompte de ${esc(cond.acomptePct || 30)} %</b> :`}</p><p style="margin:0 0 14px;font-family:${SERIF};font-size:30px;line-height:1.3;color:#141618">${eur(aPayer)}</p>` : '')
      + `<p style="${P};margin:0">Je relis votre <b>contrat</b> et je vous l'envoie dans un second mail, avec les <b>coordonnées bancaires</b>. Comptez quelques heures, au plus tard demain.</p>`
      + `<p style="${P};margin:14px 0 0">En attendant, <b>vos dates sont en option</b> : je les garde pour vous et personne d'autre ne peut les demander. La réservation est définitive dès que ${lePaiement} est arrivé.</p>`
      + (acompte > 0 ? `<p style="margin:10px 0 0;font-family:${SANS};font-size:13px;line-height:1.6;color:#5a554c">Attendez ce second mail avant de faire le virement : vous y trouverez l'IBAN et la communication à indiquer.</p>` : ''), 'La suite')
    + bloc(recapSejour(d, row), 'Votre séjour')
    + p('Une question ? Répondez à ce mail.') + signature(R.nomHote) }) });
  mails.push(mailVerification(`Le contrat de ${esc(nom)} est à relire`, `Vous avez accepté la demande de <b>${esc(nom)}</b>. ${esc(prenom)} sait que c'est libre${acompte > 0 ? `, ${tout ? `qu'il y a <b>${eur(aPayer)}</b> à payer en une fois${avecCaution}` : `que l'acompte est de <b>${eur(acompte)}</b>`}` : ''} et que le contrat arrive. <b>Il ne part que quand vous cliquez sur « Envoyer ».</b> Sur le site, les dates sont déjà en option.`));
  html = page('C\'est noté', `<b>${esc(nom)}</b> vient de recevoir la bonne nouvelle${acompte > 0 ? `, avec le montant ${tout ? 'à payer' : 'de l\'acompte'} (${eur(aPayer)})` : ''}. Le contrat est dans votre boîte mail : relisez-le, puis envoyez-le ou adaptez-le.`, true);
} else if (action === 'adapter' || action === 'enregistrer' || demanderPrix) {
  if (statut === 'acceptee' || statut === 'acompte_recu') return ko('Contrat déjà envoyé', `Le contrat de ${esc(nom)} est déjà parti. Pour un changement, écrivez à ${esc(prenom)}.`);
  if (statut === 'refusee') return ko('Déjà refusé', `La demande de ${esc(nom)} a été refusée. Pour revenir dessus, écrivez à ${esc(prenom)}.`);
  /* Ce que vaut une personne en plus, pour adapter le total sans calculer */
  const bienCfg = ((cfg.biens || {})[row.bien]) || {}, nuitsSej = +est.nuits || 0, supp1 = (+bienCfg.supplementPers || 0) * nuitsSej * (1 + (+((cfg.conditions || {}).tvaPct) || 0) / 100);
  const aideSupp = supp1 > 0 && !est.surDemande ? ` Le site compte ${eur(supp1)} par personne au-delà de ${esc(bienCfg.persInclus)}${+est.remise > 0 ? ', avant la remise long séjour' : ''}.` : '';
  const direct = statut === 'nouvelle' && (action === 'adapter' || demanderPrix);
  const titreForm = !direct ? 'Adapter le contrat' : sansPrix ? 'Accepter et indiquer le prix' : 'Accepter avec un autre prix';
  if (statut !== 'a_verifier' && !direct) return ko('Pas encore accepté', 'Acceptez d\'abord la demande depuis le premier mail.');
  if (action === 'enregistrer') {
    if (erreurForm) return ko('Montant non compris', erreurForm);
    nouveauStatut = 'a_verifier';
    contrat = donneesContrat(row, d, pm, cfg, communication);
    mails.push(mailVerification(`Le nouveau contrat de ${esc(nom)}`, `Vos changements sont enregistrés. <b>Le contrat ne part que quand vous cliquez sur « Envoyer ».</b>`));
    html = page('C\'est enregistré', `La version ${version} du contrat est dans votre boîte mail. Relisez-la, puis envoyez-la ou adaptez-la encore.`, true);
  } else {
  /* Formulaire d'adaptation */
  const estO = dOrig.estimation || {};
  const champ = (id, lib, val, aide, ph) => `<label style="display:block;margin:0 0 18px;text-align:left"><span style="display:block;font-family:${SANS};font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:#C8A868;margin-bottom:6px">${lib}</span><input name="${id}" value="${esc(val)}" placeholder="${esc(ph || '')}" inputmode="decimal" style="width:100%;box-sizing:border-box;padding:12px;border:1px solid #3a3d40;background:#1f2225;color:#f6f2ea;font-size:17px;font-family:${SERIF}"><span style="display:block;font-family:${SANS};font-size:12px;color:#8a8378;margin-top:5px">${aide}</span></label>`;
  const zone = (id, lib, val, aide) => `<label style="display:block;margin:0 0 18px;text-align:left"><span style="display:block;font-family:${SANS};font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:#C8A868;margin-bottom:6px">${lib}</span><textarea name="${id}" rows="4" style="width:100%;box-sizing:border-box;padding:12px;border:1px solid #3a3d40;background:#1f2225;color:#f6f2ea;font-size:16px;font-family:${SERIF};line-height:1.5">${esc(val)}</textarea><span style="display:block;font-family:${SANS};font-size:12px;color:#8a8378;margin-top:5px">${aide}</span></label>`;
  const formHtml = `<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${titreForm}</title></head><body style="margin:0;background:#141618;color:#f6f2ea;font-family:${SERIF}"><div style="max-width:560px;margin:6vh auto;padding:28px"><div style="text-align:center"><img src="${site}/assets/mail/logo-vertical-or.png" width="120" alt="Maxine Resort" style="width:120px;height:auto"><h1 style="font-weight:normal;font-size:28px;margin:22px 0 8px">${titreForm}</h1><p style="color:#ddd;line-height:1.6;margin:0 0 26px">${esc(nom)} · ${esc(row.bienNom)}<br>${esc(quand)}</p></div>
<form method="get" action="${esc(base)}"><input type="hidden" name="ref" value="${esc(row.ref)}"><input type="hidden" name="j" value="${esc(row.jeton)}"><input type="hidden" name="a" value="${direct ? 'accepter_prix' : 'enregistrer'}">
${champ('total', 'Total du séjour (€)', total > 0 ? total : '', estO.surDemande ? 'Prix « sur demande » : indiquez le prix convenu, TVA comprise.' : `Prix calculé par le site : ${eur(totalSite)}, TVA comprise. Changez-le pour une remise ou un prix convenu.`)}
${champ('acompte', 'Acompte (€)', ad && ad.acompte != null ? ad.acompte : '', (dOrig.conditions || {}).toutDeSuite ? 'L\'arrivée est proche : laissez vide pour que tout soit payé en une fois, ou écrivez un acompte.' : `Laissez vide pour ${esc((dOrig.conditions || {}).acomptePct || 30)} % du total${acompte > 0 ? ` (actuellement ${eur(acompte)})` : ''}.`, acompte > 0 ? String(acompte) : '')}
${champ('personnes', 'Nombre de voyageurs', row.personnes || '', 'Le contrat prévoit une ligne par voyageur (nom, date de naissance, pièce d\'identité). Si le nombre change le prix, adaptez aussi le total.' + aideSupp)}
${champ('caution', 'Caution (€)', +d.caution > 0 ? d.caution : '', 'Versée avec le solde, rendue après l\'état des lieux.')}
${zone('conditions', 'Condition particulière (dans le contrat)', (ad && ad.conditions) || '', 'Ajoutée au contrat comme article « Conditions particulières ». Exemple : animal accepté, arrivée tardive offerte, lit bébé fourni.')}
${zone('message', `Un mot pour ${esc(prenom)} (dans le mail)`, (ad && ad.message) || '', 'Facultatif. Affiché en haut du mail qui accompagne le contrat.')}
<button type="submit" style="width:100%;padding:15px;border:0;background:#C8A868;color:#141618;font-family:${SANS};font-size:14px;letter-spacing:.12em;text-transform:uppercase;cursor:pointer">${direct ? 'Accepter à ce prix' : 'Enregistrer et revoir le contrat'}</button></form>
<p style="color:#8a8378;font-size:13px;line-height:1.6;margin-top:26px;font-family:${SANS}">${direct ? `${esc(prenom)} reçoit tout de suite la bonne nouvelle avec ce prix. Le contrat, lui, arrive d'abord chez vous pour relecture.` : 'Rien ne part encore : vous recevez d\'abord le nouveau contrat à relire.'} Pour changer le texte habituel du contrat (articles, conditions générales), passez par l'espace propriétaires, onglet de chaque logement.</p></div></body></html>`;
  return [{ json: { valide: false, html: formHtml, mails: [], bloque: null } }];
  }
} else if (action === 'envoyer') {
  if (statut === 'acceptee' || statut === 'acompte_recu') return ko('Déjà envoyé', `Le contrat de ${esc(nom)} est déjà parti.`);
  if (statut !== 'a_verifier') return ko('Pas encore accepté', 'Acceptez d\'abord la demande depuis le premier mail.');
  nouveauStatut = 'acceptee';
  contrat = donneesContrat(row, d, pm, cfg, communication);
  mailsValidationClient();
  html = page('Contrat envoyé', `<b>${esc(nom)}</b> a reçu le contrat et vos coordonnées bancaires${acompte > 0 ? `, pour ${tout ? 'un paiement' : 'un acompte'} de ${eur(aPayer)}${avecCaution}` : ''}. Vous avez une copie dans votre boîte mail, avec le bouton à cliquer quand ${lePaiement} arrive.`, true);
} else if (action === 'refuser') {
  if (statut === 'refusee') return ko('Déjà refusé', `La demande de ${esc(nom)} a déjà été refusée.`);
  if (statut === 'acompte_recu') return ko('Séjour déjà confirmé', `${LePaiement} de ${esc(nom)} a été marqué comme reçu. Pour annuler, écrivez à ${esc(prenom)}.`);
  if (statut === 'a_verifier' || statut === 'acceptee') bloque = { bien: row.bien, ref: row.ref, retirer: true };
  nouveauStatut = 'refusee';
  mails.push({ to: row.email, replyTo: R.proprietaireEmail, subject: objetClient, html: env({ hero, titre: 'Ces dates ne sont pas possibles', sujet: 'Votre demande', apercu: 'Si vos dates peuvent bouger, dites-le-moi.', corps:
    p(`Bonjour ${esc(prenom)},`) + p(`Merci pour votre demande. Malheureusement, je ne peux pas vous accueillir à <b>${esc(row.bienNom)}</b> ${esc(quand)}.`)
    + p(`Si vos dates peuvent bouger, dites-le-moi : je regarde ce qui est libre juste avant ou juste après, ou dans notre autre maison.`) + signature(R.nomHote) }) });
  html = page('Demande refusée', `${esc(nom)} vient de recevoir un mot poli.${bloque ? ' L\'option sur ces dates est retirée du site.' : ''}`, true);
} else if (action === 'liberer' || action === 'liberer_ok') {
  if (statut === 'option_retiree') return ko('Option déjà retirée', `L'option de ${esc(nom)} a déjà été retirée : les dates sont libres sur le site.`);
  if (statut === 'refusee') return ko('Déjà refusé', `La demande de ${esc(nom)} a été refusée : il n'y a pas d'option sur ces dates.`);
  if (statut === 'acompte_recu') return ko('Séjour déjà confirmé', `${LePaiement} de ${esc(nom)} a été marqué comme reçu. Pour annuler, écrivez à ${esc(prenom)}.`);
  if (statut !== 'a_verifier' && statut !== 'acceptee') return ko('Pas d\'option', `La demande de ${esc(nom)} n'a pas encore été acceptée : il n'y a pas d'option à retirer.`);
  if (action === 'liberer') {
    /* Page de confirmation : rien ne change tant que le propriétaire n'a pas cliqué (évite les clics accidentels ou les liens ouverts par un antivirus). */
    const confirmer = `<a href="${lien('liberer_ok')}" style="display:inline-block;margin-top:18px;padding:14px 26px;background:#C8A868;color:#141618;text-decoration:none;font-family:${SANS};font-size:13px;font-weight:bold;letter-spacing:.08em;text-transform:uppercase;border-radius:3px">Oui, retirer l'option</a>`;
    return [{ json: { valide: false, html: page('Retirer l\'option ?', `<b>${esc(nom)}</b> avait une option ${esc(quand)}. Les dates redeviendront libres sur le site et ${esc(prenom)} recevra un mot poli.<br>${confirmer}`, true), mails: [], bloque: null } }];
  }
  nouveauStatut = 'option_retiree';
  bloque = { bien: row.bien, ref: row.ref, retirer: true };
  mails.push({ to: row.email, replyTo: R.proprietaireEmail, subject: objetClient, html: env({ hero, titre: 'Vos dates ne sont plus en option', sujet: 'Votre option', apercu: 'Si vous voulez toujours venir, dites-le-moi.', corps:
    p(`Bonjour ${esc(prenom)},`) + p(`Je vous gardais <b>${esc(row.bienNom)}</b> ${esc(quand)} en attendant ${votrePaiement}. Je ne l'ai pas reçu, alors j'ai remis ces dates en ligne.`)
    + p('Si c\'est un oubli ou si vous voulez toujours venir, répondez à ce mail. Si c\'est encore libre, on reprend votre réservation.') + signature(R.nomHote) }) });
  mails.push({ to: R.proprietaireEmail, replyTo: R.proprietaireEmail, subject: objetProprio, html: env({ kicker: 'Espace propriétaires', titre: `L'option de ${esc(nom)} est retirée`, sujet: 'Option retirée', apercu: 'Option retirée, les dates sont de nouveau libres.', pied: 'Envoyé par le site. ', corps:
    p(`Les dates ${esc(quand)} sont de nouveau libres sur le site, d'ici deux minutes environ. ${esc(prenom)} a reçu un mot poli.`) + bloc(recapSejour(d, row), 'Le séjour') }) });
  html = page('Option retirée', `Les dates ${esc(quand)} sont de nouveau libres sur le site, d'ici deux minutes environ. ${esc(prenom)} a reçu un mot poli.`, true);
} else if (action === 'acompte') {
  if (statut === 'acompte_recu') return ko('Déjà confirmé', `Le séjour de ${esc(nom)} est déjà confirmé.`);
  if (statut === 'a_verifier') return ko('Contrat pas encore envoyé', 'Le contrat est encore à relire : envoyez-le d\'abord depuis le mail « Contrat à relire ».');
  if (statut !== 'acceptee') return ko('Demande pas encore acceptée', 'Acceptez d\'abord la demande depuis le premier mail, puis marquez l\'acompte reçu.');
  nouveauStatut = 'acompte_recu';
  const fin = new Date(row.depart + 'T12:00:00Z'); fin.setUTCDate(fin.getUTCDate() - 1);
  bloque = row.bien && row.arrivee && row.depart ? { bien: row.bien, debut: row.arrivee, fin: fin.toISOString().slice(0, 10), note: `Réservé ${row.ref}`, ref: row.ref } : null;
  mails.push({ to: row.email, replyTo: R.proprietaireEmail, subject: objetClient, html: env({ hero, titre: 'Votre séjour est confirmé', sujet: 'Séjour confirmé', apercu: `J'ai bien reçu ${votrePaiement}, merci.`, corps:
    p(`Bonjour ${esc(prenom)},`) + p(`J'ai bien reçu ${votrePaiement}${acompte > 0 ? ` de <b>${eur(aPayer)}</b>${avecCaution}` : ''}, merci ! Votre séjour à <b>${esc(row.bienNom)}</b> ${esc(quand)} est <b>confirmé</b>.${tout ? ' Tout est réglé, vous n\'avez plus rien à payer pour le séjour.' : total > 0 ? ' Voici ce qu\'il reste à régler :' : ''}`)
    + bloc(recapSejour(d, row, { acompteRecu: true }), 'Votre séjour') + modalitesSolde(d, pm, total, acompte)
    + p('Si vous ne m\'avez pas encore renvoyé le <b>contrat signé</b>, envoyez-le en réponse à ce mail (une photo suffit).') + p('Je vous recontacte quelques jours avant votre arrivée pour organiser l\'accueil.') + signature(R.nomHote) }) });
  mails.push({ to: R.proprietaireEmail, replyTo: R.proprietaireEmail, subject: objetProprio, html: env({ kicker: 'Espace propriétaires', titre: `Le séjour de ${esc(nom)} est confirmé`, sujet: 'Séjour confirmé', apercu: (tout ? 'Paiement reçu' : 'Acompte reçu') + ', séjour confirmé, dates bloquées sur le site.', pied: 'Envoyé par le site. ', corps:
    p(`Vous avez reçu ${lePaiement}${acompte > 0 ? ` de <b>${eur(aPayer)}</b>${avecCaution}` : ''}. ${esc(prenom)} vient de recevoir sa confirmation${bloque ? ', et les dates sont bloquées sur le site' : ''}.`)
    + bloc(recapSejour(d, row, { acompteRecu: true }), 'Le séjour')
    + (tout ? p(`Tout est payé${cautionSej > 0 ? `. Pensez à rendre la caution de ${eur(cautionSej)} après l'état des lieux` : ''}.`) : total > 0 ? p(`Il vous reste à recevoir <b>${eur(solde)}</b>${+d.caution > 0 ? `, plus la caution de ${eur(d.caution)}` : ''}, par virement avant l'arrivée.`) : '') }) });
  html = page('Séjour confirmé', `${esc(nom)} vient de recevoir sa confirmation${bloque ? `, et les dates ${esc(quand)} sont bloquées sur le site` : ''}. Vous avez un récapitulatif dans votre boîte mail.`, true);
} else {
  return ko('Action inconnue', 'Ce lien est incomplet. Utilisez les boutons du mail.');
}
mails.forEach(m => { m.html = typo(m.html); });
return [{ json: { valide: true, ref: row.ref, statut: nouveauStatut, historique: `${row.historique || ''}\n${horodatage} ${action === 'enregistrer' ? 'adaptation' : nouveauStatut}`.trim(), html, mails, bloque, contrat, donnees: JSON.stringify(dOrig) } }];
