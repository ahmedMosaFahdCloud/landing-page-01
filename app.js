const productImage = document.querySelector('#product-image');
const berriesFG = document.querySelector('.berries-container');
const berriesBG = document.querySelector('.berries-container-bg');
const leavesBG = document.querySelector('.leaves-container');
const allBerries = document.querySelectorAll('.berry');
const cards = document.querySelectorAll('.card');
let isSwitching = false;
let switchSpin = 0;

const flavorConfig = {
    burger: {
        innerColor: '#c2410c',
        midColor: '#78350f',
        outerColor: '#1c1917',
        imageSrc: 'assets/burger/burger.png',
        imageAlt: 'Gourmet Burger 3D Render',
        mainTitle: '<span class="outline text-transparent">Gourmet</span><br><span class="bg-gradient-to-r from-white via-amber-100 to-amber-300 bg-clip-text text-transparent">Burger</span>',
        sideTitle: '<span class="outline">Flawlessly</span><br>Grilled',
        themeClass: 'burger-theme',
        heatWidth: '45%',
        heatText: '45%',
        getBerry: (idx) => idx % 2 === 0 ? 'assets/burger/tomato.png' : 'assets/burger/onion.png',
        leafSrc: 'assets/burger/lettuce.png'
    },
    donut: {
        innerColor: '#db2777',
        midColor: '#831843',
        outerColor: '#1c1917',
        imageSrc: 'assets/donut/donut.png',
        imageAlt: 'Glazed Donut 3D Render',
        mainTitle: '<span class="outline text-transparent">Gourmet</span><br><span class="bg-gradient-to-r from-white via-pink-100 to-pink-300 bg-clip-text text-transparent">Donut</span>',
        sideTitle: '<span class="outline">Sweetly</span><br>Glazed',
        themeClass: 'donut-theme',
        heatWidth: '10%',
        heatText: 'Sweet',
        getBerry: (idx) => idx % 2 === 0 ? 'assets/donut/cherry.png' : 'assets/donut/chocolate-curl.png',
        leafSrc: 'assets/donut/cherry.png'
    }
};

const getBerrySrc = (flavor, index) => {
    const config = flavorConfig[flavor] || flavorConfig.burger;
    return config.getBerry(index);
};

// Preload images
const preloadedImages = [
    'assets/burger/burger.png',
    'assets/burger/tomato.png',
    'assets/burger/onion.png',
    'assets/burger/lettuce.png',
    'assets/donut/donut.png',
    'assets/donut/cherry.png',
    'assets/donut/chocolate-curl.png'
];
preloadedImages.forEach(src => {
    const img = new Image();
    img.src = src;
});

cards.forEach(card => {
    card.addEventListener('click', () => {
        if (isSwitching) return;
        cards.forEach(c => c.classList.remove('active'));
        card.classList.add('active');
        const flavor = card.dataset.flavor;
        switchFlavor(flavor);
    });
});

const navArrows = document.querySelectorAll('.nav-arrow');
navArrows.forEach(arrow => {
    arrow.addEventListener('click', () => {
        if (isSwitching) return;
        const activeCard = document.querySelector('.card.active');
        if (!activeCard) return;
        
        let nextCard = activeCard.nextElementSibling;
        if (!nextCard || !nextCard.classList.contains('card')) {
            nextCard = activeCard.parentElement.firstElementChild;
        }
        
        if (nextCard && nextCard.classList.contains('card')) {
            cards.forEach(c => c.classList.remove('active'));
            nextCard.classList.add('active');
            const flavor = nextCard.dataset.flavor;
            switchFlavor(flavor);
        }
    });
});

async function switchFlavor(flavor) {
    if (isSwitching) return;
    const config = flavorConfig[flavor];
    if (!config) return;
    isSwitching = true;
    
    const body = document.body;
    const berries = document.querySelectorAll('.berry');
    const heroCenter = document.querySelector('.hero-center');

    gsap.to(body, {
        '--bg-inner': config.innerColor,
        '--bg-mid': config.midColor,
        '--bg-outer': config.outerColor,
        duration: 1.5,
        ease: 'power2.inOut'
    });

    const spinObj = { val: 0, blur: 0 };
    gsap.to(spinObj, {
        val: 360,
        blur: 15,
        duration: 0.6,
        ease: 'power2.in',
        onUpdate: () => {
            switchSpin = spinObj.val;
            if (productImage) {
                productImage.style.filter = `blur(${spinObj.blur}px)`;
            }
        },
        onComplete: async () => {
            // Remove old theme classes and add the new one
            Object.keys(flavorConfig).forEach(f => {
                body.classList.remove(flavorConfig[f].themeClass);
            });
            body.classList.add(config.themeClass);
            
            if (productImage) {
                productImage.src = config.imageSrc;
                productImage.alt = config.imageAlt;
            }
            
            // Dynamically swap the background leaves
            document.querySelectorAll('.leaf').forEach(leaf => {
                leaf.src = config.leafSrc;
            });
            
            // Dynamically swap the menu items
            renderMenu(flavor);
            
            const mainTitle = document.querySelector('#main-title');
            if (mainTitle && config.mainTitle) {
                mainTitle.innerHTML = config.mainTitle;
            }
            
            const sideTitle = document.querySelector('.side-title');
            if (sideTitle) {
                sideTitle.innerHTML = config.sideTitle;
            }
            
            const heatMeter = document.querySelector('#heat-meter-fill');
            if (heatMeter) heatMeter.style.width = config.heatWidth;
            const heatMeterHeader = heatMeter ? heatMeter.parentElement.previousElementSibling : null;
            if (heatMeterHeader) heatMeterHeader.lastElementChild.textContent = config.heatText;

            gsap.to(spinObj, {
                val: 720,
                blur: 0,
                duration: 1.5,
                ease: 'back.out(0.7)',
                onUpdate: () => {
                    switchSpin = spinObj.val;
                    if (productImage) {
                        productImage.style.filter = `blur(${spinObj.blur}px)`;
                    }
                },
                onComplete: () => {
                    switchSpin = 0;
                    if (productImage) {
                        productImage.style.filter = 'none';
                    }
                }
            });
        }
    });

    let completedBerries = 0;
    berries.forEach((berry, idx) => {
        const bW = berry.offsetWidth / 2;
        const bH = berry.offsetHeight / 2;
        const centerX = (window.innerWidth / 2 - berry.offsetLeft - bW);
        const centerY = (window.innerHeight / 2 - berry.offsetTop - bH);

        const startAngle = parseFloat(berry.dataset.angle) || 0;
        const currentBaseX = parseFloat(berry.dataset.baseX) || 0;
        const currentBaseY = parseFloat(berry.dataset.baseY) || 0;

        const nextBaseX = (Math.random() - 0.5) * 200;
        const nextBaseY = (Math.random() - 0.5) * 200;

        gsap.set(berry, {
            rotation: startAngle,
            x: currentBaseX,
            y: currentBaseY
        });

        const berryTl = gsap.timeline();

        berryTl.to(berry, {
            x: centerX,
            y: centerY,
            rotation: startAngle + 45,
            scale: 0.1,
            opacity: 0,
            duration: 0.5,
            ease: 'power2.in',
            onComplete: () => {
                berry.src = getBerrySrc(flavor, idx);
                heroCenter.style.zIndex = 50;
            }
        })
        .to(berry, {
            duration: 0.3
        })
        .to(berry, {
            onStart: () => {
                heroCenter.style.zIndex = 1;
            },
            x: nextBaseX,
            y: nextBaseY,
            rotation: startAngle + 90,
            scale: 1,
            opacity: 1,
            duration: 0.9,
            ease: 'back.out(1.5)',
            onComplete: () => {
                berry.dataset.angle = startAngle + 90;
                berry.dataset.baseX = nextBaseX;
                berry.dataset.baseY = nextBaseY;
                berry.dataset.rx = 0;
                berry.dataset.ry = 0;

                completedBerries++;
                if (completedBerries === berries.length) {
                    isSwitching = false;
                }
            }
        });
    });
}

allBerries.forEach((b, i) => {
    b.src = getBerrySrc('burger', i);
    b.dataset.rx = 0; b.dataset.ry = 0; b.dataset.angle = Math.random() * 360;
    b.dataset.baseX = 0; b.dataset.baseY = 0;
    b.dataset.targetRx = 0; b.dataset.targetRy = 0;
});

let mouse = { x: 0, y: 0, px: 0, py: 0 };
let currentMouse = { x: 0, y: 0 };

window.addEventListener('mousemove', (e) => {
    mouse.x = (e.clientX / window.innerWidth) - 0.5;
    mouse.y = (e.clientY / window.innerHeight) - 0.5;
    mouse.px = e.clientX;
    mouse.py = e.clientY;
});

function animate() {
    const time = Date.now() * 0.001;
    currentMouse.x += (mouse.x - currentMouse.x) * 0.05;
    currentMouse.y += (mouse.y - currentMouse.y) * 0.05;

    if (productImage) {
        const rotateY = currentMouse.x * 35;
        const rotateX = -currentMouse.y * 35;
        const translateZ = 30;
        productImage.style.transform = `rotateY(${rotateY}deg) rotateX(${rotateX}deg) rotateZ(${switchSpin}deg) translateZ(${translateZ}px)`;
    }

    berriesFG.style.transform = `translate(${currentMouse.x * 60}px, ${currentMouse.y * 60}px)`;
    berriesBG.style.transform = `translate(${currentMouse.x * -30}px, ${currentMouse.y * -30}px)`;
    leavesBG.style.transform = `translate(${currentMouse.x * -15}px, ${currentMouse.y * -15}px)`;

    if (!isSwitching) {
        allBerries.forEach((berry, i) => {
            const berryRect = berry.getBoundingClientRect();
            const berryX = berryRect.left + berryRect.width / 2;
            const berryY = berryRect.top + berryRect.height / 2;

            const diffX = mouse.px - berryX;
            const diffY = mouse.py - berryY;
            const distance = Math.sqrt(diffX * diffX + diffY * diffY);

            let targetRx = 0, targetRy = 0, speedMult = 1;

            if (distance < 400) {
                const force = (400 - distance) / 400;
                targetRx = (diffX / distance) * force * -80;
                targetRy = (diffY / distance) * force * -80;
                speedMult = 1 + force * 5;
            }

            let rx = parseFloat(berry.dataset.rx) || 0;
            let ry = parseFloat(berry.dataset.ry) || 0;
            let angle = parseFloat(berry.dataset.angle) || 0;
            let baseX = parseFloat(berry.dataset.baseX) || 0;
            let baseY = parseFloat(berry.dataset.baseY) || 0;

            rx += (targetRx - rx) * 0.1;
            ry += (targetRy - ry) * 0.1;
            angle += 0.2 * speedMult;

            berry.dataset.rx = rx;
            berry.dataset.ry = ry;
            berry.dataset.angle = angle;

            const dur = [5, 7, 6, 8, 5.5, 6.5, 9, 11, 10][i % 9];
            const phase = (time + i * 0.7) * (Math.PI * 2 / dur);
            const floatY = Math.sin(phase) * 15;
            const floatAngle = Math.cos(phase) * 6;

            berry.style.transform = `translate(calc(${rx + baseX}px), calc(${ry + baseY}px + ${floatY}px)) rotate(calc(${angle}deg + ${floatAngle}deg))`;
        });
    }

    document.querySelectorAll('.leaf').forEach((leaf, i) => {
        const dur = 10 + i * 2;
        const phase = (time + i * 1.2) * (Math.PI * 2 / dur);
        const floatY = Math.sin(phase) * 20;
        const floatX = Math.cos(phase * 0.5) * 15;
        const floatAngle = Math.sin(phase * 0.3) * 15;
        leaf.style.transform = `translate(${floatX}px, ${floatY}px) rotate(${floatAngle}deg)`;
    });

    requestAnimationFrame(animate);
}

animate();

// Intersection Observer for Active Nav State during scroll
const sections = document.querySelectorAll('section');
const navItems = document.querySelectorAll('.nav-item');
const mobileNavItems = document.querySelectorAll('.mobile-nav-item');

const observerOptions = {
    root: null,
    rootMargin: '-30% 0px -50% 0px',
    threshold: 0
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            
            // Highlight Desktop Nav Items
            navItems.forEach(item => {
                if (item.getAttribute('href') === `#${id}`) {
                    item.classList.add('active');
                } else {
                    item.classList.remove('active');
                }
            });
            
            // Highlight Mobile Nav Items
            mobileNavItems.forEach(item => {
                if (item.getAttribute('href') === `#${id}`) {
                    item.classList.add('active');
                } else {
                    item.classList.remove('active');
                }
            });
        }
    });
}, observerOptions);

sections.forEach(section => {
    observer.observe(section);
});

// Mobile Hamburger Menu Toggling
const menuToggleBtn = document.querySelector('.menu-toggle-btn');
const mobileMenuOverlay = document.querySelector('.mobile-menu-overlay');

if (menuToggleBtn && mobileMenuOverlay) {
    menuToggleBtn.addEventListener('click', () => {
        menuToggleBtn.classList.toggle('open');
        mobileMenuOverlay.classList.toggle('open');
        
        // Prevent body scroll when menu is open
        if (mobileMenuOverlay.classList.contains('open')) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
    });
}

// Close mobile overlay on clicking any mobile nav link
mobileNavItems.forEach(item => {
    item.addEventListener('click', () => {
        if (menuToggleBtn && mobileMenuOverlay) {
            menuToggleBtn.classList.remove('open');
            mobileMenuOverlay.classList.remove('open');
            document.body.style.overflow = '';
        }
    });
});

// Toggle .scrolled class on header when page scrolls
const headerEl = document.querySelector('.header');
if (headerEl) {
    const checkScroll = () => {
        if (window.scrollY > 20) {
            headerEl.classList.add('scrolled');
        } else {
            headerEl.classList.remove('scrolled');
        }
    };
    window.addEventListener('scroll', checkScroll);
    checkScroll(); // Check on load
}

// Menu Database and Dynamic Rendering
const menuData = {
    burger: [
        {
            name: "Classic Cheese Burger",
            description: "100% Angus beef patty, melted cheddar, lettuce, tomato, special craft sauce.",
            price: "$12.99",
            image: "assets/burger/burger.png"
        },
        {
            name: "Double Smoky BBQ",
            description: "Two flame-grilled patties, smoked bacon, double cheddar, crispy onion rings, BBQ sauce.",
            price: "$15.99",
            image: "assets/burger/burger.png"
        },
        {
            name: "Spicy Jalapeno Burger",
            description: "Flame-grilled beef patty, pepper jack, fresh jalapeno slices, spicy chipotle aioli.",
            price: "$13.49",
            image: "assets/burger/burger.png"
        }
    ],
    donut: [
        {
            name: "Glazed Chocolate Donut",
            description: "Rich dark chocolate glaze, colorful sprinkles, soft artisan brioche dough.",
            price: "$3.99",
            image: "assets/donut/donut.png"
        },
        {
            name: "Strawberry Delight",
            description: "Sweet strawberry frosting, white chocolate shavings, fresh strawberry slices.",
            price: "$4.49",
            image: "assets/donut/donut.png"
        },
        {
            name: "Caramel Brownie Donut",
            description: "Glazed donut topped with warm brownie crumble and a salted caramel drizzle.",
            price: "$4.99",
            image: "assets/donut/donut.png"
        }
    ]
};

function renderMenu(flavor) {
    const menuGrid = document.querySelector('#menu-grid');
    if (!menuGrid) return;
    
    // Clear current items
    menuGrid.innerHTML = '';
    
    const items = menuData[flavor] || [];
    items.forEach((item, index) => {
        const card = document.createElement('div');
        card.className = 'group p-8 text-center flex flex-col gap-4 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-md hover:border-accent hover:-translate-y-2 hover:shadow-xl hover:shadow-accent/5 transition-all duration-300 relative overflow-hidden';
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        
        card.innerHTML = `
            <div class="w-full max-w-[180px] h-[180px] mx-auto flex items-center justify-center relative">
                <img class="w-full h-auto max-h-[170px] object-contain transition-transform duration-500 will-change-transform mix-blend-screen filter drop-shadow-[0_15px_25px_rgba(0,0,0,0.4)] group-hover:scale-110 group-hover:rotate-6" src="${item.image}" alt="${item.name}">
            </div>
            <h3 class="font-display font-bold text-2xl text-white">${item.name}</h3>
            <p class="text-white/60 text-sm leading-relaxed flex-grow">${item.description}</p>
            <div class="flex items-center justify-between w-full mt-4 border-t border-white/5 pt-4">
                <span class="font-display font-black text-2xl text-accent">${item.price}</span>
                <button class="px-6 py-2.5 rounded-full bg-white/10 hover:bg-accent hover:text-black border border-white/10 hover:border-accent text-white font-semibold text-xs tracking-wider uppercase cursor-pointer transition-all hover:-translate-y-0.5 shadow-md">Add to Order</button>
            </div>
        `;
        
        menuGrid.appendChild(card);
        
        // Animate in using GSAP
        gsap.to(card, {
            opacity: 1,
            y: 0,
            duration: 0.5,
            delay: index * 0.15,
            ease: 'power2.out'
        });
    });
}

// Initial Menu Render on page load
renderMenu('burger');

