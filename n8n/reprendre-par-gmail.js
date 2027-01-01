/* Nœud « Reprendre » : si un envoi est refusé, on reprend le mail d'origine (PDF compris) pour le nœud Gmail simple. */
return $input.all().map((it, i) => {
  const o = $('NOM_COMPOSER').itemMatching(i), j = Object.assign({}, o.json); delete j.mime;
  const r = { json: j, pairedItem: { item: i } };
  if (o.binary) r.binary = o.binary;
  return r;
});
