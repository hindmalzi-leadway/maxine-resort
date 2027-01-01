/* Nœud « Reprendre » : si luxury refuse un mail, on reprend le mail d'origine (PDF compris) pour l'envoyer par Gmail. */
const origine = $('NOM_COMPOSER').all();
return $input.all().map((it, i) => {
  let p = it.pairedItem; if (Array.isArray(p)) p = p[0];
  const n = typeof p === 'number' ? p : p && typeof p.item === 'number' ? p.item : i;
  const o = origine[n], j = Object.assign({}, o.json); delete j.mime;
  const r = { json: j, pairedItem: { item: i } };
  if (o.binary) r.binary = o.binary;
  return r;
});
