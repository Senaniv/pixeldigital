import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { Smartphone, Search, Zap, Shield, Check, MessageCircle, ArrowLeft } from 'lucide-react';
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
      ? 'Web Platforms | Pixel Digital Service'
      : 'Veb Platformalar | Pixel Digital Service',
    description: isEn
      ? 'Custom web platforms, admin panels, customer portals, and SaaS solutions in Baku.'
      : 'Fərdi veb platformalar, admin panellər, müştəri portalları və SaaS həlləri, Bakı.',
  };
}

const WHATSAPP_BASE = 'https://wa.me/994558121400';

export default async function WebPlatformsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations('service_pages.web');
  const tCommon = await getTranslations('common');

  const whatsappUrl = `${WHATSAPP_BASE}?text=${encodeURIComponent(
    locale === 'en'
      ? 'Hello, I would like to discuss building a Web Platform.'
      : 'Salam, Veb Platforma hazırlanması layihəsini müzakirə etmək istərdim.'
  )}`;

  const includes = t.raw('includes') as string[];
  const features = t.raw('features') as { title: string; description: string }[];
  const featureIcons = [Smartphone, Search, Zap, Shield];

  return (
    <div className="py-12 sm:py-16 bg-canvas min-h-screen">
      <div className="max-w-7xl mx-auto px-5 lg:px-10">
        <Link href="/xidmetler" className="btn-studio btn-studio-outline text-xs py-2 px-4 mb-10">
          <ArrowLeft size={14} />
          <span>{tCommon('back')}</span>
        </Link>

        {/* Bold Yellow Hero Banner */}
        <div className="bg-yellow text-ink border-[1.5px] border-ink rounded-[6px] p-8 sm:p-12 lg:p-14 mb-14">
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold mb-5 leading-[1.02] tracking-[-0.03em] max-w-[16ch]">
            {t('title')}
          </h1>
          <p className="text-ink/90 text-base sm:text-xl leading-relaxed mb-8 max-w-[52ch]">
            {t('hero')}
          </p>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-studio btn-studio-ink"
          >
            <MessageCircle size={18} />
            <span>{t('cta')}</span>
          </a>
        </div>

        {/* Includes & Features */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-20">
          <div className="bg-paper border-[1.5px] border-ink rounded-[6px] p-7 sm:p-9">
            <h2 className="font-display text-2xl font-extrabold text-ink mb-6">
              {t('includes_title')}
            </h2>
            <ul className="space-y-3.5">
              {includes.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <Check size={17} className="text-cyan-deep mt-0.5 shrink-0 stroke-[2.5]" />
                  <span className="text-ink-soft text-base">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-paper border-[1.5px] border-ink rounded-[6px] p-7 sm:p-9">
            <h2 className="font-display text-2xl font-extrabold text-ink mb-6">
              {t('features_title')}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {features.map((feat, idx) => {
                const Icon = featureIcons[idx] || Zap;
                return (
                  <div key={feat.title}>
                    <div className="flex items-center gap-2.5 mb-2">
                      <Icon size={18} className="text-magenta-deep shrink-0" />
                      <h3 className="font-display text-ink font-bold text-base">{feat.title}</h3>
                    </div>
                    <p className="text-ink-muted text-sm leading-relaxed">{feat.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mb-16">
          <div className="mb-8">
            <h2 className="font-display text-3xl font-extrabold text-ink mb-2">
              {locale === 'en' ? 'Example Web Platform Projects' : 'Veb Platforma Nümunələri'}
            </h2>
            <p className="text-ink-soft text-sm sm:text-base">
              {locale === 'en'
                ? 'Sample concepts demonstrating our platform capabilities.'
                : 'Platforma imkanlarımızı nümayiş etdirən nümunə konseptlər.'}
            </p>
          </div>

          <PortfolioGrid locale={locale} initialFilter="web" hideFilter={true} />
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
