import type { Metadata } from 'next';
import { Bricolage_Grotesque, Golos_Text, JetBrains_Mono } from 'next/font/google';
import { NextIntlClientProvider, hasLocale } from 'next-intl';
import { notFound } from 'next/navigation';
import { routing } from '@/i18n/routing';
import { getMessages } from 'next-intl/server';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import FloatingWhatsApp from '@/components/layout/FloatingWhatsApp';
import '../globals.css';

const bricolage = Bricolage_Grotesque({
  subsets: ['latin', 'latin-ext'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-bricolage',
});

const golos = Golos_Text({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-golos',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500', '600'],
  variable: '--font-jetbrains',
});

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isEn = locale === 'en';
  return {
    title: isEn
      ? 'Pixel Digital Service | Automated Business Solutions'
      : 'Pixel Digital Service | Avtomatik Biznes Həlləri',
    description: isEn
      ? 'We build automated solutions for the repetitive tasks that wear you down. Web platforms and custom software in Baku.'
      : 'Gündəlik təkrarlanan işlərə avtomatik həllər hazırlayırıq. Veb platformalar və xüsusi proqram təminatı, Bakı.',
    keywords: isEn
      ? ['web platform development baku', 'custom software baku', 'warehouse management software', 'business automation']
      : ['veb platforma hazırlanması bakı', 'xüsusi proqram təminatı', 'anbar idarəetmə proqramı', 'biznes avtomatlaşdırma'],
    openGraph: {
      siteName: 'Pixel Digital Service',
      type: 'website',
    },
  };
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  const messages = await getMessages();

  return (
    <html
      lang={locale}
      className={`${bricolage.variable} ${golos.variable} ${jetbrainsMono.variable}`}
    >
      <body className="antialiased bg-canvas text-ink font-sans">
        <NextIntlClientProvider messages={messages}>
          <Header />
          <main>{children}</main>
          <Footer />
          <FloatingWhatsApp />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
