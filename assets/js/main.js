// Minimal JS: mobile nav toggle, active link, theme toggle, year

(function () {
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  // Mobile nav toggle
  const navToggle = $(".nav-toggle");
  const siteNav = $("#site-nav");
  if (navToggle && siteNav) {
    navToggle.addEventListener("click", () => {
      const open = siteNav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(open));
    });
  }

  // Highlight active nav link based on current page
  const page = document.body.getAttribute("data-page");
  if (page) {
    $$(".site-nav a").forEach((a) => {
      const href = a.getAttribute("href") || "";
      const name = href.replace(".html", "").replace("index", "home");
      if (name === page) a.setAttribute("aria-current", "page");
    });
  }

  // Footer year
  const y = new Date().getFullYear();
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(y);
})();

// Simple horizontal slider for LinkedIn posts
(function () {
  const sliders = document.querySelectorAll('[data-slider]');
  sliders.forEach((slider) => {
    const viewport = slider.querySelector('.slider-viewport');
    const prev = slider.querySelector('.slider-btn.prev');
    const next = slider.querySelector('.slider-btn.next');
    if (!viewport || !prev || !next) return;

    const slides = Array.from(slider.querySelectorAll('.post-card'));
    const dotsWrap = slider.querySelector('.slider-dots');
    let index = 0;

    const goTo = (i, smooth = true) => {
      if (!slides.length) return;
      index = (i + slides.length) % slides.length;
      viewport.scrollTo({ left: index * viewport.clientWidth, behavior: smooth ? 'smooth' : 'auto' });
      if (dotsWrap) {
        dotsWrap.querySelectorAll('.slider-dot').forEach((d, di) => d.setAttribute('aria-current', String(di === index)));
      }
    };

    const scrollByPage = (dir) => goTo(index + (dir > 0 ? 1 : -1));

    prev.addEventListener('click', () => scrollByPage(-1));
    next.addEventListener('click', () => scrollByPage(1));

    // Keyboard navigation
    viewport.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') { e.preventDefault(); scrollByPage(1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); scrollByPage(-1); }
    });

    // Autoplay every 2s unless user prefers reduced motion
    const prefersReduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let timer = null;
    const start = () => {
      if (prefersReduce) return;
      stop();
      timer = setInterval(() => goTo(index + 1), 3000);
    };
    const stop = () => { if (timer) { clearInterval(timer); timer = null; } };

    // Restart autoplay on user interaction
    [prev, next, viewport].forEach(el => el.addEventListener('pointerdown', start));
    viewport.addEventListener('focus', start);
    viewport.addEventListener('blur', start);

    // Keep slide aligned on resize
    window.addEventListener('resize', () => goTo(index, false));

    // Dots
    if (dotsWrap) {
      dotsWrap.innerHTML = '';
      slides.forEach((_, i) => {
        const dot = document.createElement('button');
        dot.className = 'slider-dot';
        dot.type = 'button';
        dot.setAttribute('aria-label', `Go to slide ${i + 1}`);
        dot.addEventListener('click', () => { goTo(i); start(); });
        dotsWrap.appendChild(dot);
      });
    }

    // Initialize
    goTo(0, false);
    start();
  });
})();
