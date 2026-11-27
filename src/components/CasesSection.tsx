import React from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { CASE_STUDIES, Language } from '../data/clinicData';
import { TRANSLATIONS } from '../i18n/translations';

interface CasesSectionProps {
  lang: Language;
  onOpenBooking: () => void;
}

export const CasesSection: React.FC<CasesSectionProps> = ({ lang, onOpenBooking }) => {
  const t = TRANSLATIONS[lang];

  return (
    <section id="cases" className="section-y bg-background overflow-x-clip">
      <div className="container-site">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl space-y-3">
            <span className="inline-block px-3.5 py-1 rounded-full bg-primary-soft text-primary text-xs font-bold uppercase tracking-wider">
              {t.cases.eyebrow}
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[44px] leading-tight tracking-[-0.02em] text-foreground">
              {t.cases.title}
            </h2>
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
              {t.cases.subtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenBooking}
            className="self-start lg:self-auto inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary hover:bg-primary-deep text-white font-semibold text-sm shadow-glow transition-all"
          >
            <span>{t.cases.bookConsult}</span>
            <ArrowRight className="w-4 h-4 rtl:rotate-180" />
          </button>
        </div>

        {/* Clinical Cases Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {CASE_STUDIES.map((item) => (
            <article
              key={item.id}
              className="rounded-[20px] bg-card border border-border shadow-soft hover:shadow-card transition-all overflow-hidden flex flex-col"
            >
              <div className="relative h-72 sm:h-80 overflow-hidden bg-secondary">
                <img
                  src={item.image}
                  alt={item.title[lang]}
                  className="w-full h-full object-cover object-center"
                />
                <span className="absolute top-4 start-4 px-3 py-1 rounded-full bg-white/95 text-primary text-xs font-bold shadow-soft">
                  {item.category[lang]}
                </span>
              </div>

              <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <h3 className="font-display font-semibold text-xl text-foreground">
                    {item.title[lang]}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {item.description[lang]}
                  </p>
                </div>

                <div className="pt-3 border-t border-border flex items-center gap-2 text-sm font-semibold text-primary">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>{item.outcome[lang]}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
