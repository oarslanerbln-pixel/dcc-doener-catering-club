import React from 'react';
import { useLocale } from '../i18n';

export function EventTimeline(): React.ReactElement {
  const { t } = useLocale();

  return (
    <section
      id="ablauf"
      className="relative border-t border-[var(--border-main)] py-12 sm:py-16 lg:py-20"
    >
      <div className="shell space-y-10">
        <div className="max-w-2xl space-y-2">
          <p className="font-eyebrow text-xs sm:text-[13px] font-bold uppercase tracking-[0.22em] text-white/75">
            {t.timeline.eyebrow}
          </p>
          <h2 className="font-monument text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-[var(--text-primary)]">
            {t.timeline.title}
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-secondary)]">
            {t.timeline.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {t.timeline.steps.map((step) => (
            <article
              key={step.code}
              className="border-t border-[var(--border-strong)] pt-5 flex flex-col justify-between space-y-3"
            >
              <div className="flex items-baseline justify-between gap-2">
                <span className="font-monument text-2xl font-extrabold tracking-tight text-white/90 drop-shadow-[0_0_12px_rgba(255,255,255,0.28)]">
                  {step.code}
                </span>
                <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                  {step.metric}
                </span>
              </div>

              <h3 className="font-monument text-lg font-semibold text-[var(--text-primary)]">
                {step.title}
              </h3>

              <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                {step.detail}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
