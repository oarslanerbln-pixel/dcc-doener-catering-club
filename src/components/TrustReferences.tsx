import React from 'react';
import { useLocale } from '../i18n';
export function TrustReferences(): React.ReactElement {
  const { t } = useLocale();

  return (
    <section
      id="referenzen"
      className="relative bg-neutral-950 text-white py-18 sm:py-24 lg:py-28 overflow-hidden"
    >
      <div className="relative z-10 shell space-y-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl space-y-2">
            <p className="font-eyebrow text-xs sm:text-[13.5px] font-bold uppercase tracking-[0.20em] text-[#E6C986]">
              {t.references.eyebrow}
            </p>
            <h2 className="font-monument text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-[var(--text-primary)]">
              {t.references.title}
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-secondary)]">
              {t.references.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-3 gap-2.5 sm:gap-6 px-3.5 sm:px-5 py-3.5 sm:py-4">
            {t.references.metrics.map((m, idx) => (
              <div key={idx} className="space-y-0.5">
                <div className="font-monument tabular-nums text-base sm:text-2xl font-extrabold text-white">
                  {m.value}
                </div>
                <div className="text-[10px] sm:text-[11px] leading-tight text-[var(--text-secondary)]">
                  {m.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid gap-10 md:grid-cols-3">
          {t.references.items.map(item => (
            <figure key={item.author}>
              <blockquote className="text-lg leading-relaxed">“{item.quote}”</blockquote>
              <figcaption className="mt-5 text-sm text-neutral-400">
                <strong className="block text-white">{item.author}</strong>{item.meta}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
