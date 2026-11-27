import caseDetartrage from '../assets/images/case-detartrage.jpg';
import caseCouronne from '../assets/images/case-couronne.jpg';
import caseProtheseTotale from '../assets/images/case-prothese-totale.jpg';
import caseEndodontie from '../assets/images/case-endodontie.png';
import caseRootCanalXray from '../assets/images/case-root-canal-xray.png';
import caseOrthodontie from '../assets/images/case-orthodontie.png';
import caseOrthoDiagnostic from '../assets/images/case-ortho-diagnostic.png';
import clinicTreatmentRoom from '../assets/images/clinic-treatment-room.jpg';
import clinicReception from '../assets/images/clinic-reception.jpg';
import clinicPlaque from '../assets/images/clinic-plaque.jpg';

export type Language = 'fr' | 'ar';

export interface ServiceItem {
  id: string;
  image: string;
  title: Record<Language, string>;
  subtitle: Record<Language, string>;
  description: Record<Language, string>;
  features: Record<Language, string[]>;
}

export interface CaseStudy {
  id: string;
  image: string;
  category: Record<Language, string>;
  title: Record<Language, string>;
  outcome: Record<Language, string>;
  description: Record<Language, string>;
}

export interface ReviewItem {
  id: string;
  author: string;
  initials: string;
  meta: Record<Language, string>;
  rating: number;
  tag: 'travail' | 'confiance' | 'qualite';
  text: string;
}

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'esthetique',
    image: caseCouronne,
    title: {
      fr: 'Dentisterie Esthétique',
      ar: 'طب الأسنان التجميلي',
    },
    subtitle: {
      fr: 'DU Université de Gênes',
      ar: 'دبلوم جامعي من جامعة جنوة',
    },
    description: {
      fr: 'Harmonisation du sourire par facettes, couronnes antérieures céramiques et restaurations esthétiques sur mesure.',
      ar: 'تجميل الابتسامة بواسطة القشور الخزفية، التيجان الأمامية التجميلية والترميمات الدقيقة.',
    },
    features: {
      fr: ['Facettes & couronnes céramiques', 'Restauration du sourire naturel', 'Analyse esthétique personnalisée'],
      ar: ['قشور وتيجان خزفية عالية الدقة', 'استعادة الابتسامة الطبيعية', 'دراسة تجميلية مخصصة'],
    },
  },
  {
    id: 'soins-endodontie',
    image: caseEndodontie,
    title: {
      fr: 'Soins & Endodontie',
      ar: 'علاج الأسنان وعلاج العصب',
    },
    subtitle: {
      fr: 'Traitement Conservateur',
      ar: 'العلاج التحفظي للأعصاب',
    },
    description: {
      fr: 'Prise en charge des caries, dévitalisation et traitement canalaire sous contrôle radiologique pour préserver vos dents.',
      ar: 'علاج التسوسات وعلاج الجذور والأعصاب تحت المراقبة الإشعاعية للحفاظ على أسنانكم الطبيعية.',
    },
    features: {
      fr: ['Traitement de racine (curing & radio)', 'Soins conservateurs indolores', 'Suivi de guérison complet'],
      ar: ['علاج القنوات الجذرية بالأشعة', 'علاجات تحفظية بدون ألم', 'متابعة شاملة للشفاء'],
    },
  },
  {
    id: 'prothese',
    image: caseProtheseTotale,
    title: {
      fr: 'Prothèse Dentaire',
      ar: 'تعويض الأسنان',
    },
    subtitle: {
      fr: 'Fixe & Amovible',
      ar: 'الثابت والمتحرك',
    },
    description: {
      fr: 'Réhabilitation complète par prothèse totale ou couronnes, redonnant fonction masticatoire, esthétique et confort.',
      ar: 'تأهيل شامل عبر التعويضات الكاملة أو التيجان لاستعادة وظيفة المضغ والجمال والراحة.',
    },
    features: {
      fr: ['Prothèse totale & partielle', 'Couronnes & bridges céramiques', 'Confort occlusal optimal'],
      ar: ['تعويضات كاملة وجزئية', 'تيجان وجسور خزفية', 'راحة مثالية أثناء المضغ'],
    },
  },
  {
    id: 'orthodontie',
    image: caseOrthodontie,
    title: {
      fr: 'Orthodontie',
      ar: 'تقويم الأسنان',
    },
    subtitle: {
      fr: 'Enfants & Adultes',
      ar: 'للأطفال والبالغين',
    },
    description: {
      fr: 'Correction des malpositions dentaires et réalignement fonctionnel avec bilan radiologique panoramique et céphalométrique.',
      ar: 'تصحيح اصطفاف الأسنان وتقويم الفكين بالاعتماد على الفحص البانورامي والدراسة الشاملة.',
    },
    features: {
      fr: ['Appareils multi-attaches', 'Bilan panoramique & téléradiographie', 'Suivi régulier personnalisé'],
      ar: ['أجهزة التقويم الثابتة الدقيقة', 'فحص بالأشعة البانورامية', 'متابعة دورية دقيقة'],
    },
  },
  {
    id: 'parodontologie',
    image: caseDetartrage,
    title: {
      fr: 'Parodontologie & Détartrage',
      ar: 'علاج أمراض اللثة وإزالة الجير',
    },
    subtitle: {
      fr: 'Santé Gingivale',
      ar: 'صحة اللثة والأنسجة الداعمة',
    },
    description: {
      fr: 'Détartrage ultrasonique minutieux, polissage et traitement des inflammations gingivales pour retrouver la vraie teinte des dents.',
      ar: 'إزالة الجير بالموجات فوق الصوتية، التلميع وعلاج التهابات اللثة لاستعادة اللون الطبيعي للأسنان.',
    },
    features: {
      fr: ['Détartrage & polissage complet', 'Traitement des gencives', 'Prévention parodontale durable'],
      ar: ['تنظيف وتلميع عميق للأسنان', 'علاج نزيف والتهابات اللثة', 'وقاية مستدامة للثة'],
    },
  },
  {
    id: 'implantologie',
    image: clinicTreatmentRoom,
    title: {
      fr: 'Implantologie & Chirurgie',
      ar: 'زرع الأسنان والجراحة',
    },
    subtitle: {
      fr: 'Plateau Technique Moderne',
      ar: 'تجهيزات طبية حديثة',
    },
    description: {
      fr: 'Remplacement durable des dents absentes par implants dentaires dans un environnement stérile et sécurisé.',
      ar: 'تعويض دائم للأسنان المفقودة عبر زراعة الأسنان في بيئة معقمة وآمنة بالكامل.',
    },
    features: {
      fr: ['Implants dentaires biocompatibles', 'Imagerie numérique au fauteuil', 'Protocole d’asepsie rigoureux'],
      ar: ['غرسات سنية متوافقة حيوياً', 'تصوير رقمي مباشر بالعيادة', 'بروتوكول تعقيم صارم'],
    },
  },
  {
    id: 'blanchiment',
    image: clinicPlaque,
    title: {
      fr: 'Blanchiment Dentaire',
      ar: 'تبييض الأسنان',
    },
    subtitle: {
      fr: 'Éclat & Sécurité',
      ar: 'إشراقة آمنة',
    },
    description: {
      fr: 'Éclaircissement dentaire encadré cliniquement pour raviver l’éclat de votre sourire sans sensibilité excessive.',
      ar: 'تبييض طبي آمن وتحت إشراف مباشر لإبراز بياض ابتسامتك دون حساسية مفرطة.',
    },
    features: {
      fr: ['Résultat naturel & homogène', 'Respect de l’émail dentaire', 'Protocole clinique maîtrisé'],
      ar: ['نتيجة طبيعية ومتجانسة', 'حماية كاملة لمينا الأسنان', 'بروتوكول علاجي مدروس'],
    },
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'case-couronne',
    image: caseCouronne,
    category: {
      fr: 'Prothèse & Esthétique',
      ar: 'التعويض والتجميل',
    },
    title: {
      fr: 'Couronne Antérieure Esthétique',
      ar: 'تاج أمامي تجميلي ووظيفي',
    },
    outcome: {
      fr: 'Sourire harmonisé & fonction restaurée',
      ar: 'ابتسامة متناسقة ووظيفة مستعادة',
    },
    description: {
      fr: 'Amélioration du sourire par une couronne antérieure à la fois esthétique et fonctionnelle.',
      ar: 'تحسين الابتسامة بواسطة تاج أمامي يجمع بين الجمالية والأداء الوظيفي.',
    },
  },
  {
    id: 'case-prothese-totale',
    image: caseProtheseTotale,
    category: {
      fr: 'Réhabilitation Complète',
      ar: 'تأهيل كامل للفم',
    },
    title: {
      fr: 'Réhabilitation par Prothèse Totale',
      ar: 'تأهيل شامل بالتعويض الكامل',
    },
    outcome: {
      fr: 'Fonction, esthétique et confort',
      ar: 'استعادة الوظيفة والجمال والراحة',
    },
    description: {
      fr: 'Une réhabilitation complète par prothèse totale qui redonne fonction, esthétique et confort.',
      ar: 'تأهيل كامل بالتعويض السني يمنح المريض الوظيفة والمظهر الجمالي والراحة.',
    },
  },
  {
    id: 'case-detartrage',
    image: caseDetartrage,
    category: {
      fr: 'Parodontologie',
      ar: 'تنظيف وعلاج اللثة',
    },
    title: {
      fr: 'Détartrage & Soins Gingivaux',
      ar: 'إزالة الجير واستعادة اللون الطبيعي',
    },
    outcome: {
      fr: 'Teinte naturelle révélée',
      ar: 'استرجاع اللون الطبيعي للأسنان',
    },
    description: {
      fr: 'Un bon détartrage, et la vraie teinte des dents réapparaît.',
      ar: 'إزالة دقيقة للجير والتصبغات لتعود الأسنان إلى لونها الطبيعي المشرق.',
    },
  },
  {
    id: 'case-endodontie',
    image: caseEndodontie,
    category: {
      fr: 'Endodontie',
      ar: 'علاج الجذور',
    },
    title: {
      fr: 'De l’Infection à la Guérison',
      ar: 'من الالتهاب إلى الشفاء التام',
    },
    outcome: {
      fr: 'Cicatrisation tissulaire complète',
      ar: 'شفاء كامل للأنسجة اللثوية',
    },
    description: {
      fr: 'Traitement canalaire complet permettant la disparition de l’abcès et la préservation de la dent.',
      ar: 'علاج متكامل للقنوات الجذرية أدى إلى زوال الالتهاب والحفاظ على السن.',
    },
  },
  {
    id: 'case-ortho',
    image: caseOrthoDiagnostic,
    category: {
      fr: 'Orthodontie',
      ar: 'تقويم الأسنان',
    },
    title: {
      fr: 'Bilan & Pose Multi-Attaches',
      ar: 'تشخيص وتركيب تقويم الأسنان',
    },
    outcome: {
      fr: 'Plan de traitement sur mesure',
      ar: 'خطة علاجية مخصصة ومضبوطة',
    },
    description: {
      fr: 'Prise en charge orthodontique complète appuyée par radiographie panoramique et céphalométrique.',
      ar: 'علاج تقويمي شامل مدعوم بالتصوير البانورامي والأشعة التشخيصية.',
    },
  },
];

export const REVIEWS_DATA: ReviewItem[] = [
  {
    id: 'rev-1',
    author: 'Hajar Ismaili',
    initials: 'HI',
    meta: {
      fr: '2 avis · il y a un mois',
      ar: 'مراجعتان · منذ شهر',
    },
    rating: 5,
    tag: 'qualite',
    text: 'Meilleure expérience chez le dentiste que j’ai jamais eue ! La docteure est d’un professionnalisme et d’une compétence incroyables. Son infirmière est tout aussi bienveillante, souriante et rassurante. N’hésitez pas à venir, je recommande les yeux fermés !',
  },
  {
    id: 'rev-2',
    author: 'Hajar Elhariti',
    initials: 'HE',
    meta: {
      fr: '2 avis · il y a 5 mois',
      ar: 'مراجعتان · منذ 5 أشهر',
    },
    rating: 5,
    tag: 'confiance',
    text: 'Je remercie vivement le cabinet dentaire de la Dr Widad Fartas pour son professionnalisme, sa gentillesse et son écoute. À chaque visite, je suis très satisfaite de la qualité des soins. Cela fait déjà six fois que je fais mes soins dentaires chez elle et je lui fais entièrement confiance. Je la recommande les yeux fermés.',
  },
  {
    id: 'rev-3',
    author: 'Aicha Ahtouche',
    initials: 'AA',
    meta: {
      fr: '1 avis · il y a 6 mois',
      ar: 'مراجعة واحدة · منذ 6 أشهر',
    },
    rating: 5,
    tag: 'travail',
    text: 'Personnellement je trouve que docteure Widad a une manière de travailler vraiment remarquable. Toujours professionnelle, calme et attentive. Elle explique clairement, accompagne avec sérieux et crée un climat de confiance. Je suis très satisfaite de son suivi. Merci encore.',
  },
];

export const REVIEW_FILTER_TAGS = [
  { id: 'all', labelFr: 'Tous (97)', labelAr: 'الكل (97)' },
  { id: 'travail', labelFr: 'Travail (11)', labelAr: 'العمل (11)' },
  { id: 'confiance', labelFr: 'Confiance (9)', labelAr: 'الثقة (9)' },
  { id: 'qualite', labelFr: 'Qualité des soins (5)', labelAr: 'جودة العلاجات (5)' },
] as const;

export const CLINIC_IMAGES = {
  treatmentRoom: clinicTreatmentRoom,
  reception: clinicReception,
  rootCanalXray: caseRootCanalXray,
};
