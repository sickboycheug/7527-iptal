// 7527iptal.org · Kart görseli: /kapak?u=<haber/kampanya linki>
// Linkteki sayfanın kendi kapak görselini (og:image) bulur ve tarayıcıyı o görsele yönlendirir.
// Görsel bizim sunucumuzdan geçmez (yük yok); bulunan adres önbellekte tutulur.
// Joint Voice sayfaları görselini sayfada değil kendi API'sinde tutar: oradan alınır
// (fotoğraf, yoksa videonun kapak karesi, o da yoksa kampanyanın sosyal medya linkinin görseli).
// Bulunamazsa 404 döner, sayfa o kartta sitenin kendi tür görselini gösterir.
const UA = 'facebookexternalhit/1.1 (+http://www.facebook.com/externalhit_uatext.php)';

async function ogGorsel(u) {
  try {
    const r = await fetch(u, { headers: { 'User-Agent': UA, 'Accept': 'text/html' }, redirect: 'follow', cf: { cacheTtl: 86400 } });
    if (!r.ok || !/html/i.test(r.headers.get('content-type') || '')) return '';
    const html = (await r.text()).slice(0, 300000);
    const m = /<meta[^>]+(?:property|name)=["'](?:og:image(?::secure_url)?|twitter:image(?::src)?)["'][^>]*>/i.exec(html);
    const c = m && /content=["']([^"']+)["']/i.exec(m[0]);
    return c ? new URL(c[1].replace(/&amp;/g, '&'), r.url).href : '';
  } catch (e) { return ''; }
}

async function jointVoice(id) {
  try {
    const r = await fetch('https://api.jointvoice.com/campaign/' + id + '/', { headers: { 'Accept': 'application/json' } });
    if (!r.ok) return '';
    const j = await r.json();
    const md = Array.isArray(j.media) ? j.media : [];
    const foto = md.find(function (x) { return x && x.file && !x.is_video; });
    if (foto) return foto.file;
    const poster = md.find(function (x) { return x && x.poster; });
    if (poster) return poster.poster;
    if (j.social_media_link && /^https?:\/\//i.test(j.social_media_link)) return await ogGorsel(j.social_media_link);
  } catch (e) {}
  return '';
}

export async function onRequestGet({ request, waitUntil }) {
  const u = new URL(request.url).searchParams.get('u') || '';
  if (!/^https?:\/\/[^\s]+$/i.test(u) || u.length > 800) return new Response('', { status: 400 });
  const cache = caches.default;
  const key = new Request('https://7527iptal.org/kapak?v=2&u=' + encodeURIComponent(u));
  const hit = await cache.match(key);
  if (hit) return hit;
  const jv = /^https?:\/\/(?:www\.)?jointvoice\.com\/campaign\/(\d+)/i.exec(u);
  const img = jv ? await jointVoice(jv[1]) : await ogGorsel(u);
  // İmzalı (süreli) görsel adresleri kısa tutulur: Joint Voice (S3) 30 dk, Instagram/Facebook 1 gün, diğerleri 7 gün
  const sure = /X-Amz-|AWSAccessKeyId|Signature=/i.test(img) ? 1800 : /cdninstagram|fbcdn/i.test(img) ? 86400 : 604800;
  const res = /^https:\/\//i.test(img)
    ? new Response(null, { status: 302, headers: { Location: img, 'Cache-Control': 'public, max-age=' + sure } })
    : new Response('', { status: 404, headers: { 'Cache-Control': 'public, max-age=21600' } });
  waitUntil(cache.put(key, res.clone()));
  return res;
}
