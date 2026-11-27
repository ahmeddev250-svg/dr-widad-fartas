import React from 'react';
import { ShieldCheck, Sparkles, Stethoscope } from 'lucide-react';
import { CLINIC_IMAGES, Language } from '../data/clinicData';
import { TRANSLATIONS } from '../i18n/translations';
import { NumberCounter } from './NumberCounter';

interface AboutSectionProps {
  lang: Language;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ lang }) => {
  const t = TRANSLATIONS[lang];
  const icons = [Stethoscope, ShieldCheck, Sparkles];

  return (
    <section id="about" className="section-y bg-secondary/70 overflow-x-clip">
      <div className="container-site space-y-12">
        {/* Header + Metrics */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-6 space-y-3">
            <span className="inline-block px-3.5 py-1 rounded-full bg-primary-soft text-primary text-xs font-bold uppercase tracking-wider">
              {t.about.eyebrow}
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[44px] leading-tight tracking-[-0.02em] text-foreground">
              {t.about.title}
            </h2>
          </div>
          <div className="lg:col-span-6">
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
              {t.about.subtitle}
            </p>
          </div>
        </div>

        {/* Hydrated NumberCounter Metrics Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {t.about.metrics.map((metric, idx) => (
            <div
              key={idx}
              className="rounded-[20px] bg-white border border-border p-6 shadow-soft space-y-2"
            >
              <div className="font-display font-extrabold text-3xl sm:text-4xl text-primary">
                <NumberCounter
                  end={metric.value}
                  decimals={metric.decimals ?? 0}
                  suffix={metric.suffix}
                />
              </div>
              <p className="text-sm font-medium text-muted-foreground">{metric.label}</p>
            </div>
          ))}
        </div>

        {/* Clinic Interior + Differentiators */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <div className="rounded-[20px] overflow-hidden shadow-card border-2 border-white">
              <img
                src={CLINIC_IMAGES.reception}
                alt="Accueil du Cabinet Dentaire Dr. Widad Fartas"
                className="w-full h-64 sm:h-80 object-cover"
              />
            </div>
            <div className="rounded-[20px] overflow-hidden shadow-card border-2 border-white mt-6">
              <img
                src={CLINIC_IMAGES.treatmentRoom}
                alt="Salle de soins dentaires équipée"
                className="w-full h-64 sm:h-80 object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6 space-y-4">
            {t.about.highlights.map((item, idx) => {
              const Icon = icons[idx % icons.length];
              return (
                <div
                  key={idx}
                  className="flex items-start gap-4 p-5 rounded-2xl bg-white border border-border shadow-soft"
                >
                  <div className="w-11 h-11 rounded-xl bg-primary-soft text-primary flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-display font-semibold text-lg text-foreground">
                      {item.title}
                    </h3>
                    <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
