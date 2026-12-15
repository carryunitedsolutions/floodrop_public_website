'use client';

import {useTranslations} from 'next-intl';
import {TransportModeCards} from '@/components/parcel/transport-mode-cards';

export function TransportModesSection() {
  const t = useTranslations('Modes');

  return (
    <section aria-labelledby="transport-modes-heading" className="bg-[#fff9e9] px-5 py-12 sm:px-8 lg:py-16">
      <div className="mx-auto max-w-7xl">
        <p className="text-xs font-black uppercase tracking-[.18em] text-amber-800">{t('eyebrow')}</p>
        <h2 id="transport-modes-heading" className="mt-3 max-w-3xl text-balance text-3xl font-black tracking-tight text-floodrop-navy sm:text-4xl">{t('title')}</h2>
        <p className="mb-8 mt-3 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">{t('description')}</p>
        <TransportModeCards />
        <p className="mt-5 text-xs leading-5 text-slate-500">{t('note')}</p>
      </div>
    </section>
  );
}
