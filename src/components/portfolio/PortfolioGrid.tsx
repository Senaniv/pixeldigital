'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { portfolioItems } from '@/data/portfolio';
import PortfolioCard from './PortfolioCard';

interface PortfolioGridProps {
  locale: string;
  initialFilter?: 'all' | 'web' | 'software';
  hideFilter?: boolean;
}

export default function PortfolioGrid({
  locale,
  initialFilter = 'all',
  hideFilter = false,
}: PortfolioGridProps) {
  const t = useTranslations('portfolio');
  const [filter, setFilter] = useState<'all' | 'web' | 'software'>(initialFilter);

  const filteredItems = portfolioItems.filter((item) => {
    if (filter === 'all') return true;
    return item.category === filter;
  });

  const tabs: { key: 'all' | 'web' | 'software'; label: string }[] = [
    { key: 'all', label: t('filter_all') },
    { key: 'web', label: t('filter_web') },
    { key: 'software', label: t('filter_software') },
  ];

  return (
    <div>
      {!hideFilter && (
        <div className="flex flex-wrap gap-2 mb-10">
          {tabs.map((tab) => {
            const active = filter === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(tab.key)}
                className={`px-5 py-2.5 text-sm font-bold border-[1.5px] border-ink rounded-[5px] transition-colors ${
                  active
                    ? 'bg-ink text-paper'
                    : 'bg-paper text-ink hover:bg-surface'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredItems.map((item) => (
          <PortfolioCard key={item.id} item={item} locale={locale} />
        ))}
      </div>
    </div>
  );
}
