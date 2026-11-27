import React from 'react';
import { CLINIC_IMAGES, Language } from '../data/clinicData';
import { PRACTICE } from '../config/practice';
import { TRANSLATIONS } from '../i18n/translations';

interface ContactBannerProps {
  lang: Language;
  onOpenBooking: () => void;
}

export const ContactBanner: React.FC<ContactBannerProps> = ({ lang, onOpenBooking }) => {
  const t = TRANSLATIONS[lang];

  return (
    <section id="contact" className="section-y bg-background overflow-x-clip">
      <div className="container-site">
        <div className="relative rounded-[28px] overflow-hidden shadow-elevated min-h-[470px] flex items-center">
          {/* Background Interior Image + Brand Gradient Overlay */}
          <img
            src={CLINIC_IMAGES.reception}
            alt={PRACTICE.name}
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          <div
            className="absolute inset-0"
            style={{ background: 'var(--gradient-banner)' }}
            aria-hidden="true"
          />

          <div className="relative z-10 w-full p-6 sm:p-10 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Column Content */}
            <div className="lg:col-span-6 space-y-5 text-white">
              <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-white/15 backdrop-blur-md text-white border border-white/20 text-xs sm:text-sm font-semibold">
                {t.contactBanner.badge}
              </div>

              <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[42px] leading-tight tracking-[-0.02em]">
                {t.contactBanner.title}
              </h2>

              <p className="text-base sm:text-lg text-white/90 leading-relaxed max-w-xl">
                {t.contactBanner.subtitle}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={onOpenBooking}
                  className="px-6 py-3.5 rounded-full bg-warm hover:bg-amber-500 text-foreground font-bold text-sm sm:text-base shadow-elevated transition-all"
                >
                  {t.contactBanner.ctaPrimary}
                </button>

                <a
                  href="#footer-contact"
                  className="px-6 py-3.5 rounded-full bg-white/15 hover:bg-white/25 text-white border border-white/30 font-semibold text-sm sm:text-base transition-colors"
                >
                  {t.contactBanner.ctaSecondary}
                </a>
              </div>
            </div>

            {/* Right Floating Action Card — STRICT MAP SURFACE RULES: ONLY the Google Maps iframe */}
            <div className="lg:col-span-6 flex justify-center lg:justify-end">
              <div className="w-full max-w-[460px] bg-white text-foreground rounded-[24px] p-3.5 sm:p-4 shadow-elevated">
                <iframe
                  title={PRACTICE.name}
                  src={PRACTICE.mapEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-[330px] sm:h-[370px] rounded-[18px] overflow-hidden border border-border bg-secondary"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
