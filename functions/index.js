// 7527iptal.org · Ana sayfa önizlemesi: /?lang=en ya da /?lang=de linki paylaşıldığında
// WhatsApp/X/Facebook/Telegram önizlemesi o dilin kendi başlığını, açıklamasını ve görselini gösterir.
const G = 'https://7527iptal.org/gorsel/';
const DIL = {
  en: ['Repeal Law 7527 · 7527 İPTAL!', 'Turkey’s Law 7527 forces stray animals to be rounded up and locked in shelters. Send your petition: it takes two minutes.', G + 'og-ana-en.jpg'],
  de: ['Aufhebung von Gesetz 7527 · 7527 İPTAL!', 'Das türkische Gesetz 7527 zwingt Straßentiere in Tierheime. Sende deine Petition: Es dauert zwei Minuten.', G + 'og-ana-de.jpg']
};
export async function onRequestGet({ request, next }) {
  const url = new URL(request.url);
  const dil = url.searchParams.get('lang');
  const res = await next();
  const v = DIL[dil];
  if (!v || !/html/i.test(res.headers.get('content-type') || '')) return res;
  const [t, d, img] = v;
  const set = (deger) => ({ element(e) { e.setAttribute('content', deger); } });
  return new HTMLRewriter()
    .on('html', { element(e) { e.setAttribute('lang', dil); } })
    .on('title', { element(e) { e.setInnerContent(t); } })
    .on('meta[name="description"]', set(d))
    .on('meta[property="og:title"]', set(t))
    .on('meta[property="og:description"]', set(d))
    .on('meta[property="og:url"]', set('https://7527iptal.org/?lang=' + dil))
    .on('meta[property="og:image"]', set(img))
    .on('meta[name="twitter:title"]', set(t))
    .on('meta[name="twitter:description"]', set(d))
    .on('meta[name="twitter:image"]', set(img))
    .on('meta[property="og:image:width"]', set('1200'))
    .on('meta[property="og:image:height"]', set('630'))
    .transform(res);
}
