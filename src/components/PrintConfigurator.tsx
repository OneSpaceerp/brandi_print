import React, { useEffect, useState } from 'react';
import {
  Upload,
  CheckCircle2,
  AlertCircle,
  Info,
  Clock,
  Sparkles,
  FileCheck2,
  Ruler,
  HelpCircle,
  ArrowRight,
  RotateCcw,
} from 'lucide-react';
import { BrandiVisorPill } from './BrandiVisorPill';
import { FINISH_LABELS, PRODUCT_I18N, type Locale } from '../i18n';
import type {
  PrintFinish,
  PrintProduct,
  QuoteBreakdown,
  PreflightReport,
  PressOrder,
} from '../types';

interface PrintConfiguratorProps {
  lang: Locale;
  products: PrintProduct[];
  selectedFinishOverride?: PrintFinish | null;
  selectedProductIdOverride?: string | null;
  sharedDeviceMode: boolean;
  onOrderCreated: (order: PressOrder) => void;
  onAutoSaveTimestamp: (ts: string | null) => void;
}

const STORAGE_KEY = 'brandi_print_draft_v1';

const GLOSSARY: Record<Locale, Record<string, { title: string; body: string }>> = {
  ar: {
    GSM: {
      title: 'وزن وسماكة الورق (GSM)',
      body: 'تعني «جرام لكل متر مربع»؛ ورق المراسلات الرسمي الفاخر يأتي بوزن 120 جرام، والفولدرات والعلب بوزن 350–450 جرام، أما بطاقات 600 جرام فتتميز بصلابة فاخرة تحاكي البطاقات البنكية.',
    },
    Finish: {
      title: 'التشطيبات الطباعية الفاخرة',
      body: 'معالجات سطحية تُطبّق بعد الطباعة: الختم الحراري الذهبي اللامع بقالب نحاسي، أو طلاء الحواف الجانبية بالأزرق الملكي، أو طبقة سبوت يو في بارزة ثلاثية الأبعاد فوق ملمس مخملي.',
    },
  },
  en: {
    GSM: {
      title: 'Paper Weight (GSM)',
      body: 'Grams per Square Meter — measures paper thickness. 120 GSM is crisp letterhead; 600 GSM feels solid like a luxury hotel keycard.',
    },
    Finish: {
      title: 'Tactile Finishes',
      body: 'Surface treatments applied after CMYK ink: heated metallic Solar Gold foil, hand-painted card edges, or raised 3D polymer gloss.',
    },
  },
};

export const PrintConfigurator: React.FC<PrintConfiguratorProps> = ({
  lang,
  products,
  selectedFinishOverride,
  selectedProductIdOverride,
  sharedDeviceMode,
  onOrderCreated,
  onAutoSaveTimestamp,
}) => {
  const isAr = lang === 'ar';
  const [selectedProductId, setSelectedProductId] = useState<string>('prod-luxe-cards');
  const [quantity, setQuantity] = useState<number>(250);
  const [gsm, setGsm] = useState<number>(600);
  const [finish, setFinish] = useState<PrintFinish>('Solar Gold Foil');
  const [turnaroundMode, setTurnaroundMode] = useState<'standard' | 'rush'>('standard');
  const [showBleedGuides, setShowBleedGuides] = useState<boolean>(true);
  const [activeGlossary, setActiveGlossary] = useState<string | null>(null);

  const [artworkName, setArtworkName] = useState<string>('brandi-studio-master-350dpi.pdf');
  const [artworkPreviewUrl, setArtworkPreviewUrl] = useState<string | null>(null);
  const [artworkPixels, setArtworkPixels] = useState<{ w: number; h: number }>({ w: 1280, h: 860 });
  const [bleedIncluded, setBleedIncluded] = useState<boolean>(true);
  const [preflight, setPreflight] = useState<PreflightReport | null>(null);

  const [quote, setQuote] = useState<QuoteBreakdown | null>(null);
  const [checkoutOpen, setCheckoutOpen] = useState<boolean>(false);
  const [customerName, setCustomerName] = useState<string>('');
  const [customerEmail, setCustomerEmail] = useState<string>('');
  const [organization, setOrganization] = useState<string>('');
  const [notes, setNotes] = useState<string>('');
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [createdOrder, setCreatedOrder] = useState<PressOrder | null>(null);

  useEffect(() => {
    if (sharedDeviceMode) return;
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed.selectedProductId) setSelectedProductId(parsed.selectedProductId);
        if (parsed.quantity) setQuantity(parsed.quantity);
        if (parsed.gsm) setGsm(parsed.gsm);
        if (parsed.finish) setFinish(parsed.finish);
        if (parsed.turnaroundMode) setTurnaroundMode(parsed.turnaroundMode);
        if (parsed.customerName) setCustomerName(parsed.customerName);
        if (parsed.customerEmail) setCustomerEmail(parsed.customerEmail);
        if (parsed.organization) setOrganization(parsed.organization);
        if (parsed.savedAt) onAutoSaveTimestamp(parsed.savedAt);
      }
    } catch {
      // Ignore storage parse error
    }
  }, [sharedDeviceMode]);

  useEffect(() => {
    if (selectedFinishOverride) setFinish(selectedFinishOverride);
  }, [selectedFinishOverride]);

  useEffect(() => {
    if (selectedProductIdOverride) setSelectedProductId(selectedProductIdOverride);
  }, [selectedProductIdOverride]);

  const currentProduct =
    products.find((p) => p.id === selectedProductId) || products[0] || null;

  useEffect(() => {
    if (!currentProduct) return;
    if (!currentProduct.supportedGsm.includes(gsm)) {
      setGsm(currentProduct.supportedGsm[currentProduct.supportedGsm.length - 1]);
    }
    if (!currentProduct.supportedFinishes.includes(finish)) {
      setFinish(currentProduct.supportedFinishes[0]);
    }
    if (!currentProduct.quantityTiers.includes(quantity)) {
      setQuantity(currentProduct.quantityTiers[1] || currentProduct.quantityTiers[0]);
    }
  }, [currentProduct?.id]);

  useEffect(() => {
    if (sharedDeviceMode) {
      localStorage.removeItem(STORAGE_KEY);
      onAutoSaveTimestamp(null);
      return;
    }
    const savedAt = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          selectedProductId,
          quantity,
          gsm,
          finish,
          turnaroundMode,
          customerName,
          customerEmail,
          organization,
          savedAt,
        })
      );
      onAutoSaveTimestamp(savedAt);
    } catch {
      // Ignore quota errors
    }
  }, [
    selectedProductId,
    quantity,
    gsm,
    finish,
    turnaroundMode,
    customerName,
    customerEmail,
    organization,
    sharedDeviceMode,
  ]);

  useEffect(() => {
    if (!currentProduct) return;
    let cancelled = false;
    fetch('/api/calculate-quote', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        productId: currentProduct.id,
        quantity,
        gsm,
        finish,
        turnaroundMode,
      }),
    })
      .then((r) => r.json())
      .then((data) => {
        if (!cancelled && data.quote) setQuote(data.quote);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [currentProduct?.id, quantity, gsm, finish, turnaroundMode]);

  useEffect(() => {
    if (!currentProduct) return;
    const nums = currentProduct.dimensionsMm.match(/\d+/g);
    const targetWidthMm = nums && nums[0] ? Number(nums[0]) : 85;
    const targetHeightMm = nums && nums[1] ? Number(nums[1]) : 55;

    let cancelled = false;
    fetch('/api/preflight', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        widthPx: artworkPixels.w,
        heightPx: artworkPixels.h,
        targetWidthMm,
        targetHeightMm,
        bleedIncluded,
        bleedMm: currentProduct.bleedMm,
        fileName: artworkName,
        lang,
      }),
    })
      .then((r) => r.json())
      .then((data: PreflightReport) => {
        if (!cancelled) setPreflight(data);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [artworkPixels.w, artworkPixels.h, bleedIncluded, artworkName, currentProduct?.id, lang]);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setArtworkName(file.name);
    if (file.type.startsWith('image/')) {
      const objectUrl = URL.createObjectURL(file);
      setArtworkPreviewUrl(objectUrl);
      const img = new Image();
      img.onload = () => {
        setArtworkPixels({ w: img.naturalWidth, h: img.naturalHeight });
      };
      img.src = objectUrl;
    } else {
      setArtworkPreviewUrl(null);
      setArtworkPixels({ w: 2480, h: 1748 });
    }
  };

  const handleSubmitOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    if (!customerName.trim()) {
      setFormError(
        isAr
          ? 'يرجى كتابة الاسم الكريم لاعتماد بروفة الطباعة الرقمية.'
          : 'Please enter your name so we know whom to address on the press proof.'
      );
      return;
    }
    if (!customerEmail.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customerEmail.trim())) {
      setFormError(
        isAr
          ? 'يرجى إدخال بريد إلكتروني صحيح لإرسال البروفة وتذكرة المتابعة (لا يلزم رقم هاتف).'
          : 'Please enter a valid email address (no phone number or account password needed).'
      );
      return;
    }
    if (!currentProduct) return;

    setSubmitting(true);
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName,
          customerEmail,
          organization,
          productId: currentProduct.id,
          quantity,
          gsm,
          finish,
          turnaroundMode,
          artworkTitle: artworkName,
          preflightDpi: preflight?.effectiveDpi || 300,
          preflightStatus: preflight?.summary || '300 DPI Studio Verified',
          notes,
          lang,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setFormError(
          data.error ||
            (isAr
              ? 'تعذر إرسال الطلب حالياً، إعداداتك محفوظة محلياً بأمان.'
              : 'Could not submit press order right now. Your settings remain saved.')
        );
      } else {
        setCreatedOrder(data.order);
        onOrderCreated(data.order);
      }
    } catch {
      setFormError(
        isAr
          ? 'انقطع الاتصال مؤقتاً — جميع اختياراتك وتفاصيل التسعير محفوظة محلياً.'
          : 'Network connection interrupted — your quote settings are safely stored locally.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (!currentProduct) return null;

  const localizedCurrent = PRODUCT_I18N[currentProduct.id]?.[lang] || {
    name: currentProduct.name,
    category: currentProduct.category,
    tagline: currentProduct.tagline,
  };

  return (
    <section
      id="configurator"
      aria-labelledby="configurator-heading"
      className="py-16 lg:py-24 border-b border-[var(--border-hairline)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-xs font-bold text-[var(--brand-accent-ink)]">
              {isAr
                ? 'محرك التسعير والفحص الفوري • متاح بالكامل دون تسجيل حساب'
                : 'Interactive Studio Engine • Zero Signup Required'}
            </span>
            <h2 id="configurator-heading" className="text-3xl sm:text-4xl font-extrabold mt-1">
              {isAr
                ? 'حاسبة المطبوعات الفاخرة ومختبر فحص الملفات B-01'
                : 'Live Print Configurator & B-01 Preflight Lab'}
            </h2>
          </div>
          <p className="text-sm text-[var(--text-muted)] max-w-md">
            {isAr
              ? 'اختر نوع الورق والتشطيب، وعاين هوامش القص 3 مم على ملفك مباشرة، واحصل على تسعيرة تفصيلية فورية بشرح مبسط لكل خطوة.'
              : 'Configure tactile stocks, inspect 3mm bleed lines on your artwork, and get instant transparent pricing with plain-language guidance.'}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Configuration Controls (7 Cols) */}
          <div className="lg:col-span-7 space-y-6">
            {/* Step 1 */}
            <div className="rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-hairline)] p-5 sm:p-6 shadow-xs">
              <div className="flex items-center justify-between gap-2 mb-4">
                <span className="text-xs font-bold px-2.5 py-1 rounded-md bg-[var(--bg-subtle)] text-[var(--brand-primary)]">
                  {isAr ? 'الخطوة 1 من 3 • المنتج وخامة الورق' : 'STEP 1 OF 3 • FORMAT & SUBSTRATE'}
                </span>
                <span className="font-mono-ltr text-xs text-[var(--text-muted)]">
                  {currentProduct.dimensionsMm}
                </span>
              </div>

              <span className="block text-sm font-bold text-[var(--text-heading)] mb-2.5">
                {isAr ? 'اختر نوع المطبوعات أو باقة الهوية' : 'Choose Print or Brand Deliverable'}
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-6" role="radiogroup" aria-label="Print deliverables">
                {products.map((prod) => {
                  const active = prod.id === currentProduct.id;
                  const loc = PRODUCT_I18N[prod.id]?.[lang] || {
                    name: prod.name,
                    category: prod.category,
                  };
                  return (
                    <button
                      key={prod.id}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => {
                        setSelectedProductId(prod.id);
                        setCreatedOrder(null);
                      }}
                      className={`cursor-pointer min-h-[64px] p-3.5 rounded-xl border text-start transition-colors flex flex-col justify-between ${
                        active
                          ? 'bg-[#0138A6] text-white border-[#0138A6] shadow-xs'
                          : 'bg-[var(--bg-canvas)] text-[var(--text-heading)] border-[var(--border-hairline)] hover:border-[var(--brand-primary)]'
                      }`}
                    >
                      <span className="text-sm font-bold leading-snug">{loc.name}</span>
                      <span
                        className={`text-[11px] mt-1 flex items-center justify-between gap-2 ${
                          active ? 'text-[#FDC803]' : 'text-[var(--text-muted)]'
                        }`}
                      >
                        <span>{loc.category}</span>
                        <span className="font-mono-ltr">{prod.dimensionsMm}</span>
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* GSM */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-bold text-[var(--text-heading)]">
                      {isAr ? 'سماكة الورق (GSM)' : 'Paper Stock Weight (GSM)'}
                    </span>
                    <button
                      type="button"
                      onClick={() => setActiveGlossary(activeGlossary === 'GSM' ? null : 'GSM')}
                      className="cursor-pointer inline-flex items-center gap-1 text-xs font-semibold text-[var(--brand-primary)] hover:underline min-h-[32px] px-1"
                    >
                      <HelpCircle className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{isAr ? 'ما معنى GSM؟' : 'What is GSM?'}</span>
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2" role="group" aria-label="Paper GSM weight">
                    {currentProduct.supportedGsm.map((weight) => (
                      <button
                        key={weight}
                        type="button"
                        aria-pressed={gsm === weight}
                        onClick={() => setGsm(weight)}
                        className={`cursor-pointer min-h-[44px] px-4 py-2 rounded-lg text-xs font-bold border transition-colors ${
                          gsm === weight
                            ? 'bg-[#021545] text-[#FDC803] border-[#021545]'
                            : 'bg-[var(--bg-canvas)] text-[var(--text-heading)] border-[var(--border-hairline)] hover:border-[var(--brand-primary)]'
                        }`}
                      >
                        {isAr ? `${weight} جرام` : `${weight} GSM`}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Quantity */}
                <div>
                  <span className="block text-sm font-bold text-[var(--text-heading)] mb-2">
                    {isAr ? 'الكمية المطلوبة' : 'Press Run Quantity'}
                  </span>
                  <div className="flex flex-wrap gap-2" role="group" aria-label="Press run quantity">
                    {currentProduct.quantityTiers.map((tier) => (
                      <button
                        key={tier}
                        type="button"
                        aria-pressed={quantity === tier}
                        onClick={() => setQuantity(tier)}
                        className={`cursor-pointer min-h-[44px] px-3.5 py-2 rounded-lg font-mono-ltr text-xs font-bold border transition-colors ${
                          quantity === tier
                            ? 'bg-[#0138A6] text-white border-[#0138A6]'
                            : 'bg-[var(--bg-canvas)] text-[var(--text-heading)] border-[var(--border-hairline)] hover:border-[var(--brand-primary)]'
                        }`}
                      >
                        {tier.toLocaleString()}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Finishes */}
              <div className="mt-5">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-bold text-[var(--text-heading)]">
                    {isAr ? 'نوع التشطيب والختم الحراري' : 'Tactile Finish & Foil Treatment'}
                  </span>
                  <button
                    type="button"
                    onClick={() => setActiveGlossary(activeGlossary === 'Finish' ? null : 'Finish')}
                    className="cursor-pointer inline-flex items-center gap-1 text-xs font-semibold text-[var(--brand-primary)] hover:underline min-h-[32px] px-1"
                  >
                    <HelpCircle className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{isAr ? 'مقارنة التشطيبات' : 'Compare finishes'}</span>
                  </button>
                </div>
                <div className="flex flex-wrap gap-2" role="group" aria-label="Tactile finish options">
                  {currentProduct.supportedFinishes.map((fin) => (
                    <button
                      key={fin}
                      type="button"
                      aria-pressed={finish === fin}
                      onClick={() => setFinish(fin)}
                      className={`cursor-pointer min-h-[44px] px-3.5 py-2 rounded-lg text-xs font-bold border transition-colors ${
                        finish === fin
                          ? 'bg-[#FDC803] text-[#021545] border-[#D4A300] shadow-xs'
                          : 'bg-[var(--bg-canvas)] text-[var(--text-heading)] border-[var(--border-hairline)] hover:border-[var(--brand-primary)]'
                      }`}
                    >
                      {FINISH_LABELS[lang][fin]}
                    </button>
                  ))}
                </div>
              </div>

              {activeGlossary && GLOSSARY[lang][activeGlossary] && (
                <div className="mt-4 p-3.5 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-hairline)] flex items-start gap-2.5 text-xs text-[var(--text-primary)]">
                  <Info className="w-4 h-4 text-[var(--brand-primary)] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <strong className="font-bold text-[var(--text-heading)]">
                      {GLOSSARY[lang][activeGlossary].title}:{' '}
                    </strong>
                    {GLOSSARY[lang][activeGlossary].body}
                  </div>
                </div>
              )}

              {/* Turnaround */}
              <div className="mt-5 pt-5 border-t border-[var(--border-hairline)] grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  aria-pressed={turnaroundMode === 'standard'}
                  onClick={() => setTurnaroundMode('standard')}
                  className={`cursor-pointer min-h-[54px] p-3 rounded-xl border text-start flex items-center justify-between ${
                    turnaroundMode === 'standard'
                      ? 'bg-[var(--bg-subtle)] border-[var(--brand-primary)]'
                      : 'bg-[var(--bg-canvas)] border-[var(--border-hairline)]'
                  }`}
                >
                  <div>
                    <p className="text-xs font-bold text-[var(--text-heading)]">
                      {isAr ? 'جدول التنفيذ القياسي' : 'Standard Studio Press'}
                    </p>
                    <p className="text-xs text-[var(--text-muted)]">
                      {isAr ? `${currentProduct.standardDays} أيام عمل` : `${currentProduct.standardDays} business days`}
                    </p>
                  </div>
                  <Clock className="w-4 h-4 text-[var(--brand-primary)] shrink-0" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  aria-pressed={turnaroundMode === 'rush'}
                  onClick={() => setTurnaroundMode('rush')}
                  className={`cursor-pointer min-h-[54px] p-3 rounded-xl border text-start flex items-center justify-between ${
                    turnaroundMode === 'rush'
                      ? 'bg-[var(--bg-subtle)] border-[var(--brand-primary)]'
                      : 'bg-[var(--bg-canvas)] border-[var(--border-hairline)]'
                  }`}
                >
                  <div>
                    <p className="text-xs font-bold text-[var(--text-heading)]">
                      {isAr ? 'أولوية الطباعة العاجلة (+28%)' : 'Priority Rush Press (+28%)'}
                    </p>
                    <p className="text-xs text-[var(--text-muted)]">
                      {isAr
                        ? `الشحن خلال ${currentProduct.rushDays} يوم عمل`
                        : `Ships in ${currentProduct.rushDays} business days`}
                    </p>
                  </div>
                  <Sparkles className="w-4 h-4 text-[var(--brand-accent-ink)] shrink-0" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Step 2: Artwork Preflight */}
            <div className="rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-hairline)] p-5 sm:p-6 shadow-xs">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <span className="text-xs font-bold px-2.5 py-1 rounded-md bg-[var(--bg-subtle)] text-[var(--brand-primary)]">
                  {isAr
                    ? 'الخطوة 2 من 3 • فحص ملف التصميم عبر B-01 (اختياري)'
                    : 'STEP 2 OF 3 • B-01 ARTWORK PREFLIGHT (OPTIONAL)'}
                </span>
                <BrandiVisorPill
                  mood={preflight?.visorMood || 'delighted'}
                  size="sm"
                  label={
                    isAr
                      ? preflight?.overall === 'pass'
                        ? 'مطابق 300+ DPI'
                        : 'دعم فني مجاني'
                      : preflight?.overall === 'pass'
                      ? '300+ DPI READY'
                      : 'STUDIO ASSIST'
                  }
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
                <div className="md:col-span-6">
                  <div className="relative rounded-xl bg-[#021545] p-4 border border-[#0138A6]/30 overflow-hidden">
                    <div
                      className={`relative rounded-lg p-3 transition-all ${
                        showBleedGuides ? 'border-2 border-dashed border-[#FDC803]/80' : 'border-2 border-transparent'
                      }`}
                    >
                      <div
                        className={`relative rounded bg-white text-[#021545] p-4 min-h-[126px] flex flex-col justify-between overflow-hidden ${
                          showBleedGuides ? 'ring-1 ring-[#0138A6]' : ''
                        }`}
                      >
                        {artworkPreviewUrl ? (
                          <img
                            src={artworkPreviewUrl}
                            alt={artworkName}
                            className="absolute inset-0 w-full h-full object-cover opacity-90"
                          />
                        ) : null}
                        <div className="relative z-10 flex items-center justify-between gap-1">
                          <span className="font-mono-ltr px-2 py-0.5 rounded bg-[#021545]/85 text-white text-[10px]">
                            {currentProduct.dimensionsMm}
                          </span>
                          <span className="px-2 py-0.5 rounded bg-[#FDC803] text-[#021545] font-bold text-[10px]">
                            {FINISH_LABELS[lang][finish].split('(')[0]}
                          </span>
                        </div>
                        <div className="relative z-10 mt-6 bg-white/92 backdrop-blur-xs rounded px-2.5 py-1.5 border border-[#D8E2F0]">
                          <p className="font-mono-ltr text-xs font-bold truncate text-[#021545]">
                            {artworkName}
                          </p>
                          <p className="font-mono-ltr text-[10px] text-[#475569]">
                            {artworkPixels.w} × {artworkPixels.h} px • {preflight?.effectiveDpi || 300} DPI
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="mt-2.5 flex items-center justify-between text-[11px] text-[#DAE7FB]">
                      <span>
                        {isAr
                          ? `الإطار المتقطع = هامش قص ${currentProduct.bleedMm} مم`
                          : `Yellow dashed = ${currentProduct.bleedMm}mm Bleed`}
                      </span>
                      <button
                        type="button"
                        onClick={() => setShowBleedGuides((v) => !v)}
                        className="cursor-pointer underline text-[#FDC803] min-h-[32px] px-1 font-semibold"
                      >
                        {showBleedGuides
                          ? isAr
                            ? 'إخفاء الخطوط'
                            : 'Hide guides'
                          : isAr
                          ? 'إظهار الخطوط'
                          : 'Show guides'}
                      </button>
                    </div>
                  </div>
                </div>

                <div className="md:col-span-6 space-y-3">
                  <label
                    htmlFor="artwork-file-input"
                    className="cursor-pointer min-h-[52px] w-full px-4 py-3 rounded-xl border-2 border-dashed border-[var(--brand-primary)]/45 hover:border-[var(--brand-primary)] bg-[var(--bg-canvas)] flex items-center justify-center gap-2.5 text-sm font-bold text-[var(--text-heading)] transition-colors"
                  >
                    <Upload className="w-4 h-4 text-[var(--brand-primary)] shrink-0" aria-hidden="true" />
                    <span>
                      {isAr ? 'ارفع ملف التصميم للفحص (PNG, JPG, PDF, SVG)' : 'Upload Artwork (PNG, JPG, PDF, SVG)'}
                    </span>
                    <input
                      id="artwork-file-input"
                      type="file"
                      accept="image/*,.pdf,.svg"
                      onChange={handleFileUpload}
                      className="sr-only"
                    />
                  </label>

                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setArtworkPreviewUrl(null);
                        setArtworkName('brandi-hi-res-print-master.pdf');
                        setArtworkPixels({ w: 1450, h: 980 });
                        setBleedIncluded(true);
                      }}
                      className="cursor-pointer min-h-[40px] px-3 py-1.5 rounded-lg text-xs font-semibold bg-[var(--bg-subtle)] text-[var(--text-heading)] border border-[var(--border-hairline)]"
                    >
                      {isAr ? 'تجربة ملف قياسي (350 DPI)' : 'Test 350 DPI Master'}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setArtworkPreviewUrl(null);
                        setArtworkName('web-screenshot-draft.png');
                        setArtworkPixels({ w: 640, h: 420 });
                        setBleedIncluded(false);
                      }}
                      className="cursor-pointer min-h-[40px] px-3 py-1.5 rounded-lg text-xs font-semibold bg-[var(--bg-subtle)] text-[var(--text-heading)] border border-[var(--border-hairline)]"
                    >
                      {isAr ? 'تجربة صورة منخفضة الدقة' : 'Test Low-Res Draft'}
                    </button>
                  </div>

                  <label className="flex items-center gap-2.5 text-xs text-[var(--text-primary)] cursor-pointer min-h-[36px]">
                    <input
                      type="checkbox"
                      checked={bleedIncluded}
                      onChange={(e) => setBleedIncluded(e.target.checked)}
                      className="w-4 h-4 accent-[#0138A6] rounded"
                    />
                    <span>
                      {isAr
                        ? `ملفي يتضمن مسبقاً هامش قص خارجي (${currentProduct.bleedMm} مم)`
                        : `My file already includes ${currentProduct.bleedMm}mm edge bleed`}
                    </span>
                  </label>
                </div>
              </div>

              {preflight && (
                <div className="mt-5 pt-4 border-t border-[var(--border-hairline)] space-y-2.5">
                  {preflight.checks.map((chk) => (
                    <div
                      key={chk.id}
                      className="p-3 rounded-xl bg-[var(--bg-canvas)] border border-[var(--border-hairline)] flex items-start gap-3"
                    >
                      {chk.status === 'pass' ? (
                        <CheckCircle2
                          className="w-4 h-4 text-[var(--status-success)] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                      ) : (
                        <AlertCircle
                          className="w-4 h-4 text-[var(--status-warning)] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                      )}
                      <div className="flex-1 text-xs">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-bold text-[var(--text-heading)]">{chk.label}</span>
                          <span
                            className={`font-bold ${
                              chk.status === 'pass'
                                ? 'text-[var(--status-success)]'
                                : 'text-[var(--status-warning)]'
                            }`}
                          >
                            {chk.value}
                          </span>
                        </div>
                        <p className="text-[var(--text-muted)] mt-0.5 leading-relaxed">{chk.plainExplanation}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Sticky Live Quote & Checkout (5 Cols) */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="rounded-2xl bg-[var(--bg-surface)] border-2 border-[#0138A6]/25 p-5 sm:p-6 shadow-md">
              <div className="flex items-center justify-between pb-4 border-b border-[var(--border-hairline)]">
                <div>
                  <span className="text-xs font-semibold text-[var(--text-muted)]">
                    {isAr ? 'ملخص التسعير الفوري الشامل' : 'Itemized Studio Estimate'}
                  </span>
                  <h3 className="text-xl font-extrabold mt-0.5">{localizedCurrent.name}</h3>
                </div>
                <Ruler className="w-5 h-5 text-[var(--brand-primary)] shrink-0" aria-hidden="true" />
              </div>

              {quote && (
                <div className="py-4 space-y-3 border-b border-[var(--border-hairline)] text-sm">
                  <div className="flex justify-between gap-2">
                    <span className="text-[var(--text-muted)]">{isAr ? 'المواصفات والكمية' : 'Specification'}</span>
                    <span className="font-bold text-[var(--text-heading)]">
                      {isAr
                        ? `${quote.quantity.toLocaleString()} قطعة • ${quote.gsm} جرام`
                        : `${quote.quantity.toLocaleString()} pcs • ${quote.gsm} GSM`}
                    </span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-[var(--text-muted)]">{isAr ? 'التشطيب المطبعي' : 'Tactile Finish'}</span>
                    <span className="font-bold text-[var(--text-heading)] text-end">
                      {FINISH_LABELS[lang][quote.finish]}
                    </span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-[var(--text-muted)]">{isAr ? 'تكلفة التشغيل والطباعة' : 'Print Run Subtotal'}</span>
                    <span className="font-semibold text-[var(--text-heading)]">
                      {isAr
                        ? `${quote.subtotalPrint.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} ج.م`
                        : `EGP ${quote.subtotalPrint.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
                    </span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-[var(--text-muted)]">
                      {isAr ? 'تجهيز الزنكات وقالب الفويل' : 'Plate / Foil Die Calibration'}
                    </span>
                    <span className="font-semibold text-[var(--text-heading)]">
                      {isAr
                        ? `${quote.setupFee.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} ج.م`
                        : `EGP ${quote.setupFee.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
                    </span>
                  </div>
                  {quote.volumeSavingsPercent > 0 && (
                    <div className="flex justify-between gap-2 text-[var(--status-success)] font-bold">
                      <span>{isAr ? 'خصم الكميات المطبق' : 'Volume Run Savings'}</span>
                      <span className="font-mono-ltr">-{quote.volumeSavingsPercent}%</span>
                    </div>
                  )}
                  <div className="flex justify-between gap-2">
                    <span className="text-[var(--text-muted)]">{isAr ? 'موعد التسليم المتوقع' : 'Estimated Dispatch'}</span>
                    <span className="font-mono-ltr font-bold text-[var(--text-heading)]">
                      {quote.estimatedShipDate} ({quote.estimatedDays}d)
                    </span>
                  </div>

                  <div className="pt-3 border-t border-[var(--border-hairline)] flex items-baseline justify-between gap-2">
                    <div>
                      <span className="block text-xs font-bold text-[var(--text-muted)]">
                        {isAr ? 'الإجمالي النهائي الشامل' : 'Total All-Inclusive'}
                      </span>
                      <span className="text-xs text-[var(--text-muted)]">
                        {isAr
                          ? `(${quote.unitPrice.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} ج.م / للقطعة)`
                          : `(EGP ${quote.unitPrice.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} / unit)`}
                      </span>
                    </div>
                    <span className="text-2xl sm:text-3xl font-extrabold text-[var(--text-heading)]">
                      {isAr
                        ? `${quote.totalPrice.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} ج.م`
                        : `EGP ${quote.totalPrice.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
                    </span>
                  </div>
                </div>
              )}

              {createdOrder ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="mt-5 p-4 rounded-xl bg-[var(--bg-subtle)] border border-[var(--status-success)] space-y-3"
                >
                  <div className="flex items-center gap-2 text-[var(--status-success)] font-bold text-sm">
                    <FileCheck2 className="w-5 h-5 shrink-0" aria-hidden="true" />
                    <span>
                      {isAr ? 'تم إصدار تذكرة الطباعة:' : 'Press Ticket Issued:'}{' '}
                      <span className="font-mono-ltr">{createdOrder.reference}</span>
                    </span>
                  </div>
                  <p className="text-xs text-[var(--text-primary)] leading-relaxed">
                    {isAr ? (
                      <>
                        تم تسجيل طلب البروفة الرقمية وإرساله إلى{' '}
                        <strong className="font-mono-ltr">{createdOrder.customer_email}</strong>. موعد الشحن
                        المتوقع: <strong className="font-mono-ltr">{createdOrder.estimated_ship_date}</strong>.
                      </>
                    ) : (
                      <>
                        Your digital proof and printable backup ticket have been queued for{' '}
                        <strong>{createdOrder.customer_email}</strong>. Estimated ship date:{' '}
                        <strong className="font-mono-ltr">{createdOrder.estimated_ship_date}</strong>.
                      </>
                    )}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setCreatedOrder(null);
                      setCheckoutOpen(false);
                    }}
                    className="cursor-pointer min-h-[44px] w-full px-4 py-2 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-hairline)] text-xs font-bold inline-flex items-center justify-center gap-1.5"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{isAr ? 'تسعير منتج مطبعي آخر' : 'Configure Another Print Item'}</span>
                  </button>
                </div>
              ) : !checkoutOpen ? (
                <div className="mt-5 space-y-3">
                  <button
                    type="button"
                    onClick={() => setCheckoutOpen(true)}
                    className="cursor-pointer min-h-[48px] w-full px-5 py-3 rounded-xl bg-[#0138A6] hover:bg-[#002B85] text-white font-bold text-base transition-colors inline-flex items-center justify-center gap-2"
                  >
                    <span>
                      {isAr ? 'احجز موعد الطباعة واطلب البروفة الرقمية' : 'Proceed to Digital Proof & Ticket'}
                    </span>
                    <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
                  </button>
                  <p className="text-xs text-center text-[var(--text-muted)]">
                    {isAr
                      ? 'بدون إنشاء حساب أو دفع مسبق — يتم السداد فقط بعد مراجعتك واعتمادك للبروفة الرقمية.'
                      : 'No account signup or upfront card charge — pay only after approving your digital press proof.'}
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmitOrder} className="mt-5 space-y-4" noValidate>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[var(--brand-primary)]">
                      {isAr ? 'الخطوة 3 من 3 • بيانات استلام البروفة' : 'STEP 3 OF 3 • PROOF DELIVERY DETAILS'}
                    </span>
                    <button
                      type="button"
                      onClick={() => setCheckoutOpen(false)}
                      className="cursor-pointer text-xs font-semibold text-[var(--text-muted)] hover:underline min-h-[32px] px-1"
                    >
                      {isAr ? 'رجوع' : 'Back'}
                    </button>
                  </div>

                  <div>
                    <label
                      htmlFor="order-name"
                      className="block text-xs font-bold text-[var(--text-heading)] mb-1"
                    >
                      {isAr ? 'الاسم الكامل (مطلوب)' : 'Your Name (Required)'}
                    </label>
                    <input
                      id="order-name"
                      type="text"
                      required
                      autoComplete={sharedDeviceMode ? 'off' : 'name'}
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder={isAr ? 'مثال: م. طارق المنصوري' : 'e.g., Amira Hassan'}
                      className="w-full min-h-[44px] px-3.5 py-2 rounded-lg bg-[var(--bg-canvas)] border border-[var(--border-hairline)] text-sm text-[var(--text-heading)]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="order-email"
                      className="block text-xs font-bold text-[var(--text-heading)] mb-1"
                    >
                      {isAr
                        ? 'البريد الإلكتروني لاستلام البروفة والتذكرة (لا يلزم رقم هاتف)'
                        : 'Email for Proof & Ticket (Required — No SMS Needed)'}
                    </label>
                    <input
                      id="order-email"
                      type="email"
                      dir="ltr"
                      required
                      autoComplete={sharedDeviceMode ? 'off' : 'email'}
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      placeholder="you@studio.com"
                      className="w-full min-h-[44px] px-3.5 py-2 rounded-lg bg-[var(--bg-canvas)] border border-[var(--border-hairline)] text-sm text-[var(--text-heading)] text-start"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="order-org"
                      className="block text-xs font-bold text-[var(--text-heading)] mb-1"
                    >
                      {isAr ? 'اسم الشركة أو العلامة التجارية (اختياري)' : 'Studio / Company (Optional)'}
                    </label>
                    <input
                      id="order-org"
                      type="text"
                      autoComplete="off"
                      value={organization}
                      onChange={(e) => setOrganization(e.target.value)}
                      placeholder={isAr ? 'اختياري' : 'Optional'}
                      className="w-full min-h-[44px] px-3.5 py-2 rounded-lg bg-[var(--bg-canvas)] border border-[var(--border-hairline)] text-sm text-[var(--text-heading)]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="order-notes"
                      className="block text-xs font-bold text-[var(--text-heading)] mb-1"
                    >
                      {isAr ? 'ملاحظات الألوان أو طلب عينة ورق (اختياري)' : 'Press Notes or Pantone Match (Optional)'}
                    </label>
                    <textarea
                      id="order-notes"
                      rows={2}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder={
                        isAr
                          ? 'مثال: يرجى مراجعة توسيط الشعار وإرفاق عينة ورق قطني.'
                          : 'e.g., Please check logo centering and send paper swatch.'
                      }
                      className="w-full px-3.5 py-2 rounded-lg bg-[var(--bg-canvas)] border border-[var(--border-hairline)] text-sm text-[var(--text-heading)]"
                    />
                  </div>

                  {formError && (
                    <div
                      role="alert"
                      className="p-3 rounded-lg bg-[#B8523B]/10 border border-[var(--status-error)] text-xs text-[var(--status-error)] font-bold"
                    >
                      {formError}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="cursor-pointer min-h-[48px] w-full px-5 py-3 rounded-xl bg-[#FDC803] hover:bg-[#FFD644] text-[#021545] font-extrabold text-sm transition-colors disabled:opacity-60"
                  >
                    {submitting
                      ? isAr
                        ? 'جارٍ إصدار تذكرة الطباعة…'
                        : 'Generating Press Ticket…'
                      : isAr
                      ? 'تأكيد الحجز وطلب البروفة الرقمية مجاناً'
                      : 'Reserve Press Slot & Request Free Proof'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
