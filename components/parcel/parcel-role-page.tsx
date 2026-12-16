'use client';

import {ArrowDown, ArrowRight, BadgeCheck, Check, ChevronDown, WalletCards} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import {useTranslations} from 'next-intl';
import {useSiteLocale} from '@/components/layout/language-provider';
import {parcelRoleContent, senderContentHi, travellerContentHi} from './parcel-role-content';
import {TransportModeCards} from './transport-mode-cards';

export function ParcelRolePage({role}: {role: keyof typeof parcelRoleContent}) {
  const sender = role === 'sender';
  const {locale} = useSiteLocale();
  const t = useTranslations('ParcelRole');
  const content = locale === 'hi'
    ? (sender ? senderContentHi : travellerContentHi)
    : parcelRoleContent[role];
  const DetailIcon = sender ? BadgeCheck : WalletCards;
  const stepId = sender ? 'how-it-works' : 'how-carrying-works';

  return (
    <main className="text-floodrop-navy">
      <section className="overflow-hidden border-b border-amber-100 bg-[#fff9e9] px-5 py-10 sm:px-8 lg:py-14">
        <div className="mx-auto grid max-w-7xl items-center gap-6 lg:grid-cols-[1.1fr_1fr] lg:gap-12">
          <div>
            <p className="text-xs font-black uppercase tracking-[.18em] text-amber-800">Floodrop Parcel · {content.label}</p>
            <h1 className="mt-4 max-w-2xl text-balance text-4xl font-black leading-[1.08] tracking-[-.045em] sm:text-5xl lg:text-6xl">
              {content.title}<span className="mt-2 block text-[#966000]">{content.accent}</span>
            </h1>
            <p className="mt-5 max-w-lg text-lg font-medium leading-8 text-slate-600">{content.description}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a className="inline-flex min-h-12 items-center justify-center gap-3 rounded-xl bg-floodrop-navy px-6 py-3 text-sm font-bold text-white transition hover:bg-floodrop-navy-soft focus-visible:outline-2 focus-visible:outline-offset-4" href={`#${stepId}`}>
                {sender ? t('howToSend') : t('howToCarry')}<ArrowDown aria-hidden="true" size={17} />
              </a>
              <Link className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-floodrop-amber px-6 py-3 text-sm font-black text-floodrop-navy transition hover:bg-amber-400 focus-visible:outline-2 focus-visible:outline-offset-4" href="/get-started">
                {t('getStarted')}<ArrowRight aria-hidden="true" size={17} />
              </Link>
            </div>
            <div className="mt-5 flex w-fit max-w-full items-center gap-3 rounded-2xl border border-amber-200 bg-white px-4 py-3 shadow-sm">
              <Image src="/aadhar_logo.png" alt="Aadhaar" width={62} height={40} className="h-10 w-auto shrink-0 object-contain" />
              <div>
                <p className="text-sm font-black text-floodrop-navy">{sender ? t('verifiedTravellerId') : t('easyAadhaarVerification')}</p>
                <p className="mt-0.5 text-xs font-medium text-slate-600">{sender ? t('travellersVerify') : t('viaDigiLocker')}</p>
              </div>
            </div>
            <p className="mt-4 max-w-md text-xs leading-5 text-slate-600">{content.note}</p>
          </div>
          <div className="relative mx-auto w-full max-w-lg">
            <div aria-hidden="true" className="absolute inset-[12%] rounded-full bg-floodrop-amber/30" />
            <Image alt={content.alt} className="relative h-auto max-h-80 w-full object-contain lg:max-h-96" height={content.imageHeight} width={content.imageWidth} src={content.image} sizes="(min-width: 1024px) 45vw, 100vw" priority />
          </div>
        </div>
      </section>

      {!sender && (
        <section aria-labelledby="traveller-modes-heading" className="bg-[#fff9e9] px-5 py-12 sm:px-8 lg:py-16">
          <div className="mx-auto max-w-7xl">
            <p className="text-xs font-black uppercase tracking-[.18em] text-amber-800">{t('plannedJourney')}</p>
            <h2 id="traveller-modes-heading" className="mt-3 max-w-3xl text-balance text-3xl font-black tracking-tight sm:text-4xl">{t('modesTitle')}</h2>
            <p className="mb-8 mt-3 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">{t('modesDescription')}</p>
            <TransportModeCards />
            <p className="mt-5 text-xs leading-5 text-slate-500">{t('modesNote')}</p>
          </div>
        </section>
      )}

      <section aria-labelledby="steps-title" className="scroll-mt-24 px-5 py-12 sm:px-8 lg:py-16" id={stepId}>
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div><p className="text-xs font-black uppercase tracking-[.18em] text-amber-800">{t('inApp')}</p><h2 id="steps-title" className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">{content.stepsTitle}</h2></div>
            <Link href="/how-it-works" className="inline-flex min-h-11 items-center gap-2 text-sm font-bold underline decoration-amber-400 underline-offset-4">{t('fullJourney')}<ArrowRight aria-hidden="true" size={17} /></Link>
          </div>
          <ol className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {content.steps.map(([title, body], index) => (
              <li className="rounded-2xl border border-slate-200 bg-white p-6" key={title}>
                <span className="inline-flex size-10 items-center justify-center rounded-full bg-floodrop-amber text-sm font-black"><span className="sr-only">{t('step')} </span>{index + 1}</span>
                <h3 className="mt-5 text-lg font-black">{title}</h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">{body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="prepare-title" className="bg-slate-50 px-5 py-12 sm:px-8 lg:py-16">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 id="prepare-title" className="text-3xl font-black tracking-tight">{content.checklistTitle}</h2>
            <ul className="mt-6 space-y-4">
              {content.checklist.map(item => <li className="flex items-start gap-3 text-sm leading-6 text-slate-600" key={item}><Check aria-hidden="true" className="mt-1 shrink-0 text-amber-700" size={18} />{item}</li>)}
            </ul>
            <Link className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-bold underline underline-offset-4" href="/parcel-policies">{t('policies')}<ArrowRight aria-hidden="true" size={16} /></Link>
          </div>
          <aside id={sender ? 'identity-verified' : 'earnings'} className="scroll-mt-24 rounded-2xl bg-floodrop-navy p-6 text-white sm:p-8">
            <DetailIcon aria-hidden="true" className="text-floodrop-amber" size={30} />
            <p className="mt-5 text-xs font-bold uppercase tracking-widest text-floodrop-amber">{content.detailLabel}</p>
            <h3 className="mt-2 text-2xl font-black">{content.detailTitle}</h3>
            <p className="mt-3 text-sm leading-7 text-slate-300">{content.detail}</p>
          </aside>
        </div>
      </section>

      <section aria-labelledby="faq-title" className="px-5 py-12 sm:px-8 lg:py-16">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[.7fr_1.3fr] lg:gap-16">
          <div>
            <h2 id="faq-title" className="text-3xl font-black tracking-tight">{t('quickAnswers')}</h2>
            <p className="mt-3 text-sm leading-7 text-slate-600">{sender ? t('beforeSend') : t('beforeCarry')}</p>
            <Link href={content.termsHref} className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-bold underline underline-offset-4">{content.termsLabel}<ArrowRight aria-hidden="true" size={16} /></Link>
          </div>
          <div className="divide-y divide-slate-200 border-y border-slate-200">
            {content.faqs.map(([question, answer]) => (
              <details className="group py-5" key={question}>
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-sm font-bold marker:hidden focus-visible:outline-2 focus-visible:outline-offset-4 [&::-webkit-details-marker]:hidden">{question}<ChevronDown aria-hidden="true" size={18} className="shrink-0 transition-transform group-open:rotate-180" /></summary>
                <p className="mt-3 pr-6 text-sm leading-7 text-slate-600">{answer}</p>
              </details>
            ))}
          </div>
        </div>
        <div className="mx-auto mt-10 flex max-w-7xl flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-6 text-sm font-bold">
          <Link href={content.otherHref} className="inline-flex min-h-11 items-center gap-2 hover:underline">{content.otherLabel}<ArrowRight aria-hidden="true" size={17} /></Link>
          <Link href="/help-support" className="inline-flex min-h-11 items-center underline underline-offset-4">{t('needHelp')}</Link>
        </div>
      </section>
    </main>
  );
}
