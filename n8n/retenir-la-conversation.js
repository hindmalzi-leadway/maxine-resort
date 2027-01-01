/* Nœud « Retenir la conversation » : garde l'identifiant du premier mail (Gmail ou luxury), pour y accrocher les suivants.
   Chaque boîte passe ici une fois : on complète ce qui est déjà enregistré. */
const ref = $('Préparer la demande').first().json.ref;
return $input.all().map((it, i) => {
  const m = $('Composer les mails (demande)').itemMatching(i).json, j = it.json;
  const h = ((j.payload || {}).headers || []).find(x => String(x.name).toLowerCase() === 'message-id');
  const id = h ? h.value : j.internetMessageId;
  if (!id) return null;
  return { json: { ref, colonne: m.proprio ? 'filProprio' : 'filClient', fil: JSON.stringify({ t: h ? j.threadId : '', m: id }) }, pairedItem: { item: i } };
}).filter(Boolean);
