// REMfood.com interactions. No dependencies.
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  // Mobile menu
  var toggle = $('.nav-toggle'), nav = $('#site-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  // Scroll reveals
  if (!reduce && 'IntersectionObserver' in window) {
    var targets = $$('main .section .wrap > h2, main .section .wrap > p, main .section .wrap > div:not(.timeline):not(.gallery):not(.expertise):not(.grid-3):not(.split), main .split > *, main section > figure, .tl-media, .tl-text, .gallery figure, .expertise article, .grid-3 > *, .press-item')
      .filter(function (el) { return !el.querySelector('form') && !el.classList.contains('sticky'); });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add('in');
        io.unobserve(e.target);
        // Hand transitions back to the element once it has appeared
        setTimeout(function () { e.target.classList.remove('reveal', 'in'); }, 900);
      });
    }, { rootMargin: '0px 0px -6% 0px' });
    targets.forEach(function (el) { el.classList.add('reveal'); io.observe(el); });
  }

  // Career timeline: draw the line and expand stops
  var timeline = $('.timeline');
  if (timeline) {
    var stops = $$('.tl-item', timeline), queued = false;
    var draw = function () {
      queued = false;
      var r = timeline.getBoundingClientRect(), mark = window.innerHeight * 0.65;
      var atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      var p = reduce || atEnd ? 1 : Math.max(0, Math.min(1, (mark - r.top) / r.height));
      timeline.style.setProperty('--drawn', p);
      stops.forEach(function (s) {
        var b = s.getBoundingClientRect();
        s.classList.toggle('passed', p === 1 || b.top + b.height / 2 <= r.top + r.height * p);
      });
    };
    var onScroll = function () { if (!queued) { queued = true; requestAnimationFrame(draw); } };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    draw();
    $$('.tl-toggle', timeline).forEach(function (btn) {
      var panel = document.getElementById(btn.getAttribute('aria-controls'));
      btn.addEventListener('click', function () {
        var open = panel.classList.toggle('open');
        btn.setAttribute('aria-expanded', open ? 'true' : 'false');
        btn.firstChild.textContent = open ? 'Close' : 'Read the chapter';
        setTimeout(draw, 450);
      });
    });
  }

  // Portfolio filter and lightbox
  var filters = $$('.filters button'), items = $$('.gallery figure');
  filters.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var f = btn.getAttribute('data-filter');
      filters.forEach(function (b) { b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'); });
      items.forEach(function (it) {
        it.hidden = !(f === 'all' || it.getAttribute('data-collection') === f);
        it.classList.remove('reveal');
      });
    });
  });

  var box = $('.lightbox');
  if (box && items.length) {
    var boxImg = $('img', box), boxCap = $('figcaption', box), share = $('.lb-share', box);
    var current = null, opener = null, startX = null, startY = null;
    var shown = function () { return items.filter(function (i) { return !i.hidden; }); };
    var idOf = function (it) { return it.getAttribute('data-id'); };
    var setHash = function (h) { history.replaceState(null, '', location.pathname + location.search + h); };
    var show = function (it) {
      current = it;
      var img = $('img', it);
      boxImg.src = img.currentSrc || img.src; boxImg.alt = img.alt;
      var list = shown();
      boxCap.textContent = $('figcaption', it).textContent + '  ·  ' + (list.indexOf(it) + 1) + ' of ' + list.length;
      share.textContent = 'Copy link to this photo';
      box.classList.add('open');
      document.body.style.overflow = 'hidden';
      setHash('#photo=' + idOf(it));
    };
    var close = function () {
      box.classList.remove('open');
      document.body.style.overflow = '';
      setHash('');
      if (opener) opener.focus();
    };
    var step = function (d) {
      var list = shown();
      show(list[(list.indexOf(current) + d + list.length) % list.length]);
    };
    items.forEach(function (it) {
      it.tabIndex = 0;
      it.setAttribute('role', 'button');
      var open = function () { opener = it; show(it); $('.lb-close', box).focus(); };
      it.addEventListener('click', open);
      it.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
    });
    $('.lb-close', box).addEventListener('click', close);
    $('.lb-prev', box).addEventListener('click', function () { step(-1); });
    $('.lb-next', box).addEventListener('click', function () { step(1); });
    share.addEventListener('click', function () {
      var url = location.href;
      var fallback = function () { window.prompt('Copy this link:', url); };
      if (!navigator.clipboard) return fallback();
      navigator.clipboard.writeText(url).then(function () { share.textContent = 'Link copied'; }, fallback);
    });
    box.addEventListener('click', function (e) { if (e.target === box) close(); });
    box.addEventListener('touchstart', function (e) {
      startX = e.touches.length === 1 ? e.touches[0].clientX : null;
      startY = e.touches[0].clientY;
    }, { passive: true });
    box.addEventListener('touchend', function (e) {
      if (startX === null) return;
      var dx = e.changedTouches[0].clientX - startX, dy = e.changedTouches[0].clientY - startY;
      startX = null;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) step(dx < 0 ? 1 : -1);
    });
    document.addEventListener('keydown', function (e) {
      if (!box.classList.contains('open')) return;
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowLeft') step(-1);
      else if (e.key === 'ArrowRight') step(1);
      else if (e.key === 'Tab') {
        var f = $$('button', box), i = f.indexOf(document.activeElement);
        e.preventDefault();
        f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
      }
    });
    var fromHash = function () {
      var m = location.hash.match(/^#photo=([\w-]+)$/);
      var it = m && items.filter(function (i) { return idOf(i) === m[1]; })[0];
      if (!it) return;
      if (it.hidden) filters[0].click();
      show(it);
    };
    window.addEventListener('hashchange', fromHash);
    fromHash();
  }

  var y = $('#year');
  if (y) y.textContent = new Date().getFullYear();
})();
