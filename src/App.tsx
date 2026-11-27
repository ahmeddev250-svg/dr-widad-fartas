import React, { useEffect, useState } from 'react';
import { Language } from './data/clinicData';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { MarqueeRibbons } from './components/MarqueeRibbons';
import { SpecialistSection } from './components/SpecialistSection';
import { ServicesSection } from './components/ServicesSection';
import { AboutSection } from './components/AboutSection';
import { CasesSection } from './components/CasesSection';
import { ReviewsSection } from './components/ReviewsSection';
import { ContactBanner } from './components/ContactBanner';
import { Footer } from './components/Footer';
import { AppointmentModal } from './components/AppointmentModal';

export function App() {
  const [lang, setLang] = useState<Language>('fr');
  const [bookingOpen, setBookingOpen] = useState(false);
  const [selectedServiceId, setSelectedServiceId] = useState<string | undefined>(undefined);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);

  const handleOpenBooking = (serviceId?: string) => {
    setSelectedServiceId(serviceId);
    setBookingOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Navbar lang={lang} onToggleLang={setLang} onOpenBooking={handleOpenBooking} />

      <main className="flex-1">
        <HeroSection lang={lang} onOpenBooking={() => handleOpenBooking()} />
        <MarqueeRibbons lang={lang} />
        <SpecialistSection lang={lang} />
        <ServicesSection lang={lang} onBookService={(id) => handleOpenBooking(id)} />
        <AboutSection lang={lang} />
        <CasesSection lang={lang} onOpenBooking={() => handleOpenBooking()} />
        <ReviewsSection lang={lang} />
        <ContactBanner lang={lang} onOpenBooking={() => handleOpenBooking()} />
      </main>

      <Footer lang={lang} />

      <AppointmentModal
        isOpen={bookingOpen}
        onClose={() => setBookingOpen(false)}
        lang={lang}
        initialServiceId={selectedServiceId}
      />
    </div>
  );
}

export default App;
