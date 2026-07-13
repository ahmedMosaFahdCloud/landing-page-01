/* ============================================================
   ATELIER CRAFT — app.js
   Pure Vanilla JS, no framework dependencies
   ============================================================ */

'use strict';

// ─── DOM References ────────────────────────────────────────────
const productImage   = document.querySelector('#product-image');
const spinInner      = document.querySelector('#product-spin-inner');   // Z-spin wrapper
const berriesFG      = document.querySelector('.berries-container');
const berriesBG      = document.querySelector('.berries-container-bg');
const leavesBG       = document.querySelector('.leaves-container');
const allBerries     = document.querySelectorAll('.berry');
const flavorCards    = document.querySelectorAll('.flavor-card');
const headerEl       = document.querySelector('#site-header');
const hamburgerBtn   = document.querySelector('#hamburger-btn');
const mobileMenu     = document.querySelector('#mobile-menu');
const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
const heroCenter     = document.querySelector('.hero-center');

let isSwitching  = false;
let isSpinning   = false;   // true while Z-axis spin is playing
let spinDegZ     = 0;       // current accumulated Z degrees on spinInner

const isArabic = document.documentElement.lang === 'ar';

// ─── Flavor Config ─────────────────────────────────────────────
const flavorConfig = {
    burger: {
        innerColor:    '#c2410c',
        midColor:      '#78350f',
        outerColor:    '#0a0806',
        imageSrc:      'assets/burger/burger.png',
        imageAlt:      isArabic ? 'جراند برجر مشوي على اللهب' : 'Gourmet Burger 3D Render',
        mainTitleHTML: isArabic 
            ? `<span class="title-outline">برجر</span><br><span class="title-gradient">فاخر</span>`
            : `<span class="title-outline">Gourmet</span><br><span class="title-gradient">Burger</span>`,
        sideTitleHTML: isArabic 
            ? `<span class="title-outline">مشوي</span><br>بمثالية`
            : `<span class="title-outline">Flawlessly</span><br>Grilled`,
        themeClass:    'burger-theme',
        heatWidth:     '45%',
        heatText:      '45%',
        getBerry:      (i) => i % 2 === 0 ? 'assets/burger/tomato.png' : 'assets/burger/onion.png',
        leafSrc:       'assets/burger/lettuce.png',
    },
    donut: {
        innerColor:    '#db2777',
        midColor:      '#831843',
        outerColor:    '#0a0806',
        imageSrc:      'assets/donut/donut.png',
        imageAlt:      isArabic ? 'دونات كرافت محلاة ومزينة' : 'Glazed Donut 3D Render',
        mainTitleHTML: isArabic 
            ? `<span class="title-outline">دونات</span><br><span class="title-gradient">فاخرة</span>`
            : `<span class="title-outline">Gourmet</span><br><span class="title-gradient">Donut</span>`,
        sideTitleHTML: isArabic 
            ? `<span class="title-outline">محلاة</span><br>بالكامل`
            : `<span class="title-outline">Sweetly</span><br>Glazed`,
        themeClass:    'donut-theme',
        heatWidth:     '10%',
        heatText:      isArabic ? 'حلو' : 'Sweet',
        getBerry:      (i) => i % 2 === 0 ? 'assets/donut/cherry.png' : 'assets/donut/chocolate-curl.png',
        leafSrc:       'assets/donut/cherry.png',
    }
};

// ─── Preload Images ────────────────────────────────────────────
[
    'assets/burger/burger.png', 'assets/burger/tomato.png',
    'assets/burger/onion.png',  'assets/burger/lettuce.png',
    'assets/donut/donut.png',   'assets/donut/cherry.png',
    'assets/donut/chocolate-curl.png'
].forEach(src => { const img = new Image(); img.src = src; });

// ─── Flavor Switch ─────────────────────────────────────────────
/*
 * Strategy: TWO separate animated elements.
 *   • spinInner  — rotates on Z-axis (the "coin spin").
 *                  Image is ALWAYS visible; no blur.
 *                  Image src is swapped exactly at the halfway point (180°)
 *                  when spinInner is edge-on (scaleX ≈ 0).
 *   • productImg — receives mouse-tilt X/Y via requestAnimationFrame
 *                  (paused during spin, resumed after).
 *
 * Total spin: 720° (2 full rotations) for a satisfying Z-axis effect.
 * Phase 1: 0° → 360°  (spin in, ease-in)
 * Src swap at ~180° (first half-turn → edge-on → imperceptible swap)
 * Phase 2: 360° → 720° (spin out, back.out for bounce)
 */
async function switchFlavor(flavor) {
    if (isSwitching) return;
    const config = flavorConfig[flavor];
    if (!config) return;

    isSwitching = true;
    isSpinning  = true;

    const body   = document.body;
    const berries = document.querySelectorAll('.berry');

    /* ---- Background theme transition ---- */
    gsap.to(body, {
        '--bg-inner': config.innerColor,
        '--bg-mid':   config.midColor,
        '--bg-outer': config.outerColor,
        duration: 1.4,
        ease: 'power2.inOut',
    });

    /* ---- Z-axis spin (720°, no blur, image always visible) ---- */
    const spinObj = { deg: 0 };
    let swapDone  = false;

    function applySpinTransform(deg) {
        if (!spinInner) return;
        // Use rotateY for a true 3D horizontal coin flip (3D Y-axis spin)
        spinInner.style.transform = `rotateY(${deg}deg)`;
    }

    gsap.to(spinObj, {
        deg: 720,           // two full horizontal flips
        duration: 1.4,
        ease: 'power3.inOut',
        onUpdate: function () {
            const d = spinObj.deg;
            applySpinTransform(d);

            // Swap image src at 270° (when the product is perpendicular/invisible)
            if (!swapDone && d >= 270) {
                swapDone = true;

                // Swap theme classes
                Object.values(flavorConfig).forEach(c => body.classList.remove(c.themeClass));
                body.classList.add(config.themeClass);

                // Swap product image
                if (productImage) {
                    productImage.src = config.imageSrc;
                    productImage.alt = config.imageAlt;
                }

                // Swap leaves
                document.querySelectorAll('.leaf').forEach(l => { l.src = config.leafSrc; });

                // Swap hero title
                const mainTitle = document.querySelector('#main-title');
                if (mainTitle) mainTitle.innerHTML = config.mainTitleHTML;

                // Swap side title
                const sideTitle = document.querySelector('.side-title');
                if (sideTitle) sideTitle.innerHTML = config.sideTitleHTML;

                // Swap heat meter
                const heatFill = document.querySelector('#heat-meter-fill');
                const heatText = document.querySelector('#heat-text');
                if (heatFill) heatFill.style.width = config.heatWidth;
                if (heatText) heatText.textContent  = config.heatText;

                // Re-render menu
                renderMenu(flavor);
            }
        },
        onComplete: () => {
            // Reset transform cleanly
            if (spinInner) spinInner.style.transform = 'rotateZ(0deg) scaleY(1)';
            spinDegZ    = 0;
            isSpinning  = false;
        }
    });

    /* ---- Berry collapse → swap → explode ---- */
    let done = 0;
    berries.forEach((berry, idx) => {
        const bW = berry.offsetWidth  / 2;
        const bH = berry.offsetHeight / 2;
        const cx = window.innerWidth  / 2 - berry.offsetLeft - bW;
        const cy = window.innerHeight / 2 - berry.offsetTop  - bH;
        const startAngle = parseFloat(berry.dataset.angle)  || 0;
        const baseX      = parseFloat(berry.dataset.baseX)  || 0;
        const baseY      = parseFloat(berry.dataset.baseY)  || 0;
        const nextX      = (Math.random() - 0.5) * 200;
        const nextY      = (Math.random() - 0.5) * 200;

        gsap.set(berry, { rotation: startAngle, x: baseX, y: baseY });

        gsap.timeline()
            .to(berry, {
                x: cx, y: cy,
                rotation: startAngle + 45,
                scale: 0.1, opacity: 0,
                duration: 0.5, ease: 'power2.in',
                onComplete: () => {
                    berry.src = config.getBerry(idx);
                    if (heroCenter) heroCenter.style.zIndex = 50;
                }
            })
            .to(berry, { duration: 0.3 })
            .to(berry, {
                x: nextX, y: nextY,
                rotation: startAngle + 90,
                scale: 1, opacity: 1,
                duration: 0.9, ease: 'back.out(1.5)',
                onStart: () => { if (heroCenter) heroCenter.style.zIndex = 1; },
                onComplete: () => {
                    berry.dataset.angle = startAngle + 90;
                    berry.dataset.baseX = nextX;
                    berry.dataset.baseY = nextY;
                    berry.dataset.rx    = 0;
                    berry.dataset.ry    = 0;
                    if (++done === berries.length) isSwitching = false;
                }
            });
    });
}

// ─── Flavor Card Clicks ────────────────────────────────────────
flavorCards.forEach(card => {
    card.addEventListener('click', () => {
        if (isSwitching) return;
        flavorCards.forEach(c => c.classList.remove('active'));
        card.classList.add('active');
        switchFlavor(card.dataset.flavor);
    });
});

// Arrow buttons cycle through cards
document.querySelectorAll('.nav-arrow').forEach(arrow => {
    arrow.addEventListener('click', () => {
        if (isSwitching) return;
        const active = document.querySelector('.flavor-card.active');
        if (!active) return;
        let next = active.nextElementSibling;
        if (!next || !next.classList.contains('flavor-card')) {
            next = document.querySelector('.flavor-card');
        }
        if (next) {
            flavorCards.forEach(c => c.classList.remove('active'));
            next.classList.add('active');
            switchFlavor(next.dataset.flavor);
        }
    });
});

// ─── Berry / Leaf Initialisation ──────────────────────────────
allBerries.forEach((b, i) => {
    b.src              = flavorConfig.burger.getBerry(i);
    b.dataset.rx       = 0;
    b.dataset.ry       = 0;
    b.dataset.baseX    = 0;
    b.dataset.baseY    = 0;
    b.dataset.angle    = Math.random() * 360;
    b.dataset.targetRx = 0;
    b.dataset.targetRy = 0;
});

// ─── Mouse Parallax ────────────────────────────────────────────
let mouse  = { x: 0, y: 0, px: 0, py: 0 };
let smooth = { x: 0, y: 0 };

window.addEventListener('mousemove', e => {
    mouse.x  = e.clientX / window.innerWidth  - 0.5;
    mouse.y  = e.clientY / window.innerHeight - 0.5;
    mouse.px = e.clientX;
    mouse.py = e.clientY;
});

// ─── Animation Loop ────────────────────────────────────────────
function tick() {
    const time = Date.now() * 0.001;
    smooth.x += (mouse.x - smooth.x) * 0.05;
    smooth.y += (mouse.y - smooth.y) * 0.05;

    /*
     * Mouse tilt is applied to the IMAGE directly (X/Y tilt).
     * Z-rotation is applied to spinInner by GSAP — we never write rotateZ here.
     * During spinning, skip the tilt so GSAP has sole control.
     */
    if (productImage && !isSpinning) {
        const ry = smooth.x * 28;
        const rx = -smooth.y * 28;
        productImage.style.transform =
            `rotateY(${ry}deg) rotateX(${rx}deg) translateZ(30px)`;
    }

    // Parallax layers
    if (berriesFG) berriesFG.style.transform = `translate(${smooth.x * 60}px, ${smooth.y * 60}px)`;
    if (berriesBG) berriesBG.style.transform = `translate(${smooth.x * -30}px, ${smooth.y * -30}px)`;
    if (leavesBG)  leavesBG.style.transform  = `translate(${smooth.x * -15}px, ${smooth.y * -15}px)`;

    // Berry floating + mouse repulsion
    if (!isSwitching) {
        allBerries.forEach((berry, i) => {
            const rect = berry.getBoundingClientRect();
            const bx   = rect.left + rect.width  / 2;
            const by   = rect.top  + rect.height / 2;
            const dx   = mouse.px - bx;
            const dy   = mouse.py - by;
            const dist = Math.hypot(dx, dy);

            let trx = 0, try_ = 0;
            if (dist < 400 && dist > 0) {
                const f = (400 - dist) / 400;
                trx  = (dx / dist) * f * -80;
                try_ = (dy / dist) * f * -80;
            }

            let rx    = parseFloat(berry.dataset.rx)    || 0;
            let ry    = parseFloat(berry.dataset.ry)    || 0;
            let angle = parseFloat(berry.dataset.angle) || 0;
            let baseX = parseFloat(berry.dataset.baseX) || 0;
            let baseY = parseFloat(berry.dataset.baseY) || 0;

            rx    += (trx  - rx)  * 0.1;
            ry    += (try_ - ry)  * 0.1;
            angle += 0.2;

            berry.dataset.rx    = rx;
            berry.dataset.ry    = ry;
            berry.dataset.angle = angle;

            const dur      = [5,7,6,8,5.5,6.5,9,11,10][i % 9];
            const phase    = (time + i * 0.7) * (Math.PI * 2 / dur);
            const floatY   = Math.sin(phase) * 15;
            const floatAng = Math.cos(phase) * 6;

            berry.style.transform =
                `translate(${rx + baseX}px, ${ry + baseY + floatY}px) rotate(${angle + floatAng}deg)`;
        });
    }

    // Leaf floating
    document.querySelectorAll('.leaf').forEach((leaf, i) => {
        const dur   = 10 + i * 2;
        const phase = (time + i * 1.2) * (Math.PI * 2 / dur);
        const fy    = Math.sin(phase) * 20;
        const fx    = Math.cos(phase * 0.5) * 15;
        const fa    = Math.sin(phase * 0.3) * 15;
        leaf.style.transform = `translate(${fx}px, ${fy}px) rotate(${fa}deg)`;
    });

    requestAnimationFrame(tick);
}

tick();

// ─── Header Scroll Shrink ──────────────────────────────────────
if (headerEl) {
    const onScroll = () => headerEl.classList.toggle('scrolled', window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
}

// ─── Mobile Menu Toggle ────────────────────────────────────────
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

// ─── Active Nav on Scroll (Intersection Observer) ──────────────
const sections     = document.querySelectorAll('section[id]');
const desktopLinks = document.querySelectorAll('.nav-link');
const allNavLinks  = [...desktopLinks, ...mobileNavLinks];

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const id = entry.target.id;
        allNavLinks.forEach(a => {
            a.classList.toggle('active', a.getAttribute('href') === `#${id}`);
        });
    });
}, { rootMargin: '-30% 0px -50% 0px', threshold: 0 });

sections.forEach(s => observer.observe(s));

// ─── Menu Data & Rendering ─────────────────────────────────────
const menuData = isArabic ? {
    burger: [
        {
            name:  'كلاسيك تشيز برجر',
            desc:  'شريحة لحم أنجوس 100٪، جبن شيدر ذائب، خس، طماطم، صلصة كرافت الخاصة.',
            price: '12.99 دولار',
            img:   'assets/burger/burger.png',
        },
        {
            name:  'دبل سموكي باربيكيو',
            desc:  'شريحتان مشويتان على اللهب، لحم مقدد مدخن، جبن شيدر مزدوج، حلقات بصل مقرمشة، صلصة باربيكيو.',
            price: '15.99 دولار',
            img:   'assets/burger/burger.png',
        },
        {
            name:  'سبايسي هالبينو برجر',
            desc:  'شريحة لحم بقري مشوي على اللهب، جبن بيبر جاك، هالبينو طازج، صلصة شيبوتلي أيولي الحارة.',
            price: '13.49 دولار',
            img:   'assets/burger/burger.png',
        },
    ],
    donut: [
        {
            name:  'دونات الشوكولاتة المغطاة',
            desc:  'تغطية شوكولاتة داكنة غنية، حبيبات سكر ملونة، وعجينة بريوش مخبوزة يدوياً.',
            price: '3.99 دولار',
            img:   'assets/donut/donut.png',
        },
        {
            name:  'بهجة الفراولة',
            desc:  'تغطية فراولة حلوة، رقائق شوكولاتة بيضاء، وشرائح فراولة طازجة.',
            price: '4.49 دولار',
            img:   'assets/donut/donut.png',
        },
        {
            name:  'دونات الكراميل والبراوني',
            desc:  'دونات مغطاة بفتات البراوني الدافئة وصلصة الكراميل المملح.',
            price: '4.99 دولار',
            img:   'assets/donut/donut.png',
        },
    ],
} : {
    burger: [
        {
            name:  'Classic Cheese Burger',
            desc:  '100% Angus beef patty, melted cheddar, lettuce, tomato, special craft sauce.',
            price: '$12.99',
            img:   'assets/burger/burger.png',
        },
        {
            name:  'Double Smoky BBQ',
            desc:  'Two flame-grilled patties, smoked bacon, double cheddar, crispy onion rings, BBQ sauce.',
            price: '$15.99',
            img:   'assets/burger/burger.png',
        },
        {
            name:  'Spicy Jalapeño Burger',
            desc:  'Flame-grilled beef patty, pepper jack, fresh jalapeño slices, spicy chipotle aioli.',
            price: '$13.49',
            img:   'assets/burger/burger.png',
        },
    ],
    donut: [
        {
            name:  'Glazed Chocolate Donut',
            desc:  'Rich dark chocolate glaze, colorful sprinkles, soft artisan brioche dough.',
            price: '$3.99',
            img:   'assets/donut/donut.png',
        },
        {
            name:  'Strawberry Delight',
            desc:  'Sweet strawberry frosting, white chocolate shavings, fresh strawberry slices.',
            price: '$4.49',
            img:   'assets/donut/donut.png',
        },
        {
            name:  'Caramel Brownie Donut',
            desc:  'Glazed donut topped with warm brownie crumble and a salted caramel drizzle.',
            price: '$4.99',
            img:   'assets/donut/donut.png',
        },
    ],
};

function renderMenu(flavor) {
    const grid = document.querySelector('#menu-grid');
    if (!grid) return;
    grid.innerHTML = '';

    (menuData[flavor] || []).forEach((item, i) => {
        const card = document.createElement('div');
        card.className = 'menu-card';
        card.style.opacity   = '0';
        card.style.transform = 'translateY(24px)';

        const btnText = isArabic ? 'أضف للطلب' : 'Add to Order';
        card.innerHTML = `
            <div class="menu-card-img-wrap">
                <img class="menu-card-img" src="${item.img}" alt="${item.name}" />
            </div>
            <h3 class="menu-card-name">${item.name}</h3>
            <p class="menu-card-desc">${item.desc}</p>
            <div class="menu-card-footer">
                <span class="menu-card-price">${item.price}</span>
                <button class="menu-card-btn">${btnText}</button>
            </div>
        `;

        grid.appendChild(card);

        gsap.to(card, {
            opacity: 1,
            y: 0,
            duration: 0.5,
            delay: i * 0.12,
            ease: 'power2.out',
        });
    });
}

// Initial render
renderMenu('burger');
