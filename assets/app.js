(function () {
  'use strict';

  // Sticky header shadow
  var header = document.querySelector('.site-header');
  var onScroll = function () {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 8);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Mobile navigation
  var toggle = document.querySelector('.nav-toggle');
  var body = document.body;
  if (toggle) {
    toggle.addEventListener('click', function () {
      var open = body.classList.toggle('nav-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    document.querySelectorAll('.nav-panel a').forEach(function (a) {
      a.addEventListener('click', function () {
        body.classList.remove('nav-open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Reveal on scroll
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && items.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('is-in'); });
  }

  // Contact form: static demo, hands off to the visitor's mail client
  var form = document.querySelector('form.contact-form');
  if (form) {
    var note = form.querySelector('.form-note');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!form.reportValidity()) return;
      var data = new FormData(form);
      var isAr = document.documentElement.lang === 'ar';
      var subject = (isAr ? 'طلب استشارة قانونية — ' : 'Legal enquiry — ') +
        (data.get('name') || '');
      var lines = [];
      lines.push((isAr ? 'الاسم: ' : 'Name: ') + (data.get('name') || ''));
      lines.push((isAr ? 'البريد: ' : 'Email: ') + (data.get('email') || ''));
      lines.push((isAr ? 'الهاتف: ' : 'Phone: ') + (data.get('phone') || ''));
      lines.push((isAr ? 'نوع الاستشارة: ' : 'Practice area: ') + (data.get('topic') || ''));
      lines.push('');
      lines.push(data.get('message') || '');
      var mailto = 'mailto:info@sanadlaw.com?subject=' + encodeURIComponent(subject) +
        '&body=' + encodeURIComponent(lines.join('\n'));
      window.location.href = mailto;
      if (note) {
        note.textContent = isAr
          ? 'تم تجهيز رسالتك. سيفتح برنامج البريد لديك لإرسالها إلى مكتب سند.'
          : 'Your message is ready. Your mail app will open so you can send it to Sanad Law.';
        note.classList.add('is-visible');
      }
    });
  }

  // Footer year
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });
})();
