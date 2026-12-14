// 7527iptal.org · Onur Köşesi paylaşım önizlemesi: /onur/<ad-il>
// Kişinin kendi madalya kartını ve kendi sayısını gösterir (594 ile bitiren 594, 593 ile bitiren 593).
const BEKIR = ['Sevinç G.|İstanbul','Tolgahan S.|İstanbul','Deniz Y.|İstanbul','Seher Ş.|Kocaeli','Durdane A.|İstanbul','Sedef T.|Ankara','Nebiye B.|Sakarya','Ekrem Ç.|İstanbul','Sinem Ç.|İstanbul','Nurcan K.|İstanbul','Merve D.|İstanbul','Mine Y.|Antalya','Ümüt G.|İstanbul','Elçin K.|İstanbul','Aylin S.|İzmir','Serpil K.|Antalya','Nuray T.|Dortmund','Sezen E.|İstanbul','Betül G.|Ankara','Bilgesu D.|İstanbul'];
// Görsel, sitenin hazırladığı kişi kartıdır (/p/img/<anahtar>.jpg). İnsanlar Onur Köşesi'ne yönlenir.
const SB = 'https://mednnlpprdgupdajmrin.supabase.co';
const KEY = 'sb_publishable_4xahmL7yt4C53MAJuorucg_qhImIEwn';
const SITE = 'https://7527iptal.org';
const HEDEF = 593;

const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
// kaynak/og.js ile birebir aynı
function ozet(s) {
  let h = 0x811c9dc5; s = String(s);
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
  return ('0000000' + h.toString(16)).slice(-8);
}
function slug(s) {
  const m = { 'ç': 'c', 'ğ': 'g', 'ı': 'i', 'ö': 'o', 'ş': 's', 'ü': 'u', 'â': 'a', 'î': 'i', 'û': 'u' };
  return String(s || '').replace(/[İI]/g, 'i').toLowerCase().replace(/[çğıöşüâîû]/g, c => m[c] || c)
    .normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60);
}
const onurYer = r => r.ulke && r.ulke !== 'Türkiye' ? (r.il ? r.il + ', ' : '') + r.ulke : (r.il || '');
async function rpc(fn, args) {
  const r = await fetch(SB + '/rest/v1/rpc/' + fn, { method: 'POST', headers: { apikey: KEY, Authorization: 'Bearer ' + KEY, 'Content-Type': 'application/json' }, body: JSON.stringify(args || {}) });
  if (!r.ok) throw new Error(fn + ' ' + r.status);
  return r.json();
}

export async function onRequest({ params }) {
  const ad = String(params.ad || '').toLowerCase();
  let d = null;
  try {
    const rows = await rpc('public_petition_ranking', {});
    const r = (Array.isArray(rows) ? rows : []).find(x => {
      const e = String(x.etiket || '').trim();
      return e && e !== 'İsimsiz' && Number(x.toplam) >= HEDEF && slug(e + ' ' + onurYer(x)) === ad;
    });
    if (r) {
      // Onur Köşesine giren tamamlamış sayılır: 9 Aralık öncesi 594'ü bitirenlerin kartı 594 ile kayıtlı
      const yer = onurYer(r), has = async k => { try { return (await rpc('gv_og_has', { p_key: k })) === true; } catch (e) { return false; } };
      const k594 = 'onur-' + ad + '-' + ozet([r.etiket, yer, 594].join('|'));
      const kSimdi = 'onur-' + ad + '-' + ozet([r.etiket, yer, r.toplam].join('|'));
      // Bekir Bozdağ'a gönderen 20 kişi: o dilekçe yok sayılmaz, toplamları 594 (index.html RK_BEKIR ile aynı liste)
      const bekir = BEKIR.includes(r.etiket + '|' + (r.il || ''));
      let n = (bekir || Number(r.toplam) >= 594) ? 594 : HEDEF, key = n === 594 ? k594 : kSimdi, var_ = false;
      if (await has(k594)) { n = 594; key = k594; var_ = true; } else if (!bekir) var_ = await has(kSimdi);
      d = {
        baslik: '🏅 ' + r.etiket + (yer ? ' (' + yer + ')' : '') + ' · ' + n + ' dilekçe, tek tek',
        aciklama: r.etiket + ', ' + n + ' dilekçenin tamamını gönderdi: Cumhurbaşkanlığı’na, TBMM Başkanlığı’na ve ' + (n - 2) + ' milletvekilinin her birine. Sıradaki isim seninki olsun.',
        img: var_ ? SITE + '/p/img/' + key + '.jpg' : SITE + '/gorsel/paylas-siralama.png?v=3', kare: var_
      };
    }
  } catch (e) {}
  if (!d) d = { baslik: 'Onur Köşesi · 7527 İPTAL', aciklama: 'Cumhurbaşkanlığı’na, TBMM Başkanlığı’na ve milletvekillerinin her birine dilekçesini tek tek gönderenler. Sıralamaya gir, adını onur köşesine yaz.', img: SITE + '/gorsel/paylas-siralama.png?v=3', kare: false };
  const hedef = SITE + '/?siralama=1', self = SITE + '/onur/' + ad;
  const boyut = d.kare ? '' : '<meta property="og:image:width" content="1200">\n<meta property="og:image:height" content="630">';
  const html = `<!doctype html><html lang="tr"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(d.baslik)}</title>
<meta name="description" content="${esc(d.aciklama)}">
<meta property="og:type" content="article">
<meta property="og:locale" content="tr_TR">
<meta property="og:site_name" content="7527 İPTAL">
<meta property="og:title" content="${esc(d.baslik)}">
<meta property="og:description" content="${esc(d.aciklama)}">
<meta property="og:url" content="${esc(self)}">
<meta property="og:image" content="${esc(d.img)}">
<meta property="og:image:secure_url" content="${esc(d.img)}">
${boyut}
<meta property="og:image:alt" content="${esc(d.baslik)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(d.baslik)}">
<meta name="twitter:description" content="${esc(d.aciklama)}">
<meta name="twitter:image" content="${esc(d.img)}">
<style>body{margin:0;background:#0b0f0d;color:#f1f5f2;font-family:system-ui,sans-serif;display:flex;min-height:100vh;align-items:center;justify-content:center;text-align:center;padding:24px}a{color:#34d399;font-weight:700}</style>
<script>location.replace(${JSON.stringify(hedef)});</script>
</head><body><p>Yönlendiriliyorsun… <a href="${esc(hedef)}">Açılmazsa buraya dokun</a></p></body></html>`;
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=' + (d.kare ? 300 : 30) } });
}
