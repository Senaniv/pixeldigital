'use client';

import { useTranslations } from 'next-intl';

export default function HowWeWorkSection() {
  const t = useTranslations('how_we_work');
  const steps = t.raw('steps') as { number: string; title: string; description: string }[];

  return (
    <section className="bg-surface border-y-[1.5px] border-ink py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] items-start">
          {/* Left Sticky Title */}
          <div className="lg:sticky lg:top-28">
            <h2 className="font-display text-ink text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-[-0.03em] leading-[1.03]">
              {t('title')}
            </h2>
            <p className="text-ink-soft mt-4 text-base sm:text-lg leading-relaxed max-w-[36ch]">
              {t('subtitle')}
            </p>
          </div>

          {/* Right Ruled Process Rows */}
          <div className="divide-y-[1.5px] divide-ink border-y-[1.5px] border-ink bg-canvas">
            {steps.map((step, i) => (
              <div
                key={step.title}
                className="p-6 sm:p-8 flex flex-col sm:flex-row sm:items-baseline gap-3 sm:gap-8"
              >
                <span className="font-display font-extrabold text-sm text-magenta-deep shrink-0 w-10">
                  {i + 1}/5
                </span>
                <div>
                  <h3 className="font-display text-ink font-bold text-xl sm:text-2xl mb-2">
                    {step.title}
                  </h3>
                  <p className="text-ink-soft text-sm sm:text-base leading-relaxed max-w-[56ch]">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
