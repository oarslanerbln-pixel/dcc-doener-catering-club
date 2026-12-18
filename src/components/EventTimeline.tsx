import React from 'react';
import { useLocale } from '../i18n';

export function EventTimeline(): React.ReactElement {
  const { t } = useLocale();

  return (
    <section
      id="ablauf"
      className="relative py-14 sm:py-18 lg:py-22"
    >
      <div className="shell space-y-10">
        <div className="max-w-2xl space-y-2">
          <p className="font-eyebrow text-xs sm:text-[13.5px] font-bold uppercase tracking-[0.20em] text-[#E6C986]">
            {t.timeline.eyebrow}
          </p>
          <h2 className="font-monument text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-[var(--text-primary)]">
            {t.timeline.title}
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-secondary)]">
            {t.timeline.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          {t.timeline.steps.map((step) => (
            <article
              key={step.code}
              className="pr-4 py-4 flex flex-col justify-between space-y-5"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-eyebrow text-xs sm:text-[13px] font-bold tracking-widest text-[#E6C986]">
                    {step.code}
                  </span>
                  <span className="px-2.5 py-0.5 font-mono text-[10px] text-[var(--text-secondary)]">
                    {step.metric}
                  </span>
                </div>



                <h3 className="font-monument text-lg font-semibold text-[var(--text-primary)]">
                  {step.title}
                </h3>

                <p className="text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
                  {step.detail}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
