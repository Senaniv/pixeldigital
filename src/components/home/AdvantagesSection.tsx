'use client';

import { useTranslations } from 'next-intl';

export default function AdvantagesSection() {
  const t = useTranslations('advantages');
  const items = t.raw('items') as { title: string; description: string }[];
  const bars = ['bg-magenta', 'bg-yellow', 'bg-cyan'];

  return (
    <section className="mx-auto max-w-7xl px-5 lg:px-10 py-20 sm:py-24">
      <div className="max-w-2xl mb-12">
        <h2 className="font-display text-ink text-3xl sm:text-4xl font-extrabold tracking-[-0.03em]">
          {t('title')}
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
        {items.map((item, i) => (
          <div key={item.title} className="pt-6 border-t-[3px] border-ink relative">
            <span
              className={`absolute -top-[3px] left-0 h-[3px] w-16 ${bars[i % bars.length]}`}
              aria-hidden="true"
            />
            <h3 className="font-display text-ink font-bold text-xl sm:text-2xl mb-3">
              {item.title}
            </h3>
            <p className="text-ink-soft text-base leading-relaxed">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
