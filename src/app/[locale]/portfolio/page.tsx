import { getTranslations } from 'next-intl/server';
import PortfolioGrid from '@/components/portfolio/PortfolioGrid';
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
      ? 'Portfolio | Pixel Digital Service'
      : 'Portfolio | Pixel Digital Service',
    description: isEn
      ? 'Browse our web platform and custom software example concepts.'
      : 'Veb platformalar və xüsusi proqram təminatı üzrə konsept nümunələrimiz.',
  };
}

export default async function PortfolioPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations('portfolio');

  return (
    <div className="py-14 sm:py-20 bg-canvas min-h-screen">
      <div className="max-w-7xl mx-auto px-5 lg:px-10">
        <div className="max-w-3xl mb-12 pb-8 border-b-[1.5px] border-ink">
          <div className="flex gap-2 mb-5" aria-hidden="true">
            <span className="h-3 w-3 bg-magenta" />
            <span className="h-3 w-3 bg-yellow" />
            <span className="h-3 w-3 bg-cyan" />
          </div>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold text-ink mb-4 tracking-[-0.03em] leading-[1.02]">
            {t('subtitle')}
          </h1>
          <p className="text-ink-soft text-base sm:text-lg leading-relaxed max-w-[54ch]">
            {locale === 'en'
              ? 'Concept architectures and system examples showing how we turn manual tasks into clear software.'
              : 'Biznes ehtiyaclarına uyğun hazırladığımız sistem nümunələri və konsept layihələr.'}
          </p>
        </div>

        <h2 className="sr-only">
          {locale === 'en' ? 'Project list' : 'Layihələr siyahısı'}
        </h2>
        <PortfolioGrid locale={locale} initialFilter="all" />
      </div>
    </div>
  );
}
