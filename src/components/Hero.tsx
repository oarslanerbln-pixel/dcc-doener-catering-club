import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play } from 'lucide-react';
import { useLocale } from '../i18n';
import type { Locale } from '../types/i18n';

const images = ['yaprak', 'venue-hotel', 'venue-festival'];

interface HeroHeadlineVariant {
  kicker: string;
  line1: string;
  line2: string;
}

const HERO_HEADLINES: Record<Locale, readonly HeroHeadlineVariant[]> = {
  de: [
    { kicker: 'LIVE-CATERING IN BERLIN', line1: 'DÖNER', line2: 'CATERING' },
    { kicker: '100 % HANDGESCHICHTET', line1: 'STEAK', line2: 'YAPRAK' },
    { kicker: 'HOTEL · VILLA · GALA', line1: 'LIVE AM', line2: 'EVENT' },
  ],
  en: [
    { kicker: 'LIVE CATERING IN BERLIN', line1: 'DÖNER', line2: 'CATERING' },
    { kicker: '100% HAND-STACKED', line1: 'STEAK', line2: 'YAPRAK' },
    { kicker: 'HOTEL · VILLA · GALA', line1: 'LIVE ON', line2: 'STAGE' },
  ],
  tr: [
    { kicker: "BERLİN'DE CANLI CATERING", line1: 'DÖNER', line2: 'CATERING' },
    { kicker: '%100 GÜNLÜK EL DİZİMİ', line1: 'STEAK', line2: 'YAPRAK' },
    { kicker: 'OTEL · VİLLA · GALA', line1: 'CANLI', line2: 'SERVİS' },
  ],
};

export function Hero() {
  const { locale, t } = useLocale();
  const [slide, setSlide] = useState(0);
  const [headlineIdx, setHeadlineIdx] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setPaused(preference.matches);
    preference.addEventListener('change', update);
    return () => preference.removeEventListener('change', update);
  }, []);

  // Restrained editorial headline cycle (every 4.6s, pauses with reduced motion or video pause)
  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setHeadlineIdx((prev) => (prev + 1) % 3);
    }, 4600);
    return () => window.clearInterval(timer);
  }, [paused]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || paused) return;
    let visible = false;
    function syncPlayback() {
      if (!video) return;
      if (!visible || document.hidden) {
        video.pause();
        return;
      }
      video.play().catch((error) => {
        if (error.name === 'NotSupportedError') setFailed(true);
        else if (error.name !== 'AbortError') setPaused(true);
      });
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      syncPlayback();
    });
    observer.observe(video);
    document.addEventListener('visibilitychange', syncPlayback);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', syncPlayback);
      video.pause();
    };
  }, [paused, slide, failed]);

  const captions = [
    t.hero.headlineAccent,
    t.hero.views.station,
    t.hero.views.trailer,
  ];
  const variants = HERO_HEADLINES[locale];
  const currentHeadline = variants[headlineIdx] ?? variants[0];

  function move(direction: number) {
    setSlide((current) => (current + direction + images.length) % images.length);
  }

  return (
    <section id="hero" aria-label={t.meta.title}>
      <picture key={slide}>
        {slide === 0 && <source media="(max-width: 700px)" srcSet="/media/yaprak-mobile.webp" />}
        <img
          className="hero-photo"
          fetchPriority="high"
          src={'/media/' + images[slide] + '.webp'}
          alt={captions[slide]}
        />
      </picture>
      {slide === 0 && !failed && (
        <video
          ref={videoRef}
          className="hero-photo hero-film"
          muted
          playsInline
          loop
          preload="metadata"
          aria-label={captions[slide]}
          onError={() => setFailed(true)}
        >
          <source media="(max-width: 700px)" src="/media/yaprak-mobile.mp4" type="video/mp4" />
          <source src="/media/yaprak.mp4" type="video/mp4" />
        </video>
      )}
      <div className="shell">
        <div className="hero-copy">
          <div className="hero-kicker-mask">
            <p key={`k-${locale}-${headlineIdx}`} className="kicker hero-line-in">
              {currentHeadline.kicker}
            </p>
          </div>
          <h1 aria-label={t.meta.title}>
            <span className="hero-title-mask">
              <span key={`l1-${locale}-${headlineIdx}`} className="hero-line-in">
                {currentHeadline.line1}
              </span>
            </span>
            <span className="hero-title-mask">
              <span key={`l2-${locale}-${headlineIdx}`} className="hero-line-in hero-line-delay">
                {currentHeadline.line2}
                <em className="hero-dot">.</em>
              </span>
            </span>
          </h1>
          <p className="intro">{t.hero.subtitle}</p>
          <div className="hero-actions">
            <a className="outline-action" href="#rechner">
              {t.hero.primaryCta}
              <ArrowUpRight size={21} />
            </a>
            <a href="#galerie">
              {t.header.nav.gallery}
              <ArrowDown size={17} />
            </a>
          </div>
        </div>
        <div className="slide-controls">
          <div aria-live="polite" className="slide-index">
            0{slide + 1}
            <div>
              <i style={{ width: ((slide + 1) / images.length) * 100 + '%' }} />
            </div>
            <span>0{images.length}</span>
          </div>
          {slide === 0 && !failed && (
            <button
              type="button"
              className="film-toggle"
              aria-label={paused ? t.hero.play : t.hero.pause}
              onClick={() => setPaused((value) => !value)}
            >
              {paused ? (
                <Play size={16} fill="currentColor" />
              ) : (
                <Pause size={16} fill="currentColor" />
              )}
            </button>
          )}
          <span className="caption">{captions[slide]}</span>
          <button
            type="button"
            aria-label={t.gallery.prevAria}
            onClick={() => move(-1)}
          >
            <ArrowLeft />
          </button>
          <button
            type="button"
            aria-label={t.gallery.nextAria}
            onClick={() => move(1)}
          >
            <ArrowRight />
          </button>
        </div>
      </div>
    </section>
  );
}
