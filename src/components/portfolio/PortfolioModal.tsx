'use client';

import { useEffect, useId } from 'react';
import { useTranslations } from 'next-intl';
import { X, Check, MessageCircle } from 'lucide-react';
import type { PortfolioItem } from '@/data/types';

interface PortfolioModalProps {
  item: PortfolioItem;
  locale: string;
  onClose: () => void;
}

export default function PortfolioModal({ item, locale, onClose }: PortfolioModalProps) {
  const t = useTranslations('portfolio');
  const tCommon = useTranslations('common');
  const titleId = useId();

  const title = locale === 'en' ? item.titleEn : item.titleAz;
  const description = locale === 'en' ? item.descriptionEn : item.descriptionAz;
  const features = locale === 'en' ? item.featuresEn : item.featuresAz;
  const categoryLabel =
    item.category === 'web'
      ? locale === 'en' ? 'Web Platform' : 'Veb platforma'
      : locale === 'en' ? 'Custom Software' : 'Xüsusi proqram təminatı';

  const whatsappMsg =
    locale === 'en'
      ? encodeURIComponent(`Hello, I would like to discuss ordering a project like "${item.titleEn}".`)
      : encodeURIComponent(`Salam, "${item.titleAz}" tipli layihə sifariş etmək və müzakirə etmək istərdim.`);

  const whatsappUrl = `https://wa.me/994558121400?text=${whatsappMsg}`;

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-ink/70 backdrop-blur-sm">
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="relative z-10 w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-canvas border-2 border-ink rounded-[6px] shadow-2xl p-6 sm:p-8 text-left"
      >
        <div className="flex items-start justify-between gap-4 pb-5 border-b-[1.5px] border-ink">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2.5">
              <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-1 bg-ink text-paper rounded-[3px]">
                {categoryLabel}
              </span>
              {item.isExample && (
                <span className="text-xs font-bold px-2.5 py-1 bg-yellow text-ink rounded-[3px]">
                  {t('example_badge')}
                </span>
              )}
            </div>
            <h2 id={titleId} className="font-display text-2xl sm:text-3xl font-extrabold text-ink leading-tight">
              {title}
            </h2>
            {item.isExample && (
              <p className="text-xs text-ink-muted mt-1.5">{tCommon('example_note')}</p>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={tCommon('close')}
            className="p-2 border-[1.5px] border-ink bg-paper text-ink rounded-[4px] hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-deep transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        <div className="py-5">
          <p className="text-ink-soft text-base leading-relaxed">{description}</p>
        </div>

        <div className="py-5 border-t border-ink/15">
          <h3 className="font-display text-sm font-bold text-ink uppercase tracking-wider mb-3">
            {t('features_title')}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {features.map((feature) => (
              <div key={feature} className="flex items-start gap-2.5">
                <Check size={16} className="text-cyan-deep mt-0.5 shrink-0 stroke-[2.5]" />
                <span className="text-sm text-ink-soft leading-snug">{feature}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="py-5 border-t border-ink/15">
          <h3 className="font-display text-sm font-bold text-ink uppercase tracking-wider mb-3">
            {t('tech_title')}
          </h3>
          <div className="flex flex-wrap gap-2">
            {item.technologies.map((tech) => (
              <span
                key={tech}
                className="text-xs font-mono font-medium px-3 py-1 bg-surface text-ink border border-ink/20 rounded-[4px]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="pt-6 border-t-[1.5px] border-ink flex flex-col sm:flex-row items-center justify-between gap-3">
          <button
            type="button"
            onClick={onClose}
            className="btn-studio btn-studio-outline w-full sm:w-auto text-sm py-3"
          >
            {tCommon('close')}
          </button>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-studio btn-studio-magenta w-full sm:w-auto text-sm py-3"
          >
            <MessageCircle size={18} />
            <span>{t('order_btn')}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
