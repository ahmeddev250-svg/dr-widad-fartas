import React from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { Language, SERVICES_DATA } from '../data/clinicData';
import { TRANSLATIONS } from '../i18n/translations';

interface ServicesSectionProps {
  lang: Language;
  onBookService: (serviceId: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ lang, onBookService }) => {
  const t = TRANSLATIONS[lang];

  return (
    <section id="services" className="section-y bg-background overflow-x-clip">
      <div className="container-site">
        {/* Section Header */}
        <div className="max-w-3xl mb-12 space-y-3">
          <span className="inline-block px-3.5 py-1 rounded-full bg-primary-soft text-primary text-xs font-bold uppercase tracking-wider">
            {t.services.eyebrow}
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[44px] leading-tight tracking-[-0.02em] text-foreground">
            {t.services.title}
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
            {t.services.subtitle}
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {SERVICES_DATA.map((service) => (
            <article
              key={service.id}
              className="group rounded-[20px] bg-card border border-border shadow-soft hover:shadow-card transition-all overflow-hidden flex flex-col"
            >
              {/* Photographic Header */}
              <div className="relative h-80 sm:h-96 overflow-hidden bg-secondary">
                <img
                  src={service.image}
                  alt={service.title[lang]}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-4 start-4 px-3 py-1 rounded-full bg-white/95 text-primary text-xs font-bold shadow-soft">
                  {service.subtitle[lang]}
                </span>
              </div>

              {/* Card Body */}
              <div className="p-6 flex flex-col flex-1 justify-between space-y-5">
                <div className="space-y-3">
                  <h3 className="font-display font-semibold text-xl sm:text-[22px] text-foreground">
                    {service.title[lang]}
                  </h3>
                  <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                    {service.description[lang]}
                  </p>
                  <ul className="space-y-2 pt-1">
                    {service.features[lang].map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm text-foreground/90">
                        <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onBookService(service.id)}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary-deep transition-colors pt-2"
                >
                  <span>{t.services.bookService}</span>
                  <ArrowRight className="w-4 h-4 rtl:rotate-180" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
