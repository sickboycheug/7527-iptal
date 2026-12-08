/* Yaşam alanları: ihtiyaç haritası ve ihtiyaç üzerinden denetim (hakikat › Harita › Yaşam alanı)
   Zincir: ihtiyaç BİLDİRİLDİ → sahadan DOĞRULANDI → KARŞILANDI (teslim kanıtıyla).
   Veri: Supabase ya_public (belgeler/supabase-kurulum-16-yasam-alanlari.sql). Kurulmadıysa veri/yasam-alanlari.txt okunur (bildirim kapalı).
   Açık adres yok: yalnız il ve ilçe. Bildirenin telefon ve e-postası yalnız yöneticiye görünür. */
(function () {
  var ASAMA = { bildirildi: ['Bildirildi', '#fbbf24'], dogrulandi: ['Doğrulandı', '#38bdf8'], karsilandi: ['Karşılandı', '#34d399'], reddedildi: ['Reddedildi', '#a1a1aa'] };
  var KALEM = ['Kulübe', 'Branda / yalıtım', 'Saman / altlık', 'Isıtma', 'Kuru mama', 'Yaş mama', 'Su', 'İlaç', 'Parazit damlası', 'Hasta bezi', 'Tedavi / klinik', 'Kısırlaştırma', 'Nakil', 'Padok / tel', 'Gölgelik', 'Diğer'];
  var KIS = { 'Kulübe': 1, 'Branda / yalıtım': 1, 'Saman / altlık': 1, 'Isıtma': 1, 'Kuru mama': 1, 'Yaş mama': 1, 'Mama': 1 };
  function kis(i) { var m = new Date().getMonth(); return (m >= 10 || m <= 2) && KIS[i.kalem]; }
  var KANIT = { dekont: '🧾 Dekont', kargo: '📦 Kargo', teslim: '📷 Teslim', kullanim: '🎥 Kullanım', fatura: '🧾 Fatura', dogrulama: '👁 Sahada görüldü' };
  var YONTEM = { dogrudan_siparis: 'Satıcıdan doğrudan alana kargo', kargo: 'Kargoyla gönderim', elden: 'Elden teslim' };
  // Güven: kayıtlar konuşur. Kanıtlı karşılanan ihtiyaç ve uyarı sayısına göre
  function guven(x) {
    var k = 0, t = 0; (x.ihtiyac || []).forEach(function (i) { if (i.asama === 'karsilandi' && i.tur !== 'ihlal') { t++; if ((i.kanit || []).some(function (z) { return z.tur === 'kullanim' || z.tur === 'teslim'; })) k++; } });
    var u = uyarilar(x).length;
    if (u) return ['⚠ Takipte', '#fbbf24']; if (k) return ['✓ Kanıtlı yardım: ' + k, '#34d399']; if (t) return ['Kullanım kanıtı bekleniyor', '#a1a1aa']; return null;
  }
  var IHLAL = ['Bakımsızlık / ihmal', 'Aç / susuz bırakma', 'Tedavi edilmeyen hasta canlar', 'Kapasite aşımı', 'Şiddet', 'Kaybolan / ölen canlar', 'Beslemenin engellenmesi', 'Diğer'];
  var TUR = { yasam_alani: '🏡 Yaşam alanı', besleme: '🌲 Orman / arazi beslemesi', barinak_gonullu: '🏛 Belediye barınağı (gönüllü grubu)' };
  function asAd(i, a) { return i.tur === 'ihlal' && a === 'karsilandi' ? 'Giderildi' : ASAMA[a][0]; }
  var ADM = null, DB = false, RPC = null, FN = null, SITE = 'https://7527iptal.org';
  function el(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }
  function gun(d) { return d ? Math.floor((Date.now() - new Date(d).getTime()) / 864e5) : 0; }
  function trT(d) { try { return new Date(d).toLocaleDateString('tr-TR', { day: 'numeric', month: 'short', year: 'numeric' }); } catch (e) { return ''; } }
  function pin() { try { var o = JSON.parse(localStorage.getItem('gv_admin_pin') || 'null'); return o && o.p ? String(o.p) : ''; } catch (e) { return ''; } }
  function acik(i) { return i.asama === 'bildirildi' || i.asama === 'dogrulandi'; }

  // Veri: önce sunucu, olmazsa dosya
  async function yukle(rpc, fn) {
    RPC = rpc; if (fn) FN = fn;
    try { var d = await rpc('ya_public'); if (Array.isArray(d) && d.length) { DB = true; return d; } } catch (e) {}
    DB = false;
    try {
      var t = await (await fetch('/veri/yasam-alanlari.txt')).text();
      return t.split('\n').filter(function (l) { return l.trim() && l[0] !== '#'; }).map(function (l) {
        var p = l.split('|');
        return { il: p[0], ilce: p[1] || '', ad: p[2], odak: p[3] || '', bag: p[5] || '', durum: p[6] || 'doğrulanmadı', tur: TUR[p[7]] ? p[7] : 'yasam_alani',
          ihtiyac: (p[4] || '').split(',').map(function (k) { return k.trim(); }).filter(Boolean).map(function (k) { return { kalem: k, asama: 'bildirildi', kanit: [] }; }) };
      });
    } catch (e) { return []; }
  }

  // Denetim uyarıları: ihtiyaç zinciri üzerinden
  function uyarilar(x) {
    var U = [], L = x.ihtiyac || [];
    L.forEach(function (i) {
      if (i.asama === 'bildirildi' && i.tarih && gun(i.tarih) > 30) U.push(i.kalem + ': ' + gun(i.tarih) + ' gündür sahadan doğrulanmadı');
      if (i.tur === 'ihlal' && acik(i)) U.push('İhlal / ihmal: ' + i.kalem + ' (' + asAd(i, i.asama) + ')');
      if (i.tur !== 'ihlal' && i.asama === 'karsilandi' && !(i.kanit || []).some(function (k) { return k.tur === 'teslim' || k.tur === 'kullanim' || k.tur === 'kargo' || k.tur === 'fatura'; })) U.push(i.kalem + ': karşılandı, teslim kanıtı yok');
      if (i.tur !== 'ihlal' && i.asama === 'karsilandi' && i.guncel && gun(i.guncel) > 14 && !(i.kanit || []).some(function (k) { return k.tur === 'kullanim'; })) U.push(i.kalem + ': teslimden ' + gun(i.guncel) + ' gün sonra kullanım kanıtı yok');
    });
    var say = {};
    L.forEach(function (i) { if (i.tur !== 'ihlal' && i.tarih && gun(i.tarih) <= 90) say[i.kalem] = (say[i.kalem] || 0) + 1; });
    Object.keys(say).forEach(function (k) { if (say[k] >= 3) U.push(k + ': son 90 günde ' + say[k] + ' kez bildirildi, nereye gittiği izlenmeli'); });
    return U;
  }
  // İl rengi: acil açık ihtiyaç kırmızı, açık ihtiyaç sarı, yalnız alan yeşil
  function renk(city, yas) {
    var A = (yas || []).filter(function (x) { return x.il === city; }), ac = [], ul = false;
    A.forEach(function (x) { (x.ihtiyac || []).forEach(function (i) { if (acik(i)) ac.push(i); }); if (uyarilar(x).length) ul = true; });
    if (ac.some(function (i) { return i.acil || i.tur === 'ihlal'; })) return '#dc2626';
    if (ac.length || ul) return '#d97706';
    return '#059669';
  }
  function ozet(yas) {
    var a = 0, b = 0, ac = 0, k = 0, u = 0, ih = 0;
    (yas || []).forEach(function (x) { if (x.tur === 'besleme') b++; else a++; (x.ihtiyac || []).forEach(function (i) { if (i.tur === 'ihlal') { if (acik(i)) ih++; return; } if (acik(i)) ac++; if (i.asama === 'karsilandi') k++; }); if (uyarilar(x).length) u++; });
    return { alan: a, besleme: b, acik: ac, karsilandi: k, uyari: u, ihlal: ih };
  }

  // Küçük pencere (form)
  function pencere(baslik, alanlar, gonder) {
    var o = el('div'); o.style.cssText = 'position:fixed;inset:0;z-index:2147483640;background:rgba(0,0,0,.75);display:flex;align-items:center;justify-content:center;padding:16px';
    var k = el('form'); k.style.cssText = 'background:#111816;border:1px solid #2b3a33;border-radius:16px;padding:16px;width:100%;max-width:420px;max-height:90vh;overflow:auto;color:#e5ece8;font:500 15px Inter,system-ui,sans-serif;text-align:left';
    k.appendChild(el('div', null, baslik)).style.cssText = 'font-weight:800;font-size:17px;margin-bottom:10px';
    var V = {};
    alanlar.forEach(function (a) {
      var lb = el('label'); lb.style.cssText = 'display:block;margin:0 0 10px;font-size:13px;color:#9fb3a8';
      lb.appendChild(document.createTextNode(a.ad));
      var g;
      if (a.secim) { g = el('select'); a.secim.forEach(function (s) { var op = el('option', null, s[1]); op.value = s[0]; g.appendChild(op); }); }
      else if (a.uzun) g = el('textarea'); else { g = el('input'); g.type = a.tip || 'text'; }
      if (a.tip === 'checkbox') { g.style.cssText = 'margin-right:8px'; lb.insertBefore(g, lb.firstChild); lb.style.color = '#e5ece8'; }
      else g.style.cssText = 'display:block;width:100%;box-sizing:border-box;margin-top:4px;padding:9px 10px;border-radius:10px;border:1px solid #2b3a33;background:#0b0f0d;color:#e5ece8;font:inherit';
      if (a.ph) g.placeholder = a.ph; if (a.uzun) g.rows = 3;
      lb.appendChild(g); k.appendChild(lb); V[a.k] = g;
    });
    var dur = el('p'); dur.style.cssText = 'min-height:18px;margin:4px 0 8px;font-size:13px;color:#fbbf24'; k.appendChild(dur);
    var sat = el('div'); sat.style.cssText = 'display:grid;grid-template-columns:1fr 1fr;gap:8px';
    var ip = el('button', 'btn dy-ghost', 'Vazgeç'); ip.type = 'button'; ip.onclick = function () { o.remove(); };
    var ok = el('button', 'btn', 'Gönder'); ok.type = 'submit';
    [ip, ok].forEach(function (b) { b.style.justifyContent = 'center'; sat.appendChild(b); });
    k.appendChild(sat); o.appendChild(k);
    o.addEventListener('click', function (e) { if (e.target === o) o.remove(); });
    k.onsubmit = async function (e) {
      e.preventDefault(); var d = {};
      Object.keys(V).forEach(function (n) { d[n] = V[n].type === 'checkbox' ? V[n].checked : String(V[n].value || '').trim(); });
      ok.disabled = true; dur.textContent = 'Gönderiliyor…';
      try { var m = await gonder(d); dur.style.color = '#34d399'; dur.textContent = m || '✓ Gönderildi.'; setTimeout(function () { o.remove(); }, 1800); }
      catch (er) { ok.disabled = false; dur.style.color = '#fbbf24'; dur.textContent = hata(er); }
    };
    document.body.appendChild(o); var ilk = k.querySelector('input,select,textarea'); if (ilk) ilk.focus();
  }
  function hata(e) {
    var m = String((e && e.message) || e || '');
    if (/phone/.test(m)) return 'Telefon numaranı kontrol et.';
    if (/email/.test(m)) return 'E-posta adresini kontrol et.';
    if (/source/.test(m)) return 'Bağlantı http:// ya da https:// ile başlamalı.';
    if (/too_long/.test(m)) return 'Metin çok uzun.';
    if (/rate/.test(m)) return 'Çok sık bildirim gönderildi, biraz sonra tekrar dene.';
    if (/unauthorized/.test(m)) return 'Yönetici oturumu geçersiz. Dilekçe sayfasından yeniden giriş yap.';
    if (/onay/.test(m)) return m;
    return 'Gönderilemedi. Bilgileri kontrol edip tekrar dene.';
  }
  var ILETISIM = [{ k: 'tel', ad: 'Telefon *', tip: 'tel', ph: '05xx xxx xx xx' }, { k: 'eposta', ad: 'E-posta *', tip: 'email' },
    { k: 'kvkk', ad: 'Telefon ve e-postam yalnızca bu bildirimi doğrulamak için kullanılsın; sitede görünmez.', tip: 'checkbox' }];
  function kvkk(d) { if (!d.kvkk) throw new Error('onay: Gönderebilmek için iletişim onayını işaretle.'); }

  function ihtiyacBildir(x, yenile) {
    pencere('İhtiyaç bildir · ' + x.ad, [{ k: 'kalem', ad: 'Ne gerekiyor? *', secim: KALEM.map(function (s) { return [s, s]; }) },
      { k: 'miktar', ad: 'Miktar', ph: 'Örn. 200 kg kuru mama, 10 kulübe' }, { k: 'aciklama', ad: 'Açıklama', uzun: 1, ph: 'Kaç can var, ne kadar süre yeter, kim teslim alır…' },
      { k: 'acil', ad: 'Acil (canların hayatı risk altında)', tip: 'checkbox' }].concat(ILETISIM), async function (d) {
      kvkk(d);
      await RPC('ya_ihtiyac_bildir', { p_alan_id: x.id, p_kalem: d.kalem, p_miktar: d.miktar, p_aciklama: d.aciklama, p_acil: !!d.acil, p_tel: d.tel, p_eposta: d.eposta, p_tur: 'ihtiyac' });
      if (yenile) yenile(); return '✓ Bildirim alındı. Kontrolden sonra haritada görünecek.';
    });
  }
  function ihlalBildir(x, yenile) {
    pencere('İhlal / ihmal bildir · ' + x.ad, [{ k: 'kalem', ad: 'Ne oluyor? *', secim: IHLAL.map(function (s) { return [s, s]; }) },
      { k: 'aciklama', ad: 'Ne gördün? *', uzun: 1, ph: 'Ne zaman, kaç can, durumları nasıl…' }, { k: 'acil', ad: 'Acil (canların hayatı risk altında)', tip: 'checkbox' }].concat(ILETISIM), async function (d) {
      kvkk(d); if (!d.aciklama) throw new Error('onay: Ne gördüğünü kısaca yaz.');
      await RPC('ya_ihtiyac_bildir', { p_alan_id: x.id, p_kalem: d.kalem, p_miktar: '', p_aciklama: d.aciklama, p_acil: !!d.acil, p_tel: d.tel, p_eposta: d.eposta, p_tur: 'ihlal' });
      if (yenile) yenile(); return '✓ Bildirim alındı. Kontrol edilip sahadan doğrulanacak.';
    });
  }
  function kanitGonder(x, i, yenile) {
    var SEC = i.tur === 'ihlal' ? [['dogrulama|gonullu', 'Sahada gördüm (ihlal gerçek)'], ['kullanim|alan', 'Durum düzeltildi (video / foto)']] :
      [['dekont|yardim_eden', 'Yardım eden: dekont / makbuz'], ['kargo|yardim_eden', 'Yardım eden: kargo takip numarası'], ['teslim|alan', 'Alan: teslim aldım (foto / video)'], ['kullanim|alan', 'Alan: kullanım videosu'], ['fatura|alan', 'Alan: fatura / fiş'], ['dogrulama|gonullu', 'Gönüllü: sahada gördüm']];
    pencere('Kanıt gönder · ' + i.kalem, [{ k: 'tur', ad: 'Kanıt *', secim: SEC },
      { k: 'url', ad: 'Bağlantı (foto, video, dekont görseli, kargo takip)', tip: 'url', ph: 'https://…' }, { k: 'aciklama', ad: 'Açıklama', uzun: 1, ph: 'Kargo firması ve takip no, tutar, tarih…' }].concat(ILETISIM), async function (d) {
      kvkk(d);
      var tk = String(d.tur).split('|'); await RPC('ya_kanit_gonder', { p_ihtiyac_id: i.id, p_tur: tk[0], p_url: d.url, p_aciklama: d.aciklama, p_tel: d.tel, p_eposta: d.eposta, p_kimden: tk[1] });
      if (yenile) yenile(); return '✓ Kanıt alındı. Kontrolden sonra ihtiyacın altında görünecek.';
    });
  }

  // PAYLAŞIM: il ihtiyaç listesi ve tek ihtiyaç (sitenin ortak Paylaş penceresi, il etiketleri ve yerel hesaplarla)
  function ilLink(city) { return SITE + '/hakikat?s=harita&k=ya&il=' + encodeURIComponent(city) + '#harita'; }
  function paylas(baslik, metin, url, city, ilce) {
    var et = ''; try { et = window.OG && OG.vakaEtiket ? OG.vakaEtiket(city, ilce || '') : ''; } catch (e) {}
    var t = metin + (et ? '\n\n' + et : '\n\n#7527İptal');
    if (window.OG && OG.paylas) { OG.paylas({ baslik: baslik, metin: t, url: url, ham: true }); return; }
    if (navigator.share) navigator.share({ title: baslik, text: t, url: url }).catch(function () {}); else { try { navigator.clipboard.writeText(t + '\n\n' + url); } catch (e) {} }
  }
  var SON = 'Karşıladığın ihtiyaç doğrudan alana ulaşır; teslimi haritada görünür.';
  function ilPaylas(city, yas) {
    var A = (yas || []).filter(function (x) { return x.il === city; }), L = [];
    A.forEach(function (x) { (x.ihtiyac || []).forEach(function (i) { if (acik(i) && i.tur !== 'ihlal') L.push((i.acil ? '🚨 ' : '• ') + i.kalem + (i.miktar ? ' (' + i.miktar + ')' : '') + ' · ' + x.ad + (x.ilce ? ' / ' + x.ilce : '')); }); });
    var m = city.toLocaleUpperCase('tr') + ' İHTİYAÇ LİSTESİ\n\n' + (L.length ? city + "'deki yaşam alanlarında ve orman beslemelerinde şu an eksik olanlar:\n" + L.slice(0, 12).join('\n') + (L.length > 12 ? '\n… ve ' + (L.length - 12) + ' ihtiyaç daha' : '') : city + "'de " + A.length + ' yaşam alanı ve orman beslemesi kayıtlı. İhtiyaçlar bildirildikçe burada görünecek.') + '\n\n' + SON;
    paylas(city + ' ihtiyaç listesi', m, ilLink(city), city);
  }
  function ihtiyacPaylas(x, i) {
    var m = (i.acil ? '🚨 ACİL · ' : '') + x.il + (x.ilce ? ' / ' + x.ilce : '') + ' · ' + x.ad + '\n\n' + i.kalem + (i.miktar ? ': ' + i.miktar : '') + ' gerekiyor.' + (i.aciklama ? '\n' + i.aciklama : '') + '\n\nKarşılayabilirsen haritada "Ben karşılarım"a bas.\n' + SON;
    paylas(x.ad + ' · ' + i.kalem, m, ilLink(x.il), x.il, x.ilce);
  }
  function yardimTeklif(x, i, yenile) {
    pencere('Ben karşılarım · ' + i.kalem + ' · ' + x.ad, [{ k: 'ad', ad: 'Adın soyadın *' }, { k: 'ne', ad: 'Ne, ne kadar? *', ph: 'Örn. 100 kg kuru mama, 2 kulübe' }, { k: 'yontem', ad: 'Nasıl ulaştıracaksın? *', secim: [['dogrudan_siparis', 'Satıcıdan doğrudan alana kargo (önerilen)'], ['kargo', 'Ben kargoyla gönderirim'], ['elden', 'Elden teslim ederim']] }].concat(ILETISIM), async function (d) {
      kvkk(d); if (!d.ad || !d.ne) throw new Error('onay: Adını ve ne götüreceğini yaz.');
      await RPC('ya_yardim_teklif', { p_ihtiyac_id: i.id, p_ad: d.ad, p_tel: d.tel, p_eposta: d.eposta, p_ne: d.ne, p_yontem: d.yontem });
      if (yenile) yenile(); return '✓ Alındı. Onaydan sonra alanın adresi ve iletişimi e-postana gelecek. Gönderince dekont ya da kargo takip numarasını "Kanıt gönder"den ekle.';
    });
  }
  function alanEkle(city, yenile, tur) {
    var IL = (window.CITIES || window.TR_ILLER || []);
    pencere('Alanını ekle: yaşam alanı, orman beslemesi ya da barınak gönüllü grubu', [{ k: 'tur', ad: 'Tür *', secim: [['yasam_alani', '🏡 Yaşam alanı'], ['besleme', '🌲 Orman / arazi beslemesi'], ['barinak_gonullu', '🏛 Belediye barınağı (gönüllü grubu olarak)']] },
      IL.length ? { k: 'il', ad: 'İl *', secim: IL.map(function (c) { return [c, c]; }) } : { k: 'il', ad: 'İl *' }, { k: 'ilce', ad: 'İlçe' },
      { k: 'ad', ad: 'Alanın / grubun adı *' }, { k: 'odak', ad: 'Ne yapıyorsunuz?', uzun: 1, ph: 'Engelli, yaşlı canlar; haftada iki gün orman beslemesi…' }, { k: 'can', ad: 'Yaklaşık can sayısı', ph: 'Örn. 120 köpek, 30 kedi' },
      { k: 'bag', ad: 'Instagram / Facebook / web', ph: '@hesap ya da https://…' }, { k: 'adres', ad: 'Açık adres / konum (gizli, yalnız yardım edene iletilir)', uzun: 1 },
      { k: 'sorumlu', ad: 'Sorumlu kişi *' }].concat(ILETISIM), async function (d) {
      kvkk(d); if (!d.il || !d.ad || !d.sorumlu) throw new Error('onay: İl, ad ve sorumlu kişi zorunlu.');
      await RPC('ya_alan_ekle', { p_tur: d.tur, p_il: d.il, p_ilce: d.ilce, p_ad: d.ad, p_odak: d.odak, p_can: d.can, p_bag: d.bag, p_adres: d.adres, p_sorumlu: d.sorumlu, p_tel: d.tel, p_eposta: d.eposta });
      if (yenile) yenile(); return '✓ Kaydın alındı. Kontrolden sonra haritada il ve ilçesiyle görünecek; adres ve iletişim gizli kalır.';
    });
    setTimeout(function () { var s2 = document.querySelectorAll('body > div:last-child form select'); if (tur && s2[0]) s2[0].value = tur; if (city && s2[1]) s2[1].value = city; }, 0);
  }

  // Bir ilin kartları
  function say(city, info, yas, yenile) {
    info.textContent = '';
    // Açık ihlali / ihtiyacı olan alanlar önce
    function puan(x) { var p = 0; (x.ihtiyac || []).forEach(function (i) { if (acik(i)) p += i.tur === 'ihlal' || i.acil ? 10 : 1; }); return p; }
    var YL = (yas || []).filter(function (x) { return x.il === city; }).sort(function (a, c) { return puan(c) - puan(a); });
    var b = el('div'); b.appendChild(el('b', null, city + ' — ' + YL.length + ' kayıt')); info.appendChild(b);
    // İl ihtiyaç listesi: tüm alanların açık ihtiyaçları tek listede
    var IH = []; YL.forEach(function (x) { (x.ihtiyac || []).forEach(function (i) { if (acik(i) && i.tur !== 'ihlal') IH.push([x, i]); }); });
    IH.sort(function (a, c) { return ((c[1].acil ? 2 : 0) + (kis(c[1]) ? 1 : 0)) - ((a[1].acil ? 2 : 0) + (kis(a[1]) ? 1 : 0)); });
    var lb = el('div'); lb.style.cssText = 'margin-top:10px;padding:10px 12px;border:1px solid #92400e;border-radius:12px;text-align:left;background:rgba(251,191,36,.05)';
    lb.appendChild(el('div', null, '📋 ' + city + ' ihtiyaç listesi · ' + IH.length + ' açık ihtiyaç')).style.cssText = 'font-weight:800';
    IH.forEach(function (p, n) {
      var x = p[0], i = p[1], r = el('div'); if (n >= 5) r.hidden = true; r.style.cssText = 'display:flex;flex-wrap:wrap;gap:6px 10px;align-items:center;margin-top:6px;font-size:14px';
      r.appendChild(el('span', null, (i.acil ? '🚨 ' : kis(i) ? '❄️ ' : '• ') + i.kalem + (i.miktar ? ' (' + i.miktar + ')' : '') + ' · ' + x.ad + (x.ilce ? ' / ' + x.ilce : '')));
      r.appendChild(el('span', null, asAd(i, i.asama))).style.cssText = 'font-size:12px;color:' + ASAMA[i.asama][1];
      if (i.yardim) r.appendChild(el('span', null, '🤝 ' + i.yardim + ' kişi karşılıyor')).style.cssText = 'font-size:12px;color:#34d399';
      if (DB && i.id) { var yb = el('button', 'btn', '🤝 Ben karşılarım'); yb.type = 'button'; yb.style.cssText = 'padding:3px 10px;font-size:12px'; yb.onclick = function () { yardimTeklif(x, i, yenile); }; r.appendChild(yb); }
      var pb = el('button', 'btn dy-ghost', '📤 Paylaş'); pb.type = 'button'; pb.style.cssText = 'padding:3px 10px;font-size:12px'; pb.onclick = function () { ihtiyacPaylas(x, i); }; r.appendChild(pb);
      lb.appendChild(r);
    });
    if (!IH.length) lb.appendChild(el('div', null, 'Şu an bildirilmiş açık ihtiyaç yok. Bildiğin bir ihtiyaç varsa ilgili alanın kartından ekle.')).style.cssText = 'margin-top:6px;color:#a1a1aa;font-size:14px';
    if (IH.length > 5) { var lm = el('button', 'btn dy-ghost', 'Tüm liste (' + IH.length + ')'); lm.type = 'button'; lm.style.cssText = 'margin-top:8px;padding:4px 12px;font-size:12px'; lm.onclick = function () { Array.prototype.forEach.call(lb.querySelectorAll('div[hidden]'), function (z) { z.hidden = false; }); lm.remove(); }; lb.appendChild(lm); }
    var ust = el('div'); ust.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:8px;margin-top:10px';
    var ps = el('button', 'btn', '📤 ' + city + ' ihtiyaç listesini paylaş'); ps.type = 'button'; ps.style.justifyContent = 'center'; ps.onclick = function () { ilPaylas(city, yas); }; ust.appendChild(ps);
    if (DB) { var ae = el('button', 'btn dy-ghost', '➕ Alanını / beslemeni ekle'); ae.type = 'button'; ae.style.justifyContent = 'center'; ae.onclick = function () { alanEkle(city, yenile); }; ust.appendChild(ae); }
    lb.appendChild(ust); info.appendChild(lb);
    YL.forEach(function (x, n) {
      var k = el('div'); if (n >= 3) k.hidden = true;
      k.style.cssText = 'margin-top:8px;padding:10px 12px;border:1px solid var(--line);border-radius:12px;text-align:left';
      var tr_ = el('div', null, TUR[x.tur] || TUR.yasam_alani); tr_.style.cssText = 'font-size:12px;font-weight:700;color:#9fb3a8;margin-bottom:2px'; var gv = guven(x); if (gv) { var gb = el('span', null, ' · ' + gv[0]); gb.style.color = gv[1]; tr_.appendChild(gb); } k.appendChild(tr_);
      k.appendChild(el('b', null, x.ad + (x.ilce ? ' · ' + x.ilce : ''))); if (x.odak) k.appendChild(el('div', null, x.odak)); if (x.can) k.appendChild(el('div', null, '🐾 ' + x.can)).style.cssText = 'font-size:14px;color:#9fb3a8';
      [['ihtiyac', 'İhtiyaçlar'], ['ihlal', 'İhlal / ihmal bildirimleri']].forEach(function (BL) {
      var L = (x.ihtiyac || []).filter(function (i) { return (i.tur || 'ihtiyac') === BL[0]; }).sort(function (a, c) { return (acik(c) ? 1 : 0) - (acik(a) ? 1 : 0); });
      if (L.length) {
        var h = el('div', null, BL[1]); h.style.cssText = 'margin-top:8px;font-weight:800;font-size:13px;letter-spacing:.04em;text-transform:uppercase;color:#9fb3a8'; k.appendChild(h);
        L.forEach(function (i) {
          var r = el('div'); r.style.cssText = 'margin-top:6px;padding:8px;border-radius:10px;background:rgba(255,255,255,.03)';
          var s = el('div'); s.style.cssText = 'display:flex;flex-wrap:wrap;gap:6px 10px;align-items:center';
          s.appendChild(el('b', null, (i.acil && acik(i) ? '🚨 ' : '') + i.kalem + (i.miktar ? ' · ' + i.miktar : '')));
          ['bildirildi', 'dogrulandi', 'karsilandi'].forEach(function (a, j) {
            var gec = ['bildirildi', 'dogrulandi', 'karsilandi'].indexOf(i.asama) >= j;
            var c = el('span', null, asAd(i, a)); c.style.cssText = 'font-size:12px;font-weight:700;padding:2px 8px;border-radius:999px;border:1px solid ' + (gec ? ASAMA[a][1] : '#3f3f46') + ';color:' + (gec ? ASAMA[a][1] : '#71717a'); s.appendChild(c);
          });
          if (i.yardim) s.appendChild(el('span', null, '🤝 ' + i.yardim + ' kişi karşılıyor')).style.cssText = 'font-size:12px;color:#34d399';
          r.appendChild(s);
          if (i.aciklama) r.appendChild(el('div', null, i.aciklama)).style.cssText = 'font-size:14px;margin-top:4px';
          var alt = el('div'); alt.style.cssText = 'display:flex;flex-wrap:wrap;gap:4px 12px;align-items:center;margin-top:4px;font-size:13px;color:#a1a1aa';
          if (i.tarih) alt.appendChild(el('span', null, 'Bildirim: ' + trT(i.tarih)));
          (i.kanit || []).forEach(function (kn) {
            var ad = KANIT[kn.tur] || 'Kanıt';
            if (kn.url) { var a2 = el('a', null, ad); a2.href = kn.url; a2.target = '_blank'; a2.rel = 'noopener'; a2.style.color = '#34d399'; alt.appendChild(a2); }
            else alt.appendChild(el('span', null, ad + ': ' + (kn.aciklama || '')));
          });
          if (DB && i.id && i.asama !== 'reddedildi') { var kb = el('button', 'btn dy-ghost', '📎 Kanıt gönder'); kb.type = 'button'; kb.style.cssText = 'padding:4px 10px;font-size:12px'; kb.onclick = function () { kanitGonder(x, i, yenile); }; alt.appendChild(kb); }
          r.appendChild(alt); k.appendChild(r);
        });
      } else if (BL[0] === 'ihtiyac') k.appendChild(el('div', null, 'Henüz bildirilmiş ihtiyaç yok.')).style.cssText = 'margin-top:6px;color:#a1a1aa;font-size:14px';
      });
      var U = uyarilar(x);
      if (U.length) { var w = el('div'); w.style.cssText = 'margin-top:8px;padding:8px;border-radius:10px;border:1px solid #92400e;background:#1c1206;color:#fbbf24;font-size:13px'; w.appendChild(el('b', null, '⚠ Denetim: ')); w.appendChild(document.createTextNode(U.join(' · '))); k.appendChild(w); }
      var alt2 = el('div'); alt2.style.cssText = 'display:flex;flex-wrap:wrap;gap:6px 12px;align-items:center;margin-top:8px;font-size:13px';
      var d = el('span', null, x.durum === 'doğrulandı' ? '✓ Alan doğrulandı' : 'Alan doğrulanmadı'); d.style.color = x.durum === 'doğrulandı' ? '#34d399' : '#a1a1aa'; alt2.appendChild(d);
      if (x.bag) { var u = x.bag.charAt(0) === '@' ? 'https://www.instagram.com/' + x.bag.slice(1) + '/' : x.bag, a = el('a', null, x.bag.charAt(0) === '@' ? x.bag : x.bag.replace(/^https?:\/\//, '').slice(0, 40)); a.href = u; a.target = '_blank'; a.rel = 'noopener'; a.style.color = '#34d399'; alt2.appendChild(a); }
      if (DB && x.id) { var ib = el('button', 'btn', '➕ İhtiyaç bildir'); ib.type = 'button'; ib.style.cssText = 'padding:5px 12px;font-size:13px'; ib.onclick = function () { ihtiyacBildir(x, yenile); }; alt2.appendChild(ib);
        var hb = el('button', 'btn dy-ghost', '⚠ İhlal / ihmal bildir'); hb.type = 'button'; hb.style.cssText = 'padding:5px 12px;font-size:13px;border-color:#f87171;color:#f87171'; hb.onclick = function () { ihlalBildir(x, yenile); }; alt2.appendChild(hb); }
      k.appendChild(alt2); info.appendChild(k);
    });
    if (YL.length > 3) { var dm = el('button', 'btn dy-ghost', 'Daha fazla göster (' + (YL.length - 3) + ')'); dm.type = 'button'; dm.style.margin = '10px auto 0'; dm.onclick = function () { Array.prototype.forEach.call(info.querySelectorAll(':scope > div[hidden]'), function (z) { z.hidden = false; }); dm.remove(); }; info.appendChild(dm); }
    if (pin() && DB) yonetici(info, yas, yenile, city);
  }

  // YÖNETİCİ: onay bekleyenler ve her kayıt üzerinde tam yetki (onayla, aşama değiştir, acil, sil)
  async function yonetici(kap, yas, yenile, city) {
    var bx = el('div'); bx.style.cssText = 'margin-top:14px;padding:10px;border:1px dashed #b45309;border-radius:12px;text-align:left;font-size:14px';
    bx.appendChild(el('b', null, '🔑 Yönetici · ' + (city || 'tüm iller'))); kap.appendChild(bx);
    var d; try { d = await RPC('ya_admin_list', { p_pin: pin() }); } catch (e) { bx.appendChild(el('div', null, hata(e))); return; }
    ADM = d;
    var ad = {}; (yas || []).forEach(function (x) { ad[x.id] = x; }); (d.alan || []).forEach(function (a) { ad[a.id] = Object.assign({}, ad[a.id] || {}, a); });
    var IH = (d.ihtiyac || []).filter(function (i) { return !city || (ad[i.alan_id] && ad[i.alan_id].il === city); });
    var KN = (d.kanit || []).filter(function (k) { var i = (d.ihtiyac || []).find(function (z) { return z.id === k.ihtiyac_id; }); return i && (!city || (ad[i.alan_id] && ad[i.alan_id].il === city)); });
    function dg(t, f, renk) { var b = el('button', 'btn dy-ghost', t); b.type = 'button'; b.style.cssText = 'padding:3px 9px;font-size:12px' + (renk ? ';border-color:' + renk + ';color:' + renk : ''); b.onclick = async function () { b.disabled = true; try { await f(); yenile(); } catch (e) { b.disabled = false; alert(hata(e)); } }; return b; }
    // Siteden gelen, onay bekleyen alanlar (gizli bilgileriyle)
    var BA = (d.alan || []).filter(function (a) { return !a.onay && (!city || a.il === city); });
    if (BA.length) { bx.appendChild(el('div', null, '⏳ Onay bekleyen yeni alan: ' + BA.length)).style.cssText = 'margin-top:8px;font-weight:800'; }
    BA.forEach(function (a) {
      var r = el('div'); r.style.cssText = 'margin-top:6px;padding:8px;border-radius:10px;background:rgba(255,255,255,.04)';
      r.appendChild(el('div', null, (TUR[a.tur] || '') + ' · ' + a.ad + ' · ' + a.il + (a.ilce ? ' / ' + a.ilce : '') + (a.can_sayisi ? ' · ' + a.can_sayisi : '')));
      if (a.odak) r.appendChild(el('div', null, a.odak)).style.color = '#a1a1aa';
      r.appendChild(el('div', null, '🔒 ' + (a.adres || 'adres yok') + ' · ' + (a.sorumlu || '') + ' · ☎ ' + (a.tel || '') + ' · ✉ ' + (a.eposta || ''))).style.color = '#a1a1aa';
      var s2 = el('div'); s2.style.cssText = 'display:flex;flex-wrap:wrap;gap:6px;margin-top:6px';
      s2.appendChild(dg('Onayla', function () { return RPC('ya_admin_alan_onay', { p_pin: pin(), p_id: a.id, p_onay: true }); }, '#34d399'));
      s2.appendChild(dg('Düzenle', function () { return new Promise(function (ok) { alanForm(a, city, ok); }); }));
      s2.appendChild(dg('Sil', function () { return RPC('ya_admin_sil', { p_pin: pin(), p_tablo: 'alan', p_id: a.id }); }, '#f87171'));
      r.appendChild(s2); bx.appendChild(r);
    });
    // Yardım teklifleri: onaylanınca iki taraf birbirinin bilgisini sistemden e-postayla alır
    var IHall = {}; (d.ihtiyac || []).forEach(function (i) { IHall[i.id] = i; });
    var YD = (d.yardim || []).filter(function (y) { var i = IHall[y.ihtiyac_id]; return i && (!city || (ad[i.alan_id] && ad[i.alan_id].il === city)); });
    if (YD.length) bx.appendChild(el('div', null, '🤝 Yardım teklifleri: ' + YD.length + ' (bekleyen ' + YD.filter(function (y) { return y.durum === 'teklif'; }).length + ')')).style.cssText = 'margin-top:8px;font-weight:800';
    YD.forEach(function (y) {
      var i = IHall[y.ihtiyac_id], a = ad[i.alan_id] || {}, r = el('div'); r.style.cssText = 'margin-top:6px;padding:8px;border-radius:10px;background:rgba(255,255,255,.04)';
      r.appendChild(el('div', null, ({ teklif: '⏳ Teklif', onaylandi: '✓ Onaylandı', teslim: '📦 Teslim edildi', iptal: '✕ İptal' }[y.durum]) + ' · ' + y.ad + ' → ' + (a.ad || '?') + ' · ' + i.kalem + ' · ' + (y.ne || '') + (y.yontem ? ' · ' + (YONTEM[y.yontem] || y.yontem) : '')));
      r.appendChild(el('div', null, '☎ ' + y.tel + ' · ✉ ' + y.eposta)).style.color = '#a1a1aa';
      var s3 = el('div'); s3.style.cssText = 'display:flex;flex-wrap:wrap;gap:6px;margin-top:6px';
      if (y.durum === 'teklif') s3.appendChild(dg('Onayla ve iki tarafa bilgi gönder', async function () {
        await RPC('ya_admin_yardim', { p_pin: pin(), p_id: y.id, p_durum: 'onaylandi' });
        if (!FN) throw new Error('onay: Onaylandı, ama e-posta bu sayfadan gönderilemedi.');
        var yer = a.il + (a.ilce ? ' / ' + a.ilce : '');
        await FN('send-invite', { pin: pin(), to: y.eposta, subject: y.ad + ', ' + a.ad + ' için yardım bilgileri', text: 'Merhaba ' + y.ad + ',\n\n' + a.ad + ' (' + yer + ') için "' + i.kalem + (i.miktar ? ' – ' + i.miktar : '') + '" ihtiyacını karşılama teklifin onaylandı.\n\nAdres / konum: ' + (a.adres || 'sorumlu kişiyle görüşerek öğrenebilirsin') + '\nSorumlu: ' + (a.sorumlu || '-') + '\nTelefon: ' + (a.tel || '-') + '\nE-posta: ' + (a.eposta || '-') + '\n\n' + (y.yontem === 'dogrudan_siparis' ? 'Siparişi satıcıdan doğrudan bu adrese kargolat. ' : '') + 'Gönderince dekontu ya da kargo takip numarasını haritada ihtiyacın altındaki "Kanıt gönder" ile ekle. Bu bilgiler yalnızca sana iletildi.\n\n7527 İPTAL · 7527iptal.org' });
        if (a.eposta) await FN('send-invite', { pin: pin(), to: a.eposta, subject: (a.sorumlu || a.ad) + ', ' + i.kalem + ' ihtiyacınız için yardım geliyor', text: 'Merhaba ' + (a.sorumlu || '') + ',\n\n' + a.ad + ' için bildirilen "' + i.kalem + '" ihtiyacını ' + y.ad + ' karşılayacak: ' + (y.ne || '') + '\nTelefon: ' + y.tel + '\nE-posta: ' + y.eposta + (y.yontem ? '\nGönderim: ' + (YONTEM[y.yontem] || y.yontem) : '') + '\n\nTeslim aldığınızda haritada ihtiyacın altındaki "Kanıt gönder" ile teslim fotoğrafı ve kullanım videosu (ya da fatura) ekleyin.\n\n7527 İPTAL · 7527iptal.org' });
      }, '#34d399'));
      if (y.durum !== 'teslim') s3.appendChild(dg('Teslim edildi', function () { return RPC('ya_admin_yardim', { p_pin: pin(), p_id: y.id, p_durum: 'teslim' }); }));
      if (y.durum !== 'iptal') s3.appendChild(dg('İptal', function () { return RPC('ya_admin_yardim', { p_pin: pin(), p_id: y.id, p_durum: 'iptal' }); }));
      s3.appendChild(dg('Sil', function () { return RPC('ya_admin_sil', { p_pin: pin(), p_tablo: 'yardim', p_id: y.id }); }, '#f87171'));
      r.appendChild(s3); bx.appendChild(r);
    });
    bx.appendChild(el('div', null, 'İhtiyaçlar: ' + IH.length + ' (onay bekleyen ' + IH.filter(function (i) { return !i.onay; }).length + ') · Kanıtlar: ' + KN.length + ' (onay bekleyen ' + KN.filter(function (k) { return !k.onay; }).length + ')'));
    IH.forEach(function (i) {
      var r = el('div'); r.style.cssText = 'margin-top:8px;padding:8px;border-radius:10px;background:rgba(255,255,255,.04)';
      r.appendChild(el('div', null, (i.onay ? '' : '⏳ ') + ((ad[i.alan_id] || {}).ad || '?') + ' · ' + (i.tur === 'ihlal' ? 'İHLAL: ' : '') + i.kalem + (i.miktar ? ' · ' + i.miktar : '') + ' · ' + (ASAMA[i.asama] ? asAd(i, i.asama) : i.asama) + (i.acil ? ' · ACİL' : '')));
      if (i.aciklama) r.appendChild(el('div', null, i.aciklama)).style.color = '#a1a1aa';
      if (i.tel || i.eposta) r.appendChild(el('div', null, '☎ ' + (i.tel || '') + ' · ✉ ' + (i.eposta || ''))).style.color = '#a1a1aa';
      var s = el('div'); s.style.cssText = 'display:flex;flex-wrap:wrap;gap:6px;margin-top:6px';
      if (!i.onay) s.appendChild(dg('Onayla', function () { return RPC('ya_admin_ihtiyac', { p_pin: pin(), p_id: i.id, p_asama: null, p_onay: true, p_acil: null }); }, '#34d399'));
      else s.appendChild(dg('Yayından kaldır', function () { return RPC('ya_admin_ihtiyac', { p_pin: pin(), p_id: i.id, p_asama: null, p_onay: false, p_acil: null }); }));
      ['bildirildi', 'dogrulandi', 'karsilandi', 'reddedildi'].forEach(function (a) { if (a !== i.asama) s.appendChild(dg('→ ' + asAd(i, a), function () { return RPC('ya_admin_ihtiyac', { p_pin: pin(), p_id: i.id, p_asama: a, p_onay: null, p_acil: null }); })); });
      s.appendChild(dg(i.acil ? 'Acil değil' : 'Acil', function () { return RPC('ya_admin_ihtiyac', { p_pin: pin(), p_id: i.id, p_asama: null, p_onay: null, p_acil: !i.acil }); }));
      s.appendChild(dg('Sil', function () { return RPC('ya_admin_sil', { p_pin: pin(), p_tablo: 'ihtiyac', p_id: i.id }); }, '#f87171'));
      r.appendChild(s);
      KN.filter(function (k) { return k.ihtiyac_id === i.id; }).forEach(function (k) {
        var kr = el('div'); kr.style.cssText = 'margin:6px 0 0 12px;padding-left:8px;border-left:2px solid #3f3f46';
        kr.appendChild(el('div', null, (k.onay ? '✓ ' : '⏳ ') + ({ dogrulama: 'Doğrulama', teslim: 'Teslim', kullanim: 'Kullanım' }[k.tur] || k.tur) + (k.aciklama ? ': ' + k.aciklama : '')));
        if (k.url) { var a = el('a', null, k.url.slice(0, 60)); a.href = k.url; a.target = '_blank'; a.rel = 'noopener'; a.style.color = '#34d399'; kr.appendChild(a); }
        kr.appendChild(el('div', null, '☎ ' + (k.tel || '') + ' · ✉ ' + (k.eposta || ''))).style.color = '#a1a1aa';
        var ks = el('div'); ks.style.cssText = 'display:flex;flex-wrap:wrap;gap:6px;margin-top:4px';
        ks.appendChild(dg(k.onay ? 'Yayından kaldır' : 'Onayla', function () { return RPC('ya_admin_kanit', { p_pin: pin(), p_id: k.id, p_onay: !k.onay }); }, k.onay ? null : '#34d399'));
        ks.appendChild(dg('Sil', function () { return RPC('ya_admin_sil', { p_pin: pin(), p_tablo: 'kanit', p_id: k.id }); }, '#f87171'));
        kr.appendChild(ks); r.appendChild(kr);
      });
      bx.appendChild(r);
    });
    // Alan ekle / düzenle / sil
    bx.appendChild(dg('➕ Yeni alan ekle', function () { return new Promise(function (ok) { alanForm(null, city, function () { ok(); }); }); }));
    var dt = el('details'); dt.style.marginTop = '8px'; var AL = (yas || []).filter(function (x) { return !city || x.il === city; }); dt.appendChild(el('summary', null, 'Alanları düzenle / sil (' + AL.length + ')')).style.cssText = 'cursor:pointer;font-weight:700';
    var al = el('div'); al.style.cssText = 'display:flex;flex-wrap:wrap;gap:6px;margin-top:8px';
    if (0) al.appendChild(dg('➕ Yeni alan ekle', function () { return new Promise(function (ok) { alanForm(null, city, function () { ok(); }); }); }));
    (yas || []).filter(function (x) { return !city || x.il === city; }).forEach(function (x) {
      al.appendChild(dg('✎ ' + x.ad.slice(0, 24), function () { return new Promise(function (ok) { alanForm(x, city, ok); }); }));
    });
    dt.appendChild(al); bx.appendChild(dt);
  }
  function alanForm(x, city, bitti) {
    x = x || {}; if (x.id && ADM) { var gz = (ADM.alan || []).find(function (a) { return a.id === x.id; }); if (gz) x = Object.assign({}, x, gz, { can: gz.can_sayisi }); }
    pencere(x.id ? 'Alanı düzenle' : 'Yeni yaşam alanı', [{ k: 'il', ad: 'İl *' }, { k: 'ilce', ad: 'İlçe' }, { k: 'ad', ad: 'Ad *' }, { k: 'odak', ad: 'Ne için çalışıyor', uzun: 1 },
      { k: 'bag', ad: 'Bağlantı (@instagram ya da https://…)' }, { k: 'durum', ad: 'Alan durumu', secim: [['doğrulanmadı', 'Doğrulanmadı'], ['doğrulandı', 'Doğrulandı']] }, { k: 'tur', ad: 'Tür', secim: [['yasam_alani', 'Yaşam alanı'], ['besleme', 'Orman / arazi beslemesi'], ['barinak_gonullu', 'Belediye barınağı (gönüllü grubu)']] }, { k: 'can', ad: 'Yaklaşık can sayısı' }, { k: 'adres', ad: '🔒 Açık adres / konum (gizli)', uzun: 1 }, { k: 'sorumlu', ad: '🔒 Sorumlu kişi' }, { k: 'tel', ad: '🔒 Telefon' }, { k: 'eposta', ad: '🔒 E-posta' }, { k: 'sil', ad: 'Bu alanı ihtiyaç ve kanıtlarıyla birlikte SİL', tip: 'checkbox' }], async function (d) {
      if (d.sil && x.id) { await RPC('ya_admin_sil', { p_pin: pin(), p_tablo: 'alan', p_id: x.id }); bitti(); return '✓ Silindi.'; }
      if (!d.il || !d.ad) throw new Error('onay: İl ve ad zorunlu.');
      await RPC('ya_admin_alan', { p_pin: pin(), p_id: x.id || null, p_il: d.il, p_ilce: d.ilce, p_ad: d.ad, p_odak: d.odak, p_bag: d.bag, p_durum: d.durum, p_tur: d.tur, p_can: d.can, p_adres: d.adres, p_sorumlu: d.sorumlu, p_tel: d.tel, p_eposta: d.eposta });
      bitti(); return '✓ Kaydedildi.';
    });
    // formu mevcut değerlerle doldur
    setTimeout(function () { var f = document.querySelectorAll('body > div:last-child form [type],body > div:last-child form select,body > div:last-child form textarea'); var v = [x.il || city || '', x.ilce || '', x.ad || '', x.odak || '', x.bag || '', x.durum || 'doğrulanmadı', x.tur || 'yasam_alani', x.can || '', x.adres || '', x.sorumlu || '', x.tel || '', x.eposta || '']; for (var j = 0; j < 12 && j < f.length; j++) f[j].value = v[j]; }, 0);
  }

  window.YA = { yukle: yukle, say: say, alanEkle: alanEkle, ilPaylas: ilPaylas, renk: renk, ozet: ozet, db: function () { return DB; }, admin: function () { return !!pin(); }, yonetici: yonetici };
})();
