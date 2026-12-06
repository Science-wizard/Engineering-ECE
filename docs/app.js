/**
 * Small interactions for the Engineering tribute page.
 * - Mobile navigation toggle
 * - Reveal-on-scroll (with reduced-motion respect)
 * - Gentle hero parallax on pointer move (desktop only)
 */
(function () {
  'use strict';

  // ---------- Mobile nav ----------
  var toggle = document.querySelector('.nav-toggle');
  var mobileNav = document.getElementById('mobile-nav');

  function openNav() {
    toggle.classList.add('open');
    mobileNav.classList.add('open');
    toggle.setAttribute('aria-expanded', 'true');
    toggle.setAttribute('aria-label', 'Close menu');
    document.body.classList.add('nav-open');
  }
  function closeNav() {
    toggle.classList.remove('open');
    mobileNav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open menu');
    document.body.classList.remove('nav-open');
  }

  if (toggle && mobileNav) {
    toggle.addEventListener('click', function () {
      var isOpen = mobileNav.classList.contains('open');
      if (isOpen) closeNav(); else openNav();
    });

    // Close when a nav link is clicked
    mobileNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () { closeNav(); });
    });

    // Close on Escape
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && mobileNav.classList.contains('open')) {
        closeNav();
        toggle.focus();
      }
    });

    // Reset if resized to desktop
    var resizeTimer;
    window.addEventListener('resize', function () {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(function () {
        if (window.innerWidth > 720) closeNav();
      }, 100);
    });
  }

  // ---------- Reveal on scroll ----------
  var prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var revealItems = document.querySelectorAll('.reveal');

  if (prefersReduced) {
    revealItems.forEach(function (el) { el.classList.add('visible'); });
  } else if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    revealItems.forEach(function (el) { observer.observe(el); });
  } else {
    // Fallback: just show everything
    revealItems.forEach(function (el) { el.classList.add('visible'); });
  }

  // ---------- Gentle pointer parallax for the orbit ----------
  var orbit = document.querySelector('.orbit-system');
  var hero = document.querySelector('.hero');
  var canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  if (orbit && hero && !prefersReduced && canHover) {
    var raf = null;
    var targetX = 0, targetY = 0, currentX = 0, currentY = 0;

    hero.addEventListener('mousemove', function (e) {
      var rect = hero.getBoundingClientRect();
      var x = (e.clientX - rect.left) / rect.width - 0.5;
      var y = (e.clientY - rect.top) / rect.height - 0.5;
      targetX = x * 10;
      targetY = y * 10;
      if (!raf) raf = requestAnimationFrame(tick);
    });

    hero.addEventListener('mouseleave', function () {
      targetX = 0;
      targetY = 0;
      if (!raf) raf = requestAnimationFrame(tick);
    });

    function tick() {
      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;
      orbit.style.transform = 'translate(' + currentX.toFixed(2) + 'px, ' + currentY.toFixed(2) + 'px)';
      var dx = Math.abs(targetX - currentX);
      var dy = Math.abs(targetY - currentY);
      if (dx > 0.1 || dy > 0.1) {
        raf = requestAnimationFrame(tick);
      } else {
        orbit.style.transform = 'translate(' + targetX.toFixed(2) + 'px, ' + targetY.toFixed(2) + 'px)';
        raf = null;
      }
    }
  }
})();
