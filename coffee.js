/* ============================================================
   BEN BRAZIL COFFEE — coffee.js
   ============================================================ */

'use strict';

const isArabic = document.documentElement.lang === 'ar';

// ─── DOM References ────────────────────────────────────────────
const headerEl       = document.querySelector('#site-header');
const hamburgerBtn   = document.querySelector('#hamburger-btn');
const mobileMenu     = document.querySelector('#mobile-menu');
const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
const productCards   = document.querySelectorAll('.product-card');
const spinInner      = document.querySelector('#product-spin-inner');
const beans          = document.querySelectorAll('.bean');
const tabBtns        = document.querySelectorAll('.tab-btn');

// ─── Header Scroll Effect ──────────────────────────────────────
if (headerEl) {
  const onScroll = () => headerEl.classList.toggle('scrolled', window.scrollY > 20);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

// ─── Mobile Menu ───────────────────────────────────────────────
if (hamburgerBtn && mobileMenu) {
  hamburgerBtn.addEventListener('click', () => {
    const open = mobileMenu.classList.toggle('open');
    hamburgerBtn.classList.toggle('open', open);
    document.body.classList.toggle('menu-open', open);
  });

  mobileNavLinks.forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.remove('open');
      hamburgerBtn.classList.remove('open');
      document.body.classList.remove('menu-open');
    });
  });
}

// ─── Active Nav on Scroll ──────────────────────────────────────
const sections    = document.querySelectorAll('section[id]');
const navLinks    = document.querySelectorAll('.nav-link');
const allNavLinks = [...navLinks, ...mobileNavLinks];

const navObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const id = entry.target.id;
    allNavLinks.forEach(a => {
      a.classList.toggle('active', a.getAttribute('href') === `#${id}`);
    });
  });
}, { rootMargin: '-30% 0px -50% 0px', threshold: 0 });

sections.forEach(s => navObserver.observe(s));

// ─── Floating Bean Animation ───────────────────────────────────
let mouse  = { x: 0, y: 0, px: 0, py: 0 };
let smooth = { x: 0, y: 0 };

window.addEventListener('mousemove', e => {
  mouse.x  = e.clientX / window.innerWidth  - 0.5;
  mouse.y  = e.clientY / window.innerHeight - 0.5;
  mouse.px = e.clientX;
  mouse.py = e.clientY;
});

// Initialise bean state
beans.forEach((b, i) => {
  b.dataset.angle = Math.random() * 360;
  b.dataset.baseX = 0;
  b.dataset.baseY = 0;
  b.dataset.rx    = 0;
  b.dataset.ry    = 0;
});

function tick() {
  const time = Date.now() * 0.001;
  smooth.x += (mouse.x - smooth.x) * 0.05;
  smooth.y += (mouse.y - smooth.y) * 0.05;

  beans.forEach((bean, i) => {
    const rect = bean.getBoundingClientRect();
    const bx   = rect.left + rect.width  / 2;
    const by   = rect.top  + rect.height / 2;
    const dx   = mouse.px - bx;
    const dy   = mouse.py - by;
    const dist = Math.hypot(dx, dy);

    let trx = 0, try_ = 0;
    if (dist < 200 && dist > 0) {
      const f = (200 - dist) / 200;
      trx  = (dx / dist) * f * -50;
      try_ = (dy / dist) * f * -50;
    }

    let rx    = parseFloat(bean.dataset.rx)    || 0;
    let ry    = parseFloat(bean.dataset.ry)    || 0;
    let angle = parseFloat(bean.dataset.angle) || 0;
    let baseX = parseFloat(bean.dataset.baseX) || 0;
    let baseY = parseFloat(bean.dataset.baseY) || 0;

    rx    += (trx  - rx)  * 0.1;
    ry    += (try_ - ry)  * 0.1;
    angle += 0.4;

    bean.dataset.rx    = rx;
    bean.dataset.ry    = ry;
    bean.dataset.angle = angle;

    const dur    = [6, 8, 7, 9, 5.5, 7.5, 10, 6.5, 8.5, 11][i % 10];
    const phase  = (time + i * 0.8) * (Math.PI * 2 / dur);
    const floatY = Math.sin(phase) * 12;
    const floatA = Math.cos(phase) * 8;

    bean.style.transform = `translate(${rx + baseX}px, ${ry + baseY + floatY}px) rotate(${angle + floatA}deg)`;
  });

  requestAnimationFrame(tick);
}
tick();

// ─── Product Selector (Hero Right) ────────────────────────────
const productConfig = {
  espresso: {
    title:    isArabic ? `قهوة<br/><span class="title-gradient">فاخرة</span>` : `Premium<br/><span class="title-gradient">Espresso</span>`,
    sideText: isArabic ? `محمص<br/><span class="title-gradient">بإتقان</span>` : `Roasted<br/><span class="title-gradient">Perfect</span>`,
    cupColor: '#d4a843',
    glowColor: 'rgba(212,168,67,0.22)',
    tab: 'cups',
  },
  beans: {
    title:    isArabic ? `حبوب<br/><span class="title-gradient">أصيلة</span>` : `Authentic<br/><span class="title-gradient">Beans</span>`,
    sideText: isArabic ? `برازيلي<br/><span class="title-gradient">خالص</span>` : `Pure<br/><span class="title-gradient">Brazilian</span>`,
    cupColor: '#8B6914',
    glowColor: 'rgba(139,105,20,0.22)',
    tab: 'beans',
  },
  cold: {
    title:    isArabic ? `كولد<br/><span class="title-gradient">برو</span>` : `Cold<br/><span class="title-gradient">Brew</span>`,
    sideText: isArabic ? `بارد<br/><span class="title-gradient">ومنعش</span>` : `Iced<br/><span class="title-gradient">Bliss</span>`,
    cupColor: '#4a9eff',
    glowColor: 'rgba(74,158,255,0.18)',
    tab: 'gear',
  },
};

let isSwitching = false;

function switchProduct(product) {
  if (isSwitching) return;
  const cfg = productConfig[product];
  if (!cfg) return;

  isSwitching = true;

  // Animate spin
  if (spinInner) {
    spinInner.style.transition = 'transform 0.7s cubic-bezier(0.4, 0, 0.2, 1)';
    spinInner.style.transform  = 'rotateY(90deg)';
    setTimeout(() => {
      // Update cup color mid-spin
      const cupIcon = spinInner.querySelector('.cup-icon');
      if (cupIcon) cupIcon.style.color = cfg.cupColor;

      // Update glow
      const glow = document.querySelector('.product-glow');
      if (glow) glow.style.background = `radial-gradient(circle, ${cfg.glowColor} 0%, transparent 70%)`;

      spinInner.style.transform = 'rotateY(0deg)';
      setTimeout(() => {
        isSwitching = false;
        spinInner.style.transition = '';
      }, 400);
    }, 350);
  }

  // Update hero titles
  const mainTitle = document.querySelector('#hero-main-title');
  if (mainTitle) mainTitle.innerHTML = cfg.title;

  const sideTitle = document.querySelector('#hero-side-title');
  if (sideTitle) sideTitle.innerHTML = cfg.sideText;

  // Activate corresponding product tab
  tabBtns.forEach(btn => {
    if (btn.dataset.tab === cfg.tab) {
      btn.classList.add('active');
      renderProducts(cfg.tab);
    } else {
      btn.classList.remove('active');
    }
  });
}

productCards.forEach(card => {
  card.addEventListener('click', () => {
    productCards.forEach(c => c.classList.remove('active'));
    card.classList.add('active');
    switchProduct(card.dataset.product);
  });
});

// ─── Products Data ─────────────────────────────────────────────
const productsData = {
  cups: isArabic ? [
    {
      emoji: '☕',
      name: 'إسبريسو سينجل أوريجن',
      desc: 'حبوب ميناس جيرايس بتحميص متوسط. نكهة شوكولاتة داكنة وكراميل مع خلفية توت. مثالية للإسبريسو المركز.',
      price: '٦٥ ريال / ٢٥٠ جرام',
      weight: '250g',
    },
    {
      emoji: '🫖',
      name: 'فلتر بن البرازيل',
      desc: 'تحميص خفيف برائحة زهرية وحموضة حلوة. مزيج سانتا كاتارينا الاستثنائي لعشاق الفلتر والقهوة المقطرة.',
      price: '٧٥ ريال / ٢٥٠ جرام',
      weight: '250g',
    },
    {
      emoji: '🥛',
      name: 'بليند الكابتشينو الذهبي',
      desc: 'مزيج حصري من ثلاثة أصول برازيلية. كثيف وكريمي بنكهة لوز ومارسيبان. ينسجم بشكل رائع مع الحليب المبخر.',
      price: '٨٥ ريال / ٢٥٠ جرام',
      weight: '250g',
    },
  ] : [
    {
      emoji: '☕',
      name: 'Single Origin Espresso',
      desc: 'Minas Gerais medium roast. Dark chocolate, caramel and berry notes. Perfect for concentrated espresso.',
      price: '65 SAR / 250g',
      weight: '250g',
    },
    {
      emoji: '🫖',
      name: 'Ben Brazil Filter',
      desc: 'Light roast with floral aroma and sweet acidity. Exceptional Santa Catarina blend for filter and pour-over lovers.',
      price: '75 SAR / 250g',
      weight: '250g',
    },
    {
      emoji: '🥛',
      name: 'Golden Cappuccino Blend',
      desc: 'An exclusive blend of three Brazilian origins. Dense, creamy, with almond and marzipan notes. Perfect with steamed milk.',
      price: '85 SAR / 250g',
      weight: '250g',
    },
  ],
  beans: isArabic ? [
    {
      emoji: '🫘',
      name: 'حبوب أرابيكا سيرادو',
      desc: 'حبوب أرابيكا كاملة من سيرادو مينيرو. تحميص متوسط غامق. نكهة كراميل ناعمة وجسم كامل.',
      price: '٩٠ ريال / ٢٥٠ جرام',
      weight: '250g',
    },
    {
      emoji: '🌱',
      name: 'حبوب ناتشرال بروسيس',
      desc: 'حبوب معالجة بالطريقة الطبيعية (Natural). نكهة فاكهية مكثفة وحلاوة بلا حموضة حادة.',
      price: '١١٥ ريال / ٢٥٠ جرام',
      weight: '250g',
    },
    {
      emoji: '⭐',
      name: 'حبوب سبيشيالتي بريميوم',
      desc: 'حبوب Specialty حاصلة على ٩٠+ نقطة. محدودة الإنتاج من مزارع صغيرة. تجربة استثنائية للمتذوق الحقيقي.',
      price: '١٥٥ ريال / ٢٥٠ جرام',
      weight: '250g',
    },
  ] : [
    {
      emoji: '🫘',
      name: 'Cerrado Arabica Beans',
      desc: 'Whole Arabica beans from Cerrado Mineiro. Medium-dark roast. Smooth caramel flavor and full body.',
      price: '90 SAR / 250g',
      weight: '250g',
    },
    {
      emoji: '🌱',
      name: 'Natural Process Beans',
      desc: 'Naturally processed beans. Intense fruity flavor and sweetness without sharp acidity.',
      price: '115 SAR / 250g',
      weight: '250g',
    },
    {
      emoji: '⭐',
      name: 'Premium Specialty Beans',
      desc: '90+ point Specialty beans. Limited production from small farms. An exceptional experience for true connoisseurs.',
      price: '155 SAR / 250g',
      weight: '250g',
    },
  ],
  gear: isArabic ? [
    {
      emoji: '⚗️',
      name: 'موكا بوت برازيلي',
      desc: 'مواكا بوت مصنوعة من الألمنيوم السميك. تُنتج إسبريسو قوياً على الغاز. سعة ٣ أكواب.',
      price: '١٢٥ ريال',
      weight: '3 cups',
    },
    {
      emoji: '⚖️',
      name: 'ميزان قهوة رقمي',
      desc: 'ميزان دقيق للتحكم في نسبة البن للماء. مع مؤقت مدمج ودقة ١ جرام. أساس القهوة المثالية.',
      price: '٩٥ ريال',
      weight: 'Digital',
    },
    {
      emoji: '🌊',
      name: 'كيتل رقبة الأوز',
      desc: 'كيتل بصبابة دقيقة للتحكم في سكب الماء بشكل مثالي. مناسب لـ Pour-Over والفلتر القهوة.',
      price: '١٧٥ ريال',
      weight: '600ml',
    },
  ] : [
    {
      emoji: '⚗️',
      name: 'Brazilian Moka Pot',
      desc: 'Heavy-duty aluminum Moka pot. Produces strong espresso on the stovetop. 3-cup capacity.',
      price: '125 SAR',
      weight: '3 cups',
    },
    {
      emoji: '⚖️',
      name: 'Digital Coffee Scale',
      desc: 'Precise scale for controlling coffee-to-water ratio. Built-in timer with 1g accuracy. The foundation of perfect coffee.',
      price: '95 SAR',
      weight: 'Digital',
    },
    {
      emoji: '🌊',
      name: 'Gooseneck Kettle',
      desc: 'Fine-spout kettle for perfect water flow control. Ideal for Pour-Over and filter coffee brewing.',
      price: '175 SAR',
      weight: '600ml',
    },
  ],
};

// ─── Render Products ───────────────────────────────────────────
function renderProducts(tab) {
  const grid = document.querySelector('#products-grid');
  if (!grid) return;

  const items  = productsData[tab] || [];
  const btnTxt = isArabic ? 'أضف للسلة' : 'Add to Cart';

  grid.innerHTML = '';

  items.forEach((item, i) => {
    const el = document.createElement('div');
    el.className    = 'product-item';
    el.style.opacity   = '0';
    el.style.transform = 'translateY(24px)';

    el.innerHTML = `
      <div class="product-item-img">${item.emoji}</div>
      <div class="product-item-body">
        <h3 class="product-item-name">${item.name}</h3>
        <p class="product-item-desc">${item.desc}</p>
        <div class="product-item-footer">
          <span class="product-item-price">${item.price}</span>
          <button class="product-item-btn">${btnTxt}</button>
        </div>
      </div>
    `;

    grid.appendChild(el);

    // GSAP fade-in
    if (window.gsap) {
      gsap.to(el, { opacity: 1, y: 0, duration: 0.45, delay: i * 0.1, ease: 'power2.out' });
    } else {
      el.style.opacity = '1';
      el.style.transform = 'none';
    }
  });
}

// ─── Product Tabs ─────────────────────────────────────────────
tabBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    tabBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderProducts(btn.dataset.tab);
  });
});

// ─── Initial Render ────────────────────────────────────────────
renderProducts('cups');
