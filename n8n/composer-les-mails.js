/* Nœud « Composer les mails » : fabrique le mail complet (MIME).
   - vers la boîte luxury : envoyé par luxury elle-même (Microsoft Graph, POST /me/sendMail) ;
   - vers tous les autres : envoyé par Gmail (API messages/send), réponses vers luxury. Le 2027-01-01, les mails partis
     de luxury arrivaient dans le spam de Gmail, même avec un texte tout simple.
   Les en-têtes References / In-Reply-To gardent tous les mails d'une demande dans une seule conversation,
   une pour le client et une pour le propriétaire. Le même code sert aux deux branches (demande et décision). */
const branche = $('Préparer la demande').isExecuted ? 'demande' : 'decision';
const reglages = $(branche === 'demande' ? 'Réglages' : 'Réglages décision').first().json;
const luxury = reglages.proprietaireEmail, gmail = reglages.testEmail;
const ref = $(branche === 'demande' ? 'Préparer la demande' : 'Traiter la décision').first().json.ref;
/* Identifiants enregistrés au premier envoi, colonnes filClient et filProprio : { t: fil Gmail, m: Message-ID } */
const fils = {};
if (branche === 'decision') for (const [k, col] of [['c', 'filClient'], ['p', 'filProprio']]) { try { fils[k] = JSON.parse($('Retrouver la demande').first().json[col] || '{}') || {}; } catch (e) { fils[k] = {}; } }
const b64 = s => Buffer.from(s, 'utf8').toString('base64');
const lignes = s => s.replace(/(.{76})/g, '$1\r\n');
const propre = s => String(s || '').replace(/[\r\n]+/g, ' ').trim();
/* En-têtes accentués : mots encodés de 45 octets au plus, sans couper un caractère */
const entete = s => {
  s = propre(s);
  if (/^[\x20-\x7e]*$/.test(s)) return s;
  const mots = []; let m = '';
  for (const c of s) { if (Buffer.byteLength(m + c) > 42) { mots.push(m); m = ''; } m += c; }
  if (m) mots.push(m);
  return mots.map(x => `=?UTF-8?B?${b64(x)}?=`).join('\r\n ');
};
const texteSeul = h => String(h).replace(/<(style|title|head)[\s\S]*?<\/\1>/gi, '').replace(/<br\s*\/?>|<\/(p|tr|h1|h2|div|table)>/gi, '\n').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/[ \t]+/g, ' ').replace(/\s*\n\s*/g, '\n').trim();
const sortie = [];
const items = $input.all();
for (let i = 0; i < items.length; i++) {
  const m = items[i].json;
  const parLuxury = String(m.to).toLowerCase() === String(luxury).toLowerCase();
  /* Mail au propriétaire : objet « [Site] », ou premier mail d'un simple message (même objet que celui du client) */
  const proprio = parLuxury || String(m.subject || '').startsWith('[Site]') || (branche === 'demande' && i === 0);
  const connu = fils[proprio ? 'p' : 'c'] || {};
  const fil = connu.m || `<${String(ref || 'site').toLowerCase()}.${proprio ? 'p' : 'c'}@maxineresort.com>`;
  /* Premier mail : il porte l'identifiant de la conversation. Les suivants y répondent. */
  const suite = branche === 'decision' ? [`In-Reply-To: ${fil}`, `References: ${fil}`] : parLuxury ? [`References: ${fil}`] : [`Message-ID: ${fil}`];
  const alt = `alt_${ref}_${i}`, mix = `mix_${ref}_${i}`;
  const partie = (type, contenu) => `Content-Type: ${type}; charset="UTF-8"\r\nContent-Transfer-Encoding: base64\r\n\r\n${lignes(b64(contenu))}\r\n`;
  const corps = `--${alt}\r\n${partie('text/plain', texteSeul(m.html))}--${alt}\r\n${partie('text/html', m.html)}--${alt}--\r\n`;
  let mime = [`From: "Maxine Resort" <${propre(parLuxury ? luxury : gmail)}>`, `To: ${propre(m.to)}`, `Reply-To: ${propre(m.replyTo)}`, `Subject: ${entete(m.subject)}`, ...suite, 'MIME-Version: 1.0'].join('\r\n') + '\r\n';
  const bin = items[i].binary && items[i].binary.contrat;
  if (bin) {
    const pdf = (await this.helpers.getBinaryDataBuffer(i, 'contrat')).toString('base64');
    const nf = propre(bin.fileName || 'Contrat.pdf');
    mime += `Content-Type: multipart/mixed; boundary="${mix}"\r\n\r\n--${mix}\r\nContent-Type: multipart/alternative; boundary="${alt}"\r\n\r\n${corps}--${mix}\r\nContent-Type: application/pdf; name="${entete(nf)}"\r\nContent-Transfer-Encoding: base64\r\nContent-Disposition: attachment; filename*=UTF-8''${encodeURIComponent(nf)}\r\n\r\n${lignes(pdf)}\r\n--${mix}--\r\n`;
  } else mime += `Content-Type: multipart/alternative; boundary="${alt}"\r\n\r\n${corps}`;
  const it = { json: Object.assign({}, m, { parLuxury, proprio, fil: connu.t || '', mime: Buffer.from(mime, 'utf8').toString(parLuxury ? 'base64' : 'base64url') }), pairedItem: { item: i } };
  if (items[i].binary) it.binary = items[i].binary;
  sortie.push(it);
}
return sortie;
