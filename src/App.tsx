import React, { useEffect, useState } from 'react';
import {
  ShieldAlert,
  CheckCircle2,
  TicketCheck,
  Menu,
  X,
  ExternalLink,
  MapPin,
  Mail,
  Clock,
  Globe,
} from 'lucide-react';
import { BrandiVisorPill } from './components/BrandiVisorPill';
import { HeroPressStage } from './components/HeroPressStage';
import { PrintConfigurator } from './components/PrintConfigurator';
import { CipStudioSection } from './components/CipStudioSection';
import { BannerShowcase } from './components/BannerShowcase';
import { OrderTrackerModal, ConciergeDrawer } from './components/StudioModals';
import type { Locale } from './i18n';
import type { PrintFinish, PrintProduct, PortfolioCase, PressOrder } from './types';

export const App: React.FC = () => {
  // Default professional Arabic ('ar') with Cairo font & native RTL
  const [lang, setLang] = useState<Locale>('ar');
  const isAr = lang === 'ar';

  const [products, setProducts] = useState<PrintProduct[]>([]);
  const [cases, setCases] = useState<PortfolioCase[]>([]);
  const [selectedFinishOverride, setSelectedFinishOverride] = useState<PrintFinish | null>(null);
  const [selectedProductIdOverride, setSelectedProductIdOverride] = useState<string | null>(null);

  const [sharedDeviceMode, setSharedDeviceMode] = useState<boolean>(false);
  const [savedTimestamp, setSavedTimestamp] = useState<string | null>(null);

  const [trackerOpen, setTrackerOpen] = useState<boolean>(false);
  const [conciergeOpen, setConciergeOpen] = useState<boolean>(false);
  const [deckModalOpen, setDeckModalOpen] = useState<boolean>(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [recentOrder, setRecentOrder] = useState<PressOrder | null>(null);

  // Synchronize document lang, dir, and title whenever locale changes
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = isAr ? 'rtl' : 'ltr';
    document.title = isAr
      ? 'براندي برينت | Brandi Print — استوديو التصميم الجرافيكي والمطبوعات الفاخرة'
      : 'Brandi Print — Bespoke Graphic Design & Tactile Print Foundry';
  }, [lang, isAr]);

  useEffect(() => {
    fetch('/api/catalog')
      .then((r) => r.json())
      .then((d) => {
        if (d.products) setProducts(d.products);
      })
      .catch(() => {});

    fetch('/api/portfolio')
      .then((r) => r.json())
      .then((d) => {
        if (d.cases) setCases(d.cases);
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (!deckModalOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDeckModalOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [deckModalOpen]);

  const handleJumpToConfigurator = (finish?: PrintFinish) => {
    if (finish) setSelectedFinishOverride(finish);
    const el = document.getElementById('configurator');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSelectSuggestedProduct = (productId: string) => {
    setSelectedProductIdOverride(productId);
    const el = document.getElementById('configurator');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  const navItems = isAr
    ? [
        ['#configurator', 'حاسبة الطباعة'],
        ['#cip-studio', 'الهوية وأعمالنا'],
        ['#banner-studio', 'استوديو البنرات'],
      ]
    : [
        ['#configurator', 'Print Configurator'],
        ['#cip-studio', 'CIP & Case Studies'],
        ['#banner-studio', 'Banner Studio'],
      ];

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      {/* Skip Link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:start-3 focus:z-50 focus:px-4 focus:py-2.5 focus:rounded-xl focus:bg-[#0138A6] focus:text-white focus:font-bold"
      >
        {isAr ? 'انتقل مباشرة إلى المحتوى الرئيسي' : 'Skip to main studio content'}
      </a>

      {/* Floating Functional Layer: Apple HIG Scoped Liquid Glass Header */}
      <header className="sticky top-0 z-40 liquid-glass-bar">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
          {/* Official Brandi Print Master Lockup (Never flipped per Apple RTL HIG) */}
          <a
            href="#"
            className="inline-flex items-center gap-3 min-h-[44px] py-1 shrink-0"
            aria-label={isAr ? 'الرئيسية — براندي برينت' : 'Brandi Print Home'}
          >
            <img
              src="/brand/logo-full.webp"
              alt="Brandi Print logo"
              width={118}
              height={78}
              className="h-14 w-auto object-contain"
            />
          </a>

          {/* Primary Navigation */}
          <nav
            aria-label={isAr ? 'أقسام الاستوديو الرئيسية' : 'Primary studio sections'}
            className="hidden lg:flex items-center gap-1"
          >
            {navItems.map(([href, label]) => (
              <a
                key={href}
                href={href}
                className="min-h-[44px] px-3.5 py-2 rounded-lg text-sm font-bold text-[var(--text-heading)] hover:bg-[var(--bg-subtle)] inline-flex items-center transition-colors"
              >
                {label}
              </a>
            ))}
          </nav>

          {/* Trailing Functional Controls */}
          <div className="hidden md:flex items-center gap-2">
            {/* Language Toggle (Default Arabic Cairo <-> English) */}
            <button
              type="button"
              onClick={() => setLang(isAr ? 'en' : 'ar')}
              aria-label={isAr ? 'Switch interface to English' : 'التبديل إلى النسخة العربية'}
              className="cursor-pointer min-h-[44px] px-3 py-1.5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-hairline)] hover:border-[var(--brand-primary)] text-xs font-bold text-[var(--text-heading)] inline-flex items-center gap-1.5"
            >
              <Globe className="w-3.5 h-3.5 text-[var(--brand-primary)]" aria-hidden="true" />
              <span>{isAr ? 'English' : 'العربية'}</span>
            </button>

            {/* Local Auto-Save / Shared Kiosk Privacy Toggle */}
            <button
              type="button"
              aria-pressed={sharedDeviceMode}
              onClick={() => setSharedDeviceMode((v) => !v)}
              title={
                isAr
                  ? 'تفعيل وضع الخصوصية للأجهزة المشتركة (يمسح المسودات المحفوظة محلياً)'
                  : 'Toggle Shared/Public Kiosk Privacy Mode'
              }
              className={`cursor-pointer min-h-[44px] px-3 py-1.5 rounded-xl border text-xs font-bold inline-flex items-center gap-1.5 transition-colors ${
                sharedDeviceMode
                  ? 'bg-[#FDC803] text-[#021545] border-[#D4A300]'
                  : 'bg-[var(--bg-surface)] text-[var(--text-muted)] border-[var(--border-hairline)] hover:border-[var(--brand-primary)]'
              }`}
            >
              {sharedDeviceMode ? (
                <>
                  <ShieldAlert className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{isAr ? 'وضع الجهاز المشترك' : 'Kiosk Privacy ON'}</span>
                </>
              ) : (
                <>
                  <CheckCircle2
                    className="w-3.5 h-3.5 text-[var(--status-success)] shrink-0"
                    aria-hidden="true"
                  />
                  <span>
                    {savedTimestamp
                      ? isAr
                        ? `محفوظ تلقائياً ${savedTimestamp}`
                        : `Saved ${savedTimestamp}`
                      : isAr
                      ? 'حفظ محلي تلقائي'
                      : 'Local Save Ready'}
                  </span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => setTrackerOpen(true)}
              className="cursor-pointer min-h-[44px] px-3.5 py-2 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-hairline)] hover:border-[var(--brand-primary)] text-xs font-bold text-[var(--text-heading)] inline-flex items-center gap-1.5"
            >
              <TicketCheck className="w-4 h-4 text-[var(--brand-primary)]" aria-hidden="true" />
              <span>{isAr ? 'تتبع طلبك' : 'Track Ticket'}</span>
            </button>

            <button
              type="button"
              onClick={() => setConciergeOpen(true)}
              className="cursor-pointer min-h-[44px] px-3.5 py-2 rounded-xl bg-[#0138A6] hover:bg-[#002B85] text-white text-xs font-bold inline-flex items-center gap-2 transition-colors"
            >
              <BrandiVisorPill mood="delighted" size="sm" />
              <span>{isAr ? 'مستشار B-01' : 'B-01 Advisor'}</span>
            </button>
          </div>

          {/* Mobile Menu & Language Controls */}
          <div className="md:hidden flex items-center gap-2">
            <button
              type="button"
              onClick={() => setLang(isAr ? 'en' : 'ar')}
              className="cursor-pointer min-h-[44px] px-3 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-hairline)] text-xs font-bold text-[var(--text-heading)]"
            >
              {isAr ? 'EN' : 'عربي'}
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-expanded={mobileMenuOpen}
              aria-label={
                mobileMenuOpen
                  ? isAr
                    ? 'إغلاق القائمة'
                    : 'Close navigation menu'
                  : isAr
                  ? 'فتح القائمة'
                  : 'Open navigation menu'
              }
              className="cursor-pointer min-h-[44px] min-w-[44px] rounded-xl bg-[var(--bg-surface)] border border-[var(--border-hairline)] flex items-center justify-center text-[var(--text-heading)]"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden border-t border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-4 space-y-2">
            {navItems.map(([href, label]) => (
              <a
                key={href}
                href={href}
                onClick={() => setMobileMenuOpen(false)}
                className="block min-h-[44px] px-3 py-2.5 rounded-lg text-sm font-bold text-[var(--text-heading)] hover:bg-[var(--bg-subtle)]"
              >
                {label}
              </a>
            ))}
            <div className="pt-2 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setTrackerOpen(true);
                }}
                className="cursor-pointer min-h-[44px] px-3 py-2 rounded-xl bg-[var(--bg-subtle)] text-xs font-bold text-[var(--text-heading)]"
              >
                {isAr ? 'تتبع تذكرة الطباعة' : 'Track Press Ticket'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setConciergeOpen(true);
                }}
                className="cursor-pointer min-h-[44px] px-3 py-2 rounded-xl bg-[#0138A6] text-xs font-bold text-white"
              >
                {isAr ? 'استشر المساعد B-01' : 'Ask B-01 Advisor'}
              </button>
            </div>
            <button
              type="button"
              aria-pressed={sharedDeviceMode}
              onClick={() => setSharedDeviceMode((v) => !v)}
              className="cursor-pointer w-full min-h-[44px] px-3 py-2 rounded-xl border border-[var(--border-hairline)] text-xs font-bold"
            >
              {sharedDeviceMode
                ? isAr
                  ? 'وضع الجهاز المشترك: مفعّل (اضغط للسماح بالحفظ المحلي)'
                  : 'Shared Kiosk Privacy Mode: ON'
                : isAr
                ? 'تستخدم جهازاً عاماً أو مشتركاً؟ فعّل وضع الخصوصية'
                : 'Using a shared computer? Tap for Privacy Mode'}
            </button>
          </div>
        )}
      </header>

      {/* Main Content Layer */}
      <main id="main-content" className="flex-1">
        <HeroPressStage
          lang={lang}
          onJumpToConfigurator={handleJumpToConfigurator}
          onOpenDeck={() => setDeckModalOpen(true)}
          onOpenConcierge={() => setConciergeOpen(true)}
        />

        <PrintConfigurator
          lang={lang}
          products={products}
          selectedFinishOverride={selectedFinishOverride}
          selectedProductIdOverride={selectedProductIdOverride}
          sharedDeviceMode={sharedDeviceMode}
          onOrderCreated={(order) => setRecentOrder(order)}
          onAutoSaveTimestamp={setSavedTimestamp}
        />

        <CipStudioSection lang={lang} cases={cases} sharedDeviceMode={sharedDeviceMode} />

        <BannerShowcase lang={lang} />
      </main>

      {/* Studio Footer */}
      <footer className="bg-[#010B26] text-[#DAE7FB] border-t border-white/10 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
          <div className="md:col-span-5 space-y-4">
            <img
              src="/brand/brandi-wordmark.webp"
              alt="Brandi Print"
              width={180}
              height={42}
              className="h-9 w-auto bg-white/95 px-3 py-1.5 rounded-lg"
            />
            <p className="text-sm text-[#DAE7FB]/80 max-w-sm leading-relaxed">
              {isAr
                ? 'استوديو متخصص في تصميم الهويات البصرية ومطبوعات الأوفست الفاخرة، الختم الذهبي الحراري، والتغليف الهندسي بمعايرة لونية قياسية.'
                : 'Bespoke graphic design studio and G7 Master offset, hot-foil, and packaging press. Calibrated across OKLCH digital tokens and physical ink.'}
            </p>
            <div className="flex items-center gap-3 text-xs font-bold text-[#FDC803]">
              <BrandiVisorPill mood="delighted" size="sm" />
              <span>
                {isAr
                  ? 'وحدة الفحص الذكي B-01 • تجربة شاملة ميسّرة بدون حواجز تسجيل'
                  : 'PRESS UNIT B-01 • ZERO-GATE ACCESSIBLE STUDIO'}
              </span>
            </div>
          </div>

          <div className="md:col-span-4 space-y-2.5 text-xs">
            <h3 className="font-heading text-sm font-extrabold text-white">
              {isAr ? 'مواعيد الاستوديو وخطوط الإنتاج' : 'Atelier & Press Hours'}
            </h3>
            <p className="flex items-center gap-2 text-[#DAE7FB]/85">
              <MapPin className="w-4 h-4 text-[#FDC803] shrink-0" aria-hidden="true" />
              <span>
                {isAr
                  ? 'حي التصميم والمطابع، استوديو 04 — شحن سريع لكافة المدن والعالم'
                  : 'Foundry District, Studio 04 — Worldwide DHL Express Dispatch'}
              </span>
            </p>
            <p className="flex items-center gap-2 text-[#DAE7FB]/85">
              <Clock className="w-4 h-4 text-[#FDC803] shrink-0" aria-hidden="true" />
              <span>
                {isAr
                  ? 'السبت – الخميس • 08:00 ص – 08:00 م (خط الطباعة السريع 24 ساعة نشط)'
                  : 'Mon–Sat • 08:00–20:00 (24h Rush Press Line Active)'}
              </span>
            </p>
            <p className="flex items-center gap-2 text-[#DAE7FB]/85">
              <Mail className="w-4 h-4 text-[#FDC803] shrink-0" aria-hidden="true" />
              <span className="font-mono-ltr">studio@brandiprint.example</span>
            </p>
          </div>

          <div className="md:col-span-3 space-y-2.5 text-xs">
            <h3 className="font-heading text-sm font-extrabold text-white">
              {isAr ? 'ملفات وعروض الاستوديو' : 'Studio Artifacts'}
            </h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="/deck/brandi-print-capabilities.html"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#FDC803] inline-flex items-center gap-1.5 min-h-[32px] font-semibold"
                >
                  <span>
                    {isAr ? 'العرض التقديمي لقدرات المطبعة (Chart.js)' : 'Capabilities Pitch Deck (Chart.js)'}
                  </span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href="/banners/brandi-campaign-showcase.html"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#FDC803] inline-flex items-center gap-1.5 min-h-[32px] font-semibold"
                >
                  <span>{isAr ? 'لوحة البنرات الإعلانية متعددة المقاسات' : 'Multi-Format Banner Sheet'}</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setTrackerOpen(true)}
                  className="cursor-pointer hover:text-[#FDC803] min-h-[32px] font-semibold"
                >
                  {isAr ? 'تتبع تذكرة الطباعة / رموز الاسترداد' : 'Track Press Ticket / Backup Codes'}
                </button>
              </li>
            </ul>
          </div>
        </div>
      </footer>

      <OrderTrackerModal
        lang={lang}
        open={trackerOpen}
        onClose={() => setTrackerOpen(false)}
        recentOrder={recentOrder}
        sharedDeviceMode={sharedDeviceMode}
      />

      <ConciergeDrawer
        lang={lang}
        open={conciergeOpen}
        onClose={() => setConciergeOpen(false)}
        onSelectSuggestedProduct={handleSelectSuggestedProduct}
      />

      {deckModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={
            isAr
              ? 'العرض التقديمي لقدرات استوديو براندي برينت'
              : 'Brandi Print Strategic Capabilities Presentation'
          }
          className="fixed inset-0 z-50 bg-[#010B26]/85 flex flex-col p-3 sm:p-6"
        >
          <div className="max-w-6xl w-full mx-auto flex items-center justify-between pb-3 text-white">
            <div className="flex items-center gap-2.5">
              <BrandiVisorPill mood="delighted" size="sm" />
              <span className="font-heading font-extrabold text-sm sm:text-base">
                {isAr
                  ? 'براندي برينت — العرض التقديمي الاستراتيجي ومعايير الجودة'
                  : 'Brandi Print — Strategic Capabilities & Quality Deck'}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <a
                href="/deck/brandi-print-capabilities.html"
                target="_blank"
                rel="noreferrer"
                className="min-h-[40px] px-3.5 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-bold inline-flex items-center gap-1.5"
              >
                <span>{isAr ? 'فتح في نافذة كاملة' : 'Open Full Window'}</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={() => setDeckModalOpen(false)}
                aria-label={isAr ? 'إغلاق العرض التقديمي' : 'Close presentation deck'}
                className="cursor-pointer min-h-[40px] min-w-[40px] rounded-lg bg-white/15 hover:bg-white/25 flex items-center justify-center"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
          </div>
          <div className="max-w-6xl w-full mx-auto flex-1 rounded-2xl overflow-hidden border border-white/20 bg-[#021545] shadow-2xl">
            <iframe
              src="/deck/brandi-print-capabilities.html"
              title="Brandi Print Strategic Capabilities Deck"
              className="w-full h-full border-0"
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
