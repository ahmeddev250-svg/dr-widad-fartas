import React, { useState } from 'react';
import { BadgeCheck, Star } from 'lucide-react';
import { Language, REVIEW_FILTER_TAGS, REVIEWS_DATA } from '../data/clinicData';
import { TRANSLATIONS } from '../i18n/translations';

interface ReviewsSectionProps {
  lang: Language;
}

export const ReviewsSection: React.FC<ReviewsSectionProps> = ({ lang }) => {
  const [activeTag, setActiveTag] = useState<string>('all');
  const t = TRANSLATIONS[lang];

  const filteredReviews =
    activeTag === 'all'
      ? REVIEWS_DATA
      : REVIEWS_DATA.filter((rev) => rev.tag === activeTag);

  return (
    <section id="reviews" className="section-y bg-secondary/60 overflow-x-clip">
      <div className="container-site space-y-10">
        {/* Header & Filter Tags */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <span className="inline-block px-3.5 py-1 rounded-full bg-primary-soft text-primary text-xs font-bold uppercase tracking-wider">
              {t.reviews.eyebrow}
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[44px] leading-tight tracking-[-0.02em] text-foreground">
              {t.reviews.title}
            </h2>
            <p className="text-base sm:text-lg text-muted-foreground">{t.reviews.subtitle}</p>
          </div>

          {/* Pill Filter Tags */}
          <div className="flex flex-wrap gap-2">
            {REVIEW_FILTER_TAGS.map((tag) => {
              const isActive = activeTag === tag.id;
              return (
                <button
                  key={tag.id}
                  type="button"
                  onClick={() => setActiveTag(tag.id)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all border ${
                    isActive
                      ? 'bg-primary text-white border-primary shadow-soft'
                      : 'bg-white text-foreground border-border hover:bg-primary-soft'
                  }`}
                >
                  {lang === 'fr' ? tag.labelFr : tag.labelAr}
                </button>
              );
            })}
          </div>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {filteredReviews.map((review) => (
            <article
              key={review.id}
              className="rounded-[20px] bg-white border border-border p-6 shadow-soft flex flex-col justify-between space-y-5"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-0.5 text-warm">
                    {Array.from({ length: review.rating }).map((_, idx) => (
                      <Star key={idx} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-primary bg-primary-soft px-2.5 py-1 rounded-full">
                    <BadgeCheck className="w-3.5 h-3.5" />
                    <span>{t.reviews.verifiedBadge}</span>
                  </span>
                </div>

                <p className="text-sm sm:text-base text-foreground/90 leading-relaxed" dir="ltr">
                  “{review.text}”
                </p>
              </div>

              <div className="pt-4 border-t border-border flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary-soft text-primary font-bold text-sm flex items-center justify-center shrink-0">
                  {review.initials}
                </div>
                <div className="leading-tight">
                  <p className="font-display font-semibold text-sm text-foreground">
                    {review.author}
                  </p>
                  <p className="text-xs text-muted-foreground">{review.meta[lang]}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
