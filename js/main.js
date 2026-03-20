/* ============================================================
   MadeByTali — Main JavaScript
   ============================================================ */

'use strict';

/* ── NAV: scroll shadow + active link + hamburger ── */
(function initNav() {
  const nav       = document.querySelector('.nav');
  const hamburger = document.querySelector('.nav__hamburger');
  const navLinks  = document.querySelector('.nav__links');

  // Shadow on scroll
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 40);
  }, { passive: true });

  // Hamburger toggle
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      hamburger.setAttribute('aria-expanded', isOpen);
    });

    // Close on outside click
    document.addEventListener('click', (e) => {
      if (!nav.contains(e.target)) navLinks.classList.remove('open');
    });
  }

  // Highlight active page link
  const currentPath = window.location.pathname.replace(/\/$/, '') || '/';
  document.querySelectorAll('.nav__links a').forEach(link => {
    const href = link.getAttribute('href').replace(/\/$/, '') || '/';
    if (href === currentPath) link.classList.add('active');
  });
})();


/* ── SCROLL REVEAL: fade-up elements ── */
(function initScrollReveal() {
  const targets = document.querySelectorAll('.fade-up');
  if (!targets.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  targets.forEach(el => observer.observe(el));
})();


/* ── HERO PARTICLES (home page only) ── */
(function initParticles() {
  const container = document.querySelector('.hero__particles');
  if (!container) return;

  const count = 10;
  for (let i = 0; i < count; i++) {
    const p = document.createElement('div');
    p.className = 'hero__particle';
    p.style.left             = `${Math.random() * 100}%`;
    p.style.top              = `${70 + Math.random() * 30}%`;
    p.style.animationDelay   = `${Math.random() * 6}s`;
    p.style.animationDuration = `${7 + Math.random() * 5}s`;
    container.appendChild(p);
  }
})();


/* ── CONTACT FORM ── */
(function initContactForm() {
  const forms = document.querySelectorAll('.contact-form');
  forms.forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const btn     = form.querySelector('[type="submit"]');
      const success = form.querySelector('.form-success');

      // Button loading state
      const origText = btn.textContent;
      btn.textContent = 'Sending…';
      btn.disabled = true;

      // Simulate async send (replace with real fetch in production)
      setTimeout(() => {
        btn.textContent = origText;
        btn.disabled = false;
        form.reset();
        if (success) {
          success.style.display = 'block';
          setTimeout(() => { success.style.display = 'none'; }, 5000);
        }
      }, 1200);
    });
  });
})();


/* ── PORTFOLIO FILTERS (portfolio page only) ── */
(function initPortfolioFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const cards      = document.querySelectorAll('.portfolio-card');

  if (!filterBtns.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Update active button
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;

      cards.forEach(card => {
        const tags = card.dataset.tags || '';
        const show = filter === 'all' || tags.includes(filter);

        card.style.transition = 'opacity .3s, transform .3s';
        if (show) {
          card.style.opacity   = '1';
          card.style.transform = 'scale(1)';
          card.style.pointerEvents = 'auto';
        } else {
          card.style.opacity   = '0';
          card.style.transform = 'scale(.97)';
          card.style.pointerEvents = 'none';
        }
      });
    });
  });
})();


/* ── SMOOTH SCROLL for anchor links ── */
(function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      // Close mobile nav if open
      document.querySelector('.nav__links')?.classList.remove('open');
    });
  });
})();


/* ── YEAR in footer ── */
(function setYear() {
  document.querySelectorAll('.js-year').forEach(el => {
    el.textContent = new Date().getFullYear();
  });
})();
