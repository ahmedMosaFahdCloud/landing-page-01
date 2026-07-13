/**
 * coffee-main.js
 * Entry point: nav, tabs, product rendering, origins, stats
 */

'use strict';

(() => {
  const isArabic = document.documentElement.lang === 'ar';
  const lang     = isArabic ? 'ar' : 'en';
  const DATA     = BEN_BRAZIL_DATA;

  // ─── Header Scroll ─────────────────────────────────────────────────────────
  (() => {
    const header = document.querySelector('#site-header');
    if (!header) return;
    const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  })();

  // ─── Mobile Menu ───────────────────────────────────────────────────────────
  (() => {
    const btn     = document.querySelector('#hamburger-btn');
    const menu    = document.querySelector('#mobile-menu');
    const links   = document.querySelectorAll('.mobile-nav-link');
    if (!btn || !menu) return;

    btn.addEventListener('click', () => {
      const open = menu.classList.toggle('open');
      btn.classList.toggle('open', open);
      document.body.classList.toggle('menu-open', open);
    });

    links.forEach(link => {
      link.addEventListener('click', () => {
        menu.classList.remove('open');
        btn.classList.remove('open');
        document.body.classList.remove('menu-open');
      });
    });
  })();

  // ─── Hero Slider ───────────────────────────────────────────────────────────
  BenBrazilSliders.initHeroSlider(DATA.heroSlides[lang]);

  // ─── Products Section ──────────────────────────────────────────────────────
  const tabBtns = document.querySelectorAll('.tab-btn');

  function renderProducts(tab) {
    const track = document.querySelector('#products-slider-track');
    if (!track) return;

    const items  = DATA.products[tab]?.[lang] || [];
    const addTxt = isArabic ? 'أضف للسلة' : 'Add to Cart';
    const sarTxt = isArabic ? 'ريال' : 'SAR';

    track.innerHTML = items.map(item => `
      <div class="product-card" data-product-id="${item.id}">
        ${item.badge ? `<div class="product-badge">${item.badge}</div>` : ''}
        <div class="product-card-img">
          <img src="${item.img}" alt="${item.name}" loading="lazy" />
        </div>
        <div class="product-card-body">
          <div class="product-card-meta">
            <span class="product-origin"><i class="bi bi-geo-alt"></i> ${item.origin}</span>
            <span class="product-roast"><i class="bi bi-fire"></i> ${item.roast}</span>
          </div>
          <h3 class="product-card-name">${item.name}</h3>
          <p class="product-card-desc">${item.desc}</p>
          <div class="product-tags">
            ${item.tags.map(t => `<span class="product-tag">${t}</span>`).join('')}
          </div>
          <div class="product-card-footer">
            <div class="product-price-wrap">
              <span class="product-price">${item.priceLabel}</span>
              <span class="product-weight">${item.weight}</span>
            </div>
            <button class="btn-add-cart" onclick='BenBrazilCart.addItem(${JSON.stringify(item)})'>
              <i class="bi bi-bag-plus"></i> ${addTxt}
            </button>
          </div>
        </div>
      </div>
    `).join('');

    // Re-init slider drag after render
    BenBrazilSliders.initProductsSlider();
  }

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderProducts(btn.dataset.tab);
    });
  });

  renderProducts('cups'); // initial

  // ─── Origins Section ──────────────────────────────────────────────────────
  (() => {
    const grid = document.querySelector('#origins-grid');
    if (!grid) return;
    const originsData = DATA.origins[lang];
    grid.innerHTML = originsData.map(o => `
      <div class="origin-card-wrap glass-card">
        <div class="origin-card-img-wrap">
          <img src="${o.img}" alt="${o.name}" loading="lazy" class="origin-card-img"/>
          <div class="origin-flag-badge">🇧🇷</div>
        </div>
        <h3 class="card-title">${o.name}</h3>
        <p class="card-desc">${o.desc}</p>
        <div class="origin-altitude"><i class="bi bi-geo-alt"></i> ${o.altitude}</div>
      </div>
    `).join('');
  })();

  // ─── Testimonials Slider ───────────────────────────────────────────────────
  BenBrazilSliders.initTestimonialsSlider(DATA.testimonials[lang]);

  // ─── Stats Counter ────────────────────────────────────────────────────────
  BenBrazilAnimations.initCounters();

  // ─── Scroll Animations ────────────────────────────────────────────────────
  BenBrazilAnimations.initScrollReveal();
  BenBrazilAnimations.initParallax();
  BenBrazilAnimations.initActiveNav();
  BenBrazilAnimations.initBeans();

  // ─── Cart Init ─────────────────────────────────────────────────────────────
  BenBrazilCart.init();

})();
