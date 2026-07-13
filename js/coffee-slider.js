/**
 * coffee-slider.js
 * Hero slider, Products slider, Testimonials slider
 * Pure CSS Scroll Snap + vanilla JS — no external dep beyond GSAP
 */

'use strict';

const BenBrazilSliders = (() => {

  const isArabic = document.documentElement.lang === 'ar';

  // ──────────────────────────────────────────────────────────────────────────
  // 1. HERO SLIDER
  // ──────────────────────────────────────────────────────────────────────────
  function initHeroSlider(slides) {
    const track   = document.querySelector('#hero-slider-track');
    const dotsEl  = document.querySelector('#hero-slider-dots');
    const prevBtn = document.querySelector('#hero-prev');
    const nextBtn = document.querySelector('#hero-next');
    if (!track || !slides?.length) return;

    let current    = 0;
    let autoTimer  = null;
    let isAnimating = false;

    // Build slides
    track.innerHTML = slides.map((s, i) => `
      <div class="hero-slide ${i === 0 ? 'active' : ''}" data-index="${i}">
        <div class="hero-slide-bg" style="background-image: url('${s.img}');"></div>
        <div class="hero-slide-overlay" style="background: linear-gradient(135deg, ${s.color}cc 0%, rgba(10,7,5,0.75) 60%, transparent 100%);"></div>
        <div class="hero-slide-content">
          <span class="hero-slide-tag">${s.tag}</span>
          <h1 class="hero-slide-title">${s.title.replace(/\n/g, '<br/>')}</h1>
          <p class="hero-slide-desc">${s.desc}</p>
          <div class="hero-slide-actions">
            <button class="btn-primary hero-cta-btn" data-scroll="products">${s.cta} <span class="btn-icon">${isArabic ? '←' : '→'}</span></button>
            <button class="btn-secondary hero-cta-sub" data-scroll="story">${s.ctaSub}</button>
          </div>
        </div>
      </div>
    `).join('');

    // Build dots
    if (dotsEl) {
      dotsEl.innerHTML = slides.map((_, i) => `
        <button class="slider-dot ${i === 0 ? 'active' : ''}" data-index="${i}" aria-label="slide ${i + 1}"></button>
      `).join('');
      dotsEl.querySelectorAll('.slider-dot').forEach(dot => {
        dot.addEventListener('click', () => goTo(parseInt(dot.dataset.index)));
      });
    }

    // CTA scroll bindings (delegated)
    track.addEventListener('click', e => {
      const btn = e.target.closest('[data-scroll]');
      if (btn) {
        const target = document.querySelector(`#${btn.dataset.scroll}`);
        target?.scrollIntoView({ behavior: 'smooth' });
      }
    });

    function goTo(idx) {
      if (isAnimating || idx === current) return;
      isAnimating = true;

      const oldSlide = track.querySelector('.hero-slide.active');
      const newSlide = track.querySelector(`.hero-slide[data-index="${idx}"]`);
      const dir      = idx > current ? 1 : -1;

      if (oldSlide) {
        oldSlide.style.transform = `translateX(${dir * -100}%)`;
        oldSlide.style.opacity   = '0';
        setTimeout(() => {
          oldSlide.classList.remove('active');
          oldSlide.style.transform = '';
          oldSlide.style.opacity   = '';
        }, 700);
      }

      if (newSlide) {
        newSlide.style.transform = `translateX(${dir * 100}%)`;
        newSlide.style.opacity   = '0';
        newSlide.classList.add('active');
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            newSlide.style.transition = 'transform 0.7s cubic-bezier(0.4,0,0.2,1), opacity 0.7s ease';
            newSlide.style.transform  = 'translateX(0)';
            newSlide.style.opacity    = '1';
            setTimeout(() => {
              newSlide.style.transition = '';
              isAnimating = false;
            }, 750);
          });
        });
      }

      // Ken Burns on new slide bg
      const newBg = newSlide?.querySelector('.hero-slide-bg');
      if (newBg && window.gsap) {
        gsap.fromTo(newBg,
          { scale: 1.08 },
          { scale: 1, duration: 7, ease: 'none' }
        );
      }

      // Animate slide content
      const content = newSlide?.querySelector('.hero-slide-content');
      if (content && window.gsap) {
        gsap.fromTo(content.children,
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7, stagger: 0.12, delay: 0.25, ease: 'power2.out' }
        );
      }

      current = idx;
      updateDots();
    }

    function updateDots() {
      dotsEl?.querySelectorAll('.slider-dot').forEach((dot, i) => {
        dot.classList.toggle('active', i === current);
      });
    }

    function next() { goTo((current + 1) % slides.length); }
    function prev() { goTo((current - 1 + slides.length) % slides.length); }

    prevBtn?.addEventListener('click', () => { resetAuto(); prev(); });
    nextBtn?.addEventListener('click', () => { resetAuto(); next(); });

    // Touch / swipe support
    let touchStartX = 0;
    track.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
    track.addEventListener('touchend',   e => {
      const delta = touchStartX - e.changedTouches[0].clientX;
      if (Math.abs(delta) > 50) {
        resetAuto();
        delta > 0 ? (isArabic ? prev() : next()) : (isArabic ? next() : prev());
      }
    });

    function startAuto() {
      autoTimer = setInterval(() => next(), 5500);
    }
    function resetAuto() {
      clearInterval(autoTimer);
      startAuto();
    }

    // Initial Ken Burns on first slide
    const firstBg = track.querySelector('.hero-slide.active .hero-slide-bg');
    if (firstBg && window.gsap) {
      gsap.fromTo(firstBg, { scale: 1.08 }, { scale: 1, duration: 7, ease: 'none' });
    }

    startAuto();
  }

  // ──────────────────────────────────────────────────────────────────────────
  // 2. PRODUCTS SLIDER
  // ──────────────────────────────────────────────────────────────────────────
  function initProductsSlider() {
    const track   = document.querySelector('#products-slider-track');
    const prevBtn = document.querySelector('#products-prev');
    const nextBtn = document.querySelector('#products-next');
    if (!track) return;

    let isDragging  = false;
    let startX      = 0;
    let scrollLeft  = 0;

    track.addEventListener('mousedown', e => {
      isDragging = true;
      startX     = e.pageX - track.offsetLeft;
      scrollLeft = track.scrollLeft;
      track.style.cursor = 'grabbing';
    });

    track.addEventListener('mouseleave', () => {
      isDragging = false;
      track.style.cursor = 'grab';
    });
    track.addEventListener('mouseup', () => {
      isDragging = false;
      track.style.cursor = 'grab';
    });
    track.addEventListener('mousemove', e => {
      if (!isDragging) return;
      e.preventDefault();
      const x     = e.pageX - track.offsetLeft;
      const walk  = (x - startX) * 1.5;
      track.scrollLeft = scrollLeft - walk;
    });

    function slideWidth() {
      const card = track.querySelector('.product-card');
      return card ? card.offsetWidth + 24 : 320;
    }

    function scrollDir(dir) {
      const w = slideWidth();
      track.scrollBy({ left: dir * w * (isArabic ? -1 : 1), behavior: 'smooth' });
    }

    prevBtn?.addEventListener('click', () => scrollDir(-1));
    nextBtn?.addEventListener('click', () => scrollDir(1));

    // Touch
    let ts = 0;
    track.addEventListener('touchstart', e => { ts = e.touches[0].clientX; }, { passive: true });
    track.addEventListener('touchend', e => {
      const delta = ts - e.changedTouches[0].clientX;
      if (Math.abs(delta) > 40) scrollDir(delta > 0 ? 1 : -1);
    });
  }

  // ──────────────────────────────────────────────────────────────────────────
  // 3. TESTIMONIALS SLIDER
  // ──────────────────────────────────────────────────────────────────────────
  function initTestimonialsSlider(testimonials) {
    const track   = document.querySelector('#testimonials-track');
    const dotsEl  = document.querySelector('#testimonials-dots');
    const prevBtn = document.querySelector('#testimonials-prev');
    const nextBtn = document.querySelector('#testimonials-next');
    if (!track || !testimonials?.length) return;

    let current = 0;

    // Build slides
    track.innerHTML = testimonials.map((t, i) => `
      <div class="testimonial-slide ${i === 0 ? 'active' : ''}" data-index="${i}">
        <div class="testimonial-card">
          <div class="testimonial-stars">${'⭐'.repeat(t.stars)}</div>
          <blockquote class="testimonial-text">${t.text}</blockquote>
          <div class="testimonial-author">
            <img class="testimonial-avatar" src="${t.img}" alt="${t.name}" loading="lazy" />
            <div class="testimonial-info">
              <span class="testimonial-name">${t.name}</span>
              <span class="testimonial-city"><i class="bi bi-geo-alt"></i> ${t.city}</span>
            </div>
          </div>
        </div>
      </div>
    `).join('');

    // Build dots
    if (dotsEl) {
      dotsEl.innerHTML = testimonials.map((_, i) => `
        <button class="slider-dot ${i === 0 ? 'active' : ''}" data-index="${i}"></button>
      `).join('');
      dotsEl.querySelectorAll('.slider-dot').forEach(dot => {
        dot.addEventListener('click', () => goTo(parseInt(dot.dataset.index)));
      });
    }

    function goTo(idx) {
      const slides = track.querySelectorAll('.testimonial-slide');
      slides[current]?.classList.remove('active');
      current = (idx + testimonials.length) % testimonials.length;
      slides[current]?.classList.add('active');

      if (window.gsap) {
        gsap.fromTo(slides[current],
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' }
        );
      }

      dotsEl?.querySelectorAll('.slider-dot').forEach((d, i) =>
        d.classList.toggle('active', i === current)
      );
    }

    prevBtn?.addEventListener('click', () => goTo(current - 1));
    nextBtn?.addEventListener('click', () => goTo(current + 1));

    // Auto advance
    setInterval(() => goTo(current + 1), 6000);

    // Touch
    let ts = 0;
    track.addEventListener('touchstart', e => { ts = e.touches[0].clientX; }, { passive: true });
    track.addEventListener('touchend', e => {
      const delta = ts - e.changedTouches[0].clientX;
      if (Math.abs(delta) > 40) goTo(current + (delta > 0 ? 1 : -1));
    });
  }

  // ─── Public ─────────────────────────────────────────────────────────────────
  return { initHeroSlider, initProductsSlider, initTestimonialsSlider };

})();
