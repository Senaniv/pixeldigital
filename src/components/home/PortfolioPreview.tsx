'use client';

import { useLocale } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { portfolioItems } from '@/data/portfolio';
import PortfolioCard from '@/components/portfolio/PortfolioCard';
import { ArrowUpRight } from 'lucide-react';

export default function PortfolioPreview() {
  const locale = useLocale();
  const isEn = locale === 'en';
  const featured = portfolioItems.slice(0, 3);

  return (
    <section className="mx-auto max-w-7xl px-5 lg:px-10 py-20 sm:py-24">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between mb-12">
        <div className="max-w-2xl">
          <h2 className="font-display text-ink text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-[-0.03em]">
            {isEn ? 'Selected examples' : 'Nümunə işlərimiz'}
          </h2>
          <p className="text-ink-soft mt-3 text-base sm:text-lg leading-relaxed max-w-[52ch]">
            {isEn
              ? 'Concept web platforms and business systems showing how we structure real workflows.'
              : 'Biznes proseslərini sadələşdirən platforma və proqram konseptlərimiz.'}
          </p>
        </div>
        <Link href="/portfolio" className="btn-studio btn-studio-outline shrink-0 text-sm">
          <span>{isEn ? 'View portfolio' : 'Hamısına bax'}</span>
          <ArrowUpRight size={16} />
        </Link>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {featured.map((item) => (
          <PortfolioCard key={item.id} item={item} locale={locale} />
        ))}
      </div>
    </section>
  );
}
