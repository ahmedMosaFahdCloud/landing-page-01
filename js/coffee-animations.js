/**
 * coffee-animations.js
 * Floating coffee beans and leaves with cursor repulsion, GSAP scroll-reveal.
 */

'use strict';

const BenBrazilAnimations = (() => {

  let mouse = { x: 0, y: 0, px: 0, py: 0 };
  let smooth = { x: 0, y: 0 };

  function initBeans() {
    const beans = document.querySelectorAll('.bean');
    const leaves = document.querySelectorAll('.leaf');
    const allParticles = [...beans, ...leaves];
    if (!allParticles.length) return;

    window.addEventListener('mousemove', e => {
      mouse.x  = e.clientX / window.innerWidth  - 0.5;
      mouse.y  = e.clientY / window.innerHeight - 0.5;
      mouse.px = e.clientX;
      mouse.py = e.clientY;
    }, { passive: true });

    allParticles.forEach((p, i) => {
      p.dataset.angle = Math.random() * 360;
      p.dataset.baseX = 0;
      p.dataset.baseY = 0;
      p.dataset.rx    = 0;
      p.dataset.ry    = 0;
    });

    function tick() {
      const time = Date.now() * 0.001;
      smooth.x += (mouse.x - smooth.x) * 0.05;
      smooth.y += (mouse.y - smooth.y) * 0.05;

      allParticles.forEach((p, i) => {
        const rect = p.getBoundingClientRect();
        const bx   = rect.left + rect.width  / 2;
        const by   = rect.top  + rect.height / 2;
        const dx   = mouse.px - bx;
        const dy   = mouse.py - by;
        const dist = Math.hypot(dx, dy);

        let trx = 0, try_ = 0;
        if (dist < 180 && dist > 0) {
          const f = (180 - dist) / 180;
          trx  = (dx / dist) * f * -40;
          try_ = (dy / dist) * f * -40;
        }

        let rx    = parseFloat(p.dataset.rx)    || 0;
        let ry    = parseFloat(p.dataset.ry)    || 0;
        let angle = parseFloat(p.dataset.angle) || 0;
        let baseX = parseFloat(p.dataset.baseX) || 0;
        let baseY = parseFloat(p.dataset.baseY) || 0;

        rx    += (trx  - rx)  * 0.08;
        ry    += (try_ - ry)  * 0.08;
        angle += 0.3;

        p.dataset.rx    = rx;
        p.dataset.ry    = ry;
        p.dataset.angle = angle;

        const dur    = [6, 8, 7, 9, 5.5, 7.5, 10, 6.5, 8.5, 11][i % 10];
        const phase  = (time + i * 0.8) * (Math.PI * 2 / dur);
        const floatY = Math.sin(phase) * 12;
        const floatA = Math.cos(phase) * 6;

        p.style.transform = `translate(${rx + baseX}px, ${ry + baseY + floatY}px) rotate(${angle + floatA}deg)`;
      });

      requestAnimationFrame(tick);
    }
    tick();
  }

  function initScrollReveal() {
    if (!window.gsap) return;

    const items = document.querySelectorAll(
      '.glass-card, .roast-card, .plan-card, .origin-card-wrap, .section-title, .section-desc, .script-tag'
    );

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const delay = parseFloat(el.dataset.delay || '0');

        gsap.fromTo(el,
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.6, delay, ease: 'power2.out' }
        );
        el.style.visibility = 'visible';
        observer.unobserve(el);
      });
    }, { threshold: 0.1 });

    items.forEach((el, i) => {
      el.style.opacity = '0';
      el.style.visibility = 'hidden';
      el.dataset.delay = String((i % 3) * 0.1);
      observer.observe(el);
    });
  }

  function initCounters() {
    const counters = document.querySelectorAll('[data-count]');
    if (!counters.length) return;

    const obs = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = parseInt(el.dataset.count);
        const isAr = document.documentElement.lang === 'ar';
        let current = 0;
        const step = Math.ceil(target / 50);
        
        const timer = setInterval(() => {
          current = Math.min(current + step, target);
          el.textContent = isAr ? current.toLocaleString('ar-SA') : current.toLocaleString('en-US');
          if (current >= target) clearInterval(timer);
        }, 30);
        
        obs.unobserve(el);
      });
    }, { threshold: 0.2 });

    counters.forEach(c => obs.observe(c));
  }

  return { initBeans, initScrollReveal, initCounters };

})();
