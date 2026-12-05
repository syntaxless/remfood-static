// REMfood.com: mobile menu, portfolio filter and lightbox. No dependencies.
(function () {
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  // Portfolio collection filter
  var buttons = document.querySelectorAll('.filters button');
  var items = document.querySelectorAll('.gallery figure');
  buttons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var f = btn.getAttribute('data-filter');
      buttons.forEach(function (b) { b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'); });
      items.forEach(function (it) {
        it.hidden = !(f === 'all' || it.getAttribute('data-collection') === f);
      });
    });
  });

  // Lightbox
  var box = document.querySelector('.lightbox');
  if (box && items.length) {
    var boxImg = box.querySelector('img');
    var boxCap = box.querySelector('figcaption');
    var closeBtn = box.querySelector('button');
    var last = null;
    var close = function () { box.classList.remove('open'); if (last) last.focus(); };
    items.forEach(function (it) {
      it.tabIndex = 0;
      var open = function () {
        var img = it.querySelector('img');
        boxImg.src = img.src; boxImg.alt = img.alt;
        boxCap.textContent = (it.querySelector('figcaption') || {}).textContent || '';
        last = it; box.classList.add('open'); closeBtn.focus();
      };
      it.addEventListener('click', open);
      it.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
    });
    closeBtn.addEventListener('click', close);
    box.addEventListener('click', function (e) { if (e.target === box) close(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && box.classList.contains('open')) close(); });
  }

  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
})();
