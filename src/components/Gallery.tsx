import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { GALLERY_SLIDES } from '../data/catalog';
import { useLocale } from '../i18n';
import type {
  EventType,
  ExtraId,
  MeatId,
  SetupId,
} from '../types/catering';
import { SmartPicture } from './SmartPicture';

export interface GalleryPreset {
  guests: number;
  meatId: MeatId;
  setupId: SetupId;
  eventType: EventType;
  extras: Record<ExtraId, boolean>;
}

export interface GalleryProps {
  onApplyPreset?: (preset: GalleryPreset) => void;
}

const SLIDE_PRESETS: readonly GalleryPreset[] = [
  {
    guests: 250,
    meatId: 'scheiben',
    setupId: 'station',
    eventType: 'corporate',
    extras: { bread_salad: true, drinks: true, dessert: false },
  },
  {
    guests: 140,
    meatId: 'duo',
    setupId: 'station',
    eventType: 'private',
    extras: { bread_salad: true, drinks: true, dessert: true },
  },
  {
    guests: 500,
    meatId: 'kalb',
    setupId: 'truck',
    eventType: 'festival',
    extras: { bread_salad: true, drinks: true, dessert: false },
  },
  {
    guests: 80,
    meatId: 'scheiben',
    setupId: 'station',
    eventType: 'corporate',
    extras: { bread_salad: true, drinks: true, dessert: true },
  },
];

const SLIDE_VIDEOS: Partial<Record<string, { video: string; poster: string }>> = {
  corporate: {
    video: '/media/dcc-tower-loop.mp4',
    poster: '/media/dcc-tower-loop.webp',
  },
  wedding: {
    video: '/media/dcc-macro-loop.mp4',
    poster: '/media/dcc-macro-loop.webp',
  },
};

const LOAD_PRESET_COPY = {
  de: 'Paket im Rechner laden',
  en: 'Load Setup in Calculator',
  tr: 'Paketi Hesaplayıcıya Yükle',
} as const;

export function Gallery({ onApplyPreset }: GalleryProps): React.ReactElement {
  const { locale, t } = useLocale();
  const [activeIndex, setActiveIndex] = useState(0);
  const [videoFailed, setVideoFailed] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const total = GALLERY_SLIDES.length;

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  const currentMedia = GALLERY_SLIDES[activeIndex] ?? GALLERY_SLIDES[0];
  const currentVideo = SLIDE_VIDEOS[currentMedia.id];
  const currentCopy = t.gallery.slides[activeIndex] ?? t.gallery.slides[0];
  const currentPreset = SLIDE_PRESETS[activeIndex] ?? SLIDE_PRESETS[0];

  useEffect(() => {
    setVideoFailed(false);
  }, [activeIndex]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !currentVideo) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let visible = false;
    const sync = () => {
      if (!video) return;
      if (!visible || document.hidden) {
        video.pause();
        return;
      }
      video.play().catch(() => {});
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        sync();
      },
      { threshold: 0.25 }
    );
    observer.observe(video);
    document.addEventListener('visibilitychange', sync);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', sync);
      video.pause();
    };
  }, [currentVideo, videoFailed]);

  return (
    <section id="galerie" className="relative py-14 sm:py-20 lg:py-24">
      <div className="shell space-y-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl space-y-2.5">
            <p className="font-eyebrow text-xs sm:text-[13.5px] font-bold uppercase tracking-[0.20em] text-[#E6C986]">
              {t.gallery.eyebrow}
            </p>
            <h2 className="font-monument text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-[var(--text-primary)]">
              {t.gallery.title}
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-secondary)]">
              {t.gallery.subtitle}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span
              data-testid="gallery-counter"
              className="px-4 py-2.5 font-mono tabular-nums text-xs font-bold text-[#F2D58B]"
            >
              {activeIndex + 1} {t.gallery.counterSeparator} {total}
            </span>

            <button
              type="button"
              data-testid="gallery-prev"
              aria-label={t.gallery.prevAria}
              onClick={handlePrev}
              className="inline-flex h-11 w-11 gallery-arrow items-center justify-center"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <button
              type="button"
              data-testid="gallery-next"
              aria-label={t.gallery.nextAria}
              onClick={handleNext}
              className="inline-flex h-11 w-11 gallery-arrow items-center justify-center"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Grand Full-Bleed Architectural Showcase with Real Stabilized Video + Bold White Typography */}
        <div className="relative w-full aspect-[16/10] sm:aspect-[16/9] md:aspect-[21/9] min-h-[460px] sm:min-h-[520px] md:min-h-[580px] rounded-2xl overflow-hidden bg-[#060606] flex flex-col justify-between p-6 sm:p-10 md:p-12">
          <div className="absolute inset-0 z-0">
            <SmartPicture
              key={currentVideo ? currentVideo.poster : currentMedia.image}
              src={currentVideo ? currentVideo.poster : currentMedia.image}
              alt={currentCopy.title}
              width={1600}
              height={900}
              className="h-full w-full object-cover transition-all duration-700 ease-out"
            />
            {currentVideo && !videoFailed && (
              <video
                key={currentVideo.video}
                ref={videoRef}
                src={currentVideo.video}
                poster={currentVideo.poster}
                muted
                playsInline
                loop
                preload="metadata"
                aria-label={currentCopy.title}
                onError={() => setVideoFailed(true)}
                className="absolute inset-0 h-full w-full object-cover"
              />
            )}
            {/* Cinematic Gradient Scrim for Effortless Contrast */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/55 to-black/25" />
            <div className="absolute inset-0 bg-radial-gradient from-transparent via-black/30 to-black/70 pointer-events-none" />
          </div>

          {/* Top Tag & Slide Indicators */}
          <div className="relative z-10 flex items-center justify-between gap-4">
            <span className="inline-flex items-center gap-2.5 font-monument text-xs sm:text-[13px] font-bold uppercase tracking-[0.24em] text-[#D4A853] [text-shadow:0_2px_12px_rgba(0,0,0,0.9)]">
              <span className="h-1.5 w-1.5 bg-[#2BC48A] shadow-[0_0_8px_#2BC48A]" />
              {currentCopy.tag}
            </span>

            <div
              role="tablist"
              aria-label={t.gallery.title}
              className="flex items-center gap-2 px-3 py-1.5"
            >
              {GALLERY_SLIDES.map((slide, idx) => {
                const active = idx === activeIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    data-testid={`gallery-dot-${idx}`}
                    aria-selected={active}
                    aria-label={`${t.gallery.dotAriaPrefix} ${idx + 1}`}
                    onClick={() => setActiveIndex(idx)}
                    className={`h-2 transition-all duration-300 rounded-sm cursor-pointer ${
                      active
                        ? 'w-7 bg-[var(--action)]'
                        : 'w-2 bg-white/25 hover:bg-white/50'
                    }`}
                  />
                );
              })}
            </div>
          </div>

          {/* Bottom Area: Massive Bold White Headline & Restrained Copy */}
          <div className="relative z-10 max-w-4xl space-y-4 pt-12 sm:pt-16">
            <h3 className="font-monument text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.06] [text-shadow:0_4px_30px_rgba(0,0,0,0.85)]">
              {currentCopy.title}
            </h3>

            <p className="max-w-2xl text-sm sm:text-base md:text-lg text-white/85 font-normal leading-relaxed [text-shadow:0_2px_12px_rgba(0,0,0,0.8)]">
              {currentCopy.description}
            </p>

            {onApplyPreset && (
              <div className="pt-3">
                <button
                  type="button"
                  data-testid="gallery-apply-preset"
                  onClick={() => onApplyPreset(currentPreset)}
                  className="outline-action w-fit"
                >
                  <span>{LOAD_PRESET_COPY[locale]}</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
