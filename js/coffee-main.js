/**
 * coffee-main.js
 * Core Controller for Ben Brazil Coffee.
 * Integrates 3D coin-flip Hero, dynamic single-page translations, tabs, and cart.
 */

'use strict';

(() => {
  const DATA = BEN_BRAZIL_DATA;

  // ─── LANGUAGE STATE ────────────────────────────────────────────────────────
  let currentLang = localStorage.getItem('ben-brazil-lang') || 'ar';

  function applyLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('ben-brazil-lang', lang);

    const isAr = lang === 'ar';
    const dict = DATA.translations[lang];

    // Set document properties
    document.documentElement.lang = lang;
    document.documentElement.dir  = isAr ? 'rtl' : 'ltr';

    if (isAr) {
      document.body.classList.remove('ltr');
      document.body.classList.add('rtl');
    } else {
      document.body.classList.remove('rtl');
      document.body.classList.add('ltr');
    }

    // Replace static text marked with [data-i18n]
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.dataset.i18n;
      if (dict[key]) {
        if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
          el.placeholder = dict[key];
        } else {
          el.textContent = dict[key];
        }
      }
    });

    // Update dynamic sections
    renderProducts(document.querySelector('.tab-btn.active')?.dataset.tab || 'cups');
    renderOrigins();
    updateHeroTitles();
    
    // Testimonials
    BenBrazilSliders.initTestimonialsSlider(DATA.testimonials[lang]);
    
    // Cart update
    BenBrazilCart.render();
    BenBrazilCart.updateBadge();
  }

  // ─── HEADER SCROLL EFFECT ──────────────────────────────────────────────────
  (() => {
    const header = document.querySelector('#site-header');
    if (!header) return;
    const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  })();

  // ─── MOBILE MENU ───────────────────────────────────────────────────────────
  (() => {
    const btn   = document.querySelector('#hamburger-btn');
    const menu  = document.querySelector('#mobile-menu');
    const links = document.querySelectorAll('.mobile-nav-link');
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

  // ─── LANGUAGE TOGGLE ACTION ────────────────────────────────────────────────
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', e => {
      e.preventDefault();
      const targetLang = currentLang === 'ar' ? 'en' : 'ar';
      applyLanguage(targetLang);
    });
  });

  // ─── 3D HERO PRODUCT SELECTOR ──────────────────────────────────────────────
  let activeFlavor = 'espresso';
  let isSwitching  = false;

  const productImage = document.querySelector('#product-image');
  const spinInner    = document.querySelector('#product-spin-inner');
  const flavorCards  = document.querySelectorAll('.flavor-card');
  const body         = document.body;

  function updateHeroTitles() {
    const config = DATA.heroFlavors[activeFlavor];
    const dict = config[currentLang];
    
    const mainTitle = document.querySelector('#main-title');
    const sideTitle = document.querySelector('#side-title');

    if (mainTitle) mainTitle.innerHTML = dict.titleHTML;
    if (sideTitle) sideTitle.innerHTML = dict.sideHTML;
    if (productImage) productImage.alt = dict.alt;
  }

  function switchFlavor(flavor) {
    if (isSwitching || flavor === activeFlavor) return;
    const config = DATA.heroFlavors[flavor];
    if (!config) return;

    isSwitching = true;
    activeFlavor = flavor;

    // Background transition
    gsap.to(body, {
      '--bg-inner': config.innerColor,
      '--bg-mid':   config.midColor,
      '--bg-outer': config.outerColor,
      duration: 1.2,
      ease: 'power2.inOut',
    });

    // 3D Coin-flip rotation
    const spinObj = { deg: 0 };
    let swapDone  = false;

    gsap.to(spinObj, {
      deg: 720,
      duration: 1.2,
      ease: 'power3.inOut',
      onUpdate: () => {
        const d = spinObj.deg;
        if (spinInner) spinInner.style.transform = `rotateY(${d}deg)`;

        // Mid-spin: swap content at 270 degrees
        if (!swapDone && d >= 270) {
          swapDone = true;

          // Swap image src
          if (productImage) {
            productImage.src = config.imageSrc;
          }

          // Swap titles
          updateHeroTitles();

          // Swap active products category tab to align
          const tabMap = { espresso: 'cups', beans: 'beans', cold: 'gear' };
          const targetTab = tabMap[flavor];
          const matchingTabBtn = document.querySelector(`.tab-btn[data-tab="${targetTab}"]`);
          if (matchingTabBtn) {
            document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
            matchingTabBtn.classList.add('active');
            renderProducts(targetTab);
          }
        }
      },
      onComplete: () => {
        if (spinInner) spinInner.style.transform = 'rotateY(0deg)';
        isSwitching = false;
      }
    });
  }

  flavorCards.forEach(card => {
    card.addEventListener('click', () => {
      if (isSwitching) return;
      flavorCards.forEach(c => c.classList.remove('active'));
      card.classList.add('active');
      switchFlavor(card.dataset.flavor);
    });
  });

  // ─── RENDER PRODUCTS ───────────────────────────────────────────────────────
  function renderProducts(tab) {
    const track = document.querySelector('#products-slider-track');
    if (!track) return;

    const items = DATA.products[tab]?.[currentLang] || [];
    const isAr  = currentLang === 'ar';
    const addTxt = isAr ? 'أضف للسلة' : 'Add to Cart';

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

    BenBrazilSliders.initProductsSlider();
  }

  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderProducts(btn.dataset.tab);
    });
  });

  // ─── RENDER ORIGINS ────────────────────────────────────────────────────────
  function renderOrigins() {
    const grid = document.querySelector('#origins-grid');
    if (!grid) return;
    const originsData = DATA.origins[currentLang];
    grid.innerHTML = originsData.map(o => `
      <div class="origin-card-wrap glass-card">
        <div class="origin-card-img-wrap">
          <img src="${o.img}" alt="${o.name}" class="origin-card-img" loading="lazy"/>
          <div class="origin-flag-badge">🇧🇷</div>
        </div>
        <h3 class="card-title">${o.name}</h3>
        <p class="card-desc">${o.desc}</p>
        <div class="origin-altitude"><i class="bi bi-geo-alt"></i> ${o.altitude}</div>
      </div>
    `).join('');
  }

  // ─── INITIALIZATION ────────────────────────────────────────────────────────
  fetch('translations.json')
    .then(res => res.json())
    .then(loadedTranslations => {
      DATA.translations = loadedTranslations;
      applyLanguage(currentLang);

      BenBrazilAnimations.initCounters();
      BenBrazilAnimations.initScrollReveal();
      BenBrazilAnimations.initBeans();
      BenBrazilCart.init();
    })
    .catch(err => {
      console.error('Failed to load translations from translations.json:', err);
    });

})();
