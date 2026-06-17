/* =========================================================
   Jurjen Ladenius — personal site interactions
   ========================================================= */
(function () {
  'use strict';

  /* ---- Year in footer ---- */
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---- Nav: shadow on scroll ---- */
  var nav = document.getElementById('nav');
  function onScroll() {
    if (window.scrollY > 40) nav.classList.add('scrolled');
    else nav.classList.remove('scrolled');
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---- Mobile menu ---- */
  var toggle = document.getElementById('navToggle');
  var navLinks = document.getElementById('navLinks');
  function closeMenu() {
    navLinks.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  }
  toggle.addEventListener('click', function () {
    var open = navLinks.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  navLinks.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', closeMenu);
  });

  /* ---- Active section highlight in nav ---- */
  var sections = Array.prototype.slice.call(document.querySelectorAll('main section[id], #top'));
  var linkMap = {};
  navLinks.querySelectorAll('a').forEach(function (a) {
    linkMap[a.getAttribute('href').slice(1)] = a;
  });
  var spy = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      var id = e.target.id;
      navLinks.querySelectorAll('a').forEach(function (a) { a.classList.remove('active'); });
      if (linkMap[id]) linkMap[id].classList.add('active');
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  sections.forEach(function (s) { spy.observe(s); });

  /* ---- Reveal on scroll ---- */
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var ro = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('visible');
          obs.unobserve(e.target);
        }
      });
    }, { threshold: 0.12 });
    reveals.forEach(function (el) { ro.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('visible'); });
  }

  /* ---- Hero typewriter ---- */
  var typeText = document.getElementById('typeText');
  if (typeText) {
    var roles = [
      'Senior Cloud Engineer @ Effectory',
      'Azure & Entra ID architect',
      'Homelab operator (Proxmox)',
      'Homey app developer',
      'Camaro 2SS driver',
      'Photographer · Sony A7III',
      'Trekkie. LLAP.'
    ];
    var ri = 0, ci = 0, deleting = false;
    function tick() {
      var word = roles[ri];
      if (deleting) {
        ci--;
      } else {
        ci++;
      }
      typeText.textContent = word.slice(0, ci);
      var delay = deleting ? 38 : 70;
      if (!deleting && ci === word.length) {
        delay = 1600; deleting = true;
      } else if (deleting && ci === 0) {
        deleting = false; ri = (ri + 1) % roles.length; delay = 260;
      }
      setTimeout(tick, delay);
    }
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) { typeText.textContent = roles[0]; }
    else { tick(); }
  }

  /* ---- Lightbox gallery ---- */
  var items = Array.prototype.slice.call(document.querySelectorAll('.gallery__item'));
  var lb = document.getElementById('lightbox');
  var lbImg = document.getElementById('lbImg');
  var lbCap = document.getElementById('lbCap');
  var current = 0;

  function show(i) {
    current = (i + items.length) % items.length;
    var fig = items[current];
    var img = fig.querySelector('img');
    lbImg.src = img.src;
    lbImg.alt = img.alt;
    lbCap.textContent = fig.getAttribute('data-cap') || '';
  }
  function open(i) {
    show(i);
    lb.classList.add('open');
    lb.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }
  function close() {
    lb.classList.remove('open');
    lb.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }
  items.forEach(function (fig, i) {
    fig.addEventListener('click', function () { open(i); });
  });
  document.getElementById('lbClose').addEventListener('click', close);
  document.getElementById('lbNext').addEventListener('click', function () { show(current + 1); });
  document.getElementById('lbPrev').addEventListener('click', function () { show(current - 1); });
  lb.addEventListener('click', function (e) { if (e.target === lb) close(); });
  document.addEventListener('keydown', function (e) {
    if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowRight') show(current + 1);
    else if (e.key === 'ArrowLeft') show(current - 1);
  });
})();
