/* =====================================================================
   03. ТООЛУУР + ГАЗАР + ХУАНЛИ
   ---------------------------------------------------------------------
   • Зүүн тал:  баярын хурал эхлэх хүртэл хэр хугацаа үлдсэн
   • Баруун тал: 2027 он гарах хүртэл хэр хугацаа үлдсэн
   Секунд бүр шинэчлэгдэнэ.
   ===================================================================== */

(function () {

  var hural = new Date(TOHIRGOO.huralEhleh);
  var shineOn = new Date(TOHIRGOO.shineOn);

  var tsagHural = document.getElementById('tsag-hural');
  var tsagShineOn = document.getElementById('tsag-shine-on');

  // Тоог 2 оронтой болгоно:  5 → "05"
  function hoyrOron(n) { return String(n).padStart(2, '0'); }

  // Үлдсэн хугацааг  "өдөр:цаг:мин:сек"  болгоно
  function uldsenHugatsaa(zorilgo) {
    var sec = Math.max(0, Math.floor((zorilgo - Date.now()) / 1000));
    var odor = Math.floor(sec / 86400); sec %= 86400;
    var tsag = Math.floor(sec / 3600);  sec %= 3600;
    var min  = Math.floor(sec / 60);    sec %= 60;
    return odor + ':' + hoyrOron(tsag) + ':' + hoyrOron(min) + ':' + hoyrOron(sec);
  }

  function shinechleh() {
    tsagHural.textContent   = (hural > Date.now())   ? uldsenHugatsaa(hural)   : 'Эхэлсэн';
    tsagShineOn.textContent = (shineOn > Date.now()) ? uldsenHugatsaa(shineOn) : 'Шинэ он!';
  }

  shinechleh();
  setInterval(shinechleh, 1000);   // 1 секунд тутамд


  /* ---------- Газар ---------- */
  var gazarBaigaa = TOHIRGOO.gazar.trim() !== '';
  document.getElementById('gazar-ner').textContent = gazarBaigaa ? TOHIRGOO.gazar : 'Тодруулна';
  document.getElementById('gazar-nemelt').textContent = gazarBaigaa ? TOHIRGOO.hayag : 'Удахгүй мэдэгдэнэ';

  var zuragTovch = document.getElementById('gazriin-zurag');
  if (gazarBaigaa) {
    zuragTovch.href = 'https://www.google.com/maps/search/?api=1&query=' +
      encodeURIComponent(TOHIRGOO.zuragHaih || (TOHIRGOO.gazar + ', ' + TOHIRGOO.hayag));
  } else {
    zuragTovch.remove();   // газар тодорхойгүй бол товчийг харуулахгүй
  }


  /* ---------- Хуанлидаа нэмэх (.ics файл татна) ---------- */
  function huanliOgnoo(ognoo) {
    return new Date(ognoo).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  }

  document.getElementById('huanli-tovch').addEventListener('click', function () {
    var ics = [
      'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//AgTara//Bayariin hural 2027//MN',
      'BEGIN:VEVENT',
      'UID:agtara-king-bayar-2027@agtara',
      'DTSTAMP:' + huanliOgnoo(new Date()),
      'DTSTART:' + huanliOgnoo(TOHIRGOO.huralEhleh),
      'DTEND:'   + huanliOgnoo(TOHIRGOO.huralDuusah),
      'SUMMARY:AgTara × King — Ажилчдын баярын хурал',
      'LOCATION:' + (gazarBaigaa ? TOHIRGOO.gazar + ', ' : '') + TOHIRGOO.hayag,
      'DESCRIPTION:AgTara Family Dental Clinic & King Digital Laboratory-ийн ажилчдын шинэ жилийн баярын хурал',
      'BEGIN:VALARM', 'TRIGGER:-PT2H', 'ACTION:DISPLAY', 'DESCRIPTION:Баярын хурал', 'END:VALARM',
      'END:VEVENT', 'END:VCALENDAR'
    ].join('\r\n');

    var holboos = document.createElement('a');
    holboos.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' }));
    holboos.download = 'agtara-bayariin-hural.ics';
    document.body.appendChild(holboos);
    holboos.click();
    holboos.remove();
  });

})();
