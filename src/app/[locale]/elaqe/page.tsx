import { getTranslations } from 'next-intl/server';
import { MessageCircle, Clock, ArrowUpRight } from 'lucide-react';
import InstagramIcon from '@/components/ui/InstagramIcon';
import ContactForm from '@/components/ui/ContactForm';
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
      ? 'Contact | Pixel Digital Service'
      : 'Əlaqə | Pixel Digital Service',
    description: isEn
      ? 'Get in touch with Pixel Digital Service. Direct WhatsApp consultation and project requests.'
      : 'Pixel Digital Service ilə əlaqə saxlayın. Birbaşa WhatsApp məsləhəti və layihə müraciəti.',
  };
}

const WHATSAPP = 'https://wa.me/994558121400';
const INSTAGRAM = 'https://instagram.com/pixel.digital.service';

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const isEn = locale === 'en';
  const t = await getTranslations('contact');

  return (
    <div className="py-14 sm:py-20 bg-canvas min-h-screen">
      <div className="max-w-7xl mx-auto px-5 lg:px-10">
        <div className="max-w-3xl mb-14 pb-8 border-b-[1.5px] border-ink">
          <div className="flex gap-2 mb-5" aria-hidden="true">
            <span className="h-3 w-3 bg-magenta" />
            <span className="h-3 w-3 bg-yellow" />
            <span className="h-3 w-3 bg-cyan" />
          </div>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold text-ink mb-4 tracking-[-0.03em] leading-[1.02]">
            {t('title')}
          </h1>
          <p className="text-ink-soft text-lg leading-relaxed">{t('subtitle')}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Direct Channels */}
          <div className="space-y-5">
            <h2 className="font-display text-2xl font-extrabold text-ink">
              {isEn ? 'Direct Communication' : 'Birbaşa Əlaqə'}
            </h2>
            <p className="text-ink-soft text-base leading-relaxed max-w-[46ch]">
              {isEn
                ? 'We reply within 24 hours. The fastest way to reach us is directly via WhatsApp.'
                : 'Bütün müraciətlərə 24 saat ərzində cavab veririk. Ən sürətli əlaqə yolu WhatsApp-dır.'}
            </p>

            <a
              href={WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              className="group p-6 rounded-[6px] border-[1.5px] border-ink flex items-center justify-between gap-4 bg-emerald-700 text-white hover:bg-emerald-800 transition-colors"
            >
              <div className="flex items-center gap-4">
                <MessageCircle size={28} className="shrink-0" />
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-emerald-100">
                    {isEn ? 'WhatsApp (Fastest)' : 'WhatsApp (Ən sürətli)'}
                  </div>
                  <div className="font-display font-extrabold text-xl font-mono">+994 55 812 14 00</div>
                </div>
              </div>
              <ArrowUpRight size={22} className="shrink-0" />
            </a>

            <a
              href={INSTAGRAM}
              target="_blank"
              rel="noopener noreferrer"
              className="px-frame px-frame-hover group p-6 rounded-[6px] flex items-center justify-between gap-4 bg-paper text-ink"
            >
              <div className="flex items-center gap-4">
                <InstagramIcon size={26} className="text-magenta-deep shrink-0" />
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-magenta-deep">
                    Instagram
                  </div>
                  <div className="font-display font-extrabold text-xl">@pixel.digital.service</div>
                </div>
              </div>
              <ArrowUpRight size={22} className="shrink-0 text-ink-muted group-hover:text-ink" />
            </a>

            <div className="p-5 bg-surface border-[1.5px] border-ink/20 rounded-[6px] flex items-start gap-3">
              <Clock size={20} className="text-cyan-deep mt-0.5 shrink-0" />
              <div className="text-sm text-ink-soft leading-relaxed">
                <strong className="text-ink block mb-1">
                  {isEn ? 'Quick 24-Hour Feedback' : '24 Saat Ərzində Geri Dönüş'}
                </strong>
                {isEn
                  ? 'We review your workflow and prepare an initial solution breakdown with zero obligation.'
                  : 'Tələblərinizi analiz edir və heç bir öhdəlik olmadan ilkin həll təklifimizi hazırlayırıq.'}
              </div>
            </div>
          </div>

          {/* Form Card */}
          <div className="bg-paper border-[1.5px] border-ink rounded-[6px] p-7 sm:p-10">
            <h3 className="font-display text-2xl font-bold text-ink mb-2">
              {isEn ? 'Send a Message' : 'Forma ilə Müraciət'}
            </h3>
            <p className="text-ink-muted text-sm mb-6">
              {isEn
                ? 'Fill in the details below and WhatsApp will open with your pre-filled inquiry.'
                : 'Məlumatları daxil edin, müraciətiniz avtomatik WhatsApp mesajına çevriləcək.'}
            </p>
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  );
}
