import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { Target, Users, ShieldCheck, HeartHandshake, Clock, Sparkles, MessageCircle, ArrowRight } from 'lucide-react';
import type { Metadata } from 'next';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isEn = locale === 'en';
  return {
    title: isEn
      ? 'About Us | Pixel Digital Service'
      : 'Haqqımızda | Pixel Digital Service',
    description: isEn
      ? 'Learn about Pixel Digital Service, our values, approach, and how we automate repetitive tasks.'
      : 'Pixel Digital Service haqqında, dəyərlərimiz, yanaşmamız və təkrarlanan işləri necə avtomatlaşdırdığımız haqqında.',
  };
}

const WHATSAPP_BASE = 'https://wa.me/994558121400';

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const isEn = locale === 'en';
  const t = await getTranslations('about');
  const tContact = await getTranslations('contact');

  const values = t.raw('values') as { title: string; description: string }[];
  const valueIcons = [Target, ShieldCheck, Sparkles, HeartHandshake];
  const barColors = ['bg-magenta', 'bg-yellow', 'bg-cyan', 'bg-ink'];

  return (
    <div className="py-14 sm:py-20 bg-canvas min-h-screen">
      <div className="max-w-7xl mx-auto px-5 lg:px-10">
        {/* Header */}
        <div className="max-w-4xl mb-16 pb-10 border-b-[1.5px] border-ink">
          <div className="flex gap-2 mb-5" aria-hidden="true">
            <span className="h-3 w-3 bg-magenta" />
            <span className="h-3 w-3 bg-yellow" />
            <span className="h-3 w-3 bg-cyan" />
          </div>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold text-ink mb-6 leading-[1.02] tracking-[-0.03em]">
            {t('subtitle')}
          </h1>
          <p className="text-ink-soft text-lg leading-relaxed max-w-[60ch]">
            {t('description')}
          </p>
        </div>

        {/* Story */}
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] items-start mb-20">
          <h2 className="font-display text-3xl font-extrabold text-ink">
            {isEn ? 'Our Mission & Story' : 'Missiyamız və Hekayəmiz'}
          </h2>
          <div>
            <p className="text-ink-soft leading-relaxed text-lg mb-8 max-w-[60ch]">
              {t('story')}
            </p>
            <div className="inline-flex items-center gap-3 px-4 py-3 bg-yellow text-ink font-semibold text-sm border-[1.5px] border-ink rounded-[4px]">
              <Clock size={18} className="shrink-0" />
              <span>{t('response_time')}</span>
            </div>
          </div>
        </div>

        {/* Values Grid */}
        <div className="mb-20">
          <h2 className="font-display text-3xl font-extrabold text-ink mb-10">
            {isEn ? 'Our Core Values' : 'Əsas Dəyərlərimiz'}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((val, idx) => {
              const Icon = valueIcons[idx] || Sparkles;
              return (
                <div key={val.title} className="pt-6 border-t-[3px] border-ink relative">
                  <span
                    className={`absolute -top-[3px] left-0 h-[3px] w-14 ${barColors[idx % barColors.length]}`}
                    aria-hidden="true"
                  />
                  <div className="flex items-center gap-2.5 mb-2.5">
                    <Icon size={18} className="text-ink shrink-0" />
                    <h3 className="font-display text-lg font-bold text-ink">{val.title}</h3>
                  </div>
                  <p className="text-ink-soft text-sm leading-relaxed">{val.description}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Team CTA Band */}
        <div className="bg-ink text-paper rounded-[6px] p-8 sm:p-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-xl">
            <div className="flex items-center gap-3 mb-3">
              <Users size={24} className="text-yellow shrink-0" />
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold">
                {isEn ? 'Agile & Dedicated Team' : 'Çevik və İxtisaslaşmış Komanda'}
              </h2>
            </div>
            <p className="text-slate-300 text-base leading-relaxed">
              {t('team_placeholder')}
            </p>
          </div>

          <div className="flex flex-wrap gap-3 shrink-0">
            <a
              href={`${WHATSAPP_BASE}?text=${encodeURIComponent(
                isEn
                  ? 'Hello, I want to discuss a project with Pixel Digital Service.'
                  : 'Salam, Pixel Digital Service ilə layihə müzakirə etmək istərdim.'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-studio btn-studio-light"
            >
              <MessageCircle size={18} />
              <span>{tContact('whatsapp_btn')}</span>
            </a>
            <Link
              href="/elaqe"
              className="btn-studio border-[1.5px] border-white/40 text-white hover:bg-white/10"
            >
              <span>{tContact('discuss_btn')}</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
