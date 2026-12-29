document.addEventListener('DOMContentLoaded', () => {
  const header = document.querySelector('.site-header') || document.querySelector('header');
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.header-nav') || document.querySelector('nav');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Header appearance on scroll
  const updateHeader = () => {
    if (!header) return;
    header.classList.toggle('scrolled', window.scrollY > 30);
  };

  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });

  // Mobile navigation
  if (menuButton && nav) {
    menuButton.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('open');
      nav.classList.toggle('active', isOpen);
      menuButton.setAttribute('aria-expanded', String(isOpen));
    });

    nav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        nav.classList.remove('open', 'active');
        menuButton.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Scroll reveal
  const revealElements = document.querySelectorAll('.reveal, [data-reveal]');

  if ('IntersectionObserver' in window && !reduceMotion) {
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          currentObserver.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12,
      rootMargin: '0px 0px -35px 0px'
    });

    revealElements.forEach(element => observer.observe(element));
  } else {
    revealElements.forEach(element => element.classList.add('visible'));
  }

  // Smooth anchor navigation
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', event => {
      const targetId = link.getAttribute('href');
      if (!targetId || targetId === '#') return;

      const target = document.querySelector(targetId);
      if (!target) return;

      event.preventDefault();
      target.scrollIntoView({
        behavior: reduceMotion ? 'auto' : 'smooth',
        block: 'start'
      });
    });
  });

  // Interactive hero object
  const heroVisual = document.querySelector('.hero-visual');
  const heroCore = document.querySelector('.visual-core') || document.querySelector('.hero-orb');

  if (heroVisual && heroCore && !reduceMotion && window.matchMedia('(pointer: fine)').matches) {
    let frame = null;
    let pointerX = 0;
    let pointerY = 0;

    heroVisual.addEventListener('mousemove', event => {
      const rect = heroVisual.getBoundingClientRect();

      pointerX = (event.clientX - rect.left) / rect.width - 0.5;
      pointerY = (event.clientY - rect.top) / rect.height - 0.5;

      if (frame) cancelAnimationFrame(frame);

      frame = requestAnimationFrame(() => {
        heroCore.style.transform =
          `translate3d(${pointerX * 18}px, ${pointerY * 18}px, 0) rotateX(${-pointerY * 9}deg) rotateY(${pointerX * 9}deg)`;
      });
    });

    heroVisual.addEventListener('mouseleave', () => {
      if (frame) cancelAnimationFrame(frame);
      heroCore.style.transform = '';
    });
  }

  // Case card motion
  document.querySelectorAll('.case-card').forEach(card => {
    card.addEventListener('mouseenter', () => card.classList.add('hovered'));
    card.addEventListener('mouseleave', () => card.classList.remove('hovered'));
  });

  // Close mobile menu when clicking outside
  document.addEventListener('click', event => {
    if (!nav || !menuButton) return;

    const clickedInside = nav.contains(event.target) || menuButton.contains(event.target);

    if (!clickedInside) {
      nav.classList.remove('open', 'active');
      menuButton.setAttribute('aria-expanded', 'false');
    }
  });
});
