'use client';

import { useTranslations, useLocale } from 'next-intl';
import { Link } from '@/i18n/navigation';
import Image from 'next/image';
import { MessageCircle, Phone, MapPin, ArrowUp, ArrowUpRight } from 'lucide-react';
import InstagramIcon from '@/components/ui/InstagramIcon';

const WHATSAPP = 'https://wa.me/994558121400';
const INSTAGRAM = 'https://instagram.com/pixel.digital.service';

export default function Footer() {
  const t = useTranslations('footer');
  const tNav = useTranslations('nav');
  const locale = useLocale();
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-ink text-paper border-t-[1.5px] border-ink mt-20">
      {/* Crisp brand pixel ribbon */}
      <div className="grid grid-cols-3 h-1.5" aria-hidden="true">
        <div className="bg-magenta" />
        <div className="bg-yellow" />
        <div className="bg-cyan" />
      </div>

      <div className="mx-auto max-w-7xl px-5 lg:px-10 py-14 sm:py-16">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.3fr]">
          {/* Col 1: Brand Plaque & Social */}
          <div>
            <Link
              href="/"
              className="inline-flex items-center bg-canvas px-4 py-2.5 rounded-[6px]"
              aria-label="Pixel Digital Service"
            >
              <Image
                src="/logo.png"
                alt="Pixel Digital Service"
                width={130}
                height={44}
                className="h-8 w-auto"
              />
            </Link>

            <p className="text-slate-300 mt-5 max-w-xs text-sm leading-relaxed">
              {locale === 'az'
                ? 'Bakıda kiçik və orta bizneslər üçün gündəlik təkrarlanan əl işlərini avtomatlaşdıran proqram təminatı komandası.'
                : 'A Baku software team automating repetitive daily operations for small and medium businesses.'}
            </p>

            <div className="mt-6 flex items-center gap-2.5">
              <a
                href={WHATSAPP}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="flex h-10 w-10 items-center justify-center border border-white/25 text-white rounded-[5px] hover:bg-emerald-700 hover:border-emerald-700 transition-colors"
              >
                <MessageCircle size={18} />
              </a>
              <a
                href={INSTAGRAM}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center border border-white/25 text-white rounded-[5px] hover:bg-magenta-deep hover:border-magenta-deep transition-colors"
              >
                <InstagramIcon size={18} />
              </a>
            </div>
          </div>

          {/* Col 2: Navigation */}
          <nav aria-labelledby="footer-nav-heading">
            <h3 id="footer-nav-heading" className="font-display text-white mb-4 text-base font-bold">
              {locale === 'az' ? 'Keçidlər' : 'Navigation'}
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/" className="text-slate-300 hover:text-yellow transition-colors">
                  {tNav('home')}
                </Link>
              </li>
              <li>
                <Link href="/xidmetler" className="text-slate-300 hover:text-yellow transition-colors">
                  {tNav('services')}
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="text-slate-300 hover:text-yellow transition-colors">
                  {tNav('portfolio')}
                </Link>
              </li>
              <li>
                <Link href="/haqqimizda" className="text-slate-300 hover:text-yellow transition-colors">
                  {tNav('about')}
                </Link>
              </li>
              <li>
                <Link href="/elaqe" className="text-slate-300 hover:text-yellow transition-colors">
                  {tNav('contact')}
                </Link>
              </li>
            </ul>
          </nav>

          {/* Col 3: Services */}
          <nav aria-labelledby="footer-services-heading">
            <h3 id="footer-services-heading" className="font-display text-white mb-4 text-base font-bold">
              {locale === 'az' ? 'Xidmətlər' : 'Services'}
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/xidmetler/xususi-proqram-teminati" className="text-slate-300 hover:text-yellow transition-colors">
                  {locale === 'az' ? 'Xüsusi proqram təminatı' : 'Custom software'}
                </Link>
              </li>
              <li>
                <Link href="/xidmetler/veb-platformalar" className="text-slate-300 hover:text-yellow transition-colors">
                  {locale === 'az' ? 'Veb platformalar' : 'Web platforms'}
                </Link>
              </li>
              <li>
                <Link href="/xidmetler/xususi-proqram-teminati" className="text-slate-300 hover:text-yellow transition-colors">
                  {locale === 'az' ? 'Anbar və stok uçotu' : 'Inventory tracking'}
                </Link>
              </li>
              <li>
                <Link href="/xidmetler/xususi-proqram-teminati" className="text-slate-300 hover:text-yellow transition-colors">
                  {locale === 'az' ? 'CRM və müştəri panelləri' : 'CRM & client portals'}
                </Link>
              </li>
            </ul>
          </nav>

          {/* Col 4: Contact */}
          <div>
            <h3 className="font-display text-white mb-4 text-base font-bold">
              {locale === 'az' ? 'Əlaqə' : 'Contact'}
            </h3>
            <ul className="text-slate-300 space-y-3 text-sm mb-6">
              <li className="flex items-center gap-2.5">
                <Phone size={16} className="shrink-0 text-yellow" />
                <a href="tel:+994558121400" className="hover:text-white transition-colors font-mono">
                  +994 55 812 14 00
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MapPin size={16} className="shrink-0 text-yellow" />
                <span>Bakı, Azərbaycan</span>
              </li>
            </ul>

            <a
              href={WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-studio btn-studio-light w-full text-sm py-3"
            >
              <span>{locale === 'az' ? 'Ödənişsiz təklif al' : 'Get a free proposal'}</span>
              <ArrowUpRight size={16} />
            </a>
          </div>
        </div>

        {/* Bottom strip */}
        <div className="border-t border-white/15 mt-12 pt-6 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <p className="text-slate-300 text-xs">
            © {year} Pixel Digital Service. {t('rights')}
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="text-slate-300 hover:text-yellow inline-flex items-center gap-1.5 text-xs font-semibold transition-colors"
          >
            <ArrowUp size={14} />
            <span>{locale === 'az' ? 'Yuxarı qayıt' : 'Back to top'}</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
