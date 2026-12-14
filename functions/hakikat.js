// 7527iptal.org · Hakikat sayfası paylaşım önizlemesi
// /hakikat?s=<sekme ya da slayt seti> linki paylaşıldığında WhatsApp/X/Facebook/Telegram
// önizlemesi o sekmenin kendi başlığını, açıklamasını ve görselini gösterir.
// (#bulten gibi işaretler sunucuya gitmez; bu yüzden sayfa adres çubuğunu ?s= ile günceller.)
const G = 'https://7527iptal.org/gorsel/';
const SEKME = {
  bulten:   ['7527iptal Bülten', 'Kampanyadan son haberler: bildiriler, duyurular, dava ve eylem takvimi, paylaşım slaytları.', G + 'og-bulten.jpg'],
  hedef:    ['Bugünün Hedefi', 'Halkın iradesi vekillerin önünde. Egemenlik kayıtsız şartsız milletindir.', G + 'og-hedef.jpg'],
  harita:   ['Kampanya haritası', 'Senin şehrinde ne yaşandı? Eski ya da yeni, her vakayı bildir. Belgeleyelim, takipçisi olalım.', G + 'paylas-harita.png'],
  vakalar:  ['Vaka Almanağı', 'Her vaka kayıt altında. Dosyaları, davaları ve cezasızlığı takip ediyoruz.', G + 'og-vaka.png'],
  imzalar:  ['İmza kampanyaları', 'İmzala ve yay. Her imza bir can için.', G + 'og-imzalar.jpg'],
  eylemler: ['Etkinlik ve eylemler', 'Sen de gel, sesimizi birlikte yükseltelim.', G + 'og-eylemler.jpg'],
  davalar:  ['Dava ve imza takibi', 'Cezasızlığa izin yok. Salon ne kadar doluysa cezasızlığa göz yummak o kadar zorlaşır.', G + 'og-davalar.jpg'],
  'irk-video': ['Tehlikeli ırk yoktur! Bilim, veteriner, Meclis ne diyor?', 'Anayasa Mahkemesi kararının 68. paragrafı: ırkı yüzünden sahiplenilmesi yasak köpekler ötanazi kapsamında. Talebimiz: ırk listesi kaldırılsın, 7527 iptal edilsin.', 'https://i.ytimg.com/vi/KOygN88p5aY/maxresdefault.jpg'],
  'eylem-bulteni': ['Bu hafta meydandayız: kampüs canları yerinde yaşasın', '17 Aralık 11.00 İstanbul İl AFAD önü · 17.30 Silivri Belediyesi önü · 19 Aralık 13.00 Mudanya Belediyesi Barınağı önü. Ortak çağrılara destek veriyoruz.', G + 'eylem-17-aralik-kampus.jpg'],
  guncelleme: ['7527 İPTAL! Sitemiz yenilendi', 'Dilekçede artık PDF yok: metin e-postanın içinde, sadece Gönder’e bas. Önce Cumhurbaşkanlığı, sonra TBMM Başkanlığı, sonra 591 vekil.', G + 'og-guncelleme.jpg?v=2'],
  canli:    ['Canlı yayın', 'Sahadan, mahkemeden, meclisten: olanları canlı izle, sohbete katıl.', G + 'og-canli.jpg']
};
// İngilizce / Almanca önizleme (?lang=en|de): kendi başlığı, açıklaması ve görseli
const SEKME_DIL = {
  en: {
    bulten:   ['7527iptal Bulletin', 'Latest from the campaign: statements, announcements, court and protest dates, share slides.', G + 'og-bulten-en.jpg'],
    hedef:    ["Today's Target", 'The people’s will before the MPs. We demand the repeal of Turkey’s Law 7527.', G + 'og-hedef-en.jpg'],
    harita:   ['Campaign map', 'What happened in your city? Report every case, old or new. Let’s document it and follow it up.', G + 'og-harita-en.jpg'],
    vakalar:  ['Case Almanac', 'Every case on record. We follow the files, the trials and the impunity.', G + 'og-vaka-en.jpg'],
    imzalar:  ['Petition campaigns', 'Sign and share. Every signature counts for a life.', G + 'og-imzalar-en.jpg'],
    eylemler: ['Events and protests', 'Join us and raise our voice together.', G + 'og-eylemler-en.jpg'],
    davalar:  ['Court case follow-up', 'No impunity. The fuller the courtroom, the harder it is to turn a blind eye.', G + 'og-davalar-en.jpg'],
    canli:    ['Live stream', 'From the field, the courts and parliament: watch live and join the chat.', G + 'og-canli-en.jpg']
  },
  de: {
    bulten:   ['7527iptal Bulletin', 'Neues aus der Kampagne: Erklärungen, Ankündigungen, Prozess- und Protesttermine, Folien.', G + 'og-bulten-de.jpg'],
    hedef:    ['Ziel des Tages', 'Der Volkswille vor den Abgeordneten. Wir fordern die Aufhebung des türkischen Gesetzes 7527.', G + 'og-hedef-de.jpg'],
    harita:   ['Kampagnenkarte', 'Was geschah in deiner Stadt? Melde jeden Fall, alt oder neu. Wir dokumentieren und verfolgen ihn.', G + 'og-harita-de.jpg'],
    vakalar:  ['Fall-Almanach', 'Jeder Fall dokumentiert. Wir verfolgen Akten, Prozesse und Straflosigkeit.', G + 'og-vaka-de.jpg'],
    imzalar:  ['Petitionen', 'Unterschreiben und teilen. Jede Unterschrift zählt für ein Leben.', G + 'og-imzalar-de.jpg'],
    eylemler: ['Veranstaltungen und Proteste', 'Komm dazu und lass uns gemeinsam laut werden.', G + 'og-eylemler-de.jpg'],
    davalar:  ['Prozessbeobachtung', 'Keine Straflosigkeit. Je voller der Gerichtssaal, desto schwerer lässt sie sich übersehen.', G + 'og-davalar-de.jpg'],
    canli:    ['Livestream', 'Aus dem Feld, vom Gericht, aus dem Parlament: live zusehen und mitreden.', G + 'og-canli-de.jpg']
  }
};
const KAT = {
  en: { 'İşkence': 'Cruelty', 'Zehirlenme': 'Poisoning', 'Kamu İhlali': 'Abuse by authorities', 'Kapatılma': 'Confinement', 'Ateşli Silah': 'Shooting', 'Cinsel Şiddet': 'Sexual violence', 'Trafik': 'Traffic', 'İhmal': 'Neglect', 'Bağış Vurgunu': 'Donation fraud' },
  de: { 'İşkence': 'Tierquälerei', 'Zehirlenme': 'Vergiftung', 'Kamu İhlali': 'Behördenwillkür', 'Kapatılma': 'Wegsperren', 'Ateşli Silah': 'Schusswaffe', 'Cinsel Şiddet': 'Sexuelle Gewalt', 'Trafik': 'Verkehr', 'İhmal': 'Vernachlässigung', 'Bağış Vurgunu': 'Spendenbetrug' }
};
const SET = { cabbar: 'paylas-cabbar-12kasim', dilekce: 'paylas-dilekce', nimet: 'paylas-nimet', bildiri: 'paylas-bildiri', '15gun': 'paylas-15gun' };

const SB = 'https://mednnlpprdgupdajmrin.supabase.co', SBK = 'sb_publishable_4xahmL7yt4C53MAJuorucg_qhImIEwn';

// Haber/kaynak sayfasının kendi kapak görseli (og:image); bulunamazsa ''
async function kaynakGorsel(u) {
  if (!/^https?:\/\//i.test(u || '')) return '';
  try {
    const r = await fetch(u, { headers: { 'User-Agent': 'facebookexternalhit/1.1 (+http://www.facebook.com/externalhit_uatext.php)', 'Accept': 'text/html' }, redirect: 'follow', cf: { cacheTtl: 86400 } });
    if (!r.ok || !/html/i.test(r.headers.get('content-type') || '')) return '';
    const h = (await r.text()).slice(0, 300000);
    const m = /<meta[^>]+(?:property|name)=["'](?:og:image(?::secure_url)?|twitter:image(?::src)?)["'][^>]*>/i.exec(h);
    const c = m && /content=["']([^"']+)["']/i.exec(m[0]);
    const img = c ? new URL(c[1].replace(/&amp;/g, '&'), r.url).href : '';
    return /^https:\/\//i.test(img) ? img : '';
  } catch (e) { return ''; }
}

// Joint Voice görseli sayfada değil API'de: fotoğraf, yoksa video kapağı, yoksa kampanyanın sosyal medya linkinin görseli
async function jvGorsel(u) {
  const m = /^https?:\/\/(?:www\.)?jointvoice\.com\/campaign\/(\d+)/i.exec(u || '');
  if (!m) return '';
  try {
    const r = await fetch('https://api.jointvoice.com/campaign/' + m[1] + '/', { headers: { Accept: 'application/json' } });
    if (!r.ok) return '';
    const j = await r.json(), md = Array.isArray(j.media) ? j.media : [];
    const f = md.find((x) => x && x.file && !x.is_video); if (f) return f.file;
    const p = md.find((x) => x && x.poster); if (p) return p.poster;
    if (j.social_media_link) return await kaynakGorsel(j.social_media_link);
  } catch (e) {}
  return '';
}

// Tek vaka: kendi başlığı, açıklaması ve haberinin görseli (10 dk önbellek)
async function vaka(id, waitUntil) {
  const key = new Request('https://7527iptal.org/__og/vaka/' + id);
  const hit = await caches.default.match(key);
  if (hit) return hit.json();
  let v = null;
  try {
    const r = await fetch(SB + '/rest/v1/rpc/list_almanac_cases?id=eq.' + id + '&select=id,title,description,city,location,source_url,category,case_date', {
      method: 'POST', headers: { apikey: SBK, Authorization: 'Bearer ' + SBK, 'Content-Type': 'application/json' }, body: '{}'
    });
    const a = r.ok ? await r.json() : [];
    if (a && a[0]) {
      const c = a[0];
      const yer = [c.city, c.location].filter(Boolean).join(' · ');
      const d = String(c.description || '').replace(/\s+/g, ' ').trim();
      v = [c.title + (yer ? ' · ' + yer : ''), d.length > 280 ? d.slice(0, 277) + '…' : d, (/jointvoice\.com/i.test(c.source_url || '') ? await jvGorsel(c.source_url) : await kaynakGorsel(c.source_url)) || '', c.category || '', yer, c.case_date || ''];
    }
  } catch (e) {}
  if (v) waitUntil(caches.default.put(key, new Response(JSON.stringify(v), { headers: { 'Cache-Control': 'public, max-age=600', 'Content-Type': 'application/json' } })));
  return v;
}

function meta(html, ad) {
  const m = new RegExp('<meta[^>]+property=["\']' + ad + '["\'][^>]*>', 'i').exec(html);
  const c = m && /content=["']([^"']*)["']/i.exec(m[0]);
  return c ? c[1] : '';
}

export async function onRequestGet({ request, env, next, waitUntil }) {
  const url = new URL(request.url);
  const s = url.searchParams.get('s') || ((url.searchParams.get('il') || url.searchParams.get('vaka')) ? 'vakalar' : '');
  const vid = /^\d{1,7}$/.test(url.searchParams.get('vaka') || '') ? url.searchParams.get('vaka') : '';
  const dil = ({ en: 1, de: 1 })[url.searchParams.get('lang')] ? url.searchParams.get('lang') : '';
  let v = vid ? await vaka(vid, waitUntil) : ((dil && SEKME_DIL[dil][s]) || SEKME[s]);
  if (vid && v && dil) {
    const k = KAT[dil][v[3]] || '', yer = v[4] ? v[4] + (dil === 'de' ? ', Türkei' : ', Turkey') : (dil === 'de' ? 'Türkei' : 'Turkey');
    v = dil === 'de'
      ? ['Dokumentierter Fall' + (k ? ' (' + k + ')' : '') + ' · ' + yer, 'Fall-Almanach von 7527iptal.org: Wir dokumentieren jeden Fall und verfolgen ihn bis vor Gericht. Keine Straflosigkeit.', v[2]]
      : ['Documented case' + (k ? ' (' + k + ')' : '') + ' · ' + yer, 'Case Almanac of 7527iptal.org: we document every case and follow it to court. No impunity.', v[2]];
  }
  if (!v && SET[s]) {
    try {
      const r = await env.ASSETS.fetch(new URL('/paylas/' + SET[s], url));
      const h = await r.text();
      v = [meta(h, 'og:title'), meta(h, 'og:description'), meta(h, 'og:image')];
      if (!v[0] || !v[2]) v = null;
    } catch (e) { v = null; }
  }
  const res = await next();
  if (!v || !/html/i.test(res.headers.get('content-type') || '')) return res;
  const [t, d, img0] = v;
  const img = img0 || G + (dil ? 'og-vaka-' + dil + '.jpg' : 'og-vaka.png');
  const link = vid ? 'https://7527iptal.org/hakikat?vaka=' + vid : 'https://7527iptal.org/hakikat?s=' + encodeURIComponent(s);
  const link2 = dil ? link + '&lang=' + dil : link;
  const set = (deger) => ({ element(e) { e.setAttribute('content', deger); } });
  return new HTMLRewriter()
    .on('title', { element(e) { e.setInnerContent(t + ' | 7527iptal.org'); } })
    .on('html', { element(e) { if (dil) e.setAttribute('lang', dil); } })
    .on('meta[name="description"]', set(d))
    .on('meta[property="og:title"]', set(t))
    .on('meta[property="og:description"]', set(d))
    .on('meta[property="og:url"]', set(link2))
    .on('meta[property="og:image"]', set(img))
    .on('meta[name="twitter:title"]', set(t))
    .on('meta[name="twitter:description"]', set(d))
    .on('meta[name="twitter:image"]', set(img))
    .on('meta[property="og:image:width"]', { element(e) { e.remove(); } })
    .on('meta[property="og:image:height"]', { element(e) { e.remove(); } })
    .transform(res);
}
