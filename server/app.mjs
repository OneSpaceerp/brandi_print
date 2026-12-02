import crypto from 'node:crypto';
import express from 'express';
import { store } from './db.mjs';

export const app = express();

app.use(express.json({ limit: '2mb' }));

function computeQuote({ product, quantity, gsm, finish, turnaroundMode }) {
  const qty = Math.max(1, Number(quantity) || 100);
  let volumeMultiplier = 1.0;
  if (qty >= 2500) volumeMultiplier = 0.62;
  else if (qty >= 1000) volumeMultiplier = 0.72;
  else if (qty >= 500) volumeMultiplier = 0.82;
  else if (qty >= 250) volumeMultiplier = 0.91;

  const gsmNum = Number(gsm) || 350;
  let gsmMultiplier = 1.0;
  if (gsmNum >= 600) gsmMultiplier = 1.24;
  else if (gsmNum >= 450) gsmMultiplier = 1.14;
  else if (gsmNum >= 350) gsmMultiplier = 1.06;

  const finishMap = {
    'Matte Cotton': { mult: 1.0, setup: 0 },
    'Soft-Touch Velvet': { mult: 1.08, setup: 180 },
    'Raised Spot UV': { mult: 1.15, setup: 350 },
    'Cobalt Edge-Paint': { mult: 1.18, setup: 420 },
    'Solar Gold Foil': { mult: 1.24, setup: 550 },
  };
  const finishCfg = finishMap[finish] || finishMap['Matte Cotton'];

  const rushMultiplier = turnaroundMode === 'rush' ? 1.28 : 1.0;
  const setupTotal = Number(product.setup_fee || 0) + finishCfg.setup;

  const rawUnit =
    product.base_unit_price *
    volumeMultiplier *
    gsmMultiplier *
    finishCfg.mult *
    rushMultiplier;

  const subtotalPrint = rawUnit * qty;
  const totalPrice = Number((subtotalPrint + setupTotal).toFixed(2));
  const effectiveUnitPrice = Number((totalPrice / qty).toFixed(2));

  const daysToAdd = turnaroundMode === 'rush' ? product.rush_days : product.standard_days;
  const shipDate = new Date();
  shipDate.setDate(shipDate.getDate() + daysToAdd);
  const estimatedShipDate = shipDate.toISOString().slice(0, 10);

  return {
    currency: 'EGP',
    quantity: qty,
    gsm: gsmNum,
    finish,
    turnaroundMode,
    setupFee: Number(setupTotal.toFixed(2)),
    subtotalPrint: Number(subtotalPrint.toFixed(2)),
    unitPrice: effectiveUnitPrice,
    totalPrice,
    volumeSavingsPercent: Math.round((1 - volumeMultiplier) * 100),
    estimatedDays: daysToAdd,
    estimatedShipDate,
  };
}

app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    defaultLocale: 'ar',
    currency: 'EGP',
    font: 'Cairo',
    storageEngine: store.engine,
    pressUnit: 'B-01 Online',
    colorCalibration: 'G7 Master CMYK + OKLCH Synced',
  });
});

app.get('/api/catalog', (_req, res) => {
  const rows = store.getProducts();
  const products = rows.map((r) => ({
    id: r.id,
    slug: r.slug,
    category: r.category,
    name: r.name,
    tagline: r.tagline,
    description: r.description,
    dimensionsMm: r.dimensions_mm,
    bleedMm: r.bleed_mm,
    minDpi: r.min_dpi,
    baseUnitPrice: r.base_unit_price,
    setupFee: r.setup_fee,
    standardDays: r.standard_days,
    rushDays: r.rush_days,
    supportedGsm: JSON.parse(r.supported_gsm_json),
    supportedFinishes: JSON.parse(r.supported_finishes_json),
    quantityTiers: JSON.parse(r.quantity_tiers_json),
    featured: Boolean(r.featured),
  }));
  res.json({ products });
});

app.get('/api/portfolio', (_req, res) => {
  const rows = store.getPortfolioCases();
  const cases = rows.map((c) => ({
    id: c.id,
    client: c.client,
    industry: c.industry,
    title: c.title,
    summary: c.summary,
    paperStock: c.paper_stock,
    finishSpec: c.finish_spec,
    colorSystem: c.color_system,
    turnaround: c.turnaround,
    impactMetric: c.impact_metric,
    palette: JSON.parse(c.palette_json),
  }));
  res.json({ cases });
});

app.post('/api/calculate-quote', (req, res) => {
  const { productId, quantity, gsm, finish, turnaroundMode = 'standard' } = req.body || {};
  const product = store.getProductById(productId || 'prod-luxe-cards');
  if (!product) {
    return res.status(404).json({ error: 'لم يتم العثور على المنتج المحدد في كتالوج المطبعة.' });
  }
  const quote = computeQuote({ product, quantity, gsm, finish, turnaroundMode });
  res.json({ productName: product.name, dimensionsMm: product.dimensions_mm, quote });
});

app.post('/api/preflight', (req, res) => {
  const {
    widthPx = 1050,
    heightPx = 680,
    targetWidthMm = 85,
    targetHeightMm = 55,
    bleedIncluded = true,
    bleedMm = 3,
    fileName = 'artwork-proof.png',
    lang = 'ar',
  } = req.body || {};

  const isAr = lang !== 'en';
  const fullWidthInches = (Number(targetWidthMm) + (bleedIncluded ? Number(bleedMm) * 2 : 0)) / 25.4;
  const fullHeightInches = (Number(targetHeightMm) + (bleedIncluded ? Number(bleedMm) * 2 : 0)) / 25.4;
  const dpiX = Math.round(Number(widthPx) / Math.max(0.2, fullWidthInches));
  const dpiY = Math.round(Number(heightPx) / Math.max(0.2, fullHeightInches));
  const effectiveDpi = Math.min(dpiX, dpiY);

  const checks = isAr
    ? [
        {
          id: 'resolution',
          label: 'دقة الطباعة الفعلية (DPI)',
          value: `${effectiveDpi} DPI`,
          status: effectiveDpi >= 300 ? 'pass' : effectiveDpi >= 200 ? 'advisory' : 'needs-attention',
          plainExplanation:
            effectiveDpi >= 300
              ? 'حدة طباعية فائقة: أكثر من 300 نقطة في البوصة تضمن نصوصاً وشعارات شديدة الوضوح بدون أي بكسلة.'
              : 'الدقة أقل من المعيار المثالي؛ سيقوم فريق ما قبل الطباعة لدينا بتحسين الملف أو تحويل الشعار إلى فيكتور مجاناً قبل التجهيز.',
        },
        {
          id: 'bleed',
          label: `هامش القص والأمان (${bleedMm} مم)`,
          value: bleedIncluded ? `مُضمَّن (${bleedMm} مم)` : 'تمديد تلقائي مجاني',
          status: bleedIncluded ? 'pass' : 'advisory',
          plainExplanation: bleedIncluded
            ? 'يمتد التصميم بأمان خارج خط القص لضمان عدم ظهور أي حواف بيضاء دقيقة بعد التقطيع الهيدروليكي.'
            : 'لم يتم رصد هامش قص في الملف — ستقوم وحدة B-01 بتمديد حواف الخلفية تلقائياً بمقدار 3 مم قبل القص.',
        },
        {
          id: 'cmyk',
          label: 'فرز ألوان CMYK ورقائق الفويل',
          value: 'معايرة G7 القياسية',
          status: 'pass',
          plainExplanation:
            'تتم موازنة تغطية الأحبار وفق معيار ISO Coated v2 لضمان ثراء اللون الأزرق الملكي والأسود العميق دون تلطيخ.',
        },
      ]
    : [
        {
          id: 'resolution',
          label: 'Print Resolution (DPI)',
          value: `${effectiveDpi} DPI`,
          status: effectiveDpi >= 300 ? 'pass' : effectiveDpi >= 200 ? 'advisory' : 'needs-attention',
          plainExplanation:
            effectiveDpi >= 300
              ? 'Crisp studio sharpness: 300+ dots per inch means zero visible pixelation at reading distance.'
              : 'Slightly soft if printed as-is. Our prepress team can vectorize logos or upscale artwork free before plating.',
        },
        {
          id: 'bleed',
          label: `${bleedMm}mm Edge Bleed Margin`,
          value: bleedIncluded ? `${bleedMm}mm Extended` : 'Auto-Extend Enabled',
          status: bleedIncluded ? 'pass' : 'advisory',
          plainExplanation: bleedIncluded
            ? 'Background extends safely past the trim blade so no white slivers appear on finished edges.'
            : 'No bleed margin detected yet — B-01 Prepress will mirror/extend your background edge by 3mm before cutting.',
        },
        {
          id: 'cmyk',
          label: 'CMYK + Foil Ink Separation',
          value: 'G7 Calibrated Profile',
          status: 'pass',
          plainExplanation:
            'Screen RGB colors will be mapped to ISO Coated v2 300% total ink coverage so dark blues stay rich without smudging.',
        },
      ];

  const overall =
    checks.every((c) => c.status === 'pass')
      ? 'pass'
      : checks.some((c) => c.status === 'needs-attention')
      ? 'needs-attention'
      : 'advisory';

  res.json({
    fileName,
    effectiveDpi,
    overall,
    visorMood: overall === 'pass' ? 'delighted' : 'calibrating',
    summary: isAr
      ? overall === 'pass'
        ? `اجتاز الملف ${fileName} جميع فحوصات B-01 بنجاح (${effectiveDpi} DPI مع هامش قص ${bleedMm} مم).`
        : `تم فحص ${fileName} بدقة ${effectiveDpi} DPI — جاهز للتنفيذ مع معالجة مجانية من قسم ما قبل الطباعة.`
      : overall === 'pass'
      ? `${fileName} passed all B-01 press checks (${effectiveDpi} DPI with ${bleedMm}mm bleed).`
      : `${fileName} checked at ${effectiveDpi} DPI — ready with complimentary studio prepress assist.`,
    checks,
  });
});

app.get('/api/orders', (req, res) => {
  const email = (req.query.email || '').toString().trim().toLowerCase();
  res.json({ orders: store.getOrders(email || null) });
});

app.get('/api/orders/:reference', (req, res) => {
  const ref = (req.params.reference || '').trim().toUpperCase();
  const lang = (req.query.lang || 'ar').toString();
  const row = store.getOrderByReference(ref);
  if (!row) {
    return res.status(404).json({
      error:
        lang === 'en'
          ? `We couldn't find ticket "${ref}". Check the BP-2026-XXXX code on your confirmation receipt.`
          : `لم نتمكن من العثور على تذكرة الطباعة "${ref}". يرجى التحقق من الرمز BP-2026-XXXX الموجود في إيصال التأكيد.`,
    });
  }
  res.json({ order: row });
});

app.post('/api/orders', (req, res) => {
  const {
    customerName,
    customerEmail,
    organization = '',
    productId,
    quantity,
    gsm,
    finish,
    turnaroundMode = 'standard',
    artworkTitle = 'تصميم بإشراف الاستوديو',
    preflightDpi = 300,
    preflightStatus = 'تم التحقق بدقة 300 DPI • هامش 3 مم مطابق',
    notes = '',
    lang = 'ar',
  } = req.body || {};

  const isAr = lang !== 'en';

  if (!customerName || !customerName.trim()) {
    return res.status(400).json({
      field: 'customerName',
      error: isAr
        ? 'يرجى كتابة الاسم الكريم لاعتماد بروفة الطباعة الرقمية.'
        : 'Please share a contact name for your press proof.',
    });
  }
  if (!customerEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customerEmail.trim())) {
    return res.status(400).json({
      field: 'customerEmail',
      error: isAr
        ? 'يرجى إدخال بريد إلكتروني صحيح لإرسال البروفة الرقمية وتذكرة المتابعة (لا يلزم رقم هاتف).'
        : 'Please enter a valid email address so we can send your digital proof and backup ticket.',
    });
  }

  const product = store.getProductById(productId || 'prod-luxe-cards');
  if (!product) {
    return res.status(404).json({
      error: isAr ? 'المنتج الطباعي المحدد غير متوفر.' : 'Selected print product was not found.',
    });
  }

  const quote = computeQuote({ product, quantity, gsm, finish, turnaroundMode });
  const randNum = Math.floor(1000 + Math.random() * 9000);
  const reference = `BP-2026-${randNum}`;
  const nowIso = new Date().toISOString();

  const created = store.insertOrder({
    reference,
    customer_name: customerName.trim(),
    customer_email: customerEmail.trim().toLowerCase(),
    organization: organization.trim(),
    product_id: product.id,
    product_name: product.name,
    quantity: quote.quantity,
    gsm: quote.gsm,
    finish: quote.finish,
    turnaround_mode: quote.turnaroundMode,
    artwork_title: artworkTitle,
    preflight_dpi: Number(preflightDpi) || 300,
    preflight_status: preflightStatus,
    notes: notes.trim(),
    unit_price: quote.unitPrice,
    total_price: quote.totalPrice,
    press_stage: 'Preflight Verified — Ready for Plate Proof',
    estimated_ship_date: quote.estimatedShipDate,
    created_at: nowIso,
  });

  res.status(201).json({ order: created, quote });
});

app.post('/api/briefs', (req, res) => {
  const {
    contactName,
    contactEmail,
    scopeType = 'Brand Identity + Print CIP',
    brandStage = 'Growing Studio / Rebrand',
    deliverables = ['Logo & Guidelines', 'Business Cards', 'Packaging'],
    budgetBand = '15,000 – 35,000 EGP',
    timelineWeeks = '2–3 weeks',
    visionNotes = '',
    lang = 'ar',
  } = req.body || {};

  const isAr = lang !== 'en';

  if (!contactName || !contactName.trim()) {
    return res.status(400).json({
      field: 'contactName',
      error: isAr
        ? 'يرجى مشاركة اسمك ليتواصل معك المدير الفني بالعرض المكتوب.'
        : 'Please tell us your name so an art director can reply.',
    });
  }
  if (!contactEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactEmail.trim())) {
    return res.status(400).json({
      field: 'contactEmail',
      error: isAr
        ? 'يرجى إدخال بريد إلكتروني صحيح لاستلام العرض الفني المفصل.'
        : 'Please enter an email address for your written proposal.',
    });
  }

  const reference = `CIP-${Math.floor(1000 + Math.random() * 9000)}`;
  const createdAt = new Date().toISOString();

  store.insertBrief({
    reference,
    contact_name: contactName.trim(),
    contact_email: contactEmail.trim().toLowerCase(),
    scope_type: scopeType,
    brand_stage: brandStage,
    deliverables_json: JSON.stringify(deliverables),
    budget_band: budgetBand,
    timeline_weeks: timelineWeeks,
    vision_notes: visionNotes.trim(),
    created_at: createdAt,
  });

  res.status(201).json({
    reference,
    estimatedResponse: isAr
      ? 'خلال يوم عمل واحد (عرض فني ومالي مكتوب مع إمكانية إرسال عينات ورق)'
      : 'Within 1 business day (written spec + sample swatch mailer option)',
    createdAt,
  });
});

app.post('/api/auth/session', (req, res) => {
  const { email, displayName = 'ضيف الاستوديو', lang = 'ar' } = req.body || {};
  const isAr = lang !== 'en';
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    return res.status(400).json({
      error: isAr
        ? 'أدخل بريداً إلكترونياً صحيحاً — لا يلزم رقم هاتف أو رسائل نصية.'
        : 'Enter a valid email address — no phone number or SMS required.',
    });
  }
  const normalizedEmail = email.trim().toLowerCase();
  let existing = store.getAccount(normalizedEmail);
  let backupCodes;

  if (!existing) {
    backupCodes = Array.from({ length: 4 }, () =>
      `BP-${crypto.randomBytes(2).toString('hex').toUpperCase()}-${crypto.randomBytes(2).toString('hex').toUpperCase()}`
    );
    existing = store.insertAccount({
      email: normalizedEmail,
      displayName: displayName.trim() || normalizedEmail.split('@')[0],
      backupCodes,
      createdAt: new Date().toISOString(),
    });
  } else {
    backupCodes = JSON.parse(existing.backup_codes_json);
  }

  const orders = store.getOrders(normalizedEmail);

  res.json({
    account: {
      email: existing.email,
      displayName: existing.display_name,
      backupCodes,
    },
    orders,
  });
});

app.post('/api/concierge', (req, res) => {
  const q = ((req.body && req.body.question) || '').toString().toLowerCase();
  const lang = ((req.body && req.body.lang) || 'ar').toString();
  const isAr = lang !== 'en';

  let reply = '';
  let suggestedProductId = 'prod-luxe-cards';

  if (
    q.includes('gsm') ||
    q.includes('paper') ||
    q.includes('weight') ||
    q.includes('جرام') ||
    q.includes('ورق') ||
    q.includes('وزن') ||
    q.includes('سمك')
  ) {
    reply = isAr
      ? 'وحدة GSM تعني «جرام لكل متر مربع» وهي معيار سماكة الورق وفخامته باليد: ورق المراسلات المكتبي الفاخر يأتي بوزن 120 جرام، وملفات العروض بوزن 350–450 جرام، أما بطاقاتنا الملكية رباعية الطبقات فتأتي بوزن 600 جرام بصلابة تضاهي البطاقات الائتمانية دون أي انحناء.'
      : 'GSM stands for "grams per square meter" — how substantial paper feels in hand. Letterheads shine at 120 GSM cotton, folders at 350–450 GSM, and our signature Quad-Layer Cards hit 600 GSM (rigid with zero bend).';
    suggestedProductId = 'prod-luxe-cards';
  } else if (
    q.includes('bleed') ||
    q.includes('dpi') ||
    q.includes('margin') ||
    q.includes('هامش') ||
    q.includes('بليد') ||
    q.includes('قص') ||
    q.includes('دقة')
  ) {
    reply = isAr
      ? 'هامش القص (Bleed) هو امتداد إضافي للخلفية بمقدار 3 مم حول التصميم، حتى لا تظهر أي شعيرات بيضاء على الأطراف عند قص مئات الأفرخ بالمقص الهيدروليكي. ومعيار 300 DPI يضمن حدة فائقة للنصوص والشعارات. وحتى إن لم يحتوِ ملفك على هامش قص، تقوم وحدة B-01 بتمديده تلقائياً مجاناً.'
      : 'Bleed is a 3mm extra margin of background color around your artwork so hydraulic trimming never leaves accidental white hairline edges, while 300 DPI guarantees razor-sharp type.';
    suggestedProductId = 'prod-luxe-cards';
  } else if (
    q.includes('foil') ||
    q.includes('gold') ||
    q.includes('uv') ||
    q.includes('finish') ||
    q.includes('ذهب') ||
    q.includes('فويل') ||
    q.includes('ختم') ||
    q.includes('سبوت') ||
    q.includes('حواف')
  ) {
    reply = isAr
      ? 'نوفر 5 تشطيبات حسية فاخرة: الختم الحراري الذهبي اللامع بقوالب نحاسية محفورة، طلاء الحواف بالأزرق الملكي (#0138A6)، سبوت يو في بارز ثلاثي الأبعاد فوق سلوفان مخملي ناعم، أو الورق القطني الطبيعي لمحبي الطابع الكلاسيكي الراقي.'
      : 'We offer five tactile finishes: Solar Gold Hot Foil, Royal Cobalt Edge-Paint, Raised 3D Spot UV over velvet lamination, Soft-Touch Velvet, and Uncoated Mohawk Cotton.';
    suggestedProductId = 'prod-rigid-packaging';
  } else if (
    q.includes('brand') ||
    q.includes('logo') ||
    q.includes('cip') ||
    q.includes('identity') ||
    q.includes('هوية') ||
    q.includes('شعار') ||
    q.includes('مؤسس') ||
    q.includes('باقة')
  ) {
    reply = isAr
      ? 'باقة الهوية المؤسسية المتكاملة (CIP) تجمع بين التصميم الجرافيكي الإبداعي وتنفيذ 12 قطعة مطبوعة متطابقة لونياً (بطاقات، ورق رسمي، أظرف، فولدرات، علب تقديم، ودليل الهوية المطبوع) بمعايرة دقيقة بين الشاشة والورق.'
      : 'Our Complete Corporate Identity Suite (CIP) pairs senior graphic design direction with 12 physical print deliverables calibrated across CMYK, Pantone, and OKLCH web tokens.';
    suggestedProductId = 'prod-cip-suite';
  } else if (
    q.includes('rush') ||
    q.includes('fast') ||
    q.includes('banner') ||
    q.includes('عاجل') ||
    q.includes('سريع') ||
    q.includes('معرض') ||
    q.includes('رول') ||
    q.includes('بانر')
  ) {
    reply = isAr
      ? 'للمعارض والمواعيد العاجلة، يمكنك تفعيل خيار «أولوية الطباعة العاجلة» داخل الحاسبة الفورية؛ تُشحن ستاندات العرض المعمارية خلال 24 ساعة، وتُسلّم البطاقات الفاخرة المختومة بالذهب خلال يومي عمل.'
      : 'Toggle Priority Rush Press in the Live Configurator — Architectural Roll-Up Banners ship in 24 hours, and Foil or Edge-Painted Cards clear inspection in 2 business days.';
    suggestedProductId = 'prod-expo-banner';
  } else {
    reply = isAr
      ? 'مرحباً بك! أنا المستشار الذكي B-01 في استوديو براندي برينت. اسألني بلغة بسيطة عن أوزان الورق (GSM)، الفرق بين الختم الذهبي والسبوت يو في البارز، إعداد هامش القص 3 مم، أو باقات الهوية المؤسسية المتكاملة!'
      : 'I am B-01, your Brandi Print studio concierge. Ask me about paper GSM weights, Gold Foil vs. Raised Spot UV finishes, 3mm bleed & 300 DPI preflight checks, or building a 12-piece Corporate Identity Suite!';
    suggestedProductId = 'prod-cip-suite';
  }

  res.json({
    advisor: isAr ? 'المستشار الذكي B-01' : 'B-01 Press Concierge',
    reply,
    suggestedProductId,
  });
});

export default app;
