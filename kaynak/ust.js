/* 7527iptal.org · Ortak üst menü (7 Aralık 2026 düzeni)
   Dört başlık: Dilekçe (ana sayfa) · Görev · Hakikat · Bülten.
   Her başlığın altında üç sekme:
     Görev   → Hedef · Harita · İmza
     Hakikat → Vaka · Barınak · Dava
     Bülten  → Bülten · Etkinlik/Eylem · Canlı
   Hedef, İmza, Vaka, Dava, Bülten, Eylem ve Canlı hakikat sayfasının sekmeleridir; Harita görev sayfası,
   Barınak barınak sayfasıdır. Hakikat sayfasındayken sekme değişimi sayfa yenilemeden yapılır. */
(function () {
  'use strict';
  // Sohbet penceresinin içindeki görev sayfasında (iframe) menü gösterilmez
  if (window.top !== window.self || /[?&]sohbet=1/.test(location.search)) return;
  var GRUP = {
    dilekce: { ad: 'Dilekçe', ik: '✉️', url: '/' },
    gorev: { ad: 'Görev', ik: '🎯', url: '/gorev.html', alt: [['hedef', '🎯 Hedef', '/hakikat?s=hedef#hedef'], ['harita', '🗺️ Harita', '/gorev.html'], ['imzalar', '✍️ İmza', '/hakikat?s=imzalar#imzalar']] },
    hakikat: { ad: 'Hakikat', ik: '🐾', url: '/hakikat?s=vakalar#vakalar', alt: [['vakalar', '🐾 Vaka', '/hakikat?s=vakalar#vakalar'], ['barinak', '🏚️ Barınak', '/barinak.html'], ['davalar', '⚖️ Dava', '/hakikat?s=davalar#davalar']] },
    bulten: { ad: 'Bülten', ik: '📰', url: '/hakikat?s=bulten#bulten', alt: [['bulten', '📰 Bülten', '/hakikat?s=bulten#bulten'], ['eylemler', '📢 Etkinlik / Eylem', '/hakikat?s=eylemler#eylemler'], ['canli', '🔴 Canlı', '/hakikat?s=canli#canli']] }
  };
  var SEKME_GRUP = { hedef: 'gorev', imzalar: 'gorev', vakalar: 'hakikat', davalar: 'hakikat', bulten: 'bulten', eylemler: 'bulten', canli: 'bulten' };
  var yol = location.pathname.replace(/\.html$/, '').replace(/\/+$/, '') || '/';
  var HAKIKAT = /^\/hakikat$/.test(yol);

  function sayfaGrubu() {
    if (yol === '/' || yol === '/index') return ['dilekce', ''];
    if (yol === '/gorev') return ['gorev', 'harita'];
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
    '#ust-alt{max-width:56rem;margin:0 auto;display:grid;grid-template-columns:repeat(3,1fr);gap:6px;padding:0 10px 8px}' +
    '#ust-alt[hidden]{display:none}' +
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
    alt.hidden = false;
    G.alt.forEach(function (x) {
      var a = document.createElement('a');
      a.href = x[2]; a.textContent = x[1]; a.setAttribute('data-s', x[0]);
      if (x[0] === sekme) { a.classList.add('on'); a.setAttribute('aria-current', 'page'); }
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

  function kur() {
    if (document.getElementById('ust-nav')) return;
    nav = document.createElement('nav'); nav.id = 'ust-nav'; nav.setAttribute('aria-label', 'Ana menü');
    ust = document.createElement('div'); ust.className = 'un';
    ['dilekce', 'gorev', 'hakikat', 'bulten'].forEach(function (k) {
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
