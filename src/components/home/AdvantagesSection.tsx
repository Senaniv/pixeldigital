'use client';

import { useTranslations } from 'next-intl';
import { Settings, Zap, HeadphonesIcon } from 'lucide-react';

const icons = [Settings, Zap, HeadphonesIcon];

export default function AdvantagesSection() {
  const t = useTranslations('advantages');
  const items = t.raw('items') as { title: string; description: string }[];

  return (
    <section className="mx-auto mt-20 sm:mt-24 max-w-6xl px-5 lg:px-8">
      <div className="max-w-2xl mb-10">
        <h2 className="text-white text-2xl sm:text-[2rem] font-bold">
          {t('title')}
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {items.map((item, i) => {
          const Icon = icons[i];
          return (
            <div
              key={i}
              className="card card-hover p-6 sm:p-8 rounded-[24px] flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <Icon size={20} className="text-blue-400 shrink-0" />
                  <h3 className="text-white font-semibold text-lg">{item.title}</h3>
                </div>
                <p className="text-slate-400 text-sm leading-relaxed">{item.description}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
