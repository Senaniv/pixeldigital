'use client';

import { useState } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { Link, usePathname, useRouter } from '@/i18n/navigation';
import Image from 'next/image';
import { Menu, X, ArrowUpRight, MessageCircle } from 'lucide-react';

const WHATSAPP = 'https://wa.me/994558121400';

export default function Header() {
  const t = useTranslations('nav');
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);

  const changeLocale = (nextLocale: 'az' | 'en') => {
    if (nextLocale === locale) return;
    router.replace(pathname, { locale: nextLocale });
  };

  const navLinks = [
    { href: '/', label: t('home') },
    { href: '/xidmetler', label: t('services') },
    { href: '/portfolio', label: t('portfolio') },
    { href: '/haqqimizda', label: t('about') },
    { href: '/elaqe', label: t('contact') },
  ];

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-50 bg-canvas/95 backdrop-blur-md border-b-[1.5px] border-ink">
      <div className="mx-auto flex h-[74px] max-w-7xl items-center justify-between gap-4 px-5 lg:px-10">
        {/* Official Pixel. Wordmark — pops cleanly on daylight alabaster */}
        <Link href="/" className="shrink-0 flex items-center py-1" aria-label="Pixel Digital Service">
          <Image
            src="/logo.png"
            alt="Pixel Digital Service"
            width={136}
            height={46}
            className="h-9 sm:h-10 w-auto"
            priority
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Naviqasiya">
          {navLinks.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative px-3.5 py-2 text-[15px] font-medium transition-colors ${
                  active ? 'text-ink font-semibold' : 'text-ink-muted hover:text-ink'
                }`}
              >
                {link.label}
                {active && (
                  <span
                    className="absolute inset-x-3.5 -bottom-[19px] h-[3px] bg-magenta"
                    aria-hidden="true"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          {/* Language Switcher */}
          <div
            className="flex items-center border-[1.5px] border-ink bg-paper p-0.5 rounded-[5px]"
            role="group"
            aria-label={locale === 'az' ? 'Dil seçimi' : 'Language selector'}
          >
            <button
              type="button"
              aria-pressed={locale === 'az'}
              onClick={() => changeLocale('az')}
              className={`min-h-[34px] min-w-[36px] px-2.5 text-xs font-bold tracking-wide transition-colors rounded-[3px] ${
                locale === 'az'
                  ? 'bg-ink text-paper'
                  : 'text-ink-muted hover:text-ink'
              }`}
            >
              AZ
            </button>
            <button
              type="button"
              aria-pressed={locale === 'en'}
              onClick={() => changeLocale('en')}
              className={`min-h-[34px] min-w-[36px] px-2.5 text-xs font-bold tracking-wide transition-colors rounded-[3px] ${
                locale === 'en'
                  ? 'bg-ink text-paper'
                  : 'text-ink-muted hover:text-ink'
              }`}
            >
              EN
            </button>
          </div>

          {/* Primary WhatsApp CTA */}
          <a
            href={WHATSAPP}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-studio btn-studio-ink hidden md:inline-flex py-2.5 px-4 text-sm"
          >
            <span>{locale === 'az' ? 'WhatsApp ilə yaz' : 'Chat on WhatsApp'}</span>
            <ArrowUpRight size={16} />
          </a>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-expanded={menuOpen}
            aria-label={locale === 'az' ? 'Menyu' : 'Menu'}
            className="flex h-10 w-10 items-center justify-center border-[1.5px] border-ink bg-paper text-ink rounded-[5px] lg:hidden hover:bg-surface transition-colors"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="lg:hidden border-t-[1.5px] border-ink bg-canvas px-5 py-6">
          <nav className="flex flex-col divide-y divide-ink/15">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className={`py-3.5 text-lg font-display font-semibold flex items-center justify-between ${
                  isActive(link.href) ? 'text-magenta-deep' : 'text-ink'
                }`}
              >
                <span>{link.label}</span>
                <ArrowUpRight size={18} className="opacity-50" />
              </Link>
            ))}
          </nav>

          <a
            href={WHATSAPP}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuOpen(false)}
            className="btn-studio btn-studio-ink w-full mt-5 py-3.5"
          >
            <MessageCircle size={18} />
            <span>{locale === 'az' ? 'WhatsApp ilə təklif al' : 'Get a quote on WhatsApp'}</span>
          </a>
        </div>
      )}
    </header>
  );
}
