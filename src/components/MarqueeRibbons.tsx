import React from 'react';
import { Sparkles } from 'lucide-react';
import { Language } from '../data/clinicData';
import { TRANSLATIONS } from '../i18n/translations';

interface MarqueeRibbonsProps {
  lang: Language;
}

export const MarqueeRibbons: React.FC<MarqueeRibbonsProps> = ({ lang }) => {
  const items = TRANSLATIONS[lang].marquee.items;
  const repeated = [...items, ...items, ...items, ...items];

  return (
    <div
      dir="ltr"
      className="relative overflow-x-clip py-14 pointer-events-none select-none bg-background"
      aria-hidden="true"
    >
      {/* Back Ribbon */}
      <div className="bg-primary-soft text-primary py-6 rotate-[2.4deg] shadow-soft border-y border-border">
        <div className="animate-marquee-reverse items-center gap-8">
          {repeated.map((label, idx) => (
            <span
              key={`back-${idx}`}
              className="inline-flex items-center gap-3 text-lg sm:text-xl font-bold whitespace-nowrap px-4"
            >
              <Sparkles className="w-5 h-5 text-primary shrink-0" />
              <span>{label}</span>
            </span>
          ))}
        </div>
      </div>

      {/* Front Ribbon */}
      <div className="bg-primary-deep text-white py-6 -rotate-[2.4deg] -mt-14 shadow-elevated">
        <div className="animate-marquee-forward items-center gap-8">
          {repeated.map((label, idx) => (
            <span
              key={`front-${idx}`}
              className="inline-flex items-center gap-3 text-lg sm:text-xl font-bold whitespace-nowrap px-4"
            >
              <span className="w-2 h-2 rounded-full bg-warm shrink-0" />
              <span>{label}</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};
