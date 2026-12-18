import { useState } from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { useLocale } from '../i18n';

const images = ['carving', 'hero-live-station', 'hero-club-trailer'];

export function Hero() {
  const { t } = useLocale();
  const [slide, setSlide] = useState(0);
  const captions = [t.hero.headlineAccent, t.hero.views.station, t.hero.views.trailer];
  function move(direction: number) {
    setSlide(current => (current + direction + images.length) % images.length);
  }

  return (
    <section id="hero" aria-label={t.meta.title}>
      <img key={slide} className="hero-photo" fetchPriority="high"
        src={'/media/' + images[slide] + '.webp'} alt={captions[slide]} />
      <div className="shell">
        <div className="hero-copy">
          <p className="kicker">{t.hero.eyebrow}</p>
          <h1>DÖNER<br/>CATERING<span>.</span></h1>
          <p className="intro">{t.hero.subtitle}</p>
          <div className="hero-actions">
            <a className="pill" href="#rechner">{t.hero.primaryCta}<ArrowUpRight size={21}/></a>
            <a href="#galerie">{t.header.nav.gallery}<ArrowDown size={17}/></a>
          </div>
        </div>
        <div className="slide-controls">
          <div aria-live="polite" className="slide-index">
            0{slide + 1}<div><i style={{width: (slide + 1) / images.length * 100 + '%'}}/></div>
            <span>0{images.length}</span>
          </div>
          <span className="caption">{captions[slide]}</span>
          <button aria-label={t.gallery.prevAria} onClick={() => move(-1)}><ArrowLeft/></button>
          <button aria-label={t.gallery.nextAria} onClick={() => move(1)}><ArrowRight/></button>
        </div>
      </div>
    </section>
  );
}
