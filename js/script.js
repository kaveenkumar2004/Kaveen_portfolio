/* =========================================================
   KAVEENKUMAR I — PORTFOLIO SCRIPT
   Handles: loader, theme toggle, nav, typing animation,
   scroll reveal, animated counters/skill bars, back-to-top,
   contact form (client-side demo only).
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Footer year ---------- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Loading screen ---------- */
  const loader = document.getElementById('loader');
  const loaderText = document.getElementById('loaderText');
  const bootLines = ['initializing portfolio', 'loading profile: kaveenkumar_i', 'ready.'];
  let bootIndex = 0, bootChar = 0;

  function typeBoot() {
    if (!loaderText) return hideLoader();
    if (bootIndex >= bootLines.length) return hideLoader();
    const line = bootLines[bootIndex];
    if (bootChar <= line.length) {
      loaderText.textContent = line.slice(0, bootChar);
      bootChar++;
      setTimeout(typeBoot, 22);
    } else {
      bootIndex++;
      bootChar = 0;
      setTimeout(typeBoot, 220);
    }
  }
  function hideLoader() {
    if (loader) loader.classList.add('is-hidden');
    setTimeout(() => loader && loader.remove(), 600);
  }
  typeBoot();
  // Safety net in case fonts/assets delay things
  setTimeout(hideLoader, 3000);

  /* ---------- Theme toggle (dark default, persists for session only) ---------- */
  const themeToggle = document.getElementById('themeToggle');
  const root = document.documentElement;
  let currentTheme = 'dark';
  try {
    const saved = sessionStorage.getItem('kaveen-theme');
    if (saved) currentTheme = saved;
  } catch (e) { /* storage unavailable, default to dark */ }
  if (currentTheme === 'light') root.setAttribute('data-theme', 'light');

  themeToggle && themeToggle.addEventListener('click', () => {
    const isLight = root.getAttribute('data-theme') === 'light';
    if (isLight) {
      root.removeAttribute('data-theme');
      currentTheme = 'dark';
    } else {
      root.setAttribute('data-theme', 'light');
      currentTheme = 'light';
    }
    try { sessionStorage.setItem('kaveen-theme', currentTheme); } catch (e) {}
  });

  /* ---------- Sticky nav + scroll progress ---------- */
  const nav = document.getElementById('nav');
  const scrollProgress = document.getElementById('scrollProgress');
  const backToTop = document.getElementById('backToTop');
  const sections = Array.from(document.querySelectorAll('main section[id]'));
  const navLinkMap = {};

  document.querySelectorAll('.nav__link').forEach(link => {
    const href = link.getAttribute('href');
    if (href && href.startsWith('#')) navLinkMap[href.slice(1)] = link;
  });

  function updateActiveNavLink() {
    if (!sections.length) return;
    let current = sections[0].id;
    const scrollPos = window.scrollY + 140;
    sections.forEach(sec => {
      if (sec.offsetTop <= scrollPos) current = sec.id;
    });
    Object.values(navLinkMap).forEach(link => link.classList.remove('active'));
    if (navLinkMap[current]) navLinkMap[current].classList.add('active');
  }

  function onScroll() {
    const scrollY = window.scrollY;
    nav && nav.classList.toggle('is-scrolled', scrollY > 30);
    backToTop && backToTop.classList.toggle('is-visible', scrollY > 500);

    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollY / docHeight) * 100 : 0;
    if (scrollProgress) scrollProgress.style.width = pct + '%';

    updateActiveNavLink();
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  backToTop && backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ---------- Mobile nav toggle ---------- */
  const navBurger = document.getElementById('navBurger');
  const navLinksEl = document.getElementById('navLinks');
  navBurger && navBurger.addEventListener('click', () => {
    const open = navLinksEl.classList.toggle('is-open');
    navBurger.classList.toggle('is-open', open);
    navBurger.setAttribute('aria-expanded', open);
  });
  document.querySelectorAll('.nav__link').forEach(link => {
    link.addEventListener('click', () => {
      navLinksEl && navLinksEl.classList.remove('is-open');
      navBurger && navBurger.classList.remove('is-open');
    });
  });

  /* ---------- Typing animation for role ---------- */
  const typedEl = document.getElementById('typedRole');
  const roles = [
    'Java Applications', 'Spring Boot APIs', 'Full-Stack Web Apps', 'Agri-Tech Solutions'
  ];
  let roleIndex = 0, charIndex = 0, deleting = false;

  function typeLoop() {
    if (!typedEl) return;
    const current = roles[roleIndex];
    if (!deleting) {
      charIndex++;
      typedEl.textContent = current.slice(0, charIndex);
      if (charIndex === current.length) {
        deleting = true;
        setTimeout(typeLoop, 1400);
        return;
      }
    } else {
      charIndex--;
      typedEl.textContent = current.slice(0, charIndex);
      if (charIndex === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
      }
    }
    setTimeout(typeLoop, deleting ? 40 : 80);
  }
  typeLoop();

  /* ---------- Scroll reveal ---------- */
  const revealEls = document.querySelectorAll('[data-reveal]');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  revealEls.forEach(el => revealObserver.observe(el));

  /* ---------- Animated skill bars ---------- */
  const skillBars = document.querySelectorAll('.skill-bar__fill');
  const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        el.style.width = el.getAttribute('data-width') + '%';
        skillObserver.unobserve(el);
      }
    });
  }, { threshold: 0.4 });
  skillBars.forEach(el => skillObserver.observe(el));

  /* ---------- Animated counters ---------- */
  const counters = document.querySelectorAll('.stat-card__num');
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseInt(el.getAttribute('data-count'), 10) || 0;
      const duration = 1200;
      const start = performance.now();
      function step(now) {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.round(eased * target);
        if (progress < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
      counterObserver.unobserve(el);
    });
  }, { threshold: 0.5 });
  counters.forEach(el => counterObserver.observe(el));

  /* ---------- Contact form (client-side demo) ---------- */
  const form = document.getElementById('contactForm');
  const formNote = document.getElementById('formNote');
  form && form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    if (formNote) {
      formNote.textContent = `Thanks${name ? ', ' + name : ''}! This form is a demo — please email me directly at kaveenkumar2612@gmail.com and I'll get back to you.`;
    }
    form.reset();
  });

});
