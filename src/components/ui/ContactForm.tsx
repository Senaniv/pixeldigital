'use client';

import { useId, useState } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { Send } from 'lucide-react';

export default function ContactForm() {
  const t = useTranslations('contact');
  const locale = useLocale();
  const formId = useId();
  const [formData, setFormData] = useState({ name: '', contact: '', type: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = encodeURIComponent(
      `Ad: ${formData.name}\nƏlaqə: ${formData.contact}\nNövü: ${formData.type}\nMesaj: ${formData.message}`
    );
    window.open(`https://wa.me/994558121400?text=${msg}`, '_blank');
  };

  const inputClass =
    'w-full bg-paper border-[1.5px] border-ink/25 rounded-[5px] px-4 py-3 text-ink placeholder-ink-muted focus:outline-none focus:border-ink focus:ring-2 focus:ring-yellow transition-colors text-sm';

  return (
    <form onSubmit={handleSubmit} className="w-full space-y-4 text-left">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor={`${formId}-name`} className="block text-xs font-semibold text-ink mb-1.5">
            {t('form_name')}
          </label>
          <input
            id={`${formId}-name`}
            type="text"
            placeholder={t('form_name')}
            required
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor={`${formId}-contact`} className="block text-xs font-semibold text-ink mb-1.5">
            {t('form_contact')}
          </label>
          <input
            id={`${formId}-contact`}
            type="text"
            placeholder="+994 55 ..."
            required
            value={formData.contact}
            onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
            className={inputClass}
          />
        </div>
      </div>

      <div>
        <label htmlFor={`${formId}-type`} className="block text-xs font-semibold text-ink mb-1.5">
          {t('form_type')}
        </label>
        <select
          id={`${formId}-type`}
          value={formData.type}
          onChange={(e) => setFormData({ ...formData, type: e.target.value })}
          className={`${inputClass} cursor-pointer`}
        >
          <option value="" disabled>
            {t('form_type')}
          </option>
          <option value="software">{t('form_type_software')}</option>
          <option value="web">{t('form_type_web')}</option>
          <option value="other">{t('form_type_other')}</option>
        </select>
      </div>

      <div>
        <label htmlFor={`${formId}-message`} className="block text-xs font-semibold text-ink mb-1.5">
          {t('form_message')}
        </label>
        <textarea
          id={`${formId}-message`}
          placeholder={t('form_message_placeholder')}
          required
          rows={4}
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          className={`${inputClass} resize-none min-h-[116px]`}
        />
      </div>

      <button type="submit" className="btn-studio btn-studio-ink w-full py-3.5">
        <Send size={16} />
        <span>{t('form_submit')}</span>
      </button>

      <p className="text-ink-muted text-xs text-center">
        {locale === 'az'
          ? 'WhatsApp üzərindən birbaşa yönləndirilir · 24 saat ərzində cavab'
          : 'Opens directly in WhatsApp · Response within 24 hours'}
      </p>
    </form>
  );
}
