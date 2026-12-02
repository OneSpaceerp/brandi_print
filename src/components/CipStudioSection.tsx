import React, { useState } from 'react';
import { Check, Compass, Send, Award, SwatchBook, Layers } from 'lucide-react';
import { BrandiVisorPill } from './BrandiVisorPill';
import { CASE_I18N, type Locale } from '../i18n';
import type { PortfolioCase } from '../types';

interface CipStudioSectionProps {
  lang: Locale;
  cases: PortfolioCase[];
  sharedDeviceMode: boolean;
}

const CIP_DELIVERABLES: { id: string; ar: string; en: string }[] = [
  { id: 'logo', ar: 'تصميم الشعار والملفات المصدرية (Vector)', en: 'Logo Master & Vector Lockups' },
  { id: 'bible', ar: 'دليل الهوية البصرية المطبوع والرقمي', en: 'OKLCH + Pantone Brand Bible' },
  { id: 'cards', ar: 'بطاقات أعمال 600 جرام بطلاء حواف', en: '600 GSM Edge-Painted Cards' },
  { id: 'letterhead', ar: 'ورق مراسلات قطني بعلامة مائية', en: 'Watermarked Cotton Letterheads' },
  { id: 'folders', ar: 'ملفات عروض تنفيذية بختم ذهبي', en: 'Custom Foil Presentation Folders' },
  { id: 'packaging', ar: 'علب تغليف صلبة وقوالب قص هندسية', en: 'Rigid Unboxing Packaging Dieline' },
  { id: 'banners', ar: 'تصاميم الحملات ومنصات التواصل', en: 'Social & Web Banner Kit' },
  { id: 'expo', ar: 'أجنحة وستاندات المعارض والمؤتمرات', en: 'Architectural Trade-Show Display' },
];

export const CipStudioSection: React.FC<CipStudioSectionProps> = ({
  lang,
  cases,
  sharedDeviceMode,
}) => {
  const isAr = lang === 'ar';
  const [selectedIds, setSelectedIds] = useState<string[]>(['logo', 'cards', 'bible']);
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [budgetBand, setBudgetBand] = useState('15,000 – 35,000 EGP');
  const [timelineWeeks, setTimelineWeeks] = useState('2–3 weeks');
  const [visionNotes, setVisionNotes] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [sending, setSending] = useState(false);

  const toggleDeliverable = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleBriefSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!contactName.trim() || !contactEmail.trim()) {
      setError(
        isAr
          ? 'يرجى كتابة الاسم والبريد الإلكتروني لنرسل لك العرض الفني والمالي المفصل.'
          : 'Please share your name and email so our studio director can send your written CIP proposal.'
      );
      return;
    }
    setSending(true);
    try {
      const deliverables = CIP_DELIVERABLES.filter((d) => selectedIds.includes(d.id)).map((d) =>
        isAr ? d.ar : d.en
      );
      const res = await fetch('/api/briefs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contactName,
          contactEmail,
          deliverables,
          budgetBand,
          timelineWeeks,
          visionNotes,
          lang,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || (isAr ? 'تعذر إرسال الطلب حالياً.' : 'Unable to submit brief right now.'));
      } else {
        setSubmittedRef(data.reference);
      }
    } catch {
      setError(isAr ? 'يرجى التحقق من الاتصال والمحاولة مجدداً.' : 'Connection paused — please retry.');
    } finally {
      setSending(false);
    }
  };

  return (
    <section
      id="cip-studio"
      aria-labelledby="cip-heading"
      className="py-16 lg:py-24 bg-[#021545] text-white relative overflow-hidden"
    >
      <svg
        viewBox="0 0 1000 500"
        fill="none"
        className="pointer-events-none absolute -bottom-24 -start-24 w-[760px] opacity-[0.07]"
        aria-hidden="true"
      >
        <circle cx="320" cy="320" r="260" stroke="#FDC803" strokeWidth="2" strokeDasharray="8 8" />
        <circle cx="320" cy="320" r="210" stroke="#DAE7FB" strokeWidth="1.5" />
      </svg>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-16">
        {/* Case Studies */}
        <div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-bold text-[#FDC803]">
                {isAr
                  ? 'نماذج أعمالنا المنفذة • دقة تطابق لوني ΔE < 1.1'
                  : 'Verified Press Archive • ΔE < 1.1 Color Fidelity'}
              </span>
              <h2 id="cip-heading" className="text-3xl sm:text-4xl font-extrabold text-white mt-1">
                {isAr
                  ? 'دراسات حالة في التصميم الجرافيكي والمطبوعات الفاخرة'
                  : 'Graphic Design & Tactile Print Case Studies'}
              </h2>
            </div>
            <p className="text-sm text-[#DAE7FB]/85 max-w-md">
              {isAr
                ? 'كل مشروع يربط الهوية الرقمية بخامات الورق الفاخر، قوالب الفويل الذهبي، وأحبار الأوفست المعايرة.'
                : 'Every project bridges digital brand systems with physical paper weight, metallic foil dies, and calibrated offset ink.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {cases.map((item) => {
              const arCase = CASE_I18N[item.id]?.ar;
              const display = isAr && arCase ? arCase : item;
              return (
                <article
                  key={item.id}
                  className="rounded-2xl bg-[#041D59] border border-white/12 p-6 flex flex-col justify-between hover:border-[#FDC803]/50 transition-colors"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-[#FDC803]">{display.industry}</span>
                      <span className="text-[11px] px-2.5 py-0.5 rounded bg-white/10 text-[#DAE7FB]">
                        {display.turnaround}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-white leading-snug">{display.title}</h3>
                    <p className="text-xs font-bold text-[#DAE7FB]">{display.client}</p>
                    <p className="text-sm text-[#DAE7FB]/85 leading-relaxed">{display.summary}</p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-white/12 space-y-3">
                    <div className="text-xs space-y-1.5 text-[#DAE7FB]/90">
                      <p className="flex items-center gap-2">
                        <Layers className="w-3.5 h-3.5 text-[#FDC803] shrink-0" aria-hidden="true" />
                        <span className="truncate">{display.paperStock}</span>
                      </p>
                      <p className="flex items-center gap-2">
                        <SwatchBook className="w-3.5 h-3.5 text-[#FDC803] shrink-0" aria-hidden="true" />
                        <span className="truncate">{display.colorSystem}</span>
                      </p>
                    </div>

                    <div className="flex items-center justify-between gap-2 pt-2">
                      <div className="flex items-center gap-1.5" aria-label="Case study ink palette">
                        {item.palette.map((hex) => (
                          <span
                            key={hex}
                            title={hex}
                            style={{ backgroundColor: hex }}
                            className="w-4 h-4 rounded-full border border-white/30"
                          />
                        ))}
                      </div>
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-[#FDC803]">
                        <Award className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span className="truncate max-w-[195px]">{display.impactMetric}</span>
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* CIP Scope Builder */}
        <div className="rounded-2xl bg-[#031238] border border-white/15 p-6 sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2.5 px-3 py-1 rounded-full bg-white/8 border border-white/15">
                <BrandiVisorPill mood="attentive" size="sm" />
                <span className="text-xs text-[#FDC803] font-bold">
                  {isAr
                    ? 'استوديو الهوية المؤسسية المتكاملة (CIP)'
                    : 'CORPORATE IDENTITY PROGRAM (CIP) STUDIO'}
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                {isAr
                  ? 'هل تبحث عن تصميم هوية بصرية متكاملة مع تنفيذ مطبعي متطابق؟'
                  : 'Need Graphic Design Direction + Synchronized Print?'}
              </h3>
              <p className="text-sm sm:text-base text-[#DAE7FB]/85 leading-relaxed">
                {isAr
                  ? 'حدد عناصر الهوية والمطبوعات التي تحتاجها علامتك التجارية بالأسفل. يعمل مصممو الهوية لدينا جنباً إلى جنب مع خبراء المطبعة لضمان تطابق ألوان الشاشة والورق بنسبة 100%.'
                  : 'Select the brand and print touchpoints you need below. Our studio pairs senior identity designers with master press operators so digital and physical inks match from day one.'}
              </p>

              <div>
                <span className="block text-xs font-bold text-[#DAE7FB] mb-3">
                  {isAr
                    ? `اختر العناصر المطلوبة (${selectedIds.length} محددة)`
                    : `Select Deliverables (${selectedIds.length} chosen)`}
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5" role="group" aria-label="CIP deliverables">
                  {CIP_DELIVERABLES.map((item) => {
                    const checked = selectedIds.includes(item.id);
                    return (
                      <button
                        key={item.id}
                        type="button"
                        aria-pressed={checked}
                        onClick={() => toggleDeliverable(item.id)}
                        className={`cursor-pointer min-h-[46px] px-3.5 py-2.5 rounded-xl border text-start text-xs font-bold flex items-center justify-between gap-2 transition-colors ${
                          checked
                            ? 'bg-[#0138A6] text-white border-[#FDC803]/70'
                            : 'bg-white/5 text-[#DAE7FB] border-white/12 hover:border-white/35'
                        }`}
                      >
                        <span>{isAr ? item.ar : item.en}</span>
                        {checked && <Check className="w-4 h-4 text-[#FDC803] shrink-0" aria-hidden="true" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 rounded-xl bg-[#041D59] border border-white/12 p-5 sm:p-6">
              {submittedRef ? (
                <div role="status" className="space-y-3 py-4">
                  <span className="font-mono-ltr inline-block px-2.5 py-1 rounded bg-[#FDC803] text-[#021545] text-xs font-bold">
                    {submittedRef}
                  </span>
                  <h4 className="text-lg font-bold text-white">
                    {isAr
                      ? 'تم استلام طلب باقة الهوية المؤسسية بنجاح'
                      : 'Your CIP Studio Proposal Is in Preparation'}
                  </h4>
                  <p className="text-xs text-[#DAE7FB] leading-relaxed">
                    {isAr
                      ? 'سيقوم المدير الفني بإرسال عرض فني ومالي مكتوب وجدول زمني خلال يوم عمل واحد، دون أي مكالمات تسويقية مزعجة.'
                      : 'An art director will send an itemized schedule and paper sample offer within 1 business day.'}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmittedRef(null)}
                    className="cursor-pointer min-h-[44px] px-4 py-2 rounded-lg bg-white/10 hover:bg-white/15 text-xs font-bold text-white"
                  >
                    {isAr ? 'تعديل أو إرسال طلب آخر' : 'Edit or Submit Another Scope'}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleBriefSubmit} className="space-y-4" noValidate>
                  <div className="flex items-center gap-2 text-sm font-bold text-white">
                    <Compass className="w-4 h-4 text-[#FDC803] shrink-0" aria-hidden="true" />
                    <span>{isAr ? 'اطلب عرض سعر فني مخصص للهوية' : 'Request Custom CIP Design Proposal'}</span>
                  </div>

                  <div>
                    <label htmlFor="cip-name" className="block text-xs font-bold text-[#DAE7FB] mb-1">
                      {isAr ? 'الاسم الكريم' : 'Your Name'}
                    </label>
                    <input
                      id="cip-name"
                      type="text"
                      required
                      autoComplete={sharedDeviceMode ? 'off' : 'name'}
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      placeholder={isAr ? 'أحمد السبيعي' : 'Alex Rivera'}
                      className="w-full min-h-[44px] px-3.5 py-2 rounded-lg bg-[#021545] border border-white/20 text-sm text-white placeholder:text-white/45"
                    />
                  </div>

                  <div>
                    <label htmlFor="cip-email" className="block text-xs font-bold text-[#DAE7FB] mb-1">
                      {isAr ? 'البريد الإلكتروني' : 'Email Address'}
                    </label>
                    <input
                      id="cip-email"
                      type="email"
                      dir="ltr"
                      required
                      autoComplete={sharedDeviceMode ? 'off' : 'email'}
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      placeholder="name@company.com"
                      className="w-full min-h-[44px] px-3.5 py-2 rounded-lg bg-[#021545] border border-white/20 text-sm text-white placeholder:text-white/45 text-start"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label htmlFor="cip-budget" className="block text-xs font-bold text-[#DAE7FB] mb-1">
                        {isAr ? 'الميزانية التقديرية' : 'Estimated Budget'}
                      </label>
                      <select
                        id="cip-budget"
                        value={budgetBand}
                        onChange={(e) => setBudgetBand(e.target.value)}
                        className="w-full min-h-[44px] px-2.5 py-2 rounded-lg bg-[#021545] border border-white/20 text-xs text-white"
                      >
                        <option value="8,000 – 15,000 EGP">{isAr ? '8,000 – 15,000 ج.م' : '8,000 – 15,000 EGP'}</option>
                        <option value="15,000 – 35,000 EGP">{isAr ? '15,000 – 35,000 ج.م' : '15,000 – 35,000 EGP'}</option>
                        <option value="35,000 – 80,000 EGP">{isAr ? '35,000 – 80,000 ج.م' : '35,000 – 80,000 EGP'}</option>
                        <option value="80,000+ EGP">{isAr ? '+80,000 ج.م شركات كبرى' : '80,000+ EGP Enterprise'}</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="cip-timeline" className="block text-xs font-bold text-[#DAE7FB] mb-1">
                        {isAr ? 'المدة المستهدفة' : 'Target Timeline'}
                      </label>
                      <select
                        id="cip-timeline"
                        value={timelineWeeks}
                        onChange={(e) => setTimelineWeeks(e.target.value)}
                        className="w-full min-h-[44px] px-2.5 py-2 rounded-lg bg-[#021545] border border-white/20 text-xs text-white"
                      >
                        <option value="Rush (1 week)">{isAr ? 'عاجل (أسبوع واحد)' : 'Rush (1 week)'}</option>
                        <option value="2–3 weeks">{isAr ? '2 إلى 3 أسابيع' : '2–3 weeks'}</option>
                        <option value="4–6 weeks">{isAr ? '4 إلى 6 أسابيع' : '4–6 weeks'}</option>
                        <option value="Flexible">{isAr ? 'مرن حسب الجودة' : 'Flexible'}</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="cip-notes" className="block text-xs font-bold text-[#DAE7FB] mb-1">
                      {isAr ? 'نبذة عن مشروعك أو طابع العلامة (اختياري)' : 'Project Context (Optional)'}
                    </label>
                    <textarea
                      id="cip-notes"
                      rows={2}
                      value={visionNotes}
                      onChange={(e) => setVisionNotes(e.target.value)}
                      placeholder={
                        isAr
                          ? 'مجال الشركة، موعد الإطلاق، أو الخامات المفضلة...'
                          : 'Launch date, industry mood, or sample requests...'
                      }
                      className="w-full px-3.5 py-2 rounded-lg bg-[#021545] border border-white/20 text-sm text-white placeholder:text-white/45"
                    />
                  </div>

                  {error && (
                    <p role="alert" className="text-xs text-[#FDC803] bg-white/10 p-2.5 rounded-lg font-semibold">
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={sending}
                    className="cursor-pointer min-h-[48px] w-full px-5 py-3 rounded-xl bg-[#FDC803] hover:bg-[#FFD644] text-[#021545] font-extrabold text-sm inline-flex items-center justify-center gap-2 transition-colors"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>
                      {sending
                        ? isAr
                          ? 'جارٍ إرسال الطلب…'
                          : 'Sending Brief…'
                        : isAr
                        ? 'استلم العرض الفني المكتوب خلال 24 ساعة'
                        : 'Receive Written Proposal in 24h'}
                    </span>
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
