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
      imageSrc: 'assets/coffee/espresso.png',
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
      imageSrc: 'assets/coffee/beans.png',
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
      imageSrc: 'assets/coffee/cold.png',
      innerColor: '#254a6b',
      midColor: '#102538',
      outerColor: '#0a0705',
    }
  };

  // ─── PRODUCTS DATA (EMOJI FREE) ──────────────────────────────────────────────
  const products = {
    cups: {
      ar: [
        { id: 'c-1', name: 'إسبريسو سينجل أوريجن', origin: 'ميناس جيرايس', roast: 'متوسط', weight: '٢٥٠ جرام', price: 65, priceLabel: '٦٥ ريال', desc: 'حبوب ميناس جيرايس بتحميص متوسط. نكهة شوكولاتة داكنة وكراميل مع خلفية توت. مثالية للإسبريسو المركز.', img: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=600&auto=format&fit=crop&q=80', tags: ['شوكولاتة', 'كراميل', 'توت'], badge: null },
        { id: 'c-2', name: 'فلتر سانتا كاتارينا', origin: 'سانتا كاتارينا', roast: 'خفيف', weight: '٢٥٠ جرام', price: 75, priceLabel: '٧٥ ريال', desc: 'تحميص خفيف برائحة زهرية وحموضة حلوة. حبوب سانتا كاتارينا الاستثنائية لعشاق الفلتر والقهوة المقطرة.', img: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&auto=format&fit=crop&q=80', tags: ['زهور', 'خوخ', 'ياسمين'], badge: 'الأكثر طلباً' },
        { id: 'c-3', name: 'بليند الكابتشينو الذهبي', origin: 'مزيج ثلاثة أصول', roast: 'متوسط غامق', weight: '٢٥٠ جرام', price: 85, priceLabel: '٨٥ ريال', desc: 'مزيج حصري من ثلاثة أصول برازيلية. كثيف وكريمي بنكهة لوز ومارسيبان. ينسجم بشكل رائع مع الحليب المبخر.', img: 'https://images.unsplash.com/photo-1534040385115-33dcb3acba5b?w=600&auto=format&fit=crop&q=80', tags: ['لوز', 'كريمي', 'كراميل'], badge: 'اختيار المحترفين' }
      ],
      en: [
        { id: 'c-1', name: 'Single Origin Espresso', origin: 'Minas Gerais', roast: 'Medium', weight: '250g', price: 65, priceLabel: '65 SAR', desc: 'Minas Gerais medium roast. Dark chocolate, caramel and berry notes. Perfect for concentrated espresso.', img: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=600&auto=format&fit=crop&q=80', tags: ['Chocolate', 'Caramel', 'Berry'], badge: null },
        { id: 'c-2', name: 'Santa Catarina Filter', origin: 'Santa Catarina', roast: 'Light', weight: '250g', price: 75, priceLabel: '75 SAR', desc: 'Light roast with floral aroma and sweet acidity. Exceptional Santa Catarina blend for pour-over lovers.', img: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&auto=format&fit=crop&q=80', tags: ['Floral', 'Peach', 'Jasmine'], badge: 'Best Seller' },
        { id: 'c-3', name: 'Golden Cappuccino Blend', origin: '3 Origins Blend', roast: 'Medium Dark', weight: '250g', price: 85, priceLabel: '85 SAR', desc: 'Exclusive blend of three Brazilian origins. Dense, creamy, with almond and marzipan notes. Perfect with steamed milk.', img: 'https://images.unsplash.com/photo-1534040385115-33dcb3acba5b?w=600&auto=format&fit=crop&q=80', tags: ['Almond', 'Creamy', 'Caramel'], badge: 'Pro Choice' }
      ]
    },
    beans: {
      ar: [
        { id: 'b-1', name: 'حبوب أرابيكا سيرادو', origin: 'سيرادو مينيرو', roast: 'متوسط غامق', weight: '٢٥٠ جرام', price: 90, priceLabel: '٩٠ ريال', desc: 'حبوب أرابيكا كاملة من سيرادو مينيرو. نكهة كراميل ناعمة وجسم كامل ومتوازن.', img: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=600&auto=format&fit=crop&q=80', tags: ['كراميل', 'جسم كامل', 'ناعم'], badge: null },
        { id: 'b-2', name: 'حبوب ناتشرال بروسيس', origin: 'ميناس جيرايس', roast: 'خفيف متوسط', weight: '٢٥٠ جرام', price: 115, priceLabel: '١١٥ ريال', desc: 'حبوب معالجة بالطريقة الطبيعية. نكهة فاكهية مكثفة وحلاوة طبيعية رائعة.', img: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=600&auto=format&fit=crop&q=80', tags: ['فاكهي', 'حلو', 'طبيعي'], badge: 'محدود' },
        { id: 'b-3', name: 'حبوب سبيشيالتي بريميوم', origin: 'سانتا كاتارينا', roast: 'خفيف', weight: '٢٥٠ جرام', price: 155, priceLabel: '١٥٥ ريال', desc: 'حبوب سبيشيالتي حاصلة على ٩٠+ نقطة. إنتاج محدود من مزارع صغيرة. تجربة لا تُنسى.', img: 'https://images.unsplash.com/photo-1551862792-a8c9bed1b0f3?w=600&auto=format&fit=crop&q=80', tags: ['٩٠+ نقطة', 'نادر', 'فاخر'], badge: 'بريميوم' }
      ],
      en: [
        { id: 'b-1', name: 'Cerrado Arabica Beans', origin: 'Cerrado Mineiro', roast: 'Medium Dark', weight: '250g', price: 90, priceLabel: '90 SAR', desc: 'Full Arabica beans from Cerrado Mineiro. Smooth caramel flavor and a balanced full body.', img: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=600&auto=format&fit=crop&q=80', tags: ['Caramel', 'Full Body', 'Smooth'], badge: null },
        { id: 'b-2', name: 'Natural Process Beans', origin: 'Minas Gerais', roast: 'Light Medium', weight: '250g', price: 115, priceLabel: '115 SAR', desc: 'Naturally processed beans. Intense fruity flavor with wonderful natural sweetness.', img: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=600&auto=format&fit=crop&q=80', tags: ['Fruity', 'Sweet', 'Natural'], badge: 'Limited' },
        { id: 'b-3', name: 'Specialty Beans', origin: 'Santa Catarina', roast: 'Light', weight: '250g', price: 155, priceLabel: '155 SAR', desc: '90+ point Specialty beans. Limited production from small farms. An unforgettable experience.', img: 'https://images.unsplash.com/photo-1551862792-a8c9bed1b0f3?w=600&auto=format&fit=crop&q=80', tags: ['90+ Score', 'Rare', 'Premium'], badge: 'Premium' }
      ]
    },
    gear: {
      ar: [
        { id: 'g-1', name: 'موكا بوت برازيلي ٣ أكواب', origin: 'أدوات تحضير', roast: '—', weight: '٣ أكواب', price: 125, priceLabel: '١٢٥ ريال', desc: 'مواكا بوت من الألمنيوم السميك عالي الجودة. تُنتج إسبريسو قوياً ومكثزاً على الغاز بكل سهولة.', img: 'https://images.unsplash.com/photo-1516224498413-84ecf3a1e7fd?w=600&auto=format&fit=crop&q=80', tags: ['ألمنيوم', '٣ أكواب', 'سهل الاستخدام'], badge: null },
        { id: 'g-2', name: 'ميزان قهوة رقمي', origin: 'أدوات تحضير', roast: '—', weight: 'دقة ١ جرام', price: 95, priceLabel: '٩٥ ريال', desc: 'ميزان دقيق مع مؤقت مدمج للتحكم في نسبة البن للماء. أساسي لأي بارستا.', img: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&auto=format&fit=crop&q=80', tags: ['دقيق', 'مؤقت مدمج', 'بارستا'], badge: null },
        { id: 'g-3', name: 'كيتل رقبة الأوز', origin: 'أدوات تحضير', roast: '—', weight: '٦٠٠ مل', price: 175, priceLabel: '١٧٥ ريال', desc: 'كيتل بصبابة رفيعة للتحكم الكامل في سكب الماء على الفلتر. ضروري لـ Pour-Over المثالي.', img: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=600&auto=format&fit=crop&q=80', tags: ['Pour-Over', 'تحكم كامل', '٦٠٠ مل'], badge: 'الأكثر مبيعاً' }
      ],
      en: [
        { id: 'g-1', name: 'Brazilian Moka Pot 3-Cup', origin: 'Brewing Gear', roast: '—', weight: '3 Cups', price: 125, priceLabel: '125 SAR', desc: 'High-quality thick aluminum Moka pot. Produces strong, concentrated espresso on stovetop with ease.', img: 'https://images.unsplash.com/photo-1516224498413-84ecf3a1e7fd?w=600&auto=format&fit=crop&q=80', tags: ['Aluminum', '3 Cups', 'Easy Use'], badge: null },
        { id: 'g-2', name: 'Digital Coffee Scale', origin: 'Brewing Gear', roast: '—', weight: '1g Precision', price: 95, priceLabel: '95 SAR', desc: 'Precision scale with built-in timer for perfect coffee-to-water ratios. Essential for any barista.', img: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&auto=format&fit=crop&q=80', tags: ['Precise', 'Timer', 'Barista'], badge: null },
        { id: 'g-3', name: 'Gooseneck Kettle 600ml', origin: 'Brewing Gear', roast: '—', weight: '600ml', price: 175, priceLabel: '175 SAR', desc: 'Fine-spout kettle for full control over water pouring. Essential for perfect Pour-Over coffee.', img: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=600&auto=format&fit=crop&q=80', tags: ['Pour-Over', 'Full Control', '600ml'], badge: 'Top Seller' }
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

