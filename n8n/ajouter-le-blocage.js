const r = $('Lire config.json').first().json;
const bl = $('Traiter la décision').first().json.bloque;
const cfg = JSON.parse(Buffer.from(r.content, 'base64').toString('utf8'));
/* Avis publié depuis le mail */
if (bl.avis) {
  cfg.avis = cfg.avis || {};
  cfg.avis.liste = [bl.avis].concat((cfg.avis.liste || []).filter(a => !(a.nom === bl.avis.nom && a.texte === bl.avis.texte)));
  return [{ json: { message: `Avis publié : ${bl.ref}`, content: Buffer.from(JSON.stringify(cfg, null, 2) + '\n').toString('base64'), sha: r.sha } }];
}
const b = (cfg.biens || {})[bl.bien];
if (!b) throw new Error('Bien inconnu dans config.json : ' + bl.bien);
/* Une seule ligne par demande (ref) : l'option posée à l'acceptation est remplacée par le blocage ferme, ou retirée en cas de refus */
const avant = b.bloque || [];
b.bloque = avant.filter(x => !(bl.ref && x.ref === bl.ref));
if (!bl.retirer) { const l = { debut: bl.debut, fin: bl.fin, note: bl.note }; if (bl.option) l.option = true; if (bl.ref) l.ref = bl.ref; b.bloque.push(l); }
const message = bl.retirer ? `Option retirée : ${bl.ref}` : bl.option ? `Dates en option : ${bl.ref}` : `Réservation confirmée : ${bl.note}`;
return [{ json: { message, content: Buffer.from(JSON.stringify(cfg, null, 2) + '\n').toString('base64'), sha: r.sha } }];
