import { Language } from '../data/clinicData';

export const TRANSLATIONS: Record<
  Language,
  {
    nav: {
      home: string;
      profile: string;
      services: string;
      cases: string;
      reviews: string;
      contact: string;
      bookNow: string;
      servicesDropdownTitle: string;
    };
    hero: {
      statusBadge: string;
      headline: string;
      subtitle: string;
      ctaPrimary: string;
      ctaSecondary: string;
      ratingLabel: string;
      reviewsLabel: string;
      floatingRatingTitle: string;
      floatingRatingSub: string;
      floatingEduTitle: string;
      floatingEduSub: string;
    };
    marquee: {
      items: string[];
    };
    profile: {
      eyebrow: string;
      title: string;
      role: string;
      bio: string;
      credentials: string[];
      availabilityLabel: string;
      availabilityText: string;
      hoursTitle: string;
      hoursList: { day: string; time: string }[];
      callCta: string;
      whatsappCta: string;
    };
    services: {
      eyebrow: string;
      title: string;
      subtitle: string;
      bookService: string;
    };
    about: {
      eyebrow: string;
      title: string;
      subtitle: string;
      metrics: {
        value: number;
        suffix: string;
        decimals?: number;
        label: string;
      }[];
      highlights: {
        title: string;
        desc: string;
      }[];
    };
    cases: {
      eyebrow: string;
      title: string;
      subtitle: string;
      bookConsult: string;
    };
    reviews: {
      eyebrow: string;
      title: string;
      subtitle: string;
      verifiedBadge: string;
    };
    contactBanner: {
      badge: string;
      title: string;
      subtitle: string;
      ctaPrimary: string;
      ctaSecondary: string;
    };
    footer: {
      mission: string;
      navTitle: string;
      servicesTitle: string;
      contactTitle: string;
      hoursNote: string;
      openMaps: string;
      copyright: string;
      privacy: string;
      terms: string;
      backToTop: string;
    };
    modal: {
      title: string;
      subtitle: string;
      serviceLabel: string;
      dateLabel: string;
      closedNotice: string;
      slotLabel: string;
      nameLabel: string;
      namePlaceholder: string;
      phoneLabel: string;
      phonePlaceholder: string;
      notesLabel: string;
      notesPlaceholder: string;
      submitWhatsapp: string;
      callInstead: string;
      close: string;
    };
  }
> = {
  fr: {
    nav: {
      home: 'Accueil',
      profile: 'Spécialiste',
      services: 'Soins & Services',
      cases: 'Avant / Après',
      reviews: 'Avis Patients',
      contact: 'Localisation',
      bookNow: 'Prendre RDV',
      servicesDropdownTitle: 'Nos Spécialités Dentaires',
    },
    hero: {
      statusBadge: 'Qamra, CYM · Rabat · Ouvert Lun–Sam',
      headline: 'Bienvenue au Cabinet\nDr. Widad Fartas',
      subtitle:
        'Chirurgien dentiste lauréate de la Faculté de Médecine Dentaire de Rabat et diplômée en esthétique dentaire de l’Université de Gênes. Nous vous accompagnons avec douceur, écoute et précision pour préserver et embellir votre sourire.',
      ctaPrimary: 'Prendre Rendez-vous',
      ctaSecondary: 'Découvrir nos soins',
      ratingLabel: '5,0 / 5',
      reviewsLabel: '97 avis vérifiés sur Google',
      floatingRatingTitle: '5.0 ★ Google',
      floatingRatingSub: '97 patients satisfaits',
      floatingEduTitle: 'DU Esthétique',
      floatingEduSub: 'Université de Gênes',
    },
    marquee: {
      items: [
        'Cabinet Dentaire Dr. Widad Fartas',
        '5.0 ★ (97 Avis Google)',
        'Dentisterie Esthétique',
        'Prothèse & Implantologie',
        'Orthodontie & Endodontie',
        'Faculté de Médecine Dentaire de Rabat',
        'DU Esthétique — Université de Gênes',
        'Qamra · CYM Rabat',
      ],
    },
    profile: {
      eyebrow: 'Votre Spécialiste',
      title: 'Dr. Widad Fartas',
      role: 'Chirurgien Dentiste — Esthétique Dentaire & Réhabilitation',
      bio: 'Lauréate de la Faculté de Médecine Dentaire de Rabat et titulaire d’un Diplôme Universitaire en esthétique dentaire à l’Université de Gênes (Italie), le Dr. Widad Fartas accorde une attention particulière à l’écoute, à la pédagogie et au confort de chaque patient.',
      credentials: [
        'Lauréate de la Faculté de Médecine Dentaire de Rabat',
        'DU en Esthétique Dentaire — Université de Gênes (Italie)',
        'Approche douce, transparente et centrée sur le patient',
        'Équipement numérique et stérilisation de pointe',
      ],
      availabilityLabel: 'Accueil sur Rendez-vous',
      availabilityText: 'Réponse rapide par téléphone ou WhatsApp',
      hoursTitle: 'Horaires d’ouverture',
      hoursList: [
        { day: 'Lun, Mar, Jeu, Ven', time: '09:00 – 19:00' },
        { day: 'Mercredi', time: '09:00 – 16:30' },
        { day: 'Samedi', time: '09:00 – 13:00' },
        { day: 'Dimanche', time: 'Fermé' },
      ],
      callCta: 'Appeler le cabinet',
      whatsappCta: 'Contacter sur WhatsApp',
    },
    services: {
      eyebrow: 'Nos Spécialités',
      title: 'Des soins complets pour toute la famille',
      subtitle:
        'De la prévention quotidienne aux réhabilitations esthétiques et prothétiques complexes, chaque traitement est planifié avec rigueur.',
      bookService: 'Prendre RDV pour ce soin',
    },
    about: {
      eyebrow: 'Le Cabinet en Chiffres',
      title: 'Un accompagnement rigoureux à chaque étape',
      subtitle:
        'Un plateau technique moderne situé à Qamra (CYM, Rabat), conçu pour offrir des soins fiables dans une atmosphère apaisante.',
      metrics: [
        { value: 5.0, decimals: 1, suffix: ' ★', label: 'Note moyenne Google' },
        { value: 97, suffix: '+', label: 'Avis patients vérifiés' },
        { value: 7, suffix: '', label: 'Pôles de spécialités dentaires' },
        { value: 100, suffix: '%', label: 'Écoute & suivi personnalisé' },
      ],
      highlights: [
        {
          title: 'Diagnostic précis au fauteuil',
          desc: 'Radiographie numérique intégrée et bilan clinique détaillé avant chaque intervention.',
        },
        {
          title: 'Hygiène & asepsie strictes',
          desc: 'Chaîne de stérilisation contrôlée et protocoles rigoureux pour votre sécurité.',
        },
        {
          title: 'Explications claires et climat serein',
          desc: 'Chaque étape du plan de soins vous est expliquée avec calme et bienveillance.',
        },
      ],
    },
    cases: {
      eyebrow: 'Avant / Après',
      title: 'Résultats cliniques & sourires restaurés',
      subtitle:
        'Découvrez quelques réalisations du cabinet en prothèse, esthétique, détartrage, endodontie et orthodontie.',
      bookConsult: 'Demander un avis clinique',
    },
    reviews: {
      eyebrow: 'Avis Patients',
      title: 'La confiance de nos patients à Rabat',
      subtitle:
        'Note globale de 5,0 / 5 basée sur 97 avis Google vérifiés.',
      verifiedBadge: 'Avis Google vérifié',
    },
    contactBanner: {
      badge: 'Qamra · Bloc T8, N° 45, 1er Étage · Rabat',
      title: 'Consultation Directe avec Dr. Widad Fartas',
      subtitle:
        'Soins dentaires, esthétique, prothèse, implantologie et orthodontie. Au-dessus de Banque Attawfiq, Avenue Assalam, CYM Rabat.',
      ctaPrimary: 'Prendre RDV →',
      ctaSecondary: 'Adresse & Téléphone',
    },
    footer: {
      mission:
        'Cabinet Dentaire Dr. Widad Fartas à Qamra, Rabat. Des soins dentaires modernes, esthétiques et attentifs pour toute la famille.',
      navTitle: 'Navigation',
      servicesTitle: 'Spécialités',
      contactTitle: 'Contact & Accès',
      hoursNote: 'Lun–Ven (Mer 16h30) · Sam 09h–13h',
      openMaps: 'Ouvrir dans Google Maps',
      copyright: 'Cabinet Dentaire Dr. Widad Fartas. Tous droits réservés.',
      privacy: 'Confidentialité',
      terms: 'Mentions légales',
      backToTop: 'Haut de page',
    },
    modal: {
      title: 'Prendre Rendez-vous',
      subtitle: 'Choisissez votre créneau de 30 minutes selon les horaires réels du cabinet.',
      serviceLabel: 'Motif de consultation',
      dateLabel: 'Date souhaitée',
      closedNotice: 'Le cabinet est fermé le dimanche. Veuillez choisir un jour du lundi au samedi.',
      slotLabel: 'Créneau horaire disponible',
      nameLabel: 'Nom complet',
      namePlaceholder: 'Votre nom et prénom',
      phoneLabel: 'Numéro de téléphone',
      phonePlaceholder: '06 XX XX XX XX',
      notesLabel: 'Précisions (optionnel)',
      notesPlaceholder: 'Douleur, bilan esthétique, détartrage...',
      submitWhatsapp: 'Confirmer via WhatsApp',
      callInstead: 'Appeler le 05 37 69 92 89',
      close: 'Fermer',
    },
  },
  ar: {
    nav: {
      home: 'الرئيسية',
      profile: 'الطبيبة',
      services: 'الخدمات',
      cases: 'قبل / بعد',
      reviews: 'آراء المرضى',
      contact: 'الموقع',
      bookNow: 'حجز موعد',
      servicesDropdownTitle: 'تخصصاتنا الطبية',
    },
    hero: {
      statusBadge: 'القامرة، حي يعقوب المنصور · الرباط · الإثنين–السبت',
      headline: 'مرحباً بكم في عيادة\nالدكتورة وداد فرطاس',
      subtitle:
        'طبيبة جراحة للأسنان، خريجة كلية طب الأسنان بالرباط وحاصلة على دبلوم جامعي في تجميل الأسنان من جامعة جنوة بإيطاليا. نرافقكم بعناية ودقة للحفاظ على صحة وجمال ابتسامتكم.',
      ctaPrimary: 'حجز موعد',
      ctaSecondary: 'اكتشف خدماتنا',
      ratingLabel: '5.0 / 5',
      reviewsLabel: '97 تقييم موثق على Google',
      floatingRatingTitle: '5.0 ★ Google',
      floatingRatingSub: '97 مريضاً راضياً',
      floatingEduTitle: 'دبلوم تجميل الأسنان',
      floatingEduSub: 'جامعة جنوة — إيطاليا',
    },
    marquee: {
      items: [
        'عيادة الدكتورة وداد فرطاس لطب الأسنان',
        '5.0 ★ (97 تقييم Google)',
        'طب الأسنان التجميلي',
        'تعويض وزراعة الأسنان',
        'تقويم وعلاج الأعصاب',
        'خريجة كلية طب الأسنان بالرباط',
        'دبلوم التجميل — جامعة جنوة',
        'القامرة · حي يعقوب المنصور الرباط',
      ],
    },
    profile: {
      eyebrow: 'طبيبتكم المختصة',
      title: 'الدكتورة وداد فرطاس',
      role: 'طبيبة جراحة للأسنان — تجميل وتأهيل الابتسامة',
      bio: 'خريجة كلية طب الأسنان بالرباط وحاصلة على دبلوم جامعي في طب الأسنان التجميلي من جامعة جنوة بإيطاليا. تحرص الدكتورة وداد فرطاس على الاستماع الجيد والشرح الواضح وتوفير أقصى درجات الراحة لكل مريض.',
      credentials: [
        'خريجة كلية طب الأسنان بالرباط',
        'دبلوم جامعي في تجميل الأسنان — جامعة جنوة (إيطاليا)',
        'نهج علاجي لطيف وشفاف يضع المريض في الأولوية',
        'تجهيزات رقمية حديثة ومعايير تعقيم صارمة',
      ],
      availabilityLabel: 'الاستقبال بموعد مسبق',
      availabilityText: 'استجابة سريعة عبر الهاتف أو الواتساب',
      hoursTitle: 'أوقات العمل',
      hoursList: [
        { day: 'الإثنين، الثلاثاء، الخميس، الجمعة', time: '09:00 – 19:00' },
        { day: 'الأربعاء', time: '09:00 – 16:30' },
        { day: 'السبت', time: '09:00 – 13:00' },
        { day: 'الأحد', time: 'مغلق' },
      ],
      callCta: 'الاتصال بالعيادة',
      whatsappCta: 'التواصل عبر واتساب',
    },
    services: {
      eyebrow: 'تخصصاتنا',
      title: 'علاجات متكاملة لجميع أفراد العائلة',
      subtitle:
        'من الوقاية اليومية إلى التأهيل التجميلي والتعويضات الدقيقة، نضع لكل حالة خطة علاجية مدروسة.',
      bookService: 'حجز موعد لهذا العلاج',
    },
    about: {
      eyebrow: 'العيادة بالأرقام',
      title: 'مرافقة طبية دقيقة في كل مرحلة',
      subtitle:
        'تجهيزات طبية حديثة بالقامرة (حي يعقوب المنصور، الرباط) لتقديم علاجات موثوقة في أجواء هادئة.',
      metrics: [
        { value: 5.0, decimals: 1, suffix: ' ★', label: 'التقييم العام على Google' },
        { value: 97, suffix: '+', label: 'تقييمات المرضى الموثقة' },
        { value: 7, suffix: '', label: 'تخصصات طبية دقيقة' },
        { value: 100, suffix: '%', label: 'اهتمام ومتابعة شخصية' },
      ],
      highlights: [
        {
          title: 'تشخيص رقمي دقيق',
          desc: 'تصوير إشعاعي رقمي مدمج وفحص سريري مفصل قبل كل تدخل علاجي.',
        },
        {
          title: 'نظافة وتعقيم صارمان',
          desc: 'سلسلة تعقيم مراقبة وبروتوكولات صحية دقيقة لضمان سلامتكم.',
        },
        {
          title: 'شرح واضح وأجواء مطمئنة',
          desc: 'نوضح لكم كل خطوة من خطة العلاج بهدوء واهتمام تام.',
        },
      ],
    },
    cases: {
      eyebrow: 'قبل / بعد',
      title: 'نتائج سريرية وابتسامات مستعادة',
      subtitle:
        'اكتشفوا نماذج من الحالات المعالجة بالعيادة في التجميل، التعويض، إزالة الجير، علاج الجذور والتقويم.',
      bookConsult: 'طلب استشارة طبية',
    },
    reviews: {
      eyebrow: 'آراء المرضى',
      title: 'ثقة مرضانا في الرباط',
      subtitle: 'تقييم 5.0 / 5 استناداً إلى 97 مراجعة موثقة على Google.',
      verifiedBadge: 'تقييم Google موثق',
    },
    contactBanner: {
      badge: 'القامرة · بلوك T8 رقم 45، الطابق الأول · الرباط',
      title: 'استشارة مباشرة مع الدكتورة وداد فرطاس',
      subtitle:
        'علاج وتجميل الأسنان، التعويضات، الزراعة وتقويم الأسنان. فوق بنك التوفيق، شارع السلام، حي يعقوب المنصور - الرباط.',
      ctaPrimary: 'حجز موعد ←',
      ctaSecondary: 'العنوان والهاتف',
    },
    footer: {
      mission:
        'عيادة الدكتورة وداد فرطاس لطب الأسنان بالقامرة، الرباط. علاجات حديثة، تجميلية ومريحة لجميع أفراد العائلة.',
      navTitle: 'التنقل',
      servicesTitle: 'التخصصات',
      contactTitle: 'التواصل والموقع',
      hoursNote: 'الإثنين–الجمعة (الأربعاء 16:30) · السبت 09:00–13:00',
      openMaps: 'فتح في خرائط Google',
      copyright: 'عيادة الدكتورة وداد فرطاس لطب الأسنان. جميع الحقوق محفوظة.',
      privacy: 'الخصوصية',
      terms: 'الشروط القانونية',
      backToTop: 'العودة للأعلى',
    },
    modal: {
      title: 'حجز موعد',
      subtitle: 'اختر فترة 30 دقيقة مناسبة حسب أوقات العمل الفعلية للعيادة.',
      serviceLabel: 'نوع الاستشارة أو العلاج',
      dateLabel: 'التاريخ المطلوب',
      closedNotice: 'العيادة مغلقة يوم الأحد. يرجى اختيار يوم من الإثنين إلى السبت.',
      slotLabel: 'الأوقات المتاحة',
      nameLabel: 'الاسم الكامل',
      namePlaceholder: 'الاسم والنسب',
      phoneLabel: 'رقم الهاتف',
      phonePlaceholder: '06 XX XX XX XX',
      notesLabel: 'ملاحظات إضافية (اختياري)',
      notesPlaceholder: 'ألم، استشارة تجميلية، تنظيف...',
      submitWhatsapp: 'تأكيد عبر واتساب',
      callInstead: 'الاتصال على 89 92 69 37 05',
      close: 'إغلاق',
    },
  },
};
