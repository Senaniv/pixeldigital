'use client';

import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { ArrowUpRight } from 'lucide-react';

export default function AboutSummary() {
  const t = useTranslations('about');

  return (
    <section className="mx-auto max-w-7xl px-5 lg:px-10 py-20 sm:py-24">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] items-start border-t-[1.5px] border-ink pt-12">
        <div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-ink tracking-[-0.03em] leading-[1.03]">
            {t('short_title')}
          </h2>
          <div className="flex gap-2 mt-6" aria-hidden="true">
            <span className="h-3 w-3 bg-magenta" />
            <span className="h-3 w-3 bg-yellow" />
            <span className="h-3 w-3 bg-cyan" />
          </div>
        </div>

        <div>
          <p className="font-display text-ink text-xl sm:text-2xl font-semibold leading-snug mb-4 max-w-[44ch]">
            {t('subtitle')}
          </p>
          <p className="text-ink-soft text-base leading-relaxed mb-8 max-w-[60ch]">
            {t('description')}
          </p>
          <Link href="/haqqimizda" className="btn-studio btn-studio-outline text-sm">
            <span>{t('read_more').replace(' →', '')}</span>
            <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
