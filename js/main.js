document.addEventListener('DOMContentLoaded', function () {

  /* ===== Navbar scroll effect ===== */
  var navbar = document.getElementById('navbar');
  function updateNavbar() {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }
  window.addEventListener('scroll', updateNavbar, { passive: true });
  updateNavbar();

  /* ===== Mobile menu toggle ===== */
  var navToggle = document.getElementById('navToggle');
  var navLinks = document.getElementById('navLinks');

  navToggle.addEventListener('click', function () {
    var isOpen = navLinks.classList.toggle('open');
    navToggle.classList.toggle('active');
    navToggle.setAttribute('aria-expanded', isOpen);
  });

  navLinks.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      navLinks.classList.remove('open');
      navToggle.classList.remove('active');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });

  /* ===== WhatsApp float show/hide ===== */
  var whatsappFloat = document.getElementById('whatsappFloat');
  function updateWhatsApp() {
    if (window.scrollY > 400) {
      whatsappFloat.classList.remove('hidden');
    } else {
      whatsappFloat.classList.add('hidden');
    }
  }
  window.addEventListener('scroll', updateWhatsApp, { passive: true });
  updateWhatsApp();

  /* ===== Back to top ===== */
  var backToTop = document.getElementById('backToTop');
  function updateBackToTop() {
    if (window.scrollY > 600) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }
  }
  window.addEventListener('scroll', updateBackToTop, { passive: true });
  updateBackToTop();

  backToTop.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ===== High contrast toggle ===== */
  var contrastToggle = document.getElementById('contrastToggle');
  var hcKey = 'turbopro-hc';
  if (localStorage.getItem(hcKey) === 'on') {
    document.body.classList.add('high-contrast');
    contrastToggle.classList.add('active');
  }

  contrastToggle.addEventListener('click', function () {
    var isActive = document.body.classList.toggle('high-contrast');
    contrastToggle.classList.toggle('active', isActive);
    localStorage.setItem(hcKey, isActive ? 'on' : 'off');
  });

  /* ===== Cookie consent ===== */
  var cookieBanner = document.getElementById('cookieBanner');
  var cookieKey = 'turbopro-cookies';
  if (!localStorage.getItem(cookieKey)) {
    setTimeout(function () {
      cookieBanner.classList.add('visible');
    }, 1500);
  }

  document.getElementById('cookieAccept').addEventListener('click', function () {
    localStorage.setItem(cookieKey, 'accepted');
    cookieBanner.classList.remove('visible');
  });

  document.getElementById('cookieReject').addEventListener('click', function () {
    localStorage.setItem(cookieKey, 'rejected');
    cookieBanner.classList.remove('visible');
  });

  /* ===== Promo carousel ===== */
  var promoTrack = document.getElementById('promosTrack');
  var promoDots = document.querySelectorAll('.promo-dot');
  var promoSlides = promoTrack.querySelectorAll('.promo-slide');
  var promoCount = promoSlides.length;
  var promoIndex = 0;
  var promoTimer = null;

  function goToPromo(i) {
    promoIndex = ((i % promoCount) + promoCount) % promoCount;
    promoTrack.style.transform = 'translateX(-' + (promoIndex * 100) + '%)';
    promoDots.forEach(function (d, idx) {
      d.classList.toggle('active', idx === promoIndex);
      d.setAttribute('aria-label', 'Ver promocion ' + (idx + 1));
    });
    promoSlides.forEach(function (s, idx) {
      s.classList.toggle('active', idx === promoIndex);
      s.setAttribute('aria-hidden', idx !== promoIndex);
    });
  }

  promoDots.forEach(function (dot) {
    dot.addEventListener('click', function () {
      goToPromo(parseInt(dot.dataset.index, 10));
      resetPromoTimer();
    });
  });

  function nextPromo() {
    goToPromo(promoIndex + 1);
  }

  function resetPromoTimer() {
    clearInterval(promoTimer);
    promoTimer = setInterval(nextPromo, 5000);
  }

  resetPromoTimer();

  var promoSection = document.getElementById('promos');
  promoSection.addEventListener('mouseenter', function () { clearInterval(promoTimer); });
  promoSection.addEventListener('mouseleave', resetPromoTimer);

  promoSection.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight') { nextPromo(); resetPromoTimer(); }
    if (e.key === 'ArrowLeft') { goToPromo(promoIndex - 1); resetPromoTimer(); }
  });

  /* ===== Comparison slider (before/after) ===== */
  var slider = document.getElementById('comparisonSlider');
  var handle = document.getElementById('comparisonHandle');
  var afterLayer = slider.querySelector('.comparison-after');
  var dragging = false;

  function setPosition(percent) {
    percent = Math.max(0, Math.min(100, percent));
    handle.style.left = percent + '%';
    afterLayer.style.clipPath = 'inset(0 ' + (100 - percent) + '% 0 0)';
    handle.setAttribute('aria-valuenow', Math.round(percent));
  }

  function getPercent(clientX) {
    var rect = slider.getBoundingClientRect();
    return ((clientX - rect.left) / rect.width) * 100;
  }

  handle.addEventListener('mousedown', function (e) {
    e.preventDefault();
    dragging = true;
  });

  handle.addEventListener('touchstart', function () {
    dragging = true;
  }, { passive: true });

  window.addEventListener('mousemove', function (e) {
    if (dragging) setPosition(getPercent(e.clientX));
  });

  window.addEventListener('touchmove', function (e) {
    if (dragging) setPosition(getPercent(e.touches[0].clientX));
  }, { passive: true });

  window.addEventListener('mouseup', function () { dragging = false; });
  window.addEventListener('touchend', function () { dragging = false; });

  handle.addEventListener('keydown', function (e) {
    var val = parseInt(handle.getAttribute('aria-valuenow'), 10) || 50;
    if (e.key === 'ArrowRight') { setPosition(val + 2); e.preventDefault(); }
    if (e.key === 'ArrowLeft') { setPosition(val - 2); e.preventDefault(); }
  });

  setPosition(50);

  /* ===== Lazy-load Google Maps iframe ===== */
  var mapIframe = document.querySelector('.map-container iframe[data-src]');
  if (mapIframe) {
    var mapObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          mapIframe.src = mapIframe.dataset.src;
          mapObserver.unobserve(mapIframe);
        }
      });
    }, { rootMargin: '200px' });
    mapObserver.observe(mapIframe);
  }

  /* ===== Contact form -> WhatsApp ===== */
  var contactForm = document.getElementById('contactForm');
  contactForm.addEventListener('submit', function (e) {
    e.preventDefault();

    var name = document.getElementById('name').value.trim();
    var phone = document.getElementById('phone').value.trim();
    var email = document.getElementById('email').value.trim();
    var vehicle = document.getElementById('vehicle').value;
    var service = document.getElementById('service').value;
    var message = document.getElementById('message').value.trim();

    if (!name || !phone) {
      alert('Por favor complete su nombre y telefono.');
      return;
    }

    var vehicleLabels = {
      camioneta: 'Camioneta diesel',
      camion: 'Camion de carga',
      autobus: 'Autobus / Camioneta de pasajeros',
      maquinaria: 'Maquinaria pesada',
      particular: 'Vehiculo particular',
      flota: 'Flota (multiples vehiculos)',
      otro: 'Otro'
    };

    var serviceLabels = {
      diagnostico: 'Diagnostico',
      limpieza: 'Limpieza ultrasonica',
      calibracion: 'Calibracion',
      reparacion: 'Reparacion completa',
      paquete: 'Paquete completo (todos los servicios)',
      flota: 'Servicio para flota'
    };

    var lines = [];
    lines.push('*Solicitud de servicio - TurboPro Diesel*');
    lines.push('');
    lines.push('*Nombre:* ' + name);
    lines.push('*Telefono:* ' + phone);
    if (email) lines.push('*Email:* ' + email);
    if (vehicle) lines.push('*Vehiculo:* ' + (vehicleLabels[vehicle] || vehicle));
    if (service) lines.push('*Servicio:* ' + (serviceLabels[service] || service));
    if (message) lines.push('*Mensaje:* ' + message);

    var text = encodeURIComponent(lines.join('\n'));
    window.open('https://wa.me/50236181053?text=' + text, '_blank');
  });

  /* ===== Scroll reveal animation ===== */
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var revealElements = document.querySelectorAll(
      '.service-card, .stat-card, .testimonial-card, .blog-card, ' +
      '.eco-card, .fleet-stat-card, .process-step, .brand-item, ' +
      '.badge-pill, .about-card, .comparison-stat'
    );

    revealElements.forEach(function (el) {
      el.style.opacity = '0';
      el.style.transform = 'translateY(20px)';
      el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    });

    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    revealElements.forEach(function (el) {
      revealObserver.observe(el);
    });
  }

});
