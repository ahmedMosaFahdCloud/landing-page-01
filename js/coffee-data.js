/**
 * coffee-data.js
 * Comprehensive translation and dynamic database system for Ben Brazil Coffee
 * Free of emojis in data fields.
 */

'use strict';

const BEN_BRAZIL_DATA = (() => {

  const translations = {}; // Loaded dynamically from translations.json

  // ─── HERO FLAVOR/PRODUCT CONFIGURATION ──────────────────────────────────────
  const heroFlavors = {
    espresso: {
      ar: {
        titleHTML: '<span class="title-outline">إسبريسو</span><br/><span class="title-gradient">فاخرة</span>',
        sideHTML: '<span class="title-outline">محمص</span><br/>بإتقان',
        alt: 'إسبريسو برازيلية فاخرة',
      },
      en: {
        titleHTML: '<span class="title-outline">Premium</span><br/><span class="title-gradient">Espresso</span>',
        sideHTML: '<span class="title-outline">Roasted</span><br/>Perfectly',
        alt: 'Premium Brazilian Espresso',
      },
      imageSrc: 'assets/coffee/espresso.svg',
      innerColor: '#6b4f2c',
      midColor: '#36230f',
      outerColor: '#0a0705',
    },
    beans: {
      ar: {
        titleHTML: '<span class="title-outline">حبوب</span><br/><span class="title-gradient">أصيلة</span>',
        sideHTML: '<span class="title-outline">برازيلي</span><br/>خالص',
        alt: 'حبوب بن برازيلي كاملة طازجة',
      },
      en: {
        titleHTML: '<span class="title-outline">Authentic</span><br/><span class="title-gradient">Beans</span>',
        sideHTML: '<span class="title-outline">Pure</span><br/>Brazilian',
        alt: 'Whole fresh Brazilian coffee beans',
      },
      imageSrc: 'assets/coffee/beans.svg',
      innerColor: '#4f311c',
      midColor: '#2b1406',
      outerColor: '#0a0705',
    },
    cold: {
      ar: {
        titleHTML: '<span class="title-outline">قهوة</span><br/><span class="title-gradient">باردة</span>',
        sideHTML: '<span class="title-outline">بارد</span><br/>ومنعش',
        alt: 'قهوة باردة كولد برو مثلجة',
      },
      en: {
        titleHTML: '<span class="title-outline">Cold</span><br/><span class="title-gradient">Brew</span>',
        sideHTML: '<span class="title-outline">Iced</span><br/>& Refreshing',
        alt: 'Iced refreshing Cold Brew coffee',
      },
      imageSrc: 'assets/coffee/cold.svg',
      innerColor: '#254a6b',
      midColor: '#102538',
      outerColor: '#0a0705',
    }
  };

  // ─── PRODUCTS DATA (EMOJI FREE) ──────────────────────────────────────────────
  const products = {
    cups: {
      ar: [
        { id: 'c-1', name: 'لاتيه الهيل السعودي المميز', origin: 'نجد', roast: 'متوسط', weight: 'كوب كبير', price: 26, priceLabel: '٢٦ ريال', desc: 'إسبريسو غنية ممزوجة بحليب كريمي دافئ بنكهة الهيل الطبيعي الفاخر ورشة من الزعفران الكشميري الحر.', img: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?w=600&auto=format&fit=crop&q=80', tags: ['هيل طبيعي', 'زعفران حر', 'حليب كريمي'], badge: 'الأكثر مبيعاً' },
        { id: 'c-2', name: 'قهوة دلة شقراء تقليدية', origin: 'القصيم', roast: 'خفيف', weight: 'دلة متوسطة', price: 35, priceLabel: '٣٥ ريال', desc: 'القهوة السعودية الأصيلة المحضرة على أصولها بالهيل والقرنفل والزعفران، تقدم دافئة مع حبات تمر خلاص الأحساء الفاخر.', img: 'https://images.unsplash.com/photo-1579888944880-d98341245703?w=600&auto=format&fit=crop&q=80', tags: ['بهار قهوة', 'دلة نحاسية', 'تمر خلاص'], badge: 'ضيافة ملكية' },
        { id: 'c-3', name: 'ماكياتو كراميل التمر المحلى', origin: 'الأحساء', roast: 'متوسط غامق', weight: 'كوب متوسط', price: 28, priceLabel: '٢٨ ريال', desc: 'إسبريسو قوية تعلوها طبقة رغوية كثيفة ومحلاة بصوص كراميل تمر خلاص الأحساء الطبيعي المحضر منزلياً.', img: 'https://images.unsplash.com/photo-1485808191679-5f86510681a2?w=600&auto=format&fit=crop&q=80', tags: ['كراميل تمر', 'رغوة كثيفة', 'إسبريسو مزدوجة'], badge: 'جديد' }
      ],
      en: [
        { id: 'c-1', name: 'Specialty Saudi Cardamom Latte', origin: 'Najd', roast: 'Medium', weight: 'Large Cup', price: 26, priceLabel: '26 SAR', desc: 'Rich espresso combined with warm steamed milk infused with natural organic cardamom and real saffron.', img: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?w=600&auto=format&fit=crop&q=80', tags: ['Real Saffron', 'Organic Cardamom', 'Creamy'], badge: 'Best Seller' },
        { id: 'c-2', name: 'Traditional Dallah Brew', origin: 'Qassim', roast: 'Light', weight: 'Medium Pot', price: 35, priceLabel: '35 SAR', desc: 'Authentic golden Saudi coffee brewed traditionally with saffron, cardamom and cloves. Served with premium Khalas dates.', img: 'https://images.unsplash.com/photo-1579888944880-d98341245703?w=600&auto=format&fit=crop&q=80', tags: ['Cloves', 'Traditional Dallah', 'Khalas Dates'], badge: 'Royal Service' },
        { id: 'c-3', name: 'Caramel Date Macchiato', origin: 'Al-Ahsa', roast: 'Medium Dark', weight: 'Medium Cup', price: 28, priceLabel: '28 SAR', desc: 'Bold espresso with a layer of dense foam, naturally sweetened with artisanal Al-Ahsa date caramel sauce.', img: 'https://images.unsplash.com/photo-1485808191679-5f86510681a2?w=600&auto=format&fit=crop&q=80', tags: ['Date Caramel', 'Rich Foam', 'Double Espresso'], badge: 'New' }
      ]
    },
    beans: {
      ar: [
        { id: 'b-1', name: 'بن الأحساء الفاخر (شقراء)', origin: 'مزارع الهضاب', roast: 'خفيف', weight: '٢٥٠ جرام', price: 68, priceLabel: '٦٨ ريال', desc: 'حبوب بن برازيلية منتقاة ومحمصة بأسلوب فريد يلائم تحضير القهوة السعودية الشقراء بنكهتها الأصلية الأصيلة.', img: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=600&auto=format&fit=crop&q=80', tags: ['شقراء سعودية', 'ارتفاعات عالية', 'مباشر'], badge: 'خلطة مميزة' },
        { id: 'b-2', name: 'خلطة ميناس بالهيل العطري', origin: 'ميناس جيرايس', roast: 'متوسط خفيف', weight: '٢٥٠ جرام', price: 72, priceLabel: '٧٢ ريال', desc: 'حبوب إسبيريسو ممتازة مغسولة ومحمصة بعناية ومطعمة برائحة الهيل البلدي لإضافة لمسة نجدية عريقة لكوبك اليومي.', img: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=600&auto=format&fit=crop&q=80', tags: ['عطري', 'ميناس جيرايس', 'خلطة نجدية'], badge: 'رائج' },
        { id: 'b-3', name: 'بن نجد سبيشيالتي (معالجة مجففة)', origin: 'سانتا كاتارينا', roast: 'متوسط', weight: '٢٥٠ جرام', price: 88, priceLabel: '٨٨ ريال', desc: 'حبوب سبيشيالتي ذات تقييم ٨٨+ مجففة تحت أشعة الشمس البرازيلية الدافئة، تتميز بإيحاءات الشوكولاتة والتين المجفف.', img: 'https://images.unsplash.com/photo-1551862792-a8c9bed1b0f3?w=600&auto=format&fit=crop&q=80', tags: ['٨٨+ تقييم', 'شوكولاتة وتين', 'مجففة طبيعياً'], badge: 'فاخرة جداً' }
      ],
      en: [
        { id: 'b-1', name: 'Al-Ahsa Premium Light Roast', origin: 'Highland Farms', roast: 'Light', weight: '250g', price: 68, priceLabel: '68 SAR', desc: 'Brazilian specialty beans roasted to perfection specifically for brewing golden Arabic coffee with authentic aromas.', img: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=600&auto=format&fit=crop&q=80', tags: ['Golden Arabic', 'Highland', 'Direct Farm'], badge: 'Special Blend' },
        { id: 'b-2', name: 'Minas Cardamom Infused Beans', origin: 'Minas Gerais', roast: 'Medium Light', weight: '250g', price: 72, priceLabel: '72 SAR', desc: 'Excellent washed espresso beans, carefully roasted and delicately touched with organic local cardamoms.', img: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=600&auto=format&fit=crop&q=80', tags: ['Aromatic', 'Minas Gerais', 'Traditional Spice'], badge: 'Trending' },
        { id: 'b-3', name: 'Najd Specialty Natural Beans', origin: 'Santa Catarina', roast: 'Medium', weight: '250g', price: 88, priceLabel: '88 SAR', desc: 'Sun-dried natural processed 88+ specialty beans featuring notes of rich chocolate and sun-ripened dry figs.', img: 'https://images.unsplash.com/photo-1551862792-a8c9bed1b0f3?w=600&auto=format&fit=crop&q=80', tags: ['88+ Score', 'Rich Fig Notes', 'Natural Sun-Dried'], badge: 'Extra Premium' }
      ]
    },
    gear: {
      ar: [
        { id: 'g-1', name: 'معمول التمر الملكي بالزعفران', origin: 'مخبز السعدي', roast: '—', weight: '١٢ قطعة', price: 24, priceLabel: '٢٤ ريال', desc: 'حبات معمول هشة ومقرمشة تذوب في الفم محشوة بتمر خلاص الأحساء الفاخر وغنية بلمسة من الزعفران والهيل.', img: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600&auto=format&fit=crop&q=80', tags: ['خلاص الأحساء', 'زعفران بلدي', 'تذوب بالفم'], badge: 'صنع منزلي طازج' },
        { id: 'g-2', name: 'كيكة التمر الدافئة بالكراميل', origin: 'حلويات السعدي', roast: '—', weight: 'حجم متوسط', price: 32, priceLabel: '٣٢ ريال', desc: 'كيكة تمر تقليدية دافئة غنية بتمر الصقعي الفاخر، مغطاة بصوص كراميل الهيل الساخن ورشة فستق مقرمش.', img: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600&auto=format&fit=crop&q=80', tags: ['تمر صقعي', 'فستق حلبي', 'كراميل الهيل'], badge: 'الأكثر طلباً' },
        { id: 'g-3', name: 'معمول مقرمش بالسمسم والقرفة', origin: 'مخبز السعدي', roast: '—', weight: '١٥ قطعة', price: 18, priceLabel: '١٨ ريال', desc: 'معمول هش محضر بسمن بري بلدي ومحشو بتمر خلاص الفاخر ومعزز بالقرفة ونكهة السمسم المحمص المقرمشة.', img: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600&auto=format&fit=crop&q=80', tags: ['سمن بلدي', 'سمسم محمص', 'قرفة دافئة'], badge: null }
      ],
      en: [
        { id: 'g-1', name: 'Royal Saffron Date Ma\'amoul', origin: 'Al-Saadi Bakery', roast: '—', weight: '12 Pieces', price: 24, priceLabel: '24 SAR', desc: 'Melt-in-your-mouth melt crumbly cookies filled with premium Al-Ahsa dates, infused with saffron and cardamoms.', img: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600&auto=format&fit=crop&q=80', tags: ['Al-Ahsa Dates', 'Natural Saffron', 'Melts in Mouth'], badge: 'Fresh Homemade' },
        { id: 'g-2', name: 'Warm Date Cake with Cardamom Caramel', origin: 'Al-Saadi Pastry', roast: '—', weight: 'Medium Size', price: 32, priceLabel: '32 SAR', desc: 'Warm traditional date cake made with rich Sagai dates, topped with hot cardamom caramel sauce and pistachio crumble.', img: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600&auto=format&fit=crop&q=80', tags: ['Sagai Dates', 'Pistachios', 'Warm Caramel'], badge: 'Most Popular' },
        { id: 'g-3', name: 'Crispy Cinnamon Sesame Ma\'amoul', origin: 'Al-Saadi Bakery', roast: '—', weight: '15 Pieces', price: 18, priceLabel: '18 SAR', desc: 'Crunchy traditional cookies baked with organic local ghee, filled with pure dates and coated with roasted sesame.', img: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600&auto=format&fit=crop&q=80', tags: ['Local Ghee', 'Sesame Seeds', 'Cinnamon Spice'], badge: null }
      ]
    }
  };

  // ─── TESTIMONIALS (AR/EN) ─────────────────────────────────────────────────────
  const testimonials = {
    ar: [
      { stars: 5, text: '"أفضل قهوة اشتريتها في حياتي! حبوب سيرادو المتوسطة التحميص ذات نكهة كراميل خيالية. صارت روتيني الصباحي الضروري."', name: 'نواف العمري', city: 'الرياض', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&auto=format&fit=crop&q=80' },
      { stars: 5, text: '"مشترك في خطة كونيسير منذ ٦ أشهر. كل شهر مفاجأة جديدة من أصول برازيلية مختلفة. التوصيل دائماً في الوقت والتعبئة ممتازة."', name: 'سارة الشهراني', city: 'جدة', img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&auto=format&fit=crop&q=80' },
      { stars: 5, text: '"اشتركنا في خطة البيزنس لمكتبنا. قهوة الصباح صارت من المعالم! الموظفون يطلبونها قبل أي شيء ثاني."', name: 'م. عبدالله الحربي', city: 'الدمام', img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&auto=format&fit=crop&q=80' }
    ],
    en: [
      { stars: 5, text: '"Best coffee I\'ve ever bought! The Cerrado medium roast has an incredible caramel flavor. It\'s become my non-negotiable morning ritual."', name: 'Nawaf Al-Omari', city: 'Riyadh', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&auto=format&fit=crop&q=80' },
      { stars: 5, text: '"Been on the Connoisseur plan for 6 months. Every month brings a new surprise from different Brazilian origins. Delivery always on time."', name: 'Sara Al-Shahrani', city: 'Jeddah', img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&auto=format&fit=crop&q=80' },
      { stars: 5, text: '"Subscribed to the Business plan for our office. Morning coffee has become a landmark! Staff request it before anything else."', name: 'Eng. Abdullah Al-Harbi', city: 'Dammam', img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&auto=format&fit=crop&q=80' }
    ]
  };

  // ─── ORIGINS (AR/EN) ──────────────────────────────────────────────────────────
  const origins = {
    ar: [
      { name: 'ميناس جيرايس', altitude: '١٢٠٠–١٦٠٠م', img: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=600&auto=format&fit=crop&q=80', desc: 'أكبر مناطق إنتاج البن البرازيلي. نكهات شوكولاتة داكنة وتوت أزرق رائعة.' },
      { name: 'سيرادو مينيرو', altitude: '٨٠٠–١٢٠٠م', img: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=600&auto=format&fit=crop&q=80', desc: 'تربة حمراء خصبة. مشهورة بنكهة كراميل وجوز متسقة الجودة.' },
      { name: 'سانتا كاتارينا', altitude: '١٤٠٠–١٨٠٠م', img: 'https://images.unsplash.com/photo-1551862792-a8c9bed1b0f3?w=600&auto=format&fit=crop&q=80', desc: 'أعلى مناطق البرازيل. حموضة نابضة ونكهات فاكهية استثنائية.' },
      { name: 'إسبيريتو سانتو', altitude: '٤٠٠–٩٠٠م', img: 'https://images.unsplash.com/photo-1498804103079-a6351b050096?w=600&auto=format&fit=crop&q=80', desc: 'مهد قهوة Robusta البرازيلية. نكهة قوية وكافيين مرتفع.' }
    ],
    en: [
      { name: 'Minas Gerais', altitude: '1,200–1,600m', img: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=600&auto=format&fit=crop&q=80', desc: "Brazil's largest coffee region. Remarkable dark chocolate and blueberry flavors." },
      { name: 'Cerrado Mineiro', altitude: '800–1,200m', img: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=600&auto=format&fit=crop&q=80', desc: 'Rich red soil. Famous for consistently smooth caramel and nutty flavors.' },
      { name: 'Santa Catarina', altitude: '1,400–1,800m', img: 'https://images.unsplash.com/photo-1551862792-a8c9bed1b0f3?w=600&auto=format&fit=crop&q=80', desc: "Brazil's highest altitude region. Vibrant acidity and exceptional fruity notes." },
      { name: 'Espírito Santo', altitude: '400–900m', img: 'https://images.unsplash.com/photo-1498804103079-a6351b050096?w=600&auto=format&fit=crop&q=80', desc: 'Birthplace of Brazilian Robusta. Powerful, dense flavor with high caffeine.' }
    ]
  };

  return { translations, heroFlavors, products, testimonials, origins };

})();


