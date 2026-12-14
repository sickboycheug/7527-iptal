// 7527iptal.org · /gorev: Kampanya Panosu kaldırıldı. Sayfa sunucuda hiç gönderilmez, yönlendirilir.
// Yalnız şu bağlantılar açılır: sohbet penceresi (?sohbet=1), yönetim paneli (?yonetim=1),
// Sahadan ekleme formları (?saha=ekle, ?basvuru=1), TV (?tv=1), vekil mektubu (?mektup= / ?vpaylas=).
// Eski paylaşılmış bağlantılar (?k=wa, ?kod=... vb.) gönüllü penceresine, eksiz /gorev Sahadan'a gider.
const ACIK = ['sohbet', 'yonetim', 'saha', 'basvuru', 'tv', 'mektup', 'vpaylas'];

export async function onRequest(context) {
  const url = new URL(context.request.url);
  if (ACIK.some(k => url.searchParams.has(k))) return context.next();
  const hedef = url.search ? '/?gonullu=1' : '/hakikat?s=eylemler#eylemler';
  return Response.redirect(url.origin + hedef, 302);
}
