'use client';

import {ArrowRight, BadgeCheck, ChevronDown, ScanFace} from 'lucide-react';
import Link from 'next/link';
import {useTranslations} from 'next-intl';

const faqKeys = ['verification', 'parcel', 'handovers', 'earning'] as const;

export function FaqSection() {
  const t = useTranslations('HomeFaq');

  return (
    <section id="faqs" className="bg-floodrop-canvas px-5 py-12 sm:px-8 lg:py-16">
      <div className="mx-auto max-w-4xl">
        <h2 className="text-3xl font-black tracking-[-.04em] text-floodrop-navy">{t('title')}</h2>
        <div className="mt-6 space-y-3">
          {faqKeys.map((faqKey, index) => <details key={faqKey} open={index === 0} className="group rounded-2xl border border-slate-200 bg-white">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-2xl p-5 font-bold text-floodrop-navy focus-visible:outline-2 focus-visible:outline-amber-600 [&::-webkit-details-marker]:hidden">{t(`items.${faqKey}.question`)}<ChevronDown aria-hidden="true" size={18} className="shrink-0 transition group-open:rotate-180"/></summary>
            <div className="px-5 pb-5">
              {index === 0 && <div className="mb-3 flex flex-wrap gap-2">
                <span className="inline-flex items-center gap-2 rounded-lg bg-emerald-50 px-3 py-2 text-xs font-bold text-emerald-800"><BadgeCheck size={16} aria-hidden="true"/>{t('aadhaarBadge')}</span>
                <span className="inline-flex items-center gap-2 rounded-lg bg-blue-50 px-3 py-2 text-xs font-bold text-blue-800"><ScanFace size={16} aria-hidden="true"/>{t('selfieBadge')}</span>
              </div>}
              <p className="text-sm leading-6 text-slate-600">{t(`items.${faqKey}.answer`)}</p>
            </div>
          </details>)}
        </div>
        <Link className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-floodrop-navy underline decoration-floodrop-amber underline-offset-4" href="/faqs">{t('seeAll')} <ArrowRight aria-hidden="true" size={16} /></Link>
      </div>
    </section>
  );
}
