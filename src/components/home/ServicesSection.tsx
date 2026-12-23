'use client';

import { useTranslations, useLocale } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { ArrowUpRight, Code2, Monitor, Bot, Smartphone, Palette } from 'lucide-react';

export default function ServicesSection() {
  const t = useTranslations('services');
  const locale = useLocale();
  const isEn = locale === 'en';

  return (
    <section className="bg-ink text-paper border-b-[1.5px] border-ink py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-10">
        {/* Header */}
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between mb-12">
          <div className="max-w-2xl">
            <h2 className="font-display text-white text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-[-0.03em] leading-[1.02]">
              {isEn ? 'What we build' : 'Nə qururuq'}
            </h2>
            <p className="text-slate-300 mt-4 text-base sm:text-lg leading-relaxed max-w-[54ch]">
              {isEn
                ? 'Focused software and web platforms that turn messy daily operations into reliable systems.'
                : 'Gündəlik əl ilə görülən işləri səliqəli və sürətli sistemlərə çevirən fərdi həllər.'}
            </p>
          </div>
          <Link href="/xidmetler" className="btn-studio btn-studio-light shrink-0 text-sm">
            <span>{isEn ? 'All services' : 'Bütün xidmətlər'}</span>
            <ArrowUpRight size={16} />
          </Link>
        </div>

        {/* Glazier-Inspired Asymmetric Colorfield Grid */}
        <div className="grid gap-4 lg:grid-cols-12">
          {/* Primary 1: Custom Software — Vivid Cyan Field */}
          <Link
            href="/xidmetler/xususi-proqram-teminati"
            className="group lg:col-span-7 bg-cyan-deep text-white p-8 sm:p-10 rounded-[6px] flex flex-col justify-between min-h-[290px] transition-transform duration-200 hover:-translate-y-1"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <Code2 size={24} className="shrink-0" />
                <h3 className="font-display text-2xl sm:text-3xl font-extrabold tracking-[-0.02em]">
                  {t('items.software.title')}
                </h3>
              </div>
              <span className="shrink-0 text-xs font-bold uppercase tracking-wider bg-white/15 px-3 py-1 rounded-[4px]">
                {t('items.software.badge')}
              </span>
            </div>

            <div className="mt-8 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
              <p className="text-white/95 text-base leading-relaxed max-w-[46ch]">
                {t('items.software.description')}
              </p>
              <span className="inline-flex items-center gap-1.5 font-bold text-sm shrink-0 group-hover:translate-x-1 transition-transform">
                {isEn ? 'Explore' : 'Ətraflı'}
                <ArrowUpRight size={18} />
              </span>
            </div>
          </Link>

          {/* Primary 2: Web Platforms — Bold Brand Yellow Field */}
          <Link
            href="/xidmetler/veb-platformalar"
            className="group lg:col-span-5 bg-yellow text-ink p-8 sm:p-10 rounded-[6px] flex flex-col justify-between min-h-[290px] transition-transform duration-200 hover:-translate-y-1"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <Monitor size={24} className="shrink-0" />
                <h3 className="font-display text-2xl sm:text-3xl font-extrabold tracking-[-0.02em]">
                  {t('items.web.title')}
                </h3>
              </div>
            </div>

            <div className="mt-8 space-y-5">
              <p className="text-ink/90 text-base leading-relaxed">
                {t('items.web.description')}
              </p>
              <span className="inline-flex items-center gap-1.5 font-bold text-sm group-hover:translate-x-1 transition-transform">
                {isEn ? 'Explore' : 'Ətraflı'}
                <ArrowUpRight size={18} />
              </span>
            </div>
          </Link>

          {/* Secondary Strip: 3 growing capabilities on crisp daylight paper panes */}
          {[
            { icon: Bot, title: t('items.ai.title'), desc: t('items.ai.description') },
            { icon: Smartphone, title: t('items.mobile.title'), desc: t('items.mobile.description') },
            { icon: Palette, title: t('items.design.title'), desc: t('items.design.description') },
          ].map(({ icon: Icon, title, desc }) => (
            <Link
              key={title}
              href="/xidmetler"
              className="group lg:col-span-4 bg-canvas text-ink p-6 sm:p-7 rounded-[6px] flex flex-col justify-between transition-colors hover:bg-surface"
            >
              <div className="flex items-center justify-between gap-3 mb-3">
                <div className="flex items-center gap-2.5">
                  <Icon size={20} className="text-magenta-deep shrink-0" />
                  <h3 className="font-display text-lg font-bold">{title}</h3>
                </div>
                <ArrowUpRight size={17} className="text-ink-muted group-hover:text-ink transition-colors shrink-0" />
              </div>
              <p className="text-ink-muted text-sm leading-relaxed">{desc}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
