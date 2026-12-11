(() => {
  'use strict';

  const root = document.documentElement;
  const header = document.querySelector('.site-header');
  const menuToggle = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');
  const themeToggle = document.querySelector('.theme-toggle');
  const topButton = document.querySelector('.back-to-top');
  const sections = [...document.querySelectorAll('main section[id]')];
  const links = [...document.querySelectorAll('.nav-links > a')];

  // Restore an explicit theme choice while respecting the system preference by default.
  const savedTheme = localStorage.getItem('portfolio-theme');
  const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
  const setTheme = (theme) => {
    root.dataset.theme = theme;
    themeToggle.setAttribute('aria-label', theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
    themeToggle.title = theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme';
    document.querySelector('meta[name="theme-color"]').content = theme === 'dark' ? '#080b16' : '#f6f8fc';
  };
  setTheme(savedTheme || (prefersLight ? 'light' : 'dark'));
  themeToggle.addEventListener('click', () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    localStorage.setItem('portfolio-theme', next);
  });

  menuToggle.addEventListener('click', () => {
    const open = menuToggle.getAttribute('aria-expanded') !== 'true';
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
    navLinks.classList.toggle('open', open);
  });
  links.forEach((link) => link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open navigation menu');
  }));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && navLinks.classList.contains('open')) {
      navLinks.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.focus();
    }
  });

  const updateScrollUI = () => {
    const y = window.scrollY;
    header.classList.toggle('scrolled', y > 12);
    topButton.classList.toggle('visible', y > 520);
    let current = '';
    sections.forEach((section) => {
      if (section.getBoundingClientRect().top <= 140) current = section.id;
    });
    links.forEach((link) => {
      const active = link.getAttribute('href') === `#${current}`;
      if (active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
      link.classList.toggle('active', active);
    });
  };
  window.addEventListener('scroll', updateScrollUI, { passive: true });
  updateScrollUI();
  topButton.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });
    revealItems.forEach((item) => observer.observe(item));
  } else revealItems.forEach((item) => item.classList.add('is-visible'));

  const titleNode = document.querySelector('.typing-text');
  const titles = ['AI & Data Science Graduate', 'Aspiring Data Analyst', 'Python Developer'];
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduceMotion) {
    let titleIndex = 0;
    let charIndex = titles[0].length;
    let deleting = true;
    const type = () => {
      const title = titles[titleIndex];
      charIndex += deleting ? -1 : 1;
      titleNode.textContent = title.slice(0, charIndex);
      if (charIndex <= 0) {
        deleting = false;
        titleIndex = (titleIndex + 1) % titles.length;
        window.setTimeout(type, 360);
      } else if (charIndex >= titles[titleIndex].length) {
        deleting = true;
        window.setTimeout(type, 1800);
      } else window.setTimeout(type, deleting ? 40 : 75);
    };
    window.setTimeout(type, 2100);
  }

  // Browser-side validation only: there is no server or email service attached.
  const form = document.querySelector('#contact-form');
  const formNote = document.querySelector('#form-note');
  const validators = {
    name: (value) => value.trim().length >= 2 ? '' : 'Please enter at least 2 characters.',
    email: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim()) ? '' : 'Please enter a valid email address.',
    subject: (value) => value.trim().length >= 3 ? '' : 'Please enter a subject (at least 3 characters).',
    message: (value) => value.trim().length >= 10 ? '' : 'Please enter at least 10 characters.'
  };
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    let valid = true;
    Object.entries(validators).forEach(([name, validate]) => {
      const field = form.elements.namedItem(name);
      const error = validate(field.value);
      const errorNode = document.querySelector(`#${name}-error`);
      field.setAttribute('aria-invalid', String(Boolean(error)));
      errorNode.textContent = error;
      if (error) valid = false;
    });
    formNote.className = `form-note ${valid ? 'success' : 'error'}`;
    formNote.textContent = valid
      ? 'Your details look complete. This demo does not send or store the message; please use the email link to get in touch.'
      : 'Please review the highlighted fields and try again.';
    if (!valid) form.querySelector('[aria-invalid="true"]').focus();
  });
  Object.keys(validators).forEach((name) => {
    form.elements.namedItem(name).addEventListener('input', (event) => {
      if (event.target.getAttribute('aria-invalid') === 'true') {
        const error = validators[name](event.target.value);
        event.target.setAttribute('aria-invalid', String(Boolean(error)));
        document.querySelector(`#${name}-error`).textContent = error;
      }
    });
  });

  document.querySelector('#year').textContent = new Date().getFullYear();
})();
