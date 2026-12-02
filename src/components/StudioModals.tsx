import React, { useEffect, useState } from 'react';
import { X, Search, KeyRound, Printer, CheckCircle2, MessageSquare, ArrowRight } from 'lucide-react';
import { BrandiVisorPill } from './BrandiVisorPill';
import { FINISH_LABELS, PRODUCT_I18N, type Locale } from '../i18n';
import type { PrintFinish, PressOrder, StudioAccount } from '../types';

interface OrderTrackerModalProps {
  lang: Locale;
  open: boolean;
  onClose: () => void;
  recentOrder?: PressOrder | null;
  sharedDeviceMode: boolean;
}

const PRESS_STAGES = {
  ar: [
    'اجتياز فحص الملف (300 DPI)',
    'معايرة الزنكات وقالب الفويل',
    'قيد التشغيل على المطبعة',
    'فحص الجودة والتغليف للشحن',
  ],
  en: [
    'Preflight Verified',
    'Plate & Foil Calibration',
    'On Press',
    'Quality Inspection & Dispatch',
  ],
};

export const OrderTrackerModal: React.FC<OrderTrackerModalProps> = ({
  lang,
  open,
  onClose,
  recentOrder,
  sharedDeviceMode,
}) => {
  const isAr = lang === 'ar';
  const [ticketQuery, setTicketQuery] = useState(recentOrder?.reference || 'BP-2026-0104');
  const [trackedOrder, setTrackedOrder] = useState<PressOrder | null>(recentOrder || null);
  const [lookupError, setLookupError] = useState<string | null>(null);

  const [emailInput, setEmailInput] = useState('');
  const [account, setAccount] = useState<StudioAccount | null>(null);
  const [accountOrders, setAccountOrders] = useState<PressOrder[]>([]);
  const [authError, setAuthError] = useState<string | null>(null);

  useEffect(() => {
    if (recentOrder) {
      setTicketQuery(recentOrder.reference);
      setTrackedOrder(recentOrder);
    }
  }, [recentOrder]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleLookup = async (e: React.FormEvent) => {
    e.preventDefault();
    setLookupError(null);
    const ref = ticketQuery.trim();
    if (!ref) return;
    try {
      const res = await fetch(`/api/orders/${encodeURIComponent(ref)}?lang=${lang}`);
      const data = await res.json();
      if (!res.ok) {
        setTrackedOrder(null);
        setLookupError(data.error || (isAr ? 'لم يتم العثور على التذكرة.' : 'Ticket not found.'));
      } else {
        setTrackedOrder(data.order);
      }
    } catch {
      setLookupError(
        isAr ? 'تعذر الاتصال بخادم المطبعة حالياً.' : 'Unable to reach press server right now.'
      );
    }
  };

  const handleEmailAccess = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    try {
      const res = await fetch('/api/auth/session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: emailInput, lang }),
      });
      const data = await res.json();
      if (!res.ok) {
        setAuthError(data.error || (isAr ? 'يرجى التأكد من صيغة البريد الإلكتروني.' : 'Check email format.'));
      } else {
        setAccount(data.account);
        setAccountOrders(data.orders || []);
      }
    } catch {
      setAuthError(
        isAr ? 'حدث خطأ في الشبكة أثناء استرجاع الرموز.' : 'Network error while retrieving backup codes.'
      );
    }
  };

  const activeStageIndex = trackedOrder
    ? trackedOrder.press_stage.includes('On Press')
      ? 2
      : trackedOrder.press_stage.includes('Calibration')
      ? 1
      : 0
    : 0;

  const localizedOrderProdName = trackedOrder
    ? PRODUCT_I18N[trackedOrder.product_id]?.[lang]?.name || trackedOrder.product_name
    : '';

  const localizedFinish =
    trackedOrder && FINISH_LABELS[lang][trackedOrder.finish as PrintFinish]
      ? FINISH_LABELS[lang][trackedOrder.finish as PrintFinish]
      : trackedOrder?.finish;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="tracker-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#010B26]/75"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-hairline)] p-6 shadow-2xl space-y-6">
        <div className="flex items-center justify-between gap-3 pb-4 border-b border-[var(--border-hairline)]">
          <div className="flex items-center gap-3">
            <BrandiVisorPill mood="delighted" size="sm" />
            <div>
              <h2 id="tracker-modal-title" className="text-xl font-extrabold">
                {isAr
                  ? 'تتبع حالة الطباعة المباشر وخزنة رموز الاسترداد'
                  : 'Live Press Tracker & Backup Code Vault'}
              </h2>
              <p className="text-xs text-[var(--text-muted)]">
                {isAr ? (
                  <>
                    أدخل رقم تذكرة الطباعة (جرّب <span className="font-mono-ltr">BP-2026-0104</span> أو{' '}
                    <span className="font-mono-ltr">BP-2026-0108</span>) — بدون كلمة مرور أو رسائل SMS.
                  </>
                ) : (
                  <>
                    Track any press ticket (try <span className="font-mono-ltr">BP-2026-0104</span> or{' '}
                    <span className="font-mono-ltr">BP-2026-0108</span>) — zero password or SMS needed.
                  </>
                )}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={isAr ? 'إغلاق نافذة التتبع' : 'Close press tracker dialog'}
            className="cursor-pointer min-h-[44px] min-w-[44px] rounded-xl bg-[var(--bg-subtle)] flex items-center justify-center text-[var(--text-heading)]"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleLookup} className="flex flex-col sm:flex-row gap-2.5">
          <label htmlFor="ticket-ref-input" className="sr-only">
            {isAr ? 'رقم تذكرة الطباعة' : 'Press Ticket Reference'}
          </label>
          <input
            id="ticket-ref-input"
            type="text"
            dir="ltr"
            value={ticketQuery}
            onChange={(e) => setTicketQuery(e.target.value)}
            placeholder="BP-2026-0104"
            className="flex-1 min-h-[44px] px-3.5 py-2 rounded-xl bg-[var(--bg-canvas)] border border-[var(--border-hairline)] font-mono-ltr text-sm text-[var(--text-heading)] text-start"
          />
          <button
            type="submit"
            className="cursor-pointer min-h-[44px] px-5 py-2 rounded-xl bg-[#0138A6] text-white text-xs font-bold inline-flex items-center justify-center gap-2"
          >
            <Search className="w-4 h-4" aria-hidden="true" />
            <span>{isAr ? 'استعلام عن المرحلة' : 'Lookup Press Stage'}</span>
          </button>
        </form>

        {lookupError && (
          <p role="alert" className="text-xs text-[var(--status-error)] bg-[#B8523B]/10 p-3 rounded-lg font-bold">
            {lookupError}
          </p>
        )}

        {trackedOrder && (
          <div className="rounded-xl bg-[var(--bg-canvas)] border border-[var(--border-hairline)] p-4 sm:p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="font-mono-ltr text-xs font-bold text-[var(--brand-primary)]">
                  {trackedOrder.reference}
                </span>
                <h3 className="text-base font-bold">{localizedOrderProdName}</h3>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-[#FDC803] text-[#021545] text-xs font-bold">
                {isAr
                  ? `${Number(trackedOrder.total_price).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} ج.م • ${trackedOrder.quantity} قطعة`
                  : `EGP ${Number(trackedOrder.total_price).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} • ${trackedOrder.quantity} pcs`}
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2">
              {PRESS_STAGES[lang].map((stage, idx) => {
                const done = idx <= activeStageIndex;
                return (
                  <div
                    key={stage}
                    className={`p-2.5 rounded-lg border text-xs ${
                      done
                        ? 'bg-[#0138A6]/10 border-[#0138A6] text-[var(--text-heading)] font-bold'
                        : 'bg-[var(--bg-surface)] border-[var(--border-hairline)] text-[var(--text-muted)]'
                    }`}
                  >
                    <div className="flex items-center gap-1.5 mb-1">
                      <CheckCircle2
                        className={`w-3.5 h-3.5 shrink-0 ${
                          done ? 'text-[var(--status-success)]' : 'opacity-30'
                        }`}
                        aria-hidden="true"
                      />
                      <span className="font-mono-ltr text-[10px]">0{idx + 1}</span>
                    </div>
                    <p className="leading-snug">{stage}</p>
                  </div>
                );
              })}
            </div>

            <div className="text-xs text-[var(--text-muted)] flex flex-wrap justify-between gap-2 pt-2 border-t border-[var(--border-hairline)]">
              <span>
                {isAr ? 'الورق:' : 'Stock:'}{' '}
                <strong>{isAr ? `${trackedOrder.gsm} جرام` : `${trackedOrder.gsm} GSM`}</strong> •{' '}
                {isAr ? 'التشطيب:' : 'Finish:'} <strong>{localizedFinish}</strong>
              </span>
              <span>
                {isAr ? 'موعد التسليم:' : 'Est. Dispatch:'}{' '}
                <strong className="font-mono-ltr">{trackedOrder.estimated_ship_date}</strong>
              </span>
            </div>
          </div>
        )}

        {/* Email-First Printable Recovery Codes */}
        <div className="pt-4 border-t border-[var(--border-hairline)] space-y-3">
          <div className="flex items-center gap-2 text-sm font-bold text-[var(--text-heading)]">
            <KeyRound className="w-4 h-4 text-[var(--brand-primary)] shrink-0" aria-hidden="true" />
            <span>
              {isAr
                ? 'الدخول بالبريد الإلكتروني ورموز الاسترداد المطبوعة (بدون رقم هاتف)'
                : 'Email-First Access & Printable Recovery Codes (No Phone Required)'}
            </span>
          </div>
          <p className="text-xs text-[var(--text-muted)] leading-relaxed">
            {isAr
              ? 'استرجع سجل طلباتك المرتبطة ببريدك الإلكتروني وأنشئ رموز استرداد قابلة للطباعة لإعادة الطلب بسهولة دون الارتباط بشريحة هاتف.'
              : 'Retrieve all orders linked to your email and generate printable backup codes so phone changes never lock you out.'}
          </p>

          <form onSubmit={handleEmailAccess} className="flex flex-col sm:flex-row gap-2.5">
            <label htmlFor="vault-email" className="sr-only">
              {isAr ? 'البريد الإلكتروني لسجل الطلبات' : 'Email address for order history'}
            </label>
            <input
              id="vault-email"
              type="email"
              dir="ltr"
              autoComplete={sharedDeviceMode ? 'off' : 'email'}
              value={emailInput}
              onChange={(e) => setEmailInput(e.target.value)}
              placeholder="nadia@atelier-noor.example"
              className="flex-1 min-h-[44px] px-3.5 py-2 rounded-xl bg-[var(--bg-canvas)] border border-[var(--border-hairline)] text-sm text-[var(--text-heading)] text-start"
            />
            <button
              type="submit"
              className="cursor-pointer min-h-[44px] px-4 py-2 rounded-xl bg-[var(--bg-subtle)] hover:border-[var(--brand-primary)] border border-[var(--border-hairline)] text-xs font-bold text-[var(--text-heading)]"
            >
              {isAr ? 'إصدار رموز قابلة للطباعة' : 'Generate Printable Codes'}
            </button>
          </form>

          {authError && <p className="text-xs text-[var(--status-error)] font-semibold">{authError}</p>}

          {account && (
            <div className="p-4 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-hairline)] space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-[var(--text-heading)]">
                  {isAr ? 'رموز الاسترداد الخاصة بـ' : 'Printable Backup Codes for'}{' '}
                  <span className="font-mono-ltr">{account.email}</span>
                </span>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="cursor-pointer min-h-[36px] px-3 py-1 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-hairline)] text-xs font-bold inline-flex items-center gap-1.5"
                >
                  <Printer className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{isAr ? 'طباعة الرموز' : 'Print Codes'}</span>
                </button>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {account.backupCodes.map((code) => (
                  <code
                    key={code}
                    className="font-mono-ltr px-3 py-1.5 rounded bg-[var(--bg-surface)] border border-[var(--border-hairline)] text-xs text-center font-bold"
                  >
                    {code}
                  </code>
                ))}
              </div>
              {accountOrders.length > 0 && (
                <p className="text-xs text-[var(--status-success)] font-bold">
                  {isAr
                    ? `تم العثور على ${accountOrders.length} طلبات مرتبطة بهذا البريد:`
                    : `Found ${accountOrders.length} press order(s):`}{' '}
                  {accountOrders.map((o) => (
                    <button
                      key={o.reference}
                      type="button"
                      onClick={() => {
                        setTicketQuery(o.reference);
                        setTrackedOrder(o);
                      }}
                      className="cursor-pointer font-mono-ltr underline mx-1"
                    >
                      {o.reference}
                    </button>
                  ))}
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

interface ConciergeDrawerProps {
  lang: Locale;
  open: boolean;
  onClose: () => void;
  onSelectSuggestedProduct: (productId: string) => void;
}

const QUICK_PROMPTS: Record<Locale, string[]> = {
  ar: [
    'ما هو وزن الورق (GSM) الأنسب لبطاقات الأعمال الفاخرة؟',
    'اشرح لي ببساطة معنى هامش القص 3 مم ودقة 300 DPI',
    'ما الفرق بين الختم الذهبي الحراري والسبوت يو في البارز؟',
    'ماذا تتضمن باقة الهوية المؤسسية المتكاملة (CIP)؟',
  ],
  en: [
    'What GSM weight is best for luxury business cards?',
    'Explain 3mm bleed & 300 DPI in plain English',
    'Solar Gold Foil vs. Raised Spot UV?',
    'What is included in a 12-piece CIP suite?',
  ],
};

export const ConciergeDrawer: React.FC<ConciergeDrawerProps> = ({
  lang,
  open,
  onClose,
  onSelectSuggestedProduct,
}) => {
  const isAr = lang === 'ar';
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<
    { role: 'bot' | 'user'; text: string; suggestedProductId?: string }[]
  >([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setMessages([
      {
        role: 'bot',
        text: isAr
          ? 'مرحباً بك! أنا المستشار الذكي B-01 في استوديو براندي برينت. اسألني بلغة واضحة ومبسطة عن أوزان الورق (GSM)، الختم الحراري الذهبي، ضبط هوامش القص 3 مم، أو باقات الهوية المؤسسية المتكاملة.'
          : 'Hello! I am B-01, Brandi Print’s studio advisor. Ask me anything about paper GSM weights, metallic foil stamping, 3mm bleed setup, or Corporate Identity Suites—in plain, jargon-free language.',
      },
    ]);
  }, [isAr]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const askQuestion = async (questionText: string) => {
    const trimmed = questionText.trim();
    if (!trimmed) return;
    setMessages((prev) => [...prev, { role: 'user', text: trimmed }]);
    setInput('');
    setLoading(true);
    try {
      const res = await fetch('/api/concierge', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: trimmed, lang }),
      });
      const data = await res.json();
      setMessages((prev) => [
        ...prev,
        {
          role: 'bot',
          text: data.reply,
          suggestedProductId: data.suggestedProductId,
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: 'bot',
          text: isAr
            ? 'نوصي دائماً بورق قطني 600 جرام مع الختم الذهبي الحراري أو طلاء الحواف الأزرق الملكي لأقوى انطباع مهني.'
            : '600 GSM cotton with Solar Gold Foil or Cobalt Edge-Paint is our signature press recommendation.',
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="concierge-title"
      className="fixed inset-0 z-50 flex justify-end bg-[#010B26]/60"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-md h-full liquid-glass-bar bg-[var(--bg-surface)] border-s border-[var(--border-hairline)] flex flex-col justify-between p-5 shadow-2xl">
        <div className="flex items-center justify-between gap-3 pb-4 border-b border-[var(--border-hairline)]">
          <div className="flex items-center gap-2.5">
            <img
              src="/brand/brandi-bot-avatar.webp"
              alt="B-01 Print Concierge avatar"
              className="w-10 h-10 rounded-xl bg-[#021545] p-1"
            />
            <div>
              <h2 id="concierge-title" className="text-base font-extrabold">
                {isAr ? 'المستشار الذكي B-01 للمطبوعات' : 'B-01 Print Concierge'}
              </h2>
              <p className="text-[11px] font-bold text-[var(--status-success)]">
                {isAr ? 'دليل مبسط للورق والتشطيبات والهوية' : 'Plain-Language Prepress & Paper Guide'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={isAr ? 'إغلاق نافذة المستشار' : 'Close B-01 concierge drawer'}
            className="cursor-pointer min-h-[44px] min-w-[44px] rounded-xl bg-[var(--bg-subtle)] flex items-center justify-center"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto py-4 space-y-3">
          {messages.map((m, idx) => (
            <div
              key={idx}
              className={`p-3.5 rounded-2xl text-xs leading-relaxed ${
                m.role === 'bot'
                  ? 'bg-[var(--bg-subtle)] text-[var(--text-primary)] border border-[var(--border-hairline)] me-6'
                  : 'bg-[#0138A6] text-white ms-8'
              }`}
            >
              <p>{m.text}</p>
              {m.suggestedProductId && (
                <button
                  type="button"
                  onClick={() => {
                    onSelectSuggestedProduct(m.suggestedProductId!);
                    onClose();
                  }}
                  className="cursor-pointer mt-2.5 inline-flex items-center gap-1 font-bold text-[var(--brand-primary)] hover:underline min-h-[32px]"
                >
                  <span>
                    {isAr
                      ? 'فتح هذه المواصفات في حاسبة التسعير'
                      : 'Load recommended spec in Configurator'}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" aria-hidden="true" />
                </button>
              )}
            </div>
          ))}
          {loading && (
            <div className="p-3 rounded-xl bg-[var(--bg-subtle)] inline-flex items-center gap-2 text-xs font-bold">
              <BrandiVisorPill
                mood="calibrating"
                size="sm"
                label={isAr ? 'جارٍ مراجعة مواصفات المطبعة…' : 'Checking studio specs…'}
              />
            </div>
          )}

          <div className="pt-2 space-y-1.5">
            <p className="text-[11px] font-bold text-[var(--text-muted)]">
              {isAr ? 'أسئلة شائعة سريعة:' : 'Suggested questions:'}
            </p>
            <div className="flex flex-wrap gap-1.5">
              {QUICK_PROMPTS[lang].map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => askQuestion(q)}
                  className="cursor-pointer min-h-[38px] px-3 py-1.5 rounded-lg bg-[var(--bg-canvas)] border border-[var(--border-hairline)] hover:border-[var(--brand-primary)] text-start text-xs font-semibold text-[var(--text-heading)]"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            askQuestion(input);
          }}
          className="pt-3 border-t border-[var(--border-hairline)] flex gap-2"
        >
          <label htmlFor="concierge-input" className="sr-only">
            {isAr ? 'اكتب سؤالك حول الطباعة أو التصميم' : 'Ask a print or design question'}
          </label>
          <input
            id="concierge-input"
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={
              isAr ? 'اسأل عن أوزان الورق، الفويل، البليد...' : 'Ask about GSM, foil, bleed, banners...'
            }
            className="flex-1 min-h-[44px] px-3.5 py-2 rounded-xl bg-[var(--bg-canvas)] border border-[var(--border-hairline)] text-sm"
          />
          <button
            type="submit"
            className="cursor-pointer min-h-[44px] px-4 py-2 rounded-xl bg-[#0138A6] text-white text-xs font-bold inline-flex items-center gap-1.5"
          >
            <MessageSquare className="w-4 h-4" aria-hidden="true" />
            <span>{isAr ? 'إرسال' : 'Ask'}</span>
          </button>
        </form>
      </div>
    </div>
  );
};
