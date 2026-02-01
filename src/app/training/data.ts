
import placeholderImages from '@/lib/placeholder-images.json';

export type Training = {
    id: string;
    title: string;
    category: string;
    duration: string;
    level: string;
    description: string;
    longDescription: string;
    image: string;
    instructor: {
        name: string;
        bio: string;
        avatar: string;
    };
    learnings: string[];
    prerequisites: string[];
}

export const trainingPrograms: Training[] = [
  {
    id: "1",
    title: "Certification en Gestion de Projet (PMP)",
    category: "Management",
    duration: "6 semaines",
    level: "Avancé",
    description: "Maîtrisez les standards internationaux de la gestion de projet et préparez la certification PMP.",
    longDescription: "Ce programme intensif vous prépare à l'examen de certification PMP® du Project Management Institute. Vous approfondirez vos connaissances des processus, des domaines de connaissance et des bonnes pratiques de la gestion de projet, tout en développant vos compétences en leadership et en communication stratégique.",
    image: placeholderImages.trainingImages.management.src,
    instructor: {
      name: "Dr. Aïssatou Ndiaye",
      bio: "Consultante senior en gestion de projet avec plus de 15 ans d'expérience dans la conduite de projets internationaux. Certifiée PMP, PRINCE2 et Agile.",
      avatar: placeholderImages.avatars.instructor1.src
    },
    learnings: [
      "Maîtriser le PMBOK® Guide",
      "Piloter un projet de A à Z (démarrage, planification, exécution, suivi, clôture)",
      "Gérer les risques, la qualité et les parties prenantes",
      "Préparer et réussir l'examen de certification PMP®"
    ],
    prerequisites: ["Au moins 3 ans d'expérience en gestion de projet", "Connaissance de base des concepts de gestion de projet"]
  },
  {
    id: "2",
    title: "Développement Web et Mobile",
    category: "Informatique",
    duration: "12 semaines",
    level: "Débutant",
    description: "Apprenez à créer des sites web et des applications mobiles de A à Z avec les technologies les plus demandées.",
    longDescription: "Partez de zéro et devenez un développeur full-stack. Ce bootcamp pratique vous enseignera les fondamentaux du développement front-end (HTML, CSS, JavaScript, React) et back-end (Node.js, Express, bases de données). Vous réaliserez plusieurs projets concrets, dont une application complète, pour construire votre portfolio.",
    image: placeholderImages.trainingImages.informatique.src,
    instructor: {
      name: "Alioune Sarr",
      bio: "Développeur full-stack passionné et formateur expérimenté. Spécialiste des écosystèmes JavaScript et des architectures modernes.",
      avatar: placeholderImages.avatars.instructor2.src
    },
    learnings: [
      "Créer des interfaces web interactives avec React",
      "Développer des API RESTful avec Node.js et Express",
      "Gérer des données avec MongoDB",
      "Déployer une application web complète",
      "Comprendre les bases du développement mobile avec React Native"
    ],
    prerequisites: ["Aucun prérequis technique, une forte motivation est essentielle."]
  },
  {
    id: "3",
    title: "Marketing Digital & E-commerce",
    category: "Marketing",
    duration: "8 semaines",
    level: "Intermédiaire",
    description: "Devenez un expert du marketing en ligne, des réseaux sociaux à la publicité payante.",
    longDescription: "Cette formation vous donne les clés pour construire et exécuter une stratégie de marketing digital efficace. Vous apprendrez à utiliser les réseaux sociaux pour engager une communauté, à créer des campagnes publicitaires rentables sur Google et Facebook, à optimiser le référencement de votre site (SEO) et à analyser vos performances.",
    image: placeholderImages.trainingImages.marketing.src,
    instructor: {
      name: "Fatima Cissé",
      bio: "Stratège en marketing digital avec 8 ans d'expérience en agence et chez l'annonceur. Experte en acquisition client et en branding.",
      avatar: placeholderImages.avatars.instructor3.src
    },
    learnings: [
      "Définir une stratégie de contenu pour les réseaux sociaux",
      "Lancer et optimiser des campagnes Google Ads et Facebook Ads",
      "Améliorer le référencement naturel d'un site web (SEO)",
      "Analyser le trafic et les conversions avec Google Analytics",
      "Mettre en place une stratégie d'email marketing"
    ],
    prerequisites: ["Connaissance de base des concepts de marketing", "Utilisation régulière des réseaux sociaux"]
  },
    {
    id: "4",
    title: "Comptabilité et Finance d'Entreprise",
    category: "Finance",
    duration: "10 semaines",
    level: "Intermédiaire",
    description: "Approfondissez vos connaissances en comptabilité analytique, contrôle de gestion et fiscalité.",
    longDescription: "Destinée aux professionnels de la finance souhaitant évoluer, cette formation couvre les aspects avancés de la comptabilité SYSCOHADA, le contrôle de gestion, l'analyse financière et l'optimisation fiscale. Vous serez capable de produire des rapports financiers fiables et d'aider à la prise de décision stratégique.",
    image: placeholderImages.trainingImages.finance.src,
    instructor: {
        name: "Mamadou Gueye",
        bio: "Expert-comptable diplômé, avec une longue expérience en audit et en direction financière de grandes entreprises.",
        avatar: placeholderImages.avatars.instructor4.src
    },
    learnings: [
        "Maîtriser les spécificités du système comptable OHADA",
        "Mettre en place des outils de contrôle de gestion (tableaux de bord, budgets)",
        "Réaliser un diagnostic financier approfondi",
        "Comprendre les principaux impôts et taxes de l'entreprise"
    ],
    prerequisites: ["Diplôme en comptabilité (BTS, DUT, Licence)", "Expérience professionnelle en comptabilité ou finance"]
  },
  {
    id: "5",
    title: "Création et Gestion d'entreprise",
    category: "Entrepreneuriat",
    duration: "4 semaines",
    level: "Débutant",
    description: "Acquérez les compétences essentielles pour lancer et piloter votre propre entreprise avec succès.",
    longDescription: "Ce programme intensif vous guide à travers toutes les étapes de la création d'entreprise : de l'idée au business plan, en passant par le statut juridique, les stratégies marketing et la recherche de financements. Vous terminerez la formation avec un plan d'action concret pour lancer votre projet.",
    image: placeholderImages.trainingImages.entrepreneuriat.src,
    instructor: {
        name: "Coumba Diouf",
        bio: "Entrepreneure en série et coach pour startups. Elle a fondé deux entreprises à succès dans le secteur de la tech et des services.",
        avatar: placeholderImages.avatars.instructor5.src
    },
    learnings: [
        "Valider son idée et son marché",
        "Construire un business model et un business plan solides",
        "Choisir la forme juridique adaptée à son projet",
        "Définir sa stratégie commerciale et marketing",
        "Pitcher son projet et convaincre des investisseurs"
    ],
    prerequisites: ["Avoir une idée de projet ou une forte envie d'entreprendre."]
  },
  {
    id: "6",
    title: "Anglais Professionnel des Affaires",
    category: "Langues",
    duration: "12 semaines",
    level: "Tous niveaux",
    description: "Améliorez votre aisance en anglais dans un contexte professionnel pour booster votre carrière.",
    longDescription: "Que vous soyez débutant ou avancé, ce programme s'adapte à votre niveau pour vous rendre plus confiant en anglais professionnel. Vous travaillerez sur la communication orale et écrite : mener des réunions, négocier, rédiger des emails, présenter un projet. Des mises en situation réelles vous permettront de progresser rapidement.",
    image: placeholderImages.trainingImages.langues.src,
    instructor: {
        name: "David Smith",
        bio: "Formateur en anglais langue étrangère (ESL) d'origine britannique, spécialisé dans l'anglais des affaires depuis plus de 10 ans.",
        avatar: placeholderImages.avatars.instructor6.src
    },
    learnings: [
        "Participer activement à une réunion en anglais",
        "Rédiger des emails et des rapports professionnels",
        "Présenter des informations de manière claire et concise",
        "Maîtriser le vocabulaire spécifique à votre secteur d'activité",
        "Gagner en fluidité et en confiance à l'oral"
    ],
    prerequisites: ["Test de niveau en ligne pour déterminer votre groupe."]
  },
];
