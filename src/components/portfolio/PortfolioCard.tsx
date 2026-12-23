'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { ArrowUpRight } from 'lucide-react';
import type { PortfolioItem } from '@/data/types';
import PortfolioModal from './PortfolioModal';

interface PortfolioCardProps {
  item: PortfolioItem;
  locale: string;
}

export default function PortfolioCard({ item, locale }: PortfolioCardProps) {
  const t = useTranslations('portfolio');
  const [isOpen, setIsOpen] = useState(false);

  const title = locale === 'en' ? item.titleEn : item.titleAz;
  const isWeb = item.category === 'web';
  const categoryLabel = isWeb
    ? locale === 'en' ? 'Web Platform' : 'Veb platforma'
    : locale === 'en' ? 'Custom Software' : 'Xüsusi proqram';

  const headerTone = isWeb ? 'bg-cyan-deep text-white' : 'bg-ink text-paper';
  const accentStrip = isWeb ? 'bg-yellow' : 'bg-magenta';

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="px-frame px-frame-hover group text-left rounded-[6px] overflow-hidden flex flex-col w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-deep"
      >
        {/* Top Colorfield Preview Banner */}
        <div className={`relative w-full aspect-[16/10] ${headerTone} p-5 flex flex-col justify-between overflow-hidden`}>
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-bold uppercase tracking-wider bg-white/15 px-2.5 py-1 rounded-[3px]">
              {categoryLabel}
            </span>
            {item.isExample && (
              <span className="text-xs font-bold bg-yellow text-ink px-2.5 py-1 rounded-[3px]">
                {t('example_badge')}
              </span>
            )}
          </div>

          {/* Crisp UI Schematic Preview (flat, zero nested box border soup) */}
          <div className="space-y-2 my-auto pt-4">
            <div className="flex items-center gap-2 text-xs font-mono opacity-80">
              <span className={`h-2.5 w-2.5 ${accentStrip}`} aria-hidden="true" />
              <span className="truncate">{item.id}.pixel-digital.az</span>
            </div>
            <div className="h-2.5 w-4/5 bg-white/90 rounded-[2px]" />
            <div className="h-2 w-3/5 bg-white/40 rounded-[2px]" />
            <div className="pt-2 flex gap-1.5">
              <div className="h-5 w-14 bg-white/20 rounded-[2px]" />
              <div className="h-5 w-10 bg-white/20 rounded-[2px]" />
              <div className="h-5 w-12 bg-white/20 rounded-[2px]" />
            </div>
          </div>

          <div className="text-xs font-mono opacity-80 truncate">
            {item.technologies.slice(0, 3).join(' · ')}
          </div>
        </div>

        {/* Crisp Alabaster Meta Footer */}
        <div className="bg-paper p-5 flex items-center justify-between gap-3 w-full">
          <div className="min-w-0 flex-1">
            <h3 className="font-display text-ink truncate text-lg font-bold group-hover:text-magenta-deep transition-colors">
              {title}
            </h3>
            <p className="text-ink-muted mt-1 truncate text-xs font-medium">
              {item.isExample ? `${categoryLabel} · ${t('example_badge')}` : categoryLabel}
            </p>
          </div>

          <span className="flex h-10 w-10 shrink-0 items-center justify-center border-[1.5px] border-ink bg-canvas text-ink rounded-[4px] group-hover:bg-ink group-hover:text-paper transition-colors">
            <ArrowUpRight size={18} />
          </span>
        </div>
      </button>

      {isOpen && (
        <PortfolioModal
          item={item}
          locale={locale}
          onClose={() => setIsOpen(false)}
        />
      )}
    </>
  );
}
