import React, { useState } from 'react';
import { Copy, Check, ExternalLink, Presentation, Palette, Type, Shield } from 'lucide-react';
import { BrandiVisorPill } from './BrandiVisorPill';
import type { Locale } from '../i18n';

interface BrandSystemShowcaseProps {
  lang: Locale;
  onOpenDeck: () => void;
}

const EXTRACTED_SWATCHES = [
  {
    arName: 'الأزرق الملكي (Brandi Cobalt)',
    enName: 'Brandi Royal Cobalt',
    role: '--brand-primary',
    hex: '#0138A6',
    oklch: 'oklch(38.8% 0.198 261.5)',
    arContrast: 'تباين 9.92:1 على الأبيض (AAA)',
    enContrast: '9.92:1 on White (AAA)',
    textClass: 'text-white',
  },
  {
    arName: 'كحلي الشاشة العميق (Visor Midnight)',
    enName: 'B-01 Visor Midnight',
    role: '--bg-midnight',
    hex: '#021545',
    oklch: 'oklch(20.6% 0.098 263.8)',
    arContrast: 'تباين 16.81:1 على الورق القطني (AAA)',
    enContrast: '16.81:1 on Cotton (AAA)',
    textClass: 'text-white',
  },
  {
    arName: 'الذهبي الشمسي للفويل (Solar Gold)',
    enName: 'Print Solar Gold',
    role: '--brand-accent',
    hex: '#FDC803',
    oklch: 'oklch(85.2% 0.176 89.2)',
    arContrast: 'تباين 11.24:1 مع الحبر الكحلي (AAA)',
    enContrast: '11.24:1 on Midnight (AAA)',
    textClass: 'text-[#021545]',
  },
  {
    arName: 'الكهرماني المعتمد للنصوص (Ink Amber)',
    enName: 'Accessible Ink Amber',
    role: '--brand-accent-ink',
    hex: '#8F6800',
    oklch: 'oklch(53.0% 0.125 84.0)',
    arContrast: 'تباين 5.06:1 على الأبيض (AA)',
    enContrast: '5.06:1 on White (AA)',
    textClass: 'text-white',
  },
  {
    arName: 'الثلجي الخزفي للروبوت (Studio Ice)',
    enName: 'Ceramic Studio Ice',
    role: '--oklch-cobalt-100',
    hex: '#DAE7FB',
    oklch: 'oklch(92.4% 0.032 256.4)',
    arContrast: 'تباين 14.21:1 مع الخلفية الداكنة (AAA)',
    enContrast: '14.21:1 vs Dark Surface (AAA)',
    textClass: 'text-[#021545]',
  },
  {
    arName: 'أخضر الفحص الهادئ (Preflight Teal)',
    enName: 'Calm Preflight Teal',
    role: '--status-success',
    hex: '#1F7A6E',
    oklch: 'oklch(52.4% 0.088 182.0)',
    arContrast: 'تباين 5.16:1 على الأبيض (AA)',
    enContrast: '5.16:1 on White (AA)',
    textClass: 'text-white',
  },
];

export const BrandSystemShowcase: React.FC<BrandSystemShowcaseProps> = ({ lang, onOpenDeck }) => {
  const isAr = lang === 'ar';
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  const copyToken = (val: string) => {
    navigator.clipboard?.writeText(val).catch(() => {});
    setCopiedHex(val);
    setTimeout(() => setCopiedHex(null), 1800);
  };

  return (
    <section
      id="brand-system"
      aria-labelledby="brand-system-heading"
      className="py-16 lg:py-24 bg-[var(--bg-subtle)] border-b border-[var(--border-hairline)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold text-[var(--brand-accent-ink)]">
              {isAr
                ? 'دليل الهوية المفتوح • مستخرج مباشرة من الشعار الأصلي'
                : 'Open Design Bible • Extracted from Master Logo'}
            </span>
            <h2 id="brand-system-heading" className="text-3xl sm:text-4xl font-extrabold mt-1">
              {isAr
                ? 'منظومة الألوان (OKLCH)، خط Cairo، والعرض التقديمي'
                : 'Brand Identity, OKLCH Tokens & Capabilities Deck'}
            </h2>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={onOpenDeck}
              className="cursor-pointer min-h-[44px] px-4 py-2.5 rounded-xl bg-[#0138A6] hover:bg-[#002B85] text-white text-xs font-bold inline-flex items-center gap-2 transition-colors"
            >
              <Presentation className="w-4 h-4" aria-hidden="true" />
              <span>{isAr ? 'تشغيل العرض التقديمي التفاعلي' : 'Launch Interactive Slide Deck'}</span>
            </button>
            <a
              href="/deck/brandi-print-capabilities.html"
              target="_blank"
              rel="noreferrer"
              className="cursor-pointer min-h-[44px] px-4 py-2.5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-hairline)] text-xs font-bold text-[var(--text-heading)] inline-flex items-center gap-2"
            >
              <span>{isAr ? 'فتح في نافذة مستقلة' : 'Full-Tab Deck'}</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Swatch Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {EXTRACTED_SWATCHES.map((sw) => (
            <div
              key={sw.hex}
              className="rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-hairline)] overflow-hidden shadow-xs flex flex-col justify-between"
            >
              <div
                style={{ backgroundColor: sw.hex }}
                className={`p-5 min-h-[96px] flex items-end justify-between gap-2 ${sw.textClass}`}
              >
                <div>
                  <p className="font-heading font-bold text-base">
                    {isAr ? sw.arName : sw.enName}
                  </p>
                  <p className="font-mono-ltr text-xs opacity-90">{sw.role}</p>
                </div>
                <button
                  type="button"
                  onClick={() => copyToken(sw.oklch)}
                  aria-label={`Copy OKLCH value for ${isAr ? sw.arName : sw.enName}`}
                  className="cursor-pointer min-h-[38px] min-w-[38px] px-2.5 py-1.5 rounded-lg bg-black/20 hover:bg-black/30 backdrop-blur-xs text-xs font-mono-ltr inline-flex items-center gap-1 shrink-0"
                >
                  {copiedHex === sw.oklch ? (
                    <>
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{isAr ? 'تم النسخ' : 'Copied'}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{sw.hex}</span>
                    </>
                  )}
                </button>
              </div>
              <div className="p-4 space-y-1 text-xs">
                <p className="font-mono-ltr text-[var(--text-heading)] font-medium">{sw.oklch}</p>
                <p className="text-[var(--status-success)] font-bold">
                  {isAr ? sw.arContrast : sw.enContrast}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Three-Column Craft Architecture Summary */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-hairline)] p-5 space-y-2.5">
            <div className="flex items-center gap-2 font-heading font-bold text-base text-[var(--text-heading)]">
              <Palette className="w-4 h-4 text-[var(--brand-primary)] shrink-0" aria-hidden="true" />
              <span>{isAr ? 'توظيف راقٍ لشخصية الروبوت B-01' : 'B-01 Mascot Restraint'}</span>
            </div>
            <p className="text-xs text-[var(--text-muted)] leading-relaxed">
              {isAr
                ? 'بدلاً من تكرار الرسم الكرتوني في كل بطاقة، تتصدر شخصية B-01 منصة فحص التشطيبات الرئيسية وتتحول في بقية الأدوات إلى كبسولة شاشة OLED معمارية أنيقة.'
                : 'Rather than repeating clip-art across every card, B-01 anchors the Hero Finish Stage and distills into an architectural OLED Visor status capsule.'}
            </p>
            <div className="pt-1 flex items-center gap-3">
              <BrandiVisorPill mood="delighted" size="sm" label={isAr ? 'جاهز' : 'PASS'} />
              <BrandiVisorPill mood="calibrating" size="sm" label={isAr ? 'فحص' : 'SCAN'} />
            </div>
          </div>

          <div className="rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-hairline)] p-5 space-y-2.5">
            <div className="flex items-center gap-2 font-heading font-bold text-base text-[var(--text-heading)]">
              <Type className="w-4 h-4 text-[var(--brand-primary)] shrink-0" aria-hidden="true" />
              <span>{isAr ? 'تايبوجرافي عربي احترافي بخط Cairo' : 'Cairo + Foundry Typography'}</span>
            </div>
            <p className="text-xs text-[var(--text-muted)] leading-relaxed">
              {isAr
                ? 'يعتمد التصميم الافتراضي على خط Cairo الهندسي بأوزانه المتعددة لضمان وضوح فائق بالعربية دون أي تقطع بالحروف، مع عزل الأرقام والرموز الهندسية بدقة.'
                : 'Arabic defaults to geometric Cairo with zero letter-spacing and generous leading, paired with Space Grotesk & JetBrains Mono for technical specs.'}
            </p>
          </div>

          <div className="rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-hairline)] p-5 space-y-2.5">
            <div className="flex items-center gap-2 font-heading font-bold text-base text-[var(--text-heading)]">
              <Shield className="w-4 h-4 text-[var(--status-success)] shrink-0" aria-hidden="true" />
              <span>{isAr ? 'معايير Apple HIG والشمولية الرقمية' : 'Design Justice & Apple HIG'}</span>
            </div>
            <p className="text-xs text-[var(--text-muted)] leading-relaxed">
              {isAr
                ? 'تأثير الزجاج السائل محصور في الشريط العائم فقط، والتسعير متاح بلا تسجيل حساب، مع رموز استرداد قابلة للطباعة ووضع خصوصية للأجهزة المشتركة.'
                : 'Liquid Glass is scoped strictly to floating navigation chrome; core pricing works without login; email-first backup codes prevent SMS lockouts.'}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
