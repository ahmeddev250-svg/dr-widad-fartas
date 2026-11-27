import logoImg from '../assets/images/logo.jpg';

export interface LogoConfig {
  src: string;
  alt: string;
  monogram: string;
  fallbackText: string;
}

export interface DaySchedule {
  open: string; // HH:MM
  close: string; // HH:MM
  closed?: boolean;
}

export interface PracticeConfig {
  name: string;
  doctorName: string;
  titleFr: string;
  titleAr: string;
  phoneDisplay: string;
  phoneHref: string;
  whatsappDisplay: string;
  whatsappNumber: string;
  whatsappHref: string;
  email: string;
  emailHref: string;
  addressFr: string;
  addressAr: string;
  plusCode: string;
  rating: number;
  reviewCount: number;
  mapUrl: string;
  mapEmbedUrl: string;
  socials: {
    instagram: string;
    facebook: string;
    linkedin: string;
  };
  schedule: Record<number, DaySchedule>; // 0 = Sun, 1 = Mon, ... 6 = Sat
}

export const LOGO_CONFIG: LogoConfig = {
  src: logoImg,
  alt: 'Cabinet Dentaire Dr. Widad Fartas — Logo',
  monogram: 'WF',
  fallbackText: 'Dr. Widad Fartas',
};

export const PRACTICE: PracticeConfig = {
  name: 'Cabinet Dentaire Dr. Widad Fartas',
  doctorName: 'Dr. Widad Fartas',
  titleFr: 'Chirurgien Dentiste',
  titleAr: 'طبيبة جراحة الأسنان',
  phoneDisplay: '05 37 69 92 89',
  phoneHref: 'tel:+212537699289',
  whatsappDisplay: '+212 672-513222',
  whatsappNumber: '212672513222',
  whatsappHref: 'https://wa.me/212672513222',
  email: 'contact@drwidadfartas.ma',
  emailHref: 'mailto:contact@drwidadfartas.ma',
  addressFr: 'Bloc T8, N° 45, 1er étage, Qamra (au-dessus de Banque Attawfiq), Av. Assalam, CYM - Rabat 10050',
  addressAr: 'بلوك T8 رقم 45، الطابق الأول، القامرة (فوق بنك التوفيق)، شارع السلام، حي يعقوب المنصور - الرباط 10050',
  plusCode: 'X4RH+VC Rabat',
  rating: 5.0,
  reviewCount: 97,
  mapUrl:
    'https://www.google.com/maps/place/Cabinet+Dentaire+Dr+Widad+Fartas/@33.9922401,-6.8714764,687m/data=!3m2!1e3!4b1!4m6!3m5!1s0xda76d7b8847c0c1:0xff4f4058f3e199ac!8m2!3d33.9922401!4d-6.8714764!16s%2Fg%2F11lp00k9qk',
  mapEmbedUrl:
    'https://maps.google.com/maps?q=Cabinet%20Dentaire%20Dr%20Widad%20Fartas%2C%2033.9922401%2C-6.8714764&t=&z=16&ie=UTF8&iwloc=&output=embed',
  socials: {
    instagram: 'https://www.instagram.com/dr_widadfartas/',
    facebook: 'https://www.facebook.com/p/Cabinet-dentaire-Dr-Widad-fartas-61575824563141/',
    linkedin: 'https://www.linkedin.com/in/widad-fartas-289873428/',
  },
  schedule: {
    0: { open: '00:00', close: '00:00', closed: true }, // Dimanche : Fermé
    1: { open: '09:00', close: '19:00' }, // Lundi
    2: { open: '09:00', close: '19:00' }, // Mardi
    3: { open: '09:00', close: '16:30' }, // Mercredi
    4: { open: '09:00', close: '19:00' }, // Jeudi
    5: { open: '09:00', close: '19:00' }, // Vendredi
    6: { open: '09:00', close: '13:00' }, // Samedi
  },
};
