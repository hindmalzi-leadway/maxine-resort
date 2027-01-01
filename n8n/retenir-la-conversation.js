/* Nœud « Retenir la conversation » : garde le fil Gmail et le Message-ID du premier mail, pour y accrocher les suivants. */
const fils = {};
$input.all().forEach((it, i) => {
  const m = $('Composer les mails (demande)').itemMatching(i).json;
  const h = ((it.json.payload || {}).headers || []).find(x => String(x.name).toLowerCase() === 'message-id');
  if (it.json.threadId && h) fils[m.proprio ? 'p' : 'c'] = { t: it.json.threadId, m: h.value };
});
if (!Object.keys(fils).length) return [];
return [{ json: { ref: $('Préparer la demande').first().json.ref, fils: JSON.stringify(fils) } }];
