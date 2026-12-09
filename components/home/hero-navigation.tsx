import {ChevronLeft, ChevronRight, Pause, Play} from 'lucide-react';
import type {HeroBannerItem} from './hero-banner-data';

type HeroNavigationProps = {
  activeIndex: number;
  banners: readonly HeroBannerItem[];
  isPlaying: boolean;
  onNext: () => void;
  onPrevious: () => void;
  onSelect: (index: number) => void;
  onTogglePlayback: () => void;
};

export function HeroNavigation({activeIndex, banners, isPlaying, onNext, onPrevious, onSelect, onTogglePlayback}: HeroNavigationProps) {
  return (
    <div className="absolute inset-x-0 bottom-5 z-20 px-5 sm:bottom-6 sm:px-8">
      <div className="mx-auto flex w-fit max-w-full items-center gap-2 rounded-2xl border border-black/10 bg-white/90 p-2 shadow-lg shadow-black/10 backdrop-blur-md">
        <button aria-label="Show previous banner" className="grid size-10 shrink-0 place-items-center rounded-xl text-[#111111] transition hover:bg-black/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]" onClick={onPrevious} type="button">
          <ChevronLeft size={20} />
        </button>

        <div aria-label="Choose parcel role" className="flex items-center gap-1" role="tablist">
          {banners.map((banner, index) => (
            <button
              aria-controls={`hero-slide-${banner.id}`}
              aria-label={`Show ${banner.id} banner`}
              aria-selected={activeIndex === index}
              className={`min-h-10 rounded-xl px-3 text-sm font-black capitalize transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] sm:px-4 ${
                activeIndex === index ? 'bg-floodrop-amber text-[#111111]' : 'text-[#555555] hover:bg-black/5'
              }`}
              key={banner.id}
              onClick={() => onSelect(index)}
              role="tab"
              type="button"
            >
              {banner.id}
            </button>
          ))}
        </div>

        <button aria-label={isPlaying ? 'Pause banner autoplay' : 'Resume banner autoplay'} className="grid size-10 shrink-0 place-items-center rounded-xl text-[#111111] transition hover:bg-black/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]" onClick={onTogglePlayback} type="button">
          {isPlaying ? <Pause size={17} /> : <Play size={17} />}
        </button>

        <button aria-label="Show next banner" className="grid size-10 shrink-0 place-items-center rounded-xl text-[#111111] transition hover:bg-black/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]" onClick={onNext} type="button">
          <ChevronRight size={20} />
        </button>
      </div>
    </div>
  );
}
