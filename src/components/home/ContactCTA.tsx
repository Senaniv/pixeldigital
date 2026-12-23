'use client';

import { useTranslations, useLocale } from 'next-intl';
import { MessageCircle, ArrowUpRight } from 'lucide-react';
import InstagramIcon from '@/components/ui/InstagramIcon';
import ContactForm from '@/components/ui/ContactForm';

const WHATSAPP = 'https://wa.me/994558121400';
const INSTAGRAM = 'https://instagram.com/pixel.digital.service';

export default function ContactCTA() {
  const t = useTranslations('contact');
  const locale = useLocale();
  const isEn = locale === 'en';

  return (
    <section className="mx-auto max-w-7xl px-5 lg:px-10 pt-8 pb-8">
      <div className="px-frame rounded-[6px] overflow-hidden grid lg:grid-cols-2">
        {/* Left: Bold Magenta-Deep / Ink Statement Anchor */}
        <div className="bg-ink text-paper p-8 sm:p-12 lg:p-14 flex flex-col justify-between gap-10">
          <div>
            <div className="flex gap-2 mb-6" aria-hidden="true">
              <span className="h-3 w-3 bg-magenta" />
              <span className="h-3 w-3 bg-yellow" />
              <span className="h-3 w-3 bg-cyan" />
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-[-0.03em] leading-[1.02]">
              {isEn ? 'Have a task to automate?' : 'Layihəniz var?'}
            </h2>
            <p className="mt-5 text-slate-200 text-base sm:text-lg leading-relaxed max-w-[42ch]">
              {isEn
                ? 'Describe your workflow in a few lines. We reply within one business day with a clear proposal.'
                : 'Hansı iş sizi yorur? Bir neçə cümlə ilə yazın, bir iş günü ərzində həll təklifi hazırlayaq.'}
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-studio btn-studio-light text-sm"
            >
              <MessageCircle size={18} />
              <span>{t('whatsapp_btn')}</span>
              <ArrowUpRight size={16} />
            </a>
            <a
              href={INSTAGRAM}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-studio border-[1.5px] border-white/40 text-white hover:bg-white/10 text-sm"
            >
              <InstagramIcon size={17} />
              <span>{t('instagram_btn')}</span>
            </a>
          </div>
        </div>

        {/* Right: Crisp Daylight Form */}
        <div className="bg-paper p-8 sm:p-12 lg:p-14">
          <h3 className="font-display text-xl sm:text-2xl font-bold text-ink mb-2">
            {isEn ? 'Send a quick note' : 'Qısa müraciət formu'}
          </h3>
          <p className="text-ink-muted text-sm mb-6">
            {isEn
              ? 'Submits directly as a pre-filled WhatsApp message.'
              : 'Məlumatlarınız birbaşa hazır WhatsApp mesajına çevriləcək.'}
          </p>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
