/* ============================================================
   AL-SAADI RESTAURANT — app.js
   Pure Vanilla JS, no framework dependencies
   ============================================================ */

'use strict';

// ─── DOM References ────────────────────────────────────────────
const productImage   = document.querySelector('#product-image');
const spinInner      = document.querySelector('#product-spin-inner');   // Y-spin wrapper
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
let isSpinning   = false;   // true while Y-axis spin is playing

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
        heatText:      isArabic ? 'حار ٤٥٪' : '45% Heat',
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
            ? `<span class="title-outline">حلويات</span><br><span class="title-gradient">مبتكرة</span>`
            : `<span class="title-outline">Innovative</span><br><span class="title-gradient">Sweets</span>`,
        sideTitleHTML: isArabic 
            ? `<span class="title-outline">محلاة</span><br>بالعسل`
            : `<span class="title-outline">Sweetly</span><br>Glazed`,
        themeClass:    'donut-theme',
        heatWidth:     '10%',
        heatText:      isArabic ? 'حلو ١٠٠٪' : '100% Sweet',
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
 *   • spinInner  — rotates on Y-axis (true 3D coin flip).
 *                  Image is swapped at 270° (when edge-on and invisible).
 *   • productImg — receives mouse-tilt X/Y via requestAnimationFrame.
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

    /* ---- Y-axis spin (720°, horizontal coin flip) ---- */
    const spinObj = { deg: 0 };
    let swapDone  = false;

    function applySpinTransform(deg) {
        if (!spinInner) return;
        spinInner.style.transform = `rotateY(${deg}deg)`;
    }

    gsap.to(spinObj, {
        deg: 720,
        duration: 1.4,
        ease: 'power3.inOut',
        onUpdate: function () {
            const d = spinObj.deg;
            applySpinTransform(d);

            // Swap image src at 270° (completely flat and edge-on to the screen)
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

                // Re-render menu and ingredients dynamically
                renderMenu(flavor);
                renderIngredients(flavor);
            }
        },
        onComplete: () => {
            // Reset transform cleanly
            if (spinInner) spinInner.style.transform = 'rotateY(0deg)';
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

    // Mouse tilt applied directly to image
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

// ─── Menu & Ingredients Data (Localized) ───────────────────────
const menuData = isArabic ? {
    burger: [
        {
            name:  'برجر الحاشي الفاخر',
            desc:  'لحم حاشي بلدي طازج يومياً، متبل بخلطة السعدي الخاصة، مع الجبن وجبن الشيدر والجرجير بصلصة التمر العضوية.',
            price: '٤٥ ريال',
            img:   'assets/burger/burger.png',
        },
        {
            name:  'دبل نجدي مدخن',
            desc:  'شريحتان من لحم الأنجوس البلدي المشوي على حطب الغضا، جبنة ذائبة مزدوجة، بصل مكرمل، صلصة باربيكيو نجدية.',
            price: '٥٥ ريال',
            img:   'assets/burger/burger.png',
        },
        {
            name:  'برجر الحجاز الحار',
            desc:  'شريحة لحم مشوية، جبن بيبر جاك، مع صوص المعبوج الحار الحجازي وشرائح فلفل حار طازجة.',
            price: '٤٨ ريال',
            img:   'assets/burger/burger.png',
        },
    ],
    donut: [
        {
            name:  'دونات الزعفران والهيل الذهبية',
            desc:  'دونات بريوش هشة ومقلية بلون ذهبي، مغطاة بجلينق الزعفران الفاخر النقيل وكريمة الهيل السعودية.',
            price: '١٥ ريال',
            img:   'assets/donut/donut.png',
        },
        {
            name:  'بهجة تمر خلاص وعسل السدر',
            desc:  'عجينة هشة مغطاة بدبس تمر خلاص الأحساء وعسل السدر الأصلي مع رشة فستق مقرمشة.',
            price: '١٨ ريال',
            img:   'assets/donut/donut.png',
        },
        {
            name:  'دونات الكليجة والكراميل',
            desc:  'دونات مبتكرة مغمورة بنكهة بهارات الكليجة القصيمية، الليمون الأسود، والكراميل المملح اللذيذ.',
            price: '١٦ ريال',
            img:   'assets/donut/donut.png',
        },
    ],
} : {
    burger: [
        {
            name:  'Signature Camel Burger',
            desc:  'Fresh local camel meat, seasoned with Al-Saadi traditional spices, melted cheese, and dates glaze.',
            price: '45 SAR',
            img:   'assets/burger/burger.png',
        },
        {
            name:  'Smoky Najdi BBQ',
            desc:  'Two flame-grilled Angus beef patties smoked over natural coals, double cheese, and Najdi BBQ sauce.',
            price: '55 SAR',
            img:   'assets/burger/burger.png',
        },
        {
            name:  'Spicy Hijazi Burger',
            desc:  'Flame-grilled beef patty, spicy pepper jack, with Hijazi Maabouj hot chili sauce and jalapeño.',
            price: '48 SAR',
            img:   'assets/burger/burger.png',
        },
    ],
    donut: [
        {
            name:  'Saffron & Cardamom Donut',
            desc:  'Light brioche donut glazed with organic saffron icing and premium local cardamom cream.',
            price: '15 SAR',
            img:   'assets/donut/donut.png',
        },
        {
            name:  'Khalas Dates & Sidr Honey',
            desc:  'Glazed donut topped with premium Al-Ahsa Khalas dates syrup, Sidr honey, and crushed pistachios.',
            price: '18 SAR',
            img:   'assets/donut/donut.png',
        },
        {
            name:  'Kleeja Spice Caramel',
            desc:  'Innovative donut infused with القصيم (Qassim) Kleeja spices, black lemon, and salted caramel sauce.',
            price: '16 SAR',
            img:   'assets/donut/donut.png',
        },
    ],
};

const ingredientsData = isArabic ? {
    burger: [
        { emoji: '🥩', title: 'لحم حاشي وبلدي طازج', desc: 'لحم حاشي وأنجوس طازج يومياً من مزارعنا لضمان أعلى جودة وطراوة.' },
        { emoji: '🧀', title: 'شيدر نجدية ذائبة', desc: 'جبنة شيدر غنية ومعتقة تذوب بمثالية فوق اللحم المشوي لمذاق كريمي فاخر.' },
        { emoji: '🥬', title: 'خضار القصيم العضوية', desc: 'خضروات وخس مقطوف طازجاً من مزارع القصيم ليمنحك قرمشة طبيعية.' },
        { emoji: '🌶️', title: 'معبوج السعدي الحار', desc: 'صلصة المعبوج التقليدية الحارة المحضرة يدوياً لإضافة نفحة حجازية حارة ممتازة.' }
    ],
    donut: [
        { emoji: '🌾', title: 'دقيق القمح النقي', desc: 'عجينة بريوش خفيفة مخبوزة يدوياً يومياً لضمان قوام خفيف وذهبي مثالي.' },
        { emoji: '🍯', title: 'دبس خلاص وعسل السدر', desc: 'كراميل طبيعي فاخر محضر من عسل تمر خلاص الأحساء وعسل السدر الطبيعي.' },
        { emoji: '🌸', title: 'زعفران نقيل وهيل', desc: 'تغطية كريمية معطرة بالزعفران السعودي الأصلي ولمسة من ماء الورد التراثي.' },
        { emoji: '🥜', title: 'فستق حلبي محمص', desc: 'فتات فستق مقرمش لإضفاء مظهر ملكي ونكهة مكسرات غنية ومثيرة.' }
    ]
} : {
    burger: [
        { emoji: '🥩', title: 'Local Camel & Angus Beef', desc: 'Fresh local meat sourced daily from Najdi farms to guarantee premium tenderness.' },
        { emoji: '🧀', title: 'Melted Najdi Cheddar', desc: 'Rich, aged cheddar cheese melted perfectly over flame-grilled patties for a creamy finish.' },
        { emoji: '🥬', title: 'Fresh Qassim Vegetables', desc: 'Organic green leaf veggies harvested daily from sustainable Qassim farms.' },
        { emoji: '🌶️', title: 'Authentic Al-Saadi Maabouj', desc: 'Traditional handcrafted hot chili sauce that adds a bold and fiery Hijazi kick.' }
    ],
    donut: [
        { emoji: '🌾', title: 'Pure Wheat Flour', desc: 'Light and airy brioche dough handcrafted and baked fresh daily for a golden finish.' },
        { emoji: '🍯', title: 'Khalas Date & Sidr Honey', desc: 'Natural golden glaze made from premium Al-Ahsa Khalas dates and Sidr honey.' },
        { emoji: '🌸', title: 'Saffron & Rosewater', desc: 'Creamy glaze infused with premium Saudi saffron threads and natural rosewater.' },
        { emoji: '🥜', title: 'Roasted Pistachios', desc: 'Crunchy roasted pistachios sprinkled over the glaze to complete the royal taste.' }
    ]
};

// ─── Dynamic Renderers ──────────────────────────────────────────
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

function renderIngredients(flavor) {
    const grid = document.querySelector('#ingredients-grid');
    if (!grid) return;
    grid.innerHTML = '';

    (ingredientsData[flavor] || []).forEach((item, i) => {
        const card = document.createElement('div');
        card.className = 'glass-card';
        card.style.opacity   = '0';
        card.style.transform = 'translateY(24px)';

        card.innerHTML = `
            <div class="card-emoji">${item.emoji}</div>
            <h3 class="card-title">${item.title}</h3>
            <p class="card-desc">${item.desc}</p>
        `;

        grid.appendChild(card);

        gsap.to(card, {
            opacity: 1,
            y: 0,
            duration: 0.5,
            delay: i * 0.1,
            ease: 'power2.out',
        });
    });
}

// Initial render
renderMenu('burger');
renderIngredients('burger');
