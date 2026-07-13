/**
 * coffee-slider.js
 * Handles the horizontal drag/swipe product showcase and testimonial rotation.
 */

'use strict';

const BenBrazilSliders = (() => {

  function getDirection() {
    return document.documentElement.dir === 'rtl' ? -1 : 1;
  }

  // ─── Products Slider ───────────────────────────────────────────────────────
  function initProductsSlider() {
    const track = document.querySelector('#products-slider-track');
    const prevBtn = document.querySelector('#products-prev');
    const nextBtn = document.querySelector('#products-next');
    if (!track) return;

    let isDragging = false;
    let startX = 0;
    let scrollLeft = 0;

    track.addEventListener('mousedown', e => {
      isDragging = true;
      track.style.scrollSnapType = 'none';
      startX = e.pageX - track.offsetLeft;
      scrollLeft = track.scrollLeft;
      track.style.cursor = 'grabbing';
    });

    track.addEventListener('mouseleave', () => {
      if (!isDragging) return;
      isDragging = false;
      track.style.cursor = 'grab';
      track.style.scrollSnapType = '';
    });

    track.addEventListener('mouseup', () => {
      if (!isDragging) return;
      isDragging = false;
      track.style.cursor = 'grab';
      track.style.scrollSnapType = '';
    });

    track.addEventListener('mousemove', e => {
      if (!isDragging) return;
      e.preventDefault();
      const x = e.pageX - track.offsetLeft;
      const walk = (x - startX) * 1.5;
      track.scrollLeft = scrollLeft - walk * getDirection();
    });

    function scrollWidth() {
      const card = track.querySelector('.product-card');
      return card ? card.offsetWidth + 24 : 320;
    }

    function scrollDir(dir) {
      const w = scrollWidth();
      track.scrollBy({ left: dir * w * getDirection(), behavior: 'smooth' });
    }

    prevBtn?.addEventListener('click', () => scrollDir(-1));
    nextBtn?.addEventListener('click', () => scrollDir(1));
  }

  // ─── Testimonials Slider ───────────────────────────────────────────────────
  function initTestimonialsSlider(testimonials) {
    const track = document.querySelector('#testimonials-track');
    const dotsEl = document.querySelector('#testimonials-dots');
    const prevBtn = document.querySelector('#testimonials-prev');
    const nextBtn = document.querySelector('#testimonials-next');
    if (!track || !testimonials?.length) return;

    let current = 0;
    let autoTimer = null;

    function renderSlides() {
      track.innerHTML = testimonials.map((t, i) => `
        <div class="testimonial-slide ${i === current ? 'active' : ''}" data-index="${i}">
          <div class="testimonial-card">
            <div class="testimonial-stars">${'★'.repeat(t.stars)}</div>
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

      if (dotsEl) {
        dotsEl.innerHTML = testimonials.map((_, i) => `
          <button class="slider-dot ${i === current ? 'active' : ''}" data-index="${i}" aria-label="Slide ${i+1}"></button>
        `).join('');

        dotsEl.querySelectorAll('.slider-dot').forEach(dot => {
          dot.addEventListener('click', () => {
            resetAuto();
            goTo(parseInt(dot.dataset.index));
          });
        });
      }
    }

    function goTo(idx) {
      const slides = track.querySelectorAll('.testimonial-slide');
      if (!slides.length) return;

      const old = current;
      current = (idx + testimonials.length) % testimonials.length;

      if (old === current) return;

      slides[old]?.classList.remove('active');
      slides[current]?.classList.add('active');

      if (window.gsap) {
        // Fade out old slide
        gsap.to(slides[old], { opacity: 0, y: -15, duration: 0.35, ease: 'power2.in', overwrite: 'auto' });
        // Fade in new slide
        gsap.fromTo(slides[current],
          { opacity: 0, y: 15 },
          { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out', overwrite: 'auto' }
        );
      }

      dotsEl?.querySelectorAll('.slider-dot').forEach((d, i) => {
        d.classList.toggle('active', i === current);
      });
    }

    prevBtn?.addEventListener('click', () => { resetAuto(); goTo(current - 1); });
    nextBtn?.addEventListener('click', () => { resetAuto(); goTo(current + 1); });

    function startAuto() {
      autoTimer = setInterval(() => goTo(current + 1), 6000);
    }
    
    function resetAuto() {
      clearInterval(autoTimer);
      startAuto();
    }

    renderSlides();
    startAuto();
  }

  return { initProductsSlider, initTestimonialsSlider };

})();
