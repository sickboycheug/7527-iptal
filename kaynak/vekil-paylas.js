/* Vekil paylaşımı ve açık mektup (Bugünün Hedefi): eskiden yalnız gorev.html'deydi, artık hakikat sayfasında da açılır */
(function(){
  if(window.__vkpHazir)return;window.__vkpHazir=1;
  var st=document.createElement('style');st.textContent=".vkp .bg-blue-800{background:#1e40af}.vkp .bg-emerald-600{background:#059669}.vkp .bg-emerald-700{background:#047857}.vkp .bg-red-700{background:#b91c1c}.vkp .bg-sky-700{background:#0369a1}.vkp .bg-zinc-800{background:#27272a}.vkp .bg-zinc-900{background:#18181b}.vkp .bg-zinc-950{background:#09090b}\n.vkp .block{display:block}.vkp .border{border-width:1px;border-style:solid}.vkp .border-zinc-700{border-color:#3f3f46}.vkp .border-zinc-800{border-color:#27272a}.vkp .col-span-2{grid-column:span 2/span 2}.vkp .flex{display:flex}.vkp .font-bold{font-weight:700}.vkp .gap-2{gap:.5rem}.vkp .grid{display:grid}.vkp .grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}\n.vkp .hover\\:bg-blue-700:hover{background:#1d4ed8}.vkp .hover\\:bg-emerald-500:hover{background:#10b981}.vkp .hover\\:bg-emerald-600:hover{background:#059669}.vkp .hover\\:bg-red-600:hover{background:#dc2626}.vkp .hover\\:bg-sky-600:hover{background:#0284c7}.vkp .hover\\:bg-zinc-700:hover{background:#3f3f46}\n.vkp .items-center{align-items:center}.vkp .justify-between{justify-content:space-between}.vkp .leading-none{line-height:1}.vkp .leading-relaxed{line-height:1.625}.vkp .max-h-full{max-height:100%}.vkp .max-w-sm{max-width:24rem}.vkp .min-h-\\[16px\\]{min-height:16px}.vkp .overflow-x-auto{overflow-x:auto}.vkp .overflow-y-auto{overflow-y:auto}\n.vkp .p-4{padding:1rem}.vkp .px-2{padding-left:.5rem;padding-right:.5rem}.vkp .px-3{padding-left:.75rem;padding-right:.75rem}.vkp .py-2{padding-top:.5rem;padding-bottom:.5rem}.vkp .py-2\\.5{padding-top:.625rem;padding-bottom:.625rem}.vkp .rounded-2xl{border-radius:1rem}.vkp .rounded-lg{border-radius:.5rem}.vkp .rounded-xl{border-radius:.75rem}.vkp .space-y-3>*+*{margin-top:.75rem}\n.vkp .text-\\[11px\\]{font-size:11px}.vkp .text-center{text-align:center}.vkp .text-emerald-400{color:#34d399}.vkp .text-sm{font-size:.875rem}.vkp .text-white{color:#fff}.vkp .text-xl{font-size:1.25rem}.vkp .text-xs{font-size:.75rem}.vkp .text-zinc-200{color:#e4e4e7}.vkp .text-zinc-400{color:#a1a1aa}.vkp .w-full{width:100%}\n.vkp button,.vkp a{border:0;background:none;cursor:pointer;text-decoration:none;font-family:inherit}.vkp textarea{font-family:inherit;width:100%;box-sizing:border-box}.vkp{font-family:Inter,system-ui,sans-serif}.vkp h3{margin:0}.vkp p{margin:0}";document.head.appendChild(st);
  var d=document.createElement('div');d.className='vkp';d.innerHTML="    <div id=\"vk-modal\" style=\"display:none;position:fixed;inset:0;z-index:2147483500;background:rgba(0,0,0,.8);align-items:center;justify-content:center;padding:16px\" onclick=\"if(event.target===this)this.style.display='none'\">\n  <div class=\"bg-zinc-900 border border-zinc-700 rounded-2xl p-4 w-full max-w-sm space-y-3 max-h-full overflow-y-auto\">\n    <div class=\"flex items-center justify-between\"><h3 class=\"font-bold text-white text-sm\">Vekili payla\u015f</h3><button type=\"button\" class=\"text-zinc-400 text-xl leading-none\" onclick=\"document.getElementById('vk-modal').style.display='none'\">\u00d7</button></div>\n        <img id=\"vk-img\" alt=\"\" class=\"w-full rounded-xl border border-zinc-800\">\n    <div class=\"grid grid-cols-2 gap-2\">\n      <button type=\"button\" id=\"vk-sh\" class=\"col-span-2 rounded-xl font-bold text-xs py-2.5 px-3 bg-emerald-600 hover:bg-emerald-500 text-white\">\ud83d\udcf2 G\u00f6rseli payla\u015f (Instagram ve di\u011ferleri)</button>\n      <button type=\"button\" id=\"vk-x\" class=\"rounded-xl font-bold text-xs py-2.5 px-3 bg-zinc-800 hover:bg-zinc-700 text-white\">\ud835\udd4f (Twitter)</button>\n      <button type=\"button\" id=\"vk-wa\" class=\"rounded-xl font-bold text-xs py-2.5 px-3 bg-emerald-700 hover:bg-emerald-600 text-white\">\ud83d\udcac WhatsApp</button>\n      <button type=\"button\" id=\"vk-tg\" class=\"rounded-xl font-bold text-xs py-2.5 px-3 bg-sky-700 hover:bg-sky-600 text-white\">Telegram</button>\n      <button type=\"button\" id=\"vk-fb\" class=\"rounded-xl font-bold text-xs py-2.5 px-3 bg-blue-800 hover:bg-blue-700 text-white\">Facebook</button>\n      <button type=\"button\" id=\"vk-cp\" class=\"rounded-xl font-bold text-xs py-2.5 px-3 bg-zinc-800 text-zinc-200\">\ud83d\udccb Metni kopyala</button>\n      <a id=\"vk-dl\" class=\"block text-center rounded-xl font-bold text-xs py-2.5 px-3 bg-zinc-800 text-zinc-200\">\u2b07 G\u00f6rseli indir</a>\n    </div>\n    <p id=\"vk-st\" class=\"text-[11px] text-emerald-400 text-center min-h-[16px]\"></p>\n  </div>\n</div>\n\n<div id=\"mk-modal\" style=\"display:none;position:fixed;inset:0;z-index:2147483500;background:rgba(0,0,0,.8);align-items:center;justify-content:center;padding:16px\" onclick=\"if(event.target===this)this.style.display='none'\">\n  <div class=\"bg-zinc-900 border border-zinc-700 rounded-2xl p-4 w-full max-w-sm space-y-3 max-h-full overflow-y-auto\">\n    <div class=\"flex items-center justify-between gap-2\"><h3 id=\"mk-title\" class=\"font-bold text-white text-sm\">Mektup g\u00f6nder</h3><button type=\"button\" class=\"text-zinc-400 text-xl leading-none\" aria-label=\"Kapat\" onclick=\"document.getElementById('mk-modal').style.display='none'\">\u00d7</button></div>\n    <div id=\"mk-galeri\" class=\"flex gap-2 overflow-x-auto\"></div>\n    <div id=\"mk-dl\" class=\"grid grid-cols-2 gap-2\"></div>\n    <textarea id=\"mk-text\" rows=\"6\" readonly aria-label=\"Payla\u015f\u0131m metni\" class=\"w-full bg-zinc-950 border border-zinc-700 rounded-lg px-2 py-2 text-xs text-zinc-200\"></textarea>\n    <div class=\"grid grid-cols-2 gap-2\">\n      <button type=\"button\" id=\"mk-sh\" class=\"col-span-2 rounded-xl font-bold text-xs py-2.5 px-3 bg-red-700 hover:bg-red-600 text-white\">\ud83d\udcf2 Mektubu payla\u015f</button>\n      <button type=\"button\" id=\"mk-cp\" class=\"col-span-2 rounded-xl font-bold text-xs py-2.5 px-3 bg-zinc-800 text-zinc-200\">\ud83d\udccb Metni kopyala</button>\n      <a id=\"mk-x\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"block text-center rounded-xl font-bold text-xs py-2.5 px-3 bg-zinc-800 text-white\">\ud835\udd4f Vekilin hesab\u0131</a>\n      <a id=\"mk-ig\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"block text-center rounded-xl font-bold text-xs py-2.5 px-3 bg-zinc-800 text-white\">Instagram</a>\n      <a id=\"mk-fb\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"block text-center rounded-xl font-bold text-xs py-2.5 px-3 bg-zinc-800 text-white\">Facebook</a>\n    </div>\n    <p class=\"text-[11px] text-zinc-400 leading-relaxed\">G\u00f6rseli indir, vekilin g\u00f6nderisinin alt\u0131na yorum olarak ekle.</p>\n    <p id=\"mk-st\" class=\"text-[11px] text-emerald-400 text-center min-h-[16px]\"></p>\n  </div>\n</div>\n\n\n";document.body.appendChild(d);
})();

window.__vkImza = {};
var VK_OY = { K: '7527 sayılı yasaya kabul oyu verdi.', R: '7527 sayılı yasaya ret oyu verdi.', Y: '7527 oylamasında yoktu.', C: '7527 oylamasında çekimser kaldı.' };
function vkMetin(r) {
  var imza = window.__vkImza[r.id];
  return r.name + ' (' + r.party + ' ' + r.city + ' Milletvekili)' + (VK_OY[r.vote] ? ' ' + VK_OY[r.vote] : '') +
    ' Bugüne kadar ' + Number(r.total).toLocaleString('tr-TR') + ' yurttaş dilekçesi aldı' +
    (imza ? ' ve iptal teklifine imza attı. Teşekkür ederiz.' : ', halk iradesini hâlâ görmezden geliyor, iptal teklifine imza atmadı.') +
    (imza ? '' : '\n\nBu haklar bize verilmedi, kazanıldı. Egemenlik kayıtsız şartsız milletindir; biz de kayıtsız şartsız 7527\'nin iptalini istiyoruz.') +
    '\n\nSen de vekiline dilekçeni gönder: https://7527iptal.org\n#7527İptal';
}
function vkSar(ctx, t, x, y, w, lh) {
  var k = t.split(' '), sat = '', yy = y;
  k.forEach(function (s) { var dene = sat ? sat + ' ' + s : s; if (ctx.measureText(dene).width > w && sat) { ctx.fillText(sat, x, yy); sat = s; yy += lh; } else sat = dene; });
  if (sat) ctx.fillText(sat, x, yy); return yy + lh;
}
async function vkGorsel(r) {
  try { await document.fonts.load('700 80px Oswald'); await document.fonts.load('600 30px Inter'); } catch (e) {}
  var c = document.createElement('canvas'); c.width = 1080; c.height = 1350; var x = c.getContext('2d');
  var g = x.createRadialGradient(1080, 0, 0, 1080, 0, 900); g.addColorStop(0, '#3a1212'); g.addColorStop(1, '#0b0f0d');
  x.fillStyle = '#0b0f0d'; x.fillRect(0, 0, 1080, 1350); x.fillStyle = g; x.fillRect(0, 0, 1080, 1350);
  var imza = window.__vkImza[r.id], L = 80;
  x.fillStyle = '#f87171'; x.font = '700 30px Oswald, sans-serif'; x.fillText('7527 İPTAL! · VEKİL KARNESİ', L, 130);
  x.fillStyle = '#f1f5f2'; x.font = '700 92px Oswald, sans-serif'; var y = vkSar(x, r.name.toLocaleUpperCase('tr'), L, 260, 920, 100);
  x.fillStyle = '#9fb3a8'; x.font = '600 38px Inter, sans-serif'; x.fillText(r.party + ' · ' + r.city + ' Milletvekili', L, y + 10);
  x.fillStyle = '#fbbf24'; x.font = '700 230px Oswald, sans-serif'; x.fillText(Number(r.total).toLocaleString('tr-TR'), L, y + 300);
  x.fillStyle = '#f1f5f2'; x.font = '700 52px Oswald, sans-serif'; x.fillText('YURTTAŞ DİLEKÇESİ ALDI', L, y + 380);
  var by = y + 480;
  if (VK_OY[r.vote]) { x.fillStyle = r.vote === 'R' ? '#34d399' : '#f87171'; x.font = '600 38px Inter, sans-serif'; by = vkSar(x, VK_OY[r.vote], L, by, 920, 50); }
  x.fillStyle = imza ? '#34d399' : '#f87171'; x.font = '700 58px Oswald, sans-serif';
  by = vkSar(x, imza ? 'İPTAL TEKLİFİNE İMZA ATTI.' : 'İPTAL TEKLİFİNE HÂLÂ İMZA ATMADI.', L, by + 20, 920, 66);
  x.fillStyle = '#dc2626'; x.fillRect(L, 1150, 920, 110);
  x.fillStyle = '#ffffff'; x.font = '700 44px Oswald, sans-serif'; x.textAlign = 'center'; x.fillText('VEKİLİNE DİLEKÇENİ GÖNDER · 7527iptal.org', 540, 1222);
  return new Promise(function (ok) { c.toBlob(function (b) { ok(b); }, 'image/png'); });
}
async function vkPaylas(r) {
  var m = document.getElementById('vk-modal'), q = encodeURIComponent, t = vkMetin(r), st = document.getElementById('vk-st');
  m.style.display = 'flex'; st.textContent = 'Görsel hazırlanıyor…';
  var blob = await vkGorsel(r), url = URL.createObjectURL(blob), ad = 'vekil-' + r.id + '.png';
  document.getElementById('vk-img').src = url; st.textContent = '';
  var dl = document.getElementById('vk-dl'); dl.href = url; dl.download = ad;
  function kop() { if (navigator.clipboard) navigator.clipboard.writeText(t).then(function () { st.textContent = '✓ Metin kopyalandı'; }); }
  document.getElementById('vk-cp').onclick = kop;
  document.getElementById('vk-x').onclick = function () { window.open('https://twitter.com/intent/tweet?text=' + q(t), '_blank'); };
  document.getElementById('vk-wa').onclick = function () { window.open('https://api.whatsapp.com/send?text=' + q(t), '_blank'); };
  document.getElementById('vk-tg').onclick = function () { window.open('https://t.me/share/url?url=' + q('https://7527iptal.org') + '&text=' + q(t), '_blank'); };
  document.getElementById('vk-fb').onclick = function () { window.open('https://www.facebook.com/sharer/sharer.php?u=' + q('https://7527iptal.org'), '_blank'); };
  document.getElementById('vk-sh').onclick = function () {
    kop(); var f = new File([blob], ad, { type: 'image/png' });
    if (navigator.canShare && navigator.canShare({ files: [f] })) navigator.share({ files: [f], text: t }).catch(function () {});
    else dl.click();
  };
}


// Vekil mektuplari: 7527 oyuna gore secilir, siteden otomatik gorsel uretilir
var VK_MEKTUP = {"R": ["Sayın Vekilim,", "7527 sayılı Kanun’a karşı ilk oylamada gösterdiğiniz tutum için teşekkür ederek size önemli bir çağrıda bulunmak istiyorum.", "Hayvanların yaşam hakkını savunmak ve bu yasanın iptalini sağlamak için başlattığımız 7527 İPTAL! İmzacısı Ol! kampanyamız kapsamında, Meclis’te sizlerin desteğine ve öncülüğüne ihtiyaç duyuyoruz.", "İlk oylamada bizimle aynı yönde kullandığınız oyun, bugün de somut bir iradeyle devam etmesini istiyoruz. Gelin, halkın yaşam hakkı talebine koşulsuz destek olun; hayvanların yaşamını savunduğunuzu yalnızca sözlerinizle değil, imzanızla da gösterin.", "İlk adım olarak **7527iptal.org** adresindeki Meclis Vekil Paneli üzerinden imzacı olmanızı; ardından bu talebin TBMM çatısı altında imzaya açılması ve gerekli yasal adımların atılması için desteğinizi rica ediyorum.", "Bu mücadelede sizlerin de hayvanların yaşam hakkını bizim gibi savunduğunu ve bu sorumluluğu üstlendiğini ivedilikle görmek istiyoruz.", "Dile getirdiğimiz her şeyin sonucu sahada en acı biçimde yaşanıyor. Bunun kayıtları Vaka Almanağı’nda: **7527iptal.org/hakikat?s=vakalar**", "Yaşam hakkı için, hayvanlarımız için, geleceğimiz için…", "Desteğinizi ve imzanızı bekliyorum.", "Saygılarımla,"], "K": ["Sayın Vekilim,", "7527 sayılı Kanun’un kabul edilmesi yönünde kullandığınız oyun sonuçlarını yeniden değerlendirmenizi ve bu büyük hatanın düzeltilmesi için sizi sorumluluk almaya davet ediyorum.", "Yasa birkaç gün içinde, hayvanların yaşamı ve toplumun geleceği üzerindeki sonuçları yeterince sorgulanmadan yürürlüğe sokuldu. Ancak sahadaki gerçeklik, alınan kararın sonuçlarını her gün daha ağır biçimde ortaya koyuyor. Hayvanların yaşam hakkı ihlal ediliyor; toplumun vicdanından öte, birlikte yaşama kültürümüz, kamu kaynakları ve insanın diğer canlılarla kurduğu ilişki ağır bir tahribata uğruyor.", "Katillere, tecavüzcülere, hırsızlara ve teröristlere dahi uygulanmayan bir ölüm cezasını masum hayvanlara uygulayamazsınız. Suç işlememiş, kendini savunma ve hukuki süreçte söz söyleme imkânı bulunmayan canlıları topluca ölüme mahkûm eden bir anlayışın sonuçlarını kabul etmek zorunda değiliz.", "Asırlardır bu topraklarda varlığını sürdüren birlikte yaşam kültürümüze verilen zarar da cabası. Bugün mesele yalnızca hayvanların başına gelenler değil; nasıl bir toplum olmak istediğimiz, hukukun ve kamusal sorumluluğun nasıl anlaşılacağıdır.", "Biz sizden karmaşık bir şey istemiyoruz. 7527 sayılı Kanun’un iptalini talep ediyoruz. Bu yasayı kabul etmiş olmanız, bugün sonuçlarını gördüğünüzde kararınızı yeniden değerlendirmenize engel değildir. Aksine, hatadan dönmek ve ortaya çıkan zararı durdurmak da siyasi sorumluluğun bir parçasıdır.", "Sizi, **7527iptal.org** adresindeki Meclis Vekil Paneli üzerinden 7527 İPTAL! kampanyamıza imzacı olmaya ve ardından bu talebin TBMM çatısı altında imzaya açılması için destek vermeye çağırıyorum.", "Bir kararın birkaç gün içinde alınabilmiş olması, onun doğurduğu sonuçların görmezden gelinebileceği anlamına gelmez. Aynı şekilde, bir yanlıştan dönmek de mümkündür.", "Bugün önünüzde açık bir tercih var: Bu yasanın sonuçlarına seyirci kalmak ya da iptali için sorumluluk üstlenmek.", "Daha fazla can kaybı yaşanmadan, daha fazla toplumsal tahribat oluşmadan bu hatadan acilen dönülmesini istiyoruz. İmzanız, bu yönde atılmış somut bir adım olacaktır.", "Dile getirdiğimiz her şeyin sonucu sahada en acı biçimde yaşanıyor. Bunun kayıtları Vaka Almanağı’nda: **7527iptal.org/hakikat?s=vakalar**", "**7527 İPTAL!**\nÖldüren değil, yaşatan olun.", "Saygılarımla,"], "Y": ["Sayın Vekilim,", "7527 sayılı Kanun’un Meclis’te görüşüldüğü oylamaya katılmadınız. Ancak oylamaya katılmamanız, bu yasanın kabul edilmesini engellemedi. Hayvanların yaşam hakkını doğrudan etkileyen böylesine önemli bir konuda Meclis’te bulunmamak ve irade ortaya koymamak, sonuçları itibarıyla yasanın karşısında durulmasını sağlayamadı.", "Bugün sahada yaşananlar, bu yasanın sonuçlarının görmezden gelinemeyeceğini gösteriyor. Hayvanlar yaşamlarını kaybediyor, toplumun birlikte yaşama kültürü ağır yara alıyor ve kamu kaynakları kalıcı çözümler yerine yıkıcı sonuçlar doğuran uygulamalara yöneliyor.", "Katillere, tecavüzcülere, hırsızlara ve teröristlere dahi uygulanmayan bir ölüm cezası, masum hayvanlara uygulanamaz. Bu ülkenin asırlardır sürdürdüğü birlikte yaşam kültürünü bu denli tahrip eden bir yasanın sonuçlarını kabullenmek zorunda değiliz.", "Bugün size çağrımız, geçmişteki tutumunuzdan bağımsız olarak, artık somut bir irade ortaya koymanızdır. Oylamaya katılmamış olmanız, bugün bu yasanın iptali için sorumluluk üstlenmenize engel değil. Aksine, şimdi atacağınız adım, eksik kalan siyasi iradenin tamamlanması için bir fırsattır.", "Sizden açık ve somut bir talebimiz var:", "**7527iptal.org** adresindeki Meclis Vekil Paneli üzerinden 7527 İPTAL! kampanyasına imzacı olun. Ardından bu talebin TBMM çatısı altında imzaya açılması ve yasanın iptali için gerekli siyasi ve hukuki girişimlerin desteklenmesi yönünde adım atın.", "Bu yasa birkaç gün içinde kabul edildi. Şimdi ise sonuçlarını yaşayan binlerce can için daha fazla zaman kaybetme lüksümüz yok.", "Meclis’te ortaya konmayan iradenin bugün ortaya konmasını; sessizliğin yerini açık bir tutuma, tutumun da somut bir eyleme bırakmasını istiyoruz.", "Henüz geç değil. Bu hatanın düzeltilmesi için bugün imzanızı verebilirsiniz.", "Dile getirdiğimiz her şeyin sonucu sahada en acı biçimde yaşanıyor. Bunun kayıtları Vaka Almanağı’nda: **7527iptal.org/hakikat?s=vakalar**", "Hayvanların yaşam hakkı, toplumun geleceği ve birlikte yaşama kültürümüz için desteğinizi bekliyorum.", "Saygılarımla,"]};
async function vkMektupGorsel(oy, r) {
  try { await document.fonts.load('700 60px Oswald'); await document.fonts.load('400 30px Inter'); await document.fonts.load('700 30px Inter'); } catch (e) {}
  var W = 1080, H = 1440, L = 64, G = W - 128, UST = 214, ALT = 1312, c = document.createElement('canvas'); c.width = W; c.height = H;
  var x = c.getContext('2d'), imza = 'Bu kampanya yaşam hakkını savunan bağımsız yurttaşlar ve hayvan hakları savunucuları tarafından koordine edilmektedir.';
  function diz(boy) {
    var sat = [];
    VK_MEKTUP[oy].forEach(function (p) {
      p.split('\n').forEach(function (q) {
        var kalin = q.indexOf('**7527 İPTAL!**') === 0, cur = [], gen = 0;
        q.split(' ').forEach(function (k) {
          var b = kalin || /\*\*/.test(k), t = k.replace(/\*\*/g, '');
          x.font = (b ? '700 ' : '400 ') + boy + 'px Inter, sans-serif';
          var w = x.measureText(t + ' ').width;
          if (gen + w > G && cur.length) { sat.push(cur); cur = []; gen = 0; }
          cur.push({ t: t, b: b, w: w }); gen += w;
        });
        if (cur.length) sat.push(cur);
      });
      sat.push(null);
    });
    return sat;
  }
  var boy = 40, sat, y;
  for (; boy >= 18; boy--) {
    sat = diz(boy); y = UST;
    sat.forEach(function (s) { y += s ? boy * 1.4 : boy * .5; });
    if (y <= ALT) break;
  }
  x.fillStyle = '#ffffff'; x.fillRect(0, 0, W, H);
  x.textAlign = 'left'; x.font = '700 46px Oswald, sans-serif'; x.fillStyle = '#c0392b'; x.fillText('7527 İPTAL!', L, 78);
  var w0 = x.measureText('7527 İPTAL! ').width; x.fillStyle = '#18181b'; x.fillText('İmzacısı Ol!', L + w0, 78);
  x.font = '600 19px Inter, sans-serif'; x.fillStyle = '#71717a'; x.fillText('YAŞAM HAKKI İÇİN  ·  HAYVANLARIMIZ İÇİN  ·  GELECEĞİMİZ İÇİN', L, 112);
  x.fillStyle = '#c0392b'; x.fillRect(L, 128, G, 4);
  x.font = '700 27px Inter, sans-serif'; x.fillText(r.name + ' · ' + r.party + ' · ' + r.city + ' Milletvekili', L, 172);
  y = UST;
  sat.forEach(function (s) {
    if (!s) { y += boy * .5; return; }
    var cx = L;
    s.forEach(function (k) { x.font = (k.b ? '700 ' : '400 ') + boy + 'px Inter, sans-serif'; x.fillStyle = '#18181b'; x.fillText(k.t, cx, y); cx += k.w; });
    y += boy * 1.4;
  });
  x.font = '600 22px Inter, sans-serif'; x.fillStyle = '#c0392b';
  var s2 = '', iy = y + 6;
  imza.split(' ').forEach(function (k) { var d = s2 ? s2 + ' ' + k : k; if (x.measureText(d).width > G && s2) { x.fillText(s2, L, iy); s2 = k; iy += 30; } else s2 = d; });
  x.fillText(s2, L, iy);
  x.fillStyle = '#d4d4d8'; x.fillRect(L, iy + 22, G, 2);
  x.font = '500 21px Inter, sans-serif'; x.fillStyle = '#52525b'; x.fillText('7527iptal.org  ·  bilgi@7527iptal.org  ·  iletisim@7527iptal.org', L, iy + 58);
  var son = document.createElement('canvas'); son.width = W; son.height = Math.min(H, Math.ceil(iy + 84)); son.getContext('2d').drawImage(c, 0, 0);
  window.__mkBoy = boy;
  return new Promise(function (ok) { son.toBlob(function (b) { ok(b); }, 'image/png'); });
}


// Mektup gonder: vekilin oyuna gore mektup + #ad #il @hesaplar (veri/vekil-hesaplari.txt)
var _vkHesap = null;
function vkHesapYukle() {
  if (_vkHesap) return _vkHesap;
  _vkHesap = fetch('/veri/vekil-hesaplari.txt').then(function (r) { return r.ok ? r.text() : ''; }).then(function (t) {
    var o = {};
    t.split('\n').forEach(function (l) { var c = l.split('|'); if (c.length >= 6) o[Number(c[0])] = { x: c[3].trim().replace(/^@/, ''), ig: c[4].trim().replace(/^@/, ''), fb: c[5].trim().replace(/^@/, '') }; });
    return o;
  }).catch(function () { return {}; });
  return _vkHesap;
}
function vkEtiket(s) {
  return '#' + String(s).split(/\s+/).map(function (k) { return k.charAt(0).toLocaleUpperCase('tr') + k.slice(1).toLocaleLowerCase('tr'); }).join('').replace(/[^0-9A-Za-zÇĞİÖŞÜçğıöşü]/g, '');
}
function vkMektupVar(r) { return (r.vote === 'K' || r.vote === 'R' || r.vote === 'Y') && !window.__vkImza[r.id]; }
async function vkMektupAc(r) {
  var m = document.getElementById('mk-modal'), st = document.getElementById('mk-st'), gal = document.getElementById('mk-galeri'), dl = document.getElementById('mk-dl'), tx = document.getElementById('mk-text');
  m.style.display = 'flex'; document.getElementById('mk-title').textContent = 'Mektup gönder: ' + r.name; gal.textContent = ''; dl.textContent = ''; tx.value = ''; st.textContent = 'Mektup hazırlanıyor…';
  var h = (await vkHesapYukle())[r.id] || {}, et = [vkEtiket(r.name), vkEtiket(r.city), vkEtiket(r.city + ' Milletvekili'), vkEtiket(r.name + ' Milletvekili')];
  [h.x, h.ig, h.fb].forEach(function (a) { if (a && et.indexOf('@' + a) === -1) et.push('@' + a); });
  var t = r.name + ' (' + r.party + ' ' + r.city + ' Milletvekili), bu mektup size.\n\n' + et.join(' ') + '\n\nSen de vekiline dilekçeni gönder: https://7527iptal.org\n#7527İptal';
  tx.value = t;
  [['mk-x', h.x, 'https://x.com/'], ['mk-ig', h.ig, 'https://www.instagram.com/'], ['mk-fb', h.fb, 'https://www.facebook.com/']].forEach(function (b) {
    var a = document.getElementById(b[0]); a.style.display = b[1] ? 'block' : 'none'; if (b[1]) a.href = b[2] + encodeURIComponent(b[1]);
  });
  var mb = await vkMektupGorsel(r.vote, r), slug = (r.name + '-' + r.city + '-milletvekili').toLocaleLowerCase('tr').replace(/ç/g, 'c').replace(/ğ/g, 'g').replace(/ı/g, 'i').replace(/ö/g, 'o').replace(/ş/g, 's').replace(/ü/g, 'u').replace(/[^a-z0-9]+/g, '-');
  var ad = slug + '-acik-mektup.png', u = URL.createObjectURL(mb), dosya = [new File([mb], ad, { type: 'image/png' })];
  var im = document.createElement('img'); im.src = u; im.alt = r.name + ' ' + r.city + ' Milletvekili açık mektup'; im.className = 'w-full rounded-xl border border-zinc-800'; gal.appendChild(im);
  var a = document.createElement('a'); a.href = u; a.download = ad; a.textContent = '⬇ Mektubu indir'; a.className = 'col-span-2 block text-center rounded-xl font-bold text-xs py-2.5 px-3 bg-zinc-800 text-zinc-200'; dl.appendChild(a);
  function kop() { if (navigator.clipboard) navigator.clipboard.writeText(t).then(function () { st.textContent = '✓ Metin kopyalandı'; }).catch(function () {}); else { tx.select(); } }
  document.getElementById('mk-cp').onclick = kop;
  document.getElementById('mk-sh').onclick = function () {
    kop();
    if (navigator.canShare && navigator.canShare({ files: dosya })) navigator.share({ files: dosya, text: t }).catch(function () {});
    else st.textContent = 'Görseli indir, metin kopyalandı.';
  };
  st.textContent = '';
}
