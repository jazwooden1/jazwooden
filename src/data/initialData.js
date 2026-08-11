export const initialProducts = [
  {
    id: 'prod-1',
    title: 'لوحة اسم خشبية مضيئة (LED Warm)',
    category: 'lighted',
    categoryName: 'لوحات مضيئة',
    price: 35,
    oldPrice: 45,
    badge: 'الأكثر طلباً 🌟',
    rating: 5.0,
    reviewsCount: 48,
    image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=800&q=80',
    description: 'لوحة اسم مصنوعة يدوياً من الخشب السويدي الفاخر مع إضاءة دافئة مخفية ومفتاح تحكم دائر.',
    features: ['حفر اسمك أو عبارتك بالليزر', 'إضاءة LED دافئة وآمنة 12V', 'طلاء خشبي فاخر مقاوم للرطوبة']
  },
  {
    id: 'prod-2',
    title: 'تحفة مكتبي إسلامي مضيء "الله - محمد"',
    category: 'desk',
    categoryName: 'قطع مكتبية',
    price: 28,
    oldPrice: 35,
    badge: 'هدية ممتازة 🎁',
    rating: 4.9,
    reviewsCount: 32,
    image: 'https://images.unsplash.com/photo-1544457070-4cd773b4d71e?auto=format&fit=crop&w=800&q=80',
    description: 'قطعة خشبية فاخرة للمكاتب والمجالس، محفورة بدقة عالية مع قاعدة مضيئة مخفية.',
    features: ['خشب الجوز الطبيعي', 'قاعدة مضيئة بسلك USB', 'تخصيص الاسم على القاعدة']
  },
  {
    id: 'prod-3',
    title: 'صندوق هدايا خشبي مخصص مع نقش بالليزر',
    category: 'gifts',
    categoryName: 'هدايا مخصصة',
    price: 22,
    oldPrice: 28,
    badge: 'جديد ✨',
    rating: 4.8,
    reviewsCount: 19,
    image: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=800&q=80',
    description: 'صندوق خشبي أنيق لإهداء الساعات والعطور والمجوهرات مع قفل نحاسي عتيق.',
    features: ['نقش رسالة الإهداء بالداخل', 'بطانة مخملية فاخرة', 'حجم مثالي للمناسبات']
  },
  {
    id: 'prod-4',
    title: 'رف خشبي مضيء للصالون والديكور',
    category: 'decor',
    categoryName: 'ديكورات منزلية',
    price: 42,
    oldPrice: 55,
    badge: 'تصميم حادي 🌿',
    rating: 4.9,
    reviewsCount: 26,
    image: 'https://images.unsplash.com/photo-1532372576444-dda954194ad0?auto=format&fit=crop&w=800&q=80',
    description: 'رف معلق من الخشب الطبيعي مع حواف غير منتظمة وإضاءة خلفية تمنح المكان دفئاً استثنائياً.',
    features: ['خشب زان طبيعي ثقيل', 'حوامل مخفية فائقة القوة', 'شامل طقم التثبيت الجداري']
  },
  {
    id: 'prod-5',
    title: 'لوحة آية الكرسي مضيئة حفر عتيق',
    category: 'lighted',
    categoryName: 'لوحات مضيئة',
    price: 50,
    oldPrice: 65,
    badge: 'فاخر 👑',
    rating: 5.0,
    reviewsCount: 61,
    image: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&w=800&q=80',
    description: 'لوحة جدارية كبيرة محفورة بالخط العربي الديواني مع إضاءة خافتة تعكس فخامة الخشب.',
    features: ['مقاس 80x40 سم', 'إضاءة دافئة سهلة التحكم', 'معالجة ضد الحشرات والجفاف']
  },
  {
    id: 'prod-6',
    title: 'ستاند صور ورسائل خشبي مضيء',
    category: 'gifts',
    categoryName: 'هدايا مخصصة',
    price: 25,
    oldPrice: 32,
    badge: 'الأكثر مبيعاً 💖',
    rating: 4.9,
    reviewsCount: 44,
    image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=800&q=80',
    description: 'ستاند خشبي أنيق لحفظ وتأطير أجمل ذكرياتك وصورك العائلية مع حفر تاريخ المناسبة.',
    features: ['يتسع لـ 3 صور مخصصة', 'قاعدة مضيئة باللمس', 'تغليف هدايا مجاني']
  }
];

export const productCategories = [
  { id: 'all', name: 'الكل' },
  { id: 'lighted', name: 'لوحات مضيئة' },
  { id: 'gifts', name: 'هدايا مخصصة' },
  { id: 'decor', name: 'ديكورات منزلية' },
  { id: 'desk', name: 'قطع مكتبية' }
];

export const initialReviews = [
  {
    id: 'rev-1',
    name: 'مهندس عمر الزعبي',
    city: 'عمان - الأردن',
    rating: 5,
    date: 'منذ يومين',
    comment: 'استلمت لوحة الاسم المضيئة وكانت أجمل بمليون مرة من الصور! الحفر ناعم جداً والإضاءة دافئة وراقية. شكراً لورشة Jazwooden على الاتقان.'
  },
  {
    id: 'rev-2',
    name: 'د. سارة المحاميد',
    city: 'إربد - الأردن',
    rating: 5,
    date: 'منذ أسبوع',
    comment: 'طلبت صندوق هدايا مخصص مع عبارة محفورة بالليزر، التغليف سرعة التوصيل والجودة اليدوية ممتازة بشكل غير عادي!'
  },
  {
    id: 'rev-3',
    name: 'أحمد التميمي',
    city: 'الزرقاء - الأردن',
    rating: 5,
    date: 'منذ أسبوعين',
    comment: 'الرف المضيء أضاف لمسة دافئة للصالون. التعامل عبر الواتساب كان سريعاً ومحترفاً وتلقيت متابعة حتى وصول المنتج لباب البيتي.'
  }
];

export const orderSteps = [
  {
    step: '01',
    title: 'أرسل فكرتك أو اختر منتجاً',
    desc: 'اختر قطعة من المتجر أو أرسل صورة وفكرة مخصصة تريد حفرها وتصميمها.'
  },
  {
    step: '02',
    title: 'نراجع التفاصيل والتكلفة',
    desc: 'يتواصل معك فريق الورشة لتأكيد المقاسات، نوع الخشب، والعبارة المطلوبة وتحديد التكلفة.'
  },
  {
    step: '03',
    title: 'التنفيذ اليدوي في الورشة',
    desc: 'يبدأ النجار المحترف بحفر وقص وتجهيز الإضاءة الدافئة بدقة وعناية استثنائية.'
  },
  {
    step: '04',
    title: 'التغليف والتوصيل لباب بيتك',
    desc: 'تغلف القطعة بأمان كامل وتشحن إليك مباشرة مع الدفع عند الاستلام.'
  }
];

export const whyUsFeatures = [
  {
    icon: 'Hammer',
    title: 'صنع يدوي 100%',
    desc: 'كل قطعة تخرج من ورشتنا المنزلية تم تنفيذها وحفرها يدوياً بحب واهتمام بأصغر التفاصيل.'
  },
  {
    icon: 'TreePine',
    title: 'خشب طبيعي فاخر',
    desc: 'نستخدم أجود أنواع الخشب السويدي والجوز والزان المقاومة للرطوبة والعوامل الجوية.'
  },
  {
    icon: 'Zap',
    title: 'إضاءة دافئة وآمنة',
    desc: 'أنظمة إضاءة LED موفرة للطاقة وعالية الأمان مع محولات وآليات دائر قابلة للتحكم.'
  },
  {
    icon: 'MessageSquare',
    title: 'متابعة مباشرة عبر واتساب',
    desc: 'نرسل لك صور وفيديوهات القطعة أثناء مراحل التنفيذ في الورشة قبل الشحن.'
  }
];
