import React from 'react';
import { CheckCircle2, Clock, MessageCircle, Phone } from 'lucide-react';
import drWidadPortrait from '../assets/images/dr-widad-portrait.jpg';
import { Language } from '../data/clinicData';
import { PRACTICE } from '../config/practice';
import { TRANSLATIONS } from '../i18n/translations';

interface SpecialistSectionProps {
  lang: Language;
}

export const SpecialistSection: React.FC<SpecialistSectionProps> = ({ lang }) => {
  const t = TRANSLATIONS[lang];

  return (
    <section id="profile" className="section-y bg-secondary/60 overflow-x-clip">
      <div className="container-site">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Portrait Card */}
          <div className="lg:col-span-5">
            <div className="relative rounded-[24px] overflow-hidden shadow-elevated border-4 border-white bg-white">
              <img
                src={drWidadPortrait}
                alt={t.profile.title}
                className="w-full h-[420px] sm:h-[500px] object-cover object-top"
              />
              <div className="p-5 bg-white border-t border-border flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                    {t.profile.availabilityLabel}
                  </p>
                  <p className="text-sm font-medium text-muted-foreground">
                    {t.profile.availabilityText}
                  </p>
                </div>
                <span className="px-3 py-1 rounded-full bg-primary-soft text-primary text-xs font-bold shrink-0">
                  {PRACTICE.rating.toFixed(1)} ★
                </span>
              </div>
            </div>
          </div>

          {/* Specialist Details */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-3">
              <span className="inline-block px-3.5 py-1 rounded-full bg-primary-soft text-primary text-xs font-bold uppercase tracking-wider">
                {t.profile.eyebrow}
              </span>
              <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[44px] leading-tight tracking-[-0.02em] text-foreground">
                {t.profile.title}
              </h2>
              <p className="text-base sm:text-lg font-semibold text-primary">{t.profile.role}</p>
            </div>

            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
              {t.profile.bio}
            </p>

            {/* Credentials */}
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {t.profile.credentials.map((cred, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 p-3.5 rounded-2xl bg-white border border-border shadow-soft"
                >
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span className="text-sm font-medium text-foreground">{cred}</span>
                </li>
              ))}
            </ul>

            {/* Opening Hours Card */}
            <div className="rounded-2xl bg-white border border-border p-5 shadow-soft space-y-3">
              <div className="flex items-center gap-2 text-foreground font-display font-semibold text-base">
                <Clock className="w-5 h-5 text-primary" />
                <span>{t.profile.hoursTitle}</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm">
                {t.profile.hoursList.map((row, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-secondary/70"
                  >
                    <span className="font-medium text-foreground">{row.day}</span>
                    <span className="font-semibold text-primary tabular-nums">{row.time}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Direct Contact Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={PRACTICE.phoneHref}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary hover:bg-primary-deep text-white font-semibold text-sm shadow-glow transition-all"
              >
                <Phone className="w-4 h-4" />
                <span>
                  {t.profile.callCta} · {PRACTICE.phoneDisplay}
                </span>
              </a>

              <a
                href={PRACTICE.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-border bg-white hover:bg-primary-soft text-foreground font-semibold text-sm shadow-soft transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-success" />
                <span>{t.profile.whatsappCta}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
