import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useLocale } from '../i18n';
import { SmartPicture } from './SmartPicture';

const CARD_META = {
  manufaktur: {
    image: '/media/spit-yaprak-beef.png',
  },
  logistics: {
    image: '/media/setup-trailer.png',
  },
  highspeed: {
    image: '/media/setup-station.png',
  },
} as const;

export function ProductionBento(): React.ReactElement {
  const { t, locale } = useLocale();
  const [activeIdx, setActiveIdx] = useState<number>(0);

  const partnerLabel = {
    de: 'Produktionspartner',
    en: 'Production partner',
    tr: 'Üretim ortağı',
  }[locale];
  const active = t.bento.cards[activeIdx];

  return (
    <section id="produktion" className="shell py-16">
      <h2 className="font-monument">{t.bento.title}</h2>
      <div className="grid gap-8 md:grid-cols-2 items-center mt-10">
        <SmartPicture src={CARD_META[active.id].image} alt={active.title} loading="lazy"
          className="w-full aspect-[5/4] object-cover rounded-xl"/>
        <div>
          {t.bento.cards.map((card, index) => (
            <div key={card.id} className="py-4">
              <button data-testid={'bento-card-' + card.id} aria-expanded={index === activeIdx}
                className="text-left font-monument text-xl sm:text-2xl text-white/60 aria-expanded:text-white"
                onClick={() => setActiveIdx(index)}>{card.title}</button>
              {index === activeIdx && (
                <div className="mt-4 space-y-4">
                  <p className="leading-relaxed text-neutral-300">{card.description}</p>
                  <span className="text-sm text-[var(--brand-hover)]">{card.checkBadge}</span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
      <a className="inline-flex items-center gap-3 text-sm text-neutral-300 mt-6 hover:text-white"
        href="https://mevadöner.de" target="_blank" rel="noopener noreferrer">
        {partnerLabel} · MEVA by Kahraman Dönerproduktion <ArrowUpRight size={17}/>
      </a>
    </section>
  );
}
