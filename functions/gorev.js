// 7527iptal.org · /gorev: Kampanya Panosu kaldırıldı. Sayfa sunucuda hiç gönderilmez, yönlendirilir.
// Yalnız şu bağlantılar açılır: sohbet penceresi (?sohbet=1), yönetim paneli (?yonetim=1),
// Sahadan ekleme formu (yalnız ?saha=ekle), hukuki başvuru (?basvuru=1), TV (?tv=1), vekil mektubu (?mektup= / ?vpaylas=).
// Paylaşılan Sahadan kaydı (?saha=1039, /p/saha-1039'dan gelir) panoya değil, Sahadan'daki kendi kartına gider.
// Eski paylaşılmış bağlantılar (?k=wa, ?kod=... vb.) gönüllü penceresine, eksiz /gorev Sahadan'a gider.
const ACIK = ['sohbet', 'yonetim', 'basvuru', 'tv', 'mektup', 'vpaylas'];

export async function onRequest(context) {
  const url = new URL(context.request.url);
  const q = url.searchParams;
  const saha = q.get('saha');
  if (saha === 'ekle' || ACIK.some(k => q.has(k))) return context.next();
  if (saha && /^\d+$/.test(saha)) return Response.redirect(url.origin + '/hakikat?s=eylemler&saha=' + saha + '#eylemler', 302);
  const hedef = url.search ? '/?gonullu=1' : '/hakikat?s=eylemler#eylemler';
  return Response.redirect(url.origin + hedef, 302);
}
