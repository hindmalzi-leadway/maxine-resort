const fLong = iso => { if (!/^\d{4}-\d{2}-\d{2}$/.test(iso || '')) return iso || ''; const d = new Date(iso + 'T12:00:00Z'); return d.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).replace(/(^| )1 (?=[a-zéû])/, '$11er '); };
let PDF_W = null, LOGO_JPG = null, LOGO_DIM = null;
/* ---------- Mini moteur PDF (polices standard Times / Helvetica, WinAnsi) ---------- */
const PDF_FONTS = { R: ['F1', 'Times-Roman'], B: ['F2', 'Times-Bold'], I: ['F3', 'Times-Italic'], H: ['F4', 'Helvetica'], HB: ['F5', 'Helvetica-Bold'] };
const PDF_MAP = { '€': 128, '‚': 130, 'ƒ': 131, '„': 132, '…': 133, '†': 134, '‡': 135, 'ˆ': 136, '‰': 137, 'Š': 138, '‹': 139, 'Œ': 140, 'Ž': 142, '‘': 145, '’': 146, '“': 147, '”': 148, '•': 149, '–': 150, '—': 151, '˜': 152, '™': 153, 'š': 154, '›': 155, 'œ': 156, 'ž': 158, 'Ÿ': 159, '\u202f': 160, '\u2009': 32, '\u2007': 32, '✓': 0 };
function pdfCodes(s) {
  const out = [];
  for (const ch of String(s)) {
    let c = ch.codePointAt(0);
    if (PDF_MAP[ch] !== undefined) c = PDF_MAP[ch];
    else if (c > 255 || (c < 32 && c !== 9)) c = 63;
    if (c === 9) c = 32;
    if (c) out.push(c);
  }
  return out;
}
function pdfWidth(s, f, size) {
  const w = PDF_W[f]; let t = 0;
  for (const c of pdfCodes(s)) t += (c === 160 ? w[0] : (w[c - 32] || w[0]));
  return t * size / 1000;
}
function pdfStr(s) {
  let o = '(';
  for (const c of pdfCodes(s)) {
    if (c === 40 || c === 41 || c === 92) o += '\\' + String.fromCharCode(c);
    else if (c < 127) o += String.fromCharCode(c);
    else o += '\\' + c.toString(8).padStart(3, '0');
  }
  return o + ')';
}
const hexRgb = h => { h = h.replace('#', ''); return [0, 2, 4].map(i => (parseInt(h.substr(i, 2), 16) / 255).toFixed(3)).join(' '); };

function PdfDoc() {
  this.W = 595.28; this.H = 841.89; this.pages = []; this.page = null; this.images = {};
}
PdfDoc.prototype.addPage = function () { this.page = []; this.pages.push(this.page); return this.page; };
PdfDoc.prototype.text = function (x, y, s, f, size, color, spacing) {
  this.page.push(`BT /${PDF_FONTS[f][0]} ${size} Tf ${hexRgb(color || '#1d1f21')} rg ${spacing ? spacing + ' Tc ' : ''}1 0 0 1 ${x.toFixed(2)} ${y.toFixed(2)} Tm ${pdfStr(s)} Tj ${spacing ? '0 Tc ' : ''}ET`);
};
PdfDoc.prototype.line = function (x1, y1, x2, y2, w, color, dash) {
  this.page.push(`q ${hexRgb(color || '#000000')} RG ${w} w ${dash ? '[' + dash + '] 0 d ' : ''}${x1.toFixed(2)} ${y1.toFixed(2)} m ${x2.toFixed(2)} ${y2.toFixed(2)} l S Q`);
};
PdfDoc.prototype.rect = function (x, y, w, h, fill, stroke, lw) {
  let s = 'q ';
  if (fill) s += hexRgb(fill) + ' rg ';
  if (stroke) s += hexRgb(stroke) + ' RG ' + (lw || 0.5) + ' w ';
  s += `${x.toFixed(2)} ${y.toFixed(2)} ${w.toFixed(2)} ${h.toFixed(2)} re ${fill && stroke ? 'B' : fill ? 'f' : 'S'} Q`;
  this.page.push(s);
};
PdfDoc.prototype.addImage = function (nom, b64, dim) { this.images[nom] = { data: Buffer.from(b64, 'base64'), w: dim[0], h: dim[1] }; };
PdfDoc.prototype.image = function (x, y, w, h, nom) { this.page.push(`q ${w.toFixed(2)} 0 0 ${h.toFixed(2)} ${x.toFixed(2)} ${y.toFixed(2)} cm /${nom || 'Im1'} Do Q`); };
PdfDoc.prototype.build = function (titre) {
  const objs = [];
  const add = s => { objs.push(s); return objs.length; };
  const catalog = add(null), pagesId = add(null);
  const fontIds = {};
  for (const k of Object.keys(PDF_FONTS)) fontIds[k] = add(`<< /Type /Font /Subtype /Type1 /BaseFont /${PDF_FONTS[k][1]} /Encoding /WinAnsiEncoding >>`);
  const xo = Object.keys(this.images).map(k => { const im = this.images[k]; return `/${k} ${add({ dict: `<< /Type /XObject /Subtype /Image /Width ${im.w} /Height ${im.h} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${im.data.length} >>`, data: im.data })} 0 R`; }).join(' ');
  const fontRes = Object.keys(PDF_FONTS).map(k => `/${PDF_FONTS[k][0]} ${fontIds[k]} 0 R`).join(' ');
  const kids = [];
  for (const pg of this.pages) {
    const content = Buffer.from(pg.join('\n'), 'latin1');
    const cId = add({ dict: `<< /Length ${content.length} >>`, data: content });
    kids.push(add(`<< /Type /Page /Parent ${pagesId} 0 R /MediaBox [0 0 ${this.W} ${this.H}] /Resources << /Font << ${fontRes} >> /XObject << ${xo} >> >> /Contents ${cId} 0 R >>`));
  }
  objs[catalog - 1] = `<< /Type /Catalog /Pages ${pagesId} 0 R >>`;
  objs[pagesId - 1] = `<< /Type /Pages /Kids [${kids.map(k => k + ' 0 R').join(' ')}] /Count ${kids.length} >>`;
  const info = add(`<< /Title ${pdfStr(titre || 'Contrat')} /Author (Maxine Resort) /Producer (Maxine Resort) >>`);
  const parts = [Buffer.from('%PDF-1.4\n%\xe2\xe3\xcf\xd3\n', 'latin1')];
  let pos = parts[0].length; const offs = [];
  objs.forEach((o, i) => {
    offs.push(pos);
    let b;
    if (typeof o === 'string') b = Buffer.from(`${i + 1} 0 obj\n${o}\nendobj\n`, 'latin1');
    else b = Buffer.concat([Buffer.from(`${i + 1} 0 obj\n${o.dict}\nstream\n`, 'latin1'), o.data, Buffer.from('\nendstream\nendobj\n', 'latin1')]);
    parts.push(b); pos += b.length;
  });
  let xref = `xref\n0 ${objs.length + 1}\n0000000000 65535 f \n` + offs.map(o => String(o).padStart(10, '0') + ' 00000 n \n').join('');
  xref += `trailer\n<< /Size ${objs.length + 1} /Root ${catalog} 0 R /Info ${info} 0 R >>\nstartxref\n${pos}\n%%EOF\n`;
  parts.push(Buffer.from(xref, 'latin1'));
  return Buffer.concat(parts);
};

/* ---------- Contrat de location ---------- */
const C_ENCRE = '#1d1f21', C_GRIS = '#6f6a61', C_OR = '#B0915A', C_FILET = '#E4DCCB', C_SABLE = '#F6F2EA';
const eurPdf = n => { const v = Math.round(+n || 0); return String(v).replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0') + '\u00a0€'; };
const datePdf = iso => (fLong(iso) || '').replace(/^./, c => c.toUpperCase());

/* Découpe un texte « riche » (**gras**) en mots avec leur police */
function motsRiches(txt, base, gras) {
  const mots = []; let bold = false;
  String(txt).split(/(\*\*)/).forEach(seg => {
    if (seg === '**') { bold = !bold; return; }
    seg.split(/ +/).forEach(m => { if (m !== '') mots.push({ t: m, f: bold ? gras : base }); });
  });
  return mots;
}

function contratPDF(c) {
  const doc = new PdfDoc();
  const M = 62, L = doc.W - 2 * M, BAS = 72;
  let y = 0;
  const page = (premiere) => {
    doc.addPage();
    y = doc.H - 56;
    if (!premiere) {
      doc.text(M, y, 'MAXINE RESORT', 'HB', 7, C_OR, 1.6);
      const t = `Contrat de location · ${c.ref}`; doc.text(M + L - pdfWidth(t, 'H', 7.5), y, t, 'H', 7.5, C_GRIS);
      doc.line(M, y - 8, M + L, y - 8, 0.4, C_FILET);
      y -= 34;
    }
  };
  const place = h => { if (y - h < BAS) page(false); };

  /* paragraphe justifié, avec retrait et puce éventuels */
  const para = (txt, o) => {
    o = o || {};
    const size = o.size || 10.4, lead = o.lead || size * 1.42, f = o.f || 'R', fb = o.fb || 'B';
    const x0 = M + (o.indent || 0), larg = L - (o.indent || 0);
    const mots = motsRiches(txt, f, fb);
    const sp = pdfWidth(' ', f, size);
    const lignes = []; let cur = [], w = 0;
    mots.forEach(m => {
      const mw = pdfWidth(m.t, m.f, size);
      if (cur.length && w + sp + mw > larg) { lignes.push(cur); cur = []; w = 0; }
      w += (cur.length ? sp : 0) + mw; cur.push(Object.assign({ w: mw }, m));
    });
    if (cur.length) lignes.push(cur);
    lignes.forEach((ln, i) => {
      place(lead);
      if (i === 0 && o.puce) doc.text(x0 - 12, y - size, '•', 'R', size, C_OR);
      const total = ln.reduce((a, m) => a + m.w, 0);
      const der = i === lignes.length - 1;
      const gap = !der && ln.length > 1 && o.justifie !== false ? (larg - total) / (ln.length - 1) : sp;
      let x = o.centre ? M + (L - (total + sp * (ln.length - 1))) / 2 : x0;
      ln.forEach(m => { doc.text(x, y - size, m.t, m.f, size, o.color || C_ENCRE); x += m.w + gap; });
      y -= lead;
    });
    y -= (o.apres != null ? o.apres : 5);
  };
  const titreArticle = (n, t) => {
    place(60);
    y -= 8;
    doc.text(M, y - 7, `ARTICLE ${n}`, 'HB', 7, C_OR, 1.4);
    y -= 12;
    doc.text(M, y - 13, t, 'R', 13.5, C_ENCRE);
    y -= 24;
  };
  const ligneMontant = (lib, val, o) => {
    o = o || {};
    const size = o.size || 10.4, h = o.h || 19;
    place(h + 2);
    if (o.total) { doc.line(M, y, M + L, y, 1, C_OR); }
    const f = o.gras ? 'B' : 'R';
    doc.text(M + 4, y - size - 4, lib, f, size, o.color || C_ENCRE);
    if (o.note) doc.text(M + 4 + pdfWidth(lib, f, size) + 6, y - size - 4, o.note, 'I', size - 1.2, C_GRIS);
    if (val) doc.text(M + L - 4 - pdfWidth(val, f, size), y - size - 4, val, f, size, o.color || C_ENCRE);
    y -= h;
    if (!o.total && !o.sansFilet) doc.line(M, y + 2, M + L, y + 2, 0.4, C_FILET);
  };
  const boite = (x, w, titre, lignes, hauteur) => {
    const top = y;
    doc.rect(x, top - hauteur, w, hauteur, C_SABLE);
    doc.line(x, top, x + w, top, 1.2, C_OR);
    doc.text(x + 14, top - 20, titre, 'HB', 7.2, C_OR, 1.4);
    let yy = top - 38;
    lignes.forEach(l => {
      if (l.vide) { doc.text(x + 14, yy, l.lib, 'H', 7.8, C_GRIS); doc.line(x + 14 + pdfWidth(l.lib, 'H', 7.8) + 4, yy - 1.5, x + w - 14, yy - 1.5, 0.5, '#B9B2A4', '1 2'); yy -= 19; return; }
      doc.text(x + 14, yy, l.t, l.f || 'R', l.size || 10.2, l.color || C_ENCRE); yy -= l.lead || 14.5;
    });
  };

  /* ---- Page 1 : en-tête ---- */
  doc.addImage('Im1', LOGO_JPG, LOGO_DIM);
  let sig = false;
  if (c.signature && c.signatureDim) { try { doc.addImage('Im2', c.signature, c.signatureDim); sig = true; } catch (e) { sig = false; } }
  page(true);
  const lw = 82, lh = lw * LOGO_DIM[1] / LOGO_DIM[0];
  doc.image(M + (L - lw) / 2, y - lh, lw, lh);
  y -= lh + 26;
  const t1 = 'CONTRAT DE LOCATION SAISONNIÈRE';
  doc.text(M + (L - pdfWidth(t1, 'R', 17) - 1.2 * (t1.length - 1)) / 2, y - 17, t1, 'R', 17, C_ENCRE, 1.2);
  y -= 28;
  const t2 = `Arrendamiento de temporada · ${c.bienNom}`;
  doc.text(M + (L - pdfWidth(t2, 'I', 11)) / 2, y - 11, t2, 'I', 11, C_OR);
  y -= 22;
  const t3 = `Référence ${c.ref}${c.version > 1 ? ` · version ${c.version}` : ''} · établi le ${fLong(c.date)}`;
  doc.text(M + (L - pdfWidth(t3, 'H', 7.8)) / 2, y - 8, t3, 'H', 7.8, C_GRIS);
  y -= 24;
  doc.line(M + L / 2 - 40, y, M + L / 2 + 40, y, 1, C_OR);
  y -= 22;

  /* ---- Parties ---- */
  doc.text(M, y - 7, 'ENTRE LES SOUSSIGNÉS', 'HB', 7, C_OR, 1.4);
  y -= 18;
  const bw = (L - 14) / 2;
  const coupe = (s, f, size, w) => { const out = []; let cur = ''; String(s).split(' ').forEach(m => { const t = cur ? cur + ' ' + m : m; if (pdfWidth(t, f, size) > w && cur) { out.push(cur); cur = m; } else cur = t; }); if (cur) out.push(cur); return out; };
  const bail = [{ t: c.bailleur.nom || '', f: 'B', size: 11, lead: 16 }];
  bail.push({ t: c.bailleur.passeport ? `Passeport n° ${c.bailleur.passeport}` : '', size: 9.6, color: C_GRIS });
  coupe(`${c.proprieteDe} ${c.adresse || '(adresse à compléter)'}`, 'R', 9.6, bw - 28).forEach(t => bail.push({ t, size: 9.6, lead: 13 }));
  bail.push({ t: 'ci-après « le Bailleur »', f: 'I', size: 9.4, color: C_GRIS });
  const pren = [{ t: c.client.nom, f: 'B', size: 11, lead: 16 }];
  coupe([c.client.email, c.client.tel].filter(Boolean).join(' · '), 'R', 9.6, bw - 28).forEach(t => pren.push({ t, size: 9.6, color: C_GRIS, lead: 15 }));
  pren.push({ vide: true, lib: 'Passeport / carte d\'identité n°' }, { vide: true, lib: 'Domicile habituel' }, { vide: true, lib: '' });
  pren.push({ t: 'ci-après « le Preneur »', f: 'I', size: 9.4, color: C_GRIS });
  const hb = 150;
  boite(M, bw, 'LE BAILLEUR', bail, hb);
  boite(M + bw + 14, bw, 'LE PRENEUR', pren, hb);
  y -= hb + 10;

  /* ---- Articles ---- */
  let n = 0;
  const sejour = () => {
    titreArticle(++n, 'Durée du séjour');
    para(`Le séjour est strictement limité à la période suivante, pour **${c.personnes} voyageur${c.personnes > 1 ? 's' : ''}**${c.detailVoyageurs ? ` (${c.detailVoyageurs})` : ''} :`);
    para(`**Entrée :** ${datePdf(c.arrivee)}, ${c.arriveeTxt}`, { indent: 14, puce: true, apres: 2 });
    para(`**Sortie :** ${datePdf(c.depart)}, ${c.departTxt}`, { indent: 14, puce: true, apres: 2 });
    para(`Durée totale : **${c.nuits} nuit${c.nuits > 1 ? 's' : ''}**`, { indent: 14, apres: 8 });
    /* Liste des occupants : une ligne par voyageur, le Preneur signe pour tous */
    const nbo = Math.max(1, Math.min(16, c.personnes || 1));
    place(70 + nbo * 22);
    para(`Le logement sera occupé uniquement par les personnes ci-dessous. Le Preneur signe le présent contrat pour l'ensemble des occupants, dont il se porte garant.`, { apres: 6 });
    const cx = [M, M + 22, M + L * 0.50, M + L * 0.67];
    doc.text(cx[1], y - 9, 'NOM ET PRÉNOM', 'HB', 6.6, C_OR, 1.2);
    doc.text(cx[2], y - 9, 'NÉ(E) LE', 'HB', 6.6, C_OR, 1.2);
    doc.text(cx[3], y - 9, 'N° DE PIÈCE D\'IDENTITÉ', 'HB', 6.6, C_OR, 1.2);
    y -= 14;
    for (let i = 0; i < nbo; i++) {
      y -= 22;
      doc.text(cx[0] + 2, y + 3, `${i + 1}.`, 'H', 8.4, C_GRIS);
      if (i === 0 && c.client.nom) doc.text(cx[1], y + 3, c.client.nom, 'R', 10, C_ENCRE);
      [[cx[1], cx[2] - 12], [cx[2], cx[3] - 12], [cx[3], M + L]].forEach(([a, b]) => doc.line(a, y, b, y, 0.5, '#B9B2A4', '1 2'));
    }
    y -= 14;
  };
  const prix = () => {
    titreArticle(++n, 'Conditions financières');
    if (!(c.total > 0)) { para('Le prix du séjour est fixé d\'un commun accord entre les parties et précisé par écrit par le Bailleur.'); return; }
    place(40 + (c.lignes.length + 5) * 19);
    para(`Le prix total de la location est fixé à **${eurPdf(c.total)}** toutes taxes comprises, détaillé comme suit :`, { apres: 6 });
    c.lignes.forEach(l => ligneMontant(l[0], eurPdf(l[1]), { note: l[2] }));
    if (!(c.tvaPct > 0) && c.tva) ligneMontant(c.tva, '', { color: C_GRIS, size: 9.2, h: 16 });
    y -= 4;
    ligneMontant(c.tvaPct > 0 ? 'Total du séjour, TVA comprise' : 'Total du séjour', eurPdf(c.total), { total: true, gras: true, size: 11.2, h: 22 });
    if (c.tvaPct > 0) ligneMontant(`dont TVA espagnole ${c.tvaPct} %`, eurPdf(c.tvaMontant), { color: C_GRIS, size: 9.2, h: 16 });
    y -= 6;
    const tout = c.acompte >= c.total;
    if (c.acompte > 0 && !tout) {
      ligneMontant(`Acompte à la réservation (${c.acomptePct} %)`, eurPdf(c.acompte), { gras: true });
      ligneMontant('Solde du séjour', eurPdf(c.total - c.acompte), { note: c.soldeLimite ? `au plus tard le ${fLong(c.soldeLimite)}` : '' });
    }
    if (c.caution > 0) ligneMontant('Caution (restituée après le séjour, voir article suivant)', eurPdf(c.caution), { sansFilet: !tout });
    if (tout) ligneMontant('À payer en une fois, à la réservation', eurPdf(c.total + (c.caution || 0)), { gras: true, sansFilet: true });
    y -= 10;
    if (tout) para(`Le séjour${c.caution > 0 ? ' et la caution sont réglés' : ' est réglé'} en une seule fois, par virement, à la réservation. La réservation devient ferme à réception de ce paiement.`);
    else para(`La réservation devient ferme à réception de l'acompte. Le solde${c.caution > 0 ? ' et la caution sont réglés ensemble' : ' est réglé'} par virement reçu au plus tard ${c.soldeJours ? `${c.soldeJours} jours avant l'arrivée` : 'avant l\'arrivée'}${c.soldeLimite ? ` (le ${fLong(c.soldeLimite)})` : ''}.`);
    if (c.iban) {
      const lignes = [['Titulaire', c.titulaire], ['IBAN', c.iban.replace(/(.{4})/g, '$1 ').trim()], c.bic ? ['BIC', c.bic] : null, ['Communication', c.communication]].filter(Boolean);
      const h = 22 + lignes.length * 15 + 8;
      place(h + 6);
      doc.rect(M, y - h, L, h, C_SABLE);
      doc.text(M + 14, y - 17, 'COORDONNÉES BANCAIRES', 'HB', 7, C_OR, 1.4);
      let yy = y - 34;
      lignes.forEach(([a, b]) => { doc.text(M + 14, yy, a, 'H', 8.4, C_GRIS); doc.text(M + 110, yy, b, a === 'IBAN' || a === 'Communication' ? 'B' : 'R', 10.2, C_ENCRE); yy -= 15; });
      y -= h + 10;
    }
  };
  const blocs = String(c.articles || '').replace(/\r/g, '').split('\n');
  let titreCourant = null, corps = [];
  const sections = [];
  blocs.forEach(l => {
    const s = l.trim();
    if (/^#\s*/.test(s)) { if (titreCourant !== null || corps.length) sections.push({ titre: titreCourant, corps }); titreCourant = s.replace(/^#+\s*/, ''); corps = []; }
    else if (/^\[(séjour|sejour|prix)\]$/i.test(s)) { if (titreCourant !== null || corps.length) sections.push({ titre: titreCourant, corps }); sections.push({ special: s.toLowerCase().replace('é', 'e') }); titreCourant = null; corps = []; }
    else if (s) corps.push(s);
  });
  if (titreCourant !== null || corps.length) sections.push({ titre: titreCourant, corps });
  if (!sections.some(s => s.special === '[sejour]')) sections.splice(Math.min(1, sections.length), 0, { special: '[sejour]' });
  if (!sections.some(s => s.special === '[prix]')) sections.splice(sections.findIndex(s => s.special === '[sejour]') + 1, 0, { special: '[prix]' });
  const remplir = s => s.replace(/\{(\w+)\}/g, (m, k) => (c.champs[k] != null ? String(c.champs[k]) : m));
  sections.forEach(s => {
    if (s.special === '[sejour]') return sejour();
    if (s.special === '[prix]') return prix();
    if (s.titre) titreArticle(++n, remplir(s.titre));
    s.corps.forEach(l => {
      let t = remplir(l);
      const puce = /^[-•*]\s+/.test(t);
      if (puce) {
        t = t.replace(/^[-•*]\s+/, '');
        const m = t.match(/^([^:*]{2,45}?)\s*:\s+(.*)$/);
        if (m) t = `**${m[1]} :** ${m[2]}`;
      }
      para(t, puce ? { indent: 14, puce: true, apres: 3 } : {});
    });
  });

  /* ---- Signatures ---- */
  place(170);
  y -= 16;
  para(`Fait à ${c.lieu}, le ${fLong(c.date)}, en deux exemplaires.`, { apres: 14 });
  const sw = (L - 20) / 2, sh = 104;
  [[M, 'LE BAILLEUR', c.bailleur.nom || '', ''], [M + sw + 20, 'LE PRENEUR', c.client.nom, 'Précédé de la mention « Lu et approuvé »']].forEach(([x, t, nom, note]) => {
    doc.rect(x, y - sh, sw, sh, null, C_FILET, 0.8);
    doc.line(x, y, x + sw, y, 1.2, C_OR);
    doc.text(x + 14, y - 18, t, 'HB', 7, C_OR, 1.4);
    doc.text(x + 14, y - 34, nom, 'R', 10.4, C_ENCRE);
    if (note) doc.text(x + 14, y - 48, note, 'I', 8.6, C_GRIS);
    if (sig && t === 'LE BAILLEUR') { const [iw, ih] = c.signatureDim; let h = 40, w = h * iw / ih; if (w > sw - 40) { w = sw - 40; h = w * ih / iw; } doc.image(x + 14, y - sh + 22, w, h, 'Im2'); }
    doc.text(x + 14, y - sh + 12, sig && t === 'LE BAILLEUR' ? `Signé le ${fLong(c.date)}` : 'Signature', 'H', 7.2, C_GRIS);
  });
  y -= sh + 18;
  para(`Merci de renvoyer ce contrat signé (photo ou scan) en répondant au mail.`, { size: 9, f: 'I', color: C_GRIS, justifie: false });

  /* ---- Pieds de page ---- */
  const nb = doc.pages.length;
  doc.pages.forEach((pg, i) => {
    doc.page = pg;
    doc.line(M, 46, M + L, 46, 0.4, C_FILET);
    doc.text(M, 33, 'Maxine Resort · www.maxineresort.com', 'H', 7.2, C_GRIS);
    const pr = 'Paraphes :'; doc.text(M + L / 2 - 30, 33, pr, 'H', 7.2, C_GRIS);
    doc.line(M + L / 2 - 30 + pdfWidth(pr, 'H', 7.2) + 4, 31.5, M + L / 2 + 70, 31.5, 0.5, '#B9B2A4', '1 2');
    const pn = `Page ${i + 1} / ${nb}`; doc.text(M + L - pdfWidth(pn, 'H', 7.2), 33, pn, 'H', 7.2, C_GRIS);
  });
  return doc.build(`Contrat de location ${c.ref}`);
}
const T = $('Traiter la décision').first().json;
let bin = null;
if (T.contrat) {
  try {
    const RS = $('Lire les ressources du contrat').first().json;
    PDF_W = RS.widths; LOGO_JPG = RS.logo; LOGO_DIM = RS.logoDim;
    const buf = contratPDF(T.contrat);
    bin = { data: buf.toString('base64'), mimeType: 'application/pdf', fileName: `Contrat de location ${T.contrat.ref}.pdf`, fileExtension: 'pdf' };
  } catch (e) { bin = null; }
}
return (T.mails || []).map(m => {
  const avec = !!(m.joindreContrat && bin);
  const it = { json: Object.assign({}, m, { avecContrat: avec }) };
  if (avec) it.binary = { contrat: m.nomContrat ? Object.assign({}, bin, { fileName: m.nomContrat }) : bin };
  return it;
});
