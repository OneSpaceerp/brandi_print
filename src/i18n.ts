import type { PrintFinish } from './types';

export type Locale = 'ar' | 'en';

export const FINISH_LABELS: Record<Locale, Record<PrintFinish, string>> = {
  ar: {
    'Solar Gold Foil': 'ختم حراري ذهبي لامع (Gold Foil)',
    'Cobalt Edge-Paint': 'طلاء حواف أزرق ملكي (Edge-Paint)',
    'Raised Spot UV': 'سبوت يو في بارز ثلاثي الأبعاد (3D UV)',
    'Soft-Touch Velvet': 'سلوفان مخملي ناعم الملمس (Velvet)',
    'Matte Cotton': 'ورق قطني غير لامع (Matte Cotton)',
  },
  en: {
    'Solar Gold Foil': 'Solar Gold Foil',
    'Cobalt Edge-Paint': 'Cobalt Edge-Paint',
    'Raised Spot UV': 'Raised Spot UV',
    'Soft-Touch Velvet': 'Soft-Touch Velvet',
    'Matte Cotton': 'Matte Cotton',
  },
};

export const PRODUCT_I18N: Record<
  string,
  { ar: { name: string; category: string; tagline: string }; en: { name: string; category: string; tagline: string } }
> = {
  'prod-luxe-cards': {
    ar: {
      name: 'بطاقات أعمال رباعية الطبقات بطلاء حواف ملكي',
      category: 'مطبوعات مكتبية وتشطيبات فاخرة',
      tagline: 'ورق قطني فاخر بوزن 600 جرام مع ختم ذهبي حراري أو حواف مطلية بالأزرق الملكي.',
    },
    en: {
      name: 'Quad-Layer Edge-Painted Cards',
      category: 'Stationery & Tactile Print',
      tagline: '600 GSM Mohawk Superfine cotton stock with Royal Cobalt or Solar Gold painted seams.',
    },
  },
  'prod-cip-suite': {
    ar: {
      name: 'الباقة التنفيذية للهوية المؤسسية المتكاملة (CIP)',
      category: 'تصميم الهوية البصرية والمطبوعات',
      tagline: 'منظومة من 12 قطعة: بطاقات، ورق مراسلات مائي، أظرف، ملفات عروض، ودليل الهوية المطبوع.',
    },
    en: {
      name: 'Complete Corporate Identity Suite (CIP)',
      category: 'Brand Identity & CIP',
      tagline: '12-piece executive print & identity kit: cards, watermarked letterheads, envelopes, folders, and brand book.',
    },
  },
  'prod-rigid-packaging': {
    ar: {
      name: 'علب تغليف صلبة فاخرة بإغلاق مغناطيسي',
      category: 'التغليف الهندسي وقوالب القص',
      tagline: 'صناديق عرض وتقديم مكسوة بملمس مخملي مع حشوات داخلية مخصصة وختم ذهبي بارز.',
    },
    en: {
      name: 'Rigid Magnetic Presentation Boxes',
      category: 'Packaging & Dielines',
      tagline: 'Architectural book-cloth & soft-touch rigid boxes with custom EVA foam inserts and foil stamping.',
    },
  },
  'prod-editorial-lookbook': {
    ar: {
      name: 'كتالوجات وكتب فنية بخياطة مفتوحة (Layflat)',
      category: 'المطبوعات التحريرية والكتالوجات',
      tagline: 'تجليد فني يفتح بزاوية 180 درجة مع ورق داخلي فاخر وأغلفة مختومة بالذهب.',
    },
    en: {
      name: 'Smyth-Sewn Layflat Lookbooks',
      category: 'Editorial & Books',
      tagline: 'Museum-grade layflat thread binding with uncoated Arctic Volume interiors and tactile foil covers.',
    },
  },
  'prod-expo-banner': {
    ar: {
      name: 'ستاندات عرض معمارية مضادة للالتفاف (Roll-Up)',
      category: 'مطبوعات المعارض والمقاسات الكبيرة',
      tagline: 'قاعدة ألمنيوم مؤكسد ثقيلة مع خامة ساتان 420 جرام مانعة لانعكاس إضاءة القاعات.',
    },
    en: {
      name: 'Anti-Curl Architectural Display System',
      category: 'Large Format & Events',
      tagline: 'Weighted anodized aluminum cassette with 420 GSM blockout satin polypropylene graphic.',
    },
  },
  'prod-diecut-stickers': {
    ar: {
      name: 'ملصقات رول معدنية ومقاومة للماء بقص ليزر دقيق',
      category: 'التغليف الهندسي وقوالب القص',
      tagline: 'ملصقات منتجات ذهبية ومعدنية مقصوصة بدقة فيكتور مع طبقة حماية ضد الخدش والرطوبة.',
    },
    en: {
      name: 'Precision Kiss-Cut & Metallic Roll Labels',
      category: 'Packaging & Dielines',
      tagline: 'Waterproof BOPP & brushed gold/cobalt metallic labels calibrated for automated bottling or hand-pack.',
    },
  },
};

export const CASE_I18N: Record<
  string,
  {
    ar: {
      client: string;
      industry: string;
      title: string;
      summary: string;
      paperStock: string;
      colorSystem: string;
      turnaround: string;
      impactMetric: string;
    };
  }
> = {
  'case-kanso': {
    ar: {
      client: 'دار كانسو للهندسة المعمارية',
      industry: 'العمارة والتصميم المكاني',
      title: 'مجلد الأعمال المعماري ومنظومة البطاقات ذات الحواف الملكية',
      summary:
        'إنتاج مجلد فني من 64 صفحة بخياطة مفتوحة، مع بطاقات استشاريين بوزن 600 جرام مطلية الحواف بالأزرق الملكي وحفر غائر بدون حبر.',
      paperStock: 'ورق موهوك قطني 600 جرام + آركتيك 170 جرام',
      colorSystem: 'معيار CMYK + بانتون 286 C + ذهبي معدني',
      turnaround: '6 أيام عمل',
      impactMetric: '+42% ارتفاع في قبول العروض التنفيذية',
    },
  },
  'case-solis': {
    ar: {
      client: 'محمصة ودار سوليس المختصة',
      industry: 'الضيافة الفاخرة والتجزئة',
      title: 'منظومة التغليف الملموس وملصقات الختم الذهبي الحراري',
      summary:
        'تصميم وتصنيع صناديق تذوق صلبة مزينة بحلقات مدارية من الختم الذهبي الحراري وبطاقات محاصيل مرقمة مقاومة للرطوبة.',
      paperStock: 'ورق كولوربلان الأزرق الإمبراطوري 350 جرام',
      colorSystem: 'بانتون 2955 C + رقائق فويل ذهبي Luxor 220',
      turnaround: '7 أيام عمل',
      impactMetric: 'نفاد 2,500 نسخة إصدار خاص خلال 72 ساعة',
    },
  },
  'case-meridian': {
    ar: {
      client: 'مختبرات ميريديان للتقنية الحيوية',
      industry: 'التقنيات الدقيقة والأجهزة العلمية',
      title: 'أجنحة المؤتمرات وحقيبة الهوية المؤسسية للمستثمرين',
      summary:
        'تجهيز منصات عرض معمارية بارتفاع مترين مانعة للتوهج، مع نشرات تقنية دقيقة وحقائب ترحيبية مرقمة بخطط دوائر بارزة.',
      paperStock: 'ساتان معتم 420 جرام + كوشيه حريري 450 جرام',
      colorSystem: 'معايرة G7 القياسية + سبوت يو في ثلاثي الأبعاد',
      turnaround: 'طباعة عاجلة خلال 48 ساعة',
      impactMetric: 'تطابق لوني فائق الدقة (ΔE < 1.1) عبر 14 خامة',
    },
  },
};
