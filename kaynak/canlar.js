// 7527iptal.org · Kaybettiğimiz canlar
// Sitedeki "Paylaş" ve "Dilekçe gönder" düğmelerinde, Vaka Almanağı'nda öldürüldüğü kayıtlı canların adları
// sırayla yanıp söner: "Cabbar için dilekçe gönder", "Adapazarı’nda 1.500 can için dilekçe gönder", "Eros için paylaş"…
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
  function yazi(m, x) {
    var d = dil(), n = typeof x === 'string' ? x : (x[d] || x.tr);
    if (m === 'p') return d === 'en' ? 'Share for ' + n : d === 'de' ? 'Für ' + n + ' teilen' : n + ' için paylaş';
    return d === 'en' ? 'Send a petition for ' + n : d === 'de' ? 'Petition für ' + n + ' senden' : n + ' için dilekçe gönder';
  }
  // Düğmenin son yazı parçasını <span class="cn-ad"> içine alır; emoji ve simgeler yerinde kalır
  function hazirla(el) {
    if (el.closest('[data-notr],#admin-box,#admin-modal,#adm-box')) return null;
    var s = el.querySelector('.cn-ad');
    if (s) return s;
    var m = el.getAttribute('data-cn');
    if (!m) {
      var t = sade(el.textContent);
      if (HARIC.test(el.textContent)) return null;
      m = DIL.test(t) ? 'd' : PAY.test(t) ? 'p' : '';
      if (!m) return null;
      el.setAttribute('data-cn', m);
    } else { var t2 = sade(el.textContent); if (!DIL.test(t2) && !PAY.test(t2)) return null; }
    var w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null), n, son = null;
    while ((n = w.nextNode())) if (/\p{L}/u.test(n.nodeValue)) son = n;
    if (!son) return null;
    var v = son.nodeValue, a = v.search(/\p{L}/u), b = v.length - v.split('').reverse().join('').search(/\p{L}/u);
    s = document.createElement('span'); s.className = 'cn-ad'; s.setAttribute('data-notr', '');
    s.setAttribute('data-ilk', v.slice(a, b)); s.textContent = v.slice(a, b);
    var p = son.parentNode;
    if (a > 0) p.insertBefore(document.createTextNode(v.slice(0, a)), son);
    p.insertBefore(s, son);
    if (b < v.length) p.insertBefore(document.createTextNode(v.slice(b)), son);
    p.removeChild(son);
    return s;
  }
  function tur() {
    if (document.visibilityState !== 'visible' || !AD.length) return;
    var k = i % (AD.length + 1), ad = k === AD.length ? '' : AD[k]; i++;
    var L = [];
    Array.prototype.forEach.call(document.querySelectorAll('button, a'), function (el) {
      if (!el.offsetParent) return;
      var s = hazirla(el); if (s) L.push([el, s]);
    });
    L.forEach(function (x) { x[1].classList.add('cn-sn'); });
    setTimeout(function () {
      L.forEach(function (x) {
        var el = x[0], s = x[1];
        if (!el.contains(s)) return;
        var m = el.getAttribute('data-cn'), a = ad;
        if (a && typeof a !== 'string' && m === 'p') a = AD.filter(function (z) { return typeof z === 'string'; })[k % 24] || '';
        var h = el.offsetHeight;
        s.textContent = a ? yazi(m, a) : s.getAttribute('data-ilk');
        // Uzun toplu vaka yazısı düğmeyi iki satıra taşırıyorsa (sayfa zıplamasın) o düğmede bir can adı gösterilir
        if (a && typeof a !== 'string' && el.offsetHeight > h + 2) s.textContent = yazi(m, AD.filter(function (z) { return typeof z === 'string'; })[k % 24] || 'Cabbar');
        s.classList.remove('cn-sn');
      });
    }, 450);
  }
  var st = document.createElement('style');
  st.textContent = '.cn-ad{transition:opacity .45s}.cn-ad.cn-sn{opacity:0}';
  document.head.appendChild(st);
  fetch('/veri/canlar.json').then(function (r) { return r.ok ? r.json() : []; }).then(function (a) {
    if (!Array.isArray(a) || !a.length) return;
    AD = a; setInterval(tur, 2600);
  }).catch(function () {});
})();
