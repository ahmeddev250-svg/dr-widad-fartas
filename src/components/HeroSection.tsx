import React from 'react';
import { Award, CalendarPlus, ArrowDownRight, Star, Sparkles } from 'lucide-react';
import drWidadReception from '../assets/images/dr-widad-reception.jpg';
import { Language } from '../data/clinicData';
import { TRANSLATIONS } from '../i18n/translations';

interface HeroSectionProps {
  lang: Language;
  onOpenBooking: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ lang, onOpenBooking }) => {
  const t = TRANSLATIONS[lang];

  return (
    <section
      id="home"
      className="relative overflow-x-clip pt-28 sm:pt-32 lg:pt-36 pb-16 lg:pb-24"
      style={{ background: 'var(--gradient-hero)' }}
    >
      {/* Subtle repeating + pattern tinted with brand accent */}
      <div className="absolute inset-0 bg-medical-plus pointer-events-none" aria-hidden="true" />

      <div className="container-site relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column */}
          <div className="lg:col-span-7 space-y-6">
            {/* Status Pill Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-border shadow-soft text-xs sm:text-sm font-semibold text-primary">
              <span className="w-2.5 h-2.5 rounded-full bg-success shrink-0" />
              <span>{t.hero.statusBadge}</span>
            </div>

            {/* Main Headline */}
            <h1 className="font-display font-extrabold text-[38px] sm:text-5xl lg:text-[64px] leading-[1.08] tracking-[-0.025em] text-foreground whitespace-pre-line">
              {t.hero.headline}
            </h1>

            {/* Supporting Narrative */}
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-2xl">
              {t.hero.subtitle}
            </p>

            {/* Action CTA Cluster */}
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <button
                type="button"
                onClick={onOpenBooking}
                className="inline-flex items-center gap-2.5 px-6 sm:px-7 py-3.5 rounded-full bg-primary hover:bg-primary-deep text-white font-semibold text-sm sm:text-base shadow-glow transition-all"
              >
                <CalendarPlus className="w-5 h-5" />
                <span>{t.hero.ctaPrimary}</span>
              </button>

              <a
                href="#services"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-border bg-white hover:bg-primary-soft text-foreground font-semibold text-sm sm:text-base shadow-soft transition-colors"
              >
                <span>{t.hero.ctaSecondary}</span>
                <ArrowDownRight className="w-4 h-4 text-primary" />
              </a>
            </div>

            {/* Social Proof Bar */}
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <div className="flex -space-x-2 rtl:space-x-reverse">
                {['HI', 'HE', 'AA'].map((initials) => (
                  <div
                    key={initials}
                    className="w-9 h-9 rounded-full bg-primary-soft border-2 border-white flex items-center justify-center text-xs font-bold text-primary shadow-soft"
                  >
                    {initials}
                  </div>
                ))}
              </div>
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-0.5 text-warm">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star key={idx} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <span className="font-bold text-sm text-foreground">{t.hero.ratingLabel}</span>
                <span className="text-xs sm:text-sm text-muted-foreground">
                  — {t.hero.reviewsLabel}
                </span>
              </div>
            </div>
          </div>

          {/* Right Side Visual Card */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="rounded-[24px] overflow-hidden shadow-elevated border-4 border-white bg-white">
                <img
                  src={drWidadReception}
                  alt="Dr. Widad Fartas — Chirurgien Dentiste à Rabat"
                  className="w-full h-[400px] sm:h-[470px] object-cover object-top"
                />
              </div>

              {/* Floating Card 1: Rating (kept safely inside 360px-430px viewports) */}
              <div className="animate-float absolute top-4 start-3 sm:-start-5 bg-white rounded-2xl p-3 sm:p-3.5 shadow-card border border-border flex items-center gap-3 max-w-[210px]">
                <div className="w-10 h-10 rounded-xl bg-warm-soft text-warm flex items-center justify-center shrink-0">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div className="leading-tight">
                  <p className="font-display font-bold text-sm text-foreground">
                    {t.hero.floatingRatingTitle}
                  </p>
                  <p className="text-xs text-muted-foreground">{t.hero.floatingRatingSub}</p>
                </div>
              </div>

              {/* Floating Card 2: Credentials */}
              <div className="animate-float-delayed absolute bottom-4 end-3 sm:-end-4 bg-white rounded-2xl p-3 sm:p-3.5 shadow-card border border-border flex items-center gap-3 max-w-[230px]">
                <div className="w-10 h-10 rounded-xl bg-primary-soft text-primary flex items-center justify-center shrink-0">
                  <Award className="w-5 h-5" />
                </div>
                <div className="leading-tight">
                  <p className="font-display font-bold text-sm text-foreground">
                    {t.hero.floatingEduTitle}
                  </p>
                  <p className="text-xs text-muted-foreground">{t.hero.floatingEduSub}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
