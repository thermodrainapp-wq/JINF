/* ==========================================================================
   Dr. Roshal Mariya — interaction & motion layer
   Vanilla JS, no dependencies. Respects prefers-reduced-motion.
   ========================================================================== */
(function () {
  'use strict';

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var ready = function (fn) {
    if (document.readyState !== 'loading') fn();
    else document.addEventListener('DOMContentLoaded', fn);
  };

  /* ---------- 1. Sticky / auto-hiding header ---------- */
  function header() {
    var el = document.querySelector('.header');
    if (!el) return;
    var last = 0;
    var onScroll = function () {
      var y = window.scrollY;
      el.classList.toggle('is-stuck', y > 20);
      if (!document.body.classList.contains('menu-open')) {
        el.classList.toggle('is-hidden', y > 420 && y > last);
      }
      last = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ---------- 2. Scroll progress bar ---------- */
  function progress() {
    var bar = document.querySelector('.progress');
    if (!bar) return;
    var tick = function () {
      var h = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.transform = 'scaleX(' + (h > 0 ? window.scrollY / h : 0) + ')';
    };
    window.addEventListener('scroll', tick, { passive: true });
    window.addEventListener('resize', tick);
    tick();
  }

  /* ---------- 3. Reveal on scroll (staggered) ---------- */
  function reveals() {
    var nodes = document.querySelectorAll('[data-reveal],[data-reveal-img],.r-words,.wordmark');
    if (!nodes.length) return;
    if (reduced || !('IntersectionObserver' in window)) {
      nodes.forEach(function (n) { n.classList.add('is-in'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        var n = e.target;
        var d = parseFloat(n.getAttribute('data-delay') || 0);
        n.style.transitionDelay = d + 'ms';
        if (n.classList.contains('r-words')) {
          n.querySelectorAll('i').forEach(function (w, i) {
            w.style.transitionDelay = (d + i * 55) + 'ms';
          });
        }
        n.classList.add('is-in');
        io.unobserve(n);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    nodes.forEach(function (n) { io.observe(n); });
  }

  /* Auto-stagger children of [data-stagger] */
  function stagger() {
    document.querySelectorAll('[data-stagger]').forEach(function (group) {
      var step = parseInt(group.getAttribute('data-stagger'), 10) || 90;
      var kids = group.querySelectorAll(':scope > [data-reveal]');
      kids.forEach(function (k, i) {
        if (!k.hasAttribute('data-delay')) k.setAttribute('data-delay', i * step);
      });
    });
  }

  /* ---------- 4. Split headings into word masks ---------- */
  function splitWords() {
    document.querySelectorAll('[data-split]').forEach(function (el) {
      if (el.dataset.splitDone) return;
      var html = el.innerHTML;
      // Preserve inline <em>/<span class="accent"> wrappers by walking text nodes
      var walk = function (node) {
        Array.prototype.slice.call(node.childNodes).forEach(function (child) {
          if (child.nodeType === 3) {
            var frag = document.createDocumentFragment();
            child.textContent.split(/(\s+)/).forEach(function (tok) {
              if (!tok) return;
              if (/^\s+$/.test(tok)) { frag.appendChild(document.createTextNode(tok)); return; }
              var outer = document.createElement('span');
              var inner = document.createElement('i');
              inner.textContent = tok;
              outer.appendChild(inner);
              frag.appendChild(outer);
            });
            node.replaceChild(frag, child);
          } else if (child.nodeType === 1) {
            walk(child);
          }
        });
      };
      walk(el);
      el.classList.add('r-words');
      el.dataset.splitDone = '1';
      el.dataset.original = html;
    });
  }

  /* ---------- 5. Parallax (hero media, benefits bg, floating cards) ---------- */
  function parallax() {
    if (reduced) return;
    var items = [].slice.call(document.querySelectorAll('[data-parallax]'));
    if (!items.length) return;
    var raf = null;
    var run = function () {
      raf = null;
      var vh = window.innerHeight;
      items.forEach(function (el) {
        var r = el.getBoundingClientRect();
        if (r.bottom < -200 || r.top > vh + 200) return;
        var speed = parseFloat(el.getAttribute('data-parallax')) || 0.12;
        var progressed = (r.top + r.height / 2 - vh / 2) / vh;
        el.style.transform = 'translate3d(0,' + (-progressed * speed * 100).toFixed(2) + 'px,0) scale(' +
          (el.dataset.pscale || 1) + ')';
      });
    };
    var onScroll = function () { if (!raf) raf = requestAnimationFrame(run); };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    run();
  }

  /* ---------- 6. Count-up stats ---------- */
  function counters() {
    var els = document.querySelectorAll('[data-count]');
    if (!els.length) return;
    var animate = function (el) {
      var target = parseFloat(el.getAttribute('data-count'));
      var suffix = el.getAttribute('data-suffix') || '';
      var dec = parseInt(el.getAttribute('data-decimals') || 0, 10);
      var fmt = function (n) {
        return n.toLocaleString('en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec });
      };
      if (reduced) { el.textContent = fmt(target) + suffix; return; }
      var dur = 1600, t0 = performance.now();
      var frame = function (t) {
        var p = Math.min((t - t0) / dur, 1);
        var eased = 1 - Math.pow(1 - p, 3);
        el.textContent = fmt(target * eased) + suffix;
        if (p < 1) requestAnimationFrame(frame);
        else el.textContent = fmt(target) + suffix;
      };
      requestAnimationFrame(frame);
    };
    if (!('IntersectionObserver' in window)) { els.forEach(animate); return; }
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) { animate(e.target); io.unobserve(e.target); }
      });
    }, { threshold: 0.5 });
    els.forEach(function (el) { io.observe(el); });
  }

  /* ---------- 7. Accordions (testimonials + values) ---------- */
  function accordions() {
    var setup = function (rootSel, itemSel, btnSel, panelSel, openClass, exclusive) {
      document.querySelectorAll(rootSel).forEach(function (root) {
        var items = root.querySelectorAll(itemSel);
        items.forEach(function (item) {
          var btn = item.querySelector(btnSel);
          var panel = item.querySelector(panelSel);
          if (!btn || !panel) return;
          var isOpen = item.classList.contains(openClass);
          btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
          if (isOpen) panel.style.height = panel.scrollHeight + 'px';

          btn.addEventListener('click', function () {
            var open = item.classList.contains(openClass);
            if (exclusive) {
              items.forEach(function (o) {
                if (o === item) return;
                var p = o.querySelector(panelSel), b = o.querySelector(btnSel);
                o.classList.remove(openClass);
                if (p) p.style.height = '0px';
                if (b) b.setAttribute('aria-expanded', 'false');
              });
            }
            item.classList.toggle(openClass, !open);
            btn.setAttribute('aria-expanded', !open ? 'true' : 'false');
            panel.style.height = !open ? panel.scrollHeight + 'px' : '0px';
          });
        });
        window.addEventListener('resize', function () {
          root.querySelectorAll('.' + openClass).forEach(function (o) {
            var p = o.querySelector(panelSel);
            if (p) p.style.height = p.scrollHeight + 'px';
          });
        });
      });
    };
    setup('.tst', '.tst__item', '.tst__head', '.tst__panel', 'is-open', true);
    setup('.values', '.val', 'button', '.p', 'is-open', false);
  }

  /* ---------- 8. Mobile navigation ---------- */
  function mobileNav() {
    var burger = document.querySelector('.burger');
    var nav = document.querySelector('.mnav');
    if (!burger || !nav) return;
    var links = nav.querySelectorAll('a');
    links.forEach(function (a, i) { a.style.animationDelay = (120 + i * 60) + 'ms'; });
    burger.addEventListener('click', function () {
      var open = document.body.classList.toggle('menu-open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      document.documentElement.style.overflow = open ? 'hidden' : '';
    });
    links.forEach(function (a) {
      a.addEventListener('click', function () {
        document.body.classList.remove('menu-open');
        document.documentElement.style.overflow = '';
        burger.setAttribute('aria-expanded', 'false');
      });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && document.body.classList.contains('menu-open')) burger.click();
    });
  }

  /* ---------- 9. Marquee: duplicate track for seamless loop ---------- */
  function marquee() {
    document.querySelectorAll('.band__track').forEach(function (track) {
      var group = track.querySelector('.band__group');
      if (!group) return;
      var need = Math.ceil(window.innerWidth / group.offsetWidth) + 1;
      for (var i = track.children.length; i < Math.max(2, need) * 2; i++) {
        track.appendChild(group.cloneNode(true));
      }
    });
  }

  /* ---------- 10. Back to top ---------- */
  function toTop() {
    var btn = document.querySelector('.totop');
    if (!btn) return;
    window.addEventListener('scroll', function () {
      btn.classList.toggle('is-on', window.scrollY > 700);
    }, { passive: true });
    btn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
    });
  }

  /* ---------- 11. Magnetic buttons ---------- */
  function magnetic() {
    if (reduced || window.matchMedia('(hover:none)').matches) return;
    document.querySelectorAll('[data-magnetic]').forEach(function (el) {
      var strength = 0.25;
      el.addEventListener('mousemove', function (e) {
        var r = el.getBoundingClientRect();
        var x = (e.clientX - r.left - r.width / 2) * strength;
        var y = (e.clientY - r.top - r.height / 2) * strength;
        el.style.transform = 'translate(' + x + 'px,' + (y - 3) + 'px)';
      });
      el.addEventListener('mouseleave', function () { el.style.transform = ''; });
    });
  }

  /* ---------- 12. Forms: float labels for selects + friendly submit ---------- */
  function forms() {
    document.querySelectorAll('.field select').forEach(function (s) {
      var sync = function () { s.classList.toggle('has-val', !!s.value); };
      s.addEventListener('change', sync); sync();
    });
    document.querySelectorAll('form[data-demo]').forEach(function (f) {
      f.addEventListener('submit', function (e) {
        e.preventDefault();
        var note = f.querySelector('.formnote');
        if (note) {
          note.textContent = 'Thanks — this is a front-end demo, so nothing was sent. Connect a form handler to go live.';
          note.style.opacity = '0';
          requestAnimationFrame(function () {
            note.style.transition = 'opacity .5s ease';
            note.style.opacity = '1';
          });
        }
      });
    });
  }

  /* ---------- 13. Year stamp ---------- */
  function year() {
    document.querySelectorAll('[data-year]').forEach(function (el) {
      el.textContent = new Date().getFullYear();
    });
  }

  ready(function () {
    splitWords();
    stagger();
    header();
    progress();
    reveals();
    parallax();
    counters();
    accordions();
    mobileNav();
    marquee();
    toTop();
    magnetic();
    forms();
    year();
    document.body.classList.add('is-ready');
  });
})();
