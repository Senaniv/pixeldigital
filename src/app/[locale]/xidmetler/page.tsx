import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { ArrowUpRight, Code2, Monitor, Bot, Smartphone, Palette, Check } from 'lucide-react';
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
      ? 'Services | Pixel Digital Service'
      : 'Xidmətlər | Pixel Digital Service',
    description: isEn
      ? 'Custom software, web platforms, business automation and digital systems in Baku.'
      : 'Xüsusi proqram təminatı, veb platformalar, biznes avtomatlaşdırması və rəqəmsal həllər, Bakı.',
  };
}

export default async function ServicesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const isEn = locale === 'en';
  const t = await getTranslations('services');

  const otherServices = [
    { key: 'ai', icon: Bot },
    { key: 'mobile', icon: Smartphone },
    { key: 'design', icon: Palette },
  ];

  return (
    <div className="py-14 sm:py-20 bg-canvas min-h-screen">
      <div className="max-w-7xl mx-auto px-5 lg:px-10">
        <div className="max-w-3xl mb-14 pb-8 border-b-[1.5px] border-ink">
          <div className="flex gap-2 mb-5" aria-hidden="true">
            <span className="h-3 w-3 bg-magenta" />
            <span className="h-3 w-3 bg-yellow" />
            <span className="h-3 w-3 bg-cyan" />
          </div>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold text-ink mb-4 tracking-[-0.03em] leading-[1.02]">
            {t('subtitle')}
          </h1>
          <p className="text-ink-soft text-base sm:text-lg leading-relaxed max-w-[54ch]">
            {isEn
              ? 'We build tailored software and digital platforms designed to replace manual, repetitive workflows.'
              : 'Gündəlik əl ilə görülən işləri avtomatlaşdırmaq və biznes proseslərinizi sadələşdirmək üçün fərdi həllər hazırlayırıq.'}
          </p>
        </div>

        {/* 2 Primary Focus Services — Bold Colorfield Blocks */}
        <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-ink mb-6">
          {t('main_title')}
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-20">
          {/* Custom Software — Cyan */}
          <div className="bg-cyan-deep text-white border-[1.5px] border-ink rounded-[6px] p-8 sm:p-10 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                <div className="flex items-center gap-3">
                  <Code2 size={24} className="shrink-0" />
                  <h3 className="font-display text-2xl sm:text-3xl font-extrabold">
                    {t('items.software.title')}
                  </h3>
                </div>
                <span className="text-xs font-bold uppercase tracking-wider bg-white/15 px-3 py-1 rounded-[3px] shrink-0">
                  {t('items.software.badge')}
                </span>
              </div>
              <p className="text-white/95 text-base leading-relaxed mb-7">
                {t('items.software.description')}
              </p>

              <ul className="space-y-3 mb-9 text-sm">
                {[
                  isEn ? 'Warehouse & stock management panels' : 'Anbar və stok idarəetmə sistemləri',
                  isEn ? 'Order and sales tracking software' : 'Sifariş və satış qeydiyyat proqramları',
                  isEn ? 'Custom CRM and client management' : 'Müştəri idarəetməsi (CRM) panelləri',
                  isEn ? 'Analytics & automated reporting' : 'Hesabat və analitika dashboard-ları',
                ].map((line) => (
                  <li key={line} className="flex items-center gap-2.5">
                    <Check size={16} className="shrink-0 stroke-[2.5]" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Link
              href="/xidmetler/xususi-proqram-teminati"
              className="btn-studio btn-studio-light w-full justify-between"
            >
              <span>{isEn ? 'Explore Custom Software' : 'Xüsusi Proqram Həllərinə Bax'}</span>
              <ArrowUpRight size={18} />
            </Link>
          </div>

          {/* Web Platforms — Yellow */}
          <div className="bg-yellow text-ink border-[1.5px] border-ink rounded-[6px] p-8 sm:p-10 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-4 mb-5">
                <div className="flex items-center gap-3">
                  <Monitor size={24} className="shrink-0" />
                  <h3 className="font-display text-2xl sm:text-3xl font-extrabold">
                    {t('items.web.title')}
                  </h3>
                </div>
                <span className="text-xs font-bold uppercase tracking-wider bg-ink text-paper px-3 py-1 rounded-[3px] shrink-0">
                  {t('items.web.badge')}
                </span>
              </div>
              <p className="text-ink/90 text-base leading-relaxed mb-7">
                {t('items.web.description')}
              </p>

              <ul className="space-y-3 mb-9 text-sm">
                {[
                  isEn ? 'Custom admin panels & dashboards' : 'Fərdi admin panellər və dashboard-lar',
                  isEn ? 'Customer and client portals' : 'Müştəri portalları və şəxsi kabinetlər',
                  isEn ? 'E-commerce & corporate platforms' : 'Korporativ saytlar və e-ticarət platformaları',
                  isEn ? 'Scalable SaaS web applications' : 'SaaS tipli çoxistifadəçili məhsullar',
                ].map((line) => (
                  <li key={line} className="flex items-center gap-2.5">
                    <Check size={16} className="shrink-0 stroke-[2.5]" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Link
              href="/xidmetler/veb-platformalar"
              className="btn-studio btn-studio-ink w-full justify-between"
            >
              <span>{isEn ? 'Explore Web Platforms' : 'Veb Platforma Həllərinə Bax'}</span>
              <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>

        {/* 3 Growing Directions */}
        <div className="flex flex-wrap items-center gap-3 mb-6">
          <h2 className="font-display text-2xl font-extrabold text-ink">{t('growing_title')}</h2>
          <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-1 bg-magenta-deep text-white rounded-[3px]">
            {t('growing_badge')}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {otherServices.map(({ key, icon: Icon }) => (
            <div
              key={key}
              className="bg-paper border-[1.5px] border-ink rounded-[6px] p-7 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-2.5 mb-3">
                  <Icon size={20} className="text-magenta-deep shrink-0" />
                  <h3 className="font-display text-xl font-bold text-ink">
                    {t(`items.${key}.title`)}
                  </h3>
                </div>
                <p className="text-ink-soft text-sm leading-relaxed mb-5">
                  {t(`items.${key}.description`)}
                </p>
              </div>
              <div className="pt-3 border-t border-ink/15 text-xs font-medium text-ink-muted">
                {isEn ? 'Growing capability' : 'Genişlənməkdə olan sahə'}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
