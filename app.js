/* 双路推塔 · 本地展示页交互 */
(function () {
  'use strict';

  // ---- mobile nav ----
  var navToggle = document.getElementById('navToggle');
  var nav = document.getElementById('nav');
  if (navToggle && nav) {
    navToggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        nav.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // ---- mode tabs (sound / lcd) ----
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.mode-tab'));
  var bodies = { sound: document.getElementById('modeSound'), lcd: document.getElementById('modeLcd') };
  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      var mode = tab.getAttribute('data-mode');
      tabs.forEach(function (t) {
        var on = t === tab;
        t.classList.toggle('active', on);
        t.setAttribute('aria-selected', on ? 'true' : 'false');
      });
      Object.keys(bodies).forEach(function (k) {
        if (bodies[k]) bodies[k].classList.toggle('hidden', k !== mode);
      });
    });
  });

  // ---- lightbox for screenshots ----
  var lb = document.getElementById('lightbox');
  var lbImg = document.getElementById('lbImg');
  var lbCap = document.getElementById('lbCap');
  var lbClose = document.getElementById('lbClose');
  var lastFocus = null;

  function openLb(src, alt, cap) {
    if (!lb || !lbImg) return;
    lastFocus = document.activeElement;
    lbImg.src = src;
    lbImg.alt = alt || '';
    lbCap.textContent = cap || alt || '';
    lb.hidden = false;
    document.body.style.overflow = 'hidden';
    if (lbClose) lbClose.focus();
  }
  function closeLb() {
    if (!lb || lb.hidden) return;
    lb.hidden = true;
    document.body.style.overflow = '';
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  function bindZoom(el) {
    var img = el.tagName === 'IMG' ? el : el.querySelector('img');
    if (!img) return;
    el.addEventListener('click', function () {
      var fig = el.closest('figure');
      var cap = fig ? fig.querySelector('figcaption') : null;
      openLb(img.getAttribute('src'), img.getAttribute('alt'), cap ? cap.textContent.trim() : img.getAttribute('alt'));
    });
    el.setAttribute('tabindex', '0');
    el.setAttribute('role', 'button');
    el.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); el.click(); }
    });
  }
  document.querySelectorAll('.shot').forEach(bindZoom);
  document.querySelectorAll('.preview-grid img').forEach(bindZoom);

  if (lbClose) lbClose.addEventListener('click', closeLb);
  if (lb) lb.addEventListener('click', function (e) { if (e.target === lb) closeLb(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeLb(); });

  // ---- reveal on scroll ----
  var revealEls = Array.prototype.slice.call(
    document.querySelectorAll('.section-head, .feature, .rule-card, .unit-card, .panel, .shot, .spec, .timeline li, .member, .model-preview, .thanks')
  );
  if ('IntersectionObserver' in window && revealEls.length) {
    revealEls.forEach(function (el) { el.classList.add('reveal'); });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add('in');
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(function (el) { io.observe(el); });
  }

  // ---- active nav link ----
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav a[href^="#"]'));
  var sections = navLinks.map(function (a) { return document.querySelector(a.getAttribute('href')); }).filter(Boolean);
  if ('IntersectionObserver' in window && sections.length) {
    var navIo = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var id = '#' + en.target.id;
        navLinks.forEach(function (a) { a.classList.toggle('active', a.getAttribute('href') === id); });
      });
    }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });
    sections.forEach(function (s) { navIo.observe(s); });
  }

  // ---- back to top ----
  var toTop = document.getElementById('toTop');
  if (toTop) {
    var onScroll = function () {
      toTop.hidden = window.scrollY < 560;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    toTop.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });
  }
})();
