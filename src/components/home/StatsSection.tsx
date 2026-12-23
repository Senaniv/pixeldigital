'use client';

import { useLocale } from 'next-intl';

export default function StatsSection() {
  const locale = useLocale();
  const isEn = locale === 'en';

  const stats = [
    {
      value: '24',
      unit: 'h',
      label: isEn ? 'Response & proposal' : 'Cavab və ilkin təklif',
      accent: 'bg-magenta',
    },
    {
      value: '100',
      unit: '%',
      label: isEn ? 'Built around your workflow' : 'Şablonsuz fərdi həll',
      accent: 'bg-yellow',
    },
    {
      value: 'AZ/EN',
      unit: '',
      label: isEn ? 'Bilingual ready systems' : 'İkidilli hazır interfeys',
      accent: 'bg-cyan',
    },
    {
      value: '∞',
      unit: '',
      label: isEn ? 'Support after delivery' : 'Təhvildən sonra dəstək',
      accent: 'bg-ink',
    },
  ];

  return (
    <section className="bg-paper border-b-[1.5px] border-ink">
      <div className="mx-auto max-w-7xl grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 divide-x divide-ink/15">
        {stats.map((stat) => (
          <div key={stat.label} className="px-5 py-7 sm:px-8 sm:py-9 flex flex-col justify-between gap-3">
            <div className="flex items-center justify-between">
              <p className="font-display text-ink text-3xl sm:text-4xl font-extrabold leading-none tracking-[-0.03em] tabular-nums">
                {stat.value}
                {stat.unit && <span className="text-magenta-deep">{stat.unit}</span>}
              </p>
              <span className={`h-3 w-3 shrink-0 ${stat.accent}`} aria-hidden="true" />
            </div>
            <p className="text-ink-muted text-xs sm:text-sm font-medium leading-snug">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
