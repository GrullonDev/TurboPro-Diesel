(() => {
  const navbar = document.getElementById('navbar');
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  const whatsappFloat = document.getElementById('whatsappFloat');
  const contactForm = document.getElementById('contactForm');

  // Scroll shadow on navbar
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 10);
  }, { passive: true });

  // Mobile menu toggle
  navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navLinks.classList.toggle('open');
  });

  // Close mobile menu on link click
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navToggle.classList.remove('active');
      navLinks.classList.remove('open');
    });
  });

  // WhatsApp button show/hide based on scroll
  let lastScroll = 0;
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    if (scrollY > 400) {
      whatsappFloat.classList.remove('hidden');
    } else {
      whatsappFloat.classList.add('hidden');
    }
    lastScroll = scrollY;
  }, { passive: true });

  // Initially hide WhatsApp button
  if (window.scrollY <= 400) {
    whatsappFloat.classList.add('hidden');
  }

  // Contact form submission
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = contactForm.querySelector('#name').value;
      const phone = contactForm.querySelector('#phone').value;
      const vehicle = contactForm.querySelector('#vehicle').value;
      const service = contactForm.querySelector('#service').value;
      const message = contactForm.querySelector('#message').value;

      const text = `Hola, soy ${name}.%0A` +
        `Telefono: ${phone}%0A` +
        `Vehiculo: ${vehicle || 'No especificado'}%0A` +
        `Servicio: ${service || 'No especificado'}%0A` +
        `Mensaje: ${message || 'Sin mensaje adicional'}`;

      window.open(`https://wa.me/50200000000?text=${text}`, '_blank');
    });
  }

  // Animate elements on scroll
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  const animatableSelectors = [
    '.service-card',
    '.stat-card',
    '.badge-pill',
    '.brand-item',
    '.vehicle-tag',
    '.process-step',
    '.eco-card',
    '.testimonial-card',
    '.blog-card',
    '.about-card',
    '.about-highlight',
    '.fleet-stat-card',
    '.contact-item',
    '.fleet-features li'
  ];

  document.querySelectorAll(animatableSelectors.join(', ')).forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    observer.observe(el);
  });

  // Stagger animation delays per group
  const staggerGroups = {
    '.services-grid .service-card': 0.1,
    '.stats-grid .stat-card': 0.1,
    '.badges .badge-pill': 0.07,
    '.brands-grid .brand-item': 0.05,
    '.vehicle-tags .vehicle-tag': 0.04,
    '.process-steps .process-step': 0.15,
    '.eco-grid .eco-card': 0.1,
    '.testimonials-grid .testimonial-card': 0.1,
    '.blog-grid .blog-card': 0.1,
    '.about-highlights .about-highlight': 0.12,
    '.fleet-stats .fleet-stat-card': 0.1,
    '.contact-info .contact-item': 0.08,
    '.fleet-features li': 0.08
  };

  Object.entries(staggerGroups).forEach(([selector, delay]) => {
    document.querySelectorAll(selector).forEach((el, i) => {
      el.style.transitionDelay = `${i * delay}s`;
    });
  });

  // CSS class to reveal
  const style = document.createElement('style');
  style.textContent = '.visible { opacity: 1 !important; transform: translateY(0) !important; }';
  document.head.appendChild(style);

  // Smooth scroll for anchor links (fallback for older browsers)
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const navHeight = navbar.offsetHeight;
        const top = target.getBoundingClientRect().top + window.scrollY - navHeight;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });
})();
