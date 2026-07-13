/**
 * coffee-data.js
 * Comprehensive translation and dynamic database system for Ben Brazil Coffee
 * Free of emojis in data fields.
 */

'use strict';

const BEN_BRAZIL_DATA = (() => {

  // ─── TRANSLATION DICTIONARY (AR/EN) ──────────────────────────────────────────
  const translations = {
    ar: {
      site_name_1: 'بن',
      site_name_2: 'البرازيل',
      nav_home: 'الرئيسية',
      nav_story: 'قصتنا',
      nav_products: 'المنتجات',
      nav_roasting: 'التحميص',
      nav_origins: 'مناطق الأصل',
      nav_subscriptions: 'اشتراكات',
      nav_reviews: 'الآراء',
      lang_btn: 'English',
      
      hero_tag: 'من مزارع ميناس جيرايس البرازيلية',
      hero_desc: 'اكتشف مذاق الحبوب البرازيلية الأصيلة المزروعة على ارتفاعات ١٢٠٠ متر، والمحمصة يدوياً بدقة متناهية لتمنحك تجربة قهوة لا تُنسى في كل كوب.',
      hero_cta: 'تسوق الآن',
      hero_cta_sub: 'اعرف قصتنا',
      
      award_roast: 'تحميص يدوي',
      award_roast_sub: 'خبراء محترفون',
      award_origin: 'مصدر برازيلي',
      award_origin_sub: 'مباشر من المزرعة',
      award_delivery: 'توصيل سريع',
      award_delivery_sub: 'لكل المملكة',
      
      story_tag: 'حكاية تمتد لعقود',
      story_title: 'قصة بن البرازيل',
      story_desc: 'منذ عام ١٩٨٢، نتعاون مع مزارع عائلية صغيرة في منطقة ميناس جيرايس البرازيلية، نختار حبوب القهوة الأجود بعناية فائقة، نحمصها بأيدي خبرائنا الحرفيين ونوصلها إلى منزلك طازجة كما لو انتُزعت للتو من الشجرة.',
      story_card1_title: 'زراعة طبيعية',
      story_card1_desc: 'حبوبنا تنمو في مزارع معتمدة عضوياً على ارتفاعات ١٢٠٠–١٨٠٠ متر تحت ظلال الأشجار الاستوائية دون استخدام مبيدات كيميائية.',
      story_card2_title: 'تحميص يدوي حرفي',
      story_card2_desc: 'يتم تحميص كل دفعة يدوياً في محمصتنا بالرياض بواسطة محترفين معتمدين من SCA، مع ضبط دقيق للحرارة والوقت لكل نوع من حبوبنا.',
      story_card3_title: 'تعبئة وتوصيل فوري',
      story_card3_desc: 'يُعبأ طلبك فور تحميصه في أكياس مُفرغة من الهواء بصمام مؤشر الطزاجة ويُوصَّل خلال ٢٤–٤٨ ساعة للحفاظ على النضارة الكاملة.',
      
      shop_tag: 'اختر ما يناسب ذوقك',
      shop_title: 'متجر القهوة',
      shop_desc: 'حبوب محمصة طازجة، وكوبيات قهوة فاخرة للمنزل والمكتب.',
      
      tab_cups: 'الكوبيات',
      tab_beans: 'الحبوب',
      tab_gear: 'المعدات',
      add_to_cart: 'أضف للسلة',
      
      roast_tag: 'فن التحميص',
      roast_title: 'مستويات التحميص',
      roast_desc: 'اختر مستوى التحميص الذي يناسب ذوقك تماماً — من الحموضة اللطيفة إلى المرارة الكاملة.',
      roast_light_title: 'تحميص خفيف',
      roast_light_desc: 'نكهات فاكهية وزهرية. حموضة عالية. ملائم للقهوة المقطرة والفلتر.',
      roast_light_tags: 'توت ، ياسمين ، خوخ',
      roast_medium_title: 'تحميص متوسط',
      roast_medium_desc: 'توازن مثالي بين الحموضة والجسم الكامل. نكهات شوكولاتة وكراميل. يناسب الإسبريسو والأمريكانو.',
      roast_medium_tags: 'شوكولاتة ، كراميل ، لوز',
      roast_dark_title: 'تحميص غامق',
      roast_dark_desc: 'جسم كثيف ونكهة قوية دافئة. مرارة مقبولة وعمق استثنائي. ملائم للكابتشينو والموكا.',
      roast_dark_tags: 'تبغ ، كاكاو ، جوز',
      most_popular: 'الأكثر طلباً',
      
      origins_tag: 'رحلة الحبة',
      origins_title: 'مناطق الأصل',
      origins_desc: 'نستورد حبوبنا من أعرق المناطق البرازيلية المتخصصة في إنتاج قهوة سبيشيالتي عالمية المستوى.',
      
      sub_tag: 'قهوتك كل شهر',
      sub_title: 'خطط الاشتراك',
      sub_desc: 'اشترك وسنختار لك أجود الحبوب المحمصة طازجاً كل شهر مع توصيل مجاني لباب منزلك.',
      plan_classic_title: 'كلاسيك',
      plan_classic_price: '٩٩',
      plan_classic_period: 'ريال / شهر',
      plan_classic_f1: '٢٥٠ جرام حبوب محمصة',
      plan_classic_f2: 'تحميص واحد تختاره',
      plan_classic_f3: 'توصيل شهري مجاني',
      plan_classic_f4: 'بطاقة وصف النكهة',
      
      plan_connoisseur_title: 'كونيسير',
      plan_connoisseur_price: '١٧٩',
      plan_connoisseur_period: 'ريال / شهر',
      plan_connoisseur_f1: '٥٠٠ جرام حبوب مختارة',
      plan_connoisseur_f2: 'أصلان مختلفان',
      plan_connoisseur_f3: 'توصيل مجاني + مستعجل',
      plan_connoisseur_f4: 'تقرير تذوق شهري',
      plan_connoisseur_f5: 'خصم ١٥٪ على المتجر',
      
      plan_business_title: 'بيزنس',
      plan_business_price: '٣٤٩',
      plan_business_period: 'ريال / شهر',
      plan_business_f1: '١ كيلو حبوب متنوعة',
      plan_business_f2: '٤ أصول مختلفة',
      plan_business_f3: 'توصيل أسبوعي',
      plan_business_f4: 'مدرب قهوة للشركات',
      plan_business_f5: 'خصم ٢٥٪ على المعدات',
      btn_subscribe: 'ابدأ الاشتراك',
      best_value: 'الأوفر قيمة',
      
      reviews_tag: 'كلام من القلب',
      reviews_title: 'ماذا يقولون عنّا',
      reviews_desc: 'أكثر من ٨٠٠٠ عميل يثقون في بن البرازيل.',
      
      newsletter_tag: 'ابقَ على اطلاع',
      newsletter_title: 'اشترك في النشرة',
      newsletter_desc: 'احصل على أولى المحامص الجديدة، وعروض المشتركين الحصرية، ومحتوى تذوق القهوة مجاناً.',
      newsletter_placeholder: 'بريدك الإلكتروني',
      newsletter_btn: 'اشتراك مجاني',
      
      cart_title: 'عربة التسوق',
      cart_empty: 'سلتك فارغة — أضف شيئاً جميلاً!',
      cart_total: 'المجموع',
      cart_clear: 'إفراغ السلة',
      cart_checkout: 'إتمام الطلب',
      checkout_alert: 'تم استلام طلبك بنجاح! شكراً لك.',
      
      stats_customers: 'عميل سعيد',
      stats_varieties: 'نوع حبوب',
      stats_origins: 'مناطق أصل',
      stats_founded: 'تأسست',
    },
    en: {
      site_name_1: 'Ben',
      site_name_2: 'Brazil',
      nav_home: 'Home',
      nav_story: 'Our Story',
      nav_products: 'Products',
      nav_roasting: 'Roasting',
      nav_origins: 'Origins',
      nav_subscriptions: 'Subscribe',
      nav_reviews: 'Reviews',
      lang_btn: 'عربي',
      
      hero_tag: 'From the Premium Brazilian Farms',
      hero_desc: 'Discover the taste of authentic Brazilian beans grown at 1,200m altitude, hand-roasted with precision to deliver an unforgettable coffee experience in every single cup.',
      hero_cta: 'Shop Now',
      hero_cta_sub: 'Our Story',
      
      award_roast: 'Hand Roasted',
      award_roast_sub: 'Expert Roasters',
      award_origin: 'Brazilian Source',
      award_origin_sub: 'Direct from Farm',
      award_delivery: 'Fast Delivery',
      award_delivery_sub: 'Kingdom-Wide',
      
      story_tag: 'A Story Spanning Decades',
      story_title: 'The Ben Brazil Story',
      story_desc: 'Since 1982, we have partnered with small family farms in Minas Gerais, Brazil. We select the finest beans, roast them by hand, and deliver them fresh to your home across the Kingdom.',
      story_card1_title: 'Natural Farming',
      story_card1_desc: 'Our beans grow on certified organic farms at 1,200–1,800m altitude under tropical shade trees, without chemical pesticides.',
      story_card2_title: 'Artisan Roasting',
      story_card2_desc: 'Every batch is hand-roasted in our Riyadh roastery by SCA-certified professionals with precise heat and time calibration.',
      story_card3_title: 'Fresh Delivery',
      story_card3_desc: 'Your order is packed immediately in vacuum bags with freshness valves, then delivered within 24–48 hours to preserve peak flavor.',
      
      shop_tag: 'Find Your Perfect Cup',
      shop_title: 'The Coffee Shop',
      shop_desc: 'Freshly roasted whole beans, premium cups, and professional brewing gear.',
      
      tab_cups: 'Cups',
      tab_beans: 'Beans',
      tab_gear: 'Gear',
      add_to_cart: 'Add to Cart',
      
      roast_tag: 'The Art of Roasting',
      roast_title: 'Roast Levels',
      roast_desc: 'Choose the roast level that perfectly suits your palate — from gentle acidity to full boldness.',
      roast_light_title: 'Light Roast',
      roast_light_desc: 'Fruity and floral flavors. High acidity. Ideal for drip and filter brewing.',
      roast_light_tags: 'Berry, Jasmine, Peach',
      roast_medium_title: 'Medium Roast',
      roast_medium_desc: 'Perfect balance of acidity and body. Chocolate and caramel notes. Fits Espresso.',
      roast_medium_tags: 'Chocolate, Caramel, Almond',
      roast_dark_title: 'Dark Roast',
      roast_dark_desc: 'Dense body with bold warm flavor. Acceptable bitterness and exceptional depth.',
      roast_dark_tags: 'Tobacco, Cocoa, Walnut',
      most_popular: 'Most Popular',
      
      origins_tag: 'The Bean\'s Journey',
      origins_title: 'Growing Regions',
      origins_desc: 'We source from Brazil\'s most prestigious regions specializing in world-class specialty coffee.',
      
      sub_tag: 'Your Coffee, Monthly',
      sub_title: 'Subscription Plans',
      sub_desc: 'Subscribe and receive the finest freshly roasted beans every month with free shipping to your door.',
      plan_classic_title: 'Classic',
      plan_classic_price: '99',
      plan_classic_period: 'SAR / month',
      plan_classic_f1: '250g roasted beans',
      plan_classic_f2: 'One roast of your choice',
      plan_classic_f3: 'Free monthly shipping',
      plan_classic_f4: 'Flavor description card',
      
      plan_connoisseur_title: 'Connoisseur',
      plan_connoisseur_price: '179',
      plan_connoisseur_period: 'SAR / month',
      plan_connoisseur_f1: '500g curated beans',
      plan_connoisseur_f2: '2 different origins',
      plan_connoisseur_f3: 'Free + Express shipping',
      plan_connoisseur_f4: 'Monthly tasting report',
      plan_connoisseur_f5: '15% shop discount',
      
      plan_business_title: 'Business',
      plan_business_price: '349',
      plan_business_period: 'SAR / month',
      plan_business_f1: '1kg variety beans',
      plan_business_f2: '4 different origins',
      plan_business_f3: 'Weekly delivery',
      plan_business_f4: 'Corporate coffee trainer',
      plan_business_f5: '25% off brewing gear',
      btn_subscribe: 'Start Subscription',
      best_value: 'Best Value',
      
      reviews_tag: 'Straight from the Heart',
      reviews_title: 'What They Say',
      reviews_desc: 'Over 8,000 customers trust Ben Brazil.',
      
      newsletter_tag: 'Stay in the Loop',
      newsletter_title: 'Join the Newsletter',
      newsletter_desc: 'Be first to know about new roasts, subscriber-exclusive deals, and tasting events.',
      newsletter_placeholder: 'Your email address',
      newsletter_btn: 'Subscribe Free',
      
      cart_title: 'Shopping Cart',
      cart_empty: 'Your cart is empty — add something beautiful!',
      cart_total: 'Total',
      cart_clear: 'Clear Cart',
      cart_checkout: 'Checkout',
      checkout_alert: 'Order received successfully! Thank you.',
      
      stats_customers: 'Happy Customers',
      stats_varieties: 'Bean Varieties',
      stats_origins: 'Origins',
      stats_founded: 'Founded',
    }
  };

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
