/* =====================================================================
   06. ЛОГОНЫ ГЯЛБАА
   ---------------------------------------------------------------------
   Логон дээр санамсаргүй газруудад жижиг одон гялбаа
   "гялс" хийж гарч ирээд алга болно.
   ===================================================================== */

(function () {

  var logo = document.getElementById('logo');

  // Логон дээрх цэгүүд (зургийн өргөн, өндрийн хувиар)
  var tsegnuud = [
    [30, 9],  [74, 6],  [48, 16], [67, 20], [36, 28], [80, 32],
    [53, 32], [40, 48], [60, 46], [33, 60], [70, 58], [50, 64],
    [12, 82], [30, 80], [50, 80], [70, 81], [88, 80], [50, 96]
  ];

  function gyalbaaUusgeh() {
    var tseg = tsegnuud[Math.floor(Math.random() * tsegnuud.length)];
    var od = document.createElement('span');
    od.className = 'od-gyalbaa';
    od.style.left = tseg[0] + '%';
    od.style.top  = tseg[1] + '%';
    od.style.setProperty('--hemjee', (14 + Math.random() * 18).toFixed(0) + 'px');
    logo.appendChild(od);
    od.addEventListener('animationend', function () { od.remove(); });   // дуусахад устгана
  }

  // Хөдөлгөөн хүсэхгүй хүнд гялбаа гаргахгүй
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  // 0.35 секунд тутамд нэг гялбаа (заримдаа хоёр)
  setInterval(function () {
    if (document.hidden) return;
    gyalbaaUusgeh();
    if (Math.random() < 0.35) gyalbaaUusgeh();
  }, 350);

})();
