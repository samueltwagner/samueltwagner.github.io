(function () {
  'use strict';

  const header = document.querySelector('.main_h');
  const toggle = document.querySelector('.mobile-toggle');

  window.addEventListener('scroll', function () {
    header.classList.toggle('sticky', window.scrollY > 100);
  }, { passive: true });

  toggle.addEventListener('click', function () {
    const open = header.classList.toggle('open-nav');
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });

  document.querySelectorAll('.main_h nav a').forEach(function (link) {
    link.addEventListener('click', function (event) {
      const href = link.getAttribute('href');
      if (!href || !href.startsWith('#')) return;
      const target = document.querySelector(href);
      if (!target) return;
      event.preventDefault();
      const offset = 70;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top: top, behavior: 'smooth' });
      header.classList.remove('open-nav');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
})();
