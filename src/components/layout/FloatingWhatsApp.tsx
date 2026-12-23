'use client';

import { MessageCircle } from 'lucide-react';
import { useLocale } from 'next-intl';

const WHATSAPP = 'https://wa.me/994558121400';

export default function FloatingWhatsApp() {
  const locale = useLocale();

  return (
    <a
      href={WHATSAPP}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={locale === 'az' ? 'WhatsApp ilə əlaqə' : 'Chat on WhatsApp'}
      className="fixed right-3.5 bottom-3.5 z-50 flex h-12 w-12 items-center justify-center rounded-[8px] border-[1.5px] border-ink bg-emerald-700 hover:bg-ink text-white shadow-lg shadow-ink/25 transition-colors duration-200 sm:right-6 sm:bottom-6 sm:h-14 sm:w-14 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-deep focus-visible:ring-offset-2"
    >
      <MessageCircle size={24} />
    </a>
  );
}
