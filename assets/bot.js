window.MANFAA = {"services": [["سباكة", "تسليك مواسير وسيفونات"], ["كهرباء", "تركيب لوحة ومفاتيح"], ["نجارة", "تصليح أبواب ودواليب"], ["نقاشة ودهانات", "دهان شقة كاملة"], ["محارة ومباني", "محارة حوائط"], ["بلاط وسيراميك", "تركيب سيراميك أرضيات"], ["تكييف وتبريد", "تركيب تكييف"], ["ألومنيوم وزجاج", "شبابيك وأبواب ألومنيوم"], ["حداد ولحام", "بوابات وشبك حديد"], ["نقل وشيل", "نقل عفش وأجهزة"], ["تنظيف", "تنظيف شقة بعد ترميم"], ["تسليك مجاري", "تسليك بالوعة ومطبخ"], ["مكافحة حشرات", "رش حشرات للبيت"], ["تركيب أثاث", "تركيب مطبخ واكسسوار"], ["صيانة أجهزة منزلية", "صيانة غسالة"], ["ستائر ومفروشات", "تفصيل ستائر"], ["مقاولات ترميم", "ترميم شقة كاملة"]], "market": ["خردة مصنّفة: حديد ونحاس وألومنيوم", "أجهزة مستعملة: ثلاجات وغسالات وتكييفات", "إلكترونيات: موبايلات وبوردات وشواحن", "ورق وكرتون", "بلاستيك: جراكن ومواسير وكراسي"], "sell": ["١. تقولنا عندك إيه على واتساب أو مكالمة", "٢. نشوف الحاجة ونسعّرها قبل ما تتحرك", "٣. ندفع كاش أو فودافون كاش/إنستاباي بتأكيد يدوي", "٤. إحنا نشيل — مفيش تكلفة نقل"], "cats": [{"name": "خردة ومعادن", "slug": "scrap", "types": [["حديد خردة", "أسياخ وحلل ومقاسات صغيرة"], ["حديد تسليح", "بواقي حديد البناء من الترميم"], ["صاج", "صفايح وألواح من الورش والمخازن"], ["مواسير حديد", "مواسير مياه وقدور قديمة"], ["نحاس أحمر", "أسلاك وكابلات نحاس وأدوات مطبخ"], ["نحاس أصفر", "خلاطات وحنفيات وقطع نحاس أصفر"], ["ألومنيوم", "حلل ورفوف وشبابيك ألومنيوم"], ["كانزات", "كانزات مشروبات مضغوطة"], ["ستانلس", "أواني وحوض مطبخ ستانلس"]], "rejected": ["قضبان سكة حديد", "أغطية بالوعات", "علامات وإشارات طرق", "لوحات أو أعمدة عليها علامات حكومية", "كابلات كهرباء", "رصاص"]}, {"name": "أجهزة ومعدات", "slug": "appliances", "types": [["ثلاجات", "ثلاجة قديمة أو بايظة"], ["غسالات", "غسالة عادية أو أوتوماتيك"], ["تكييفات", "تكييف قديم أو مش شغال"], ["بوتاجازات", "بوتاجاز أو فرن"], ["معدات ورش", "ماكينات وعدد ورش"], ["أثاث مستعمل", "موبيليا وأبواب خشب"]], "rejected": ["بطاريات", "أسطوانات غاز", "عدادات مياه أو كهرباء"]}, {"name": "إلكترونيات وإكسسوارات", "slug": "electronics", "types": [["تليفونات", "موبايل قديم أو مكسور"], ["لابتوبات", "لابتوب أو كمبيوتر"], ["لوحات إلكترونية", "بوردات وشواحن داخلية"], ["كابلات أجهزة وشواحن", "شواحن وكابلات قديمة"], ["إكسسوارات موبايل", "جرابات وسماعات"]], "rejected": []}, {"name": "ورق وكرتون", "slug": "paper", "types": [["كرتون", "كراتين تغليف وأجهزة"], ["ورق وكتب", "جرايد وكتب ودفاتر"]], "rejected": []}, {"name": "بلاستيك", "slug": "plastic", "types": [["بلاستيك مشكّل", "مواسير وعلب بلاستيك"], ["جراكن وبراميل بلاستيك", "جركن زيت أو برميل"], ["كراسي وترابيزات بلاستيك", "كراسي بلاستيك مكسورة"]], "rejected": []}], "phone": "+20 104 290 6701", "wa": "201042906701", "addr": "المنطقة الصناعية، القصير، البحر الأحمر", "person": "الأستاذ محمد دنقل"};
(function () {
  var D = window.MANFAA || { cats: [], phone: '', wa: '', addr: '', person: '' };
  var norm = function (s) {
    return (s || '').toString()
      .replace(/[\u064B-\u0652\u0670\u0640]/g, '')
      .replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
      .replace(/[ؤئ]/g, 'ء').replace(/\s+/g, ' ').trim();
  };
  var INDEX = [];
  D.cats.forEach(function (c) {
    c.types.forEach(function (t) { INDEX.push({ name: t[0], ex: t[1], cat: c.name, ok: true, n: norm(t[0]) }); });
    c.rejected.forEach(function (r) { INDEX.push({ name: r, ex: '', cat: c.name, ok: false, n: norm(r) }); });
  });
  function search(q) {
    var words = norm(q).split(' ').filter(function (w) { return w.length >= 3; });
    if (!words.length) return [];
    var scored = [];
    INDEX.forEach(function (it) {
      var best = 0;
      words.forEach(function (w) {
        if (it.n === w) best = Math.max(best, 100);
        else if (it.n.indexOf(w) > -1 || w.indexOf(it.n) > -1) best = Math.max(best, 80);
        else {
          var p = 0;
          while (p < Math.min(it.n.length, w.length) && it.n.charAt(p) === w.charAt(p)) p++;
          if (p >= 4) best = Math.max(best, 60);
        }
      });
      if (best) scored.push({ it: it, s: best });
    });
    scored.sort(function (a, b) { return b.s - a.s; });
    return scored.map(function (x) { return x.it; });
  }

  /* ---------- check page ---------- */
  var q = document.getElementById('q'), res = document.getElementById('res'), chips = document.getElementById('chips');
  if (q && res) {
    var samples = ['ثلاجة', 'نحاس', 'بطارية', 'كرتون', 'موبايل', 'بلاستيك', 'حديد'];
    samples.forEach(function (s) {
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'chip'; b.textContent = s;
      b.onclick = function () { q.value = s; render(); };
      chips.appendChild(b);
    });
    function render() {
      var v = q.value.trim();
      if (v.length < 2) { res.innerHTML = '<p class="note">اكتب حرفين على الأقل.</p>'; return; }
      var hits = search(v).slice(0, 6);
      if (!hits.length) {
        res.innerHTML = '<p class="note">مش لاقيين «' + v + '» في القايمة. ابعته على واتساب بالسؤال، وهنقولك بنشتريه ولا لأ.</p>';
        return;
      }
      res.innerHTML = hits.map(function (h) {
        return '<div class="hit ' + (h.ok ? 'yes' : 'no') + '">' +
          '<b>' + h.name + '</b>' +
          '<span>' + (h.ok ? 'بنشتريها — ' + h.cat : 'مش بنشتريها') + (h.ex ? ' · ' + h.ex : '') + '</span>' +
          '</div>';
      }).join('') + '<a class="btn small" href="https://wa.me/' + D.wa + '?text=' + encodeURIComponent('منفعة — عندي ' + v) + '">اسأل على واتساب</a>';
    }
    q.addEventListener('input', render);
    render();
  }

  /* ---------- draggable bot ---------- */
  var fab = document.createElement('button');
  fab.className = 'bot-fab'; fab.type = 'button';
  fab.setAttribute('aria-label', 'مساعد منفعة');
  fab.innerHTML = '<span>مساعد منفعة</span>';
  var panel = document.createElement('div');
  panel.className = 'bot-panel';
  panel.innerHTML = '<div class="bot-head">مساعد منفعة<button class="bot-x" aria-label="اقفل">×</button></div>' +
    '<div class="bot-msgs"></div>' +
    '<div class="bot-chips">' +
    '<button data-t="إيه اللي بنشتريه">الأنواع</button>' +
    '<button data-t="إيه الممنوع">الممنوع</button>' +
    '<button data-t="بكام السعر">السعر</button>' +
    '<button data-t="العنوان فين">العنوان</button>' +
    '</div>' +
    '<form class="bot-form"><input placeholder="اكتب سؤالك" aria-label="سؤالك"><button type="submit">↑</button></form>';
  document.body.appendChild(fab);
  document.body.appendChild(panel);
  var msgs = panel.querySelector('.bot-msgs');

  function bubble(text, who) {
    var d = document.createElement('div');
    d.className = 'bot-msg ' + who;
    d.textContent = text;
    msgs.appendChild(d);
    msgs.scrollTop = msgs.scrollHeight;
  }
  function answer(txt) {
    var t = norm(txt);
    if (/^(اهلا|اهلين|السلام|هاي|hi|hello)/.test(t)) return 'أهلاً بيك في منفعة. اكتب اسم الحاجة اللي عندك، أو اختار من الأزرار.';
    if (/خدمه|خدمات|سباك|كهربا|نجار|نقاش|تكييف|نقل|تنظيف|حداد|محار|بلاط|الومنيوم|لحام|حشرات|ستائر|صيانه|مقاول/.test(t)) {
      var hit = null;
      (D.services || []).forEach(function (x) {
        var n = norm(x[0]).replace(/ه$/, '');
        if (n.length >= 3 && t.indexOf(n) > -1) hit = x;
      });
      if (hit) return 'خدمة ' + hit[0] + ' موجودة في منفعة (' + hit[1] + '). اطلب على واتساب ' + D.phone + ' — المعاينة والسعر قبل الشغل.';
      var sv = (D.services || []).map(function (x) { return x[0]; }).join('، ');
      return 'خدمات منفعة: ' + sv + '. اطلب أي خدمة على واتساب ' + D.phone + ' — المعاينة والسعر قبل الشغل.';
    }
    if (/سعر|بكام|كام|تمن/.test(t)) return 'مفيش سعر ثابت على الموقع — السعر بنقوله بعد ما نشوف الحاجة. ابعت صورة ونوع الكمية على واتساب ' + D.phone + ' وهنرد في نفس اليوم.';
    if (/عنوان|فين|مكان|موقعكم/.test(t)) return 'العنوان: ' + D.addr + '. ولو الحاجة كبيرة إحنا بنيجي نشوفها، مفيش تكلفة نقل عليك.';
    if (/رقم|واتساب|تواصل|اتصل|كلم|مين/.test(t)) return 'التواصل على ' + D.person + ' — ' + D.phone + ' (نفس الرقم عليه واتساب)، والطلبات ٢٤ ساعة.';
    if (/ممنوع|مش بتشت|مبتشت|رفض/.test(t)) {
      var all = [];
      D.cats.forEach(function (c) { all = all.concat(c.rejected); });
      return 'مش بنشتري: ' + all.join('، ') + '.';
    }
    if (/سوق|تاجر|جملة|بضاعه/.test(t)) {
      return 'السوق: ' + (D.market || []).join(' · ') + '. الكميات والأسعار على واتساب حسب المتاح يوم الطلب.';
    }
    if (/بيع|ابيع|عايز ابيع|طريقة البيع|خطوات/.test(t)) {
      return 'طريقة البيع: ' + (D.sell || []).join(' — ') + '.';
    }
    if (/فحص|بنشتري ولا لا|بتشتروا ولا/.test(t)) {
      return 'افتح صفحة «افحص حاجتك» واكتب اسم الحاجة، وهتقولك بنشتريها ولا لأ على طول.';
    }
    if (/انواع|بتشتري ايه|بنشتري ايه|قايمة/.test(t)) {
      return D.cats.map(function (c) { return c.name + ': ' + c.types.map(function (x) { return x[0]; }).join('، '); }).join(' | ');
    }
    var hits = search(txt);
    if (hits.length) {
      var h = hits[0];
      if (!h.ok) return '«' + h.name + '» مش بنشتريها. لو عندك حاجة تانية ابعتها على واتساب وهنقولك.';
      return 'بنشتري ' + h.name + ' (' + h.cat + ') — ' + h.ex + '. ابعتها على واتساب ' + D.phone + ' بالسعر والكمية.';
    }
    return 'السؤال ده مش موجود في محتوى الموقع. كلّم ' + D.person + ' على ' + D.phone + ' أو ابعت صورة على واتساب، وهنقولك على طول.';
  }
  function ask(txt) {
    if (!txt.trim()) return;
    bubble(txt, 'me');
    setTimeout(function () { bubble(answer(txt), 'bot'); }, 220);
  }
  panel.querySelector('.bot-form').addEventListener('submit', function (e) {
    e.preventDefault();
    var inp = this.querySelector('input');
    ask(inp.value); inp.value = '';
  });
  panel.querySelectorAll('.bot-chips button').forEach(function (b) {
    b.addEventListener('click', function () { ask(b.dataset.t); });
  });
  panel.querySelector('.bot-x').addEventListener('click', function () { panel.classList.remove('open'); });
  fab.addEventListener('click', function () {
    if (!msgs.childNodes.length) { bubble('أهلاً، أنا مساعد منفعة. اسألني عن أي حاجة: بنشتريها ولا لأ، السعر، العنوان، أو الممنوع.', 'bot'); }
    panel.classList.toggle('open');
  });

  /* drag */
  var drag = null;
  fab.addEventListener('pointerdown', function (e) {
    drag = { x: e.clientX, y: e.clientY, moved: false };
    fab.setPointerCapture(e.pointerId);
  });
  fab.addEventListener('pointermove', function (e) {
    if (!drag) return;
    var dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    if (Math.abs(dx) + Math.abs(dy) > 6) drag.moved = true;
    if (!drag.moved) return;
    var r = fab.getBoundingClientRect();
    var nx = Math.min(Math.max(8, r.left + dx), window.innerWidth - r.width - 8);
    var ny = Math.min(Math.max(8, r.top + dy), window.innerHeight - r.height - 8);
    fab.style.left = nx + 'px'; fab.style.top = ny + 'px';
    fab.style.right = 'auto'; fab.style.bottom = 'auto';
    drag.x = e.clientX; drag.y = e.clientY;
  });
  fab.addEventListener('pointerup', function () { drag = null; });
  fab.addEventListener('click', function (e) { if (drag && drag.moved) e.stopPropagation(); });
})();
