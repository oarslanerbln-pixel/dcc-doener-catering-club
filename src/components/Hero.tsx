import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play } from 'lucide-react';
import { useLocale } from '../i18n';

const images = ['yaprak', 'venue-hotel', 'venue-festival'];

export function Hero() {
  const { t } = useLocale();
  const [slide, setSlide] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  const [failed, setFailed] = useState(false);
  const [isMobileViewport, setIsMobileViewport] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(max-width: 700px)').matches
  );

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setPaused(preference.matches);
    preference.addEventListener('change', update);
    return () => preference.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 700px)');
    const update = () => {
      setIsMobileViewport(mq.matches);
      setFailed(false);
    };
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const videoSrc = isMobileViewport ? '/media/yaprak-mobile.mp4' : '/media/yaprak.mp4';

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
  }, [paused, slide, failed, videoSrc]);

  const captions = [
    t.hero.headlineAccent,
    t.hero.views.station,
    t.hero.views.trailer,
  ];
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
          key={videoSrc}
          ref={videoRef}
          src={videoSrc}
          poster={isMobileViewport ? '/media/yaprak-mobile.webp' : '/media/yaprak.webp'}
          className="hero-photo hero-film"
          muted
          playsInline
          loop
          preload="metadata"
          aria-label={captions[slide]}
          onError={() => setFailed(true)}
        />
      )}
      <div className="shell">
        <div className="hero-copy">
          <p className="kicker">{t.hero.eyebrow}</p>
          <h1>Döner Catering</h1>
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
