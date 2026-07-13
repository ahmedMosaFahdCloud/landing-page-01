/**
 * coffee-animations.js
 * GSAP scroll animations, floating coffee beans, parallax
 */

'use strict';

const BenBrazilAnimations = (() => {

  // ─── Floating Coffee Beans ─────────────────────────────────────────────────
  function initBeans() {
    const beans = document.querySelectorAll('.bean');
    if (!beans.length) return;

    let mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 };

    window.addEventListener('mousemove', e => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    }, { passive: true });

    beans.forEach((bean, i) => {
      bean.dataset.angle    = Math.random() * 360;
      bean.dataset.rx       = 0;
      bean.dataset.ry       = 0;
    });

    function tick() {
      const time = Date.now() * 0.001;

      beans.forEach((bean, i) => {
        const rect = bean.getBoundingClientRect();
        const bx   = rect.left + rect.width  / 2;
        const by   = rect.top  + rect.height / 2;
        const dx   = mouse.x - bx;
        const dy   = mouse.y - by;
        const dist = Math.hypot(dx, dy);

        let trx = 0, tryVal = 0;
        if (dist < 180 && dist > 0) {
          const f = (180 - dist) / 180;
          trx    = (dx / dist) * f * -45;
          tryVal = (dy / dist) * f * -45;
        }

        let rx    = parseFloat(bean.dataset.rx)    || 0;
        let ry    = parseFloat(bean.dataset.ry)    || 0;
        let angle = parseFloat(bean.dataset.angle) || 0;

        rx    += (trx    - rx)  * 0.08;
        ry    += (tryVal - ry)  * 0.08;
        angle += 0.35 + i * 0.05;

        bean.dataset.rx    = rx;
        bean.dataset.ry    = ry;
        bean.dataset.angle = angle;

        const dur   = [6, 8, 7, 9, 5.5, 7.5, 10, 6.5, 8.5, 11][i % 10];
        const phase = (time + i * 0.9) * (Math.PI * 2 / dur);
        const fY    = Math.sin(phase) * 14;
        const fA    = Math.cos(phase) * 10;

        bean.style.transform = `translate(${rx}px, ${ry + fY}px) rotate(${angle + fA}deg)`;
      });

      requestAnimationFrame(tick);
    }

    tick();
  }

  // ─── GSAP Scroll Reveal ────────────────────────────────────────────────────
  function initScrollReveal() {
    if (!window.gsap) return;

    const elements = document.querySelectorAll(
      '.glass-card, .roast-card, .plan-card, .origin-card-wrap, .section-title, .section-desc, .script-label'
    );

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const delay = parseFloat(el.dataset.delay || '0');

        gsap.fromTo(el,
          { opacity: 0, y: 36 },
          {
            opacity: 1,
            y: 0,
            duration: 0.75,
            delay,
            ease: 'power3.out',
          }
        );

        el.style.visibility = 'visible';
        observer.unobserve(el);
      });
    }, { threshold: 0.1 });

    elements.forEach((el, i) => {
      el.style.opacity    = '0';
      el.style.visibility = 'hidden';
      el.dataset.delay    = String((i % 4) * 0.1);
      observer.observe(el);
    });

    // Stagger grid children
    document.querySelectorAll('.cards-grid, .plans-grid, .roasting-levels').forEach(grid => {
      const children = Array.from(grid.children);
      const gridObs  = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          children.forEach((child, i) => {
            gsap.fromTo(child,
              { opacity: 0, y: 40 },
              { opacity: 1, y: 0, duration: 0.65, delay: i * 0.12, ease: 'power2.out' }
            );
          });
          gridObs.unobserve(entry.target);
        });
      }, { threshold: 0.05 });
      gridObs.observe(grid);
    });
  }

  // ─── Hero Parallax ────────────────────────────────────────────────────────
  function initParallax() {
    const hero = document.querySelector('.hero-slider-section');
    if (!hero || !window.gsap) return;

    window.addEventListener('scroll', () => {
      const scrolled = window.scrollY;
      if (scrolled > window.innerHeight) return;
      const bg = hero.querySelectorAll('.hero-slide.active .hero-slide-bg');
      bg.forEach(el => {
        el.style.transform = `scale(1.08) translateY(${scrolled * 0.15}px)`;
      });
    }, { passive: true });
  }

  // ─── Number Counter animation ─────────────────────────────────────────────
  function initCounters() {
    const counters = document.querySelectorAll('[data-count]');
    if (!counters.length) return;

    const obs = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el     = entry.target;
        const target = parseInt(el.dataset.count);
        const isAr   = document.documentElement.lang === 'ar';
        let current  = 0;
        const step   = Math.ceil(target / 60);
        const timer  = setInterval(() => {
          current = Math.min(current + step, target);
          el.textContent = isAr
            ? current.toLocaleString('ar-SA')
            : current.toLocaleString('en-US');
          if (current >= target) clearInterval(timer);
        }, 25);
        obs.unobserve(el);
      });
    }, { threshold: 0.5 });

    counters.forEach(c => obs.observe(c));
  }

  // ─── Smooth active nav highlight ──────────────────────────────────────────
  function initActiveNav() {
    const sections    = document.querySelectorAll('section[id]');
    const navLinks    = document.querySelectorAll('.nav-link, .mobile-nav-link');

    const obs = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const id = entry.target.id;
        navLinks.forEach(a => {
          a.classList.toggle('active', a.getAttribute('href') === `#${id}`);
        });
      });
    }, { rootMargin: '-25% 0px -50% 0px', threshold: 0 });

    sections.forEach(s => obs.observe(s));
  }

  // ─── Public ────────────────────────────────────────────────────────────────
  return { initBeans, initScrollReveal, initParallax, initCounters, initActiveNav };

})();
