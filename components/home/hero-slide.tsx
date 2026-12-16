import {BadgeCheck} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import type {HeroBannerItem} from './hero-banner-data';

type HeroSlideProps = {
  active: boolean;
  banner: HeroBannerItem;
  getStartedLabel: string;
  index: number;
  reducedMotion: boolean;
  verificationLabel?: string;
};

export function HeroSlide({active, banner, getStartedLabel, index, reducedMotion, verificationLabel}: HeroSlideProps) {
  const isLight = banner.theme === 'light';
  const Heading = index === 0 ? 'h1' : 'h2';

  return (
    <article
      aria-hidden={!active}
      aria-label={`${banner.eyebrow} banner`}
      className={`overflow-hidden transition-[opacity,transform] ease-out ${
        reducedMotion ? 'duration-0' : 'duration-[450ms]'
      } ${
        active
          ? 'pointer-events-auto translate-x-0 opacity-100'
          : index === 0
            ? 'pointer-events-none -translate-x-[4%] opacity-0'
            : 'pointer-events-none translate-x-[4%] opacity-0'
      } ${isLight ? 'bg-[#fff9e9] text-[#111111]' : 'bg-floodrop-amber text-[#111111]'}`}
    >
      <div className="relative mx-auto grid min-h-[34rem] max-w-[90rem] items-center gap-6 px-5 pb-28 pt-12 sm:px-8 sm:pt-14 md:grid-cols-[45%_55%] md:gap-4 md:pb-24 md:pt-10 lg:min-h-[36rem] lg:px-12 xl:px-16">
        <div className="relative z-10 max-w-xl">
          <p className="text-sm font-black uppercase tracking-[.2em] text-[#8a6100]">{banner.eyebrow}</p>
          <Heading className="text-balance mt-4 text-[2.35rem] font-black leading-[.98] tracking-[-.055em] sm:text-5xl md:text-[3rem] lg:text-[4rem]">
            {banner.heading[0]}
            <span className="block">{banner.heading[1]}</span>
          </Heading>
          <p className="mt-5 max-w-lg text-base font-semibold leading-7 text-[#555555] sm:text-lg sm:leading-8">{banner.description}</p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link
              className={`inline-flex min-h-12 items-center justify-center rounded-xl px-6 py-3.5 text-sm font-black transition focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111] ${
                isLight ? 'bg-floodrop-amber text-[#111111] hover:bg-[#d99a00]' : 'bg-[#111111] text-white hover:bg-[#2c2c2c]'
              }`}
              href={banner.primaryCta.href}
              tabIndex={active ? 0 : -1}
            >
              {banner.primaryCta.label}
            </Link>
            <Link
              className="inline-flex min-h-12 items-center justify-center rounded-xl border-2 border-[#111111]/25 bg-white/70 px-6 py-3.5 text-sm font-black text-[#111111] transition hover:border-[#111111] hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111]"
              href={banner.secondaryCta.href}
              tabIndex={active ? 0 : -1}
            >
              {banner.secondaryCta.label}
            </Link>
            <Link
              className="inline-flex min-h-12 items-center justify-center rounded-xl border-2 border-[#111111] bg-transparent px-6 py-3.5 text-sm font-black text-[#111111] transition hover:bg-[#111111] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111]"
              href="/get-started"
              tabIndex={active ? 0 : -1}
            >
              {getStartedLabel}
            </Link>
          </div>
          {verificationLabel && (
            <p className="mt-6 inline-flex max-w-full items-center gap-2 rounded-full border border-blue-200 bg-white/90 px-3 py-2 text-xs font-extrabold text-blue-900 sm:text-sm">
              <Image alt="" aria-hidden="true" className="h-auto shrink-0 rounded-[2px]" height={16} src="/branding/indian_flag.png" width={24} />
              <BadgeCheck aria-hidden="true" className="shrink-0 text-blue-600" size={20} />
              <Image alt="" aria-hidden="true" className="h-auto shrink-0" height={30} src="/aadhar_logo.png" width={47} />
              <span>{verificationLabel}</span>
            </p>
          )}
        </div>

        <div className="relative flex min-h-[17rem] items-center justify-center sm:min-h-[21rem] md:min-h-[30rem]">
          <div className={`absolute inset-[12%] rounded-full blur-3xl ${isLight ? 'bg-floodrop-amber/20' : 'bg-white/30'}`} />
          <Image
            alt={banner.alt}
            className="relative z-10 h-auto max-h-[31rem] w-full object-contain drop-shadow-[0_22px_30px_rgba(17,17,17,.16)]"
            height={banner.imageHeight}
            priority={index === 0}
            sizes="(min-width: 768px) 55vw, 100vw"
            src={banner.image}
            width={banner.imageWidth}
          />
        </div>
      </div>
    </article>
  );
}
