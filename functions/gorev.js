// 7527iptal.org · /gorev: Kampanya Panosu kaldırıldı. Ziyaretçi bu sayfayı hiçbir yoldan görmez.
// Sahadan ekleme formu ve hukuki başvuru yalnız Sahadan'daki pencerenin içinde açılır (iframe); doğrudan gelen Sahadan'a gider. Tek kayıt → Sahadan kartı;
// vekil mektubu → hakikat (Hedef); TV → canlı yayın penceresi.
// Henüz taşınmayan iki iç işlev bu dosyadan sunulur: sağ alttaki sohbet penceresinin içi (?sohbet=1)
// ve PIN'li yönetim paneli (?yonetim=1). İkisi de panoyu göstermez.
export async function onRequest(context) {
  const url = new URL(context.request.url);
  const q = url.searchParams;
  const git = (yol) => Response.redirect(url.origin + yol, 302);
  if (q.has('sohbet') || q.has('yonetim')) return context.next();
  const saha = q.get('saha');
  const pencere = context.request.headers.get('sec-fetch-dest') !== 'document';
  if (pencere && (saha === 'ekle' || q.get('basvuru') === '1')) return context.next();
  const tur = q.get('tur');
  if (saha === 'ekle') return git('/hakikat?s=eylemler&ekle=' + (tur && /^(eylem|dava|imza|cimer)$/.test(tur) ? tur : 'eylem') + '#eylemler');
  if (q.get('basvuru') === '1') return git('/hakikat?s=eylemler&basvuru=1#eylemler');
  if (saha && /^\d+$/.test(saha)) return git('/hakikat?s=eylemler&saha=' + saha + '#eylemler');
  for (const k of ['mektup', 'vpaylas']) { const v = q.get(k); if (v && /^\d+$/.test(v)) return git('/hakikat?s=hedef&' + k + '=' + v + '#hedef'); }
  if (q.has('tv')) return git('/hakikat?s=bulten&canli=1#bulten');
  return git(url.search ? '/?gonullu=1' : '/hakikat?s=eylemler#eylemler');
}
