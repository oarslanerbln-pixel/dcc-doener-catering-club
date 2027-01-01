import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useLocale } from '../i18n';
import { SmartPicture } from './SmartPicture';

interface ProductionMedia {
  image: string;
  video?: string;
}

const CARD_META: Record<'manufaktur' | 'logistics' | 'highspeed', ProductionMedia> = {
  manufaktur: {
    image: '/media/dcc-macro-loop.webp',
    video: '/media/dcc-macro-loop.mp4',
  },
  logistics: {
    image: '/media/setup-trailer-new.png',
  },
  highspeed: {
    image: '/media/dcc-hand-yaprak-loop.webp',
    video: '/media/dcc-hand-yaprak-loop.mp4',
  },
};

export function ProductionBento(): React.ReactElement {
  const { t, locale } = useLocale();
  const [activeIdx, setActiveIdx] = useState<number>(0);
  const [videoFailed, setVideoFailed] = useState<boolean>(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const partnerLabel = {
    de: 'Produktionspartner',
    en: 'Production partner',
    tr: 'Üretim ortağı',
  }[locale];
  const active = t.bento.cards[activeIdx];
  const media = CARD_META[active.id];

  useEffect(() => {
    setVideoFailed(false);
  }, [activeIdx]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !media.video) return;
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

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    }, { threshold: 0.25 });

    observer.observe(video);
    document.addEventListener('visibilitychange', sync);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', sync);
      video.pause();
    };
  }, [media.video, videoFailed]);

  return (
    <section id="produktion" className="shell py-16">
      <h2 className="font-monument">{t.bento.title}</h2>
      <div className="grid gap-8 md:grid-cols-2 items-center mt-10">
        <div className="relative w-full aspect-[5/4] overflow-hidden border border-[var(--border-main)] bg-[#0D0F0E]">
          <SmartPicture
            key={media.image}
            src={media.image}
            alt={active.title}
            loading="eager"
            className="h-full w-full object-cover"
          />
          {media.video && !videoFailed && (
            <video
              key={media.video}
              ref={videoRef}
              src={media.video}
              poster={media.image}
              muted
              playsInline
              loop
              preload="metadata"
              aria-label={active.title}
              onError={() => setVideoFailed(true)}
              className="absolute inset-0 h-full w-full object-cover"
            />
          )}
        </div>
        <div>
          {t.bento.cards.map((card, index) => (
            <div key={card.id} className="py-4 border-b border-white/10 last:border-b-0">
              <button
                type="button"
                data-testid={'bento-card-' + card.id}
                aria-expanded={index === activeIdx}
                className="text-left font-monument text-xl sm:text-2xl text-white/60 aria-expanded:text-white transition-colors"
                onClick={() => setActiveIdx(index)}
              >
                {card.title}
              </button>
              {index === activeIdx && (
                <div className="mt-4 space-y-4">
                  <p className="leading-relaxed text-neutral-300">{card.description}</p>
                  <span className="inline-block text-sm text-[var(--brand-hover)]">
                    {card.checkBadge}
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
      <a
        className="inline-flex items-center gap-3 text-sm text-neutral-300 mt-6 hover:text-white"
        href="https://xn--mevadner-n4a.de"
        target="_blank"
        rel="noopener noreferrer"
      >
        {partnerLabel} · MEVA by Kahraman Dönerproduktion <ArrowUpRight size={17} />
      </a>
    </section>
  );
}
