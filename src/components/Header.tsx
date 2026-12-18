import { useEffect, useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { SUPPORTED_LOCALES, useLocale } from '../i18n';

const links = {
  rechner: 'calculator',
  galerie: 'gallery',
  ablauf: 'timeline',
  produktion: 'production',
  faq: 'faq',
} as const;

export function Header() {
  const { locale, setLocale, t } = useLocale();
  const [open, setOpen] = useState<'language' | 'menu' | null>(null);
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const scroll = () => setSolid(window.scrollY > 24);
    scroll();
    window.addEventListener('scroll', scroll, { passive: true });
    return () => window.removeEventListener('scroll', scroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    function closeOutside(event: PointerEvent) {
      if (event.target instanceof Element && !event.target.closest('.masthead')) setOpen(null);
    }
    document.addEventListener('pointerdown', closeOutside);
    return () => document.removeEventListener('pointerdown', closeOutside);
  }, [open]);

  return (
    <header className={solid || open ? 'masthead solid' : 'masthead'}
      onKeyDown={event => { if (event.key === 'Escape') setOpen(null); }}
      onBlur={event => { if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpen(null); }}>
      <div className="shell">
        <a href="#hero" className="wordmark" onClick={() => setOpen(null)}>
          <strong>DCC</strong><span>Döner<br/>Catering Club</span>
        </a>
        <nav className={open === 'menu' ? 'expanded' : ''}>
          {Object.entries(links).map(([id, label]) => (
            <a key={id} href={'#' + id} onClick={() => setOpen(null)}>{t.header.nav[label]}</a>
          ))}
        </nav>
        <div className="relative">
          <button className="language" aria-label={t.header.langSwitcherAria} aria-expanded={open === 'language'}
            onClick={() => setOpen(open === 'language' ? null : 'language')}>
            {locale.toUpperCase()} <ChevronDown size={15}/>
          </button>
          {open === 'language' && <div className="languages">
            {SUPPORTED_LOCALES.map(lang => (
              <button key={lang} data-testid={'lang-' + lang} aria-pressed={lang === locale}
                onClick={() => { setLocale(lang); setOpen(null); }}>
                {t.header.langLabels[lang]}
              </button>
            ))}
          </div>}
        </div>
        <a className="outline-action" href="#rechner" onClick={() => setOpen(null)}>{t.header.cta}</a>
        <button className="menu-toggle" aria-expanded={open === 'menu'} aria-label={t.mobileBottomBar.ariaLabel}
          onClick={() => setOpen(open === 'menu' ? null : 'menu')}>
          {open === 'menu' ? <X/> : <Menu/>}
        </button>
      </div>
    </header>
  );
}
