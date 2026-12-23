import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { ArrowLeft, MessageCircle, Check, Package, ShoppingBag, Users, BarChart3, AlertTriangle } from 'lucide-react';
import PortfolioGrid from '@/components/portfolio/PortfolioGrid';
import type { Metadata } from 'next';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isEn = locale === 'en';
  return {
    title: isEn
      ? 'Custom Software | Pixel Digital Service'
      : 'Xüsusi Proqram Təminatı | Pixel Digital Service',
    description: isEn
      ? 'Custom warehouse systems, CRM, order platforms and business automation software in Baku.'
      : 'Anbar idarəetmə sistemləri, CRM, sifariş və biznes avtomatlaşdırma proqramları, Bakı.',
  };
}

const WHATSAPP_BASE = 'https://wa.me/994558121400';

export default async function CustomSoftwarePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const isEn = locale === 'en';
  const t = await getTranslations('service_pages.software');
  const tCommon = await getTranslations('common');
  const tPortfolio = await getTranslations('portfolio');

  const whatsappUrl = `${WHATSAPP_BASE}?text=${encodeURIComponent(
    isEn
      ? 'Hello, I would like to discuss building Custom Software for my business.'
      : 'Salam, biznesim üçün Xüsusi Proqram Təminatı hazırlanmasını müzakirə etmək istərdim.'
  )}`;

  const solutions = t.raw('solutions') as { icon: string; title: string; description: string }[];
  const icons = [Package, ShoppingBag, Users, BarChart3];

  return (
    <div className="py-12 sm:py-16 bg-canvas min-h-screen">
      <div className="max-w-7xl mx-auto px-5 lg:px-10">
        <Link href="/xidmetler" className="btn-studio btn-studio-outline text-xs py-2 px-4 mb-10">
          <ArrowLeft size={14} />
          <span>{tCommon('back')}</span>
        </Link>

        {/* Bold Cyan Hero Banner */}
        <div className="bg-cyan-deep text-white border-[1.5px] border-ink rounded-[6px] p-8 sm:p-12 lg:p-14 mb-14">
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold mb-5 leading-[1.02] tracking-[-0.03em] max-w-[16ch]">
            {t('title')}
          </h1>
          <p className="text-white/95 text-base sm:text-xl leading-relaxed mb-8 max-w-[54ch]">
            {t('hero')}
          </p>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-studio btn-studio-light"
          >
            <MessageCircle size={18} />
            <span>{t('cta')}</span>
          </a>
        </div>

        {/* 4 Sub-solutions */}
        <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-ink mb-6">
          {t('solutions_title')}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-20">
          {solutions.map((sol, idx) => {
            const Icon = icons[idx] || Package;
            return (
              <div
                key={sol.title}
                className="bg-paper border-[1.5px] border-ink rounded-[6px] p-6"
              >
                <div className="flex items-center gap-2.5 mb-2.5">
                  <Icon size={19} className="text-cyan-deep shrink-0" />
                  <h3 className="font-display text-base font-bold text-ink">{sol.title}</h3>
                </div>
                <p className="text-ink-muted text-sm leading-relaxed">{sol.description}</p>
              </div>
            );
          })}
        </div>

        {/* Highlighted Featured Sample: Warehouse Management System */}
        <div className="bg-paper border-[1.5px] border-ink rounded-[6px] p-8 sm:p-12 mb-20">
          <div className="flex flex-wrap items-center gap-2 mb-6">
            <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-1 bg-ink text-paper rounded-[3px]">
              {t('featured_title')}
            </span>
            <span className="text-xs font-bold px-2.5 py-1 bg-yellow text-ink rounded-[3px]">
              {tPortfolio('example_badge')}
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div>
              <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-ink mb-4">
                {isEn ? 'Warehouse & Inventory Management System' : 'Anbar və Stok İdarəetmə Sistemi'}
              </h3>
              <div className="space-y-4 text-sm sm:text-base text-ink-soft mb-6 leading-relaxed">
                <p>
                  <strong className="text-ink">{isEn ? 'The Problem: ' : 'Problem: '}</strong>
                  {isEn
                    ? 'Manually counting stock in a notebook or Excel leads to missing items, mismatched records, and hours lost every day.'
                    : 'Dəftərdə və ya Excel-də əl ilə stok saymaq itkilərə, qeydlərdə uyğunsuzluqlara və hər gün saatlarla vaxt itkisinə səbəb olur.'}
                </p>
                <p>
                  <strong className="text-ink">{isEn ? 'Our Solution: ' : 'Həllimiz: '}</strong>
                  {isEn
                    ? 'A simple web panel where staff log entries/exits in seconds, management sees live stock, and automatic alerts fire before stock runs out.'
                    : 'Sadə veb panel: işçilər bir neçə saniyədə məhsul giriş-çıxışını qeyd edir, rəhbərlik real vaxtda stok sayını görür və məhsul bitəndə avtomatik xəbərdarlıq alır.'}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                {[
                  isEn ? 'Real-time stock counting' : 'Real vaxt stok sayımı',
                  isEn ? 'Product entry & exit logging' : 'Giriş / çıxış qeydləri',
                  isEn ? 'Low stock alert threshold' : 'Minimum say xəbərdarlığı',
                  isEn ? 'Excel & PDF report exports' : 'Excel / PDF hesabat ixracı',
                ].map((f) => (
                  <div key={f} className="flex items-center gap-2 text-sm text-ink-soft">
                    <Check size={15} className="text-cyan-deep shrink-0 stroke-[2.5]" />
                    <span>{f}</span>
                  </div>
                ))}
              </div>

              <a
                href={`${WHATSAPP_BASE}?text=${encodeURIComponent(
                  isEn
                    ? 'Hello, I want to discuss a Warehouse Management System project.'
                    : 'Salam, Anbar İdarəetmə Sistemi tipli layihə haqqında danışmaq istərdim.'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-studio btn-studio-ink"
              >
                <MessageCircle size={18} />
                <span>{tPortfolio('order_btn')}</span>
              </a>
            </div>

            {/* Flattened Ledger Preview */}
            <div className="pt-6 lg:pt-0 lg:pl-10 lg:border-l-[1.5px] border-ink/20">
              <div className="flex items-center justify-between pb-3 border-b-[1.5px] border-ink mb-1">
                <span className="font-mono text-xs font-semibold text-ink">anbar-panel.local</span>
                <span className="text-xs font-bold text-cyan-deep">
                  {isEn ? 'Live demo' : 'Canlı nümunə'}
                </span>
              </div>
              <div className="divide-y divide-ink/15 font-mono text-xs sm:text-sm">
                <div className="py-4 flex justify-between items-center gap-3">
                  <span className="text-ink">Məhsul A (SKU-102)</span>
                  <span className="text-emerald-800 font-semibold bg-emerald-100 px-2.5 py-0.5 rounded-[3px]">
                    142 ədəd
                  </span>
                </div>
                <div className="py-4 flex justify-between items-center gap-3">
                  <span className="text-ink inline-flex items-center gap-1.5">
                    <AlertTriangle size={15} className="text-magenta-deep shrink-0" />
                    Məhsul B (SKU-205)
                  </span>
                  <span className="text-ink font-semibold bg-yellow px-2.5 py-0.5 rounded-[3px]">
                    3 ədəd · Kritik
                  </span>
                </div>
                <div className="py-4 flex justify-between items-center gap-3">
                  <span className="text-ink">Gündəlik çıxış: 34</span>
                  <span className="text-cyan-deep font-semibold">Tamamlandı</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mb-16">
          <div className="mb-8">
            <h2 className="font-display text-3xl font-extrabold text-ink mb-2">
              {isEn ? 'Custom Software Examples' : 'Xüsusi Proqram Nümunələri'}
            </h2>
            <p className="text-ink-soft text-sm sm:text-base">
              {isEn
                ? 'Sample concepts demonstrating our software development capabilities.'
                : 'Proqram təminatı imkanlarımızı nümayiş etdirən nümunə konseptlər.'}
            </p>
          </div>
          <PortfolioGrid locale={locale} initialFilter="software" hideFilter={true} />
        </div>

        <div className="bg-ink text-paper rounded-[6px] p-8 sm:p-12 text-center max-w-3xl mx-auto">
          <p className="text-slate-200 text-lg mb-6">{t('pricing_note')}</p>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-studio btn-studio-light"
          >
            <MessageCircle size={18} />
            <span>{t('cta')}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
