'use client';

import {useCallback, useEffect, useRef, useState} from 'react';
import {useTranslations} from 'next-intl';
import {heroBanners} from './hero-banner-data';
import {HeroNavigation} from './hero-navigation';
import {HeroSlide} from './hero-slide';

const AUTOPLAY_INTERVAL = 6_000;
const SWIPE_THRESHOLD = 45;

export function HeroSection() {
  const t = useTranslations('Hero');
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [hasFocus, setHasFocus] = useState(false);
  const [pageHidden, setPageHidden] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const showSlide = useCallback((index: number) => {
    setActiveIndex(index);
    setIsPlaying(false);
  }, []);

  const showPrevious = useCallback(() => {
    setActiveIndex(current => (current - 1 + heroBanners.length) % heroBanners.length);
    setIsPlaying(false);
  }, []);

  const showNext = useCallback(() => {
    setActiveIndex(current => (current + 1) % heroBanners.length);
    setIsPlaying(false);
  }, []);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updateMotionPreference = () => {
      setReducedMotion(mediaQuery.matches);
      if (mediaQuery.matches) setIsPlaying(false);
    };

    updateMotionPreference();
    mediaQuery.addEventListener('change', updateMotionPreference);
    return () => mediaQuery.removeEventListener('change', updateMotionPreference);
  }, []);

  useEffect(() => {
    const updateVisibility = () => setPageHidden(document.hidden);
    updateVisibility();
    document.addEventListener('visibilitychange', updateVisibility);
    return () => document.removeEventListener('visibilitychange', updateVisibility);
  }, []);

  useEffect(() => {
    if (!isPlaying || isHovered || hasFocus || pageHidden || reducedMotion) return;
    const timer = window.setInterval(() => {
      setActiveIndex(current => (current + 1) % heroBanners.length);
    }, AUTOPLAY_INTERVAL);
    return () => window.clearInterval(timer);
  }, [hasFocus, isHovered, isPlaying, pageHidden, reducedMotion]);

  return (
    <section
      aria-label="Floodrop Parcel services"
      className="relative isolate overflow-hidden"
      onBlurCapture={event => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setHasFocus(false);
      }}
      onFocusCapture={() => setHasFocus(true)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onTouchEnd={event => {
        if (touchStartX.current === null) return;
        const distance = event.changedTouches[0].clientX - touchStartX.current;
        touchStartX.current = null;
        if (Math.abs(distance) < SWIPE_THRESHOLD) return;
        if (distance < 0) showNext();
        else showPrevious();
      }}
      onTouchStart={event => {
        touchStartX.current = event.touches[0].clientX;
      }}
    >
      <div aria-live="off" className="grid">
        {heroBanners.map((banner, index) => (
          <div className="col-start-1 row-start-1" id={`hero-slide-${banner.id}`} key={banner.id} role="tabpanel">
            <HeroSlide active={activeIndex === index} banner={{
              ...banner,
              eyebrow: t(`${banner.id}.eyebrow`),
              heading: [t(`${banner.id}.firstLine`), t(`${banner.id}.secondLine`)],
              description: t(`${banner.id}.description`),
              primaryCta: {...banner.primaryCta, label: t(`${banner.id}.primaryCta`)},
              secondaryCta: {...banner.secondaryCta, label: t(`${banner.id}.secondaryCta`)},
            }} getStartedLabel={t('getStarted')} index={index} reducedMotion={reducedMotion} verificationLabel={t(`${banner.id}.verification`)} />
          </div>
        ))}
      </div>

      <HeroNavigation
        activeIndex={activeIndex}
        banners={heroBanners}
        isPlaying={isPlaying}
        onNext={showNext}
        onPrevious={showPrevious}
        onSelect={showSlide}
        onTogglePlayback={() => setIsPlaying(current => !current)}
      />
    </section>
  );
}
