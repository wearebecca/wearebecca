/* becca consultancy · site interactions */
(function () {
  var doc = document.documentElement;
  doc.classList.remove('no-js');
  if (document.querySelector('.hero-video')) doc.classList.add('has-video-hero');

  /* header state on scroll */
  var header = document.querySelector('.site-header');
  function onScroll() { header && header.classList.toggle('is-scrolled', window.scrollY > 24); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* mobile menu */
  var toggle = document.querySelector('.nav__toggle');
  if (toggle) {
    toggle.addEventListener('click', function () {
      var open = document.body.classList.toggle('menu-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      document.body.style.overflow = open ? 'hidden' : '';
    });
    document.querySelectorAll('.mobile-menu a').forEach(function (a) {
      a.addEventListener('click', function () {
        document.body.classList.remove('menu-open');
        document.body.style.overflow = '';
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && document.body.classList.contains('menu-open')) toggle.click();
    });
  }

  /* reveal on scroll: anything already on screen fades in straight away,
     the rest as it scrolls into view, and nothing is ever left hidden */
  var items = [].slice.call(document.querySelectorAll('.reveal'));
  function show(el) { el.classList.add('is-in'); }
  function inView(el) { var r = el.getBoundingClientRect(); return r.top < window.innerHeight * 0.95 && r.bottom > 0; }
  requestAnimationFrame(function () {
    items.forEach(function (el) { if (inView(el)) show(el); });
  });
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { show(en.target); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.01 });
    items.forEach(function (el) { io.observe(el); });
  }
  /* backup for older phones: reveal on scroll position too */
  var ticking = false;
  window.addEventListener('scroll', function () {
    if (ticking) return; ticking = true;
    requestAnimationFrame(function () {
      items.forEach(function (el) { if (!el.classList.contains('is-in') && inView(el)) show(el); });
      ticking = false;
    });
  }, { passive: true });
  setTimeout(function () { items.forEach(function (el) { if (inView(el)) show(el); }); }, 1200);

  /* services page: highlight the section in view */
  var index = document.querySelectorAll('.svc-index a');
  if (index.length && 'IntersectionObserver' in window) {
    var map = {};
    index.forEach(function (a) { map[a.getAttribute('href').slice(1)] = a; });
    var so = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          index.forEach(function (a) { a.classList.remove('is-active'); });
          var a = map[en.target.id]; if (a) a.classList.add('is-active');
        }
      });
    }, { rootMargin: '-40% 0px -55% 0px' });
    document.querySelectorAll('.svc-block').forEach(function (b) { so.observe(b); });
  }

  /* hero video: muted, inline and looping so phones allow it to autoplay.
     If a phone blocks autoplay (e.g. Low Power Mode), it starts on the first tap or scroll. */
  var heroVideo = document.querySelector('.hero-video__media, .hero__video');
  if (heroVideo) {
    heroVideo.muted = true; heroVideo.defaultMuted = true;
    heroVideo.setAttribute('muted', ''); heroVideo.setAttribute('playsinline', ''); heroVideo.setAttribute('webkit-playsinline', '');
    var tryPlay = function () { var p = heroVideo.play(); if (p && p.catch) p.catch(function () {}); };
    tryPlay();
    heroVideo.addEventListener('loadeddata', tryPlay, { once: true });
    heroVideo.addEventListener('canplay', tryPlay, { once: true });
    var kick = function () { if (heroVideo.paused) tryPlay(); };
    ['touchstart', 'scroll', 'click'].forEach(function (ev) { window.addEventListener(ev, kick, { passive: true, once: true }); });
    document.addEventListener('visibilitychange', function () { if (!document.hidden) kick(); });
  }

  /* footer year */
  document.querySelectorAll('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });

  /* contact form: validates, then opens a pre-filled email to the team.
     To send straight from the site instead, set data-endpoint on the form
     (e.g. a Formspree or Netlify Forms URL) and it will POST there. */
  var form = document.querySelector('[data-contact-form]');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var ok = true;
      form.querySelectorAll('[required]').forEach(function (input) {
        var field = input.closest('.field');
        var valid = input.value.trim() !== '' && (input.type !== 'email' || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim()));
        field && field.classList.toggle('is-invalid', !valid);
        if (!valid && ok) { input.focus(); ok = false; }
      });
      if (!ok) return;

      var data = new FormData(form);
      var services = data.getAll('service').join(', ') || 'Not specified';
      var endpoint = form.getAttribute('data-endpoint');
      if (endpoint) {
        var btn = form.querySelector('[type="submit"]');
        var label = btn ? btn.innerHTML : '';
        if (btn) { btn.disabled = true; btn.innerHTML = 'Sending…'; }
        form.classList.remove('is-sent', 'is-error');
        fetch(endpoint, { method: 'POST', body: data, headers: { Accept: 'application/json' } })
          .then(function (r) { if (!r.ok) throw new Error(); form.classList.add('is-sent'); form.reset(); })
          .catch(function () { form.classList.add('is-error'); })
          .then(function () { if (btn) { btn.disabled = false; btn.innerHTML = label; } });
        return;
      }
      var body = [
        'Name: ' + data.get('name'),
        'Email: ' + data.get('email'),
        'Company: ' + (data.get('company') || ''),
        'Interested in: ' + services,
        '',
        data.get('message')
      ].join('\n');
      window.location.href = 'mailto:contact@wearebecca.com?subject=' +
        encodeURIComponent('New enquiry from ' + data.get('name')) + '&body=' + encodeURIComponent(body);
      form.classList.add('is-sent');
    });
    form.querySelectorAll('input, textarea').forEach(function (el) {
      el.addEventListener('input', function () { var f = el.closest('.field'); f && f.classList.remove('is-invalid'); });
    });
  }
})();
