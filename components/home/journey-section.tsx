'use client';

import {ArrowRight, Package, Plane, TrainFront} from 'lucide-react';
import {useTranslations} from 'next-intl';

const routeOptions = [
  {icon: Package, mode: 'Courier', time: '3–7 days', highlighted: false},
  {icon: TrainFront, mode: 'Train', time: '~16 hr', highlighted: true},
  {icon: Plane, mode: 'Flight', time: '~2.5 hr', highlighted: true},
] as const;

export function JourneySection() {
  const t = useTranslations('Journey');
  return (
    <section aria-labelledby="journey-example-heading" className="relative overflow-hidden bg-floodrop-amber px-5 py-12 sm:px-8 lg:py-16">
      <div aria-hidden="true" className="pointer-events-none absolute -right-28 -top-40 size-96 rounded-full border-[3rem] border-white/10" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-[.9fr_1.1fr] lg:gap-16">
        <div>
          <p className="text-xs font-black uppercase tracking-[.2em] text-[#795600]">Floodrop Parcel</p>
          <h2 id="journey-example-heading" className="mt-3 max-w-xl text-balance text-3xl font-black leading-tight tracking-[-.045em] text-floodrop-navy sm:text-4xl lg:text-5xl">{t('title')}</h2>
          <p className="mt-4 max-w-md text-base font-medium leading-7 text-floodrop-navy/80">{t('description')}</p>
        </div>
        <div>
          <div className="rounded-[1.5rem] bg-floodrop-navy px-4 py-6 text-white shadow-xl shadow-floodrop-navy/10 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider sm:text-sm">Delhi <ArrowRight size={15} aria-hidden="true" /> Mumbai</p>
              <p className="text-[10px] font-bold uppercase tracking-[.14em] text-slate-400">{t('routeExample')}</p>
            </div>
            <div className="mt-6 grid grid-cols-3 divide-x divide-white/15">
              {routeOptions.map(option => (
                <div key={option.mode} className="flex flex-col items-center px-2 text-center sm:px-4">
                  <option.icon aria-hidden="true" className={option.highlighted ? 'text-floodrop-amber' : 'text-slate-400'} size={26} strokeWidth={1.7} />
                  <p className={`mt-3 text-[9px] font-extrabold uppercase tracking-wider sm:text-[10px] ${option.highlighted ? 'text-floodrop-amber' : 'text-slate-400'}`}>{t(option.highlighted ? 'withUs' : 'withOthers')}</p>
                  <p className="mt-1 text-xs font-medium text-slate-300 sm:text-sm">{t(option.mode.toLowerCase() as 'courier' | 'train' | 'flight')}</p>
                  <p className={`mt-1 text-base font-black sm:text-xl ${option.highlighted ? 'text-floodrop-amber' : 'text-white'}`}>{option.time}</p>
                </div>
              ))}
            </div>
          </div>
          <p className="mt-3 text-xs leading-5 text-floodrop-navy/75">{t('note')}</p>
        </div>
      </div>
    </section>
  );
}
