import React, { useState } from 'react';
import { CalendarPlus, ChevronDown, Globe, Menu, Phone, X } from 'lucide-react';
import { Language, SERVICES_DATA } from '../data/clinicData';
import { PRACTICE } from '../config/practice';
import { TRANSLATIONS } from '../i18n/translations';
import { LogoMark } from './LogoMark';

interface NavbarProps {
  lang: Language;
  onToggleLang: (lang: Language) => void;
  onOpenBooking: (serviceId?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ lang, onToggleLang, onOpenBooking }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const t = TRANSLATIONS[lang];

  const navLinks = [
    { href: '#home', label: t.nav.home },
    { href: '#profile', label: t.nav.profile },
    { href: '#cases', label: t.nav.cases },
    { href: '#reviews', label: t.nav.reviews },
    { href: '#contact', label: t.nav.contact },
  ];

  const nextLang: Language = lang === 'fr' ? 'ar' : 'fr';

  return (
    <header className="fixed top-0 inset-x-0 z-40 pt-3 sm:pt-4 px-3 sm:px-6 pointer-events-none">
      <div className="container-site pointer-events-auto">
        <nav
          aria-label="Main"
          className="rounded-full bg-white/95 shadow-soft border border-border/80 px-3 sm:px-5 py-2 flex items-center justify-between gap-3"
        >
          {/* Left: Independent LogoMark + Practice Name */}
          <a href="#home" className="flex items-center gap-3 shrink-0 group">
            <LogoMark sizeClass="w-12 h-12 sm:w-14 sm:h-14" />
            <div className="hidden sm:flex flex-col leading-tight">
              <span className="font-display font-bold text-foreground text-sm lg:text-base group-hover:text-primary transition-colors">
                {lang === 'fr' ? PRACTICE.doctorName : 'د. وداد فرطاس'}
              </span>
              <span className="text-xs font-medium text-primary">
                {lang === 'fr' ? PRACTICE.titleFr : PRACTICE.titleAr}
              </span>
            </div>
          </a>

          {/* Center: Single-row Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.slice(0, 2).map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="px-3.5 py-2 rounded-full text-sm font-medium text-foreground/85 hover:text-primary hover:bg-primary-soft transition-colors"
              >
                {item.label}
              </a>
            ))}

            {/* Services Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <a
                href="#services"
                className="px-3.5 py-2 rounded-full text-sm font-medium text-foreground/85 hover:text-primary hover:bg-primary-soft transition-colors inline-flex items-center gap-1"
              >
                <span>{t.nav.services}</span>
                <ChevronDown className="w-4 h-4" />
              </a>

              {servicesOpen && (
                <div className="absolute top-full start-0 pt-2 w-72 z-50">
                  <div className="bg-white rounded-2xl shadow-elevated border border-border p-3 space-y-1">
                    <p className="px-3 py-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      {t.nav.servicesDropdownTitle}
                    </p>
                    {SERVICES_DATA.map((service) => (
                      <a
                        key={service.id}
                        href="#services"
                        onClick={() => setServicesOpen(false)}
                        className="block px-3 py-2 rounded-xl text-sm font-medium text-foreground hover:bg-primary-soft hover:text-primary transition-colors"
                      >
                        {service.title[lang]}
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {navLinks.slice(2).map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="px-3.5 py-2 rounded-full text-sm font-medium text-foreground/85 hover:text-primary hover:bg-primary-soft transition-colors"
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* Right: Language Switcher + Primary Pill CTA */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onToggleLang(nextLang)}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full border border-border bg-secondary/70 hover:bg-primary-soft text-xs sm:text-sm font-semibold text-foreground transition-colors"
              aria-label="Switch language"
            >
              <Globe className="w-4 h-4 text-primary" />
              <span>{lang === 'fr' ? 'العربية' : 'FR'}</span>
            </button>

            <a
              href={PRACTICE.phoneHref}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-border bg-white text-primary hover:bg-primary-soft transition-colors"
              aria-label={PRACTICE.phoneDisplay}
            >
              <Phone className="w-4 h-4" />
            </a>

            <button
              type="button"
              onClick={() => onOpenBooking()}
              className="hidden sm:inline-flex items-center gap-2 px-4 lg:px-5 py-2.5 rounded-full bg-primary hover:bg-primary-deep text-white text-sm font-semibold shadow-glow transition-all"
            >
              <CalendarPlus className="w-4 h-4" />
              <span>{t.nav.bookNow}</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-border bg-white text-foreground hover:bg-secondary transition-colors"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </nav>

        {/* Mobile Floating Drawer */}
        {mobileOpen && (
          <div className="lg:hidden mt-2 rounded-3xl bg-white shadow-elevated border border-border p-4 space-y-2">
            {[
              ...navLinks.slice(0, 2),
              { href: '#services', label: t.nav.services },
              ...navLinks.slice(2),
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="block px-4 py-2.5 rounded-xl text-sm font-semibold text-foreground hover:bg-primary-soft hover:text-primary transition-colors"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenBooking();
              }}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-primary hover:bg-primary-deep text-white text-sm font-semibold shadow-glow transition-all"
            >
              <CalendarPlus className="w-4 h-4" />
              <span>{t.nav.bookNow}</span>
            </button>
          </div>
        )}
      </div>
    </header>
  );
};
