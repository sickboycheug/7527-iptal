/* Supabase isteklerini sitenin kendi adresinden (7527iptal.org/sb/) geçirir.
   Reklam/izleyici engelleyiciler sitenin kendi adresini kesmez; ayrıca her istekte ek CORS turu olmaz.
   Köprü çalışmazsa istek kendiliğinden doğrudan Supabase'e gider (site asla bozulmaz). */
(function () {
  var SB = 'https://mednnlpprdgupdajmrin.supabase.co';
  var acik = /(^|\.)7527iptal\.org$/.test(location.hostname);
  var kapali = false;
  window.sbFetch = function (input, init) {
    var u = typeof input === 'string' ? input : (input instanceof URL ? input.href : null);
    if (!acik || kapali || !u || (u.indexOf(SB + '/rest/v1/') !== 0 && u.indexOf(SB + '/storage/v1/') !== 0)) return fetch(input, init);
    // Yalnızca okuyan RPC'ler de GET gibi güvenle tekrar denenir (yazma isteği asla iki kez gitmez)
    var oku = /\/rest\/v1\/rpc\/(public_|list_|get_|campaign_counts|petition_status|petition_existing|petition_sent_targets|petition_public_map|gv_fp_public|gv_fp_image|gv_public_map|gv_live_get|mp_petition_counts|kt_rapor)/.test(u);
    var get = !init || !init.method || /^(GET|HEAD)$/i.test(init.method) || oku;
    // Aynı okuma isteği sayfada iki kez gitmesin (vakalar, saha kayıtları birden çok yerde kullanılıyor): ilk yanıt 60 sn paylaşılır
    if (oku) {
      var ak = u + '|' + (init && typeof init.body === 'string' ? init.body : '');
      var o = ONB[ak];
      if (o && Date.now() - o.t < 60000) return o.p.then(function (r) { return r.clone(); });
      var p = gonder(u, input, init, get);
      ONB[ak] = { t: Date.now(), p: p };
      p.then(function (r) { if (!r.ok) delete ONB[ak]; }, function () { delete ONB[ak]; });
      return p.then(function (r) { return r.clone(); });
    }
    return gonder(u, input, init, get);
  };
  var ONB = {};
  function gonder(u, input, init, get) {
    return fetch('/sb' + u.slice(SB.length), init).then(function (r) {
      if (r.headers.get('x-sb-kopru') && !(get && r.status >= 500)) return r;
      if (r.headers.get('x-sb-kopru')) return fetch(input, init); // köprü hata verdi: bu okuma doğrudan gitsin
      kapali = true; return fetch(input, init);          // köprü yok: istek Supabase'e hiç ulaşmadı, doğrudan git
    }, function (e) {
      if (get) { kapali = true; return fetch(input, init); }
      throw e;                                             // yazma isteği iki kez gitmesin
    });
  }
  window.SB_SECENEK = { global: { fetch: function (a, b) { return window.sbFetch(a, b); } } };
})();
