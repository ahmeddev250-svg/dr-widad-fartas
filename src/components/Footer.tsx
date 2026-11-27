import React from 'react';
import { ArrowUp, ExternalLink, Mail, MapPin, Phone, Star } from 'lucide-react';
import { Language, SERVICES_DATA } from '../data/clinicData';
import { PRACTICE } from '../config/practice';
import { TRANSLATIONS } from '../i18n/translations';
import { LogoMark } from './LogoMark';

interface FooterProps {
  lang: Language;
}

export const Footer: React.FC<FooterProps> = ({ lang }) => {
  const t = TRANSLATIONS[lang];
  const currentYear = new Date().getFullYear();

  return (
    <footer id="footer-contact" className="bg-foreground text-white overflow-x-clip">
      <div className="container-site py-12 lg:py-16 space-y-12">
        {/* Top Bar */}
        <div className="rounded-2xl bg-white/5 border border-white/10 p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-3">
              <h2 className="font-display font-bold text-xl sm:text-2xl text-white">
                {lang === 'fr' ? PRACTICE.name : 'عيادة الدكتورة وداد فرطاس لطب الأسنان'}
              </h2>
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-warm/20 text-warm text-xs font-bold">
                <Star className="w-3.5 h-3.5 fill-current" />
                <span>
                  {PRACTICE.rating.toFixed(1)} ({PRACTICE.reviewCount})
                </span>
              </span>
            </div>
            <p className="text-sm text-white/75">
              {lang === 'fr' ? PRACTICE.addressFr : PRACTICE.addressAr}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={PRACTICE.phoneHref}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary hover:bg-primary-deep text-white text-sm font-semibold transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span>{PRACTICE.phoneDisplay}</span>
            </a>

            <a
              href={PRACTICE.emailHref}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-sm font-semibold transition-colors"
            >
              <Mail className="w-4 h-4" />
              <span>{PRACTICE.email}</span>
            </a>
          </div>
        </div>

        {/* Main Footer Body */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Col 1: LogoMark + Mission + Socials */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <LogoMark sizeClass="w-14 h-14" />
              <div>
                <p className="font-display font-bold text-base text-white">
                  {lang === 'fr' ? PRACTICE.doctorName : 'د. وداد فرطاس'}
                </p>
                <p className="text-xs text-primary-glow">
                  {lang === 'fr' ? PRACTICE.titleFr : PRACTICE.titleAr}
                </p>
              </div>
            </div>
            <p className="text-sm text-white/75 leading-relaxed">{t.footer.mission}</p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href={PRACTICE.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-primary text-xs font-semibold text-white transition-colors"
              >
                Instagram
              </a>
              <a
                href={PRACTICE.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-primary text-xs font-semibold text-white transition-colors"
              >
                Facebook
              </a>
              <a
                href={PRACTICE.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-primary text-xs font-semibold text-white transition-colors"
              >
                LinkedIn
              </a>
            </div>
          </div>

          {/* Col 2: Navigation */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-display font-semibold text-base text-white">{t.footer.navTitle}</h3>
            <ul className="space-y-2 text-sm text-white/75">
              <li>
                <a href="#home" className="hover:text-primary-glow transition-colors">
                  {t.nav.home}
                </a>
              </li>
              <li>
                <a href="#profile" className="hover:text-primary-glow transition-colors">
                  {t.nav.profile}
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-primary-glow transition-colors">
                  {t.nav.services}
                </a>
              </li>
              <li>
                <a href="#cases" className="hover:text-primary-glow transition-colors">
                  {t.nav.cases}
                </a>
              </li>
              <li>
                <a href="#reviews" className="hover:text-primary-glow transition-colors">
                  {t.nav.reviews}
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Services */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-display font-semibold text-base text-white">
              {t.footer.servicesTitle}
            </h3>
            <ul className="space-y-2 text-sm text-white/75">
              {SERVICES_DATA.slice(0, 6).map((service) => (
                <li key={service.id}>
                  <a href="#services" className="hover:text-primary-glow transition-colors">
                    {service.title[lang]}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Contact & Map Link */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-display font-semibold text-base text-white">
              {t.footer.contactTitle}
            </h3>
            <div className="space-y-2.5 text-sm text-white/75">
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-primary-glow shrink-0 mt-1" />
                <span>{lang === 'fr' ? PRACTICE.addressFr : PRACTICE.addressAr}</span>
              </p>
              <p>
                <a
                  href={PRACTICE.phoneHref}
                  className="hover:text-primary-glow transition-colors font-medium"
                >
                  {PRACTICE.phoneDisplay}
                </a>
                {' · '}
                <a
                  href={`tel:+${PRACTICE.whatsappNumber}`}
                  className="hover:text-primary-glow transition-colors font-medium"
                >
                  {PRACTICE.whatsappDisplay}
                </a>
              </p>
              <p className="text-xs text-white/60">{t.footer.hoursNote}</p>
              <a
                href={PRACTICE.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary-glow hover:underline pt-1"
              >
                <span>{t.footer.openMaps}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/65">
          <p>
            © {currentYear} {t.footer.copyright}
          </p>
          <div className="flex items-center gap-5">
            <a href="#contact" className="hover:text-white transition-colors">
              {t.footer.privacy}
            </a>
            <a href="#contact" className="hover:text-white transition-colors">
              {t.footer.terms}
            </a>
            <a
              href="#home"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white font-semibold transition-colors"
            >
              <span>{t.footer.backToTop}</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
