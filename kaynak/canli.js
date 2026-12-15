/* 7527iptal.org · Canlı yayın penceresi (her sayfada, sohbet balonunun üstünde)
   Yayın varsa düğme kırmızı yanıp söner ve pencere o yayını açar; yoksa ARA ACTIVISTS kanalının son videoları döner.
   Yayın bilgisi: gv_live_get (yönetici açar/kapatır) ve /p/tv-canli (kanal canlıysa kendiliğinden). */
(function () {
  'use strict';
  if (window.top !== window.self || /[?&]sohbet=1/.test(location.search)) return;
  var SB = 'https://mednnlpprdgupdajmrin.supabase.co', SBK = 'sb_publishable_4xahmL7yt4C53MAJuorucg_qhImIEwn';
  var TV = ['KOygN88p5aY', 'pdl2lqZh7dE', 'DcvVTvRz46o', 'zQMSV1BFUGA'];
  var KANAL = 'https://www.youtube.com/@ARA-AnimalRightsActivists?sub_confirmation=1';
  var dugme, pencere, bilgi = null;
  function el(t, css, x) { var e = document.createElement(t); if (css) e.style.cssText = css; if (x != null) e.textContent = x; return e; }
  function mobil() { return window.innerWidth < 640; }
  function ytId(u) { var m = /(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:[^#\s]*&)?v=|live\/|embed\/|shorts\/))([\w-]{11})/i.exec(u || ''); return m ? m[1] : ''; }
  function durumAl() {
    if (bilgi) return bilgi;
    var a = fetch(SB + '/rest/v1/rpc/gv_live_get', { method: 'POST', headers: { apikey: SBK, Authorization: 'Bearer ' + SBK, 'Content-Type': 'application/json' }, body: '{}' })
      .then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; });
    var b = /7527iptal\.org$/.test(location.hostname) ? fetch('/p/tv-canli', { cache: 'no-store' }).then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; }) : Promise.resolve(null);
    bilgi = Promise.all([a, b]).then(function (r) {
      var d = r[0] || {}, oto = r[1] && r[1].on && /^[\w-]{11}$/.test(r[1].id || '') ? r[1] : null;
      var id = (d.on && d.url ? String(d.url).split(/\s+/).map(ytId).filter(Boolean)[0] : '') || (oto ? oto.id : '');
      return { id: id, baslik: (d.on && d.title) || (oto && oto.title) || '' };
    });
    return bilgi;
  }
  function boyut() {
    if (!pencere) return;
    pencere.style.cssText = mobil()
      ? 'position:fixed;left:0;right:0;bottom:0;max-height:100vh;overflow:auto;z-index:10001;display:flex;flex-direction:column;background:#0b0f0d;border-top:1px solid #3f3f46;border-radius:16px 16px 0 0;box-shadow:0 -12px 32px rgba(0,0,0,.6);font-family:Inter,system-ui,sans-serif'
      : 'position:fixed;right:16px;bottom:16px;width:440px;z-index:10001;display:flex;flex-direction:column;background:#0b0f0d;border:1px solid #3f3f46;border-radius:14px;overflow:hidden;box-shadow:0 12px 32px rgba(0,0,0,.55);font-family:Inter,system-ui,sans-serif';
  }
  function kapat() { if (pencere) { pencere.remove(); pencere = null; } dugme.style.display = 'flex'; }
  function ac() {
    if (pencere) return;
    pencere = el('div'); pencere.setAttribute('role', 'dialog'); pencere.setAttribute('aria-label', 'Canlı yayın');
    var ust = el('div', 'display:flex;align-items:center;gap:8px;padding:8px 8px 8px 12px;border-bottom:1px solid #3f3f46;background:#111113');
    var bas = el('div', 'flex:1;min-width:0;color:#fff;font:800 16px Inter,system-ui,sans-serif', '🔴 Canlı yayın');
    var x = el('button', 'width:34px;height:34px;border:0;border-radius:8px;background:transparent;color:#34d399;font:700 18px/1 Inter,system-ui,sans-serif;cursor:pointer', '✕');
    x.type = 'button'; x.setAttribute('aria-label', 'Kapat'); x.onclick = kapat;
    ust.appendChild(bas); ust.appendChild(x); pencere.appendChild(ust);
    var cer = el('div', 'position:relative;width:100%;aspect-ratio:16/9;background:#000');
    var dur = el('p', 'margin:0;padding:10px 12px;color:#d4d4d8;font:600 13px/1.45 Inter,system-ui,sans-serif', 'Yayın durumu yükleniyor…');
    var alt = el('div', 'display:grid;grid-template-columns:1fr 1fr;gap:8px;padding:0 12px 12px');
    var abo = el('a', 'display:block;text-align:center;padding:10px;border-radius:999px;background:#dc2626;color:#fff;text-decoration:none;font:800 13px Inter,system-ui,sans-serif', '🔔 Kanala abone ol');
    abo.href = KANAL; abo.target = '_blank'; abo.rel = 'noopener';
    var soh = el('button', 'display:block;padding:10px;border-radius:999px;border:1px solid #10b981;background:transparent;color:#34d399;font:800 13px Inter,system-ui,sans-serif;cursor:pointer', '💬 Sohbete yaz');
    soh.type = 'button'; soh.onclick = function () { kapat(); var b = document.getElementById('sohbet-balon'); if (b) b.click(); };
    alt.appendChild(abo); alt.appendChild(soh);
    pencere.appendChild(cer); pencere.appendChild(dur); pencere.appendChild(alt);
    document.body.appendChild(pencere); boyut(); dugme.style.display = 'none';
    durumAl().then(function (d) {
      var f = el('iframe', 'position:absolute;inset:0;width:100%;height:100%;border:0');
      f.title = 'ARA ACTIVISTS'; f.allowFullscreen = true;
      f.setAttribute('allow', 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share');
      if (d.id) { f.src = 'https://www.youtube-nocookie.com/embed/' + d.id + '?rel=0&playsinline=1&autoplay=1'; dur.textContent = 'Şu an canlıdayız' + (d.baslik ? ': ' + d.baslik : '') + '. Sorunu sohbete yaz.'; }
      else { f.src = 'https://www.youtube-nocookie.com/embed/' + TV[0] + '?playlist=' + TV.join(',') + '&loop=1&rel=0&playsinline=1'; dur.textContent = 'Şu an canlı yayın yok. Yayın başlayınca burada açılır; kanala abone ol, haberin olsun.'; }
      cer.appendChild(f);
    });
  }
  window.__canliAc = function () { if (dugme) ac(); };
  function kur() {
    dugme = el('button', 'position:fixed;right:20px;bottom:82px;z-index:10000;height:30px;padding:0 10px;border-radius:999px;border:2px solid #ef4444;background:#18181b;color:#fff;font:800 11px Inter,system-ui,sans-serif;letter-spacing:.06em;display:flex;align-items:center;gap:7px;cursor:pointer;box-shadow:0 6px 18px rgba(0,0,0,.45)');
    dugme.type = 'button'; dugme.id = 'canli-dugme'; dugme.setAttribute('aria-label', 'Canlı yayını aç');
    var n = el('i', 'width:9px;height:9px;border-radius:50%;background:#ef4444;display:inline-block');
    dugme.appendChild(n); dugme.appendChild(document.createTextNode('CANLI'));
    dugme.onclick = ac;
    document.body.appendChild(dugme);
    // Eski /gorev?tv=1 bağlantıları buraya ?canli=1 ile gelir: yayın penceresi kendiliğinden açılır
    if (/[?&]canli=1(&|$)/.test(location.search)) setTimeout(ac, 300);
    window.addEventListener('resize', boyut);
    // Yayın varsa düğme yanıp söner (veri hafif: yalnızca durum bilgisi)
    setTimeout(function () {
      durumAl().then(function (d) {
        if (!d.id) return;
        dugme.style.background = '#dc2626';
        var st = el('style'); st.textContent = '@keyframes cnl{50%{opacity:.35}}#canli-dugme i{animation:cnl 1.2s infinite;background:#fff!important}';
        document.head.appendChild(st);
      });
    }, 2500);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', kur); else kur();
})();
