(function () {
  var toggle = document.querySelector('.nav-toggle');
  var menu = document.getElementById('nav-menu');

  if (toggle && menu) {
    var setOpen = function (open) {
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      menu.classList.toggle('open', open);
    };

    toggle.addEventListener('click', function () {
      setOpen(toggle.getAttribute('aria-expanded') !== 'true');
    });

    menu.addEventListener('click', function (e) {
      if (e.target.closest('a')) setOpen(false);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        setOpen(false);
        toggle.focus();
      }
    });

    document.addEventListener('click', function (e) {
      if (!menu.classList.contains('open')) return;
      if (menu.contains(e.target) || toggle.contains(e.target)) return;
      setOpen(false);
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 820) setOpen(false);
    });
  }

  var links = Array.prototype.slice.call(document.querySelectorAll('.nav-links a[href^="#"]'));
  var sections = links
    .map(function (a) { return document.querySelector(a.getAttribute('href')); })
    .filter(Boolean);
  var indicator = document.querySelector('.nav-ind');

  function moveIndicator() {
    if (!indicator) return;
    var current = null;
    links.forEach(function (a) { if (a.classList.contains('active')) current = a; });
    if (!current || !current.offsetWidth) {
      indicator.style.opacity = '0';
      return;
    }
    indicator.style.opacity = '1';
    indicator.style.transform =
      'translate3d(' + current.offsetLeft + 'px,0,0) scaleX(' + current.offsetWidth + ')';
  }

  if ('IntersectionObserver' in window && sections.length) {
    var visible = new Map();
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        visible.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0);
      });
      var best = null;
      visible.forEach(function (ratio, id) {
        if (ratio > 0 && (!best || ratio > best.ratio)) best = { id: id, ratio: ratio };
      });
      if (!best) return;
      links.forEach(function (a) {
        a.classList.toggle('active', a.getAttribute('href') === '#' + best.id);
      });
      moveIndicator();
    }, { rootMargin: '-45% 0px -45% 0px', threshold: [0, 0.25, 0.5, 1] });

    sections.forEach(function (s) { observer.observe(s); });
  }

  var year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());

  /* ---------- motion layer ---------- */
  /* Everything here is progressive: the `motion` class is set in the page head only
     when the visitor has not asked for reduced motion, and every rule that hides or
     moves something is scoped to it. Without the class the page is fully static. */
  var root = document.documentElement;
  var reduceQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;

  if (reduceQuery && reduceQuery.addEventListener) {
    reduceQuery.addEventListener('change', function (e) {
      if (e.matches) {
        root.classList.remove('motion');
        Array.prototype.forEach.call(document.querySelectorAll('.reveal'), function (el) {
          el.classList.add('in');
        });
      }
    });
  }

  if (!root.classList.contains('motion')) {
    moveIndicator();
    return;
  }

  var REVEAL = [
    '.about-copy > *',
    '.stat',
    '.skills-head > *',
    '.skill',
    '.coding-copy > *',
    '.coding-item',
    '.skill-row',
    '.sub-label',
    '.sub-card',
    '.proj-head > *',
    '.card',
    '.proj-note',
    '.contact-grid > *'
  ].join(',');

  var targets = Array.prototype.slice.call(document.querySelectorAll(REVEAL));

  /* stagger by position within the same parent, capped so long lists stay quick */
  var counters = new Map();
  targets.forEach(function (el) {
    var parent = el.parentElement;
    var i = counters.get(parent) || 0;
    counters.set(parent, i + 1);
    el.classList.add('reveal');
    el.style.setProperty('--d', Math.min(i, 5) * 90 + 'ms');
  });

  function countUp(el) {
    var target = parseInt(el.getAttribute('data-count'), 10);
    if (isNaN(target)) return;
    var start = null;
    var duration = 900;
    function step(now) {
      if (start === null) start = now;
      var p = Math.min((now - start) / duration, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = String(Math.round(target * eased));
      if (p < 1) requestAnimationFrame(step);
      else el.textContent = String(target);
    }
    requestAnimationFrame(step);
  }

  function activate(el) {
    el.classList.add('in');
    var nums = el.querySelectorAll('[data-count]');
    Array.prototype.forEach.call(nums, countUp);
  }

  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        activate(entry.target);
        io.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.15 });

    targets.forEach(function (el) { io.observe(el); });

    /* the code card types when it comes into view; the timer is a safety net */
    var codeCard = document.querySelector('.code-card');
    if (codeCard) {
      var codeIO = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          codeCard.classList.add('in');
          codeIO.unobserve(codeCard);
        });
      }, { threshold: 0.2 });
      codeIO.observe(codeCard);
      window.setTimeout(function () { codeCard.classList.add('in'); }, 4000);
    }
  } else {
    targets.forEach(activate);
  }

  moveIndicator();
  window.addEventListener('resize', moveIndicator);
  window.addEventListener('load', moveIndicator);
})();
