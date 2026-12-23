'use client';

import { useState } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  AlertTriangle,
  Package,
  ShoppingBag,
  Users,
  FileSpreadsheet,
  MessageCircle,
  Clock,
} from 'lucide-react';
import { Link } from '@/i18n/navigation';

const WHATSAPP =
  'https://wa.me/994558121400?text=Salam%2C%20layih%C9%99m%20haqq%C4%B1nda%20m%C9%99lumat%20almaq%20ist%C9%99yir%C9%99m.';

type ModuleKey = 'warehouse' | 'orders' | 'crm';

interface RowItem {
  label: string;
  manual: string;
  manualTag: string;
  auto: string;
  autoTag: string;
  tone: 'ok' | 'warn' | 'info';
}

export default function HeroSection() {
  const t = useTranslations('hero');
  const locale = useLocale();
  const isEn = locale === 'en';

  const [activeModule, setActiveModule] = useState<ModuleKey>('warehouse');
  const [automated, setAutomated] = useState(true);

  const modules: { key: ModuleKey; label: string; icon: typeof Package; accent: string }[] = [
    { key: 'warehouse', label: isEn ? 'Warehouse' : 'Anbar', icon: Package, accent: 'bg-cyan-deep' },
    { key: 'orders', label: isEn ? 'Orders' : 'Sifariş', icon: ShoppingBag, accent: 'bg-magenta-deep' },
    { key: 'crm', label: 'CRM', icon: Users, accent: 'bg-ink' },
  ];

  const data: Record<ModuleKey, { caption: string; manualSummary: string; autoSummary: string; rows: RowItem[] }> = {
    warehouse: {
      caption: isEn ? 'Example inventory workflow' : 'Nümunə anbar uçotu',
      manualSummary: isEn ? '3 mismatched rows · 2h lost daily' : '3 uyğunsuzluq · gündə 2 saat itki',
      autoSummary: isEn ? 'Live sync · instant low-stock alert' : 'Canlı sinxron · anlıq xəbərdarlıq',
      rows: [
        {
          label: 'SKU-104 · Qutu A',
          manual: 'Excel v4_son.xlsx (?)',
          manualTag: isEn ? 'Unclear' : 'Qeyri-dəqiq',
          auto: '142',
          autoTag: isEn ? 'In stock' : 'Mövcud',
          tone: 'ok',
        },
        {
          label: 'SKU-209 · Detal B',
          manual: isEn ? 'Notebook page 14' : 'Dəftər səh. 14',
          manualTag: isEn ? 'Missed' : 'Gecikib',
          auto: '3',
          autoTag: isEn ? 'Low stock' : 'Kritik',
          tone: 'warn',
        },
        {
          label: 'SKU-312 · Paket C',
          manual: isEn ? 'Counted by phone' : 'Telefonla soruşulub',
          manualTag: isEn ? 'Pending' : 'Gözləyir',
          auto: '68',
          autoTag: isEn ? 'Synced' : 'Yeniləndi',
          tone: 'info',
        },
      ],
    },
    orders: {
      caption: isEn ? 'Example order pipeline' : 'Nümunə sifariş axını',
      manualSummary: isEn ? 'Lost inside WhatsApp threads' : 'Mesajlar arasında itən sifarişlər',
      autoSummary: isEn ? 'One clean queue with live status' : 'Vahid paneldə canlı statuslar',
      rows: [
        {
          label: '#ORD-882',
          manual: isEn ? 'Buried in DM chat' : 'DM mesajında qalıb',
          manualTag: isEn ? 'No status' : 'Statussuz',
          auto: isEn ? 'Packed' : 'Hazırdır',
          autoTag: isEn ? 'Courier' : 'Kuryerdə',
          tone: 'ok',
        },
        {
          label: '#ORD-883',
          manual: isEn ? 'Payment screenshot' : 'Ödəniş skrinşotu',
          manualTag: isEn ? 'Unchecked' : 'Yoxlanmayıb',
          auto: isEn ? 'Paid' : 'Ödənilib',
          autoTag: isEn ? 'In queue' : 'Növbədə',
          tone: 'info',
        },
        {
          label: '#ORD-884',
          manual: isEn ? 'Wrong address typo' : 'Səhv ünvan qeydi',
          manualTag: isEn ? 'Delayed' : 'Gecikir',
          auto: isEn ? 'Verified' : 'Təsdiqləndi',
          autoTag: isEn ? 'Dispatched' : 'Yoldadır',
          tone: 'ok',
        },
      ],
    },
    crm: {
      caption: isEn ? 'Example client follow-up' : 'Nümunə müştəri izlənməsi',
      manualSummary: isEn ? 'Forgotten callbacks & scattered notes' : 'Unudulan zənglər və dağınıq qeydlər',
      autoSummary: isEn ? 'History & reminders in one view' : 'Tarixçə və xatırlatmalar bir yerdə',
      rows: [
        {
          label: isEn ? 'Client #1 · Supply' : 'Müştəri #1 · Təchizat',
          manual: isEn ? 'Call back tomorrow?' : 'Sabah yığaq?',
          manualTag: isEn ? 'Forgotten' : 'Unudulub',
          auto: '14:30',
          autoTag: isEn ? 'Reminder' : 'Xatırlatma',
          tone: 'warn',
        },
        {
          label: isEn ? 'Client #2 · Retail' : 'Müştəri #2 · Pərakəndə',
          manual: isEn ? 'Separate CSV file' : 'Ayrı CSV faylı',
          manualTag: isEn ? 'Duplicate' : 'Təkrar',
          auto: isEn ? 'Active' : 'Aktiv',
          autoTag: isEn ? 'Repeat' : 'Daimi',
          tone: 'ok',
        },
        {
          label: isEn ? 'Client #3 · B2B' : 'Müştəri #3 · B2B',
          manual: isEn ? 'Note on desk paper' : 'Masada kağız qeyd',
          manualTag: isEn ? 'Risk' : 'İtə bilər',
          auto: isEn ? 'Proposal' : 'Təklif',
          autoTag: isEn ? 'Sent' : 'Göndərilib',
          tone: 'info',
        },
      ],
    },
  };

  const current = data[activeModule];

  return (
    <section className="relative bg-canvas border-b-[1.5px] border-ink overflow-hidden">
      <div className="mx-auto max-w-7xl px-5 lg:px-10 py-12 sm:py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14 items-center">
          {/* Left: Monumental Typography & Primary CTA */}
          <div>
            {/* Subtle brand pixel accent mark (not a pill eyebrow) */}
            <div className="flex items-center gap-2 mb-6" aria-hidden="true">
              <span className="h-3 w-3 bg-magenta" />
              <span className="h-3 w-3 bg-yellow" />
              <span className="h-3 w-3 bg-cyan" />
            </div>

            <h1 className="font-display text-ink text-[2.4rem] sm:text-[3.25rem] lg:text-[4rem] font-extrabold leading-[0.98] tracking-[-0.035em] max-w-[14ch]">
              {isEn
                ? 'Manual work slows you down. We build the system.'
                : 'Təkrarlanan əl işlərini sistemə çeviririk.'}
            </h1>

            <p className="text-ink-soft mt-6 text-base sm:text-lg leading-relaxed max-w-[46ch]">
              {t('subtitle')}
            </p>

            {/* Primary & Secondary Actions */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href={WHATSAPP}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-studio btn-studio-ink text-base py-3.5 px-6"
              >
                <MessageCircle size={18} />
                <span>{t('cta_primary')}</span>
                <ArrowUpRight size={17} />
              </a>

              <Link href="/portfolio" className="btn-studio btn-studio-outline text-base py-3.5 px-5">
                <span>{t('cta_secondary')}</span>
                <ArrowRight size={17} />
              </Link>
            </div>

            {/* Quiet Trust Line */}
            <div className="mt-8 pt-6 border-t border-ink/15 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-ink-muted font-medium">
              <span className="inline-flex items-center gap-2">
                <Check size={16} className="text-cyan-deep stroke-[2.5]" />
                {isEn ? 'Reply within 24 hours' : '24 saat ərzində cavab'}
              </span>
              <span className="inline-flex items-center gap-2">
                <Check size={16} className="text-magenta-deep stroke-[2.5]" />
                {isEn ? 'No obligation proposal' : 'Öhdəliksiz ilkin təklif'}
              </span>
            </div>
          </div>

          {/* Right: Interactive Before / After Live System Simulator */}
          <div className="px-frame rounded-[6px] overflow-hidden shadow-[0_20px_45px_-28px_rgba(20,32,59,0.35)]">
            {/* Simulator Header Bar */}
            <div className="bg-ink text-paper px-4 sm:px-5 py-3.5 flex flex-wrap items-center justify-between gap-3 border-b-[1.5px] border-ink">
              <div className="flex items-center gap-1" role="tablist" aria-label={isEn ? 'Workflow demo' : 'İş prosesi nümunəsi'}>
                {modules.map(({ key, label, icon: Icon }) => {
                  const selected = activeModule === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setActiveModule(key)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-[4px] transition-colors ${
                        selected
                          ? 'bg-paper text-ink'
                          : 'text-slate-300 hover:text-white hover:bg-white/10'
                      }`}
                    >
                      <Icon size={13} />
                      <span>{label}</span>
                    </button>
                  );
                })}
              </div>

              <span className="text-xs font-mono text-slate-300">
                {isEn ? 'Demo preview' : 'Canlı nümunə'}
              </span>
            </div>

            {/* Interactive Mode Toggle */}
            <div className="bg-surface px-4 sm:px-5 py-3 flex flex-wrap items-center justify-between gap-2.5 border-b-[1.5px] border-ink">
              <span className="text-xs font-semibold text-ink-soft">
                {current.caption}
              </span>

              <div
                className="inline-flex border-[1.5px] border-ink bg-paper p-0.5 rounded-[4px]"
                role="group"
                aria-label={isEn ? 'Before or after switch' : 'Əvvəl və sonra seçimi'}
              >
                <button
                  type="button"
                  aria-pressed={!automated}
                  onClick={() => setAutomated(false)}
                  className={`px-2.5 py-1 text-xs font-bold rounded-[3px] transition-colors ${
                    !automated ? 'bg-ink text-paper' : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  {isEn ? 'Manual' : 'Əl ilə'}
                </button>
                <button
                  type="button"
                  aria-pressed={automated}
                  onClick={() => setAutomated(true)}
                  className={`px-2.5 py-1 text-xs font-bold rounded-[3px] transition-colors ${
                    automated ? 'bg-cyan-deep text-white' : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  {isEn ? 'With Pixel' : 'Pixel ilə'}
                </button>
              </div>
            </div>

            {/* Dynamic Rows Area */}
            <div className={`p-4 sm:p-5 transition-colors duration-300 ${automated ? 'bg-paper' : 'bg-[#F3EFE4]'}`}>
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${activeModule}-${automated}`}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  className="divide-y divide-ink/15"
                >
                  {current.rows.map((row) => (
                    <div
                      key={row.label}
                      className="py-3.5 first:pt-1 last:pb-1 flex items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <p className="font-semibold text-sm text-ink truncate">
                          {row.label}
                        </p>
                        <p className={`text-xs mt-0.5 truncate inline-flex items-center gap-1.5 ${
                          automated ? 'font-mono text-ink-soft' : 'text-ink-muted line-through'
                        }`}>
                          {!automated && <FileSpreadsheet size={12} className="shrink-0" />}
                          <span>{automated ? row.auto : row.manual}</span>
                        </p>
                      </div>

                      {automated ? (
                        <span
                          className={`shrink-0 inline-flex items-center gap-1 px-2.5 py-1 text-xs font-bold rounded-[4px] ${
                            row.tone === 'ok'
                              ? 'bg-emerald-100 text-emerald-900'
                              : row.tone === 'warn'
                              ? 'bg-yellow text-ink'
                              : 'bg-sky-100 text-sky-900'
                          }`}
                        >
                          {row.tone === 'warn' ? <AlertTriangle size={12} /> : <Check size={12} />}
                          {row.autoTag}
                        </span>
                      ) : (
                        <span className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1 text-xs font-bold rounded-[4px] bg-rose-100 text-rose-900">
                          <Clock size={12} />
                          {row.manualTag}
                        </span>
                      )}
                    </div>
                  ))}
                </motion.div>
              </AnimatePresence>

              {/* Status Footer */}
              <div className={`mt-4 pt-3.5 border-t border-ink/15 flex items-center justify-between text-xs font-semibold ${
                automated ? 'text-cyan-deep' : 'text-magenta-deep'
              }`}>
                <span>{automated ? current.autoSummary : current.manualSummary}</span>
                <span className="font-mono text-ink-muted">
                  {automated ? (isEn ? 'Auto' : 'Avtomatik') : (isEn ? 'Manual' : 'Əl işi')}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
