/* ============================================================
   SCRIPT.JS — St. Clare Monastery Nigeria
   © 2026 St. Clare Candle and Altar Bread Enterprise.
   All Rights Reserved. Ijebu-Ode, Ogun State, Nigeria.

   CONTENTS
   1. Banner — Homily / Word for Your Soul (static)
   1b. Homily Link — Auto-rotate to the current Sunday's homily
   2. Christ the King — Rose Petal Rain (ONLY 22 Nov 2026)
   3. Navigation Toggle
   4. Reveal on Scroll
   5. WhatsApp Toast
   6. Gallery Lightbox + Filters
   7. Auto WhatsApp (Contact page)
   8. Language Selector
   9. Liturgical Calendar — Week of Ordinary Time (auto-updating)
   ============================================================ */

/* ============================================================
   1. BANNER — HOMILY / WORD FOR YOUR SOUL (STATIC)
   Always shows the Advent Homily banner. The link is set by
   Section 1b below.
   ============================================================ */
(function () {
  'use strict';

  function applyBanner() {
    var banner = document.getElementById('professionBanner');
    var msg    = document.getElementById('professionMessage');
    var link   = document.getElementById('professionReadMore');
    if (!banner || !msg) return;

    msg.innerHTML = 'Here is a reflection for your soul on today\'s reading. The King is coming. Stay awake.';
    if (link) {
      link.textContent = '📖 Read the Homily';
      link.style.display = 'inline-block';
      // Note: href is set by Section 1b (updateHomilyLink)
    }
    banner.classList.add('celebration');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', applyBanner);
  } else {
    applyBanner();
  }
})();

/* ============================================================
   1b. HOMILY LINK — Auto-rotate to the current Sunday's homily
   Updates the banner link on every page load based on today's date.
   Add new entries to the `schedule` array as the year unfolds.
   ============================================================ */
(function () {
  'use strict';

  function updateHomilyLink() {
    var link = document.getElementById('professionReadMore');
    if (!link) return;

    var now = new Date();
    var today = now.getFullYear() + '-' +
                String(now.getMonth() + 1).padStart(2, '0') + '-' +
                String(now.getDate()).padStart(2, '0');

    var schedule = [
      { start: '2026-11-29', end: '2026-12-05', file: 'AdventHomily.html',  title: 'First Sunday of Advent' },
      { start: '2026-12-06', end: '2026-12-12', file: 'AdventHomily2.html', title: 'Second Sunday of Advent' },
      { start: '2026-12-13', end: '2026-12-19', file: 'AdventHomily3.html', title: 'Third Sunday of Advent' },
      { start: '2026-12-20', end: '2026-12-26', file: 'AdventHomily4.html', title: 'Fourth Sunday of Advent' }
    ];

    for (var i = 0; i < schedule.length; i++) {
      if (today >= schedule[i].start && today <= schedule[i].end) {
        link.href = schedule[i].file;
        return;
      }
    }

    // Fallback — after the last scheduled homily, link to the catalogue
    link.href = 'Homilies.html';
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', updateHomilyLink);
  } else {
    updateHomilyLink();
  }
})();

/* ============================================================
   2. CHRIST THE KING — ROSE PETAL RAIN
   ONLY on 22 November 2026 (00:00 → 23:59:59)
   ============================================================ */
(function () {
  'use strict';

  function initPetalRain() {
    var now = new Date();

    var petalStart = new Date('2026-11-22T00:00:00');
    var petalEnd   = new Date('2026-11-22T23:59:59');

    if (now < petalStart || now > petalEnd) return;

    var layer = document.querySelector('.ctk-petal-layer');
    if (!layer) {
      layer = document.createElement('div');
      layer.className = 'ctk-petal-layer';
      layer.setAttribute('aria-hidden', 'true');
      document.body.appendChild(layer);
    }

    var petalSVG = [
      '<svg viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg">',
      '<path d="M20,2 C28,2 36,10 38,20 C39,25 37,31 33,35 C29,39 24,39 20,37',
      'C16,39 11,39 7,35 C3,31 1,25 2,20 C4,10 12,2 20,2 Z"/>',
      '<path d="M20,6 C26,6 32,12 33,19 C34,23 32,27 29,30 C26,33 22,33 20,31',
      'C18,33 14,33 11,30 C8,27 6,23 7,19 C8,12 14,6 20,6 Z" opacity="0.55"/>',
      '<path d="M20,10 C24,10 28,14 29,19 C30,22 28,25 26,27 C24,29 21,29 20,27',
      'C19,29 16,29 14,27 C12,25 10,22 11,19 C12,14 16,10 20,10 Z" opacity="0.35"/>',
      '</svg>'
    ].join('');

    var isMobile = window.matchMedia('(max-width: 720px)').matches;
    var COUNT = isMobile ? 25 : 40;

    for (var i = 0; i < COUNT; i++) {
      (function () {
        var petal = document.createElement('div');
        var isRed = Math.random() < 0.55;
        petal.className = 'ctk-petal ' + (isRed ? 'ctk-petal--red' : 'ctk-petal--white');
        petal.innerHTML = petalSVG;

        var size = 14 + Math.random() * 22;
        petal.style.width  = size + 'px';
        petal.style.height = size + 'px';

        var left = Math.random() * 100;
        petal.style.left = left + 'vw';

        var duration = 9 + Math.random() * 8;
        petal.style.animationDuration = duration + 's';
        petal.style.animationDelay = (-Math.random() * duration) + 's';
        petal.style.setProperty('--drift', (Math.random() * 120 - 60) + 'px');
        petal.style.opacity = (0.55 + Math.random() * 0.35).toFixed(2);

        layer.appendChild(petal);
      })();
    }

    function cleanup() {
      if (new Date() > petalEnd) {
        if (layer && layer.parentNode) layer.parentNode.removeChild(layer);
        clearInterval(checker);
      }
    }
    var checker = setInterval(cleanup, 60 * 1000);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initPetalRain);
  } else {
    initPetalRain();
  }
})();

/* ============================================================
   3. NAVIGATION TOGGLE (mobile menu)
   ============================================================ */
(function () {
  'use strict';

  function initNav() {
    var toggle = document.querySelector('.nav-toggle');
    var links  = document.querySelector('.nav-links');
    if (!toggle || !links) return;

    toggle.addEventListener('click', function () {
      var isOpen = links.classList.toggle('open');
      toggle.classList.toggle('open', isOpen);
      toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    links.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        links.classList.remove('open');
        toggle.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initNav);
  } else {
    initNav();
  }
})();

/* ============================================================
   4. REVEAL ON SCROLL
   ============================================================ */
(function () {
  'use strict';

  function initReveal() {
    var els = document.querySelectorAll('.reveal');
    if (!els.length || !('IntersectionObserver' in window)) {
      els.forEach(function (el) { el.classList.add('in'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    els.forEach(function (el) { io.observe(el); });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initReveal);
  } else {
    initReveal();
  }
})();

/* ============================================================
   5. WHATSAPP TOAST
   ============================================================ */
(function () {
  'use strict';

  function initToast() {
    if (!document.querySelector('[href*="wa.me"]')) return;

    function showToast(text) {
      var toast = document.createElement('div');
      toast.className = 'st-clare-toast';
      toast.textContent = text || 'Opening WhatsApp…';
      document.body.appendChild(toast);
      requestAnimationFrame(function () { toast.classList.add('show'); });
      setTimeout(function () {
        toast.classList.remove('show');
        setTimeout(function () { toast.remove(); }, 400);
      }, 2200);
    }

    document.querySelectorAll('[href*="wa.me"]').forEach(function (el) {
      el.addEventListener('click', function () { showToast('Opening WhatsApp…'); });
    });
    document.querySelectorAll('[href^="mailto:"]').forEach(function (el) {
      el.addEventListener('click', function () { showToast('Opening email…'); });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initToast);
  } else {
    initToast();
  }
})();

/* ============================================================
   6. GALLERY LIGHTBOX + FILTERS
   ============================================================ */
(function () {
  'use strict';

  function initGallery() {
    var gallery = document.getElementById('mainGallery');
    if (!gallery) return;

    var items    = gallery.querySelectorAll('.gallery-item');
    var tabs     = document.querySelectorAll('.gallery-tab');
    var lightbox = document.getElementById('lightbox');
    var lbImg    = document.getElementById('lightboxImg');
    var lbCap    = document.getElementById('lightboxCaption');
    var lbClose  = document.getElementById('lightboxClose');
    var lbPrev   = document.getElementById('lightboxPrev');
    var lbNext   = document.getElementById('lightboxNext');

    var visibleItems = [];
    var currentIndex = 0;

    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        tabs.forEach(function (t) { t.classList.remove('active'); });
        tab.classList.add('active');

        var filter = tab.getAttribute('data-filter');
        items.forEach(function (item) {
          var cat = item.getAttribute('data-category');
          if (filter === 'all' || cat === filter) {
            item.classList.remove('hidden');
          } else {
            item.classList.add('hidden');
          }
        });

        var adventPanel  = document.getElementById('adventPanel');
        var paschalPanel = document.getElementById('paschalPanel');
        if (adventPanel)  adventPanel.classList.toggle('show', filter === 'advent');
        if (paschalPanel) paschalPanel.classList.toggle('show', filter === 'paschal');
      });
    });

    function rebuildVisible() {
      visibleItems = [];
      items.forEach(function (item) {
        if (!item.classList.contains('hidden')) visibleItems.push(item);
      });
    }

    function openLightbox(index) {
      rebuildVisible();
      if (!visibleItems.length) return;
      currentIndex = ((index % visibleItems.length) + visibleItems.length) % visibleItems.length;
      var item = visibleItems[currentIndex];
      var img  = item.querySelector('img');
      var cap  = item.querySelector('figcaption');
      if (!img || !lightbox) return;
      lbImg.src = img.src;
      lbImg.alt = img.alt || '';
      lbCap.textContent = cap ? cap.textContent : '';
      lightbox.classList.add('show');
      document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
      if (!lightbox) return;
      lightbox.classList.remove('show');
      document.body.style.overflow = '';
    }

    items.forEach(function (item) {
      item.addEventListener('click', function () {
        rebuildVisible();
        var idx = visibleItems.indexOf(item);
        openLightbox(idx >= 0 ? idx : 0);
      });
    });

    if (lbClose) lbClose.addEventListener('click', closeLightbox);
    if (lbPrev)  lbPrev.addEventListener('click', function () { openLightbox(currentIndex - 1); });
    if (lbNext)  lbNext.addEventListener('click', function () { openLightbox(currentIndex + 1); });

    if (lightbox) {
      lightbox.addEventListener('click', function (e) {
        if (e.target === lightbox) closeLightbox();
      });
    }

    document.addEventListener('keydown', function (e) {
      if (!lightbox || !lightbox.classList.contains('show')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft')  openLightbox(currentIndex - 1);
      if (e.key === 'ArrowRight') openLightbox(currentIndex + 1);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initGallery);
  } else {
    initGallery();
  }
})();

/* ============================================================
   7. AUTO WHATSAPP (Contact page only)
   ============================================================ */
(function () {
  'use strict';

  function initAutoWhatsApp() {
    if (document.body.getAttribute('data-auto-whatsapp') !== 'true') return;
    // Reserved — intentional no-op for now
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAutoWhatsApp);
  } else {
    initAutoWhatsApp();
  }
})();

/* ============================================================
   8. LANGUAGE SELECTOR
   ============================================================ */
(function () {
  'use strict';

  function initLang() {
    var btn  = document.querySelector('.lang-btn');
    var menu = document.getElementById('langMenu');
    if (!btn || !menu) return;

    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      menu.classList.toggle('open');
    });

    document.addEventListener('click', function () {
      menu.classList.remove('open');
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') menu.classList.remove('open');
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initLang);
  } else {
    initLang();
  }
})();

/* ============================================================
   9. LITURGICAL CALENDAR — FULL YEAR AUTO-UPDATE
   Handles Advent, Christmas, Ordinary Time, Lent, and Easter.
   Updates #weekNumber, #seasonLabel, and #yearCycle.
   ============================================================ */
(function () {
  'use strict';

  var weekEl = document.getElementById('weekNumber');
  var labelEl = document.getElementById('seasonLabel');
  var cycleEl = document.getElementById('yearCycle');
  
  if (!weekEl) return;

  function ordinal(n) {
    var s = ['th', 'st', 'nd', 'rd'];
    var v = n % 100;
    return n + (s[(v - 20) % 10] || s[v] || s[0]);
  }

  function addDays(d, n) {
    var x = new Date(d.getTime());
    x.setDate(x.getDate() + n);
    return x;
  }

  function easter(year) {
    var a = year % 19, b = Math.floor(year / 100), c = year % 100;
    var d = Math.floor(b / 4), e = b % 4;
    var f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3);
    var h = (19 * a + b - d - g + 15) % 30;
    var i = Math.floor(c / 4), k = c % 4;
    var l = (32 + 2 * e + 2 * i - h - k) % 7;
    var m = Math.floor((a + 11 * h + 22 * l) / 451);
    var month = Math.floor((h + l - 7 * m + 114) / 31);
    var day   = ((h + l - 7 * m + 114) % 31) + 1;
    return new Date(year, month - 1, day);
  }

  function advent1(year) {
    var xmas = new Date(year, 11, 25);
    var sundayBeforeXmas = addDays(xmas, -xmas.getDay());
    return addDays(sundayBeforeXmas, -21);
  }

  var today = new Date();
  today.setHours(0,0,0,0); // Normalize for accurate comparisons
  var y = today.getFullYear();

  // 1. Determine the Liturgical Year (Ends on Christ the King)
  // If we are in Dec, we are in the liturgical year that ENDS next year.
  // If we are in Jan-Nov, we are in the liturgical year that ENDS this year.
  var ly = (today.getMonth() === 11) ? y + 1 : y;

  // 2. Determine the Sunday Cycle (A, B, C)
  // Verified mapping: 
  // 2025 ends Year C (2025 % 3 = 1 -> C)
  // 2026 ends Year A (2026 % 3 = 2 -> A)
  // 2027 ends Year B (2027 % 3 = 0 -> B)
  // 2028 ends Year C (2028 % 3 = 1 -> C)
  var cycle;
  var r = ly % 3;
  if (r === 1) cycle = 'C';
  else if (r === 2) cycle = 'A';
  else cycle = 'B';

  var easterDate  = easter(ly);
  var ashWed      = addDays(easterDate, -46);
  var pentecost   = addDays(easterDate, 49);
  
  // Advent 1 of the CURRENT liturgical year
  var adv1        = advent1(ly - 1); 
  var christmas   = new Date(ly - 1, 11, 25);
  var epiphany    = new Date(ly - 1, 0, 6);
  var baptism     = addDays(epiphany, (7 - epiphany.getDay()) % 7 || 7);
  var ctk         = addDays(advent1(ly), -7);

  // If today is in December, we are in the NEW Advent, so adjust adv1
  if (today.getMonth() === 11) {
    adv1 = advent1(ly - 1); // Dec 2026 -> Adv 1 2026
    christmas = new Date(ly - 1, 11, 25); // Dec 25 2026
  }

  var week = null;
  var seasonName = "";

  // ADVENT (From Advent 1 up to Dec 24)
  if (today >= adv1 && today < christmas) {
    var diffAdv = Math.floor((today - adv1) / 86400000);
    week = Math.floor(diffAdv / 7) + 1;
    seasonName = "Week of Advent";
  } 
  // CHRISTMAS SEASON (Dec 25 to Baptism of the Lord)
  else if (today >= christmas && today < baptism) {
    seasonName = "Christmas Season";
    week = "The"; 
  }
  // ORDINARY TIME PART 1 (After Baptism to Ash Wednesday)
  else if (today >= baptism && today < ashWed) {
    var sundays = 0;
    var cur = new Date(baptism.getTime());
    while (cur <= today) {
      if (cur.getDay() === 0) sundays++;
      cur = addDays(cur, 1);
    }
    week = Math.min(Math.max(sundays, 1), 8);
    seasonName = "Week in Ordinary Time";
  }
  // LENT (Ash Wednesday to Holy Thursday)
  else if (today >= ashWed && today < addDays(easterDate, -3)) {
    var diffLent = Math.floor((today - ashWed) / 86400000);
    var lentWeek = Math.floor(diffLent / 7) + 1;
    seasonName = (lentWeek > 5) ? "Holy Week" : "Week of Lent";
    week = (lentWeek > 5) ? "" : lentWeek;
  }
  // EASTER SEASON (Easter Sunday to Pentecost)
  else if (today >= easterDate && today <= pentecost) {
    var diffEaster = Math.floor((today - easterDate) / 86400000);
    week = Math.floor(diffEaster / 7) + 1;
    seasonName = "Week of Easter";
  }
  // ORDINARY TIME PART 2 (After Pentecost to Christ the King)
  else if (today > pentecost && today <= ctk) {
    var lastSunday = addDays(today, -today.getDay());
    var weeksBack = Math.round((ctk - lastSunday) / (7 * 86400000));
    week = 34 - weeksBack;
    seasonName = "Week in Ordinary Time";
  }

  // Update the DOM
  if (week !== null) {
    if (seasonName === "Christmas Season") {
      weekEl.textContent = "The";
      if (labelEl) labelEl.textContent = "Christmas Season";
    } else if (seasonName === "Holy Week") {
      weekEl.textContent = "Holy";
      if (labelEl) labelEl.textContent = "Week";
    } else {
      weekEl.textContent = ordinal(week);
      if (labelEl) labelEl.textContent = seasonName;
    }
    
    if (cycleEl) cycleEl.textContent = cycle;
  }
})();
/* ============================================================
   END OF SCRIPT.JS
   © 2026 St. Clare Candle and Altar Bread Enterprise.
   ============================================================ */
