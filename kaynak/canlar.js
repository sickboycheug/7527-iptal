// 7527iptal.org · Kaybettiğimiz canlar
// Sitedeki "Paylaş" ve "Dilekçe gönder" düğmelerinde, Vaka Almanağı'nda öldürüldüğü kayıtlı canların adları
// birer tane yazılır (sayfa açıldığında seçilir, sonra değişmez): "Cabbar için dilekçe gönder", "Adapazarı’nda 1.500 can için dilekçe gönder", "Eros için paylaş"…
// Toplu vaka rakamları Vaka Almanağı kayıtlarından alınmıştır. Arada düğmenin kendi yazısı da görünür.
// Adlar /veri/canlar.json dosyasından gelir. Düğme o an başka bir şey yazıyorsa ("Gönderiliyor…") dokunulmaz.
(function () {
  // Hangi düğmeler: kısa "… paylaş" düğmeleri (Paylaş, Haritayı paylaş, Mektubu paylaş…) ve her türlü
  // "dilekçe(ni/yi) gönder" düğmesi. WhatsApp'ta/Facebook'ta paylaş gibi paylaşım menüsündeki seçenekler hariç.
  var PAY = /^(?:[\p{L}]+ ){0,2}(?:paylaş|teilen)$|^share(?: (?:the|this) [\p{L}]+)?$/u;
  var DIL = /^(?:e-posta ile )?dilekçe(?:ni|yi)? gönder$|^send (?:your |the )?petition(?: by e-mail)?$|^(?:sende deine petition|petition (?:per e-mail )?senden)$/u;
  var HARIC = /whatsapp|facebook|telegram|twitter|instagram|cihaz|pdf|sahadan|menü/i;
  var AD = [], i = 0;
  function sade(t) { return String(t || '').replace(/[^\p{L}\s-]/gu, ' ').replace(/\s+/g, ' ').trim().toLocaleLowerCase('tr'); }
  function dil() { return (document.documentElement.lang || 'tr').slice(0, 2); }
  // Toplu vaka kaydı {tr,en,de} olarak gelir ve yalnızca dilekçe düğmelerinde görünür
  // Düğmenin üstüne küçük bir satır: "Cabbar için", "Adapazarı'nda 1.500 can için"… Düğmenin kendi yazısı ("Dilekçe gönder",
  // "Paylaş") altta hep aynı kalır. İsim satırı düğmeyi genişletmez (kendi kutusunda kısalır), düğme boyu ve yeri hiç oynamaz.
  function ust(x) {
    var d = dil(), n = typeof x === 'string' ? x : (x[d] || x.tr);
    return d === 'en' ? 'For ' + n : d === 'de' ? 'Für ' + n : n + ' için';
  }
  function hazirla(el) {
    if (el.closest('[data-notr],#admin-box,#admin-modal,#adm-box')) return null;
    var s = el.querySelector(':scope > .cn-ust');
    if (s) return s;
    if (el.hasAttribute('data-cn-yok')) return null;
    var t = sade(el.textContent);
    if (HARIC.test(el.textContent)) { el.setAttribute('data-cn-yok', ''); return null; }
    var m = DIL.test(t) ? 'd' : PAY.test(t) ? 'p' : '';
    if (!m) { el.setAttribute('data-cn-yok', ''); return null; }
    el.setAttribute('data-cn', m);
    var cs = getComputedStyle(el);
    s = document.createElement('span'); s.className = 'cn-ust'; s.setAttribute('data-notr', ''); s.setAttribute('aria-hidden', 'true');
    if (/flex/.test(cs.display) && !/column/.test(cs.flexDirection)) { el.style.flexWrap = 'wrap'; s.style.order = '-1'; s.style.flex = '0 0 100%'; s.style.width = 'auto'; s.style.minWidth = '0'; }
    el.insertBefore(s, el.firstChild);
    return s;
  }
  function tur() {
    if (document.visibilityState !== 'visible' || !AD.length) return;
    var k = i++, tek = AD.filter(function (z) { return typeof z === 'string'; });
    var L = [];
    Array.prototype.forEach.call(document.querySelectorAll('button, a'), function (el) {
      if (!el.offsetParent) return;
      var s = hazirla(el); if (s) L.push([el, s]);
    });
    L.forEach(function (x, j) {
      var s = x[1], m = x[0].getAttribute('data-cn'), ad = AD[(k + j) % AD.length];
      if (typeof ad !== 'string' && m === 'p') ad = tek[(k + j) % (tek.length || 1)];
      if (!ad) return;
      var y = ust(ad);
      if (!s.textContent) { s.textContent = y; return; }
      s.classList.add('cn-sn');
      setTimeout(function () { s.textContent = y; s.classList.remove('cn-sn'); }, 350);
    });
  }
  var st = document.createElement('style');
  st.textContent = '.cn-ust{display:block;contain:inline-size;width:0;min-width:100%;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;font-size:.72em;line-height:1.3;font-weight:600;opacity:.85;text-transform:none;letter-spacing:0;transition:opacity .35s;min-height:1.3em}.cn-ust.cn-sn{opacity:0}';
  document.head.appendChild(st);
  fetch('/veri/canlar.json').then(function (r) { return r.ok ? r.json() : []; }).then(function (a) {
    if (!Array.isArray(a) || !a.length) return;
    AD = a; i = Math.floor(Math.random() * a.length); tur(); setInterval(tur, 2600);
  }).catch(function () {});
})();
