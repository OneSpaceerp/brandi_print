import React, { useEffect, useState } from 'react';
import { Eye, Download, Sparkles } from 'lucide-react';
import type { Locale } from '../i18n';

type BannerFormatId = 'web-hero' | 'social-x' | 'ig-square' | 'print-rollup';
type ArtDirectionId = 'midnight-foil' | 'swiss-paper' | 'cobalt-kinetic';

const FORMATS: {
  id: BannerFormatId;
  arLabel: string;
  enLabel: string;
  dims: string;
  ratioClass: string;
  arSpec: string;
  enSpec: string;
}[] = [
  {
    id: 'web-hero',
    arLabel: 'واجهة حملة موقع إلكتروني',
    enLabel: 'Website Campaign Hero',
    dims: '1920 × 600 px (~3.2:1)',
    ratioClass: 'aspect-[16/6]',
    arSpec: 'ألوان قياسية • منطقة أمان مركزية 80% • نسبة نص متوازنة',
    enSpec: 'RGB sRGB • Central 80% Safe Zone • <18% Text Ratio',
  },
  {
    id: 'social-x',
    arLabel: 'غلاف لينكدإن ومنصة X',
    enLabel: 'LinkedIn / X Launch Header',
    dims: '1500 × 500 px (3:1)',
    ratioClass: 'aspect-[3/1]',
    arSpec: 'مراعاة موضع الصورة الشخصية • تباين لوني فائق AA+',
    enSpec: 'Avatar-Cleared Gutter • 4.5:1+ AA Contrast',
  },
  {
    id: 'ig-square',
    arLabel: 'منشور إنستغرام مربع',
    enLabel: 'Instagram Carousel Cover',
    dims: '1080 × 1080 px (1:1)',
    ratioClass: 'aspect-square max-w-md mx-auto',
    arSpec: 'إطار أمان 80% • تسلسل بصري واضح بالعناوين',
    enSpec: '80% Safe Frame • Bold Display Hierarchy',
  },
  {
    id: 'print-rollup',
    arLabel: 'ستاند رول أب للمعارض (طباعة)',
    enLabel: 'Exhibition Print Roll-Up',
    dims: '850 × 2000 mm (Print)',
    ratioClass: 'aspect-[9/14] max-w-sm mx-auto',
    arSpec: 'فرز CMYK بدقة 300 DPI • هامش قص 5 مم • هامش قاعدة سفلية 150 مم',
    enSpec: 'CMYK 300 DPI • 5mm All-Side Bleed • 150mm Bottom Cassette Margin',
  },
];

export const BannerShowcase: React.FC<{ lang: Locale }> = ({ lang }) => {
  const isAr = lang === 'ar';
  const [formatId, setFormatId] = useState<BannerFormatId>('web-hero');
  const [artStyle, setArtStyle] = useState<ArtDirectionId>('midnight-foil');
  const [showSafeZone, setShowSafeZone] = useState<boolean>(true);
  const [headline, setHeadline] = useState<string>(
    'دقة أحبار استثنائية.. وفخامة ملموسة في كل تفصيلة.'
  );

  useEffect(() => {
    setHeadline(
      isAr
        ? 'دقة أحبار استثنائية.. وفخامة ملموسة في كل تفصيلة.'
        : 'Precision Ink. Unforgettable Tactile Craft.'
    );
  }, [isAr]);

  const activeFormat = FORMATS.find((f) => f.id === formatId) || FORMATS[0];

  const surfaceTheme =
    artStyle === 'midnight-foil'
      ? 'bg-gradient-to-br from-[#021545] via-[#031B54] to-[#010B26] text-white'
      : artStyle === 'swiss-paper'
      ? 'bg-[#F8FAFE] text-[#021545] border border-[#D8E2F0]'
      : 'bg-gradient-to-r from-[#0138A6] to-[#021545] text-white';

  return (
    <section
      id="banner-studio"
      aria-labelledby="banner-studio-heading"
      className="py-16 lg:py-24 border-b border-[var(--border-hairline)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-xs font-bold text-[var(--brand-accent-ink)]">
              {isAr
                ? 'استوديو البنرات الإعلانية ومطبوعات المعارض الكبرى'
                : 'Multi-Format Creative & Large-Format Print Studio'}
            </span>
            <h2 id="banner-studio-heading" className="text-3xl sm:text-4xl font-extrabold mt-1">
              {isAr
                ? 'معاينة مقاسات الحملات ومناطق الأمان الطباعية'
                : 'Campaign Banner & Exhibition Safe-Zone Previewer'}
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <a
              href="/banners/brandi-campaign-showcase.html"
              target="_blank"
              rel="noreferrer"
              className="cursor-pointer min-h-[44px] px-4 py-2 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-hairline)] hover:border-[var(--brand-primary)] text-xs font-bold text-[var(--text-heading)] inline-flex items-center gap-2"
            >
              <Download className="w-4 h-4 text-[var(--brand-primary)]" aria-hidden="true" />
              <span>{isAr ? 'فتح لوحة البنرات الكاملة' : 'Open Exportable Banner Sheet'}</span>
            </a>
          </div>
        </div>

        <div className="rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-hairline)] p-5 sm:p-6 shadow-xs space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Banner formats">
              {FORMATS.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  role="tab"
                  aria-selected={formatId === f.id}
                  onClick={() => setFormatId(f.id)}
                  className={`cursor-pointer min-h-[44px] px-3.5 py-2 rounded-lg text-xs font-bold border transition-colors ${
                    formatId === f.id
                      ? 'bg-[#0138A6] text-white border-[#0138A6]'
                      : 'bg-[var(--bg-canvas)] text-[var(--text-heading)] border-[var(--border-hairline)] hover:border-[var(--brand-primary)]'
                  }`}
                >
                  {isAr ? f.arLabel : f.enLabel}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {(
                [
                  ['midnight-foil', isAr ? 'كحلي وفويل ذهبي' : 'Midnight Foil'],
                  ['swiss-paper', isAr ? 'أبيض سويسري' : 'Swiss Editorial'],
                  ['cobalt-kinetic', isAr ? 'أزرق ملكي' : 'Royal Cobalt'],
                ] as const
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  aria-pressed={artStyle === id}
                  onClick={() => setArtStyle(id)}
                  className={`cursor-pointer min-h-[40px] px-3 py-1.5 rounded-lg text-xs font-bold border ${
                    artStyle === id
                      ? 'bg-[#FDC803] text-[#021545] border-[#D4A300]'
                      : 'bg-[var(--bg-subtle)] text-[var(--text-heading)] border-[var(--border-hairline)]'
                  }`}
                >
                  {label}
                </button>
              ))}

              <button
                type="button"
                aria-pressed={showSafeZone}
                onClick={() => setShowSafeZone((s) => !s)}
                className="cursor-pointer min-h-[40px] px-3 py-1.5 rounded-lg text-xs font-bold bg-[var(--bg-canvas)] border border-[var(--border-hairline)] text-[var(--text-heading)] inline-flex items-center gap-1.5"
              >
                <Eye className="w-3.5 h-3.5 text-[var(--brand-primary)]" aria-hidden="true" />
                <span>
                  {showSafeZone
                    ? isAr
                      ? 'منطقة الأمان: مفعّلة'
                      : 'Safe Zone: ON'
                    : isAr
                    ? 'منطقة الأمان: مخفية'
                    : 'Safe Zone: OFF'}
                </span>
              </button>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            <label htmlFor="banner-copy-input" className="text-xs font-bold text-[var(--text-heading)] shrink-0">
              {isAr ? 'جرّب كتابة عنوان حملتك:' : 'Test Campaign Headline:'}
            </label>
            <input
              id="banner-copy-input"
              type="text"
              maxLength={78}
              value={headline}
              onChange={(e) => setHeadline(e.target.value)}
              className="flex-1 min-h-[44px] px-3.5 py-2 rounded-lg bg-[var(--bg-canvas)] border border-[var(--border-hairline)] text-sm text-[var(--text-heading)]"
            />
            <span className="font-mono-ltr text-xs text-[var(--text-muted)] shrink-0">
              {activeFormat.dims}
            </span>
          </div>

          {/* Rendered Banner */}
          <div className="p-4 sm:p-6 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-hairline)]">
            <div
              className={`relative w-full ${activeFormat.ratioClass} rounded-xl overflow-hidden shadow-md p-6 sm:p-10 flex flex-col justify-between ${surfaceTheme}`}
            >
              <svg
                viewBox="0 0 600 400"
                fill="none"
                className="pointer-events-none absolute -end-16 -bottom-16 w-80 opacity-25"
                aria-hidden="true"
              >
                <circle cx="320" cy="240" r="190" stroke="#FDC803" strokeWidth="4" />
                <circle cx="335" cy="250" r="165" stroke="#0138A6" strokeWidth="3" />
              </svg>

              {showSafeZone && (
                <div
                  className="pointer-events-none absolute inset-[9%] border border-dashed border-[#FDC803]/75 rounded-lg flex items-start justify-end p-1.5"
                  aria-hidden="true"
                >
                  <span className="px-2 py-0.5 rounded bg-[#021545]/85 text-[#FDC803] text-[10px] font-bold">
                    {isAr ? 'منطقة الأمان المركزية (80%)' : 'SAFE ZONE (CENTRAL 80%)'}
                  </span>
                </div>
              )}

              <div className="relative z-10 flex items-center justify-between gap-3">
                <div className="inline-flex items-center gap-2.5">
                  <img
                    src="/brand/brandi-bot-avatar.webp"
                    alt=""
                    aria-hidden="true"
                    className="w-9 h-9 rounded-full bg-white/95 p-0.5 shadow-xs"
                  />
                  <span className="font-heading font-extrabold text-sm sm:text-base">
                    {isAr ? 'براندي ' : 'Brandi '}
                    <span className={artStyle === 'swiss-paper' ? 'text-[#8F6800]' : 'text-[#FDC803]'}>
                      {isAr ? 'برينت' : 'Print'}
                    </span>
                  </span>
                </div>
                <span
                  className={`font-mono-ltr text-[10px] px-2 py-0.5 rounded font-semibold ${
                    artStyle === 'swiss-paper'
                      ? 'bg-[#0138A6] text-white'
                      : 'bg-white/12 text-[#FDC803]'
                  }`}
                >
                  300 DPI • CMYK + FOIL
                </span>
              </div>

              <div className="relative z-10 my-auto py-3 flex items-center justify-between gap-6">
                <div className="max-w-xl space-y-2">
                  <p className="font-heading text-xl sm:text-3xl font-extrabold leading-snug">
                    {headline}
                  </p>
                  <p
                    className={`text-xs sm:text-sm ${
                      artStyle === 'swiss-paper' ? 'text-[#475569]' : 'text-[#DAE7FB]'
                    }`}
                  >
                    {isAr
                      ? 'ورق قطني 600 جرام • ختم حراري ذهبي • تنفيذ خلال 48 ساعة'
                      : '600 GSM Cotton • Solar Gold Hot Foil • 48h Calibrated Press'}
                  </p>
                </div>
                <img
                  src="/brand/brandi-bot-emblem.webp"
                  alt="Brandi Print B-01 press emblem"
                  className="hidden sm:block w-28 md:w-36 h-auto shrink-0 drop-shadow-md"
                />
              </div>

              <div className="relative z-10 flex items-center justify-between gap-3 pt-2">
                <span
                  className={`text-[11px] ${
                    artStyle === 'swiss-paper' ? 'text-[#475569]' : 'text-[#DAE7FB]/85'
                  }`}
                >
                  {isAr ? activeFormat.arSpec : activeFormat.enSpec}
                </span>
                <a
                  href="#configurator"
                  className="min-h-[44px] px-4 py-2 rounded-lg bg-[#FDC803] text-[#021545] font-extrabold text-xs inline-flex items-center gap-1.5 shadow-xs shrink-0"
                >
                  <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{isAr ? 'ابدأ التسعير الفوري' : 'Start Print Quote'}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
