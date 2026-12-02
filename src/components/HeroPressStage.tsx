import React, { useState } from 'react';
import { ArrowRight, Presentation, Sparkles, Layers, CheckCircle2, ShieldCheck } from 'lucide-react';
import { BrandiVisorPill, RegistrationCrosshair } from './BrandiVisorPill';
import type { PrintFinish } from '../types';
import type { Locale } from '../i18n';

interface HeroPressStageProps {
  lang: Locale;
  onJumpToConfigurator: (finish?: PrintFinish) => void;
  onOpenDeck: () => void;
  onOpenConcierge: () => void;
}

const FINISH_PRESETS: {
  id: PrintFinish;
  arLabel: string;
  enLabel: string;
  arSpec: string;
  enSpec: string;
  arNote: string;
  enNote: string;
}[] = [
  {
    id: 'Solar Gold Foil',
    arLabel: 'ختم حراري ذهبي',
    enLabel: 'Solar Gold Foil',
    arSpec: 'ورق قطني 600 جرام + فويل ذهبي حراري',
    enSpec: '600 GSM + Kurz Luxor 220 Hot Stamp',
    arNote: 'انعكاس معدني بقالب نحاسي محفور #FDC803',
    enNote: 'Metallic #FDC803 Specular Die',
  },
  {
    id: 'Cobalt Edge-Paint',
    arLabel: 'طلاء حواف أزرق ملكي',
    enLabel: 'Cobalt Seam Paint',
    arSpec: '4 طبقات قطنية مدمجة + حواف #0138A6',
    enSpec: '4-Ply Quad Cotton + #0138A6 Seam',
    arNote: 'طلاء حواف جانبي بدرجة Pantone 286 C',
    enNote: 'Pantone 286 C Hand-Sprayed Edge',
  },
  {
    id: 'Raised Spot UV',
    arLabel: 'سبوت يو في بارز 3D',
    enLabel: '3D Raised Spot UV',
    arSpec: 'كوشيه مخملي 450 جرام + طبقة بوليمر بارزة',
    enSpec: '450 GSM Velvet + 80μm Polymer Gloss',
    arNote: 'بروز لامع ملموس بدقة مايكروية',
    enNote: 'Tactile Micro-Embossed Relief',
  },
  {
    id: 'Matte Cotton',
    arLabel: 'قطن طبيعي غير لامع',
    enLabel: 'Uncoated Cotton',
    arSpec: 'ورق موهوك الفاخر غير المصقول 600 جرام',
    enSpec: 'Mohawk Superfine Eggshell 600 GSM',
    arNote: 'ملمس أرشيفي دافئ مثالي للطباعة الغائرة',
    enNote: 'Archival Acid-Free Letterpress Ready',
  },
];

export const HeroPressStage: React.FC<HeroPressStageProps> = ({
  lang,
  onJumpToConfigurator,
  onOpenDeck,
  onOpenConcierge,
}) => {
  const isAr = lang === 'ar';
  const [activeFinish, setActiveFinish] = useState<PrintFinish>('Solar Gold Foil');
  const [tilt, setTilt] = useState({ rx: 5, ry: -8, gx: 52, gy: 36 });

  const currentPreset = FINISH_PRESETS.find((f) => f.id === activeFinish) || FINISH_PRESETS[0];

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: Number(((0.5 - py) * 14).toFixed(2)),
      ry: Number(((px - 0.5) * 18).toFixed(2)),
      gx: Math.round(px * 100),
      gy: Math.round(py * 100),
    });
  };

  const resetTilt = () => setTilt({ rx: 5, ry: -8, gx: 52, gy: 36 });

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-hidden press-grid-bg border-b border-[var(--border-hairline)] pt-8 pb-16 lg:pt-14 lg:pb-24"
    >
      {/* Subtle Dual Orbital SVG Backdrop */}
      <svg
        viewBox="0 0 1200 600"
        fill="none"
        className="pointer-events-none absolute -top-24 start-[30%] w-[820px] opacity-25 dark:opacity-20"
        aria-hidden="true"
      >
        <ellipse
          cx="650"
          cy="300"
          rx="480"
          ry="220"
          transform="rotate(-11 650 300)"
          stroke="#FDC803"
          strokeWidth="3"
          strokeDasharray="10 10"
        />
        <ellipse
          cx="665"
          cy="308"
          rx="455"
          ry="198"
          transform="rotate(-11 665 308)"
          stroke="#0138A6"
          strokeWidth="2"
        />
      </svg>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Narrative & Primary Actions (7 Cols) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex flex-wrap items-center gap-3 px-3.5 py-1.5 rounded-full bg-[var(--bg-surface)] border border-[var(--border-hairline)] shadow-xs">
              <BrandiVisorPill mood="delighted" size="sm" />
              <span className="text-xs font-bold text-[var(--text-heading)]">
                {isAr
                  ? 'معايرة لونية قياسية G7 • فحص ما قبل الطباعة الذكي B-01'
                  : 'B-01 PREPRESS CALIBRATED • G7 MASTER CMYK'}
              </span>
              <span className="font-mono-ltr px-2 py-0.5 rounded-full text-[11px] font-semibold bg-[#FDC803] text-[#021545]">
                ΔE &lt; 1.1
              </span>
            </div>

            <h1
              id="hero-heading"
              className="text-4xl sm:text-5xl lg:text-[3.4rem] font-extrabold leading-[1.22]"
            >
              {isAr ? (
                <>
                  حيث يلتقي إبداع التصميم الجرافيكي{' '}
                  <span className="text-[var(--brand-primary)]">بدقة الطباعة الهندسية الفاخرة.</span>
                </>
              ) : (
                <>
                  Where Graphic Design Craft Meets{' '}
                  <span className="text-[var(--brand-primary)]">Robotic Press Precision.</span>
                </>
              )}
            </h1>

            <p className="text-lg sm:text-xl text-[var(--text-muted)] max-w-2xl leading-relaxed">
              {isAr
                ? 'من بطاقات الأعمال القطنية رباعية الطبقات بطلاء الحواف الأزرق الملكي والختم الذهبي الحراري، إلى باقات الهوية المؤسسية المتكاملة (CIP) — نصممها، نفحصها بدقة 300 DPI، ونطبعها بمعايير عالمية.'
                : 'From quad-layer Royal Cobalt edge-painted cards and Solar Gold hot-foil packaging to complete 12-piece Corporate Identity Systems—engineered, preflight-verified at 300 DPI, and pressed to museum standards.'}
            </p>

            {/* Primary & Secondary Studio Actions */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <button
                type="button"
                onClick={() => onJumpToConfigurator(activeFinish)}
                className="cursor-pointer min-h-[48px] px-6 py-3 rounded-xl bg-[#0138A6] hover:bg-[#002B85] text-white font-bold text-base shadow-sm transition-colors inline-flex items-center gap-2.5"
              >
                <span>{isAr ? 'صمّم مطبوعاتك واحسب التكلفة فوراً' : 'Configure Print & Live Quote'}</span>
                <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onOpenDeck}
                className="cursor-pointer min-h-[48px] px-5 py-3 rounded-xl bg-[var(--bg-surface)] hover:bg-[var(--bg-subtle)] text-[var(--text-heading)] border border-[var(--border-hairline)] font-bold text-base transition-colors inline-flex items-center gap-2.5"
              >
                <Presentation className="w-4 h-4 text-[var(--brand-primary)]" aria-hidden="true" />
                <span>{isAr ? 'العرض التقديمي لقدرات المطبعة' : 'Capabilities Deck'}</span>
              </button>

              <button
                type="button"
                onClick={onOpenConcierge}
                className="cursor-pointer min-h-[48px] px-4 py-3 rounded-xl text-sm font-bold text-[var(--brand-primary)] hover:bg-[var(--bg-subtle)] transition-colors inline-flex items-center gap-2"
              >
                <Sparkles className="w-4 h-4" aria-hidden="true" />
                <span>{isAr ? 'استشر المساعد الذكي B-01' : 'Ask B-01 Print Advisor'}</span>
              </button>
            </div>

            {/* Studio Proof Metrics */}
            <dl className="grid grid-cols-3 gap-4 pt-6 border-t border-[var(--border-hairline)] max-w-xl">
              <div>
                <dt className="text-xs font-semibold text-[var(--text-muted)]">
                  {isAr ? 'سماكة وأوزان الورق' : 'Paper Weight'}
                </dt>
                <dd className="text-xl sm:text-2xl font-extrabold font-heading text-[var(--text-heading)] mt-0.5">
                  {isAr ? '120–600 جرام' : '120–600 GSM'}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold text-[var(--text-muted)]">
                  {isAr ? 'التنفيذ السريع' : 'Rush Turnaround'}
                </dt>
                <dd className="text-xl sm:text-2xl font-extrabold font-heading text-[var(--text-heading)] mt-0.5">
                  {isAr ? '24–48 ساعة' : '24–48 Hours'}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold text-[var(--text-muted)]">
                  {isAr ? 'التسعير والفحص' : 'Account Needed'}
                </dt>
                <dd className="text-xl sm:text-2xl font-extrabold font-heading text-[var(--status-success)] mt-0.5">
                  {isAr ? 'بدون تسجيل مسبق' : 'Zero Gate'}
                </dd>
              </div>
            </dl>
          </div>

          {/* Interactive B-01 Press Showcase (5 Cols) */}
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-hairline)] p-5 sm:p-6 shadow-lg">
              <RegistrationCrosshair className="absolute top-3 left-3" />
              <RegistrationCrosshair className="absolute top-3 right-3" />
              <RegistrationCrosshair className="absolute bottom-3 left-3" />
              <RegistrationCrosshair className="absolute bottom-3 right-3" />

              <div className="flex items-center justify-between gap-2 pb-4 mb-4 border-b border-[var(--border-hairline)]">
                <div className="flex items-center gap-2">
                  <span className="inline-block w-2.5 h-2.5 rounded-full bg-[#1F7A6E]" aria-hidden="true" />
                  <span className="text-xs font-bold text-[var(--text-heading)]">
                    {isAr ? 'معاينة التشطيبات الحية • وحدة B-01' : 'LIVE FINISH INSPECTOR • UNIT B-01'}
                  </span>
                </div>
                <span className="font-mono-ltr text-[11px] px-2 py-0.5 rounded bg-[var(--bg-subtle)] text-[var(--text-muted)]">
                  85 × 55 mm + 3mm
                </span>
              </div>

              {/* B-01 Studio Character (Never flipped per Apple RTL HIG) + 3D Tilting Card */}
              <div
                onPointerMove={handlePointerMove}
                onPointerLeave={resetTilt}
                className="relative rounded-xl bg-gradient-to-br from-[#021545] via-[#041E5C] to-[#010B26] p-5 overflow-hidden text-white"
              >
                <div
                  className="pointer-events-none absolute inset-0 opacity-15"
                  style={{
                    backgroundImage:
                      'radial-gradient(circle at 2px 2px, rgba(218,231,251,0.5) 1px, transparent 0)',
                    backgroundSize: '20px 20px',
                  }}
                  aria-hidden="true"
                />

                <div className="relative z-10 flex items-center gap-4 mb-4">
                  <div className="w-24 sm:w-28 shrink-0 studio-float">
                    <img
                      src="/brand/brandi-bot-emblem.webp"
                      alt={
                        isAr
                          ? 'شخصية براندي برينت الروبوت B-01 تفحص جودة المطبوعات الفاخرة'
                          : 'Brandi Print B-01 robot press specialist holding a freshly printed sheet'
                      }
                      width={224}
                      height={145}
                      className="w-full h-auto drop-shadow-[0_8px_18px_rgba(253,200,3,0.22)]"
                    />
                  </div>
                  <div className="space-y-1">
                    <span className="inline-block text-[11px] px-2.5 py-0.5 rounded bg-[#FDC803] text-[#021545] font-bold">
                      {isAr ? 'بروفة تشطيب تفاعلية' : 'Tactile Proof Ready'}
                    </span>
                    <p className="text-xs sm:text-sm font-medium text-[#DAE7FB] leading-snug">
                      {isAr
                        ? 'حرّك المؤشر أو اختر نوع التشطيب بالأسفل لمعاينة لمعان الفويل الذهبي وطلاء الحواف.'
                        : 'Move pointer or switch finishes below to inspect foil reflection & seam ink.'}
                    </p>
                  </div>
                </div>

                {/* 3D Tilting Physical Business Card Specimen */}
                <div className="perspective-[900px] py-2">
                  <div
                    style={{
                      transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                      transition: 'transform 140ms ease-out',
                      boxShadow:
                        activeFinish === 'Cobalt Edge-Paint'
                          ? '5px 6px 0px #0138A6, 0 20px 32px rgba(0,0,0,0.45)'
                          : activeFinish === 'Solar Gold Foil'
                          ? '4px 5px 0px #D4A300, 0 20px 32px rgba(0,0,0,0.45)'
                          : '3px 4px 0px #DAE7FB, 0 20px 32px rgba(0,0,0,0.4)',
                    }}
                    className={`relative rounded-xl p-5 min-h-[168px] flex flex-col justify-between select-none border ${
                      activeFinish === 'Matte Cotton'
                        ? 'bg-[#F8FAFE] text-[#021545] border-[#DAE7FB]'
                        : 'bg-[#031238] text-white border-white/15'
                    }`}
                  >
                    <div
                      className="pointer-events-none absolute inset-0 rounded-xl"
                      style={{
                        background:
                          activeFinish === 'Solar Gold Foil'
                            ? `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(253,200,3,0.34), transparent 58%)`
                            : activeFinish === 'Raised Spot UV'
                            ? `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(255,255,255,0.28), transparent 52%)`
                            : `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(1,56,166,0.16), transparent 60%)`,
                      }}
                      aria-hidden="true"
                    />

                    <div className="relative z-10 flex items-start justify-between gap-3">
                      <div>
                        <p
                          className={`font-heading text-lg font-extrabold ${
                            activeFinish === 'Solar Gold Foil'
                              ? 'foil-gold-text'
                              : activeFinish === 'Matte Cotton'
                              ? 'text-[#0138A6]'
                              : 'text-white'
                          }`}
                        >
                          {isAr ? 'استوديو براندي برينت' : 'BRANDI PRINT ATELIER'}
                        </p>
                        <p
                          className={`text-xs ${
                            activeFinish === 'Matte Cotton' ? 'text-[#475569]' : 'text-[#DAE7FB]/85'
                          }`}
                        >
                          {isAr
                            ? 'أوفست • ختم حراري • حفر بارز • هوية بصرية'
                            : 'OFFSET • LETTERPRESS • FOIL • CIP'}
                        </p>
                      </div>
                      <Layers
                        className={`w-5 h-5 shrink-0 ${
                          activeFinish === 'Solar Gold Foil'
                            ? 'text-[#FDC803]'
                            : activeFinish === 'Matte Cotton'
                            ? 'text-[#0138A6]'
                            : 'text-[#DAE7FB]'
                        }`}
                        aria-hidden="true"
                      />
                    </div>

                    <div className="relative z-10 pt-6 flex items-end justify-between gap-2">
                      <div className="text-xs space-y-0.5">
                        <p
                          className={
                            activeFinish === 'Matte Cotton'
                              ? 'text-[#021545] font-bold'
                              : 'text-white font-bold'
                          }
                        >
                          {isAr ? currentPreset.arSpec : currentPreset.enSpec}
                        </p>
                        <p
                          className={
                            activeFinish === 'Matte Cotton' ? 'text-[#475569]' : 'text-[#FDC803]'
                          }
                        >
                          {isAr ? currentPreset.arNote : currentPreset.enNote}
                        </p>
                      </div>
                      <span
                        className={`font-mono-ltr text-[10px] px-2 py-0.5 rounded border shrink-0 ${
                          activeFinish === 'Matte Cotton'
                            ? 'border-[#0138A6]/30 text-[#0138A6]'
                            : 'border-[#FDC803]/45 text-[#FDC803]'
                        }`}
                      >
                        300 DPI OK
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Tactile Finish Switcher Pills */}
              <div className="mt-4">
                <p className="text-xs font-semibold text-[var(--text-muted)] mb-2">
                  {isAr ? 'اختر نوع التشطيب المطبعي للمعاينة الحية:' : 'Select a tactile press finish to preview:'}
                </p>
                <div className="grid grid-cols-2 gap-2" role="group" aria-label="Tactile print finish presets">
                  {FINISH_PRESETS.map((preset) => {
                    const selected = activeFinish === preset.id;
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => setActiveFinish(preset.id)}
                        className={`cursor-pointer min-h-[44px] px-3 py-2 rounded-lg text-start text-xs font-bold border transition-colors flex items-center justify-between gap-1.5 ${
                          selected
                            ? 'bg-[#0138A6] text-white border-[#0138A6]'
                            : 'bg-[var(--bg-subtle)] text-[var(--text-heading)] border-[var(--border-hairline)] hover:border-[var(--brand-primary)]'
                        }`}
                      >
                        <span>{isAr ? preset.arLabel : preset.enLabel}</span>
                        {selected && <CheckCircle2 className="w-3.5 h-3.5 shrink-0 text-[#FDC803]" aria-hidden="true" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-[var(--border-hairline)] flex items-center justify-between text-xs text-[var(--text-muted)]">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[var(--status-success)] shrink-0" aria-hidden="true" />
                  <span>{isAr ? 'كتالوج عينات الورق متاح مجاناً عند الطلب' : 'Free physical swatch book on request'}</span>
                </span>
                <button
                  type="button"
                  onClick={() => onJumpToConfigurator(activeFinish)}
                  className="cursor-pointer font-bold text-[var(--brand-primary)] hover:underline min-h-[36px] px-1"
                >
                  {isAr ? 'احسب سعر هذا التشطيب ←' : 'Price this finish →'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
