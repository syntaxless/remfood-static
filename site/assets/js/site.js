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
    var targets = $$('main .section h2, .statement .columns > *, .roster li, .pull figure, .tl-item, .mentors li, .skills li, .expertise article, .press-item');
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

  // "On the plate": photos fade in one after another as they scroll into view
  var plates = $$('.plates li');
  if (!reduce && plates.length && 'IntersectionObserver' in window) {
    var seen = new IntersectionObserver(function (entries) {
      entries.filter(function (e) { return e.isIntersecting; }).forEach(function (e, i) {
        var li = e.target, img = $('img', li);
        seen.unobserve(li);
        var show = function () { setTimeout(function () { li.classList.add('shown'); }, i * 220); };
        // Wait for the picture itself, so an empty box never does the fading
        if (img && img.decode) { img.loading = 'eager'; img.decode().then(show, show); } else { show(); }
      });
    }, { threshold: 0.25 });
    plates.forEach(function (li) { li.classList.add('fade'); seen.observe(li); });
  }

  // Career timeline: draw each line with scrolling, expand details
  var lines = $$('.timeline');
  if (lines.length) {
    var queued = false;
    var draw = function () {
      queued = false;
      var mark = window.innerHeight * 0.65;
      var atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      lines.forEach(function (line) {
        var r = line.getBoundingClientRect();
        var p = reduce || atEnd ? 1 : Math.max(0, Math.min(1, (mark - r.top) / r.height));
        line.style.setProperty('--drawn', p);
        $$('.tl-item', line).forEach(function (s) {
          s.classList.toggle('passed', p === 1 || s.getBoundingClientRect().top - r.top + 12 <= r.height * p);
        });
      });
    };
    var onScroll = function () { if (!queued) { queued = true; requestAnimationFrame(draw); } };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    draw();
    $$('.tl-toggle').forEach(function (btn) {
      var panel = document.getElementById(btn.getAttribute('aria-controls'));
      btn.addEventListener('click', function () {
        var open = panel.classList.toggle('open');
        btn.setAttribute('aria-expanded', open ? 'true' : 'false');
        btn.firstChild.textContent = open ? 'Less' : 'More';
        setTimeout(draw, 450);
      });
    });
  }

  // Print the career as a resume
  var print = $('.print-btn');
  if (print) {
    print.hidden = false;
    print.addEventListener('click', function () { window.print(); });
  }

  var y = $('#year');
  if (y) y.textContent = new Date().getFullYear();
})();
