'use client';

import {useState} from 'react';
import {ArrowDown, ArrowRight, Check, Package, Route, UserRound} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import {useTranslations} from 'next-intl';

const steps = [
  {
    key: 'create',
    image: 'Floodrop Parcel Booking Animation.gif', width: 553, height: 307,
  },
  {
    key: 'publish',
    image: 'Floodrop Parcel Journey Publishing Animation.gif', width: 553, height: 309,
  },
  {
    key: 'match',
    image: 'Animated Floodrop Parcel Journey.gif', width: 508, height: 328,
  },
  {
    key: 'pickup',
    image: 'Floodrop Parcel Pickup Journey.gif', width: 553, height: 309,
  },
  {
    key: 'travel',
    image: 'Animated Floodrop Parcel Journey (1).gif', width: 553, height: 309,
  },
  {
    key: 'receive',
    image: 'Floodrop Parcel Handover at Mumbai Central.gif', width: 553, height: 309,
  },
  {
    key: 'payout',
    image: 'Animated Floodrop Payout Journey.gif', width: 508, height: 337,
  },
] as const;

export function HowItWorksPage() {
  const [showAnimation, setShowAnimation] = useState(true);
  const t = useTranslations('HowItWorksPage');
  const people = [
    {key: 'sender', icon: Package, color: 'bg-amber-100 text-amber-900'},
    {key: 'traveller', icon: Route, color: 'bg-blue-100 text-blue-900'},
    {key: 'receiver', icon: UserRound, color: 'bg-emerald-100 text-emerald-900'},
  ] as const;

  return (
    <div className="bg-[#f8fafc]">
      <section className="px-5 pb-10 pt-10 sm:px-8 lg:pt-14">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-black uppercase tracking-[.2em] text-amber-700">{t('breadcrumb')}</p>
          <div className="mt-3 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div><h1 className="text-4xl font-black tracking-[-.055em] text-floodrop-navy sm:text-5xl">{t('title')}</h1><p className="mt-3 max-w-2xl text-base leading-7 text-slate-600">{t('subtitle')}</p></div>
            <Link href="/services" className="inline-flex items-center gap-2 self-start py-2 text-sm font-bold text-floodrop-navy lg:self-auto">{t('exploreService')} <ArrowRight size={16}/></Link>
          </div>

          <div className="mt-7 grid gap-3 rounded-2xl border border-slate-200 bg-white p-4 sm:grid-cols-[1fr_auto_1fr_auto_1fr] sm:items-center sm:p-6" aria-label={t('peopleLabel')}>
            {people.map((person, index) => (
              <div key={person.key} className="contents">
                {index > 0 && <><ArrowRight aria-hidden="true" className="hidden text-slate-300 sm:block" size={20}/><ArrowDown aria-hidden="true" className="ml-4 text-slate-300 sm:hidden" size={16}/></>}
                <div className="flex items-center gap-3"><span className={`grid size-11 shrink-0 place-items-center rounded-xl ${person.color}`}><person.icon size={21}/></span><div><p className="font-extrabold text-floodrop-navy">{t(`people.${person.key}.name`)}</p><p className="mt-0.5 text-xs leading-5 text-slate-500">{t(`people.${person.key}.text`)}</p></div></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 pb-14 sm:px-8" aria-labelledby="walkthrough-heading">
        <div className="mx-auto max-w-7xl">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div><h2 id="walkthrough-heading" className="text-2xl font-extrabold tracking-tight text-floodrop-navy">{t('walkthroughTitle')}</h2><p className="mt-1 text-sm leading-6 text-slate-500">{t('walkthroughDescription')}</p></div>
            <button type="button" className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-600 focus-visible:outline-2 focus-visible:outline-amber-600" onClick={() => setShowAnimation(value => !value)}>{showAnimation ? t('hideAnimations') : t('showAnimations')}</button>
          </div>

          <ol className="space-y-6">
            {steps.map((step, stepIndex) => (
              <li key={step.key} className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_12px_40px_rgba(16,33,58,0.04)]">
              <article aria-labelledby={`parcel-step-${stepIndex + 1}`} className="min-w-0 p-5 sm:p-7 lg:p-8">
                <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                  <p className="flex items-center gap-3 font-extrabold text-floodrop-navy"><span className="rounded-xl bg-floodrop-navy px-3 py-2 text-sm text-white">{t('stepNumber', {number: stepIndex + 1})}</span>{t(`steps.${step.key}.label`)}</p>
                  <span className="rounded-full bg-amber-50 px-3 py-1.5 text-xs font-extrabold text-amber-900">{t(`steps.${step.key}.role`)}</span>
                </div>
                <div className="grid gap-7 lg:grid-cols-2 lg:items-center lg:gap-10">
                  <div>
                    <div className="flex aspect-[553/337] items-center justify-center overflow-hidden rounded-2xl bg-slate-100">
                      {showAnimation ? <Image key={step.image} src={`/parcel_service/${step.image}`} alt={t(`steps.${step.key}.alt`)} width={step.width} height={step.height} unoptimized className="h-auto w-full" sizes="(min-width: 1280px) 588px, (min-width: 1024px) 45vw, 100vw"/> : <div className="p-8 text-center text-slate-500"><Package className="mx-auto mb-3" size={32}/><p className="text-sm font-semibold">{t('animationHidden')}</p><p className="mt-2 text-xs">{t('animationHiddenHint')}</p></div>}
                    </div>
                    <p className="mt-3 text-xs text-slate-500">{t('journeyIllustration')}</p>
                  </div>
                  <div>
                    <h3 id={`parcel-step-${stepIndex + 1}`} className="text-balance text-2xl font-extrabold leading-tight tracking-[-.035em] text-floodrop-navy sm:text-3xl">{t(`steps.${step.key}.title`)}</h3>
                    <p className="mt-3 text-sm leading-7 text-slate-600">{t(`steps.${step.key}.description`)}</p>
                    <ol className="mt-5 space-y-3">{[1, 2, 3].map(index => <li key={index} className="flex items-start gap-3 text-sm leading-6 text-slate-700"><span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-slate-100 text-[10px] font-bold text-slate-500">{index}</span>{t(`steps.${step.key}.action${index}`)}</li>)}</ol>
                    <div className="mt-6 flex items-start gap-2 rounded-xl bg-emerald-50 p-4 text-sm font-semibold leading-6 text-emerald-900"><Check className="mt-1 shrink-0" size={17}/>{t(`steps.${step.key}.result`)}</div>
                  </div>
                </div>

                <div className="mt-6 flex flex-col gap-5 border-t border-slate-100 pt-5 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-3"><Package size={20} className="text-amber-600"/><div><p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">{t('parcelLocation')}</p><p className="mt-1 text-sm font-bold text-floodrop-navy">{t(`steps.${step.key}.custody`)}</p></div></div>
                  {stepIndex < steps.length - 1 && <span className="flex items-center gap-2 text-xs font-semibold text-slate-500">{t('next', {label: t(`steps.${steps[stepIndex + 1].key}.label`)})}<ArrowDown size={15} aria-hidden="true"/></span>}
                </div>
              </article>
              </li>
            ))}
          </ol>
          <p className="mt-4 text-center text-xs leading-6 text-slate-500">{t('otpNote')}</p>
        </div>
      </section>

      <section className="border-t border-slate-200 bg-white px-5 py-10 sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 sm:flex-row sm:items-center"><div><h2 className="text-xl font-extrabold text-floodrop-navy">{t('readyTitle')}</h2><p className="mt-2 text-sm text-slate-500">{t('readyDescription')}</p></div><div className="flex flex-wrap gap-3"><Link href="/send-a-parcel" className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-floodrop-navy px-5 text-sm font-bold text-white">{t('sendParcel')} <ArrowRight size={16}/></Link><Link href="/carry-a-parcel" className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-slate-300 px-5 text-sm font-bold text-floodrop-navy">{t('carryParcel')} <ArrowRight size={16}/></Link></div></div>
      </section>
    </div>
  );
}
