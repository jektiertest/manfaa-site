// scroll to the category when the page opens with a hash
(function () {
  function go() {
    if (!location.hash) return;
    var el = document.getElementById(location.hash.slice(1));
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  window.addEventListener('load', go);
  window.addEventListener('hashchange', go);
})();

// sell form -> whatsapp message
(function () {
  var f = document.getElementById('sellForm');
  if (!f) return;
  var params = new URLSearchParams(location.search);
  var cat = params.get('cat');
  if (cat) {
    var sel = document.getElementById('catSel');
    var names = { scrap: 'خردة ومعادن', appliances: 'أجهزة ومعدات', electronics: 'إلكترونيات وإكسسوارات', paper: 'ورق وكرتون', plastic: 'بلاستيك' };
    if (sel && names[cat]) sel.value = names[cat];
  }
  f.addEventListener('submit', function (e) {
    e.preventDefault();
    var d = new FormData(f);
    var lines = [
      'منفعة — طلب بيع',
      'الاسم: ' + (d.get('name') || ''),
      'التليفون: ' + (d.get('phone') || ''),
      'القسم: ' + (d.get('cat') || ''),
      'الحاجة: ' + (d.get('what') || ''),
      'المنطقة: ' + (d.get('area') || '')
    ];
    window.location.href = 'https://wa.me/201003546212?text=' + encodeURIComponent(lines.join('\n'));
  });
})();
