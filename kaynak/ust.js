/* 7527iptal.org · Ortak üst menü (7 Aralık 2026 düzeni)
   Dört sayfa: Dilekçe (ana sayfa: Vatandaş · Vekil · Biz kimiz) · Vaka (Vaka · Barınak · Harita) · Sahadan (Eylem/Etkinlik · Hedef · Onur) · Bülten.
   Vaka kartlarında dava ve imza düğmeleri kartın içinde; ayrı Dava/İmza sekmesi yok. Canlı yayın ve sohbet
   her sayfada sağ altta açılır pencere. Hakikat sayfasındayken sekme değişimi sayfa yenilemeden yapılır. */
(function () {
  'use strict';
  // Sohbet penceresinin içindeki görev sayfasında (iframe) menü gösterilmez
  if (window.top !== window.self || /[?&]sohbet=1/.test(location.search)) return;
  var GRUP = {
    dilekce: { ad: 'Dilekçe', ik: '✉️', url: '/' },
    hakikat: { ad: 'Vaka', ik: '🐾', url: '/hakikat?s=vakalar#vakalar', alt: [['vakalar', '🐾 Vaka', '/hakikat?s=vakalar#vakalar'], ['davalar', '⚖️ Dava / İmza', '/hakikat?s=davalar#davalar'], ['barinak', '🏚️ Barınak', '/barinak.html'], ['harita', '🗺️ Harita', '/hakikat?s=harita#harita']] },
    gorev: { ad: 'Sahadan', ik: '📣', url: '/hakikat?s=eylemler#eylemler', alt: [['eylemler', '📢 Eylem / Etkinlik', '/hakikat?s=eylemler#eylemler'], ['hedef', '🎯 Hedef', '/hakikat?s=hedef#hedef'], ['onur', '🏅 Onur', '/?onur=1'], ['gonullu', '💬 Sohbet', '#gonullu']] },
    bulten: { ad: 'Bülten', ik: '📰', url: '/hakikat?s=bulten#bulten' }
  };
  var SEKME_GRUP = { vakalar: 'hakikat', davalar: 'hakikat', harita: 'hakikat', eylemler: 'gorev', hedef: 'gorev', bulten: 'bulten' };
  var yol = location.pathname.replace(/\.html$/, '').replace(/\/+$/, '') || '/';
  var HAKIKAT = /^\/hakikat$/.test(yol);

  function sayfaGrubu() {
    if (yol === '/' || yol === '/index') return /[?&](onur|siralama)=1/.test(location.search) ? ['gorev', 'onur'] : ['dilekce', ''];
    if (yol === '/gorev') return ['gorev', ''];
    if (yol === '/barinak') return ['hakikat', 'barinak'];
    if (/^\/calistay/.test(yol)) return ['bulten', ''];
    return ['', ''];
  }

  var st = document.createElement('style');
  st.textContent =
    '#ust-nav{position:sticky;top:0;z-index:9000;background:rgba(9,9,11,.96);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);border-bottom:1px solid #27272a;font-family:Inter,system-ui,sans-serif}' +
    '#ust-nav .un{max-width:56rem;margin:0 auto;display:grid;grid-template-columns:repeat(4,1fr);gap:6px;padding:8px 10px}' +
    '#ust-nav .un a{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;min-height:46px;border-radius:12px;border:1px solid #27272a;background:#111113;color:#d4d4d8;text-decoration:none;font:800 12px/1.15 Inter,system-ui,sans-serif;letter-spacing:.04em;text-transform:uppercase;text-align:center;padding:4px 2px}' +
    '#ust-nav .un a i{font-style:normal;font-size:17px;line-height:1}' +
    '#ust-nav .un a.on{background:#dc2626;border-color:#dc2626;color:#fff}' +
    '#ust-nav .un a.on.g{background:#059669;border-color:#059669}' +
    '#ust-alt{max-width:56rem;margin:0 auto;display:grid;grid-template-columns:repeat(var(--n,3),1fr);gap:6px;padding:0 10px 8px}' +
    '#ust-alt[hidden]{display:none}' +
    '@media (max-width:639px){#ust-alt[data-n="4"]{grid-template-columns:repeat(2,1fr)}}' +
    '#gn-k{position:fixed;inset:0;z-index:100001;background:rgba(0,0,0,.8);display:flex;align-items:center;justify-content:center;padding:16px}#gn-k[hidden]{display:none}' +
    '#gn-k .k{max-width:28rem;width:100%;background:#18181b;border:2px solid #10b981;border-radius:22px;padding:22px;color:#d4d4d8;font:14px/1.55 Inter,system-ui,sans-serif}' +
    '#gn-k h3{font:700 22px/1.2 Oswald,Impact,sans-serif;color:#fff;margin:0 0 10px;text-transform:uppercase}#gn-k p{margin:0 0 10px}#gn-k b{color:#fff}' +
    '#gn-k .d{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:14px}#gn-k .d a,#gn-k .d button{display:flex;align-items:center;justify-content:center;min-height:44px;border-radius:12px;font:700 13px Inter,sans-serif;text-decoration:none;cursor:pointer;border:0}' +
    '#gn-k .s{background:#10b981;color:#0b0f0d}#gn-k .t{background:#dc2626;color:#fff}#gn-k .x{position:absolute;opacity:0}' +
    '#ust-alt a{display:flex;align-items:center;justify-content:center;min-height:38px;border-radius:10px;border:1px solid #27272a;background:#0b0f0d;color:#a1a1aa;text-decoration:none;font:700 13px/1.2 Inter,system-ui,sans-serif;text-align:center;padding:4px}' +
    '#ust-alt a.on{border-color:#10b981;color:#34d399;background:#052e1f}' +
    '@media (min-width:640px){#ust-nav .un a{flex-direction:row;gap:8px;font-size:13px}}';
  document.head.appendChild(st);

  var nav, ust, alt;
  function ciz(grup, sekme) {
    if (!nav) return;
    Array.prototype.forEach.call(ust.children, function (a) {
      var on = a.getAttribute('data-g') === grup;
      a.classList.toggle('on', on);
      a.classList.toggle('g', on && grup !== 'dilekce');
      if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    alt.textContent = '';
    var G = GRUP[grup];
    if (!G || !G.alt) { alt.hidden = true; return; }
    alt.hidden = false; alt.style.setProperty('--n', G.alt.length); alt.setAttribute('data-n', G.alt.length);
    G.alt.forEach(function (x) {
      var a = document.createElement('a');
      a.href = x[2]; a.textContent = x[1]; a.setAttribute('data-s', x[0]);
      if (x[0] === sekme) { a.classList.add('on'); a.setAttribute('aria-current', 'page'); }
      if (x[0] === 'gonullu') a.addEventListener('click', function (e) { e.preventDefault(); gonulluAc(); });
      alt.appendChild(a);
    });
  }
  // Hakikat sayfasında, sayfanın kendi sekmesine giden bağlantı sayfa yenilemeden açılır
  function hkSekmeyeGit(e) {
    if (!HAKIKAT || !window.__hkSekme) return;
    var a = e.target.closest && e.target.closest('#ust-nav a'); if (!a) return;
    var m = /^\/hakikat\?s=([\w-]+)#/.exec(a.getAttribute('href') || ''); if (!m) return;
    e.preventDefault();
    window.__hkSekme(m[1], true);
  }
  window.__ustSekme = function (sekme) {
    if (!HAKIKAT) return;
    var g = SEKME_GRUP[sekme]; if (g) ciz(g, sekme);
  };

  // Gönüllü: dilekçe gönderen herkes gönüllüdür; sahada gönüllü olmak isteyen sohbete ilini yazar
  function gonulluAc() {
    var k = document.getElementById('gn-k');
    if (!k) {
      k = document.createElement('div'); k.id = 'gn-k'; k.setAttribute('role', 'dialog'); k.setAttribute('aria-modal', 'true');
      k.innerHTML = '<div class="k"><h3>Yaşadığın yerde gönüllümüz olur musun?</h3>' +
        '<p>Yasaya karşı mücadele ederken sahayı da güçlendiriyoruz.</p>' +
        '<p><b>Aktivist Pratikleri:</b> sahada kurtarma, ilk müdahale, tedavi, davranış ve eğitim. <b>Yaşam İstasyonları:</b> mahallende birlikte kuracağımız istasyonlar. Pilot yerlerle başlıyoruz.</p>' +
        '<p>Sohbete katıl, yaşadığın il ve ilçeyi yaz; sahada başladığımızda ilk sana haber verelim.</p>' +
        '<div class="d"><button type="button" class="s" data-gn="soh">💬 Sohbete katıl</button><a class="t" href="/?dilekce=1">✉️ Dilekçeni gönder</a></div>' +
        '<div class="d" style="grid-template-columns:1fr"><button type="button" data-gn="kapat" style="background:#27272a;color:#d4d4d8">Kapat</button></div></div>';
      k.addEventListener('click', function (e) {
        var b = e.target.closest('[data-gn]');
        if (e.target === k || (b && b.getAttribute('data-gn') === 'kapat')) { k.hidden = true; return; }
        if (b && b.getAttribute('data-gn') === 'soh') { k.hidden = true; var s = document.getElementById('sohbet-balon'); if (s) s.click(); }
      });
      document.body.appendChild(k);
    }
    k.hidden = false;
  }
  window.__gonulluAc = gonulluAc;
  // Gönüllülere gönderilen bağlantı: /?gonullu=1 sayfa açılınca gönüllü penceresini açar
  if (/[?&]gonullu=1(&|$)/.test(location.search)) setTimeout(function () { try { gonulluAc(); } catch (e) {} }, 600);
  function kur() {
    if (document.getElementById('ust-nav')) return;
    nav = document.createElement('nav'); nav.id = 'ust-nav'; nav.setAttribute('aria-label', 'Ana menü');
    ust = document.createElement('div'); ust.className = 'un';
    ['dilekce', 'hakikat', 'gorev', 'bulten'].forEach(function (k) {
      var G = GRUP[k], a = document.createElement('a');
      a.href = G.url; a.setAttribute('data-g', k);
      var i = document.createElement('i'); i.textContent = G.ik; a.appendChild(i);
      a.appendChild(document.createTextNode(G.ad));
      ust.appendChild(a);
    });
    alt = document.createElement('div'); alt.id = 'ust-alt'; alt.hidden = true;
    nav.appendChild(ust); nav.appendChild(alt);
    document.body.insertBefore(nav, document.body.firstChild);
    nav.addEventListener('click', hkSekmeyeGit);
    var s = sayfaGrubu();
    if (s[0]) ciz(s[0], s[1]);
    else if (HAKIKAT && window.__hkAktif) window.__ustSekme(window.__hkAktif());
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', kur); else kur();
})();
