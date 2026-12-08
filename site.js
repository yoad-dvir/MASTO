// Behaviour for nettashoenfeld.com: header shadow, scroll progress, reveal-on-scroll, copy-email button.
(function () {
  'use strict';
  var root = document.documentElement;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Header state + progress bar
  var navbar = document.getElementById('navbar');
  var progress = document.getElementById('scrollProgress');
  function onScroll() {
    var y = window.scrollY;
    if (navbar) navbar.classList.toggle('scrolled', y > 20);
    if (progress) {
      var max = root.scrollHeight - window.innerHeight;
      progress.style.transform = 'scaleX(' + (max > 0 ? y / max : 0) + ')';
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Reveal on scroll. Content is visible by default; it is only hidden-then-revealed
  // once this script is running, so nothing stays invisible if scripts fail to load.
  var reveals = [].slice.call(document.querySelectorAll('.reveal'));
  if (!reduceMotion && 'IntersectionObserver' in window) {
    root.classList.add('js');
    reveals.forEach(function (el) {
      // already on screen at load: show without animating
      if (el.getBoundingClientRect().top < window.innerHeight) el.classList.add('visible');
    });
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach(function (el) { observer.observe(el); });
  }

  // Gentle parallax on the hero glows (desktop, motion allowed)
  var hero = document.querySelector('.hero');
  if (hero && !reduceMotion && window.innerWidth > 900) {
    window.addEventListener('scroll', function () {
      var y = window.scrollY;
      if (y < window.innerHeight) hero.style.setProperty('--parallax', y * 0.3 + 'px');
    }, { passive: true });
  }

  // "Copy address" button: shown only where the browser can actually copy
  var copyBtn = document.querySelector('[data-copy]');
  var copyStatus = document.getElementById('copyStatus');
  if (copyBtn && navigator.clipboard && navigator.clipboard.writeText) {
    copyBtn.hidden = false;
    copyBtn.addEventListener('click', function () {
      navigator.clipboard.writeText(copyBtn.getAttribute('data-copy')).then(function () {
        if (copyStatus) copyStatus.textContent = 'הכתובת הועתקה';
        setTimeout(function () { if (copyStatus) copyStatus.textContent = ''; }, 4000);
      }, function () {
        if (copyStatus) copyStatus.textContent = 'לא הצלחנו להעתיק. אפשר לסמן את הכתובת ולהעתיק ידנית.';
      });
    });
  }
})();
